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
  where, 
  orderBy, 
  onSnapshot, 
  Unsubscribe 
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import { saveLocalAccount, getLocalAccounts, findLocalAccount } from '../context/AuthContext';
import {
  englishService,
  isEnglishCenterManagedCourse,
  isMarjonaProfile,
  LEGACY_ENGLISH_OWNER_IDS
} from './englishService';
import { 
  Course, 
  Enrollment, 
  Invitation, 
  Assignment, 
  Submission, 
  Test, 
  TestAttempt, 
  GameSession, 
  Chat, 
  Message, 
  Notification,
  UserProfile,
  UserRole,
  LessonVideo,
  CourseRosterStudent
} from '../types';
import { INITIAL_COURSES, INITIAL_TESTS, INITIAL_ASSIGNMENTS } from '../data/initialCourses';
import {
  INITIAL_KOREAN_COURSE,
  KOREAN_ASSIGNMENT_IDS,
  KOREAN_COURSE_ID,
  KOREAN_COURSE_IDS,
  KOREAN_TEST_IDS,
  LEGACY_KOREAN_OWNER_IDS,
  MARJONA_KOREAN_OWNER_EMAIL,
  MARJONA_KOREAN_OWNER_ID,
  MARJONA_KOREAN_OWNER_NAME
} from '../data/koreanCourse';

const KOREAN_VIDEO_BY_LESSON_ID = new Map<string, LessonVideo>();
for (const mod of INITIAL_KOREAN_COURSE.modules || []) {
  for (const les of mod.lessons || []) {
    if (les.videoLesson) {
      KOREAN_VIDEO_BY_LESSON_ID.set(les.id, les.videoLesson);
    }
  }
}

const LS_KEYS = {
  COURSES: 'nextgen_lms_courses_v1',
  ENROLLMENTS: 'nextgen_lms_enrollments_v1',
  INVITATIONS: 'nextgen_lms_invitations_v1',
  TESTS: 'nextgen_lms_tests_v1',
  ATTEMPTS: 'nextgen_lms_test_attempts_v1',
  ASSIGNMENTS: 'nextgen_lms_assignments_v1',
  SUBMISSIONS: 'nextgen_lms_submissions_v1',
  GAMES: 'nextgen_lms_game_sessions_v1',
  CHATS: 'nextgen_lms_chats_v1',
  MESSAGES: 'nextgen_lms_messages_v1',
  NOTIFICATIONS: 'nextgen_lms_notifications_v1'
};

const notifSyncChannel = typeof BroadcastChannel !== 'undefined'
  ? new BroadcastChannel('nextgen_lms_notifications_sync_v1')
  : null;

function notifyLocalNotifs() {
  try {
    notifSyncChannel?.postMessage({ ts: Date.now() });
    window.dispatchEvent(new CustomEvent('nextgen-notif-sync'));
  } catch {
    // ignore
  }
}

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
    console.warn("localStorage write note:", e);
  }
}

const OWNER_EMAIL = 'anoraxonabdurasulovna21@gmail.com';
const KOREAN_OWNER_CACHE_KEY = 'nextgen_korean_marjona_owner_v1';
const LEGACY_LMS_OWNER_IDS = new Set([
  'teacher-anoraxon',
  'teacher-101',
  'teacher-default',
  'teacher-current',
  'demo_admin_anoraxon'
]);

let marjonaRemoteLookupDone = false;

export function isKoreanTeacherAccountEmail(email?: string | null): boolean {
  return (email || '').trim().toLowerCase() === MARJONA_KOREAN_OWNER_EMAIL.toLowerCase();
}

function getActiveOwner(): { uid: string; displayName: string } | null {
  try {
    const raw = localStorage.getItem('nextgen_lms_active_user');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.email?.toLowerCase() === OWNER_EMAIL && parsed?.uid) {
        return {
          uid: parsed.uid,
          displayName: parsed.displayName || 'Anoraxon Abdurasulovna'
        };
      }
    }
  } catch {
    // ignore
  }
  if (auth.currentUser?.email?.toLowerCase() === OWNER_EMAIL) {
    return {
      uid: auth.currentUser.uid,
      displayName: auth.currentUser.displayName || 'Anoraxon Abdurasulovna'
    };
  }
  return null;
}

function saveBoundKoreanOwner(owner: { uid: string; displayName: string }): void {
  if (!owner.uid || owner.uid === MARJONA_KOREAN_OWNER_ID) return;
  writeLS(KOREAN_OWNER_CACHE_KEY, {
    uid: owner.uid,
    displayName: owner.displayName || MARJONA_KOREAN_OWNER_NAME
  });
}

function resolveMarjonaKoreanOwnerSync(): { uid: string; displayName: string } {
  try {
    const raw = localStorage.getItem('nextgen_lms_active_user');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.uid && isKoreanTeacherAccountEmail(parsed?.email)) {
        const resolved = {
          uid: parsed.uid,
          displayName: parsed.displayName || MARJONA_KOREAN_OWNER_NAME
        };
        saveBoundKoreanOwner(resolved);
        return resolved;
      }
    }
  } catch {
    // ignore
  }

  if (auth.currentUser && isKoreanTeacherAccountEmail(auth.currentUser.email)) {
    const resolved = {
      uid: auth.currentUser.uid,
      displayName: auth.currentUser.displayName || MARJONA_KOREAN_OWNER_NAME
    };
    saveBoundKoreanOwner(resolved);
    return resolved;
  }

  const localAccounts = getLocalAccounts();
  const matched = localAccounts.find(
    acc => acc?.uid && isKoreanTeacherAccountEmail(acc.email)
  );
  if (matched?.uid) {
    const resolved = {
      uid: matched.uid,
      displayName: matched.displayName || MARJONA_KOREAN_OWNER_NAME
    };
    saveBoundKoreanOwner(resolved);
    return resolved;
  }

  const cached = readLS<{ uid?: string; displayName?: string } | null>(
    KOREAN_OWNER_CACHE_KEY,
    null
  );
  if (cached?.uid) {
    return {
      uid: cached.uid,
      displayName: cached.displayName || MARJONA_KOREAN_OWNER_NAME
    };
  }

  return {
    uid: MARJONA_KOREAN_OWNER_ID,
    displayName: MARJONA_KOREAN_OWNER_NAME
  };
}

async function lookupMarjonaKoreanOwner(): Promise<{ uid: string; displayName: string }> {
  const syncResolved = resolveMarjonaKoreanOwnerSync();
  if (
    syncResolved.uid !== MARJONA_KOREAN_OWNER_ID ||
    !auth.currentUser ||
    marjonaRemoteLookupDone
  ) {
    return syncResolved;
  }

  marjonaRemoteLookupDone = true;
  try {
    const q = query(
      collection(db, 'users'),
      where('email', '==', MARJONA_KOREAN_OWNER_EMAIL)
    );
    const snap = await getDocs(q);
    if (!snap.empty) {
      const data = snap.docs[0].data() as UserProfile;
      if (data?.uid) {
        const resolved = {
          uid: data.uid,
          displayName: data.displayName || MARJONA_KOREAN_OWNER_NAME
        };
        saveBoundKoreanOwner(resolved);
        return resolved;
      }
    }
  } catch {
    // ignore lookup fallback
  }
  return syncResolved;
}

export function isCourseOwnedByUser(
  candidate?: { uid?: string | null; email?: string | null } | null,
  course?: Pick<Course, 'id' | 'teacherId'> | null
): boolean {
  if (!candidate?.uid || !course) return false;
  if (course.teacherId === candidate.uid) return true;
  const email = (candidate.email || '').trim().toLowerCase();
  if (email === OWNER_EMAIL && LEGACY_LMS_OWNER_IDS.has(course.teacherId)) {
    return true;
  }
  if (
    email === MARJONA_KOREAN_OWNER_EMAIL &&
    (KOREAN_COURSE_IDS.has(course.id) || LEGACY_KOREAN_OWNER_IDS.has(course.teacherId))
  ) {
    return true;
  }
  return false;
}

function normalizeStandardCourses(
  list: Course[],
  koreanOwnerOverride?: { uid: string; displayName: string }
): { courses: Course[]; changedIds: string[]; modulesChangedIds: string[] } {
  const owner = getActiveOwner();
  const koreanOwner = koreanOwnerOverride || resolveMarjonaKoreanOwnerSync();
  const changedIds: string[] = [];
  const modulesChangedIds: string[] = [];

  const courses = list.map(c => {
    const isKoreanCourse =
      KOREAN_COURSE_IDS.has(c.id) || LEGACY_KOREAN_OWNER_IDS.has(c.teacherId);

    if (isKoreanCourse) {
      let updatedCourse = c;
      let ownerChanged = false;
      let modsChanged = false;

      if (
        c.teacherId !== koreanOwner.uid ||
        c.teacherName !== koreanOwner.displayName
      ) {
        changedIds.push(c.id);
        ownerChanged = true;
      }

      if (c.id === KOREAN_COURSE_ID && Array.isArray(c.modules)) {
        const enrichedModules = c.modules.map(mod => {
          if (!Array.isArray(mod.lessons)) return mod;
          let modTouched = false;
          const nextLessons = mod.lessons.map(les => {
            if (!les.videoLesson) {
              const seedVideo = KOREAN_VIDEO_BY_LESSON_ID.get(les.id);
              if (seedVideo) {
                modTouched = true;
                modsChanged = true;
                return { ...les, videoLesson: seedVideo };
              }
            }
            return les;
          });
          return modTouched ? { ...mod, lessons: nextLessons } : mod;
        });

        if (modsChanged) {
          modulesChangedIds.push(c.id);
          updatedCourse = {
            ...updatedCourse,
            modules: enrichedModules
          };
        }
      }

      if (ownerChanged || modsChanged) {
        return {
          ...updatedCourse,
          teacherId: koreanOwner.uid,
          teacherName: koreanOwner.displayName
        };
      }
      return c;
    }

    if (owner && c.teacherId !== owner.uid && LEGACY_LMS_OWNER_IDS.has(c.teacherId)) {
      changedIds.push(c.id);
      return { ...c, teacherId: owner.uid, teacherName: owner.displayName };
    }
    return c;
  });

  return { courses, changedIds, modulesChangedIds };
}

function normalizeTestsList(
  list: Test[],
  koreanOwnerOverride?: { uid: string; displayName: string }
): { tests: Test[]; changedIds: string[] } {
  const owner = getActiveOwner();
  const koreanOwner = koreanOwnerOverride || resolveMarjonaKoreanOwnerSync();
  const changedIds: string[] = [];

  const tests = list.map(t => {
    if (KOREAN_TEST_IDS.has(t.id) || KOREAN_COURSE_IDS.has(t.courseId)) {
      if (t.teacherId !== koreanOwner.uid) {
        changedIds.push(t.id);
        return { ...t, teacherId: koreanOwner.uid };
      }
      return t;
    }
    if (owner && t.teacherId !== owner.uid && LEGACY_LMS_OWNER_IDS.has(t.teacherId)) {
      changedIds.push(t.id);
      return { ...t, teacherId: owner.uid };
    }
    return t;
  });

  return { tests, changedIds };
}

function normalizeAssignmentsList(
  list: Assignment[],
  koreanOwnerOverride?: { uid: string; displayName: string }
): { assignments: Assignment[]; changedIds: string[] } {
  const owner = getActiveOwner();
  const koreanOwner = koreanOwnerOverride || resolveMarjonaKoreanOwnerSync();
  const changedIds: string[] = [];

  const assignments = list.map(a => {
    if (KOREAN_ASSIGNMENT_IDS.has(a.id) || KOREAN_COURSE_IDS.has(a.courseId)) {
      if (a.teacherId !== koreanOwner.uid) {
        changedIds.push(a.id);
        return { ...a, teacherId: koreanOwner.uid };
      }
      return a;
    }
    if (owner && a.teacherId !== owner.uid && LEGACY_LMS_OWNER_IDS.has(a.teacherId)) {
      changedIds.push(a.id);
      return { ...a, teacherId: owner.uid };
    }
    return a;
  });

  return { assignments, changedIds };
}

export const lmsService = {
  // --- COURSES ---
  async getCourses(): Promise<Course[]> {
    const koreanOwner = await lookupMarjonaKoreanOwner();
    const rawLocal = readLS<Course[]>(LS_KEYS.COURSES, []);
    const localMap = new Map<string, Course>();
    for (const c of INITIAL_COURSES) localMap.set(c.id, c);
    for (const c of rawLocal) localMap.set(c.id, c);

    const {
      courses: local,
      changedIds: localChanged,
      modulesChangedIds: localModsChanged
    } = normalizeStandardCourses(
      Array.from(localMap.values()),
      koreanOwner
    );
    if (localChanged.length > 0 || localModsChanged.length > 0 || rawLocal.length !== local.length) {
      writeLS(LS_KEYS.COURSES, local);
    }

    try {
      const snap = await getDocs(collection(db, 'courses'));
      if (snap.empty) {
        if (auth.currentUser) {
          await this.seedInitialData();
          const seededSnap = await getDocs(collection(db, 'courses'));
          if (!seededSnap.empty) {
            const seeded = seededSnap.docs.map(d => ({ id: d.id, ...d.data() } as Course));
            const merged = new Map<string, Course>();
            for (const c of INITIAL_COURSES) merged.set(c.id, c);
            for (const c of seeded) merged.set(c.id, c);
            for (const c of local) merged.set(c.id, c);
            const { courses: list } = normalizeStandardCourses(Array.from(merged.values()), koreanOwner);
            writeLS(LS_KEYS.COURSES, list);
            return list;
          }
        }
        return local;
      }

      const remote = snap.docs.map(d => ({ id: d.id, ...d.data() } as Course));
      const remoteIds = new Set(remote.map(c => c.id));
      const missingSeeds = INITIAL_COURSES.filter(seed => !remoteIds.has(seed.id));

      const merged = new Map<string, Course>();
      for (const seed of INITIAL_COURSES) merged.set(seed.id, seed);
      for (const c of local) merged.set(c.id, c);
      for (const c of remote) merged.set(c.id, c);

      const {
        courses: list,
        changedIds,
        modulesChangedIds
      } = normalizeStandardCourses(
        Array.from(merged.values()),
        koreanOwner
      );
      writeLS(LS_KEYS.COURSES, list);

      if (auth.currentUser) {
        for (const seed of missingSeeds) {
          const normalizedSeed = list.find(c => c.id === seed.id) || seed;
          const { id, ...data } = normalizedSeed;
          setDoc(doc(db, 'courses', id), data, { merge: true }).catch(() => {});
        }
        const idsToSync = new Set([...changedIds, ...modulesChangedIds]);
        for (const id of idsToSync) {
          const updated = list.find(c => c.id === id);
          if (updated) {
            const payload: Record<string, unknown> = {};
            if (changedIds.includes(id)) {
              payload.teacherId = updated.teacherId;
              payload.teacherName = updated.teacherName;
            }
            if (modulesChangedIds.includes(id)) {
              payload.modules = updated.modules;
            }
            setDoc(
              doc(db, 'courses', id),
              payload,
              { merge: true }
            ).catch(() => {});
          }
        }
      }
      return list;
    } catch {
      return local;
    }
  },

  async getCourseById(courseId: string): Promise<Course | null> {
    const koreanOwner = await lookupMarjonaKoreanOwner();
    const rawLocal = readLS<Course[]>(LS_KEYS.COURSES, INITIAL_COURSES);
    const {
      courses: local,
      changedIds,
      modulesChangedIds
    } = normalizeStandardCourses(rawLocal, koreanOwner);
    if (changedIds.length > 0 || modulesChangedIds.length > 0) {
      writeLS(LS_KEYS.COURSES, local);
    }
    const localMatch =
      local.find(c => c.id === courseId) ||
      normalizeStandardCourses(INITIAL_COURSES, koreanOwner).courses.find(
        c => c.id === courseId
      );
    if (localMatch) {
      if (auth.currentUser && modulesChangedIds.includes(courseId)) {
        setDoc(
          doc(db, 'courses', courseId),
          { modules: localMatch.modules },
          { merge: true }
        ).catch(() => {});
      }
      return localMatch;
    }
    try {
      const snap = await getDoc(doc(db, 'courses', courseId));
      if (snap.exists()) {
        const normalized = normalizeStandardCourses(
          [{ id: snap.id, ...snap.data() } as Course],
          koreanOwner
        );
        const found = normalized.courses[0];
        if (auth.currentUser && normalized.modulesChangedIds.includes(courseId) && found) {
          setDoc(
            doc(db, 'courses', courseId),
            { modules: found.modules },
            { merge: true }
          ).catch(() => {});
        }
        return found;
      }
    } catch (err) {
      console.warn("getCourseById fallback:", err);
    }
    return null;
  },

  async saveCourse(course: Omit<Course, 'id'>, existingId?: string): Promise<string> {
    const localCourses = readLS<Course[]>(LS_KEYS.COURSES, [...INITIAL_COURSES]);
    if (!auth.currentUser) {
      const id = existingId || `crs_${Date.now()}`;
      const fullCourse: Course = { id, ...course };
      const updated = [fullCourse, ...localCourses.filter(c => c.id !== id)];
      writeLS(LS_KEYS.COURSES, updated);
      return id;
    }
    try {
      let savedId = existingId;
      if (existingId) {
        await setDoc(doc(db, 'courses', existingId), course, { merge: true });
      } else {
        const ref = await addDoc(collection(db, 'courses'), course);
        savedId = ref.id;
      }
      const id = savedId || `crs_${Date.now()}`;
      const fullCourse: Course = { id, ...course };
      writeLS(LS_KEYS.COURSES, [fullCourse, ...localCourses.filter(c => c.id !== id)]);
      return id;
    } catch (err) {
      const id = existingId || `crs_${Date.now()}`;
      const fullCourse: Course = { id, ...course };
      writeLS(LS_KEYS.COURSES, [fullCourse, ...localCourses.filter(c => c.id !== id)]);
      return id;
    }
  },

  async deleteCourse(courseId: string): Promise<void> {
    const localCourses = readLS<Course[]>(LS_KEYS.COURSES, []);
    writeLS(LS_KEYS.COURSES, localCourses.filter(c => c.id !== courseId));
    if (!auth.currentUser) return;
    try {
      await deleteDoc(doc(db, 'courses', courseId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `courses/${courseId}`);
    }
  },

  async seedInitialData(): Promise<void> {
    if (!auth.currentUser) return;
    const koreanOwner = await lookupMarjonaKoreanOwner();
    const normalizedCourses = normalizeStandardCourses(INITIAL_COURSES, koreanOwner).courses;
    const normalizedTests = normalizeTestsList(INITIAL_TESTS as Test[], koreanOwner).tests;
    const normalizedAssignments = normalizeAssignmentsList(
      INITIAL_ASSIGNMENTS as Assignment[],
      koreanOwner
    ).assignments;

    try {
      for (const course of normalizedCourses) {
        const { id, ...data } = course;
        await setDoc(doc(db, 'courses', id), data, { merge: true });
      }
      for (const test of normalizedTests) {
        const { id, ...data } = test;
        await setDoc(doc(db, 'tests', id), data, { merge: true });
      }
      for (const assign of normalizedAssignments) {
        const { id, ...data } = assign;
        await setDoc(doc(db, 'assignments', id), data, { merge: true });
      }
    } catch (e) {
      console.warn("Seeding initial data note:", e);
    }
  },

  // --- ENROLLMENTS ---
  async enrollStudent(studentId: string, studentName: string, course: Course): Promise<Enrollment> {
    const enrollmentId = `${studentId}_${course.id}`;
    const newEnrollment: Enrollment = {
      id: enrollmentId,
      studentId,
      studentName,
      courseId: course.id,
      courseTitle: course.title,
      progress: 0,
      completedLessons: [],
      enrolledAt: new Date().toISOString(),
      lastAccessedAt: new Date().toISOString()
    };

    // Always persist in local store as well
    const localList = readLS<Enrollment[]>(LS_KEYS.ENROLLMENTS, []);
    writeLS(LS_KEYS.ENROLLMENTS, [newEnrollment, ...localList.filter(e => e.id !== enrollmentId)]);

    if (!auth.currentUser) {
      return newEnrollment;
    }

    try {
      await setDoc(doc(db, 'enrollments', enrollmentId), newEnrollment);
      await updateDoc(doc(db, 'courses', course.id), {
        enrolledCount: (course.enrolledCount || 0) + 1
      }).catch(() => {});
      return newEnrollment;
    } catch (err) {
      console.warn("Firestore enrollment fallback:", err);
      return newEnrollment;
    }
  },

  async getStudentEnrollments(studentId: string): Promise<Enrollment[]> {
    const localList = readLS<Enrollment[]>(LS_KEYS.ENROLLMENTS, []).filter(e => e.studentId === studentId);
    if (!auth.currentUser) {
      return localList;
    }
    try {
      const q = query(collection(db, 'enrollments'), where('studentId', '==', studentId));
      const snap = await getDocs(q);
      const remote = snap.docs.map(d => ({ id: d.id, ...d.data() } as Enrollment));
      // Merge remote and local
      const mergedMap = new Map<string, Enrollment>();
      for (const item of localList) mergedMap.set(item.id, item);
      for (const item of remote) mergedMap.set(item.id, item);
      return Array.from(mergedMap.values());
    } catch (err) {
      console.warn("getStudentEnrollments fallback:", err);
      return localList;
    }
  },

  async checkEnrollment(studentId: string, courseId: string): Promise<Enrollment | null> {
    const enrollmentId = `${studentId}_${courseId}`;
    const localMatch = readLS<Enrollment[]>(LS_KEYS.ENROLLMENTS, []).find(e => e.id === enrollmentId) || null;
    if (!auth.currentUser) {
      return localMatch;
    }
    try {
      const snap = await getDoc(doc(db, 'enrollments', enrollmentId));
      if (!snap.exists()) return localMatch;
      return { id: snap.id, ...snap.data() } as Enrollment;
    } catch {
      return localMatch;
    }
  },

  async updateLessonProgress(enrollmentId: string, lessonId: string, totalLessonsInCourse: number): Promise<void> {
    const localList = readLS<Enrollment[]>(LS_KEYS.ENROLLMENTS, []);
    const idx = localList.findIndex(e => e.id === enrollmentId);
    if (idx !== -1) {
      const completed = new Set(localList[idx].completedLessons || []);
      completed.add(lessonId);
      const completedArray = Array.from(completed);
      localList[idx] = {
        ...localList[idx],
        completedLessons: completedArray,
        progress: Math.min(100, Math.round((completedArray.length / Math.max(1, totalLessonsInCourse)) * 100)),
        lastAccessedAt: new Date().toISOString()
      };
      writeLS(LS_KEYS.ENROLLMENTS, localList);
    }

    if (!auth.currentUser) return;

    try {
      const snap = await getDoc(doc(db, 'enrollments', enrollmentId));
      if (!snap.exists()) return;
      const current = snap.data() as Enrollment;
      const completed = new Set(current.completedLessons || []);
      completed.add(lessonId);

      const completedArray = Array.from(completed);
      const newProgress = Math.min(100, Math.round((completedArray.length / Math.max(1, totalLessonsInCourse)) * 100));

      await updateDoc(doc(db, 'enrollments', enrollmentId), {
        completedLessons: completedArray,
        progress: newProgress,
        lastAccessedAt: new Date().toISOString()
      });
    } catch (err) {
      console.warn("updateLessonProgress note:", err);
    }
  },

  // --- INVITATIONS ---
  async createInvitation(
    courseId: string, 
    courseTitle: string, 
    teacherId: string, 
    recipientEmail: string, 
    expiresInDays: number = 7
  ): Promise<Invitation> {
    const code = 'INV-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    const expiresAt = new Date(Date.now() + expiresInDays * 24 * 60 * 60 * 1000).toISOString();
    const inv: Omit<Invitation, 'id'> = {
      code,
      courseId,
      courseTitle,
      teacherId,
      recipientEmail: recipientEmail.trim().toLowerCase(),
      status: 'sent',
      expiresAt,
      createdAt: new Date().toISOString()
    };

    const localId = `inv_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    const localList = readLS<Invitation[]>(LS_KEYS.INVITATIONS, []);

    if (!auth.currentUser) {
      const fullInv = { id: localId, ...inv };
      writeLS(LS_KEYS.INVITATIONS, [fullInv, ...localList]);
      return fullInv;
    }

    try {
      const ref = await addDoc(collection(db, 'invitations'), inv);
      const fullInv = { id: ref.id, ...inv };
      writeLS(LS_KEYS.INVITATIONS, [fullInv, ...localList]);
      return fullInv;
    } catch (err) {
      const fullInv = { id: localId, ...inv };
      writeLS(LS_KEYS.INVITATIONS, [fullInv, ...localList]);
      return fullInv;
    }
  },

  async getInvitationsByTeacher(teacherId: string): Promise<Invitation[]> {
    const localList = readLS<Invitation[]>(LS_KEYS.INVITATIONS, []).filter(i => i.teacherId === teacherId);
    try {
      const q = query(collection(db, 'invitations'), where('teacherId', '==', teacherId));
      const snap = await getDocs(q);
      const remote = snap.docs.map(d => ({ id: d.id, ...d.data() } as Invitation));
      const merged = new Map<string, Invitation>();
      for (const item of localList) merged.set(item.id, item);
      for (const item of remote) merged.set(item.id, item);
      return Array.from(merged.values());
    } catch (err) {
      return localList;
    }
  },

  async acceptInvitationByCode(code: string, studentId: string, studentName: string): Promise<{ success: boolean; course?: Course; message: string }> {
    const cleanCode = code.trim().toUpperCase();
    const localList = readLS<Invitation[]>(LS_KEYS.INVITATIONS, []);
    let invData: Invitation | undefined = localList.find(i => i.code.toUpperCase() === cleanCode);
    let invDocId = invData?.id;

    if (!invData) {
      try {
        const q = query(collection(db, 'invitations'), where('code', '==', cleanCode));
        const snap = await getDocs(q);
        if (!snap.empty) {
          invDocId = snap.docs[0].id;
          invData = { id: invDocId, ...snap.docs[0].data() } as Invitation;
        }
      } catch (err) {
        console.warn("acceptInvitation lookup note:", err);
      }
    }

    if (!invData) {
      return { success: false, message: "Noto'g'ri yoki mavjud bo'lmagan taklif kodi." };
    }

    if (invData.status === 'accepted') {
      return { success: false, message: "Bu taklif kodi allaqachon ishlatilgan." };
    }
    if (invData.status === 'cancelled') {
      return { success: false, message: "Bu taklif o'qituvchi tomonidan bekor qilingan." };
    }
    if (new Date(invData.expiresAt).getTime() < Date.now()) {
      if (auth.currentUser && invDocId) {
        await updateDoc(doc(db, 'invitations', invDocId), { status: 'expired' }).catch(() => {});
      }
      return { success: false, message: "Taklif kodining amal qilish muddati tugagan." };
    }

    const course = await this.getCourseById(invData.courseId);
    if (!course) {
      return { success: false, message: "Taklif qilingan kurs topilmadi." };
    }

    await this.enrollStudent(studentId, studentName, course);

    const updatedLocal = localList.map(i => i.id === invDocId ? { ...i, status: 'accepted' as const } : i);
    writeLS(LS_KEYS.INVITATIONS, updatedLocal);

    if (auth.currentUser && invDocId) {
      await updateDoc(doc(db, 'invitations', invDocId), { status: 'accepted' }).catch(() => {});
    }

    return { success: true, course, message: `Tabriklaymiz! "${course.title}" kursiga muvaffaqiyatli qo'shildingiz.` };
  },

  async updateInvitationStatus(invitationId: string, status: Invitation['status']): Promise<void> {
    const localList = readLS<Invitation[]>(LS_KEYS.INVITATIONS, []);
    writeLS(LS_KEYS.INVITATIONS, localList.map(i => i.id === invitationId ? { ...i, status } : i));
    if (!auth.currentUser) return;
    try {
      await updateDoc(doc(db, 'invitations', invitationId), { status });
    } catch (err) {
      console.warn("updateInvitationStatus note:", err);
    }
  },

  // --- TEACHER PROVISIONED STUDENT CREDENTIALS ---
  isUsernameAvailable(username: string): boolean {
    const clean = username.trim().toLowerCase().replace(/[^a-zA-Z0-9_]/g, '');
    if (clean.length < 3) return false;
    if (findLocalAccount(clean)) return false;
    const localInvs = readLS<Invitation[]>(LS_KEYS.INVITATIONS, []);
    if (localInvs.some(i => i.studentUsername?.toLowerCase() === clean)) return false;
    return true;
  },

  generateUniqueStudentCredentials(studentName?: string): { username: string; password: string } {
    const base = (studentName || '').trim().toLowerCase().replace(/[^a-zA-Z0-9]/g, '');
    const userPrefix = base.length >= 3 ? base.substring(0, 10) : 'student';

    let candidate = '';
    for (let attempt = 0; attempt < 25; attempt++) {
      const rand = Math.floor(100 + Math.random() * 9000);
      const tryLogin = `${userPrefix}_${rand}`;
      if (this.isUsernameAvailable(tryLogin)) {
        candidate = tryLogin;
        break;
      }
    }
    if (!candidate) {
      candidate = `${userPrefix}_${Date.now().toString(36).slice(-4)}`;
    }

    const adjectives = ['Star', 'Smart', 'Fast', 'Apex', 'Bright', 'Learn', 'Next'];
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
    const passNum = Math.floor(1000 + Math.random() * 9000);
    return {
      username: candidate,
      password: `${adj}${passNum}!`
    };
  },

  async createStudentWithCredentials(params: {
    courseId: string;
    courseTitle: string;
    teacherId: string;
    teacherName: string;
    studentName: string;
    username: string;
    password: string;
    email?: string;
  }): Promise<{ student: UserProfile; invitation: Invitation; shareText: string }> {
    const cleanUsername = params.username.trim().toLowerCase().replace(/[^a-zA-Z0-9_]/g, '');
    const cleanPassword = params.password.trim();
    const cleanName = params.studentName.trim();

    if (!cleanName) {
      throw new Error("Iltimos, o'quvchining ism-familiyasini kiriting.");
    }
    if (cleanUsername.length < 3) {
      throw new Error("Login kamida 3 ta lotin harfi yoki raqamdan iborat bo'lishi kerak.");
    }
    if (cleanPassword.length < 4) {
      throw new Error("Parol kamida 4 ta belgidan iborat bo'lishi kerak.");
    }

    // Strict ownership verification: only creator of this course can issue credentials for it
    const stdCourse = await this.getCourseById(params.courseId);
    const engCourse = stdCourse ? null : await englishService.getCourseById(params.courseId);
    const targetCourse = stdCourse || engCourse;

    if (!targetCourse) {
      throw new Error("Tanlangan kurs topilmadi.");
    }

    let activeCallerEmail = auth.currentUser?.email || '';
    let isMarjonaCaller = isMarjonaProfile({ displayName: params.teacherName });
    try {
      const raw = localStorage.getItem('nextgen_lms_active_user');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (!activeCallerEmail && parsed?.email) activeCallerEmail = parsed.email;
        if (isMarjonaProfile(parsed)) isMarjonaCaller = true;
      }
    } catch {
      // ignore
    }

    const isAllowedEnglishCenterOwner =
      Boolean(engCourse) &&
      isMarjonaCaller &&
      (isEnglishCenterManagedCourse(engCourse) || LEGACY_ENGLISH_OWNER_IDS.has(engCourse!.teacherId));

    const isAllowedKoreanOwner =
      Boolean(stdCourse) &&
      (isKoreanTeacherAccountEmail(activeCallerEmail) || isMarjonaCaller) &&
      (KOREAN_COURSE_IDS.has(stdCourse!.id) || LEGACY_KOREAN_OWNER_IDS.has(stdCourse!.teacherId));

    if (targetCourse.teacherId !== params.teacherId) {
      if (isAllowedEnglishCenterOwner && engCourse) {
        await englishService.claimCourseOwnership(
          engCourse.id,
          params.teacherId,
          params.teacherName || 'Marjona Abdurasulova'
        );
      } else if (isAllowedKoreanOwner && stdCourse) {
        const ownerPayload = {
          uid: params.teacherId,
          displayName: params.teacherName || MARJONA_KOREAN_OWNER_NAME
        };
        saveBoundKoreanOwner(ownerPayload);
        const localCourses = readLS<Course[]>(LS_KEYS.COURSES, [...INITIAL_COURSES]);
        writeLS(
          LS_KEYS.COURSES,
          localCourses.map(c =>
            c.id === stdCourse.id
              ? { ...c, teacherId: ownerPayload.uid, teacherName: ownerPayload.displayName }
              : c
          )
        );
        if (auth.currentUser) {
          setDoc(
            doc(db, 'courses', stdCourse.id),
            { teacherId: ownerPayload.uid, teacherName: ownerPayload.displayName },
            { merge: true }
          ).catch(() => {});
        }
      } else {
        throw new Error("Siz faqat o'zingiz yaratgan kurslar uchun o'quvchiga login va parol bera olasiz.");
      }
    }

    // Prevent overwriting an existing user's login
    if (!this.isUsernameAvailable(cleanUsername)) {
      throw new Error(`"${cleanUsername}" logini allaqachon band! Boshqa login kiriting yoki avtomatik yarating.`);
    }

    const studentUid = `usr_${cleanUsername}_${Math.random().toString(36).substring(2, 7)}`;
    const studentEmail = params.email?.trim().toLowerCase() || `${cleanUsername}@nextgen.uz`;

    const studentProfile: UserProfile = {
      uid: studentUid,
      email: studentEmail,
      username: cleanUsername,
      displayName: cleanName,
      role: 'student',
      active: true,
      password: cleanPassword,
      invitedByTeacherId: params.teacherId,
      invitedByTeacherName: params.teacherName,
      assignedCourseId: params.courseId,
      assignedCourseTitle: targetCourse.title || params.courseTitle,
      createdAt: new Date().toISOString(),
      avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(cleanName)}`
    };

    // Save locally so login works reliably even without Firebase Email/Password auth
    saveLocalAccount(studentProfile);

    // Save enrollment locally
    const enrollmentId = `${studentUid}_${params.courseId}`;
    const enrollment: Enrollment = {
      id: enrollmentId,
      studentId: studentUid,
      studentName: cleanName,
      courseId: params.courseId,
      courseTitle: targetCourse.title || params.courseTitle,
      progress: 0,
      completedLessons: [],
      enrolledAt: new Date().toISOString(),
      lastAccessedAt: new Date().toISOString()
    };
    const localEnrollments = readLS<Enrollment[]>(LS_KEYS.ENROLLMENTS, []);
    writeLS(LS_KEYS.ENROLLMENTS, [enrollment, ...localEnrollments.filter(e => e.id !== enrollmentId)]);

    // Update enrolled count on the course
    if (stdCourse) {
      const localCourses = readLS<Course[]>(LS_KEYS.COURSES, [...INITIAL_COURSES]);
      writeLS(
        LS_KEYS.COURSES,
        localCourses.map(c => c.id === stdCourse.id ? { ...c, enrolledCount: (c.enrolledCount || 0) + 1 } : c)
      );
      if (auth.currentUser) {
        updateDoc(doc(db, 'courses', stdCourse.id), {
          enrolledCount: (stdCourse.enrolledCount || 0) + 1
        }).catch(() => {});
      }
    } else if (engCourse) {
      await englishService.incrementEnrolledCount(engCourse.id);
    }

    const invCode = 'INV-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    const invId = `inv_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    const invitation: Invitation = {
      id: invId,
      code: invCode,
      courseId: params.courseId,
      courseTitle: targetCourse.title || params.courseTitle,
      teacherId: params.teacherId,
      teacherName: params.teacherName,
      recipientEmail: studentEmail,
      status: 'accepted',
      expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
      studentName: cleanName,
      studentUsername: cleanUsername,
      studentPassword: cleanPassword,
      studentUid
    };

    const localInvs = readLS<Invitation[]>(LS_KEYS.INVITATIONS, []);
    writeLS(LS_KEYS.INVITATIONS, [invitation, ...localInvs]);

    if (auth.currentUser) {
      try {
        await setDoc(doc(db, 'users', studentUid), studentProfile, { merge: true });
        await setDoc(doc(db, 'enrollments', enrollmentId), enrollment, { merge: true });
        await setDoc(doc(db, 'invitations', invId), invitation, { merge: true });
      } catch (e) {
        console.warn("Could not save student credentials to Firestore:", e);
      }
    }

    const platformUrl = window.location.origin;
    const shareText = `🎓 NEXTGEN LMS — KURSGA TAKLIFNOMA\n\n` +
      `Hurmatli ${cleanName}!\n` +
      `Ustoz ${params.teacherName} sizni "${targetCourse.title || params.courseTitle}" kursiga qo'shdi.\n\n` +
      `🔑 Tizimga kirish ma'lumotlaringiz:\n` +
      `🌐 Platforma manzili: ${platformUrl}\n` +
      `👤 Login: ${cleanUsername}\n` +
      `🔒 Parol: ${cleanPassword}\n\n` +
      `Kursga kirish uchun platformada "Kirish" tugmasini bosing va ushbu login hamda parolni kiriting. Muvaffaqiyatli ta'lim tilaymiz!`;

    return { student: studentProfile, invitation, shareText };
  },

  async getTeacherCreatedStudents(teacherId: string): Promise<Invitation[]> {
    return this.getInvitationsByTeacher(teacherId);
  },

  async getCourseRoster(
    targetCourses: Array<{ id: string; title: string }>,
    teacherId: string
  ): Promise<CourseRosterStudent[]> {
    if (!targetCourses.length) return [];

    const courseTitleMap = new Map(targetCourses.map(c => [c.id, c.title]));
    const targetCourseIds = new Set(targetCourses.map(c => c.id));

    // 1. Gather local and remote user profiles to resolve emails & usernames
    const localUsers = getLocalAccounts();
    const userByUid = new Map<string, UserProfile>();
    const userByUsername = new Map<string, UserProfile>();
    for (const u of localUsers) {
      if (u.uid) userByUid.set(u.uid, u);
      if (u.username) userByUsername.set(u.username.toLowerCase(), u);
    }

    if (auth.currentUser) {
      try {
        const uSnap = await getDocs(collection(db, 'users'));
        for (const d of uSnap.docs) {
          const u = d.data() as UserProfile;
          const uid = u.uid || d.id;
          if (!userByUid.has(uid)) userByUid.set(uid, { ...u, uid });
          else userByUid.set(uid, { ...userByUid.get(uid)!, ...u, uid });
          if (u.username) {
            userByUsername.set(u.username.toLowerCase(), { ...u, uid });
          }
        }
      } catch {
        // fallback to local profiles
      }
    }

    // 2. Gather enrollments across target courses (localStorage + Firestore)
    const localEnrollments = readLS<Enrollment[]>(LS_KEYS.ENROLLMENTS, []).filter(e =>
      targetCourseIds.has(e.courseId)
    );
    const enrollmentMap = new Map<string, Enrollment>();
    for (const e of localEnrollments) enrollmentMap.set(e.id, e);

    if (auth.currentUser) {
      await Promise.all(
        Array.from(targetCourseIds).map(async cid => {
          try {
            const q = query(collection(db, 'enrollments'), where('courseId', '==', cid));
            const snap = await getDocs(q);
            for (const d of snap.docs) {
              const enr = { id: d.id, ...d.data() } as Enrollment;
              enrollmentMap.set(enr.id, enr);
            }
          } catch {
            // ignore query fallback
          }
        })
      );
    }

    // 3. Gather invitations for target courses (localStorage + Firestore)
    const localInvs = readLS<Invitation[]>(LS_KEYS.INVITATIONS, []).filter(
      i => targetCourseIds.has(i.courseId) && i.status !== 'cancelled' && i.status !== 'declined'
    );
    const invitationMap = new Map<string, Invitation>();
    for (const i of localInvs) invitationMap.set(i.id, i);

    if (auth.currentUser) {
      await Promise.all(
        Array.from(targetCourseIds).map(async cid => {
          try {
            const q = query(collection(db, 'invitations'), where('courseId', '==', cid));
            const snap = await getDocs(q);
            for (const d of snap.docs) {
              const inv = { id: d.id, ...d.data() } as Invitation;
              if (inv.status === 'cancelled' || inv.status === 'declined') {
                invitationMap.delete(inv.id);
              } else {
                invitationMap.set(inv.id, inv);
              }
            }
          } catch {
            // ignore query fallback
          }
        })
      );
    }

    // 4. Gather approved English Center join requests if applicable
    const approvedRequests = (await englishService.getJoinRequests())
      .filter(r => targetCourseIds.has(r.courseId) && r.status === 'approved');

    // 5. Merge by composite key `${courseId}::${studentKey}`
    const rosterMap = new Map<string, CourseRosterStudent>();

    const upsertRow = (
      courseId: string,
      studentKey: string,
      patch: Partial<CourseRosterStudent> & { studentName?: string }
    ) => {
      const compositeKey = `${courseId}::${studentKey}`;
      const existing = rosterMap.get(compositeKey);
      const courseTitle = patch.courseTitle || existing?.courseTitle || courseTitleMap.get(courseId) || '';
      rosterMap.set(compositeKey, {
        key: compositeKey,
        courseId,
        courseTitle,
        studentId: patch.studentId ?? existing?.studentId,
        studentName: patch.studentName || existing?.studentName || "O'quvchi",
        email: patch.email ?? existing?.email ?? '',
        username: patch.username ?? existing?.username,
        password: patch.password ?? existing?.password,
        hasIssuedCredentials: Boolean(patch.hasIssuedCredentials || existing?.hasIssuedCredentials),
        joinSource: patch.joinSource || existing?.joinSource || 'self_enrolled',
        joinedAt: patch.joinedAt || existing?.joinedAt || new Date().toISOString(),
        progress: patch.progress ?? existing?.progress ?? 0,
        enrollmentId: patch.enrollmentId ?? existing?.enrollmentId,
        invitationId: patch.invitationId ?? existing?.invitationId,
        joinRequestId: patch.joinRequestId ?? existing?.joinRequestId
      });
    };

    // Hydrate from enrollments first
    for (const enr of enrollmentMap.values()) {
      const u = userByUid.get(enr.studentId);
      const teacherIssuedPassword =
        u?.password && (u.invitedByTeacherId === teacherId || u.assignedCourseId === enr.courseId)
          ? u.password
          : undefined;
      upsertRow(enr.courseId, enr.studentId, {
        studentId: enr.studentId,
        studentName: u?.displayName || enr.studentName || "O'quvchi",
        courseTitle: enr.courseTitle || courseTitleMap.get(enr.courseId),
        email: u?.email || '',
        username: u?.username,
        password: teacherIssuedPassword,
        hasIssuedCredentials: Boolean(teacherIssuedPassword),
        joinSource: teacherIssuedPassword ? 'credentials' : 'self_enrolled',
        joinedAt: enr.enrolledAt || new Date().toISOString(),
        progress: enr.progress ?? 0,
        enrollmentId: enr.id
      });
    }

    // Hydrate from approved English join requests
    for (const req of approvedRequests) {
      const u = userByUid.get(req.studentId);
      upsertRow(req.courseId, req.studentId, {
        studentId: req.studentId,
        studentName: req.studentName || u?.displayName || "O'quvchi",
        courseTitle: req.courseTitle || courseTitleMap.get(req.courseId),
        email: req.studentEmail || u?.email || '',
        username: u?.username,
        joinSource: 'join_request',
        joinedAt: req.reviewedAt || req.requestedAt,
        joinRequestId: req.id
      });
    }

    // Hydrate from invitations (adds issued credentials: login, password, recipientEmail)
    for (const inv of invitationMap.values()) {
      const matchedUser =
        (inv.studentUid ? userByUid.get(inv.studentUid) : undefined) ??
        (inv.studentUsername ? userByUsername.get(inv.studentUsername.toLowerCase()) : undefined);
      const studentId = inv.studentUid || matchedUser?.uid;
      const keyPart =
        studentId ||
        (inv.studentUsername ? `login_${inv.studentUsername.toLowerCase()}` : `inv_${inv.id}`);

      // Skip unaccepted invite codes without provisioned credentials
      if (!inv.studentUsername && inv.status !== 'accepted') {
        continue;
      }

      upsertRow(inv.courseId, keyPart, {
        studentId,
        studentName: inv.studentName || matchedUser?.displayName || inv.studentUsername || "O'quvchi",
        courseTitle: inv.courseTitle || courseTitleMap.get(inv.courseId),
        email: inv.recipientEmail || matchedUser?.email || '',
        username: inv.studentUsername || matchedUser?.username,
        password: inv.studentPassword || matchedUser?.password,
        hasIssuedCredentials: Boolean(inv.studentUsername && inv.studentPassword),
        joinSource: inv.studentUsername ? 'credentials' : 'invite_code',
        joinedAt: inv.createdAt,
        invitationId: inv.id
      });
    }

    return Array.from(rosterMap.values()).sort(
      (a, b) => new Date(b.joinedAt).getTime() - new Date(a.joinedAt).getTime()
    );
  },

  async removeStudentFromCourse(params: {
    courseId: string;
    teacherId: string;
    studentId?: string;
    invitationId?: string;
    enrollmentId?: string;
    joinRequestId?: string;
    username?: string;
  }): Promise<void> {
    const { courseId, teacherId, studentId, invitationId, enrollmentId, joinRequestId, username } = params;

    // 1. Strict ownership check
    const stdCourse = await this.getCourseById(courseId);
    const engCourse = stdCourse ? null : await englishService.getCourseById(courseId);
    const targetCourse = stdCourse || engCourse;
    if (!targetCourse) {
      throw new Error("Kurs topilmadi.");
    }

    let callerEmail = auth.currentUser?.email || '';
    let callerRole: string = '';
    try {
      const raw = localStorage.getItem('nextgen_lms_active_user');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (!callerEmail && parsed?.email) callerEmail = parsed.email;
        if (parsed?.role) callerRole = parsed.role;
      }
    } catch {
      // ignore
    }

    const isAdminCaller =
      callerEmail.trim().toLowerCase() === OWNER_EMAIL || callerRole === 'admin';
    const isOwnerCaller =
      isAdminCaller ||
      (stdCourse
        ? isCourseOwnedByUser({ uid: teacherId, email: callerEmail }, stdCourse)
        : Boolean(
            engCourse &&
              (engCourse.teacherId === teacherId ||
                (isMarjonaProfile({ email: callerEmail }) && isEnglishCenterManagedCourse(engCourse)))
          ));

    if (!isOwnerCaller) {
      throw new Error("Siz faqat o'zingiz yaratgan kursdagi o'quvchilarni chiqarib tashlashingiz mumkin.");
    }

    const cleanUsername = username?.trim().toLowerCase();

    // 2. Remove enrollments locally & in Firestore
    const localEnrs = readLS<Enrollment[]>(LS_KEYS.ENROLLMENTS, []);
    const enrIdsToDelete = new Set<string>();
    if (enrollmentId) enrIdsToDelete.add(enrollmentId);
    if (studentId) enrIdsToDelete.add(`${studentId}_${courseId}`);

    const remainingEnrs = localEnrs.filter(e => {
      const match =
        e.courseId === courseId &&
        ((studentId && e.studentId === studentId) || enrIdsToDelete.has(e.id));
      if (match) enrIdsToDelete.add(e.id);
      return !match;
    });
    const removedEnrollmentCount = localEnrs.length - remainingEnrs.length;
    writeLS(LS_KEYS.ENROLLMENTS, remainingEnrs);

    if (auth.currentUser) {
      try {
        const q = query(collection(db, 'enrollments'), where('courseId', '==', courseId));
        const snap = await getDocs(q);
        for (const d of snap.docs) {
          const data = d.data() as Enrollment;
          if ((studentId && data.studentId === studentId) || enrIdsToDelete.has(d.id)) {
            enrIdsToDelete.add(d.id);
          }
        }
      } catch {
        // ignore query scan fallback
      }
      await Promise.all(
        Array.from(enrIdsToDelete).map(id =>
          deleteDoc(doc(db, 'enrollments', id)).catch(() => {})
        )
      );
    }

    // 3. Remove/revoke invitations locally & in Firestore
    const localInvs = readLS<Invitation[]>(LS_KEYS.INVITATIONS, []);
    const invIdsToDelete = new Set<string>();
    if (invitationId) invIdsToDelete.add(invitationId);

    const remainingInvs = localInvs.filter(inv => {
      const match =
        (invitationId && inv.id === invitationId) ||
        (inv.courseId === courseId &&
          ((studentId && inv.studentUid === studentId) ||
            (cleanUsername && inv.studentUsername?.toLowerCase() === cleanUsername)));
      if (match) invIdsToDelete.add(inv.id);
      return !match;
    });
    writeLS(LS_KEYS.INVITATIONS, remainingInvs);

    if (auth.currentUser) {
      try {
        const q = query(collection(db, 'invitations'), where('courseId', '==', courseId));
        const snap = await getDocs(q);
        for (const d of snap.docs) {
          const inv = d.data() as Invitation;
          const match =
            (invitationId && d.id === invitationId) ||
            (studentId && inv.studentUid === studentId) ||
            (cleanUsername && inv.studentUsername?.toLowerCase() === cleanUsername);
          if (match) invIdsToDelete.add(d.id);
        }
      } catch {
        // ignore
      }
      await Promise.all(
        Array.from(invIdsToDelete).map(async id => {
          try {
            await deleteDoc(doc(db, 'invitations', id));
          } catch {
            await updateDoc(doc(db, 'invitations', id), { status: 'cancelled' }).catch(() => {});
          }
        })
      );
    }

    // 4. Clear assignedCourseId on user profile so AuthContext doesn't auto re-enroll
    if (studentId) {
      const localAccounts = getLocalAccounts();
      const updatedAccounts = localAccounts.map(acc =>
        acc.uid === studentId && acc.assignedCourseId === courseId
          ? { ...acc, assignedCourseId: '', assignedCourseTitle: '' }
          : acc
      );
      writeLS('nextgen_lms_accounts_v1', updatedAccounts);

      if (auth.currentUser) {
        try {
          const uSnap = await getDoc(doc(db, 'users', studentId));
          if (uSnap.exists()) {
            const uData = uSnap.data() as UserProfile;
            if (uData.assignedCourseId === courseId) {
              await updateDoc(doc(db, 'users', studentId), {
                assignedCourseId: '',
                assignedCourseTitle: ''
              }).catch(() => {});
            }
          }
        } catch {
          // ignore
        }
      }
    }

    // 5. Revoke join requests if English Center & decrement enrolledCount
    if (engCourse) {
      await englishService.revokeStudentJoinRequests(courseId, studentId, joinRequestId);
      await englishService.decrementEnrolledCount(courseId);
    } else if (stdCourse) {
      const nextCount = Math.max(0, (stdCourse.enrolledCount || 0) - Math.max(1, removedEnrollmentCount ? 1 : 0));
      const localCourses = readLS<Course[]>(LS_KEYS.COURSES, [...INITIAL_COURSES]);
      writeLS(
        LS_KEYS.COURSES,
        localCourses.map(c => (c.id === courseId ? { ...c, enrolledCount: nextCount } : c))
      );
      if (auth.currentUser) {
        await updateDoc(doc(db, 'courses', courseId), { enrolledCount: nextCount }).catch(() => {});
      }
    }
  },

  // --- TESTS & ASSESSMENTS ---
  async getTests(): Promise<Test[]> {
    const koreanOwner = await lookupMarjonaKoreanOwner();
    const rawLocal = readLS<Test[]>(LS_KEYS.TESTS, []);
    const mergedLocal = new Map<string, Test>();
    for (const t of INITIAL_TESTS as Test[]) mergedLocal.set(t.id, t);
    for (const t of rawLocal) mergedLocal.set(t.id, t);

    const { tests: normalizedLocal } = normalizeTestsList(
      Array.from(mergedLocal.values()),
      koreanOwner
    );

    if (!auth.currentUser) {
      writeLS(LS_KEYS.TESTS, normalizedLocal);
      return normalizedLocal;
    }
    try {
      const snap = await getDocs(collection(db, 'tests'));
      const remote = snap.docs.map(d => ({ id: d.id, ...d.data() } as Test));
      const remoteIds = new Set(remote.map(t => t.id));
      const missingSeeds = (INITIAL_TESTS as Test[]).filter(t => !remoteIds.has(t.id));

      const merged = new Map<string, Test>();
      for (const t of INITIAL_TESTS as Test[]) merged.set(t.id, t);
      for (const t of normalizedLocal) merged.set(t.id, t);
      for (const t of remote) merged.set(t.id, t);

      const { tests: finalList, changedIds } = normalizeTestsList(
        Array.from(merged.values()),
        koreanOwner
      );
      writeLS(LS_KEYS.TESTS, finalList);

      for (const seed of missingSeeds) {
        const normalized = finalList.find(t => t.id === seed.id) || seed;
        const { id, ...data } = normalized;
        setDoc(doc(db, 'tests', id), data, { merge: true }).catch(() => {});
      }
      for (const id of changedIds) {
        const updated = finalList.find(t => t.id === id);
        if (updated) {
          setDoc(doc(db, 'tests', id), { teacherId: updated.teacherId }, { merge: true }).catch(() => {});
        }
      }
      return finalList;
    } catch {
      return normalizedLocal;
    }
  },

  async getTestById(testId: string): Promise<Test | null> {
    const koreanOwner = await lookupMarjonaKoreanOwner();
    const localTests = readLS<Test[]>(LS_KEYS.TESTS, INITIAL_TESTS as Test[]);
    const localMatch =
      localTests.find(t => t.id === testId) ||
      (INITIAL_TESTS as Test[]).find(t => t.id === testId) ||
      null;

    if (!auth.currentUser) {
      return localMatch
        ? normalizeTestsList([localMatch], koreanOwner).tests[0]
        : null;
    }
    try {
      const snap = await getDoc(doc(db, 'tests', testId));
      if (!snap.exists()) {
        return localMatch
          ? normalizeTestsList([localMatch], koreanOwner).tests[0]
          : null;
      }
      return normalizeTestsList(
        [{ id: snap.id, ...snap.data() } as Test],
        koreanOwner
      ).tests[0];
    } catch {
      return localMatch
        ? normalizeTestsList([localMatch], koreanOwner).tests[0]
        : null;
    }
  },

  async saveTest(test: Omit<Test, 'id'>, existingId?: string): Promise<string> {
    const localTests = readLS<Test[]>(LS_KEYS.TESTS, [...INITIAL_TESTS]);
    if (!auth.currentUser) {
      const id = existingId || `tst_${Date.now()}`;
      writeLS(LS_KEYS.TESTS, [{ id, ...test }, ...localTests.filter(t => t.id !== id)]);
      return id;
    }
    try {
      if (existingId) {
        await setDoc(doc(db, 'tests', existingId), test, { merge: true });
        return existingId;
      } else {
        const ref = await addDoc(collection(db, 'tests'), test);
        return ref.id;
      }
    } catch {
      const id = existingId || `tst_${Date.now()}`;
      writeLS(LS_KEYS.TESTS, [{ id, ...test }, ...localTests.filter(t => t.id !== id)]);
      return id;
    }
  },

  async submitTestAttempt(attempt: Omit<TestAttempt, 'id'>): Promise<TestAttempt> {
    const localAttempts = readLS<TestAttempt[]>(LS_KEYS.ATTEMPTS, []);
    const localId = `att_${Date.now()}`;
    if (!auth.currentUser) {
      const full = { id: localId, ...attempt };
      writeLS(LS_KEYS.ATTEMPTS, [full, ...localAttempts]);
      return full;
    }
    try {
      const ref = await addDoc(collection(db, 'testAttempts'), attempt);
      return { id: ref.id, ...attempt };
    } catch {
      const full = { id: localId, ...attempt };
      writeLS(LS_KEYS.ATTEMPTS, [full, ...localAttempts]);
      return full;
    }
  },

  async getStudentTestAttempts(studentId: string): Promise<TestAttempt[]> {
    const localList = readLS<TestAttempt[]>(LS_KEYS.ATTEMPTS, []).filter(a => a.studentId === studentId);
    if (!auth.currentUser) {
      return localList;
    }
    try {
      const q = query(collection(db, 'testAttempts'), where('studentId', '==', studentId));
      const snap = await getDocs(q);
      return snap.docs.map(d => ({ id: d.id, ...d.data() } as TestAttempt));
    } catch {
      return localList;
    }
  },

  async getAllTestAttempts(): Promise<TestAttempt[]> {
    const localList = readLS<TestAttempt[]>(LS_KEYS.ATTEMPTS, []);
    if (!auth.currentUser) {
      return localList;
    }
    try {
      const snap = await getDocs(collection(db, 'testAttempts'));
      return snap.docs.map(d => ({ id: d.id, ...d.data() } as TestAttempt));
    } catch {
      return localList;
    }
  },

  // --- ASSIGNMENTS & SUBMISSIONS ---
  async getAssignments(): Promise<Assignment[]> {
    const koreanOwner = await lookupMarjonaKoreanOwner();
    const rawLocal = readLS<Assignment[]>(LS_KEYS.ASSIGNMENTS, []);
    const mergedLocal = new Map<string, Assignment>();
    for (const a of INITIAL_ASSIGNMENTS as Assignment[]) mergedLocal.set(a.id, a);
    for (const a of rawLocal) mergedLocal.set(a.id, a);

    const { assignments: normalizedLocal } = normalizeAssignmentsList(
      Array.from(mergedLocal.values()),
      koreanOwner
    );

    if (!auth.currentUser) {
      writeLS(LS_KEYS.ASSIGNMENTS, normalizedLocal);
      return normalizedLocal;
    }
    try {
      const snap = await getDocs(collection(db, 'assignments'));
      const remote = snap.docs.map(d => ({ id: d.id, ...d.data() } as Assignment));
      const remoteIds = new Set(remote.map(a => a.id));
      const missingSeeds = (INITIAL_ASSIGNMENTS as Assignment[]).filter(a => !remoteIds.has(a.id));

      const merged = new Map<string, Assignment>();
      for (const a of INITIAL_ASSIGNMENTS as Assignment[]) merged.set(a.id, a);
      for (const a of normalizedLocal) merged.set(a.id, a);
      for (const a of remote) merged.set(a.id, a);

      const { assignments: finalList, changedIds } = normalizeAssignmentsList(
        Array.from(merged.values()),
        koreanOwner
      );
      writeLS(LS_KEYS.ASSIGNMENTS, finalList);

      for (const seed of missingSeeds) {
        const normalized = finalList.find(a => a.id === seed.id) || seed;
        const { id, ...data } = normalized;
        setDoc(doc(db, 'assignments', id), data, { merge: true }).catch(() => {});
      }
      for (const id of changedIds) {
        const updated = finalList.find(a => a.id === id);
        if (updated) {
          setDoc(doc(db, 'assignments', id), { teacherId: updated.teacherId }, { merge: true }).catch(() => {});
        }
      }
      return finalList;
    } catch {
      return normalizedLocal;
    }
  },

  async createAssignment(assignment: Omit<Assignment, 'id'>): Promise<Assignment> {
    const localList = readLS<Assignment[]>(LS_KEYS.ASSIGNMENTS, [...INITIAL_ASSIGNMENTS]);
    const localId = `asgn_${Date.now()}`;
    if (!auth.currentUser) {
      const full = { id: localId, ...assignment };
      writeLS(LS_KEYS.ASSIGNMENTS, [full, ...localList]);
      return full;
    }
    try {
      const ref = await addDoc(collection(db, 'assignments'), assignment);
      return { id: ref.id, ...assignment };
    } catch {
      const full = { id: localId, ...assignment };
      writeLS(LS_KEYS.ASSIGNMENTS, [full, ...localList]);
      return full;
    }
  },

  async submitAssignment(submission: Omit<Submission, 'id'>): Promise<Submission> {
    const localList = readLS<Submission[]>(LS_KEYS.SUBMISSIONS, []);
    const localId = `sub_${Date.now()}`;
    if (!auth.currentUser) {
      const full = { id: localId, ...submission };
      writeLS(LS_KEYS.SUBMISSIONS, [full, ...localList]);
      return full;
    }
    try {
      const ref = await addDoc(collection(db, 'submissions'), submission);
      return { id: ref.id, ...submission };
    } catch {
      const full = { id: localId, ...submission };
      writeLS(LS_KEYS.SUBMISSIONS, [full, ...localList]);
      return full;
    }
  },

  async getSubmissions(studentId?: string, courseId?: string): Promise<Submission[]> {
    let localList = readLS<Submission[]>(LS_KEYS.SUBMISSIONS, []);
    if (studentId) localList = localList.filter(s => s.studentId === studentId);
    if (courseId) localList = localList.filter(s => s.courseId === courseId);

    if (!auth.currentUser) {
      return localList;
    }
    try {
      const snap = await getDocs(collection(db, 'submissions'));
      let list = snap.docs.map(d => ({ id: d.id, ...d.data() } as Submission));
      if (studentId) {
        list = list.filter(s => s.studentId === studentId);
      }
      if (courseId) {
        list = list.filter(s => s.courseId === courseId);
      }
      return list;
    } catch {
      return localList;
    }
  },

  async gradeSubmission(submissionId: string, grade: number, feedback: string, status: Submission['status'] = 'graded'): Promise<void> {
    const localList = readLS<Submission[]>(LS_KEYS.SUBMISSIONS, []);
    writeLS(
      LS_KEYS.SUBMISSIONS,
      localList.map(s => s.id === submissionId ? { ...s, grade, feedback, status, gradedAt: new Date().toISOString() } : s)
    );
    if (!auth.currentUser) return;
    try {
      await updateDoc(doc(db, 'submissions', submissionId), {
        grade,
        feedback,
        status,
        gradedAt: new Date().toISOString()
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `submissions/${submissionId}`);
    }
  },

  // --- GAMES SESSIONS ---
  async recordGameSession(session: Omit<GameSession, 'id'>): Promise<GameSession> {
    const localList = readLS<GameSession[]>(LS_KEYS.GAMES, []);
    const localId = `game_${Date.now()}`;
    if (!auth.currentUser) {
      const full = { id: localId, ...session };
      writeLS(LS_KEYS.GAMES, [full, ...localList]);
      return full;
    }
    try {
      const ref = await addDoc(collection(db, 'gameSessions'), session);
      return { id: ref.id, ...session };
    } catch {
      const full = { id: localId, ...session };
      writeLS(LS_KEYS.GAMES, [full, ...localList]);
      return full;
    }
  },

  async getStudentGameSessions(studentId: string): Promise<GameSession[]> {
    const localList = readLS<GameSession[]>(LS_KEYS.GAMES, []).filter(g => g.studentId === studentId);
    if (!auth.currentUser) {
      return localList;
    }
    try {
      const q = query(collection(db, 'gameSessions'), where('studentId', '==', studentId));
      const snap = await getDocs(q);
      return snap.docs.map(d => ({ id: d.id, ...d.data() } as GameSession));
    } catch {
      return localList;
    }
  },

  // --- CHATS & MESSAGING ---
  async getOrCreateChat(currentUserId: string, currentUserName: string, targetUserId: string, targetUserName: string): Promise<string> {
    const participants = [currentUserId, targetUserId].sort();
    const chatId = `chat_${participants[0]}_${participants[1]}`;

    const localChats = readLS<Chat[]>(LS_KEYS.CHATS, []);
    if (!auth.currentUser) {
      if (!localChats.some(c => c.id === chatId)) {
        localChats.unshift({
          id: chatId,
          participants,
          participantNames: { [currentUserId]: currentUserName, [targetUserId]: targetUserName },
          lastMessage: "Suhbat boshlandi",
          lastMessageAt: new Date().toISOString(),
          unreadBy: [targetUserId]
        });
        writeLS(LS_KEYS.CHATS, localChats);
      }
      return chatId;
    }

    try {
      const chatDocRef = doc(db, 'chats', chatId);
      const snap = await getDoc(chatDocRef);

      if (!snap.exists()) {
        const newChat: Omit<Chat, 'id'> = {
          participants,
          participantNames: {
            [currentUserId]: currentUserName,
            [targetUserId]: targetUserName
          },
          lastMessage: "Suhbat boshlandi",
          lastMessageAt: new Date().toISOString(),
          unreadBy: [targetUserId]
        };
        await setDoc(chatDocRef, newChat);
      }
      return chatId;
    } catch {
      return chatId;
    }
  },

  async getUserChats(userId: string): Promise<Chat[]> {
    const localChats = readLS<Chat[]>(LS_KEYS.CHATS, []).filter(c => c.participants.includes(userId));
    if (!auth.currentUser) {
      return localChats;
    }
    try {
      const q = query(collection(db, 'chats'), where('participants', 'array-contains', userId));
      const snap = await getDocs(q);
      return snap.docs.map(d => ({ id: d.id, ...d.data() } as Chat));
    } catch {
      return localChats;
    }
  },

  subscribeToMessages(chatId: string, onUpdate: (messages: Message[]) => void): Unsubscribe {
    if (!auth.currentUser) {
      const localMsgs = readLS<Record<string, Message[]>>(LS_KEYS.MESSAGES, {})[chatId] || [];
      onUpdate(localMsgs);
      return () => {};
    }
    const q = query(
      collection(db, 'chats', chatId, 'messages'), 
      orderBy('createdAt', 'asc')
    );
    return onSnapshot(q, (snap) => {
      const msgs = snap.docs.map(d => ({ id: d.id, ...d.data() } as Message));
      onUpdate(msgs);
    }, (error) => {
      console.warn("subscribeToMessages note:", error);
    });
  },

  async sendMessage(chatId: string, senderId: string, senderName: string, text: string): Promise<void> {
    const allMsgs = readLS<Record<string, Message[]>>(LS_KEYS.MESSAGES, {});
    const msgList = allMsgs[chatId] || [];
    const newMsg: Message = {
      id: `msg_${Date.now()}`,
      chatId,
      senderId,
      senderName,
      text: text.trim(),
      createdAt: new Date().toISOString()
    };
    allMsgs[chatId] = [...msgList, newMsg];
    writeLS(LS_KEYS.MESSAGES, allMsgs);

    if (!auth.currentUser) return;
    try {
      const msg: Omit<Message, 'id' | 'chatId'> = {
        senderId,
        senderName,
        text: text.trim(),
        createdAt: new Date().toISOString()
      };
      await addDoc(collection(db, 'chats', chatId, 'messages'), msg);
      await updateDoc(doc(db, 'chats', chatId), {
        lastMessage: text.trim(),
        lastMessageAt: new Date().toISOString()
      });
    } catch (err) {
      console.warn("sendMessage note:", err);
    }
  },

  // --- NOTIFICATIONS ---
  async createNotification(
    notification: Omit<Notification, 'id'>,
    customId?: string
  ): Promise<void> {
    const id = customId || `notif_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
    const payload: Record<string, any> = { ...notification };
    Object.keys(payload).forEach(k => payload[k] === undefined && delete payload[k]);

    // 1. Always persist locally & broadcast for cross-tab / demo users
    const localList = readLS<Notification[]>(LS_KEYS.NOTIFICATIONS, []);
    const existsIdx = localList.findIndex(n => n.id === id);
    const fullItem: Notification = { id, ...notification };
    if (existsIdx >= 0) {
      localList[existsIdx] = fullItem;
      writeLS(LS_KEYS.NOTIFICATIONS, localList);
    } else {
      writeLS(LS_KEYS.NOTIFICATIONS, [fullItem, ...localList].slice(0, 200));
    }
    notifyLocalNotifs();

    // 2. Persist in Firestore if signed in
    if (!auth.currentUser) return;
    try {
      if (customId) {
        await setDoc(doc(db, 'notifications', customId), payload, { merge: true });
      } else {
        await addDoc(collection(db, 'notifications'), payload);
      }
    } catch (err) {
      console.warn("createNotification note:", err);
    }
  },

  subscribeToNotifications(userId: string, onUpdate: (notifications: Notification[]) => void): Unsubscribe {
    let remoteList: Notification[] = [];

    const emitMerged = () => {
      const localList = readLS<Notification[]>(LS_KEYS.NOTIFICATIONS, []).filter(n => n.userId === userId);
      const map = new Map<string, Notification>();
      for (const n of localList) map.set(n.id, n);
      for (const n of remoteList) map.set(n.id, n);
      const merged = Array.from(map.values()).sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      onUpdate(merged);
    };

    const onStorage = (e: StorageEvent) => {
      if (!e.key || e.key === LS_KEYS.NOTIFICATIONS) emitMerged();
    };
    const onCustom = () => emitMerged();
    const onBroadcast = () => emitMerged();

    window.addEventListener('storage', onStorage);
    window.addEventListener('nextgen-notif-sync', onCustom);
    notifSyncChannel?.addEventListener('message', onBroadcast);

    emitMerged();

    let unsubFirestore: Unsubscribe = () => {};
    if (auth.currentUser) {
      const q = query(collection(db, 'notifications'), where('userId', '==', userId));
      unsubFirestore = onSnapshot(q, (snap) => {
        remoteList = snap.docs.map(d => ({ id: d.id, ...d.data() } as Notification));
        emitMerged();
      }, (err) => {
        console.warn("subscribeToNotifications note:", err);
        emitMerged();
      });
    }

    return () => {
      unsubFirestore();
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('nextgen-notif-sync', onCustom);
      notifSyncChannel?.removeEventListener('message', onBroadcast);
    };
  },

  async markNotificationAsRead(notificationId: string): Promise<void> {
    const localList = readLS<Notification[]>(LS_KEYS.NOTIFICATIONS, []);
    writeLS(
      LS_KEYS.NOTIFICATIONS,
      localList.map(n => (n.id === notificationId ? { ...n, read: true } : n))
    );
    notifyLocalNotifs();

    if (!auth.currentUser) return;
    try {
      await updateDoc(doc(db, 'notifications', notificationId), { read: true });
    } catch (err) {
      console.warn("markNotificationAsRead note:", err);
    }
  },

  async markAllNotificationsAsRead(userId: string, unreadIds: string[]): Promise<void> {
    const localList = readLS<Notification[]>(LS_KEYS.NOTIFICATIONS, []);
    writeLS(
      LS_KEYS.NOTIFICATIONS,
      localList.map(n => (n.userId === userId ? { ...n, read: true } : n))
    );
    notifyLocalNotifs();

    if (!auth.currentUser || unreadIds.length === 0) return;
    await Promise.all(
      unreadIds.map(id =>
        updateDoc(doc(db, 'notifications', id), { read: true }).catch(() => {})
      )
    );
  },

  // --- ADMIN MANAGEMENT ---
  async getAllUsers(): Promise<UserProfile[]> {
    const localUsers = getLocalAccounts();
    if (!auth.currentUser) {
      return localUsers;
    }
    try {
      const snap = await getDocs(collection(db, 'users'));
      const remote = snap.docs.map(d => d.data() as UserProfile);
      const map = new Map<string, UserProfile>();
      for (const u of localUsers) map.set(u.uid, u);
      for (const u of remote) map.set(u.uid, u);
      return Array.from(map.values());
    } catch {
      return localUsers;
    }
  },

  async updateUserRole(userId: string, newRole: UserRole): Promise<void> {
    const CREATOR_EMAIL = 'anoraxonabdurasulovna21@gmail.com';
    const localUsers = getLocalAccounts();
    const targetLocal = localUsers.find(u => u.uid === userId);

    if (targetLocal && targetLocal.email.toLowerCase() === CREATOR_EMAIL) {
      throw new Error("Platforma yaratuvchisi rolini o'zgartirib bo'lmaydi.");
    }
    if (newRole === 'admin') {
      throw new Error("Admin roli faqat platforma yaratuvchisiga tegishli.");
    }

    const safeRole: UserRole = newRole === 'teacher' ? 'teacher' : 'student';
    const updatedLocal = localUsers.map(u => u.uid === userId ? { ...u, role: safeRole } : u);
    writeLS('nextgen_lms_accounts_v1', updatedLocal);

    if (!auth.currentUser) return;
    try {
      const userSnap = await getDoc(doc(db, 'users', userId));
      const userEmail = userSnap.exists() ? ((userSnap.data() as UserProfile).email || '').toLowerCase() : '';
      if (userEmail === CREATOR_EMAIL) {
        throw new Error("Platforma yaratuvchisi rolini o'zgartirib bo'lmaydi.");
      }
      await updateDoc(doc(db, 'users', userId), { role: safeRole });
      await deleteDoc(doc(db, 'admins', userId)).catch(() => {});
    } catch (err) {
      console.warn("updateUserRole note:", err);
      throw err;
    }
  },

  async toggleUserActive(userId: string, active: boolean): Promise<void> {
    const localUsers = getLocalAccounts();
    const updatedLocal = localUsers.map(u => u.uid === userId ? { ...u, active } : u);
    writeLS('nextgen_lms_accounts_v1', updatedLocal);

    if (!auth.currentUser) return;
    try {
      await updateDoc(doc(db, 'users', userId), { active });
    } catch (err) {
      console.warn("toggleUserActive note:", err);
    }
  }
};
