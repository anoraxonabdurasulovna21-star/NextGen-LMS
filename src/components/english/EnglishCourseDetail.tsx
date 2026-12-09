import React, { useState } from 'react';
import {
  ArrowLeft,
  Clock,
  Calendar,
  Users,
  CheckCircle2,
  Copy,
  Check,
  Play,
  Send,
  Layers,
  Link as LinkIcon,
  Key,
  GraduationCap,
  ShieldCheck
} from 'lucide-react';
import { EnglishCourse, EnglishLesson } from '../../types';
import {
  englishService,
  isEnglishCenterManagedCourse,
  isMarjonaProfile,
  ENGLISH_CENTER_OWNER_NAME
} from '../../services/englishService';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { CEFR_LEVELS_INFO } from '../../data/englishCenterData';
import { StudentCredentialProvisioner } from '../invitations/StudentCredentialProvisioner';
import cefrAtelierImg from '../../assets/images/english_cefr_atelier_1794993676549.jpg';

interface EnglishCourseDetailProps {
  course: EnglishCourse;
  onBack: () => void;
  onSelectLesson: (lesson: EnglishLesson) => void;
  onNavigateTab?: (tab: string) => void;
}

export const EnglishCourseDetail: React.FC<EnglishCourseDetailProps> = ({
  course,
  onBack,
  onSelectLesson
}) => {
  const { user, profile } = useAuth();
  const { t } = useLanguage();
  const [activeCourse, setActiveCourse] = useState<EnglishCourse>(course);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [requestSent, setRequestSent] = useState(false);
  const [showProvisionPanel, setShowProvisionPanel] = useState(true);

  const isMarjona = isMarjonaProfile({
    displayName: profile?.displayName,
    username: profile?.username,
    email: user?.email
  });

  const isCourseOwner = Boolean(
    user &&
      (activeCourse.teacherId === user.uid ||
        (isMarjona && isEnglishCenterManagedCourse(activeCourse)))
  );

  React.useEffect(() => {
    setActiveCourse(course);
  }, [course]);

  React.useEffect(() => {
    if (
      isMarjona &&
      user?.uid &&
      isEnglishCenterManagedCourse(activeCourse) &&
      activeCourse.teacherId !== user.uid
    ) {
      englishService
        .claimCourseOwnership(
          activeCourse.id,
          user.uid,
          profile?.displayName || ENGLISH_CENTER_OWNER_NAME
        )
        .then(updated => {
          if (updated) setActiveCourse(updated);
        });
    }
  }, [isMarjona, user?.uid, activeCourse.id, activeCourse.teacherId, profile?.displayName]);

  const levelInfo = CEFR_LEVELS_INFO[activeCourse.level] || {
    name: 'Beginner',
    badge: 'Beginner A1',
    estimatedHours: 80,
    description: 'English Fundamentals'
  };

  const handleCopyLink = () => {
    const inviteLink = `${window.location.origin}/?joinCode=${course.courseCode}`;
    navigator.clipboard.writeText(inviteLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(course.courseCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  const handleSendCatalogRequest = async () => {
    await englishService.submitJoinRequest({
      courseId: course.id,
      courseTitle: course.title,
      courseCode: course.courseCode,
      teacherId: course.teacherId,
      studentId: user?.uid || 'student-current',
      studentName: profile?.displayName || 'Scholar',
      studentEmail: user?.email || 'scholar@academy.edu',
      status: 'pending',
      method: 'catalog'
    });
    setRequestSent(true);
  };

  const totalLessonsInModules = course.modules.reduce((acc, m) => acc + (m.lessons?.length || 0), 0);

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Top Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0F172A] border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white hover:border-amber-500/40 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> {t('Barcha Kurslarga Qaytish', 'Back to CEFR Tracks')}
        </button>

        <div className="flex items-center gap-2.5 text-xs font-mono">
          <span className="text-amber-300 font-bold">
            CEFR {course.level} · {levelInfo.name}
          </span>
          <span className="text-slate-600" aria-hidden="true">·</span>
          <span className="text-emerald-400 flex items-center gap-1 font-sans font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" /> {t('Faol Kurs', 'Active Track')}
          </span>
        </div>
      </div>

      {/* Course Hero Card */}
      <div className="relative overflow-hidden rounded-3xl bg-[#0F172A] border border-slate-800">
        <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-900">
          <img
            src={course.coverImage || cefrAtelierImg}
            alt={course.title}
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = cefrAtelierImg;
            }}
            className="w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080D1A] via-[#080D1A]/65 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6 space-y-2.5 z-10">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="px-2.5 py-0.5 rounded-md font-bold bg-amber-400 text-slate-950">
                CEFR {course.level}
              </span>
              <span className="text-sky-300 font-semibold">{course.courseCode}</span>
              <span className="text-slate-500" aria-hidden="true">·</span>
              <span className="text-emerald-300 font-sans">
                {t('15-Qismli Interaktiv Metodika', '15-Part Guided Methodology')}
              </span>
            </div>

            <h1 className="font-editorial text-2xl sm:text-4xl font-bold text-white tracking-tight">
              {course.title}
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl line-clamp-2 leading-relaxed">
              {course.description}
            </p>
          </div>
        </div>

        {/* Key Course Metrics Bar */}
        <div className="p-5 bg-slate-900/70 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-3.5 text-xs">
          <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#0F172A] border border-slate-800">
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <span className="text-slate-400 text-[11px] block">{t("O'qituvchi", 'Lead Instructor')}</span>
              <strong className="text-white text-sm font-bold">{activeCourse.teacherName}</strong>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#0F172A] border border-slate-800">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <span className="text-slate-400 text-[11px] block">{t('Darslar & Davomiylik', 'Syllabus Volume')}</span>
              <strong className="text-white text-sm font-bold tabular-nums">
                {totalLessonsInModules || course.lessonsCount} {t('dars', 'lessons')} · {course.durationWeeks} {t('hafta', 'wks')}
              </strong>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#0F172A] border border-slate-800">
            <div className="w-9 h-9 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <span className="text-slate-400 text-[11px] block">{t("Guruh sig'imi", 'Cohort Seats')}</span>
              <strong className="text-white text-sm font-bold tabular-nums">
                {activeCourse.enrolledCount} / {activeCourse.capacity} {t("o'quvchi", 'scholars')}
              </strong>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#0F172A] border border-slate-800">
            <div className="w-9 h-9 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-slate-400 text-[11px] block">{t("O'qish muddati", 'Term Dates')}</span>
              <strong className="text-white text-xs font-bold block truncate tabular-nums">
                {course.startDate} — {course.endDate}
              </strong>
            </div>
          </div>
        </div>
      </div>

      {/* 3-WAY ENROLLMENT & OWNER CREDENTIAL ACTIONS */}
      <div className="p-5 sm:p-6 rounded-3xl bg-[#0F172A] border border-slate-800 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Users className="w-4 h-4 text-sky-400" />
              {t("Kursga A'zo Bo'lish va Taklif Qilish Tizimi", 'Track Admissions & Invite Links')}
            </h3>
            <p className="text-xs text-slate-400 max-w-2xl">
              {t(
                "O'quvchilar taklif havolasi, 6 xonali unikal kurs kodi yoki ro'yxatdan o'tish so'rovi orqali qo'shilishi mumkin.",
                'Share an invite link, distribute the 6-character course code, or issue student login credentials.'
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={handleCopyLink}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-2 ${
                copiedLink
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-900 text-slate-200 border border-slate-700 hover:border-sky-500/50'
              }`}
            >
              {copiedLink ? <Check className="w-4 h-4" /> : <LinkIcon className="w-4 h-4 text-sky-400" />}
              {copiedLink ? t('Havola nusxalandi!', 'Link Copied') : t('Taklif Havolasi', 'Copy Invite Link')}
            </button>

            <button
              onClick={handleCopyCode}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold font-mono transition-colors flex items-center gap-2 ${
                copiedCode
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-900 text-amber-300 border border-slate-700 hover:border-amber-500/50'
              }`}
            >
              {copiedCode ? <Check className="w-4 h-4" /> : <Key className="w-4 h-4 text-amber-400" />}
              {copiedCode ? t('Kod nusxalandi!', 'Copied') : course.courseCode}
            </button>

            <button
              onClick={handleSendCatalogRequest}
              disabled={requestSent}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-2 ${
                requestSent
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                  : 'bg-sky-600 hover:bg-sky-500 text-white'
              }`}
            >
              {requestSent ? <Check className="w-4 h-4" /> : <Send className="w-4 h-4" />}
              {requestSent ? t("So'rov yuborildi!", 'Request Sent') : t("Kursga a'zo bo'lish", 'Request Enrollment')}
            </button>

            {isCourseOwner && (
              <button
                onClick={() => setShowProvisionPanel(prev => !prev)}
                className="px-5 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950"
              >
                <Key className="w-4 h-4" />
                {showProvisionPanel
                  ? t("O'quvchilar Panelini Yig'ish", 'Hide Group & Credentials')
                  : t("O'quvchilar Ro'yxati & Login-Parol", 'Manage Group & Credentials')}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Course Creator Exclusive: Student Roster, Credentials & Group Removal */}
      {isCourseOwner && showProvisionPanel && (
        <div className="space-y-3 animate-in fade-in">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 px-4 py-2.5 rounded-2xl">
            <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>
              {t(
                "Siz ushbu ingliz tili kursi muallifisiz — o'quvchilarga login/parol yaratishingiz, ularning email/parollarini ko'rishingiz va istalgan o'quvchini guruhdan chiqarishingiz mumkin.",
                'Course Owner Verified — issue credentials, inspect student emails and passwords, or remove students from this track.'
              )}
            </span>
          </div>
          <StudentCredentialProvisioner
            courses={[{ id: activeCourse.id, title: activeCourse.title, badge: activeCourse.level }]}
            lockedCourseId={activeCourse.id}
            theme="dark"
            onStudentCreated={() => {
              setActiveCourse(prev => ({ ...prev, enrolledCount: (prev.enrolledCount || 0) + 1 }));
            }}
            onStudentRemoved={() => {
              setActiveCourse(prev => ({
                ...prev,
                enrolledCount: Math.max(0, (prev.enrolledCount || 1) - 1)
              }));
            }}
          />
        </div>
      )}

      {/* MODULES & 15-PART LESSONS LIST */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-1">
          <div>
            <h2 className="font-editorial text-lg font-bold text-white flex items-center gap-2.5">
              <Layers className="w-5 h-5 text-amber-400" />
              {t("O'quv Dasturi va 15-Qismli Darslar", 'Syllabus Modules & 15-Part Lessons')} ({course.modules.length})
            </h2>
            <p className="text-xs text-slate-400">
              {t(
                "Har bir dars 15 ta chuqur bosqichdan iborat: lug'at, qoidalar, jonli audiolar, dialog, topshiriqlar va o'qituvchi tahlili.",
                'Every lesson integrates vocabulary, IPA pronunciation, grammar breakdowns, audio dialogues, and teacher review.'
              )}
            </p>
          </div>
        </div>

        {course.modules.length === 0 ? (
          <div className="p-12 text-center bg-[#0F172A] rounded-3xl border border-slate-800 text-slate-400 text-sm">
            {t(
              "Ushbu kursning to'liq modullari shakllantirilmoqda. Tez kunda barcha 15-qismli darslar joylanadi.",
              'Modules for this syllabus are being finalized. Check back shortly.'
            )}
          </div>
        ) : (
          course.modules.map((mod, modIdx) => (
            <div
              key={mod.id || `mod-${modIdx}`}
              className="bg-[#0F172A] rounded-3xl border border-slate-800 overflow-hidden"
            >
              <div className="p-4 sm:p-5 bg-slate-900/70 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-bold text-amber-300">
                      {t('Modul', 'Module')} {modIdx + 1}
                    </span>
                    <span className="text-slate-600" aria-hidden="true">·</span>
                    <h3 className="text-sm sm:text-base font-bold text-white">{mod.title}</h3>
                  </div>
                  <p className="text-xs text-slate-400">{mod.description}</p>
                </div>

                <span className="text-xs font-mono text-slate-400 tabular-nums">
                  {mod.lessons.length} {t('ta dars', 'lessons')}
                </span>
              </div>

              <div className="divide-y divide-slate-800/80">
                {mod.lessons.map(les => (
                  <div
                    key={les.id}
                    onClick={() => onSelectLesson(les)}
                    className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-900/50 cursor-pointer transition-colors group"
                  >
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-xl bg-slate-900 text-amber-300 border border-slate-700 flex items-center justify-center text-xs font-mono font-bold flex-shrink-0 group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors tabular-nums">
                          {les.order}
                        </span>
                        <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-amber-300 transition-colors">
                          {les.title}
                        </h4>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pl-10 text-[11px] text-slate-400">
                        <span className="text-sky-300 font-semibold">{t('15 Qismli Dars', '15-Part Lesson')}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {t("Lug'at", 'Lexicon')} ({les.vocabulary?.length || 0})
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{t('Grammatika', 'Grammar')}</span>
                        <span aria-hidden="true">·</span>
                        <span>{t('Talaffuz & Audio', 'IPA & Audio')}</span>
                        <span aria-hidden="true">·</span>
                        <span>{t('Writing & Speaking', 'Writing & Speaking')}</span>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectLesson(les);
                      }}
                      className="px-5 py-2.5 rounded-xl bg-slate-900 text-amber-300 border border-slate-700 group-hover:bg-amber-400 group-hover:text-slate-950 group-hover:border-amber-400 transition-colors text-xs font-bold flex items-center justify-center gap-2 flex-shrink-0"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      {t('Darsni Boshlash', 'Start Lesson')}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
