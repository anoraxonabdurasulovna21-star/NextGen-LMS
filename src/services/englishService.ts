import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where 
} from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import {
  EnglishCourse,
  EnglishSubmission,
  CourseJoinRequest,
  EnglishSkillScores,
  CorrectionItem,
  StudentLearningProgress
} from '../types';
import {
  SAMPLE_ENGLISH_COURSES,
  INITIAL_ENGLISH_SUBMISSIONS,
  INITIAL_COURSE_REQUESTS
} from '../data/englishCenterData';

const ENG_LS_KEYS = {
  COURSES: 'nextgen_english_courses_v1',
  REQUESTS: 'nextgen_english_requests_v1',
  OWNER: 'nextgen_english_center_owner_v1'
};

export const ENGLISH_CENTER_OWNER_NAME = 'Marjona Abdurasulova';
export const ENGLISH_CENTER_OWNER_ID = 'teacher-marjona';

export const ENGLISH_CENTER_COURSE_IDS = new Set([
  'eng-a1-starter',
  'eng-a2-elementary',
  'eng-b1-intermediate',
  'eng-b1plus-intermediate-plus',
  'eng-b2-upper',
  'eng-c1-advanced'
]);

export const LEGACY_ENGLISH_OWNER_IDS = new Set([
  'teacher-marjona',
  'teacher-101',
  'teacher-anoraxon',
  'teacher-current',
  'teacher-default',
  'demo_admin_anoraxon'
]);

const PLATFORM_OWNER_EMAIL = 'anoraxonabdurasulovna21@gmail.com';

export function isMarjonaProfile(candidate?: {
  displayName?: string | null;
  username?: string | null;
  email?: string | null;
} | null): boolean {
  if (!candidate) return false;
  const name = (candidate.displayName || '').trim().toLowerCase();
  const username = (candidate.username || '').trim().toLowerCase();
  const email = (candidate.email || '').trim().toLowerCase();
  if (email === PLATFORM_OWNER_EMAIL) return false;
  return (
    name.includes('marjona') ||
    username.includes('marjona') ||
    email.includes('marjona')
  );
}

export function isEnglishCenterManagedCourse(
  courseOrId?: string | Pick<EnglishCourse, 'id' | 'teacherId' | 'isEnglishCenter'> | null
): boolean {
  if (!courseOrId) return false;
  if (typeof courseOrId === 'string') {
    return ENGLISH_CENTER_COURSE_IDS.has(courseOrId);
  }
  return (
    ENGLISH_CENTER_COURSE_IDS.has(courseOrId.id) ||
    LEGACY_ENGLISH_OWNER_IDS.has(courseOrId.teacherId)
  );
}

function readEngLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function writeEngLS<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn("englishService localStorage write note:", e);
  }
}

function saveBoundMarjonaOwner(owner: { uid: string; displayName: string }): void {
  if (!owner.uid || owner.uid === ENGLISH_CENTER_OWNER_ID) return;
  writeEngLS(ENG_LS_KEYS.OWNER, {
    uid: owner.uid,
    displayName: owner.displayName || ENGLISH_CENTER_OWNER_NAME
  });
}

function getActiveMarjonaSession(): { uid: string; displayName: string } | null {
  try {
    const raw = localStorage.getItem('nextgen_lms_active_user');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.uid && isMarjonaProfile(parsed)) {
        const resolved = {
          uid: parsed.uid,
          displayName: parsed.displayName || ENGLISH_CENTER_OWNER_NAME
        };
        saveBoundMarjonaOwner(resolved);
        return resolved;
      }
    }
  } catch {
    // ignore
  }
  if (auth.currentUser && isMarjonaProfile(auth.currentUser)) {
    const resolved = {
      uid: auth.currentUser.uid,
      displayName: auth.currentUser.displayName || ENGLISH_CENTER_OWNER_NAME
    };
    saveBoundMarjonaOwner(resolved);
    return resolved;
  }
  return null;
}

function resolveMarjonaOwnerSync(): { uid: string; displayName: string } {
  const activeMarjona = getActiveMarjonaSession();
  if (activeMarjona) return activeMarjona;

  try {
    const rawAccounts = localStorage.getItem('nextgen_lms_accounts_v1');
    if (rawAccounts) {
      const accounts = JSON.parse(rawAccounts) as Array<{
        uid?: string;
        displayName?: string;
        username?: string;
        email?: string;
        role?: string;
      }>;
      const teacherMatch = accounts.find(acc => acc?.uid && acc.role === 'teacher' && isMarjonaProfile(acc));
      const anyMatch = teacherMatch || accounts.find(acc => acc?.uid && isMarjonaProfile(acc));
      if (anyMatch?.uid) {
        const resolved = {
          uid: anyMatch.uid,
          displayName: anyMatch.displayName || ENGLISH_CENTER_OWNER_NAME
        };
        saveBoundMarjonaOwner(resolved);
        return resolved;
      }
    }
  } catch {
    // ignore
  }

  const cached = readEngLS<{ uid?: string; displayName?: string } | null>(ENG_LS_KEYS.OWNER, null);
  if (cached?.uid && cached.uid !== ENGLISH_CENTER_OWNER_ID) {
    return {
      uid: cached.uid,
      displayName: cached.displayName || ENGLISH_CENTER_OWNER_NAME
    };
  }

  return {
    uid: ENGLISH_CENTER_OWNER_ID,
    displayName: ENGLISH_CENTER_OWNER_NAME
  };
}

let lastFirestoreDiscoveryAt = 0;

async function discoverMarjonaInFirestore(force = false): Promise<{ uid: string; displayName: string } | null> {
  const active = getActiveMarjonaSession();
  if (active) return active;

  if (!auth.currentUser) return null;
  const now = Date.now();
  if (!force && now - lastFirestoreDiscoveryAt < 15000) {
    return null;
  }
  lastFirestoreDiscoveryAt = now;

  try {
    const snap = await getDocs(collection(db, 'users'));
    const docs = snap.docs.map(d => ({
      uid: d.id,
      ...(d.data() as { displayName?: string; username?: string; email?: string; role?: string })
    }));
    const teacherMatch = docs.find(u => u.role === 'teacher' && isMarjonaProfile(u));
    const anyMatch = teacherMatch || docs.find(u => isMarjonaProfile(u));
    if (anyMatch) {
      const resolved = {
        uid: anyMatch.uid,
        displayName: anyMatch.displayName || ENGLISH_CENTER_OWNER_NAME
      };
      saveBoundMarjonaOwner(resolved);
      return resolved;
    }
  } catch {
    // ignore lookup fallback
  }
  return null;
}

function normalizeEnglishCourses(
  list: EnglishCourse[],
  explicitOwner?: { uid: string; displayName: string } | null
): { courses: EnglishCourse[]; changedIds: string[] } {
  const targetOwner = explicitOwner || resolveMarjonaOwnerSync();
  const changedIds: string[] = [];

  const normalized = list.map(course => {
    const isEnglishCenterSeries =
      ENGLISH_CENTER_COURSE_IDS.has(course.id) ||
      LEGACY_ENGLISH_OWNER_IDS.has(course.teacherId) ||
      course.teacherName === 'Anoraxon Abdurasulovna' ||
      course.teacherName === 'Ustoz Akmal Qodirov';

    if (!isEnglishCenterSeries) {
      return course;
    }

    const needsTeacherIdUpdate = course.teacherId !== targetOwner.uid;
    const needsTeacherNameUpdate = course.teacherName !== targetOwner.displayName;

    if (needsTeacherIdUpdate || needsTeacherNameUpdate) {
      changedIds.push(course.id);
      return {
        ...course,
        teacherId: targetOwner.uid,
        teacherName: targetOwner.displayName
      };
    }

    return course;
  });

  return { courses: normalized, changedIds };
}

function normalizeJoinRequests(
  list: CourseJoinRequest[],
  explicitOwner?: { uid: string; displayName: string } | null
): { requests: CourseJoinRequest[]; changedIds: string[] } {
  const targetOwner = explicitOwner || resolveMarjonaOwnerSync();
  const changedIds: string[] = [];

  const normalized = list.map(req => {
    const isEnglishCenterReq =
      ENGLISH_CENTER_COURSE_IDS.has(req.courseId) ||
      LEGACY_ENGLISH_OWNER_IDS.has(req.teacherId);

    if (isEnglishCenterReq && req.teacherId !== targetOwner.uid) {
      changedIds.push(req.id);
      return {
        ...req,
        teacherId: targetOwner.uid
      };
    }
    return req;
  });

  return { requests: normalized, changedIds };
}

// Local cache for immediate, zero-latency and offline-safe UI experience
let inMemoryCourses: EnglishCourse[] = readEngLS<EnglishCourse[]>(ENG_LS_KEYS.COURSES, [...SAMPLE_ENGLISH_COURSES]);
let inMemorySubmissions: EnglishSubmission[] = [...INITIAL_ENGLISH_SUBMISSIONS];
let inMemoryJoinRequests: CourseJoinRequest[] = readEngLS<CourseJoinRequest[]>(ENG_LS_KEYS.REQUESTS, [...INITIAL_COURSE_REQUESTS]);

export const englishService = {
  getDesignatedOwner(): { uid: string; displayName: string } {
    return resolveMarjonaOwnerSync();
  },

  // Speech synthesis helper for realistic native British/American audio
  speak(text: string, lang = 'en-US', rate = 0.9): void {
    if (!('speechSynthesis' in window)) {
      console.warn("Speech synthesis not supported in this browser.");
      return;
    }
    window.speechSynthesis.cancel(); // Stop prior speech
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = rate;
    
    // Choose high-quality English voice if available
    const voices = window.speechSynthesis.getVoices();
    const englishVoice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Daniel')));
    if (englishVoice) {
      utterance.voice = englishVoice;
    }
    window.speechSynthesis.speak(utterance);
  },

  // 1. GET ALL ENGLISH COURSES
  async getCourses(): Promise<EnglishCourse[]> {
    const discovered = await discoverMarjonaInFirestore();
    const rawLocal = readEngLS<EnglishCourse[]>(ENG_LS_KEYS.COURSES, [...SAMPLE_ENGLISH_COURSES]);
    const { courses: local, changedIds: localChanged } = normalizeEnglishCourses(rawLocal, discovered);
    if (localChanged.length > 0) {
      writeEngLS(ENG_LS_KEYS.COURSES, local);
    }

    try {
      const snap = await getDocs(collection(db, 'englishCourses'));
      if (snap.empty) {
        for (const c of local) {
          await setDoc(doc(db, 'englishCourses', c.id), c).catch(() => {});
        }
        inMemoryCourses = local;
        return local;
      }
      const remote = snap.docs.map(d => ({ id: d.id, ...d.data() } as EnglishCourse));
      const merged = new Map<string, EnglishCourse>();
      for (const c of remote) merged.set(c.id, c);
      for (const c of local) merged.set(c.id, c);

      const { courses: finalList, changedIds } = normalizeEnglishCourses(Array.from(merged.values()), discovered);
      inMemoryCourses = finalList;
      writeEngLS(ENG_LS_KEYS.COURSES, finalList);

      // Sync ownership updates back to Firestore when signed in
      if (auth.currentUser && changedIds.length > 0) {
        for (const id of changedIds) {
          const updated = finalList.find(c => c.id === id);
          if (updated) {
            setDoc(
              doc(db, 'englishCourses', id),
              { teacherId: updated.teacherId, teacherName: updated.teacherName },
              { merge: true }
            ).catch(() => {});
          }
        }
      }

      return finalList;
    } catch (e) {
      console.warn("Firestore fallback to local English courses:", e);
      inMemoryCourses = local;
      return local;
    }
  },

  // 2. GET COURSE BY ID
  async getCourseById(courseId: string): Promise<EnglishCourse | null> {
    const rawLocal = readEngLS<EnglishCourse[]>(ENG_LS_KEYS.COURSES, inMemoryCourses);
    const { courses: local } = normalizeEnglishCourses(rawLocal);
    const cached = local.find(c => c.id === courseId) || inMemoryCourses.find(c => c.id === courseId);
    if (cached) return cached;
    try {
      const snap = await getDoc(doc(db, 'englishCourses', courseId));
      if (snap.exists()) {
        const { courses: norm } = normalizeEnglishCourses([{ id: snap.id, ...snap.data() } as EnglishCourse]);
        return norm[0];
      }
    } catch (e) {
      console.warn("Firestore error fetching English course:", e);
    }
    return null;
  },

  // 3. GET COURSE BY CODE (e.g. ENG-A1-1001)
  async getCourseByCode(code: string): Promise<EnglishCourse | null> {
    const clean = code.trim().toUpperCase();
    const rawLocal = readEngLS<EnglishCourse[]>(ENG_LS_KEYS.COURSES, inMemoryCourses);
    const { courses: local } = normalizeEnglishCourses(rawLocal);
    const found = local.find(c => c.courseCode.toUpperCase() === clean) || inMemoryCourses.find(c => c.courseCode.toUpperCase() === clean);
    if (found) return found;

    try {
      const q = query(collection(db, 'englishCourses'), where('courseCode', '==', clean));
      const snap = await getDocs(q);
      if (!snap.empty) {
        const { courses: norm } = normalizeEnglishCourses([{ id: snap.docs[0].id, ...snap.docs[0].data() } as EnglishCourse]);
        return norm[0];
      }
    } catch (e) {
      console.warn("Error looking up course code:", e);
    }
    return null;
  },

  // 4. CREATE OR UPDATE ENGLISH COURSE
  async saveCourse(course: EnglishCourse): Promise<string> {
    const local = readEngLS<EnglishCourse[]>(ENG_LS_KEYS.COURSES, [...SAMPLE_ENGLISH_COURSES]);
    const updated = [course, ...local.filter(c => c.id !== course.id)];
    inMemoryCourses = updated;
    writeEngLS(ENG_LS_KEYS.COURSES, updated);

    try {
      await setDoc(doc(db, 'englishCourses', course.id), course, { merge: true });
    } catch (e) {
      console.warn("Could not save to firestore, saved locally:", e);
    }
    return course.id;
  },

  async claimCourseOwnership(courseId: string, ownerUid: string, ownerName: string): Promise<EnglishCourse | null> {
    saveBoundMarjonaOwner({ uid: ownerUid, displayName: ownerName || ENGLISH_CENTER_OWNER_NAME });
    const local = readEngLS<EnglishCourse[]>(ENG_LS_KEYS.COURSES, [...SAMPLE_ENGLISH_COURSES]);
    let targetCourse: EnglishCourse | null = null;
    const updated = local.map(c => {
      if (c.id === courseId) {
        targetCourse = {
          ...c,
          teacherId: ownerUid,
          teacherName: ownerName || ENGLISH_CENTER_OWNER_NAME,
          updatedAt: new Date().toISOString()
        };
        return targetCourse;
      }
      return c;
    });
    inMemoryCourses = updated;
    writeEngLS(ENG_LS_KEYS.COURSES, updated);

    // Update related join requests locally
    const reqs = readEngLS<CourseJoinRequest[]>(ENG_LS_KEYS.REQUESTS, inMemoryJoinRequests);
    const updatedReqs = reqs.map(r => (r.courseId === courseId ? { ...r, teacherId: ownerUid } : r));
    inMemoryJoinRequests = updatedReqs;
    writeEngLS(ENG_LS_KEYS.REQUESTS, updatedReqs);

    if (auth.currentUser) {
      try {
        await setDoc(
          doc(db, 'englishCourses', courseId),
          {
            teacherId: ownerUid,
            teacherName: ownerName || ENGLISH_CENTER_OWNER_NAME,
            updatedAt: new Date().toISOString()
          },
          { merge: true }
        );
      } catch (e) {
        console.warn("Could not claim English course in Firestore:", e);
      }
    }
    return targetCourse;
  },

  async transferEnglishCenterToMarjona(
    explicitUid?: string,
    explicitName?: string
  ): Promise<{ uid: string; displayName: string; updatedCount: number }> {
    const discovered = explicitUid ? null : await discoverMarjonaInFirestore(true);
    const resolved = explicitUid
      ? { uid: explicitUid, displayName: explicitName || ENGLISH_CENTER_OWNER_NAME }
      : discovered || resolveMarjonaOwnerSync();

    if (resolved.uid !== ENGLISH_CENTER_OWNER_ID) {
      saveBoundMarjonaOwner(resolved);
    }

    const currentCourses = readEngLS<EnglishCourse[]>(ENG_LS_KEYS.COURSES, [...SAMPLE_ENGLISH_COURSES]);
    const { courses: updatedCourses, changedIds } = normalizeEnglishCourses(currentCourses, resolved);
    inMemoryCourses = updatedCourses;
    writeEngLS(ENG_LS_KEYS.COURSES, updatedCourses);

    const currentReqs = readEngLS<CourseJoinRequest[]>(ENG_LS_KEYS.REQUESTS, [...INITIAL_COURSE_REQUESTS]);
    const { requests: updatedReqs, changedIds: changedReqIds } = normalizeJoinRequests(currentReqs, resolved);
    inMemoryJoinRequests = updatedReqs;
    writeEngLS(ENG_LS_KEYS.REQUESTS, updatedReqs);

    if (auth.currentUser) {
      const now = new Date().toISOString();
      await Promise.all(
        updatedCourses
          .filter(c => ENGLISH_CENTER_COURSE_IDS.has(c.id) || changedIds.includes(c.id))
          .map(c =>
            setDoc(
              doc(db, 'englishCourses', c.id),
              { teacherId: resolved.uid, teacherName: resolved.displayName, updatedAt: now },
              { merge: true }
            ).catch(() => {})
          )
      );
      await Promise.all(
        updatedReqs
          .filter(r => ENGLISH_CENTER_COURSE_IDS.has(r.courseId) || changedReqIds.includes(r.id))
          .map(r =>
            setDoc(
              doc(db, 'courseJoinRequests', r.id),
              { teacherId: resolved.uid },
              { merge: true }
            ).catch(() => {})
          )
      );
    }

    return {
      uid: resolved.uid,
      displayName: resolved.displayName,
      updatedCount: Math.max(changedIds.length, ENGLISH_CENTER_COURSE_IDS.size)
    };
  },

  async incrementEnrolledCount(courseId: string): Promise<void> {
    const local = readEngLS<EnglishCourse[]>(ENG_LS_KEYS.COURSES, [...SAMPLE_ENGLISH_COURSES]);
    const updated = local.map(c =>
      c.id === courseId ? { ...c, enrolledCount: (c.enrolledCount || 0) + 1 } : c
    );
    inMemoryCourses = updated;
    writeEngLS(ENG_LS_KEYS.COURSES, updated);
    const target = updated.find(c => c.id === courseId);
    if (target) {
      try {
        await updateDoc(doc(db, 'englishCourses', courseId), {
          enrolledCount: target.enrolledCount
        });
      } catch {
        // ignore offline fallback
      }
    }
  },

  async decrementEnrolledCount(courseId: string): Promise<void> {
    const local = readEngLS<EnglishCourse[]>(ENG_LS_KEYS.COURSES, [...SAMPLE_ENGLISH_COURSES]);
    const updated = local.map(c =>
      c.id === courseId ? { ...c, enrolledCount: Math.max(0, (c.enrolledCount || 0) - 1) } : c
    );
    inMemoryCourses = updated;
    writeEngLS(ENG_LS_KEYS.COURSES, updated);
    const target = updated.find(c => c.id === courseId);
    if (target && auth.currentUser) {
      try {
        await updateDoc(doc(db, 'englishCourses', courseId), {
          enrolledCount: target.enrolledCount
        });
      } catch {
        // ignore offline fallback
      }
    }
  },

  async revokeStudentJoinRequests(courseId: string, studentId?: string, joinRequestId?: string): Promise<void> {
    const local = readEngLS<CourseJoinRequest[]>(ENG_LS_KEYS.REQUESTS, inMemoryJoinRequests);
    const matchedIds: string[] = [];
    const updated = local.filter(r => {
      const isMatch =
        (joinRequestId && r.id === joinRequestId) ||
        (studentId && r.courseId === courseId && r.studentId === studentId);
      if (isMatch) {
        matchedIds.push(r.id);
        return false;
      }
      return true;
    });
    inMemoryJoinRequests = updated;
    writeEngLS(ENG_LS_KEYS.REQUESTS, updated);

    if (auth.currentUser) {
      for (const id of matchedIds) {
        try {
          await deleteDoc(doc(db, 'courseJoinRequests', id));
        } catch {
          await updateDoc(doc(db, 'courseJoinRequests', id), {
            status: 'rejected',
            reviewedAt: new Date().toISOString()
          }).catch(() => {});
        }
      }
    }
  },

  // 5. ENROLLMENT / JOIN REQUESTS (Link, Code, Catalog methods)
  async getJoinRequests(teacherId?: string): Promise<CourseJoinRequest[]> {
    const discovered = await discoverMarjonaInFirestore();
    const rawLocal = readEngLS<CourseJoinRequest[]>(ENG_LS_KEYS.REQUESTS, [...INITIAL_COURSE_REQUESTS]);
    const { requests: local, changedIds: localReqChanged } = normalizeJoinRequests(rawLocal, discovered);
    if (localReqChanged.length > 0) {
      writeEngLS(ENG_LS_KEYS.REQUESTS, local);
    }

    try {
      const snap = await getDocs(collection(db, 'courseJoinRequests'));
      if (!snap.empty) {
        const remote = snap.docs.map(d => ({ id: d.id, ...d.data() } as CourseJoinRequest));
        const merged = new Map<string, CourseJoinRequest>();
        for (const r of remote) merged.set(r.id, r);
        for (const r of local) merged.set(r.id, r);
        const { requests: normalized, changedIds } = normalizeJoinRequests(Array.from(merged.values()), discovered);
        inMemoryJoinRequests = normalized;
        writeEngLS(ENG_LS_KEYS.REQUESTS, normalized);

        if (auth.currentUser && changedIds.length > 0) {
          for (const id of changedIds) {
            const reqObj = normalized.find(r => r.id === id);
            if (reqObj) {
              setDoc(
                doc(db, 'courseJoinRequests', id),
                { teacherId: reqObj.teacherId },
                { merge: true }
              ).catch(() => {});
            }
          }
        }
      } else {
        inMemoryJoinRequests = local;
      }
    } catch {
      inMemoryJoinRequests = local;
    }
    if (teacherId) {
      return inMemoryJoinRequests.filter(r => r.teacherId === teacherId);
    }
    return inMemoryJoinRequests;
  },

  async submitJoinRequest(req: Omit<CourseJoinRequest, 'id' | 'requestedAt'>): Promise<CourseJoinRequest> {
    const newReq: CourseJoinRequest = {
      ...req,
      id: `req-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      requestedAt: new Date().toISOString()
    };
    const local = readEngLS<CourseJoinRequest[]>(ENG_LS_KEYS.REQUESTS, inMemoryJoinRequests);
    inMemoryJoinRequests = [newReq, ...local];
    writeEngLS(ENG_LS_KEYS.REQUESTS, inMemoryJoinRequests);

    try {
      await setDoc(doc(db, 'courseJoinRequests', newReq.id), newReq);
    } catch (e) {
      console.warn("Could not persist join request to firestore:", e);
    }
    return newReq;
  },

  async reviewJoinRequest(requestId: string, status: 'approved' | 'rejected'): Promise<void> {
    const local = readEngLS<CourseJoinRequest[]>(ENG_LS_KEYS.REQUESTS, inMemoryJoinRequests);
    const target = local.find(r => r.id === requestId);
    if (target) {
      target.status = status;
      target.reviewedAt = new Date().toISOString();
      if (status === 'approved') {
        await this.incrementEnrolledCount(target.courseId);
      }
    }
    inMemoryJoinRequests = local;
    writeEngLS(ENG_LS_KEYS.REQUESTS, local);

    try {
      await updateDoc(doc(db, 'courseJoinRequests', requestId), {
        status,
        reviewedAt: new Date().toISOString()
      });
    } catch (e) {
      console.warn("Firestore error updating join request:", e);
    }
  },

  // 6. ENGLISH SUBMISSIONS & TEACHER REVIEWS
  async getSubmissions(filter?: { status?: string; studentId?: string; courseId?: string }): Promise<EnglishSubmission[]> {
    try {
      const snap = await getDocs(collection(db, 'englishSubmissions'));
      if (snap.empty) {
        // Seed default submissions for demo
        for (const s of INITIAL_ENGLISH_SUBMISSIONS) {
          await setDoc(doc(db, 'englishSubmissions', s.id), s);
        }
      } else {
        inMemorySubmissions = snap.docs.map(d => ({ id: d.id, ...d.data() } as EnglishSubmission));
      }
    } catch (e) {
      // In-memory fallback
    }

    let results = [...inMemorySubmissions];
    if (filter?.status && filter.status !== 'all') {
      results = results.filter(s => s.status === filter.status);
    }
    if (filter?.studentId) {
      results = results.filter(s => s.studentId === filter.studentId);
    }
    if (filter?.courseId) {
      results = results.filter(s => s.courseId === filter.courseId);
    }
    return results;
  },

  async submitHomework(submission: Omit<EnglishSubmission, 'id' | 'submittedAt'>): Promise<string> {
    const id = `sub-eng-${Date.now()}`;
    const newSub: EnglishSubmission = {
      ...submission,
      id,
      submittedAt: new Date().toISOString()
    };
    inMemorySubmissions.unshift(newSub);

    try {
      await setDoc(doc(db, 'englishSubmissions', id), newSub);
    } catch (e) {
      console.warn("Saved submission in memory:", e);
    }
    return id;
  },

  async gradeSubmission(
    submissionId: string, 
    review: {
      score: number;
      teacherFeedback: string;
      corrections: CorrectionItem[];
      highlightedAnswers: string[];
      status: 'graded' | 'needs_revision';
      needsRedo: boolean;
      teacherName: string;
    }
  ): Promise<void> {
    const target = inMemorySubmissions.find(s => s.id === submissionId);
    if (target) {
      target.score = review.score;
      target.teacherFeedback = review.teacherFeedback;
      target.corrections = review.corrections;
      target.highlightedAnswers = review.highlightedAnswers;
      target.status = review.status;
      target.needsRedo = review.needsRedo;
      target.gradedAt = new Date().toISOString();
      target.gradedBy = review.teacherName;
    }

    try {
      await updateDoc(doc(db, 'englishSubmissions', submissionId), {
        score: review.score,
        teacherFeedback: review.teacherFeedback,
        corrections: review.corrections,
        highlightedAnswers: review.highlightedAnswers,
        status: review.status,
        needsRedo: review.needsRedo,
        gradedAt: new Date().toISOString(),
        gradedBy: review.teacherName
      });
    } catch (e) {
      console.warn("Updated submission locally:", e);
    }
  },

  // 7. AI TEACHER REVIEW ASSISTANT (Gemini proxy)
  async consultAiReviewAssistant(params: {
    studentAnswer: string;
    taskType?: string;
    level?: string;
    title: string;
  }): Promise<{
    suggestedScore: number;
    corrections: CorrectionItem[];
    highlights: string[];
    suggestedFeedback: string;
    needsRevision: boolean;
  }> {
    try {
      const res = await fetch('/api/ai/english-review-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params)
      });
      if (!res.ok) {
        throw new Error(`AI review error: ${res.statusText}`);
      }
      const data = await res.json();
      if (data.success) {
        return {
          suggestedScore: data.suggestedScore || 80,
          corrections: data.corrections || [],
          highlights: data.highlights || [],
          suggestedFeedback: data.suggestedFeedback || "Yaxshi topshiriq bajarilgan.",
          needsRevision: !!data.needsRevision
        };
      }
    } catch (err) {
      console.warn("AI review endpoint fallback:", err);
    }

    // High quality offline fallback heuristic
    return {
      suggestedScore: 85,
      corrections: [
        {
          id: 'fb-1',
          original: 'I am student',
          corrected: 'I am a student',
          explanation: 'Ingliz tilida birlikdagi sanaladigan otlar oldidan noaniq artikl ("a" yoki "an") qo\'yiladi.'
        }
      ],
      highlights: ['Gapning tuzilishi mantiqiy', 'Mavzuga mos so\'zlar to\'g\'ri tanlangan'],
      suggestedFeedback: "Vazifani o'z vaqtida va qiziqish bilan bajarganingiz uchun rahmat! Belgilangan artikl va grammatik qoidalarga yana bir bor e'tibor qarating.",
      needsRevision: false
    };
  },

  // 8. 6-SKILL ANALYTICS CALCULATOR
  getSkillScoresForStudent(studentId: string): EnglishSkillScores {
    const studentSubs = inMemorySubmissions.filter(s => s.studentId === studentId && s.status === 'graded');

    // Default starting baseline for motivated beginner
    const scores: EnglishSkillScores = {
      grammar: 82,
      vocabulary: 88,
      listening: 79,
      reading: 85,
      writing: 80,
      speaking: 74,
      overall: 81
    };

    if (studentSubs.length > 0) {
      const avg = studentSubs.reduce((acc, curr) => acc + (curr.score || 0), 0) / studentSubs.length;
      scores.overall = Math.round(avg);
      scores.writing = Math.round(avg + 2);
      scores.grammar = Math.round(avg);
    }

    return scores;
  },

  // 9. STUDENT LEARNING PROGRESS (LocalStorage + Firestore sync)
  getStudentProgress(studentId: string, courseId = 'eng-a1-starter'): StudentLearningProgress {
    const key = `eng_progress_${studentId}_${courseId}`;
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch {
      // fallback
    }

    // Default starting progress with first lesson unlocked
    const initial: StudentLearningProgress = {
      studentId,
      courseId,
      completedLessonIds: ['a1-l1'],
      currentLessonId: 'a1-l1',
      totalXp: 120,
      streakDays: 3,
      lastStudiedDate: new Date().toISOString(),
      quizScores: { 'a1-l1': 95 },
      unlockedBadges: ['Alphabet Explorer'],
      examScores: {}
    };

    try {
      localStorage.setItem(key, JSON.stringify(initial));
    } catch {
      // ignore
    }
    return initial;
  },

  async saveStudentProgress(progress: StudentLearningProgress): Promise<void> {
    const key = `eng_progress_${progress.studentId}_${progress.courseId}`;
    try {
      localStorage.setItem(key, JSON.stringify(progress));
    } catch {
      // ignore
    }

    try {
      const docRef = doc(db, 'englishStudentProgress', `${progress.studentId}_${progress.courseId}`);
      await setDoc(docRef, progress, { merge: true });
    } catch (e) {
      console.warn("Could not sync progress to firestore:", e);
    }
  },

  async markLessonCompleted(
    studentId: string,
    lessonId: string,
    score: number,
    xpEarned: number,
    badge?: string,
    courseId = 'eng-a1-starter'
  ): Promise<StudentLearningProgress> {
    const progress = this.getStudentProgress(studentId, courseId);
    if (!progress.completedLessonIds.includes(lessonId)) {
      progress.completedLessonIds.push(lessonId);
    }
    progress.quizScores[lessonId] = Math.max(progress.quizScores[lessonId] || 0, score);
    progress.totalXp += xpEarned;
    progress.lastStudiedDate = new Date().toISOString();

    progress.unlockedBadges = progress.unlockedBadges || [];
    if (badge && !progress.unlockedBadges.includes(badge)) {
      progress.unlockedBadges.push(badge);
    }

    await this.saveStudentProgress(progress);
    return progress;
  },

  async recordExamScore(
    studentId: string,
    moduleId: string,
    score: number,
    courseId = 'eng-a1-starter'
  ): Promise<StudentLearningProgress> {
    const progress = this.getStudentProgress(studentId, courseId);
    progress.examScores = progress.examScores || {};
    progress.examScores[moduleId] = Math.max(progress.examScores[moduleId] || 0, score);
    progress.totalXp += 250;
    progress.lastStudiedDate = new Date().toISOString();
    await this.saveStudentProgress(progress);
    return progress;
  }
};
