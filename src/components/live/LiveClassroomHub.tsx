import React, { useEffect, useState } from 'react';
import {
  Video,
  Calendar,
  Plus,
  Key,
  Play,
  Square,
  Trash2,
  Copy,
  Check,
  ArrowRight,
  LogIn,
  X
} from 'lucide-react';
import {
  Course,
  EnglishCourse,
  LiveSession,
  LiveSessionStatus,
  LiveSessionType
} from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { lmsService, isCourseOwnedByUser } from '../../services/lmsService';
import { englishService, isEnglishCenterManagedCourse, isMarjonaProfile } from '../../services/englishService';
import { liveSessionService } from '../../services/liveSessionService';
import { LiveClassroomRoom } from './LiveClassroomRoom';
import liveStudioImg from '../../assets/images/english_live_studio_1794991544813.jpg';

interface LiveClassroomHubProps {
  onOpenAuth?: (mode?: 'login' | 'register', defaultRole?: 'student' | 'teacher') => void;
  initialSessionId?: string | null;
  initialRoomCode?: string | null;
  onConsumeInitialSession?: () => void;
}

interface CourseOption {
  id: string;
  title: string;
  teacherId: string;
  teacherName: string;
}

export const LiveClassroomHub: React.FC<LiveClassroomHubProps> = ({
  onOpenAuth,
  initialSessionId,
  initialRoomCode,
  onConsumeInitialSession
}) => {
  const { user, profile, role, isTeacher, isAdmin } = useAuth();
  const { t, lang } = useLanguage();

  const [sessions, setSessions] = useState<LiveSession[]>([]);
  const [courseOptions, setCourseOptions] = useState<CourseOption[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);

  const [statusFilter, setStatusFilter] = useState<'all' | LiveSessionStatus>('all');
  const [courseFilter, setCourseFilter] = useState<string>('all');

  const [joinCode, setJoinCode] = useState('');
  const [joinError, setJoinError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Create / Schedule modal state
  const [createOpen, setCreateOpen] = useState(false);
  const [launchMode, setLaunchMode] = useState<'live' | 'scheduled'>('live');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [sessionType, setSessionType] = useState<LiveSessionType>('lecture');
  const [scheduledAt, setScheduledAt] = useState(() => {
    const d = new Date(Date.now() + 60 * 60 * 1000);
    d.setMinutes(0, 0, 0);
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  });
  const [durationMinutes, setDurationMinutes] = useState<number>(60);
  const [agendaText, setAgendaText] = useState(
    'Warm-up & speaking objectives\nCore grammar structures & pronunciation drills\nGuided conversation & Q&A'
  );
  const [externalMeetingUrl, setExternalMeetingUrl] = useState('');
  const [allowStudentDraw, setAllowStudentDraw] = useState(false);
  const [allowStudentAudio, setAllowStudentAudio] = useState(true);
  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const sessionTypeLabels: Record<LiveSessionType, string> = {
    lecture: t("Ma’ruza va tushuntirish", 'Grammar & Usage Seminar'),
    practice: t("Amaliy mashg‘ulot", 'Speaking Club & Practice'),
    qa: t('Savol-javob (Q&A)', 'Live Q&A Clinic'),
    exam_prep: t('Imtihonga tayyorgarlik', 'IELTS & CEFR Mock Prep')
  };

  const formatScheduleDate = (iso: string): string => {
    try {
      return new Date(iso).toLocaleString(lang === 'en' ? 'en-GB' : 'uz-UZ', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return iso;
    }
  };

  useEffect(() => {
    const unsub = liveSessionService.subscribeToSessions((list) => {
      setSessions(list);
    });
    return () => unsub();
  }, [user?.uid]);

  useEffect(() => {
    if (initialRoomCode && !joinCode) {
      setJoinCode(initialRoomCode.toUpperCase());
    }
    if (!user) return;
    if (initialSessionId) {
      setActiveSessionId(initialSessionId);
      onConsumeInitialSession?.();
    } else if (initialRoomCode) {
      liveSessionService.getSessionByCode(initialRoomCode).then(found => {
        if (found) {
          setActiveSessionId(found.id);
        }
        onConsumeInitialSession?.();
      });
    }
  }, [initialSessionId, initialRoomCode, user?.uid]);

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const [stdCourses, engCourses] = await Promise.all([
          lmsService.getCourses(),
          englishService.getCourses()
        ]);
        const combined: CourseOption[] = [
          ...stdCourses.map((c: Course) => ({
            id: c.id,
            title: c.title,
            teacherId: c.teacherId,
            teacherName: c.teacherName
          })),
          ...engCourses.map((c: EnglishCourse) => ({
            id: c.id,
            title: `${c.title} (${c.level})`,
            teacherId: c.teacherId,
            teacherName: c.teacherName
          }))
        ];
        setCourseOptions(combined);

        const isMarjona = isMarjonaProfile({
          displayName: profile?.displayName,
          username: profile?.username,
          email: user?.email
        });

        const myCourses = isAdmin
          ? combined
          : combined.filter(c =>
              isCourseOwnedByUser(user, c) ||
              (isMarjona && isEnglishCenterManagedCourse(c.id))
            );
        if (myCourses.length > 0 && !selectedCourseId) {
          setSelectedCourseId(myCourses[0].id);
        } else if (combined.length > 0 && !selectedCourseId) {
          setSelectedCourseId(combined[0].id);
        }
      } catch (e) {
        console.warn('Courses load note:', e);
      }
    };
    loadCourses();
  }, [user?.uid, user?.email, profile?.displayName, isAdmin]);

  if (activeSessionId && user) {
    return (
      <LiveClassroomRoom
        sessionId={activeSessionId}
        onExit={() => setActiveSessionId(null)}
      />
    );
  }

  const isMarjona = isMarjonaProfile({
    displayName: profile?.displayName,
    username: profile?.username,
    email: user?.email
  });
  const teacherCourses = isAdmin
    ? courseOptions
    : courseOptions.filter(
        c =>
          isCourseOwnedByUser(user, c) ||
          (isMarjona && isEnglishCenterManagedCourse(c.id))
      );
  const selectableCourses = teacherCourses.length > 0 ? teacherCourses : courseOptions;

  const handleJoinByCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setJoinError(null);
    if (!user) {
      onOpenAuth?.('login', 'student');
      return;
    }
    const clean = joinCode.trim().toUpperCase();
    if (!clean) {
      setJoinError(t('Xona kodini kiriting (masalan: SNX-4821).', 'Enter a studio room code (e.g. SNX-4821).'));
      return;
    }
    const found = await liveSessionService.getSessionByCode(clean);
    if (!found) {
      setJoinError(t('Bunday kodli jonli dars topilmadi.', 'No live session found with that room code.'));
      return;
    }
    setActiveSessionId(found.id);
  };

  const handleEnterSession = (session: LiveSession) => {
    if (!user) {
      onOpenAuth?.('login', 'student');
      return;
    }
    setActiveSessionId(session.id);
  };

  const handleStartNowFromCard = async (session: LiveSession) => {
    await liveSessionService.updateSession(session.id, {
      status: 'live',
      startedAt: new Date().toISOString()
    });
    setActiveSessionId(session.id);
  };

  const handleCreateSession = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setFormError(null);

    if (!title.trim()) {
      setFormError(t('Iltimos, jonli dars mavzusini kiriting.', 'Please enter a session topic.'));
      return;
    }

    const chosenCourse = selectableCourses.find(c => c.id === selectedCourseId);
    const courseId = chosenCourse?.id || 'general-live';
    const courseTitle = chosenCourse?.title || t('Umumiy sinxron mashg‘ulot', 'General Speaking Session');

    setCreating(true);
    try {
      const agendaList = agendaText
        .split('\n')
        .map(line => line.trim())
        .filter(Boolean)
        .slice(0, 12);

      const created = await liveSessionService.createSession({
        title: title.trim(),
        description: description.trim(),
        agenda: agendaList,
        completedAgendaIndices: [],
        courseId,
        courseTitle,
        teacherId: user.uid,
        teacherName: profile?.displayName || user.displayName || t('O‘qituvchi', 'Instructor'),
        status: launchMode === 'live' ? 'live' : 'scheduled',
        sessionType,
        scheduledAt:
          launchMode === 'live'
            ? new Date().toISOString()
            : new Date(scheduledAt).toISOString(),
        durationMinutes: Number(durationMinutes) || 60,
        externalMeetingUrl: externalMeetingUrl.trim() || undefined,
        liveNotes: '',
        allowStudentDraw,
        allowStudentAudio
      });

      setCreateOpen(false);
      setTitle('');
      setDescription('');
      setExternalMeetingUrl('');
      if (launchMode === 'live') {
        setActiveSessionId(created.id);
      }
    } catch (err: any) {
      setFormError(err?.message || t('Jonli dars yaratishda xatolik yuz berdi.', 'Unable to create live session.'));
    } finally {
      setCreating(false);
    }
  };

  const handleCopyCode = (session: LiveSession) => {
    navigator.clipboard.writeText(session.roomCode);
    setCopiedId(session.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredSessions = sessions.filter(s => {
    if (statusFilter !== 'all' && s.status !== statusFilter) return false;
    if (courseFilter !== 'all' && s.courseId !== courseFilter) return false;
    return true;
  });

  const liveCount = sessions.filter(s => s.status === 'live').length;
  const scheduledCount = sessions.filter(s => s.status === 'scheduled').length;

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* HEADER WITH STUDIO PHOTOGRAPH */}
      <section className="relative overflow-hidden p-6 sm:p-8 rounded-2xl bg-[#0F172A] border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
        <img
          src={liveStudioImg}
          alt="Synchronous English Teaching Studio"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-right opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080D1A] via-[#080D1A]/95 to-[#080D1A]/75" />

        <div className="relative z-10 space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-400">
            <Video className="w-4 h-4" />
            <span>{t("Sinxron Ta’lim Studiyasi · Speaking & Debate", 'Broadcast Speaking Studio')}</span>
            {liveCount > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums text-emerald-400 font-bold">
                  {liveCount} {t('ta dars hozir jonli', 'live on air')}
                </span>
              </>
            )}
            {scheduledCount > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums text-slate-400">
                  {scheduledCount} {t('ta rejalashtirilgan', 'scheduled')}
                </span>
              </>
            )}
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-white tracking-tight text-balance">
            {t(
              'Jonli darslar, sinxron doska va hamkorlik xonasi',
              'Live classes, collaborative whiteboard & speaking studio'
            )}
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            {isTeacher
              ? t(
                  "O'quvchilar uchun jonli mashg'ulotlar tashkil qiling, birgalikdagi doskada tushuntiring, konspekt va tezkor so'rovnomalarni real vaqtda boshqaring.",
                  'Host live English seminars, share camera, microphone, or screen, annotate grammar on the shared whiteboard, and notify enrolled scholars instantly.'
                )
              : t(
                  "Ustozingiz tashkil qilgan jonli darslarga qo'shiling, savollar bering, sinxron doska va umumiy konspektda birga ishlang.",
                  'Join live classes hosted by your instructor, activate your mic or camera to speak, and collaborate on the shared whiteboard.'
                )}
          </p>
        </div>

        <div className="relative z-10 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 flex-shrink-0">
          {isTeacher ? (
            <button
              type="button"
              onClick={() => {
                setLaunchMode('live');
                setCreateOpen(true);
              }}
              className="px-5 py-3 rounded-xl text-xs font-bold text-white bg-sky-600 hover:bg-sky-500 flex items-center justify-center gap-2 transition-colors shadow-lg shadow-sky-600/20"
            >
              <Plus className="w-4 h-4" />
              <span>{t('Yangi jonli dars tashkil etish', 'Launch Live Class')}</span>
            </button>
          ) : (
            <form onSubmit={handleJoinByCode} className="flex items-center gap-2">
              <div className="relative">
                <Key className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={joinCode}
                  onChange={(e) => {
                    setJoinCode(e.target.value.toUpperCase());
                    setJoinError(null);
                  }}
                  placeholder={t('Xona kodi (SNX-...)', 'Room code (SNX-...)')}
                  className="pl-9 pr-3 py-2.5 text-xs bg-slate-950 text-white rounded-xl border border-slate-700 focus:border-sky-500 focus:outline-none w-44 font-mono"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-sky-600 hover:bg-sky-500 flex items-center gap-1.5 transition-colors"
              >
                <span>{t('Kirish', 'Join')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          )}

          {joinError && <p className="text-xs text-rose-400">{joinError}</p>}

          {!user && (
            <button
              type="button"
              onClick={() => onOpenAuth?.('login', 'student')}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-amber-300 bg-slate-900/90 hover:bg-slate-800 border border-slate-700 flex items-center justify-center gap-1.5"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{t('Xonaga kirish uchun profilingizga kiring', 'Sign in to enter classroom')}</span>
            </button>
          )}
        </div>
      </section>

      {/* FILTER BAR */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#0F172A] rounded-xl border border-slate-800 self-start">
          {(
            [
              { id: 'all', label: t('Barchasi', 'All Sessions') },
              { id: 'live', label: t('Jonli efir', 'Live Now') },
              { id: 'scheduled', label: t('Rejalashtirilgan', 'Scheduled') },
              { id: 'ended', label: t('Yakunlangan', 'Archived') }
            ] as const
          ).map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                statusFilter === tab.id
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <select
          value={courseFilter}
          onChange={(e) => setCourseFilter(e.target.value)}
          className="px-3.5 py-2 text-xs bg-[#0F172A] text-slate-200 rounded-xl border border-slate-800 focus:border-sky-500 focus:outline-none"
        >
          <option value="all">{t('Barcha kurslar bo‘yicha', 'All Academy Courses')}</option>
          {courseOptions.map(c => (
            <option key={c.id} value={c.id}>
              {c.title}
            </option>
          ))}
        </select>
      </div>

      {/* SESSIONS LIST */}
      {filteredSessions.length === 0 ? (
        <div className="p-12 rounded-2xl bg-[#0F172A] border border-slate-800 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center mx-auto text-slate-400">
            <Calendar className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-white">
            {t('Hozircha sinxron darslar mavjud emas', 'No Synchronous Studio Sessions Yet')}
          </h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            {isTeacher
              ? t(
                  "Yuqoridagi «Yangi jonli dars tashkil etish» tugmasi orqali hoziroq jonli efir boshlang yoki jadval tuzing.",
                  'Click "Launch Live Class" above to start a real-time classroom broadcast or schedule an upcoming seminar.'
                )
              : t(
                  "O'qituvchi jonli dars tashkil qilganida shu yerda paydo bo'ladi yoki ustoz bergan xona kodi bilan kiring.",
                  'When your instructor launches a live session, it will appear here—or enter a room code above to join directly.'
                )}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredSessions.map(s => {
            const isHost = Boolean(user && (s.teacherId === user.uid || role === 'admin'));

            return (
              <article
                key={s.id}
                className="p-6 rounded-2xl bg-[#0F172A] border border-slate-800 flex flex-col justify-between gap-5 hover:border-sky-500/40 transition-colors shadow-xl"
              >
                <div className="space-y-3">
                  {/* Unboxed typographic metadata */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2 text-slate-400">
                      {s.status === 'live' ? (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-400">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                          {t('Jonli efir', 'On Air')}
                        </span>
                      ) : s.status === 'scheduled' ? (
                        <span className="font-semibold text-amber-400">
                          {t('Rejalashtirilgan', 'Scheduled')}
                        </span>
                      ) : (
                        <span className="font-semibold text-slate-500">
                          {t('Yakunlangan', 'Ended')}
                        </span>
                      )}
                      <span aria-hidden="true">·</span>
                      <span>{sessionTypeLabels[s.sessionType] || t('Dars', 'Seminar')}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {s.durationMinutes} {t('daqiqa', 'min')}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyCode(s)}
                      className="font-mono text-xs text-sky-400 hover:text-sky-300 flex items-center gap-1"
                      title={t('Xona kodini nusxalash', 'Copy room code')}
                    >
                      <span>{s.roomCode}</span>
                      {copiedId === s.id ? (
                        <Check className="w-3 h-3 text-emerald-400" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </button>
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-white leading-snug">{s.title}</h2>
                    <p className="text-xs text-slate-400 mt-1">
                      {s.courseTitle} · {t('Ustoz:', 'Instructor:')} {s.teacherName} ·{' '}
                      {formatScheduleDate(s.scheduledAt)}
                    </p>
                  </div>

                  {s.description && (
                    <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                      {s.description}
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {isHost && s.status === 'scheduled' && (
                      <button
                        type="button"
                        onClick={() => handleStartNowFromCard(s)}
                        className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 flex items-center gap-1.5 transition-colors"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>{t('Boshlash', 'Go Live Now')}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleEnterSession(s)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors ${
                        s.status === 'live'
                          ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                      }`}
                    >
                      <span>
                        {s.status === 'live'
                          ? t('Xonaga kirish', 'Enter Studio')
                          : s.status === 'scheduled'
                          ? t('Tayyorgarlik xonasi', 'Waiting Room')
                          : t('Konspekt va chat', 'Notes & Archive')}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {isHost && (
                    <div className="flex items-center gap-1.5">
                      {s.status === 'live' && (
                        <button
                          type="button"
                          onClick={() =>
                            liveSessionService.updateSession(s.id, {
                              status: 'ended',
                              endedAt: new Date().toISOString()
                            })
                          }
                          className="p-2 rounded-lg text-amber-300 hover:bg-amber-500/10 border border-slate-800"
                          title={t('Darsni yakunlash', 'End Session')}
                        >
                          <Square className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => liveSessionService.deleteSession(s.id)}
                        className="p-2 rounded-lg text-rose-400 hover:bg-rose-500/10 border border-slate-800"
                        title={t('O‘chirish', 'Delete')}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* CREATE / SCHEDULE LIVE SESSION MODAL */}
      {createOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-xl bg-[#0F172A] border border-slate-800 rounded-2xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-lg font-bold text-white">
                {t('Sinxron jonli dars tashkil etish', 'Launch or Schedule Live Class')}
              </h2>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateSession} className="space-y-4">
              {/* Launch Mode */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-950 rounded-xl border border-slate-800">
                <button
                  type="button"
                  onClick={() => setLaunchMode('live')}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors ${
                    launchMode === 'live'
                      ? 'bg-emerald-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {t('Hoziroq boshlash (Jonli)', 'Start Immediately (Live)')}
                </button>
                <button
                  type="button"
                  onClick={() => setLaunchMode('scheduled')}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors ${
                    launchMode === 'scheduled'
                      ? 'bg-sky-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {t('Vaqtga rejalashtirish', 'Schedule Later')}
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {t('Jonli dars mavzusi', 'Session Topic')}
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={t(
                    'Masalan: Present Perfect va Past Simple farqlari',
                    'e.g. Speaking Club: Academic Fluency & IELTS Part 3'
                  )}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-950 text-white rounded-xl border border-slate-800 focus:border-sky-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {t('Kurs', 'Course')}
                  </label>
                  <select
                    value={selectedCourseId}
                    onChange={(e) => setSelectedCourseId(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-950 text-white rounded-xl border border-slate-800 focus:border-sky-500 focus:outline-none"
                  >
                    {selectableCourses.length === 0 && (
                      <option value="general-live">
                        {t('Umumiy sinxron mashg‘ulot', 'General Speaking Session')}
                      </option>
                    )}
                    {selectableCourses.map(c => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {t('Dars formati', 'Session Format')}
                  </label>
                  <select
                    value={sessionType}
                    onChange={(e) => setSessionType(e.target.value as LiveSessionType)}
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-950 text-white rounded-xl border border-slate-800 focus:border-sky-500 focus:outline-none"
                  >
                    <option value="lecture">{sessionTypeLabels.lecture}</option>
                    <option value="practice">{sessionTypeLabels.practice}</option>
                    <option value="qa">{sessionTypeLabels.qa}</option>
                    <option value="exam_prep">{sessionTypeLabels.exam_prep}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {launchMode === 'scheduled' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      {t('Boshlanish sanasi va vaqti', 'Start Date & Time')}
                    </label>
                    <input
                      type="datetime-local"
                      required
                      value={scheduledAt}
                      onChange={(e) => setScheduledAt(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-slate-950 text-white rounded-xl border border-slate-800 focus:border-sky-500 focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {t('Davomiyligi (daqiqa)', 'Duration (minutes)')}
                  </label>
                  <select
                    value={durationMinutes}
                    onChange={(e) => setDurationMinutes(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-950 text-white rounded-xl border border-slate-800 focus:border-sky-500 focus:outline-none"
                  >
                    <option value={30}>30 {t('daqiqa', 'min')}</option>
                    <option value={45}>45 {t('daqiqa', 'min')}</option>
                    <option value={60}>60 {t('daqiqa', 'min')}</option>
                    <option value={90}>90 {t('daqiqa', 'min')}</option>
                    <option value={120}>120 {t('daqiqa', 'min')}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {t('Dars rejasi (har bir qatorda 1 ta band)', 'Lesson Agenda (1 item per line)')}
                </label>
                <textarea
                  rows={3}
                  value={agendaText}
                  onChange={(e) => setAgendaText(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-slate-950 text-white rounded-xl border border-slate-800 focus:border-sky-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {t('Qisqacha izoh (ixtiyoriy)', 'Preparation Note (optional)')}
                </label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={t(
                    "O'quvchilar tayyorlab kelishi kerak bo'lgan mavzu...",
                    'Brief context or prep materials for scholars...'
                  )}
                  className="w-full px-3.5 py-2 text-xs bg-slate-950 text-white rounded-xl border border-slate-800 focus:border-sky-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {t('Tashqi Zoom / Google Meet havolasi (ixtiyoriy)', 'External Zoom / Meet Link (optional)')}
                </label>
                <input
                  type="url"
                  value={externalMeetingUrl}
                  onChange={(e) => setExternalMeetingUrl(e.target.value)}
                  placeholder="https://meet.google.com/..."
                  className="w-full px-3.5 py-2 text-xs bg-slate-950 text-white rounded-xl border border-slate-800 focus:border-sky-500 focus:outline-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1 text-xs text-slate-300">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={allowStudentAudio}
                    onChange={(e) => setAllowStudentAudio(e.target.checked)}
                    className="rounded border-slate-700 bg-slate-950 text-sky-600"
                  />
                  <span>{t('O‘quvchilar mikrofon yoqishiga ruxsat', 'Allow student microphone')}</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={allowStudentDraw}
                    onChange={(e) => setAllowStudentDraw(e.target.checked)}
                    className="rounded border-slate-700 bg-slate-950 text-sky-600"
                  />
                  <span>{t('O‘quvchilar doskada yozishiga ruxsat', 'Allow shared whiteboard drawing')}</span>
                </label>
              </div>

              {formError && <p className="text-xs text-rose-400">{formError}</p>}

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setCreateOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-950 border border-slate-800"
                >
                  {t('Bekor qilish', 'Cancel')}
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50"
                >
                  {creating
                    ? t('Saqlanmoqda...', 'Saving...')
                    : launchMode === 'live'
                    ? t('Jonli darsni boshlash', 'Broadcast Live Now')
                    : t('Jadvalga saqlash', 'Save to Schedule')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
