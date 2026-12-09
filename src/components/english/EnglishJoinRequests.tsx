import React, { useState, useEffect } from 'react';
import {
  UserPlus,
  Link as LinkIcon,
  Key,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  Compass,
  AlertCircle,
  PlusCircle
} from 'lucide-react';
import { CourseJoinRequest, EnglishCourse } from '../../types';
import {
  englishService,
  isEnglishCenterManagedCourse,
  isMarjonaProfile
} from '../../services/englishService';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { StudentCredentialProvisioner } from '../invitations/StudentCredentialProvisioner';

export const EnglishJoinRequests: React.FC<{
  onBack?: () => void;
  onCreateCourse?: () => void;
}> = ({ onBack, onCreateCourse }) => {
  const { user, profile, isTeacher, isAdmin } = useAuth();
  const { t } = useLanguage();
  const [requests, setRequests] = useState<CourseJoinRequest[]>([]);
  const [courses, setCourses] = useState<EnglishCourse[]>([]);
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [copiedLinkCourseId, setCopiedLinkCourseId] = useState<string | null>(null);

  const [enterCode, setEnterCode] = useState('');
  const [codeSuccessMsg, setCodeSuccessMsg] = useState('');
  const [codeErrorMsg, setCodeErrorMsg] = useState('');
  const [showCredForm, setShowCredForm] = useState(true);

  useEffect(() => {
    loadData();
  }, [user?.uid]);

  const loadData = async () => {
    const [reqs, crs] = await Promise.all([
      englishService.getJoinRequests(),
      englishService.getCourses()
    ]);
    setRequests(reqs);
    setCourses(crs);
  };

  const handleReview = async (requestId: string, status: 'approved' | 'rejected') => {
    await englishService.reviewJoinRequest(requestId, status);
    await loadData();
  };

  const handleCopyInvitationLink = (course: EnglishCourse) => {
    const inviteLink = `${window.location.origin}/?joinCode=${course.courseCode}`;
    navigator.clipboard.writeText(inviteLink);
    setCopiedLinkCourseId(course.id);
    setTimeout(() => setCopiedLinkCourseId(null), 2500);
  };

  const handleStudentSubmitCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setCodeSuccessMsg('');
    setCodeErrorMsg('');

    if (!enterCode.trim()) return;
    const target = await englishService.getCourseByCode(enterCode.trim());
    if (!target) {
      setCodeErrorMsg(
        t(
          `"${enterCode}" kodi bo'yicha ingliz tili kursi topilmadi. Kodni qayta tekshiring.`,
          `No English Center course found for code "${enterCode}".`
        )
      );
      return;
    }

    await englishService.submitJoinRequest({
      courseId: target.id,
      courseTitle: target.title,
      courseCode: target.courseCode,
      teacherId: target.teacherId,
      studentId: user?.uid || 'student-current',
      studentName: profile?.displayName || 'Scholar',
      studentEmail: user?.email || 'scholar@academy.edu',
      status: 'pending',
      method: 'code'
    });

    setCodeSuccessMsg(
      t(
        `"${target.title}" kursiga qo'shilish so'rovi yuborildi! O'qituvchi tasdiqlaganidan so'ng faollashadi.`,
        `Join request submitted for "${target.title}". Your instructor will approve access shortly.`
      )
    );
    setEnterCode('');
    await loadData();
  };

  const isMarjona = isMarjonaProfile({
    displayName: profile?.displayName,
    username: profile?.username,
    email: user?.email
  });

  // Strictly scope teacher tools to courses created by THIS teacher (or English Center A1-C1 for Marjona Abdurasulova)
  const myCourses = courses.filter(
    c => user?.uid && (c.teacherId === user.uid || (isMarjona && isEnglishCenterManagedCourse(c)))
  );
  const myCourseIds = new Set(myCourses.map(c => c.id));

  const visibleRequests =
    isTeacher || isAdmin
      ? requests.filter(r => r.teacherId === user?.uid || myCourseIds.has(r.courseId))
      : requests.filter(r => r.studentId === user?.uid);

  const filteredRequests = visibleRequests.filter(r => {
    if (statusFilter !== 'all') return r.status === statusFilter;
    return true;
  });

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0F172A] border border-slate-800 p-6 rounded-3xl">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-sky-500/15 border border-sky-500/30 text-sky-400 flex items-center justify-center">
            <UserPlus className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-mono text-amber-300">
              {t('Qabul & Takliflar Bo‘limi', 'English Center Admissions & Roster')}
            </p>
            <h1 className="font-editorial text-xl sm:text-2xl font-bold text-white">
              {t("Takliflar va Qo'shilish So'rovlari", 'Invitations & Enrollment Requests')}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              {t(
                "O'zingiz yaratgan ingliz tili kurslariga qo'lda yoki avtomatik login/parol yarating hamda so'rovlarni boshqaring.",
                'Issue personal credentials, distribute track invite links, and approve enrollment requests.'
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {(isTeacher || isAdmin) && (
            <button
              onClick={() => setShowCredForm(!showCredForm)}
              className="px-4 py-2 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-colors flex items-center gap-1.5"
            >
              <Key className="w-3.5 h-3.5" />
              {showCredForm
                ? t("Login-Parol Bo'limini Yopish", 'Hide Credential Desk')
                : t("+ O'quvchiga Login & Parol Berish", '+ Issue Student Login')}
            </button>
          )}

          {onBack && (
            <button
              onClick={onBack}
              className="px-4 py-2 text-xs font-bold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-xl transition-colors"
            >
              ← {t('Orqaga', 'Back')}
            </button>
          )}
        </div>
      </div>

      {/* TEACHER CREDENTIAL PROVISIONER */}
      {(isTeacher || isAdmin) && showCredForm && (
        <div className="animate-in fade-in">
          <StudentCredentialProvisioner
            courses={myCourses.map(c => ({ id: c.id, title: c.title, badge: c.level }))}
            theme="dark"
            onCreateCourse={onCreateCourse}
            onStudentCreated={() => loadData()}
            emptyTitle={t(
              "Siz hali o'zingiz ingliz tili kursi yaratmagansiz",
              'You do not have authored English Center tracks yet'
            )}
            emptyDescription={t(
              "Har bir o'qituvchi faqat o'zi yaratgan kurslari uchun o'quvchiga login va parol belgilashi mumkin.",
              'Each instructor can issue student login credentials strictly for courses they authored.'
            )}
          />
        </div>
      )}

      {/* 3 WAYS EXPLANATION */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-[#0F172A] border border-slate-800 space-y-2.5">
          <div className="w-9 h-9 rounded-xl bg-sky-500/15 text-sky-400 border border-sky-500/30 flex items-center justify-center">
            <LinkIcon className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-white">
            {t('A. Maxsus Taklif Havolasi', 'A. Direct Invite Link')}
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            {t(
              "O'qituvchi o'zi yaratgan kursi uchun havolani nusxalaydi va o'quvchilarga yuboradi.",
              'Copy a course-specific onboarding link and share it with prospective students.'
            )}
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-[#0F172A] border border-slate-800 space-y-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center justify-center">
            <Key className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-white">
            {t('B. Login & Parol yoki Kurs Kodi', 'B. Issued Login or Course Code')}
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            {t(
              "O'qituvchi o'quvchiga qo'lda yoki avtomatik login/parol yaratadi yoki kurs kodini beradi.",
              'Generate instant student login credentials or let students request access with a 6-character code.'
            )}
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-[#0F172A] border border-slate-800 space-y-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
            <Compass className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-white">
            {t('C. Ochiq Kurslar Katalogi', 'C. Public Syllabus Catalog')}
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            {t(
              "O'quvchi katalogda kursni tanlab, qo'shilish so'rovini yuboradi. O'qituvchi tasdiqlaydi.",
              'Scholars submit an enrollment request directly from any track detail page.'
            )}
          </p>
        </div>
      </div>

      {/* STUDENT QUICK JOIN BY CODE */}
      <div className="p-6 rounded-3xl bg-[#0F172A] border border-amber-500/25 space-y-3">
        <h3 className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wide flex items-center gap-1.5">
          <Key className="w-4 h-4" />
          {t("O'quvchi uchun: Kurs Kodini Kiritish Orqali Qo'shilish", 'Redeem English Track Code')}
        </h3>

        <form onSubmit={handleStudentSubmitCode} className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={enterCode}
            onChange={(e) => setEnterCode(e.target.value)}
            placeholder={t('Kurs kodini kiriting (masalan: ENG-A1-1001)...', 'Enter CEFR track code (e.g., ENG-A1-1001)...')}
            className="flex-1 text-xs sm:text-sm font-mono uppercase bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500/60"
          />
          <button
            type="submit"
            className="px-5 py-2.5 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
          >
            {t("Kursga Qo'shilish So'rovi", 'Submit Join Request')}
          </button>
        </form>

        {codeSuccessMsg && (
          <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" /> {codeSuccessMsg}
          </div>
        )}
        {codeErrorMsg && (
          <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400" /> {codeErrorMsg}
          </div>
        )}
      </div>

      {/* TEACHER'S OWN COURSES INVITATION LINKS */}
      {(isTeacher || isAdmin) && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 tabular-nums">
              {t('Siz Yaratgan Kurslarning Taklif Havolalari va Kodlari', 'Invite Links for Your Authored Tracks')} (
              {myCourses.length})
            </h3>
            {myCourses.length === 0 && onCreateCourse && (
              <button
                onClick={onCreateCourse}
                className="text-xs font-bold text-amber-300 hover:text-amber-200 flex items-center gap-1"
              >
                <PlusCircle className="w-3.5 h-3.5" /> {t('Yangi kurs yaratish', 'Author New Course')}
              </button>
            )}
          </div>

          {myCourses.length === 0 ? (
            <div className="p-6 rounded-2xl bg-[#0F172A] border border-slate-800 text-center text-xs text-slate-400">
              {t(
                "Siz hali ingliz tili kursi yaratmagansiz. Kurs yaratganingizdan so'ng havolalar shu yerda chiqadi.",
                'Create an English Center track first to view shareable invite links.'
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {myCourses.map(course => {
                const isCopied = copiedLinkCourseId === course.id;
                return (
                  <div
                    key={course.id}
                    className="p-5 rounded-2xl bg-[#0F172A] border border-slate-800 flex items-center justify-between gap-3 hover:border-slate-700 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-300">
                          {course.level}
                        </span>
                        <h4 className="text-xs sm:text-sm font-bold text-white line-clamp-1">{course.title}</h4>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1.5 flex items-center gap-2 tabular-nums">
                        <span>
                          {t('Kod:', 'Code:')} <strong className="text-sky-300 font-mono">{course.courseCode}</strong>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {course.enrolledCount} / {course.capacity} {t("o'quvchi", 'scholars')}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleCopyInvitationLink(course)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 flex-shrink-0 ${
                        isCopied
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-900 text-sky-300 border border-slate-700 hover:border-sky-500'
                      }`}
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {isCopied ? t('Nusxalandi!', 'Copied') : t('Havola', 'Copy Link')}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* REQUESTS QUEUE */}
      <div className="space-y-3 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 tabular-nums">
            {t("Kurslarga Qo'shilish So'rovlari", 'Enrollment Requests Queue')} ({visibleRequests.length})
          </h3>

          <div className="flex items-center gap-1 bg-[#0F172A] p-1 rounded-xl border border-slate-800">
            {(['all', 'pending', 'approved', 'rejected'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setStatusFilter(tab)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                  statusFilter === tab ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab === 'all'
                  ? t('Barchasi', 'All')
                  : tab === 'pending'
                  ? t('Kutilmoqda', 'Pending')
                  : tab === 'approved'
                  ? t('Tasdiqlangan', 'Approved')
                  : t('Rad etilgan', 'Rejected')}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#0F172A] rounded-3xl border border-slate-800 overflow-hidden">
          {filteredRequests.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">
              {t("Sizning kurslaringiz uchun hozircha so'rovlar mavjud emas.", 'No join requests matching this view.')}
            </div>
          ) : (
            <div className="divide-y divide-slate-800/80">
              {filteredRequests.map(req => (
                <div
                  key={req.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <strong className="text-white text-sm font-bold">{req.studentName}</strong>
                      <span className="text-slate-400 font-mono text-[11px]">({req.studentEmail})</span>
                      <span className="text-slate-500" aria-hidden="true">·</span>
                      <span className="text-[11px] font-mono text-slate-300 capitalize">{req.method}</span>
                    </div>
                    <div className="text-slate-400">
                      {t('Kurs:', 'Track:')} <span className="text-sky-300 font-semibold">{req.courseTitle}</span> (
                      <span className="font-mono text-amber-300 font-bold">{req.courseCode}</span>)
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {req.status === 'pending' ? (
                      isTeacher || isAdmin ? (
                        <>
                          <button
                            onClick={() => handleReview(req.id, 'approved')}
                            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
                          >
                            <CheckCircle2 className="w-4 h-4" /> {t('Tasdiqlash', 'Approve')}
                          </button>
                          <button
                            onClick={() => handleReview(req.id, 'rejected')}
                            className="px-4 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
                          >
                            <XCircle className="w-4 h-4" /> {t('Rad etish', 'Decline')}
                          </button>
                        </>
                      ) : (
                        <span className="text-xs font-semibold text-amber-300">
                          {t('Kutilmoqda', 'Pending Approval')}
                        </span>
                      )
                    ) : req.status === 'approved' ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> {t('Tasdiqlangan', 'Approved')}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-400">
                        <XCircle className="w-3.5 h-3.5" /> {t('Rad etilgan', 'Declined')}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
