import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Users,
  GraduationCap,
  CheckCircle,
  Play,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Key,
  ShieldCheck,
  Video
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { lmsService, isCourseOwnedByUser } from '../../services/lmsService';
import { Course, Enrollment } from '../../types';
import { StudentCredentialProvisioner } from '../invitations/StudentCredentialProvisioner';
import academyHeroImg from '../../assets/images/english_academy_hero_1794991545304.jpg';

interface CourseDetailProps {
  courseId: string;
  onBack: () => void;
  onOpenLesson: (courseId: string, lessonId: string) => void;
  onNavigate: (tab: string) => void;
  onOpenAuth?: (mode?: 'login' | 'register') => void;
}

export const CourseDetail: React.FC<CourseDetailProps> = ({
  courseId,
  onBack,
  onOpenLesson,
  onOpenAuth
}) => {
  const { user, profile } = useAuth();
  const { t } = useLanguage();
  const [course, setCourse] = useState<Course | null>(null);
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [showProvisionPanel, setShowProvisionPanel] = useState(true);
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    'mod-1': true,
    'mod-kr-1': true,
    'mod-react-1': true,
    'mod-eng-1': true,
    'mod-math-1': true,
    'mod-ai-1': true
  });

  useEffect(() => {
    loadCourse();
  }, [courseId, user]);

  const loadCourse = async () => {
    setLoading(true);
    try {
      const c = await lmsService.getCourseById(courseId);
      setCourse(c);

      if (user && c) {
        const enr = await lmsService.checkEnrollment(user.uid, c.id);
        setEnrollment(enr);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async () => {
    if (!user) {
      onOpenAuth?.('register');
      return;
    }
    if (!course) return;
    setEnrolling(true);
    try {
      const newEnr = await lmsService.enrollStudent(
        user.uid,
        profile?.displayName || t("O'quvchi", 'Scholar'),
        course
      );
      setEnrollment(newEnr);
      setCourse({ ...course, enrolledCount: (course.enrolledCount || 0) + 1 });
    } catch (e) {
      console.error(e);
    } finally {
      setEnrolling(false);
    }
  };

  const toggleModule = (modId: string) => {
    setExpandedModules(prev => ({ ...prev, [modId]: !prev[modId] }));
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-xs text-slate-400">
        {t("Kurs ma'lumotlari yuklanmoqda...", 'Loading syllabus volume...')}
      </div>
    );
  }

  if (!course) {
    return (
      <div className="p-8 text-center text-slate-400">
        {t('Kurs topilmadi.', 'Course syllabus not found.')}
        <button onClick={onBack} className="block mx-auto mt-4 text-sky-400 text-xs font-semibold">
          ← {t('Katalogga qaytish', 'Return to Library')}
        </button>
      </div>
    );
  }

  const totalLessons = course.modules?.reduce((acc, m) => acc + (m.lessons?.length || 0), 0) || 0;
  const firstLesson = course.modules?.[0]?.lessons?.[0];
  const isOwner = Boolean(user && isCourseOwnedByUser(user, course));

  return (
    <div className="space-y-8 animate-in fade-in max-w-5xl mx-auto">
      {/* Back button */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        {t('Barcha kurslarga qaytish', 'Back to Syllabus Library')}
      </button>

      {/* Hero Volume Header */}
      <div className="relative rounded-2xl overflow-hidden bg-[#0F172A] border border-slate-800 shadow-2xl">
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-950">
          <img
            src={course.coverImage || academyHeroImg}
            alt={course.title}
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = academyHeroImg;
            }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/80 to-transparent" />
        </div>

        <div className="p-6 sm:p-8 -mt-28 relative z-10">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-300 mb-2">
            <span className="px-2.5 py-0.5 rounded-md bg-sky-500/15 border border-sky-500/30 font-semibold">
              {course.category}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-amber-300">
              {t('Daraja:', 'Tier:')} {course.level}
            </span>
          </div>

          <h1 className="font-editorial text-2xl sm:text-4xl font-bold text-white tracking-tight text-balance">
            {course.title}
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed max-w-3xl">
            {course.description}
          </p>

          <div className="flex flex-wrap items-center gap-6 mt-6 pt-6 border-t border-slate-800 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-sky-400" />
              <span>
                {t("O'qituvchi:", 'Instructor:')}{' '}
                <strong className="text-white">{course.teacherName}</strong>
              </span>
            </div>
            <div className="flex items-center gap-2 tabular-nums">
              <BookOpen className="w-4 h-4 text-amber-400" />
              <span>
                {course.modules?.length || 0} {t('ta modul', 'modules')} · {totalLessons}{' '}
                {t('ta dars', 'lessons')}
              </span>
            </div>
            <div className="flex items-center gap-2 tabular-nums">
              <Users className="w-4 h-4 text-emerald-400" />
              <span>
                {course.enrolledCount || 0} {t("ta o'quvchi yozilgan", 'scholars enrolled')}
              </span>
            </div>
          </div>

          {/* Action Row */}
          <div className="mt-6 flex flex-wrap items-center gap-4">
            {enrollment ? (
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 w-full">
                <button
                  type="button"
                  onClick={() => firstLesson && onOpenLesson(course.id, firstLesson.id)}
                  className="px-6 py-3 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all"
                >
                  <Play className="w-4 h-4 fill-current" />
                  {t('Darslarni Boshlash', 'Continue Lessons')}
                </button>
                <div className="flex-1">
                  <div className="flex justify-between text-xs font-semibold mb-1 tabular-nums">
                    <span className="text-slate-400">
                      {t('Kurs progressi', 'Completion Progress')}
                    </span>
                    <span className="text-sky-400">{enrollment.progress}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-sky-500 rounded-full"
                      style={{ width: `${Math.max(5, enrollment.progress)}%` }}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleEnroll}
                disabled={enrolling}
                className="px-7 py-3 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl shadow-lg flex items-center gap-2 transition-all disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4" />
                {enrolling
                  ? t('Yozilmoqda...', 'Enrolling...')
                  : t('Kursga Bepul Yozilish', 'Enroll in Syllabus')}
              </button>
            )}

            {isOwner && (
              <button
                type="button"
                onClick={() => setShowProvisionPanel(prev => !prev)}
                className="px-5 py-3 text-xs font-bold text-sky-200 bg-sky-950/60 hover:bg-sky-900/60 border border-sky-500/40 rounded-xl flex items-center gap-2 transition-all"
              >
                <Key className="w-4 h-4 text-sky-400" />
                {showProvisionPanel
                  ? t("O'quvchilar Panelini Yig'ish", 'Hide Group & Credentials')
                  : t("O'quvchilar Ro'yxati & Login-Parol", 'Manage Group & Credentials')}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Course Creator Exclusive: Student Roster, Credentials & Group Removal */}
      {isOwner && showProvisionPanel && (
        <div className="space-y-3 animate-in fade-in">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 px-1">
            <ShieldCheck className="w-4 h-4 flex-shrink-0" />
            <span>
              {t(
                "Siz ushbu kurs muallifisiz — o'quvchilarga login/parol yaratishingiz, ularning email/parollarini ko'rishingiz va istalgan o'quvchini guruhdan chiqarishingiz mumkin.",
                'Course Author Controls — Issue credentials, view enrolled student emails and passwords, or remove scholars from this course group.'
              )}
            </span>
          </div>
          <StudentCredentialProvisioner
            courses={[{ id: course.id, title: course.title }]}
            lockedCourseId={course.id}
            theme="dark"
            onStudentCreated={() => {
              setCourse(prev => (prev ? { ...prev, enrolledCount: (prev.enrolledCount || 0) + 1 } : prev));
            }}
            onStudentRemoved={() => {
              setCourse(prev => (prev ? { ...prev, enrolledCount: Math.max(0, (prev.enrolledCount || 1) - 1) } : prev));
            }}
          />
        </div>
      )}

      {/* Curriculum Accordion */}
      <div className="bg-[#0F172A] rounded-2xl border border-slate-800 p-6 sm:p-8 shadow-xl">
        <div className="mb-6">
          <h2 className="font-editorial text-xl font-bold text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-sky-400" />
            {t("Kurs O'quv Dasturi (Sillabus)", 'Course Curriculum & Syllabus')}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {t(
              "Har bir dars nazariy, amaliy va interaktiv o'yinli tarkibdan iborat.",
              'Each unit integrates lecture notes, interactive practice, and formative checks.'
            )}
          </p>
        </div>

        <div className="space-y-4">
          {course.modules?.map(mod => {
            const isExpanded = expandedModules[mod.id] ?? false;

            return (
              <div
                key={mod.id}
                className="rounded-xl bg-slate-950/70 border border-slate-800 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-900/60 transition-colors"
                >
                  <div>
                    <h3 className="font-bold text-white text-sm">{mod.title}</h3>
                    <p className="text-xs text-slate-400 mt-0.5 tabular-nums">
                      {mod.description} · {mod.lessons?.length || 0} {t('ta dars', 'lessons')}
                    </p>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  )}
                </button>

                {isExpanded && (
                  <div className="border-t border-slate-800 divide-y divide-slate-800/60">
                    {mod.lessons?.map((les, lesIdx) => {
                      const isCompleted = enrollment?.completedLessons?.includes(les.id);

                      return (
                        <div
                          key={les.id}
                          onClick={() => onOpenLesson(course.id, les.id)}
                          className="p-3.5 pl-5 flex items-center justify-between hover:bg-slate-900/40 transition-colors cursor-pointer group"
                        >
                          <div className="flex items-center gap-3">
                            {isCompleted ? (
                              <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                            ) : (
                              <div className="w-5 h-5 rounded-md border border-slate-700 flex items-center justify-center text-[10px] font-mono text-slate-400 tabular-nums">
                                {lesIdx + 1}
                              </div>
                            )}
                            <div>
                              <h4 className="text-xs font-semibold text-slate-200 group-hover:text-sky-300 transition-colors">
                                {les.title}
                              </h4>
                              <p className="text-[11px] text-slate-500 mt-0.5 tabular-nums flex flex-wrap items-center gap-2">
                                <span>
                                  {les.durationMinutes} {t('daqiqa', 'min')} ·{' '}
                                  {t("Test, Amaliy topshiriq & O'yin", 'Quiz, Practice & Drill')}
                                </span>
                                {les.videoLesson && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-500/30 font-semibold text-[10px]">
                                    <Video className="w-3 h-3" />
                                    {t('Video darslik', 'Video lesson')}
                                  </span>
                                )}
                              </p>
                            </div>
                          </div>

                          <span className="text-[11px] font-semibold text-sky-400 group-hover:underline flex items-center gap-1">
                            {t('Ochish', 'Open')} →
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
