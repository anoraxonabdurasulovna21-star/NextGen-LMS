import React, { useState, useEffect } from 'react';
import {
  Key,
  Sparkles,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  SendHorizontal,
  ShieldCheck,
  GraduationCap,
  PlusCircle,
  RefreshCw,
  Edit3,
  Wand2,
  BookOpen,
  UserMinus,
  Search,
  Mail
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { lmsService } from '../../services/lmsService';
import { CourseRosterStudent, Invitation } from '../../types';

export interface ProvisionableCourse {
  id: string;
  title: string;
  badge?: string;
}

interface StudentCredentialProvisionerProps {
  courses: ProvisionableCourse[];
  lockedCourseId?: string;
  theme?: 'dark' | 'light';
  onCreateCourse?: () => void;
  onStudentCreated?: (invitation: Invitation) => void;
  onStudentRemoved?: (student: CourseRosterStudent) => void;
  emptyTitle?: string;
  emptyDescription?: string;
}

export const StudentCredentialProvisioner: React.FC<StudentCredentialProvisionerProps> = ({
  courses,
  lockedCourseId,
  theme = 'dark',
  onCreateCourse,
  onStudentCreated,
  onStudentRemoved,
  emptyTitle,
  emptyDescription
}) => {
  const { user, profile } = useAuth();
  const { t, lang } = useLanguage();
  const isLight = theme === 'light';

  const resolvedEmptyTitle =
    emptyTitle || t("Siz hali o'zingiz kurs yaratmagansiz", 'No Authored Courses Available Yet');
  const resolvedEmptyDescription =
    emptyDescription ||
    t(
      "O'quvchiga login va parol berish bo'limi faqat har bir o'qituvchi o'zi yaratgan kurslar uchun ishlaydi. Avval yangi kurs yarating.",
      'Student credential issuance applies strictly to courses authored or directed by you. Create a course first to enroll scholars.'
    );

  const [credentialMode, setCredentialMode] = useState<'manual' | 'auto'>('manual');
  const [selectedCourseId, setSelectedCourseId] = useState<string>(lockedCourseId || courses[0]?.id || '');
  const [studentFullName, setStudentFullName] = useState('');
  const [studentUsername, setStudentUsername] = useState('');
  const [studentPassword, setStudentPassword] = useState('');
  const [optionalEmail, setOptionalEmail] = useState('');
  const [showPassword, setShowPassword] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [roster, setRoster] = useState<CourseRosterStudent[]>([]);
  const [rosterLoading, setRosterLoading] = useState(false);
  const [rosterSearch, setRosterSearch] = useState('');
  const [rosterCourseFilter, setRosterCourseFilter] = useState<string>('all');
  const [confirmRemoveKey, setConfirmRemoveKey] = useState<string | null>(null);
  const [removingKey, setRemovingKey] = useState<string | null>(null);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);
  const [visiblePasswords, setVisiblePasswords] = useState<Record<string, boolean>>({});
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [successCard, setSuccessCard] = useState<{
    studentName: string;
    courseTitle: string;
    username: string;
    password: string;
    shareText: string;
  } | null>(null);

  useEffect(() => {
    if (lockedCourseId) {
      setSelectedCourseId(lockedCourseId);
    } else if (courses.length > 0 && !courses.some(c => c.id === selectedCourseId)) {
      setSelectedCourseId(courses[0].id);
    }
  }, [courses, lockedCourseId]);

  useEffect(() => {
    loadTeacherStudents();
  }, [user?.uid, lockedCourseId, courses.length]);

  const loadTeacherStudents = async () => {
    if (!user?.uid || courses.length === 0) {
      setRoster([]);
      return;
    }
    setRosterLoading(true);
    try {
      const targetCourses = lockedCourseId
        ? courses.filter(c => c.id === lockedCourseId)
        : courses;
      const list = await lmsService.getCourseRoster(targetCourses, user.uid);
      setRoster(list);
    } catch (e) {
      console.error(e);
    } finally {
      setRosterLoading(false);
    }
  };

  const handleSelectMode = (mode: 'manual' | 'auto') => {
    setCredentialMode(mode);
    setError(null);
    if (mode === 'auto') {
      const generated = lmsService.generateUniqueStudentCredentials(studentFullName);
      setStudentUsername(generated.username);
      setStudentPassword(generated.password);
    }
  };

  const handleRegenerateAuto = () => {
    const generated = lmsService.generateUniqueStudentCredentials(studentFullName);
    setStudentUsername(generated.username);
    setStudentPassword(generated.password);
    setError(null);
  };

  const handleNameChange = (val: string) => {
    setStudentFullName(val);
    if (credentialMode === 'auto') {
      const generated = lmsService.generateUniqueStudentCredentials(val);
      setStudentUsername(generated.username);
      setStudentPassword(prev => prev || generated.password);
    }
  };

  const cleanUsernamePreview = studentUsername.trim().toLowerCase().replace(/[^a-zA-Z0-9_]/g, '');
  const isLoginAvailable =
    cleanUsernamePreview.length >= 3 ? lmsService.isUsernameAvailable(cleanUsernamePreview) : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!user) {
      setError(t('Avval tizimga kiring.', 'Please sign in first.'));
      return;
    }

    const activeCourseId = lockedCourseId || selectedCourseId;
    const targetCourse = courses.find(c => c.id === activeCourseId);
    if (!targetCourse) {
      setError(t("Faqat o'zingiz yaratgan kursni tanlang.", 'Select one of your authored courses.'));
      return;
    }

    if (!studentFullName.trim()) {
      setError(t("Iltimos, o'quvchining ism-familiyasini kiriting.", "Please enter the scholar's full name."));
      return;
    }
    if (cleanUsernamePreview.length < 3) {
      setError(
        t(
          "Login kamida 3 ta lotin harfi yoki raqamdan iborat bo'lishi kerak.",
          'Login username must be at least 3 Latin letters or digits.'
        )
      );
      return;
    }
    if (!studentPassword.trim() || studentPassword.trim().length < 4) {
      setError(
        t(
          "Parol kamida 4 ta belgidan iborat bo'lishi kerak.",
          'Password must be at least 4 characters long.'
        )
      );
      return;
    }

    setCreating(true);
    try {
      const res = await lmsService.createStudentWithCredentials({
        courseId: targetCourse.id,
        courseTitle: targetCourse.title,
        teacherId: user.uid,
        teacherName: profile?.displayName || t("O'qituvchi", 'Instructor'),
        studentName: studentFullName.trim(),
        username: cleanUsernamePreview,
        password: studentPassword.trim(),
        email: optionalEmail.trim() || undefined
      });

      setSuccessCard({
        studentName: res.student.displayName,
        courseTitle: targetCourse.title,
        username: res.student.username,
        password: res.student.password || studentPassword.trim(),
        shareText: res.shareText
      });

      const newRosterRow: CourseRosterStudent = {
        key: `${targetCourse.id}::${res.student.uid}`,
        courseId: targetCourse.id,
        courseTitle: targetCourse.title,
        studentId: res.student.uid,
        studentName: res.student.displayName,
        email: res.student.email,
        username: res.student.username,
        password: res.student.password || studentPassword.trim(),
        hasIssuedCredentials: true,
        joinSource: 'credentials',
        joinedAt: res.invitation.createdAt,
        progress: 0,
        enrollmentId: `${res.student.uid}_${targetCourse.id}`,
        invitationId: res.invitation.id
      };

      setRoster(prev => [newRosterRow, ...prev.filter(r => r.key !== newRosterRow.key)]);
      onStudentCreated?.(res.invitation);

      setStudentFullName('');
      setOptionalEmail('');
      if (credentialMode === 'auto') {
        const nextAuto = lmsService.generateUniqueStudentCredentials('');
        setStudentUsername(nextAuto.username);
        setStudentPassword(nextAuto.password);
      } else {
        setStudentUsername('');
        setStudentPassword('');
      }
    } catch (err: any) {
      setError(err.message || t("O'quvchini qo'shishda xatolik yuz berdi.", 'Failed to issue student credentials.'));
    } finally {
      setCreating(false);
    }
  };

  const handleConfirmRemove = async (student: CourseRosterStudent) => {
    if (!user) return;
    setRemovingKey(student.key);
    setError(null);
    setActionFeedback(null);
    try {
      await lmsService.removeStudentFromCourse({
        courseId: student.courseId,
        teacherId: user.uid,
        studentId: student.studentId,
        invitationId: student.invitationId,
        enrollmentId: student.enrollmentId,
        joinRequestId: student.joinRequestId,
        username: student.username
      });
      setRoster(prev => prev.filter(r => r.key !== student.key));
      setConfirmRemoveKey(null);
      setActionFeedback(
        t(
          `${student.studentName} "${student.courseTitle}" guruhidan chiqarib tashlandi.`,
          `${student.studentName} was removed from "${student.courseTitle}".`
        )
      );
      onStudentRemoved?.(student);
    } catch (err: any) {
      setError(err.message || t("O'quvchini guruhdan chiqarishda xatolik yuz berdi.", 'Failed to remove student from course group.'));
    } finally {
      setRemovingKey(null);
    }
  };

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const q = rosterSearch.trim().toLowerCase();
  const filteredRoster = roster.filter(item => {
    if (!lockedCourseId && rosterCourseFilter !== 'all' && item.courseId !== rosterCourseFilter) {
      return false;
    }
    if (!q) return true;
    return (
      item.studentName.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      (item.username || '').toLowerCase().includes(q) ||
      item.courseTitle.toLowerCase().includes(q)
    );
  });

  const cardCls = isLight
    ? 'bg-white border border-slate-200/90 shadow-sm text-slate-900'
    : 'bg-[#0F172A] border border-slate-800 shadow-xl text-white';

  const inputCls = isLight
    ? 'bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-amber-500'
    : 'bg-slate-950 border border-slate-800 text-white placeholder:text-slate-500 focus:border-amber-500';

  const labelCls = isLight ? 'text-slate-700' : 'text-slate-300';
  const mutedCls = isLight ? 'text-slate-500' : 'text-slate-400';

  if (courses.length === 0) {
    return (
      <div className={`p-7 sm:p-9 rounded-2xl ${cardCls} text-center space-y-4`}>
        <div
          className={`w-14 h-14 mx-auto rounded-2xl flex items-center justify-center border ${
            isLight
              ? 'bg-amber-50 text-amber-600 border-amber-200'
              : 'bg-amber-500/15 text-amber-400 border-amber-500/30'
          }`}
        >
          <BookOpen className="w-7 h-7" />
        </div>
        <div className="max-w-md mx-auto space-y-1.5">
          <h3 className={`text-base sm:text-lg font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
            {resolvedEmptyTitle}
          </h3>
          <p className={`text-xs leading-relaxed ${mutedCls}`}>{resolvedEmptyDescription}</p>
        </div>
        {onCreateCourse && (
          <button
            type="button"
            onClick={onCreateCourse}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 transition shadow-md"
          >
            <PlusCircle className="w-4 h-4" />
            {t('Yangi Kurs Yaratish', 'Author New Course')}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Main Form Card */}
      <div className={`p-6 sm:p-8 rounded-2xl ${cardCls} space-y-6`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className={`font-editorial text-lg font-bold flex items-center gap-2 ${isLight ? 'text-slate-900' : 'text-white'}`}>
              <Key className={`w-5 h-5 ${isLight ? 'text-amber-600' : 'text-amber-400'}`} />
              {t("O'quvchiga Login va Parol Berish", 'Issue Scholar Login & Password')}
            </h2>
            <p className={`text-xs mt-1 ${mutedCls}`}>
              {t(
                "Faqat o'zingiz yaratgan kurslar uchun o'quvchiga o'zingiz istagan yoki avtomatik login va parol yarating.",
                'Set custom credentials manually or auto-generate secure access strictly for your authored courses.'
              )}
            </p>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold self-start sm:self-auto border tabular-nums ${
              isLight
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            {t('Faqat sizning kurslaringiz', 'Your Authored Courses')} ({courses.length})
          </span>
        </div>

        {/* MODE SELECTOR */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleSelectMode('manual')}
            className={`p-4 rounded-xl border text-left transition flex items-start gap-3 ${
              credentialMode === 'manual'
                ? isLight
                  ? 'bg-amber-50 border-amber-500 ring-2 ring-amber-500/20'
                  : 'bg-amber-500/15 border-amber-500 ring-2 ring-amber-500/20'
                : isLight
                ? 'bg-slate-50/70 border-slate-200 hover:border-slate-300'
                : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                credentialMode === 'manual'
                  ? 'bg-amber-400 text-slate-950'
                  : isLight
                  ? 'bg-white text-slate-500 border border-slate-200'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              <Edit3 className="w-4 h-4" />
            </div>
            <div>
              <div className={`text-xs font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                {t("1. O'zim istagan login va parol (Qo'lda)", '1. Custom Login & Password (Manual)')}
              </div>
              <p className={`text-[11px] mt-0.5 ${mutedCls}`}>
                {t(
                  "Istalgan maxsus login va parolni o'zingiz yozib belgilaysiz.",
                  'Specify your preferred login username and password directly.'
                )}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleSelectMode('auto')}
            className={`p-4 rounded-xl border text-left transition flex items-start gap-3 ${
              credentialMode === 'auto'
                ? isLight
                  ? 'bg-sky-50 border-sky-500 ring-2 ring-sky-500/20'
                  : 'bg-sky-500/15 border-sky-500 ring-2 ring-sky-500/20'
                : isLight
                ? 'bg-slate-50/70 border-slate-200 hover:border-slate-300'
                : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                credentialMode === 'auto'
                  ? 'bg-sky-500 text-white'
                  : isLight
                  ? 'bg-white text-slate-500 border border-slate-200'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              <Wand2 className="w-4 h-4" />
            </div>
            <div>
              <div className={`text-xs font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                {t('2. Avtomatik login va parol yaratish', '2. Auto-Generate Secure Credentials')}
              </div>
              <p className={`text-[11px] mt-0.5 ${mutedCls}`}>
                {t(
                  "Tizim o'quvchi ismidan noyob login va xavfsiz parol yaratadi.",
                  'Automatically derive a unique handle and random password from name.'
                )}
              </p>
            </div>
          </button>
        </div>

        {error && (
          <div
            className={`p-3.5 rounded-xl border text-xs flex items-center gap-2 ${
              isLight
                ? 'bg-rose-50 border-rose-200 text-rose-700'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
            }`}
          >
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Target Course */}
            <div>
              <label className={`block text-xs font-bold mb-1.5 ${labelCls}`}>
                {t('1. Siz yaratgan kurs *', '1. Authored Course *')}
              </label>
              {lockedCourseId ? (
                <div
                  className={`w-full px-3.5 py-2.5 text-xs font-bold rounded-xl border flex items-center justify-between ${
                    isLight
                      ? 'bg-amber-50/70 border-amber-200 text-amber-900'
                      : 'bg-slate-950 border-amber-500/40 text-amber-200'
                  }`}
                >
                  <span className="truncate">{courses.find(c => c.id === lockedCourseId)?.title}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold ml-2 flex-shrink-0">
                    {t('Sizning kursingiz', 'Your Course')}
                  </span>
                </div>
              ) : (
                <select
                  value={selectedCourseId}
                  onChange={(e) => setSelectedCourseId(e.target.value)}
                  className={`w-full px-3.5 py-2.5 text-xs rounded-xl focus:outline-none font-semibold ${inputCls}`}
                >
                  {courses.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.badge ? `[${c.badge}] ` : ''}
                      {c.title}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Student Full Name */}
            <div>
              <label className={`block text-xs font-bold mb-1.5 ${labelCls}`}>
                {t("2. O'quvchining To'liq Ismi *", "2. Scholar's Full Name *")}
              </label>
              <input
                type="text"
                required
                placeholder={t('masalan: Akbar Rahimov', 'e.g. Dilshod Karimov')}
                value={studentFullName}
                onChange={(e) => handleNameChange(e.target.value)}
                className={`w-full px-3.5 py-2.5 text-xs rounded-xl focus:outline-none ${inputCls}`}
              />
            </div>

            {/* Username */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className={`block text-xs font-bold ${labelCls}`}>
                  {t('3. Beriladigan Login *', '3. Assigned Login Handle *')}
                </label>
                {credentialMode === 'auto' && (
                  <button
                    type="button"
                    onClick={handleRegenerateAuto}
                    className={`text-[11px] font-bold flex items-center gap-1 ${
                      isLight ? 'text-sky-600 hover:text-sky-700' : 'text-sky-400 hover:text-sky-300'
                    }`}
                  >
                    <RefreshCw className="w-3 h-3" />
                    {t('Yangi generatsiya', 'Regenerate')}
                  </button>
                )}
              </div>
              <input
                type="text"
                required
                placeholder={credentialMode === 'auto' ? t('Avtomatik yaratiladi...', 'Auto-generating...') : 'akbar_01'}
                value={studentUsername}
                onChange={(e) => {
                  setStudentUsername(e.target.value.toLowerCase().replace(/[^a-zA-Z0-9_]/g, ''));
                  setError(null);
                }}
                className={`w-full px-3.5 py-2.5 text-xs font-mono font-bold rounded-xl focus:outline-none ${inputCls} ${
                  isLight ? 'text-sky-700' : 'text-sky-300'
                }`}
              />
              <div className="flex items-center justify-between mt-1">
                <span className={`text-[10px] ${mutedCls}`}>
                  {t('Kamida 3 ta lotin harfi, raqam yoki _', 'Minimum 3 Latin characters, digits or _')}
                </span>
                {isLoginAvailable !== null && (
                  <span
                    className={`text-[10px] font-bold ${
                      isLoginAvailable
                        ? isLight
                          ? 'text-emerald-600'
                          : 'text-emerald-400'
                        : isLight
                        ? 'text-rose-600'
                        : 'text-rose-400'
                    }`}
                  >
                    {isLoginAvailable ? t("✓ Login bo'sh", '✓ Available') : t('✕ Bu login band', '✕ Already taken')}
                  </span>
                )}
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className={`block text-xs font-bold ${labelCls}`}>
                  {t('4. Beriladigan Parol *', '4. Assigned Password *')}
                </label>
                {credentialMode === 'auto' && (
                  <span className={`text-[10px] font-semibold ${isLight ? 'text-emerald-600' : 'text-emerald-400'}`}>
                    {t('Avtomatik xavfsiz parol', 'Auto-generated password')}
                  </span>
                )}
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder={credentialMode === 'auto' ? 'Auto...' : t('Istalgan parol (min 4 belgi)', 'Min 4 characters')}
                  value={studentPassword}
                  onChange={(e) => {
                    setStudentPassword(e.target.value);
                    setError(null);
                  }}
                  className={`w-full px-3.5 pr-10 py-2.5 text-xs font-mono font-bold rounded-xl focus:outline-none ${inputCls} ${
                    isLight ? 'text-amber-700' : 'text-amber-300'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={`absolute right-3 top-1/2 -translate-y-1/2 ${
                    isLight ? 'text-slate-400 hover:text-slate-700' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <span className={`text-[10px] mt-1 block ${mutedCls}`}>
                {t("O'quvchi ushbu login va parol bilan platformaga kiradi.", 'Scholar uses this username & password to sign in.')}
              </span>
            </div>
          </div>

          {/* Optional Email */}
          <div>
            <label className={`block text-xs font-semibold mb-1 ${mutedCls}`}>
              {t("O'quvchining elektron pochtasi (ixtiyoriy):", "Scholar's Email Address (Optional):")}
            </label>
            <input
              type="email"
              placeholder="scholar@academy.edu"
              value={optionalEmail}
              onChange={(e) => setOptionalEmail(e.target.value)}
              className={`w-full max-w-md px-3.5 py-2 text-xs rounded-xl focus:outline-none ${inputCls}`}
            />
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={creating}
              className="py-3 px-6 text-xs sm:text-sm font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl shadow-lg transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {creating ? (
                <>
                  <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  {t('Yaratilmoqda...', 'Issuing...')}
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  {t("O'quvchini Kursga Qo'shish va Login-Parol Berish", 'Enroll Scholar & Issue Credentials')}
                </>
              )}
            </button>

            {credentialMode === 'auto' && (
              <button
                type="button"
                onClick={handleRegenerateAuto}
                className={`py-3 px-4 text-xs font-bold rounded-xl border transition flex items-center gap-1.5 ${
                  isLight
                    ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-900'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                {t('Boshqa Login/Parol Generatsiya', 'Generate New Pair')}
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Credential Success Card */}
      {successCard && (
        <div
          className={`p-6 rounded-2xl border shadow-xl animate-in zoom-in-95 space-y-4 ${
            isLight
              ? 'bg-emerald-50 border-emerald-200 text-slate-900'
              : 'bg-[#0F172A] border-emerald-500/40 text-white'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                  isLight
                    ? 'bg-emerald-100 text-emerald-700 border-emerald-200'
                    : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                }`}
              >
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold">
                  {t("O'quvchi Muvaffaqiyatli Qo'shildi!", 'Scholar Credentials Issued!')}
                </h3>
                <p className={`text-xs ${isLight ? 'text-emerald-700' : 'text-emerald-300'}`}>
                  {t("Ushbu login va parolni o'quvchiga yuboring:", 'Share these access credentials with your student:')}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSuccessCard(null)}
              className={`text-xs px-2.5 py-1 rounded-lg ${
                isLight ? 'bg-white text-slate-500 hover:text-slate-800 border border-slate-200' : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {t('Yopish', 'Dismiss')}
            </button>
          </div>

          <div
            className={`grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl border ${
              isLight ? 'bg-white border-emerald-200' : 'bg-slate-950/80 border-slate-800'
            }`}
          >
            <div>
              <span className={`text-[10px] uppercase font-bold ${mutedCls}`}>
                {t("O'quvchi va Kurs:", 'Scholar & Course:')}
              </span>
              <p className="text-xs font-bold mt-0.5">{successCard.studentName}</p>
              <p className={`text-[11px] mt-0.5 ${isLight ? 'text-sky-700' : 'text-sky-300'}`}>
                {successCard.courseTitle}
              </p>
            </div>
            <div>
              <span className={`text-[10px] uppercase font-bold ${mutedCls}`}>Login:</span>
              <div className="flex items-center gap-2 mt-0.5">
                <code
                  className={`text-xs font-mono font-bold px-2 py-0.5 rounded border ${
                    isLight
                      ? 'bg-sky-50 text-sky-800 border-sky-200'
                      : 'bg-sky-950/60 text-sky-300 border-sky-800/40'
                  }`}
                >
                  {successCard.username}
                </code>
                <button
                  type="button"
                  onClick={() => copyToClipboard(successCard.username, 'card_login')}
                  className={mutedCls}
                >
                  {copiedField === 'card_login' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
            <div>
              <span className={`text-[10px] uppercase font-bold ${mutedCls}`}>
                {t('Parol:', 'Password:')}
              </span>
              <div className="flex items-center gap-2 mt-0.5">
                <code
                  className={`text-xs font-mono font-bold px-2 py-0.5 rounded border ${
                    isLight
                      ? 'bg-amber-50 text-amber-800 border-amber-200'
                      : 'bg-amber-950/60 text-amber-300 border-amber-800/40'
                  }`}
                >
                  {successCard.password}
                </code>
                <button
                  type="button"
                  onClick={() => copyToClipboard(successCard.password, 'card_pass')}
                  className={mutedCls}
                >
                  {copiedField === 'card_pass' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className={`text-xs ${mutedCls}`}>
              {t('Telegram yoki SMS orqali yuborish uchun tayyor matn:', 'Ready-to-send invitation message for Telegram or SMS:')}
            </span>
            <button
              type="button"
              onClick={() => copyToClipboard(successCard.shareText, 'card_tg')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 shadow-md ${
                copiedField === 'card_tg'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-sky-600 hover:bg-sky-500 text-white'
              }`}
            >
              {copiedField === 'card_tg' ? (
                <>
                  <Check className="w-4 h-4" />
                  {t('Telegram uchun Nusxalandi!', 'Copied Share Message!')}
                </>
              ) : (
                <>
                  <SendHorizontal className="w-4 h-4" />
                  {t('Telegramga Nusxalash', 'Copy Invite Message')}
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Course Group Roster & Credentials Table */}
      <div className={`p-6 sm:p-8 rounded-2xl ${cardCls} space-y-4`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h3 className={`font-editorial text-base sm:text-lg font-bold flex items-center gap-2 ${isLight ? 'text-slate-900' : 'text-white'}`}>
              <GraduationCap className={`w-5 h-5 ${isLight ? 'text-amber-600' : 'text-amber-400'}`} />
              {lockedCourseId
                ? t(
                    `Ushbu kurs guruhidagi o'quvchilar (${roster.length} nafar)`,
                    `Course Group Roster & Credentials (${roster.length})`
                  )
                : t(
                    `Siz yaratgan kurslarga qo'shilgan o'quvchilar (${roster.length} nafar)`,
                    `All Scholars Enrolled in Your Courses (${roster.length})`
                  )}
            </h3>
            <p className={`text-xs mt-0.5 ${mutedCls}`}>
              {t(
                "Kursga qo'shilgan barcha o'quvchilar ro'yxati, elektron pochtasi, berilgan login-parollari va guruhdan chiqarish boshqaruvi.",
                'View every enrolled student in your course, inspect email addresses, issued logins and passwords, or remove students from the group.'
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!lockedCourseId && courses.length > 1 && (
              <select
                value={rosterCourseFilter}
                onChange={(e) => setRosterCourseFilter(e.target.value)}
                className={`px-3 py-2 text-xs rounded-xl focus:outline-none ${inputCls}`}
              >
                <option value="all">{t('Barcha kurslarim', 'All my courses')}</option>
                {courses.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            )}

            <div className="relative">
              <Search className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 ${mutedCls}`} />
              <input
                type="text"
                placeholder={t('Ism, email yoki login qidirish...', 'Search name, email, login...')}
                value={rosterSearch}
                onChange={(e) => setRosterSearch(e.target.value)}
                className={`pl-8 pr-3 py-2 text-xs rounded-xl focus:outline-none w-56 ${inputCls}`}
              />
            </div>

            <button
              type="button"
              onClick={loadTeacherStudents}
              disabled={rosterLoading}
              className={`px-3 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition ${
                isLight
                  ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-900'
              }`}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${rosterLoading ? 'animate-spin' : ''}`} />
              {t('Yangilash', 'Refresh')}
            </button>
          </div>
        </div>

        {actionFeedback && (
          <div
            className={`p-3 rounded-xl border text-xs flex items-center justify-between gap-2 ${
              isLight
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
            }`}
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              <span>{actionFeedback}</span>
            </div>
            <button
              type="button"
              onClick={() => setActionFeedback(null)}
              className="text-[11px] font-semibold hover:underline"
            >
              {t('Yopish', 'Dismiss')}
            </button>
          </div>
        )}

        {rosterLoading && roster.length === 0 ? (
          <div className={`py-8 text-center text-xs ${mutedCls}`}>
            {t("O'quvchilar ro'yxati yuklanmoqda...", 'Loading student roster...')}
          </div>
        ) : filteredRoster.length === 0 ? (
          <div className={`py-8 text-center text-xs ${mutedCls}`}>
            {roster.length === 0
              ? t("Ushbu kurs guruhida hozircha o'quvchilar yo'q.", 'No students are enrolled in this course group yet.')
              : t("Qidiruv bo'yicha o'quvchi topilmadi.", 'No matching students found.')}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className={`w-full text-left text-xs tabular-nums ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
              <thead
                className={`text-[11px] uppercase tracking-wider border-y ${
                  isLight ? 'text-slate-500 bg-slate-50 border-slate-200' : 'text-slate-400 bg-slate-950/60 border-slate-800'
                }`}
              >
                <tr>
                  <th className="py-3 px-4">{t("O'quvchi", 'Scholar')}</th>
                  {!lockedCourseId && <th className="py-3 px-4">{t('Kurs', 'Course')}</th>}
                  <th className="py-3 px-4">{t('Elektron pochta', 'Email')}</th>
                  <th className="py-3 px-4">Login</th>
                  <th className="py-3 px-4">{t('Parol', 'Password')}</th>
                  <th className="py-3 px-4">{t('Sana', 'Joined')}</th>
                  <th className="py-3 px-4 text-right">{t('Amallar', 'Actions')}</th>
                </tr>
              </thead>
              <tbody className={`divide-y ${isLight ? 'divide-slate-100' : 'divide-slate-800/60'}`}>
                {filteredRoster.map((student) => {
                  const isPassVisible = !!visiblePasswords[student.key];
                  const isConfirming = confirmRemoveKey === student.key;
                  const isRemoving = removingKey === student.key;
                  const sourceLabel =
                    student.joinSource === 'credentials'
                      ? t('Login-parol berilgan', 'Teacher credentials')
                      : student.joinSource === 'invite_code'
                      ? t('Taklif kodi bilan', 'Invite code')
                      : student.joinSource === 'join_request'
                      ? t('Tasdiqlangan a’zo', 'Approved request')
                      : t("Mustaqil qo'shilgan", 'Self-enrolled');

                  return (
                    <tr key={student.key} className={isLight ? 'hover:bg-slate-50' : 'hover:bg-slate-900/40'}>
                      <td className="py-3 px-4">
                        <span className={`font-bold block ${isLight ? 'text-slate-900' : 'text-white'}`}>
                          {student.studentName || t("O'quvchi", 'Scholar')}
                        </span>
                        <span className={`text-[10px] ${mutedCls}`}>
                          {sourceLabel} · {student.progress}% {t('o‘zlashtirish', 'progress')}
                        </span>
                      </td>

                      {!lockedCourseId && (
                        <td className={`py-3 px-4 font-semibold max-w-[180px] truncate ${isLight ? 'text-sky-700' : 'text-sky-300'}`}>
                          {student.courseTitle}
                        </td>
                      )}

                      <td className="py-3 px-4">
                        {student.email ? (
                          <div className="flex items-center gap-1.5">
                            <Mail className={`w-3.5 h-3.5 flex-shrink-0 ${mutedCls}`} />
                            <span className="truncate max-w-[180px]" title={student.email}>
                              {student.email}
                            </span>
                            <button
                              type="button"
                              onClick={() => copyToClipboard(student.email, `email_${student.key}`)}
                              className={mutedCls}
                              title={t('Emailni nusxalash', 'Copy email')}
                            >
                              {copiedField === `email_${student.key}` ? (
                                <Check className="w-3.5 h-3.5 text-emerald-500" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        ) : (
                          <span className={mutedCls}>—</span>
                        )}
                      </td>

                      <td className="py-3 px-4">
                        {student.username ? (
                          <div className={`flex items-center gap-1.5 font-mono font-bold ${isLight ? 'text-sky-700' : 'text-sky-300'}`}>
                            <span>{student.username}</span>
                            <button
                              type="button"
                              onClick={() => copyToClipboard(student.username || '', `login_${student.key}`)}
                              className={mutedCls}
                              title={t('Loginni nusxalash', 'Copy login')}
                            >
                              {copiedField === `login_${student.key}` ? (
                                <Check className="w-3.5 h-3.5 text-emerald-500" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        ) : (
                          <span className={mutedCls}>—</span>
                        )}
                      </td>

                      <td className="py-3 px-4">
                        {student.password ? (
                          <div className={`flex items-center gap-1.5 font-mono font-bold ${isLight ? 'text-amber-700' : 'text-amber-300'}`}>
                            <span>{isPassVisible ? student.password : '••••••••'}</span>
                            <button
                              type="button"
                              onClick={() => setVisiblePasswords(prev => ({ ...prev, [student.key]: !prev[student.key] }))}
                              className={mutedCls}
                              title={isPassVisible ? t('Yashirish', 'Hide') : t("Ko'rish", 'Reveal')}
                            >
                              {isPassVisible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                            </button>
                            <button
                              type="button"
                              onClick={() => copyToClipboard(student.password || '', `pass_${student.key}`)}
                              className={mutedCls}
                              title={t('Parolni nusxalash', 'Copy password')}
                            >
                              {copiedField === `pass_${student.key}` ? (
                                <Check className="w-3.5 h-3.5 text-emerald-500" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        ) : (
                          <span className={`text-[11px] ${mutedCls}`}>
                            {t('Shaxsiy hisob', 'Personal auth')}
                          </span>
                        )}
                      </td>

                      <td className={`py-3 px-4 whitespace-nowrap ${mutedCls}`}>
                        {new Date(student.joinedAt).toLocaleDateString(lang === 'en' ? 'en-GB' : 'uz-UZ')}
                      </td>

                      <td className="py-3 px-4 text-right">
                        <div className="inline-flex items-center justify-end gap-2">
                          {student.username && student.password && (
                            <button
                              type="button"
                              onClick={() => {
                                const text =
                                  `🎓 NEXTGEN LMS — KIRISH MA'LUMOTLARI\n\n` +
                                  `O'quvchi: ${student.studentName}\n` +
                                  `Kurs: "${student.courseTitle}"\n\n` +
                                  `🌐 Portal: ${window.location.origin}\n` +
                                  `📧 Email: ${student.email || '—'}\n` +
                                  `👤 Login: ${student.username}\n` +
                                  `🔒 Parol: ${student.password}`;
                                copyToClipboard(text, `full_${student.key}`);
                              }}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${
                                copiedField === `full_${student.key}`
                                  ? 'bg-emerald-600 text-white'
                                  : isLight
                                  ? 'bg-sky-50 text-sky-700 hover:bg-sky-600 hover:text-white border border-sky-200'
                                  : 'bg-sky-600/20 hover:bg-sky-600 text-sky-200 hover:text-white border border-sky-500/30'
                              }`}
                            >
                              {copiedField === `full_${student.key}`
                                ? t('Nusxalandi!', 'Copied!')
                                : t('Nusxalash', 'Copy')}
                            </button>
                          )}

                          {isConfirming ? (
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                disabled={isRemoving}
                                onClick={() => handleConfirmRemove(student)}
                                className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-rose-600 hover:bg-rose-500 text-white transition disabled:opacity-50"
                              >
                                {isRemoving ? '...' : t('Tasdiqlash', 'Confirm')}
                              </button>
                              <button
                                type="button"
                                disabled={isRemoving}
                                onClick={() => setConfirmRemoveKey(null)}
                                className={`px-2 py-1 rounded-lg text-[11px] font-semibold ${
                                  isLight ? 'bg-slate-100 text-slate-600' : 'bg-slate-800 text-slate-300'
                                }`}
                              >
                                {t('Bekor', 'Cancel')}
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmRemoveKey(student.key)}
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
                                isLight
                                  ? 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-600 hover:text-white'
                                  : 'bg-rose-500/10 text-rose-300 border-rose-500/30 hover:bg-rose-600 hover:text-white'
                              }`}
                              title={t("Guruhdan chiqarib tashlash", 'Remove from group')}
                            >
                              <UserMinus className="w-3.5 h-3.5" />
                              {t('Chiqarish', 'Remove')}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
