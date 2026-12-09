import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  where,
  onSnapshot,
  Unsubscribe
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import { lmsService } from './lmsService';
import {
  LiveSession,
  LiveParticipant,
  LiveChatMessage,
  LivePoll,
  BoardStroke,
  LiveSignal
} from '../types';

const LS_KEYS = {
  SESSIONS: 'nextgen_lms_live_sessions_v1',
  PARTICIPANTS: 'nextgen_lms_live_participants_v1',
  MESSAGES: 'nextgen_lms_live_messages_v1',
  POLLS: 'nextgen_lms_live_polls_v1',
  STROKES: 'nextgen_lms_live_strokes_v1',
  SIGNALS: 'nextgen_lms_live_signals_v1'
};

function readLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLS<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn('localStorage live write note:', e);
  }
}

const syncChannel = typeof BroadcastChannel !== 'undefined'
  ? new BroadcastChannel('nextgen_lms_live_sync_v1')
  : null;

function notifyLocalChange(channelKey: string) {
  try {
    syncChannel?.postMessage({ key: channelKey, ts: Date.now() });
    window.dispatchEvent(new CustomEvent('nextgen-live-sync', { detail: { key: channelKey } }));
  } catch {
    // ignore
  }
}

function subscribeLocalKey(channelKey: string, handler: () => void): Unsubscribe {
  const onStorage = (e: StorageEvent) => {
    if (!e.key || e.key === channelKey) handler();
  };
  const onBroadcast = (e: MessageEvent) => {
    if (e.data?.key === channelKey) handler();
  };
  const onCustom = (e: Event) => {
    const detail = (e as CustomEvent).detail;
    if (!detail?.key || detail.key === channelKey) handler();
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener('nextgen-live-sync', onCustom);
  syncChannel?.addEventListener('message', onBroadcast);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('nextgen-live-sync', onCustom);
    syncChannel?.removeEventListener('message', onBroadcast);
  };
}

function isPermissionError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return msg.includes('Missing or insufficient permissions') || msg.includes('permission-denied');
}

function makeSafeId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export function generateRoomCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `SNX-${num}`;
}

export const liveSessionService = {
  // ==========================================
  // SESSIONS CRUD & SUBSCRIPTIONS
  // ==========================================
  subscribeToSessions(onUpdate: (sessions: LiveSession[]) => void): Unsubscribe {
    const emitLocal = () => {
      const local = readLS<LiveSession[]>(LS_KEYS.SESSIONS, []);
      local.sort((a, b) => {
        const rank = (s: LiveSession) => (s.status === 'live' ? 0 : s.status === 'scheduled' ? 1 : 2);
        const rDiff = rank(a) - rank(b);
        if (rDiff !== 0) return rDiff;
        return new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime();
      });
      onUpdate(local);
    };

    if (!auth.currentUser) {
      emitLocal();
      return subscribeLocalKey(LS_KEYS.SESSIONS, emitLocal);
    }

    const q = query(collection(db, 'liveSessions'), orderBy('scheduledAt', 'desc'));
    return onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map(d => ({ id: d.id, ...d.data() } as LiveSession));
        list.sort((a, b) => {
          const rank = (s: LiveSession) => (s.status === 'live' ? 0 : s.status === 'scheduled' ? 1 : 2);
          const rDiff = rank(a) - rank(b);
          if (rDiff !== 0) return rDiff;
          return new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime();
        });
        writeLS(LS_KEYS.SESSIONS, list);
        onUpdate(list);
      },
      (err) => {
        if (isPermissionError(err)) {
          handleFirestoreError(err, OperationType.LIST, 'liveSessions');
        }
        emitLocal();
      }
    );
  },

  subscribeToSession(sessionId: string, onUpdate: (session: LiveSession | null) => void): Unsubscribe {
    const emitLocal = () => {
      const list = readLS<LiveSession[]>(LS_KEYS.SESSIONS, []);
      onUpdate(list.find(s => s.id === sessionId) || null);
    };

    if (!auth.currentUser) {
      emitLocal();
      return subscribeLocalKey(LS_KEYS.SESSIONS, emitLocal);
    }

    const ref = doc(db, 'liveSessions', sessionId);
    return onSnapshot(
      ref,
      (snap) => {
        if (!snap.exists()) {
          onUpdate(null);
          return;
        }
        const sessionData = { id: snap.id, ...snap.data() } as LiveSession;
        const list = readLS<LiveSession[]>(LS_KEYS.SESSIONS, []);
        const idx = list.findIndex(s => s.id === sessionId);
        if (idx >= 0) list[idx] = sessionData;
        else list.unshift(sessionData);
        writeLS(LS_KEYS.SESSIONS, list);
        onUpdate(sessionData);
      },
      (err) => {
        if (isPermissionError(err)) {
          handleFirestoreError(err, OperationType.GET, `liveSessions/${sessionId}`);
        }
        emitLocal();
      }
    );
  },

  async getSessionByCode(roomCode: string): Promise<LiveSession | null> {
    const cleanCode = roomCode.trim().toUpperCase();
    const localList = readLS<LiveSession[]>(LS_KEYS.SESSIONS, []);
    const localMatch = localList.find(s => s.roomCode.toUpperCase() === cleanCode);
    if (!auth.currentUser) {
      return localMatch || null;
    }
    try {
      const q = query(collection(db, 'liveSessions'), where('roomCode', '==', cleanCode));
      const snap = await getDocs(q);
      if (!snap.empty) {
        const d = snap.docs[0];
        return { id: d.id, ...d.data() } as LiveSession;
      }
      return localMatch || null;
    } catch (err) {
      if (isPermissionError(err)) {
        handleFirestoreError(err, OperationType.LIST, 'liveSessions');
      }
      return localMatch || null;
    }
  },

  async createSession(
    data: Omit<LiveSession, 'id' | 'roomCode' | 'createdAt' | 'updatedAt'>
  ): Promise<LiveSession> {
    const id = makeSafeId('live');
    const now = new Date().toISOString();
    const newSession: LiveSession = {
      ...data,
      id,
      roomCode: generateRoomCode(),
      startedAt: data.status === 'live' ? now : undefined,
      createdAt: now,
      updatedAt: now
    };

    const payload: Record<string, any> = { ...newSession };
    Object.keys(payload).forEach(k => payload[k] === undefined && delete payload[k]);

    const local = readLS<LiveSession[]>(LS_KEYS.SESSIONS, []);
    writeLS(LS_KEYS.SESSIONS, [newSession, ...local]);
    notifyLocalChange(LS_KEYS.SESSIONS);

    if (auth.currentUser) {
      try {
        await setDoc(doc(db, 'liveSessions', id), payload);
      } catch (err) {
        if (isPermissionError(err)) {
          handleFirestoreError(err, OperationType.CREATE, `liveSessions/${id}`);
        }
        console.warn('Firestore create liveSession fallback note:', err);
      }
    }

    if (newSession.status === 'live') {
      void this.notifyStudentsSessionStarted(newSession);
    }

    return newSession;
  },

  async notifyStudentsSessionStarted(session: LiveSession, reping = false): Promise<number> {
    const recipientIds = new Set<string>();

    // 1. Local accounts (demo / created students)
    try {
      const rawAcc = localStorage.getItem('nextgen_lms_accounts_v1');
      if (rawAcc) {
        const accounts = JSON.parse(rawAcc) as Array<{ uid?: string; role?: string; active?: boolean }>;
        for (const acc of accounts) {
          if (acc.uid && acc.role === 'student' && acc.active !== false) {
            recipientIds.add(acc.uid);
          }
        }
      }
    } catch {
      // ignore
    }

    // 2. Local enrollments for this course
    try {
      const rawEnr = localStorage.getItem('nextgen_lms_enrollments_v1');
      if (rawEnr) {
        const list = JSON.parse(rawEnr) as Array<{ studentId?: string; courseId?: string }>;
        for (const e of list) {
          if (e.studentId && (!session.courseId || session.courseId === 'general-live' || e.courseId === session.courseId)) {
            recipientIds.add(e.studentId);
          }
        }
      }
    } catch {
      // ignore
    }

    // 3. Firestore students + course enrollments + accepted join requests
    if (auth.currentUser) {
      try {
        const [usersSnap, enrSnap, reqSnap] = await Promise.all([
          getDocs(query(collection(db, 'users'), where('role', '==', 'student'))).catch(() => null),
          session.courseId && session.courseId !== 'general-live'
            ? getDocs(query(collection(db, 'enrollments'), where('courseId', '==', session.courseId))).catch(() => null)
            : Promise.resolve(null),
          session.courseId && session.courseId !== 'general-live'
            ? getDocs(query(collection(db, 'courseJoinRequests'), where('courseId', '==', session.courseId))).catch(() => null)
            : Promise.resolve(null)
        ]);

        usersSnap?.forEach(d => {
          const data = d.data() as { uid?: string; active?: boolean };
          if (data.active !== false) {
            recipientIds.add(data.uid || d.id);
          }
        });
        enrSnap?.forEach(d => {
          const data = d.data() as { studentId?: string };
          if (data.studentId) recipientIds.add(data.studentId);
        });
        reqSnap?.forEach(d => {
          const data = d.data() as { studentId?: string; status?: string };
          if (data.studentId && data.status === 'accepted') recipientIds.add(data.studentId);
        });
      } catch (err) {
        console.warn('collect students for live notification note:', err);
      }
    }

    // Exclude host teacher themselves
    if (session.teacherId) {
      recipientIds.delete(session.teacherId);
    }

    const now = new Date().toISOString();
    const suffix = reping ? `_${Date.now().toString(36)}` : '';
    const recipients = Array.from(recipientIds);

    await Promise.all(
      recipients.map(studentUid =>
        lmsService.createNotification(
          {
            userId: studentUid,
            title: 'Jonli dars boshlandi!',
            message: `${session.teacherName} «${session.title}» (${session.courseTitle}) sinxron darsini boshladi. Xona kodi: ${session.roomCode}`,
            type: 'live',
            read: false,
            createdAt: now,
            link: 'live-sessions',
            sessionId: session.id,
            roomCode: session.roomCode,
            courseId: session.courseId,
            teacherName: session.teacherName
          },
          `notif_live_${session.id}_${studentUid}${suffix}`
        )
      )
    );

    return recipients.length;
  },

  async updateSession(sessionId: string, updates: Partial<LiveSession>): Promise<void> {
    const now = new Date().toISOString();
    const cleanUpdates: Record<string, any> = { ...updates, updatedAt: now };
    Object.keys(cleanUpdates).forEach(k => cleanUpdates[k] === undefined && delete cleanUpdates[k]);

    const local = readLS<LiveSession[]>(LS_KEYS.SESSIONS, []);
    const previousSession = local.find(s => s.id === sessionId);
    const updatedLocal = local.map(s => (s.id === sessionId ? { ...s, ...cleanUpdates } : s));
    writeLS(LS_KEYS.SESSIONS, updatedLocal);
    notifyLocalChange(LS_KEYS.SESSIONS);

    let fullSession: LiveSession | undefined = updatedLocal.find(s => s.id === sessionId);

    if (auth.currentUser) {
      try {
        await updateDoc(doc(db, 'liveSessions', sessionId), cleanUpdates);
        if (!fullSession && updates.status === 'live') {
          const snap = await getDoc(doc(db, 'liveSessions', sessionId));
          if (snap.exists()) {
            fullSession = { id: snap.id, ...snap.data() } as LiveSession;
          }
        }
      } catch (err) {
        if (isPermissionError(err)) {
          handleFirestoreError(err, OperationType.UPDATE, `liveSessions/${sessionId}`);
        }
        console.warn('Firestore update liveSession note:', err);
      }
    }

    if (updates.status === 'live' && previousSession?.status !== 'live' && fullSession) {
      void this.notifyStudentsSessionStarted(fullSession);
    }
  },

  async deleteSession(sessionId: string): Promise<void> {
    const local = readLS<LiveSession[]>(LS_KEYS.SESSIONS, []);
    writeLS(LS_KEYS.SESSIONS, local.filter(s => s.id !== sessionId));
    notifyLocalChange(LS_KEYS.SESSIONS);

    if (!auth.currentUser) return;
    try {
      await deleteDoc(doc(db, 'liveSessions', sessionId));
    } catch (err) {
      if (isPermissionError(err)) {
        handleFirestoreError(err, OperationType.DELETE, `liveSessions/${sessionId}`);
      }
      console.warn('Firestore delete liveSession note:', err);
    }
  },

  // ==========================================
  // PARTICIPANTS & RAISE HAND
  // ==========================================
  subscribeToParticipants(
    sessionId: string,
    onUpdate: (participants: LiveParticipant[]) => void
  ): Unsubscribe {
    const emitLocal = () => {
      const map = readLS<Record<string, LiveParticipant[]>>(LS_KEYS.PARTICIPANTS, {});
      onUpdate(map[sessionId] || []);
    };

    if (!auth.currentUser) {
      emitLocal();
      return subscribeLocalKey(LS_KEYS.PARTICIPANTS, emitLocal);
    }

    const q = query(collection(db, 'liveSessions', sessionId, 'participants'));
    return onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map(d => d.data() as LiveParticipant);
        list.sort((a, b) => {
          if (a.role === 'teacher' && b.role !== 'teacher') return -1;
          if (b.role === 'teacher' && a.role !== 'teacher') return 1;
          if (a.handRaised && !b.handRaised) return -1;
          if (b.handRaised && !a.handRaised) return 1;
          return a.displayName.localeCompare(b.displayName);
        });
        onUpdate(list);
      },
      (err) => {
        if (isPermissionError(err)) {
          handleFirestoreError(err, OperationType.LIST, `liveSessions/${sessionId}/participants`);
        }
        emitLocal();
      }
    );
  },

  async joinSession(sessionId: string, participant: LiveParticipant): Promise<void> {
    const map = readLS<Record<string, LiveParticipant[]>>(LS_KEYS.PARTICIPANTS, {});
    const current = (map[sessionId] || []).filter(p => p.uid !== participant.uid);
    map[sessionId] = [participant, ...current];
    writeLS(LS_KEYS.PARTICIPANTS, map);
    notifyLocalChange(LS_KEYS.PARTICIPANTS);

    if (!auth.currentUser) return;
    try {
      await setDoc(
        doc(db, 'liveSessions', sessionId, 'participants', participant.uid),
        participant,
        { merge: true }
      );
    } catch (err) {
      if (isPermissionError(err)) {
        handleFirestoreError(err, OperationType.WRITE, `liveSessions/${sessionId}/participants/${participant.uid}`);
      }
      console.warn('joinSession note:', err);
    }
  },

  async updateParticipant(
    sessionId: string,
    uid: string,
    updates: Partial<LiveParticipant>
  ): Promise<void> {
    const now = new Date().toISOString();
    const cleanUpdates: Record<string, any> = { ...updates, lastSeenAt: now };
    Object.keys(cleanUpdates).forEach(k => cleanUpdates[k] === undefined && delete cleanUpdates[k]);

    const map = readLS<Record<string, LiveParticipant[]>>(LS_KEYS.PARTICIPANTS, {});
    map[sessionId] = (map[sessionId] || []).map(p => (p.uid === uid ? { ...p, ...cleanUpdates } : p));
    writeLS(LS_KEYS.PARTICIPANTS, map);
    notifyLocalChange(LS_KEYS.PARTICIPANTS);

    if (!auth.currentUser) return;
    try {
      await updateDoc(doc(db, 'liveSessions', sessionId, 'participants', uid), cleanUpdates);
    } catch (err) {
      if (isPermissionError(err)) {
        handleFirestoreError(err, OperationType.UPDATE, `liveSessions/${sessionId}/participants/${uid}`);
      }
      console.warn('updateParticipant note:', err);
    }
  },

  async leaveSession(sessionId: string, uid: string): Promise<void> {
    const map = readLS<Record<string, LiveParticipant[]>>(LS_KEYS.PARTICIPANTS, {});
    map[sessionId] = (map[sessionId] || []).map(p =>
      p.uid === uid
        ? { ...p, isOnline: false, handRaised: false, micEnabled: false, camEnabled: false, lastSeenAt: new Date().toISOString() }
        : p
    );
    writeLS(LS_KEYS.PARTICIPANTS, map);
    notifyLocalChange(LS_KEYS.PARTICIPANTS);

    if (!auth.currentUser) return;
    try {
      await updateDoc(doc(db, 'liveSessions', sessionId, 'participants', uid), {
        isOnline: false,
        handRaised: false,
        micEnabled: false,
        camEnabled: false,
        lastSeenAt: new Date().toISOString()
      });
    } catch {
      // ignore if session ended/deleted
    }
  },

  // ==========================================
  // REAL-TIME CLASSROOM CHAT
  // ==========================================
  subscribeToMessages(
    sessionId: string,
    onUpdate: (messages: LiveChatMessage[]) => void
  ): Unsubscribe {
    const emitLocal = () => {
      const map = readLS<Record<string, LiveChatMessage[]>>(LS_KEYS.MESSAGES, {});
      onUpdate(map[sessionId] || []);
    };

    if (!auth.currentUser) {
      emitLocal();
      return subscribeLocalKey(LS_KEYS.MESSAGES, emitLocal);
    }

    const q = query(
      collection(db, 'liveSessions', sessionId, 'messages'),
      orderBy('createdAt', 'asc')
    );
    return onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map(d => ({ id: d.id, ...d.data() } as LiveChatMessage));
        onUpdate(list);
      },
      (err) => {
        if (isPermissionError(err)) {
          handleFirestoreError(err, OperationType.LIST, `liveSessions/${sessionId}/messages`);
        }
        emitLocal();
      }
    );
  },

  async sendMessage(
    sessionId: string,
    msg: Omit<LiveChatMessage, 'id' | 'sessionId' | 'createdAt'>
  ): Promise<void> {
    const id = makeSafeId('msg');
    const fullMsg: LiveChatMessage = {
      ...msg,
      id,
      sessionId,
      text: msg.text.trim(),
      createdAt: new Date().toISOString()
    };

    const map = readLS<Record<string, LiveChatMessage[]>>(LS_KEYS.MESSAGES, {});
    map[sessionId] = [...(map[sessionId] || []), fullMsg];
    writeLS(LS_KEYS.MESSAGES, map);
    notifyLocalChange(LS_KEYS.MESSAGES);

    if (!auth.currentUser) return;
    try {
      await setDoc(doc(db, 'liveSessions', sessionId, 'messages', id), fullMsg);
    } catch (err) {
      if (isPermissionError(err)) {
        handleFirestoreError(err, OperationType.CREATE, `liveSessions/${sessionId}/messages/${id}`);
      }
      console.warn('sendMessage note:', err);
    }
  },

  // ==========================================
  // LIVE COMPREHENSION POLLS
  // ==========================================
  subscribeToPolls(sessionId: string, onUpdate: (polls: LivePoll[]) => void): Unsubscribe {
    const emitLocal = () => {
      const map = readLS<Record<string, LivePoll[]>>(LS_KEYS.POLLS, {});
      onUpdate(map[sessionId] || []);
    };

    if (!auth.currentUser) {
      emitLocal();
      return subscribeLocalKey(LS_KEYS.POLLS, emitLocal);
    }

    const q = query(
      collection(db, 'liveSessions', sessionId, 'polls'),
      orderBy('createdAt', 'desc')
    );
    return onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map(d => ({ id: d.id, ...d.data() } as LivePoll));
        onUpdate(list);
      },
      (err) => {
        if (isPermissionError(err)) {
          handleFirestoreError(err, OperationType.LIST, `liveSessions/${sessionId}/polls`);
        }
        emitLocal();
      }
    );
  },

  async createPoll(
    sessionId: string,
    question: string,
    options: string[],
    createdBy: string
  ): Promise<void> {
    const id = makeSafeId('poll');
    const poll: LivePoll = {
      id,
      sessionId,
      question: question.trim(),
      options: options.map(o => o.trim()).filter(Boolean),
      votes: {},
      createdBy,
      isOpen: true,
      createdAt: new Date().toISOString()
    };

    const map = readLS<Record<string, LivePoll[]>>(LS_KEYS.POLLS, {});
    map[sessionId] = [poll, ...(map[sessionId] || [])];
    writeLS(LS_KEYS.POLLS, map);
    notifyLocalChange(LS_KEYS.POLLS);

    if (!auth.currentUser) return;
    try {
      await setDoc(doc(db, 'liveSessions', sessionId, 'polls', id), poll);
    } catch (err) {
      if (isPermissionError(err)) {
        handleFirestoreError(err, OperationType.CREATE, `liveSessions/${sessionId}/polls/${id}`);
      }
      console.warn('createPoll note:', err);
    }
  },

  async votePoll(sessionId: string, pollId: string, uid: string, optionIndex: number): Promise<void> {
    const map = readLS<Record<string, LivePoll[]>>(LS_KEYS.POLLS, {});
    map[sessionId] = (map[sessionId] || []).map(p =>
      p.id === pollId ? { ...p, votes: { ...(p.votes || {}), [uid]: optionIndex } } : p
    );
    writeLS(LS_KEYS.POLLS, map);
    notifyLocalChange(LS_KEYS.POLLS);

    if (!auth.currentUser) return;
    try {
      await updateDoc(doc(db, 'liveSessions', sessionId, 'polls', pollId), {
        [`votes.${uid}`]: optionIndex
      });
    } catch (err) {
      if (isPermissionError(err)) {
        handleFirestoreError(err, OperationType.UPDATE, `liveSessions/${sessionId}/polls/${pollId}`);
      }
      console.warn('votePoll note:', err);
    }
  },

  async togglePollOpen(sessionId: string, pollId: string, isOpen: boolean): Promise<void> {
    const map = readLS<Record<string, LivePoll[]>>(LS_KEYS.POLLS, {});
    map[sessionId] = (map[sessionId] || []).map(p => (p.id === pollId ? { ...p, isOpen } : p));
    writeLS(LS_KEYS.POLLS, map);
    notifyLocalChange(LS_KEYS.POLLS);

    if (!auth.currentUser) return;
    try {
      await updateDoc(doc(db, 'liveSessions', sessionId, 'polls', pollId), { isOpen });
    } catch (err) {
      if (isPermissionError(err)) {
        handleFirestoreError(err, OperationType.UPDATE, `liveSessions/${sessionId}/polls/${pollId}`);
      }
      console.warn('togglePollOpen note:', err);
    }
  },

  // ==========================================
  // COLLABORATIVE WHITEBOARD STROKES
  // ==========================================
  subscribeToBoardStrokes(
    sessionId: string,
    onUpdate: (strokes: BoardStroke[]) => void
  ): Unsubscribe {
    const emitLocal = () => {
      const map = readLS<Record<string, BoardStroke[]>>(LS_KEYS.STROKES, {});
      onUpdate(map[sessionId] || []);
    };

    if (!auth.currentUser) {
      emitLocal();
      return subscribeLocalKey(LS_KEYS.STROKES, emitLocal);
    }

    const q = query(
      collection(db, 'liveSessions', sessionId, 'boardStrokes'),
      orderBy('createdAt', 'asc')
    );
    return onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map(d => ({ id: d.id, ...d.data() } as BoardStroke));
        onUpdate(list);
      },
      (err) => {
        if (isPermissionError(err)) {
          handleFirestoreError(err, OperationType.LIST, `liveSessions/${sessionId}/boardStrokes`);
        }
        emitLocal();
      }
    );
  },

  async addBoardStroke(
    sessionId: string,
    stroke: Omit<BoardStroke, 'id' | 'sessionId' | 'createdAt'>
  ): Promise<void> {
    const id = makeSafeId('stk');
    const fullStroke: BoardStroke = {
      ...stroke,
      id,
      sessionId,
      createdAt: new Date().toISOString()
    };

    const payload: Record<string, any> = { ...fullStroke };
    if (payload.text === undefined) delete payload.text;

    const map = readLS<Record<string, BoardStroke[]>>(LS_KEYS.STROKES, {});
    map[sessionId] = [...(map[sessionId] || []), fullStroke];
    writeLS(LS_KEYS.STROKES, map);
    notifyLocalChange(LS_KEYS.STROKES);

    if (!auth.currentUser) return;
    try {
      await setDoc(doc(db, 'liveSessions', sessionId, 'boardStrokes', id), payload);
    } catch (err) {
      if (isPermissionError(err)) {
        handleFirestoreError(err, OperationType.CREATE, `liveSessions/${sessionId}/boardStrokes/${id}`);
      }
      console.warn('addBoardStroke note:', err);
    }
  },

  async deleteBoardStroke(sessionId: string, strokeId: string): Promise<void> {
    const map = readLS<Record<string, BoardStroke[]>>(LS_KEYS.STROKES, {});
    map[sessionId] = (map[sessionId] || []).filter(s => s.id !== strokeId);
    writeLS(LS_KEYS.STROKES, map);
    notifyLocalChange(LS_KEYS.STROKES);

    if (!auth.currentUser) return;
    try {
      await deleteDoc(doc(db, 'liveSessions', sessionId, 'boardStrokes', strokeId));
    } catch (err) {
      if (isPermissionError(err)) {
        handleFirestoreError(err, OperationType.DELETE, `liveSessions/${sessionId}/boardStrokes/${strokeId}`);
      }
      console.warn('deleteBoardStroke note:', err);
    }
  },

  async clearBoard(sessionId: string, strokes: BoardStroke[]): Promise<void> {
    const map = readLS<Record<string, BoardStroke[]>>(LS_KEYS.STROKES, {});
    map[sessionId] = [];
    writeLS(LS_KEYS.STROKES, map);
    notifyLocalChange(LS_KEYS.STROKES);

    if (!auth.currentUser) return;
    try {
      await Promise.all(
        strokes.map(s => deleteDoc(doc(db, 'liveSessions', sessionId, 'boardStrokes', s.id)).catch(() => {}))
      );
    } catch (err) {
      if (isPermissionError(err)) {
        handleFirestoreError(err, OperationType.DELETE, `liveSessions/${sessionId}/boardStrokes`);
      }
    }
  },

  // ==========================================
  // WEBRTC PEER SIGNALING (Firestore + Local/BroadcastChannel)
  // ==========================================
  subscribeToSignals(
    sessionId: string,
    myUid: string,
    onSignal: (signals: LiveSignal[]) => void
  ): Unsubscribe {
    const emitLocal = () => {
      const map = readLS<Record<string, LiveSignal[]>>(LS_KEYS.SIGNALS, {});
      const mine = (map[sessionId] || []).filter(s => s.toUid === myUid);
      if (mine.length > 0) onSignal(mine);
    };

    const unsubLocal = subscribeLocalKey(LS_KEYS.SIGNALS, emitLocal);
    emitLocal();

    let unsubFirestore: Unsubscribe = () => {};
    if (auth.currentUser) {
      const q = query(
        collection(db, 'liveSessions', sessionId, 'signals'),
        where('toUid', '==', myUid)
      );
      unsubFirestore = onSnapshot(
        q,
        (snap) => {
          const list = snap.docs.map(d => ({ id: d.id, ...d.data() } as LiveSignal));
          if (list.length > 0) onSignal(list);
        },
        (err) => {
          console.warn('subscribeToSignals note:', err);
        }
      );
    }

    return () => {
      unsubLocal();
      unsubFirestore();
    };
  },

  async sendSignal(
    sessionId: string,
    signal: Omit<LiveSignal, 'id' | 'sessionId' | 'createdAt'>
  ): Promise<void> {
    const id = makeSafeId('sig');
    const fullSignal: LiveSignal = {
      ...signal,
      id,
      sessionId,
      createdAt: new Date().toISOString()
    };

    const map = readLS<Record<string, LiveSignal[]>>(LS_KEYS.SIGNALS, {});
    map[sessionId] = [...(map[sessionId] || []).slice(-60), fullSignal];
    writeLS(LS_KEYS.SIGNALS, map);
    notifyLocalChange(LS_KEYS.SIGNALS);

    if (!auth.currentUser) return;
    try {
      await setDoc(doc(db, 'liveSessions', sessionId, 'signals', id), fullSignal);
    } catch (err) {
      console.warn('sendSignal note:', err);
    }
  },

  async deleteSignal(sessionId: string, signalId: string): Promise<void> {
    const map = readLS<Record<string, LiveSignal[]>>(LS_KEYS.SIGNALS, {});
    if (map[sessionId]) {
      map[sessionId] = map[sessionId].filter(s => s.id !== signalId);
      writeLS(LS_KEYS.SIGNALS, map);
    }

    if (!auth.currentUser) return;
    try {
      await deleteDoc(doc(db, 'liveSessions', sessionId, 'signals', signalId));
    } catch {
      // ignore
    }
  }
};
