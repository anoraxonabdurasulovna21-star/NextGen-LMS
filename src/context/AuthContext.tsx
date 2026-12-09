import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { 
  User as FirebaseUser,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signInAnonymously,
  GoogleAuthProvider,
  signOut as fbSignOut,
  sendPasswordResetEmail,
  deleteUser,
  reauthenticateWithPopup,
  reauthenticateWithCredential,
  EmailAuthProvider
} from 'firebase/auth';
import { 
  doc, 
  getDoc, 
  setDoc, 
  deleteDoc,
  collection, 
  query, 
  where, 
  getDocs 
} from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { UserProfile, UserRole } from '../types';

interface AuthContextType {
  user: FirebaseUser | null;
  profile: UserProfile | null;
  role: UserRole;
  loading: boolean;
  isAdmin: boolean;
  isTeacher: boolean;
  isStudent: boolean;
  login: (loginOrEmail: string, pass: string) => Promise<void>;
  register: (name: string, username: string, email: string, pass: string, initialRole?: UserRole) => Promise<void>;
  loginWithGoogle: (preferredRole?: 'student' | 'teacher') => Promise<void>;
  loginAsDemo: (demoRole: UserRole, customName?: string, customEmail?: string) => Promise<void>;
  logout: () => Promise<void>;
  deleteAccount: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateProfileData: (data: Partial<UserProfile>) => Promise<void>;
  switchSimulatedRole: (newRole: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const SUPER_ADMIN_EMAIL = 'anoraxonabdurasulovna21@gmail.com';
export const MARJONA_KOREAN_EMAIL = 'abdurasulovamarjona822@gmail.com';
const STORAGE_KEY = 'nextgen_lms_active_user';
export const ACCOUNTS_STORAGE_KEY = 'nextgen_lms_accounts_v1';
const ENROLLMENTS_STORAGE_KEY = 'nextgen_lms_enrollments_v1';

export function isCreatorAdminEmail(email?: string | null): boolean {
  return (email || '').trim().toLowerCase() === SUPER_ADMIN_EMAIL.toLowerCase();
}

export function isKoreanTeacherEmail(email?: string | null): boolean {
  return (email || '').trim().toLowerCase() === MARJONA_KOREAN_EMAIL.toLowerCase();
}

function sanitizeRoleForEmail(email?: string | null, role?: UserRole): UserRole {
  if (isCreatorAdminEmail(email)) return 'admin';
  if (isKoreanTeacherEmail(email) && !role) return 'teacher';
  return role === 'teacher' ? 'teacher' : 'student';
}

// Helper to build a FirebaseUser-compatible session object from UserProfile
function createSessionUser(prof: UserProfile, fbUser?: FirebaseUser | null): FirebaseUser {
  if (fbUser && fbUser.uid === prof.uid) {
    return fbUser;
  }
  return {
    uid: prof.uid,
    email: prof.email,
    displayName: prof.displayName,
    photoURL: prof.avatarUrl || null,
    emailVerified: true,
    isAnonymous: false,
    providerData: []
  } as unknown as FirebaseUser;
}

// Local account registry helpers for reliable login/register across sessions
export function getLocalAccounts(): UserProfile[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLocalAccount(prof: UserProfile): void {
  try {
    const list = getLocalAccounts();
    const cleanEmail = prof.email.toLowerCase();
    const cleanUser = prof.username.toLowerCase();
    const filtered = list.filter(
      item =>
        item.uid !== prof.uid &&
        item.email.toLowerCase() !== cleanEmail &&
        item.username.toLowerCase() !== cleanUser
    );
    filtered.unshift(prof);
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(filtered));
  } catch (e) {
    console.warn("Could not save local account:", e);
  }
}

export function findLocalAccount(loginOrEmail: string): UserProfile | null {
  const clean = loginOrEmail.trim().toLowerCase();
  const list = getLocalAccounts();
  return (
    list.find(
      u => u.username.toLowerCase() === clean || u.email.toLowerCase() === clean
    ) || null
  );
}

export function removeLocalAccount(uid?: string, email?: string | null): void {
  try {
    const cleanEmail = (email || '').trim().toLowerCase();
    const list = getLocalAccounts();
    const filtered = list.filter(
      item =>
        (!uid || item.uid !== uid) &&
        (!cleanEmail || item.email.toLowerCase() !== cleanEmail)
    );
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(filtered));
  } catch (e) {
    console.warn("Could not remove local account:", e);
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const skipNextSyncRef = useRef(false);

  // Helper to sync or create user profile in Firestore
  const syncProfile = async (
    fbUser: FirebaseUser | { uid: string; email?: string | null; displayName?: string | null; photoURL?: string | null },
    explicitRole?: UserRole,
    explicitName?: string,
    explicitUsername?: string
  ): Promise<UserProfile> => {
    const userDocRef = doc(db, 'users', fbUser.uid);
    let existingProfile: UserProfile | null = null;

    try {
      const snap = await getDoc(userDocRef);
      if (snap.exists()) {
        existingProfile = snap.data() as UserProfile;
      }
    } catch (err) {
      console.warn("Could not fetch user doc from firestore:", err);
    }

    const email = fbUser.email || existingProfile?.email || `${explicitUsername || 'user'}_${fbUser.uid.slice(0, 5)}@nextgen.uz`;
    const isVerifiedCreator = isCreatorAdminEmail(fbUser.email || existingProfile?.email) && !(fbUser as FirebaseUser).isAnonymous;
    const isKoreanInstructor = isKoreanTeacherEmail(fbUser.email || existingProfile?.email) && !(fbUser as FirebaseUser).isAnonymous;

    const candidateRole: UserRole =
      explicitRole ||
      existingProfile?.role ||
      (isKoreanInstructor ? 'teacher' : 'student');
    const targetRole: UserRole = isVerifiedCreator
      ? 'admin'
      : candidateRole === 'teacher'
      ? 'teacher'
      : 'student';

    const finalProfile: UserProfile = {
      uid: fbUser.uid,
      email,
      username: explicitUsername || existingProfile?.username || email.split('@')[0].replace(/[^a-zA-Z0-9_]/g, '') || `user_${Date.now()}`,
      displayName:
        explicitName ||
        existingProfile?.displayName ||
        fbUser.displayName ||
        (isVerifiedCreator
          ? 'Anoraxon Abdurasulovna'
          : isKoreanInstructor
          ? 'Marjona Abdurasulova'
          : 'Foydalanuvchi'),
      role: targetRole,
      active: existingProfile?.active !== undefined ? existingProfile.active : true,
      createdAt: existingProfile?.createdAt || new Date().toISOString(),
      avatarUrl: fbUser.photoURL || existingProfile?.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(explicitName || fbUser.displayName || (isKoreanInstructor ? 'Marjona Abdurasulova' : 'U'))}`
    };

    try {
      await setDoc(userDocRef, finalProfile, { merge: true });
      if (isVerifiedCreator && targetRole === 'admin') {
        await setDoc(doc(db, 'admins', fbUser.uid), { uid: fbUser.uid, email, createdAt: new Date().toISOString() });
      }
    } catch (err) {
      console.warn("Could not persist user doc:", err);
    }

    saveLocalAccount(finalProfile);
    setProfile(finalProfile);
    setUser(createSessionUser(finalProfile, fbUser as FirebaseUser));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(finalProfile));
    return finalProfile;
  };

  // Sync auth state on boot
  useEffect(() => {
    // 1. Immediately hydrate cached session if present (sanitizing role)
    const cachedRaw = localStorage.getItem(STORAGE_KEY);
    if (cachedRaw) {
      try {
        const parsed = JSON.parse(cachedRaw) as UserProfile;
        if (parsed && parsed.uid) {
          const safeRole = sanitizeRoleForEmail(parsed.email, parsed.role);
          const sanitized: UserProfile = { ...parsed, role: safeRole };
          if (safeRole !== parsed.role) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitized));
          }
          setProfile(sanitized);
          setUser(createSessionUser(sanitized));
        }
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }

    // 2. Firebase onAuthStateChanged listener
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (skipNextSyncRef.current) {
        skipNextSyncRef.current = false;
        setLoading(false);
        return;
      }

      if (fbUser) {
        if (fbUser.isAnonymous) {
          // Anonymous users can NEVER hold admin role or impersonate the creator email
          const local = localStorage.getItem(STORAGE_KEY);
          if (local) {
            try {
              const parsed = JSON.parse(local) as UserProfile;
              if (parsed.role === 'admin' || isCreatorAdminEmail(parsed.email)) {
                localStorage.removeItem(STORAGE_KEY);
                setProfile(null);
                setUser(null);
                setLoading(false);
                return;
              }
              const sanitized: UserProfile = {
                ...parsed,
                role: parsed.role === 'teacher' ? 'teacher' : 'student'
              };
              setProfile(sanitized);
              setUser(createSessionUser(sanitized, fbUser));
              setLoading(false);
              return;
            } catch {
              // ignore and fall through to syncProfile
            }
          }
        }
        await syncProfile(fbUser);
      } else {
        // No Firebase Auth user; restore persisted local session if available (only logout clears STORAGE_KEY)
        const local = localStorage.getItem(STORAGE_KEY);
        if (local) {
          try {
            const parsed = JSON.parse(local) as UserProfile;
            if (parsed && parsed.uid) {
              const safeRole = sanitizeRoleForEmail(parsed.email, parsed.role);
              const sanitized: UserProfile = { ...parsed, role: safeRole };
              if (safeRole !== parsed.role) {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitized));
              }
              setProfile(sanitized);
              setUser(createSessionUser(sanitized));
            } else {
              localStorage.removeItem(STORAGE_KEY);
              setProfile(null);
              setUser(null);
            }
          } catch {
            localStorage.removeItem(STORAGE_KEY);
            setProfile(null);
            setUser(null);
          }
        } else {
          setProfile(null);
          setUser(null);
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Standard Login (by Email or Username)
  const login = async (loginOrEmail: string, pass: string) => {
    const rawInput = loginOrEmail.trim();
    const cleanInput = rawInput.toLowerCase();
    const enteredPass = pass.trim();

    if (!cleanInput || !enteredPass) {
      throw new Error("Iltimos, login (yoki elektron pochta) va parolni kiriting.");
    }

    // 1. Check local accounts registry (covers locally registered users & teacher-created students)
    let matchedProfile: UserProfile | null = findLocalAccount(cleanInput);

    // 2. Check Firestore `users` if signed in (or allowed)
    if (!matchedProfile && auth.currentUser) {
      try {
        const uq = query(collection(db, 'users'), where('username', '==', cleanInput));
        const uSnap = await getDocs(uq);
        if (!uSnap.empty) {
          matchedProfile = uSnap.docs[0].data() as UserProfile;
        } else {
          const eq = query(collection(db, 'users'), where('email', '==', cleanInput));
          const eSnap = await getDocs(eq);
          if (!eSnap.empty) {
            matchedProfile = eSnap.docs[0].data() as UserProfile;
          }
        }
      } catch (e) {
        console.warn("User lookup check note:", e);
      }
    }

    // 3. Check Firestore `invitations` collection (publicly readable for teacher-provisioned student credentials)
    if (!matchedProfile) {
      try {
        const invQ = query(collection(db, 'invitations'), where('studentUsername', '==', cleanInput));
        const invSnap = await getDocs(invQ);
        if (!invSnap.empty) {
          const activeDoc = invSnap.docs.find(d => {
            const data = d.data();
            return data.studentPassword && data.status !== 'cancelled' && data.status !== 'declined' && data.status !== 'expired';
          });
          const invData = activeDoc?.data();
          if (invData && invData.studentPassword) {
            matchedProfile = {
              uid: invData.studentUid || `usr_${invData.studentUsername}`,
              email: invData.recipientEmail || `${invData.studentUsername}@nextgen.uz`,
              username: invData.studentUsername,
              displayName: invData.studentName || invData.studentUsername,
              role: 'student',
              active: true,
              password: invData.studentPassword,
              invitedByTeacherId: invData.teacherId,
              invitedByTeacherName: invData.teacherName,
              assignedCourseId: invData.courseId,
              assignedCourseTitle: invData.courseTitle,
              createdAt: invData.createdAt || new Date().toISOString(),
              avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(invData.studentName || invData.studentUsername)}`
            };
          }
        }
      } catch (e) {
        console.warn("Invitation lookup check note:", e);
      }
    }

    // 4. Verify password directly for accounts with stored password (registered or teacher-provisioned)
    if (matchedProfile && matchedProfile.password) {
      if (matchedProfile.password !== enteredPass) {
        throw new Error("Kiritilgan parol noto'g'ri! Iltimos, parolni tekshirib qayta kiriting.");
      }

      if (matchedProfile.active === false) {
        throw new Error("Hisobingiz administrator tomonidan vaqtincha faolsizlantirilgan.");
      }

      const safeRole = sanitizeRoleForEmail(matchedProfile.email, matchedProfile.role);
      matchedProfile = { ...matchedProfile, role: safeRole };

      // Ensure student has enrollment in their assigned course (local + Firestore if signed in)
      if (matchedProfile.assignedCourseId) {
        const enrollmentId = `${matchedProfile.uid}_${matchedProfile.assignedCourseId}`;
        const enrollmentObj = {
          id: enrollmentId,
          studentId: matchedProfile.uid,
          studentName: matchedProfile.displayName,
          courseId: matchedProfile.assignedCourseId,
          courseTitle: matchedProfile.assignedCourseTitle || 'Kurs',
          progress: 0,
          completedLessons: [],
          enrolledAt: new Date().toISOString(),
          lastAccessedAt: new Date().toISOString()
        };

        try {
          const rawEnr = localStorage.getItem(ENROLLMENTS_STORAGE_KEY);
          const list = rawEnr ? JSON.parse(rawEnr) : [];
          if (!list.some((e: any) => e.id === enrollmentId)) {
            list.unshift(enrollmentObj);
            localStorage.setItem(ENROLLMENTS_STORAGE_KEY, JSON.stringify(list));
          }
        } catch {
          // ignore
        }

        if (auth.currentUser) {
          try {
            await setDoc(doc(db, 'enrollments', enrollmentId), enrollmentObj, { merge: true });
          } catch (e) {
            console.warn("Course auto-enrollment note:", e);
          }
        }
      }

      saveLocalAccount(matchedProfile);
      setProfile(matchedProfile);
      setUser(createSessionUser(matchedProfile));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(matchedProfile));
      return;
    }

    // 5. Try Firebase Email/Password Auth (when enabled in Firebase Console)
    const emailToUse = matchedProfile
      ? matchedProfile.email
      : rawInput.includes('@')
      ? cleanInput
      : `${cleanInput}@nextgen.uz`;

    try {
      skipNextSyncRef.current = true;
      const cred = await signInWithEmailAndPassword(auth, emailToUse, enteredPass);
      const userProf = await syncProfile(cred.user);

      if (userProf.active === false) {
        await fbSignOut(auth);
        localStorage.removeItem(STORAGE_KEY);
        setProfile(null);
        setUser(null);
        throw new Error("Hisobingiz administrator tomonidan vaqtincha faolsizlantirilgan.");
      }
      return;
    } catch (fbErr: any) {
      skipNextSyncRef.current = false;
      console.warn("Firebase Auth login error:", fbErr.code, fbErr.message);

      if (
        fbErr.code === 'auth/wrong-password' ||
        fbErr.code === 'auth/invalid-credential'
      ) {
        throw new Error("Login (elektron pochta) yoki parol noto'g'ri. Qayta tekshirib kiriting.");
      }
      if (fbErr.code === 'auth/user-not-found') {
        throw new Error("Bunday foydalanuvchi topilmadi. Agar yangi bo'lsangiz, avval 'Ro'yxatdan o'tish' bo'limidan profil yarating.");
      }
      if (fbErr.code === 'auth/too-many-requests') {
        throw new Error("Juda ko'p muvaffaqiyatsiz urinishlar. Birozdan so'ng qayta urinib ko'ring.");
      }
      if (
        fbErr.code === 'auth/operation-not-allowed' ||
        fbErr.code === 'auth/configuration-not-found' ||
        fbErr.code === 'auth/admin-restricted-operation'
      ) {
        throw new Error(
          "Bunday login yoki parol topilmadi. Agar hali ro'yxatdan o'tmagan bo'lsangiz, 'Ro'yxatdan O'tish' bo'limidan yangi profil yarating yoki Google orqali kiring."
        );
      }

      throw new Error(fbErr.message || "Tizimga kirishda xatolik yuz berdi.");
    }
  };

  // Standard Register
  const register = async (
    name: string,
    username: string,
    email: string,
    pass: string,
    requestedRole: UserRole = 'student'
  ) => {
    const cleanName = name.trim();
    const cleanUsername = username.trim().toLowerCase().replace(/[^a-z0-9_]/g, '');
    const cleanEmail = email.trim().toLowerCase();
    const cleanPass = pass.trim();

    if (!cleanName) {
      throw new Error("Iltimos, ism va familiyangizni kiriting.");
    }
    if (cleanUsername.length < 3) {
      throw new Error("Foydalanuvchi nomi (Username) lotin harflari va raqamlardan iborat kamida 3 ta belgidan tashkil topishi kerak.");
    }
    if (!cleanEmail.includes('@')) {
      throw new Error("To'g'ri elektron pochta manzilini kiriting.");
    }
    if (cleanPass.length < 6) {
      throw new Error("Parol kamida 6 ta belgidan iborat bo'lishi kerak.");
    }

    // Check duplicates in local account registry
    const existingByUser = findLocalAccount(cleanUsername);
    const existingByEmail = findLocalAccount(cleanEmail);
    if (existingByUser || existingByEmail) {
      throw new Error("Bu elektron pochta yoki foydalanuvchi nomi allaqachon ro'yxatdan o'tgan. 'Tizimga Kirish' bo'limidan kiring.");
    }

    const isSuperAdmin = cleanEmail === SUPER_ADMIN_EMAIL.toLowerCase();
    const assignedRole: UserRole = isSuperAdmin
      ? 'admin'
      : requestedRole === 'teacher'
      ? 'teacher'
      : 'student';

    try {
      // 1. Attempt Firebase Email/Password Auth registration
      skipNextSyncRef.current = true;
      const cred = await createUserWithEmailAndPassword(auth, cleanEmail, cleanPass);
      const synced = await syncProfile(cred.user, assignedRole, cleanName, cleanUsername);
      saveLocalAccount({ ...synced, password: cleanPass });
      return;
    } catch (fbErr: any) {
      skipNextSyncRef.current = false;
      console.warn("Register Firebase Auth note:", fbErr.code, fbErr.message);

      if (fbErr.code === 'auth/email-already-in-use') {
        throw new Error("Bu elektron pochta allaqachon ro'yxatdan o'tgan. Iltimos, 'Tizimga Kirish' bo'limidan kiring.");
      }
      if (fbErr.code === 'auth/weak-password') {
        throw new Error("Parol juda oddiy. Kamida 6 ta belgi kiriting.");
      }
      if (fbErr.code === 'auth/invalid-email') {
        throw new Error("Elektron pochta manzili noto'g'ri formatda.");
      }

      // 2. Provider disabled (`auth/operation-not-allowed`, etc.)
      // Strictly prevent unverified fallback registration from claiming the Super Admin creator email
      if (isSuperAdmin) {
        throw new Error(
          "Bosh Admin (yaratuvchi) hisobiga xavfsiz kirish uchun 'Google orqali kirish' tugmasidan foydalaning."
        );
      }

      let anonUser: FirebaseUser | null = null;
      try {
        skipNextSyncRef.current = true;
        const anonCred = await signInAnonymously(auth);
        anonUser = anonCred.user;
      } catch {
        skipNextSyncRef.current = false;
      }

      const uid = anonUser?.uid || `usr_${cleanUsername}_${Date.now().toString(36)}`;
      const newProfile: UserProfile = {
        uid,
        email: cleanEmail,
        username: cleanUsername,
        displayName: cleanName,
        role: assignedRole,
        active: true,
        password: cleanPass,
        createdAt: new Date().toISOString(),
        avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(cleanName)}`
      };

      // Save locally so user can log out & log back in reliably with username/email + password
      saveLocalAccount(newProfile);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newProfile));

      // Also persist to Firestore if Firebase auth succeeded
      if (auth.currentUser) {
        try {
          const { password: _omit, ...firestoreSafeProfile } = newProfile;
          await setDoc(doc(db, 'users', uid), firestoreSafeProfile, { merge: true });
          if (assignedRole === 'admin') {
            await setDoc(doc(db, 'admins', uid), { uid, email: cleanEmail, createdAt: new Date().toISOString() });
          }
        } catch (e) {
          console.warn("Firestore register note:", e);
        }
      }

      setProfile(newProfile);
      setUser(createSessionUser(newProfile, anonUser));
    }
  };

  // 1-Click Instant Demo Login (ONLY Teacher and Student — Admin demo is strictly forbidden)
  const loginAsDemo = async (demoRole: UserRole, customName?: string, customEmail?: string) => {
    if (demoRole === 'admin' || isCreatorAdminEmail(customEmail)) {
      throw new Error("Admin roliga sinov (demo) rejimida kirish taqiqlangan. Faqat tizim yaratuvchisi o'z hisobi bilan kira oladi.");
    }

    const safeDemoRole: 'teacher' | 'student' = demoRole === 'teacher' ? 'teacher' : 'student';
    let email = customEmail;
    let name = customName;
    let uid = `demo_${safeDemoRole}_default`;

    if (safeDemoRole === 'teacher') {
      email = email || 'ustoz_akmal@nextgen.uz';
      name = name || 'Ustoz Akmal';
      uid = 'demo_teacher_akmal';
    } else {
      email = email || 'talaba_malika@nextgen.uz';
      name = name || 'Malika Karimova';
      uid = 'demo_student_malika';
    }

    // Try anonymous auth silently if enabled, otherwise proceed cleanly with deterministic demo user
    let anonUser: FirebaseUser | null = null;
    try {
      skipNextSyncRef.current = true;
      const cred = await signInAnonymously(auth);
      anonUser = cred.user;
      uid = anonUser.uid;
    } catch {
      skipNextSyncRef.current = false;
    }

    const cleanUsername = (email?.split('@')[0] || safeDemoRole).replace(/[^a-zA-Z0-9_]/g, '');

    const demoProfile: UserProfile = {
      uid,
      email: email || `${safeDemoRole}@nextgen.uz`,
      username: cleanUsername,
      displayName: name || 'Demo Foydalanuvchi',
      role: safeDemoRole,
      active: true,
      createdAt: new Date().toISOString(),
      avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name || safeDemoRole)}`
    };

    if (auth.currentUser) {
      try {
        await setDoc(doc(db, 'users', uid), demoProfile, { merge: true });
      } catch (e) {
        console.warn("Could not save demo profile to firestore:", e);
      }
    }

    saveLocalAccount(demoProfile);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(demoProfile));
    setProfile(demoProfile);
    setUser(createSessionUser(demoProfile, anonUser));
  };

  const loginWithGoogle = async (preferredRole?: 'student' | 'teacher') => {
    const provider = new GoogleAuthProvider();
    try {
      skipNextSyncRef.current = true;
      const cred = await signInWithPopup(auth, provider);
      await syncProfile(cred.user, preferredRole);
    } catch (err: any) {
      skipNextSyncRef.current = false;
      console.warn("Google Sign-In error:", err.code, err.message);

      if (err.code === 'auth/popup-closed-by-user' || err.code === 'auth/cancelled-popup-request') {
        throw new Error("Google orqali kirish oynasi yopildi. Qayta urinib ko'ring.");
      }
      if (err.code === 'auth/popup-blocked') {
        throw new Error("Brauzer qalqib chiquvchi oynani (popup) blokladi. Ruxsat bering yoki Login/Parol orqali kiring.");
      }
      if (err.code === 'auth/unauthorized-domain') {
        throw new Error("Ushbu havola Google kirish uchun ruxsat etilmagan. Login/Ro'yxatdan o'tish formasidan foydalaning.");
      }
      if (err.code === 'auth/operation-not-allowed') {
        throw new Error("Google orqali kirish sozlanmagan. Login/Ro'yxatdan o'tish formasidan foydalaning.");
      }
      throw new Error(err.message || "Google orqali kirishda xatolik yuz berdi.");
    }
  };

  const logout = async () => {
    skipNextSyncRef.current = true;
    try {
      await fbSignOut(auth);
    } catch (e) {
      console.warn(e);
    } finally {
      skipNextSyncRef.current = false;
    }
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
    setProfile(null);
  };

  const deleteAccount = async () => {
    const targetUid = user?.uid || profile?.uid;
    const targetEmail = (profile?.email || user?.email || '').trim().toLowerCase();
    const targetUsername = (profile?.username || '').trim().toLowerCase();

    skipNextSyncRef.current = true;

    try {
      // 1. Delete Firestore profile & related cleanup while still authenticated
      if (auth.currentUser && targetUid) {
        try {
          await deleteDoc(doc(db, 'users', targetUid));
        } catch (err) {
          console.warn("Could not delete user doc in Firestore:", err);
        }

        if (isCreatorAdminEmail(targetEmail)) {
          await deleteDoc(doc(db, 'admins', targetUid)).catch(() => {});
        }

        // Delete Firebase Auth user so the same email starts 100% fresh next time
        try {
          await deleteUser(auth.currentUser);
        } catch (delErr: any) {
          if (delErr?.code === 'auth/requires-recent-login') {
            if (auth.currentUser.providerData.some(p => p.providerId === 'google.com')) {
              try {
                await reauthenticateWithPopup(auth.currentUser, new GoogleAuthProvider());
                await deleteUser(auth.currentUser);
              } catch (reauthErr) {
                console.warn("Reauth before delete skipped:", reauthErr);
              }
            } else if (
              auth.currentUser.providerData.some(p => p.providerId === 'password') &&
              targetEmail &&
              profile?.password
            ) {
              try {
                const credential = EmailAuthProvider.credential(targetEmail, profile.password);
                await reauthenticateWithCredential(auth.currentUser, credential);
                await deleteUser(auth.currentUser);
              } catch (reauthErr) {
                console.warn("Password reauth before delete skipped:", reauthErr);
              }
            }
          } else {
            console.warn("Firebase Auth deleteUser note:", delErr?.code || delErr?.message);
          }
        }
      }

      // 2. Wipe local account registry, active session, enrollments & matching invitations
      removeLocalAccount(targetUid, targetEmail);
      localStorage.removeItem(STORAGE_KEY);

      try {
        const rawEnr = localStorage.getItem(ENROLLMENTS_STORAGE_KEY);
        if (rawEnr && targetUid) {
          const parsedEnr = JSON.parse(rawEnr);
          if (Array.isArray(parsedEnr)) {
            localStorage.setItem(
              ENROLLMENTS_STORAGE_KEY,
              JSON.stringify(parsedEnr.filter((e: any) => e.studentId !== targetUid))
            );
          }
        }
      } catch {
        // ignore
      }

      try {
        const rawInv = localStorage.getItem('nextgen_lms_invitations_v1');
        if (rawInv) {
          const parsedInv = JSON.parse(rawInv);
          if (Array.isArray(parsedInv)) {
            localStorage.setItem(
              'nextgen_lms_invitations_v1',
              JSON.stringify(
                parsedInv.filter(
                  (inv: any) =>
                    (!targetUid || inv.studentUid !== targetUid) &&
                    (!targetUsername || inv.studentUsername?.toLowerCase() !== targetUsername) &&
                    (!targetEmail || inv.recipientEmail?.toLowerCase() !== targetEmail)
                )
              )
            );
          }
        }
      } catch {
        // ignore
      }

      await fbSignOut(auth).catch(() => {});
      setUser(null);
      setProfile(null);
    } finally {
      skipNextSyncRef.current = false;
    }
  };

  const resetPassword = async (email: string) => {
    const cleanEmail = email.trim().toLowerCase();
    try {
      await sendPasswordResetEmail(auth, cleanEmail);
    } catch (err: any) {
      const localAcc = findLocalAccount(cleanEmail);
      if (localAcc) {
        throw new Error("Lokal hisob parolini yangilash uchun administratorga yoki o'qituvchingizga murojaat qiling.");
      }
      if (err.code === 'auth/user-not-found') {
        throw new Error("Ushbu elektron pochta bo'yicha foydalanuvchi topilmadi.");
      }
      if (err.code === 'auth/operation-not-allowed') {
        throw new Error("Email orqali tiklash xizmati vaqtincha faol emas.");
      }
      throw new Error(err.message || "Parolni tiklashda xatolik yuz berdi.");
    }
  };

  const updateProfileData = async (data: Partial<UserProfile>) => {
    if (!profile) return;
    const uid = user?.uid || profile.uid;
    // Prevent privilege escalation via profile settings update
    const { role: _ignoreRole, email: _ignoreEmail, ...safeData } = data;
    const updated: UserProfile = {
      ...profile,
      ...safeData,
      role: sanitizeRoleForEmail(profile.email, profile.role)
    };
    if (auth.currentUser) {
      try {
        await setDoc(doc(db, 'users', uid), updated, { merge: true });
      } catch (e) {
        console.warn(e);
      }
    }
    saveLocalAccount(updated);
    setProfile(updated);
    setUser(createSessionUser(updated, auth.currentUser));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const switchSimulatedRole = (newRole: UserRole) => {
    // Strictly restricted to the verified platform creator ONLY
    if (!profile || !isCreatorAdminEmail(profile.email) || user?.isAnonymous) {
      return;
    }
    const updated: UserProfile = { ...profile, role: newRole };
    setProfile(updated);
    setUser(createSessionUser(updated, auth.currentUser));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const isVerifiedCreator = isCreatorAdminEmail(profile?.email) && !(user?.isAnonymous);
  const rawRole = profile?.role || 'student';
  const currentRole: UserRole = rawRole === 'admin' && !isVerifiedCreator ? 'student' : rawRole;

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        role: currentRole,
        loading,
        isAdmin: currentRole === 'admin' && isVerifiedCreator,
        isTeacher: currentRole === 'teacher' || (currentRole === 'admin' && isVerifiedCreator),
        isStudent: currentRole === 'student',
        login,
        register,
        loginWithGoogle,
        loginAsDemo,
        logout,
        deleteAccount,
        resetPassword,
        updateProfileData,
        switchSimulatedRole
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
