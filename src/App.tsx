import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { AuthModal } from './components/auth/AuthModal';
import { AdminDashboard } from './components/dashboard/AdminDashboard';
import { TeacherDashboard } from './components/dashboard/TeacherDashboard';
import { StudentDashboard } from './components/dashboard/StudentDashboard';
import { GuestLanding } from './components/dashboard/GuestLanding';
import { CourseCatalog } from './components/courses/CourseCatalog';
import { CourseDetail } from './components/courses/CourseDetail';
import { CourseCreator } from './components/courses/CourseCreator';
import { LessonViewer } from './components/courses/LessonViewer';
import { TestCenter } from './components/tests/TestCenter';
import { TestRunner } from './components/tests/TestRunner';
import { TestCreator } from './components/tests/TestCreator';
import { GamesCenter } from './components/games/GamesCenter';
import { GamePlayer } from './components/games/GamePlayer';
import { AssignmentsCenter } from './components/assignments/AssignmentsCenter';
import { ResultsMonitoring } from './components/analytics/ResultsMonitoring';
import { InvitationsManager } from './components/invitations/InvitationsManager';
import { ChatCenter } from './components/chat/ChatCenter';
import { NotificationDrawer } from './components/notifications/NotificationDrawer';
import { ProfileSettings } from './components/profile/ProfileSettings';
import { EnglishCenterHome } from './components/english/EnglishCenterHome';
import { LiveClassroomHub } from './components/live/LiveClassroomHub';
import { lmsService, isCourseOwnedByUser } from './services/lmsService';
import { liveSessionService } from './services/liveSessionService';
import { testConnection } from './lib/firebase';
import { Course, LiveSession, Notification } from './types';
import { Video, ArrowRight, X } from 'lucide-react';

function MainApp() {
  const { user, role, isAdmin, loading: authLoading } = useAuth();
  const { t } = useLanguage();

  // Navigation tab state
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [activeTestId, setActiveTestId] = useState<string | null>(null);
  const [activeGameId, setActiveGameId] = useState<string | null>(null);

  // Layout UI state
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');
  const [authDefaultRole, setAuthDefaultRole] = useState<'student' | 'teacher'>('student');
  const [notifDrawerOpen, setNotifDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // App-wide data
  const [courses, setCourses] = useState<Course[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [pendingLiveSessionId, setPendingLiveSessionId] = useState<string | null>(null);
  const [pendingRoomCode, setPendingRoomCode] = useState<string | null>(null);
  const [liveAlertSession, setLiveAlertSession] = useState<LiveSession | null>(null);
  const [dismissedLiveIds, setDismissedLiveIds] = useState<Set<string>>(() => new Set());
  const seenLiveStatusRef = React.useRef<Map<string, string>>(new Map());
  const initialLiveLoadDoneRef = React.useRef(false);

  // Initial boot and Firestore connectivity check
  useEffect(() => {
    testConnection();
    lmsService.getCourses().then(list => setCourses(list));

    const params = new URLSearchParams(window.location.search);
    const urlTab = params.get('tab');
    const urlRoom = params.get('room');
    if (params.get('joinCode') || urlTab === 'english-center') {
      setCurrentTab('english-center');
    } else if (urlTab === 'live-sessions' || urlRoom) {
      setCurrentTab('live-sessions');
      if (urlRoom) {
        setPendingRoomCode(urlRoom.toUpperCase());
      }
    }
  }, []);

  // Reload normalized courses whenever authenticated user changes
  useEffect(() => {
    lmsService.getCourses().then(list => setCourses(list));
  }, [user?.uid, user?.email]);

  // Notifications listener
  useEffect(() => {
    if (!user) {
      setNotifications([]);
      return;
    }
    const unsubscribe = lmsService.subscribeToNotifications(user.uid, (list) => {
      setNotifications(list);
    });
    return () => unsubscribe();
  }, [user]);

  // Real-time live lesson listener for students (instant alert when teacher starts synchronous learning)
  useEffect(() => {
    if (!user || role !== 'student') {
      setLiveAlertSession(null);
      seenLiveStatusRef.current.clear();
      initialLiveLoadDoneRef.current = false;
      return;
    }

    const playSoftChime = () => {
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const now = ctx.currentTime;
        const freqs = [523.25, 659.25];
        freqs.forEach((f, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, now + idx * 0.14);
          gain.gain.setValueAtTime(0.06, now + idx * 0.14);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.14 + 0.35);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.14);
          osc.stop(now + idx * 0.14 + 0.36);
        });
      } catch {
        // autoplay policy may block audio before interaction
      }
    };

    const unsub = liveSessionService.subscribeToSessions((list) => {
      let newlyStarted: LiveSession | null = null;

      for (const s of list) {
        const prev = seenLiveStatusRef.current.get(s.id);
        if (s.status === 'live' && prev !== 'live' && initialLiveLoadDoneRef.current) {
          newlyStarted = s;
        }
        seenLiveStatusRef.current.set(s.id, s.status);
      }

      if (newlyStarted) {
        playSoftChime();
      }

      initialLiveLoadDoneRef.current = true;

      const activeLive = list.find(
        s => s.status === 'live' && s.teacherId !== user.uid && !dismissedLiveIds.has(s.id)
      );
      setLiveAlertSession(activeLive || null);
    });

    return () => unsub();
  }, [user, role, dismissedLiveIds]);

  const handleNavigate = (tab: string, sessionId?: string) => {
    if (sessionId) {
      setPendingLiveSessionId(sessionId);
    }
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCourse = (courseId: string) => {
    setSelectedCourseId(courseId);
    setCurrentTab('course-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLesson = (courseId: string, lessonId: string) => {
    setSelectedCourseId(courseId);
    setSelectedLessonId(lessonId);
    setCurrentTab('lesson-viewer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartTest = (testId: string) => {
    setActiveTestId(testId);
    setCurrentTab('test-runner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlayGame = (gameId: string) => {
    setActiveGameId(gameId);
    setCurrentTab('game-player');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#080D1A] text-slate-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-9 h-9 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-semibold text-slate-400">
            {t('NextGen English yuklanmoqda...', 'Loading NextGen English Academy...')}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080D1A] text-slate-100 flex flex-col font-sans selection:bg-sky-500 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar
        currentTab={currentTab}
        onNavigate={handleNavigate}
        unreadNotificationsCount={unreadNotificationsCount}
        onOpenNotifications={() => setNotifDrawerOpen(true)}
        onOpenAuth={(mode = 'login') => {
          setAuthModalMode(mode);
          setAuthDefaultRole('student');
          setAuthModalOpen(true);
        }}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        
        {/* Left Navigation Sidebar */}
        <Sidebar
          currentTab={currentTab}
          onNavigate={handleNavigate}
          isOpen={sidebarOpen}
          onCloseMobile={() => setSidebarOpen(false)}
          onOpenAuth={(mode = 'login') => {
            setAuthModalMode(mode);
            setAuthDefaultRole('student');
            setAuthModalOpen(true);
          }}
        />

        {/* Main Content Viewport */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          
          {/* TAB: DASHBOARD (Guest or Role-based) */}
          {currentTab === 'dashboard' && (
            <>
              {!user && (
                <GuestLanding
                  onOpenAuth={(mode = 'login', defaultRole = 'student') => {
                    setAuthModalMode(mode);
                    setAuthDefaultRole(defaultRole);
                    setAuthModalOpen(true);
                  }}
                  onNavigate={handleNavigate}
                  onSelectCourse={handleSelectCourse}
                />
              )}
              {user && role === 'admin' && (
                <AdminDashboard
                  onNavigate={handleNavigate}
                  onSelectCourse={handleSelectCourse}
                />
              )}
              {user && role === 'teacher' && (
                <TeacherDashboard
                  onNavigate={handleNavigate}
                  onSelectCourse={handleSelectCourse}
                />
              )}
              {user && role === 'student' && (
                <StudentDashboard
                  onNavigate={handleNavigate}
                  onSelectCourse={handleSelectCourse}
                  onOpenLesson={handleOpenLesson}
                />
              )}
            </>
          )}

          {/* TAB: SYNCHRONOUS LEARNING (LIVE CLASSROOMS) */}
          {currentTab === 'live-sessions' && (
            <LiveClassroomHub
              initialSessionId={pendingLiveSessionId}
              initialRoomCode={pendingRoomCode}
              onConsumeInitialSession={() => {
                setPendingLiveSessionId(null);
                setPendingRoomCode(null);
              }}
              onOpenAuth={(mode = 'login', defaultRole = 'student') => {
                setAuthModalMode(mode);
                setAuthDefaultRole(defaultRole);
                setAuthModalOpen(true);
              }}
            />
          )}

          {/* TAB: ENGLISH LEARNING CENTER */}
          {currentTab === 'english-center' && (
            <EnglishCenterHome />
          )}

          {/* TAB: COURSE CATALOG */}
          {currentTab === 'catalog' && (
            <CourseCatalog
              courses={courses}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onSelectCourse={handleSelectCourse}
              onNavigate={handleNavigate}
            />
          )}

          {/* TAB: MY COURSES */}
          {currentTab === 'my-courses' && (
            !user ? (
              <div className="p-8 text-center max-w-md mx-auto my-12 bg-[#0F172A] border border-slate-800 rounded-3xl space-y-4">
                <h3 className="font-editorial text-xl font-bold text-white">
                  {t('Mening Kurslarim', 'My Enrolled Tracks')}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {t(
                    "O'zingiz a'zo bo'lgan yoki yaratgan kurslaringizni ko'rish uchun profilingizga kiring.",
                    'Sign in to view your enrolled CEFR tracks or syllabi you teach.'
                  )}
                </p>
                <button
                  onClick={() => {
                    setAuthModalMode('login');
                    setAuthModalOpen(true);
                  }}
                  className="px-6 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-bold transition"
                >
                  {t('Tizimga Kirish', 'Sign In')}
                </button>
              </div>
            ) : (
              <CourseCatalog
                courses={role === 'teacher' ? courses.filter(c => isCourseOwnedByUser(user, c)) : courses}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                onSelectCourse={handleSelectCourse}
                onNavigate={handleNavigate}
              />
            )
          )}

          {/* TAB: COURSE DETAIL */}
          {currentTab === 'course-detail' && selectedCourseId && (
            <CourseDetail
              courseId={selectedCourseId}
              onBack={() => setCurrentTab('catalog')}
              onOpenLesson={handleOpenLesson}
              onNavigate={handleNavigate}
              onOpenAuth={(mode = 'login') => {
                setAuthModalMode(mode);
                setAuthModalOpen(true);
              }}
            />
          )}

          {/* TAB: LESSON VIEWER (15-Part Curriculum) */}
          {currentTab === 'lesson-viewer' && selectedCourseId && selectedLessonId && (
            <LessonViewer
              courseId={selectedCourseId}
              lessonId={selectedLessonId}
              onBack={() => setCurrentTab('course-detail')}
              onOpenTest={handleStartTest}
              onOpenGame={handlePlayGame}
            />
          )}

          {/* TAB: CREATE COURSE */}
          {currentTab === 'create-course' && (
            (!user || role === 'student') ? (
              <div className="p-8 text-center max-w-md mx-auto my-12 bg-[#0F172A] border border-slate-800 rounded-3xl space-y-4">
                <h3 className="font-editorial text-xl font-bold text-white">
                  {t('Yangi Kurs Yaratish', 'Author New Course')}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {t(
                    "Ushbu bo'lim faqat o'qituvchilar va administratorlar uchun mo'ljallangan.",
                    'Curriculum authoring is restricted to Academy instructors and administrators.'
                  )}
                </p>
                <button
                  onClick={() => handleNavigate('dashboard')}
                  className="px-5 py-2.5 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-bold transition"
                >
                  {t('Bosh sahifaga qaytish', 'Back to Academy Home')}
                </button>
              </div>
            ) : (
              <CourseCreator
                onBack={() => setCurrentTab('dashboard')}
                onCourseCreated={(id) => {
                  lmsService.getCourses().then(list => setCourses(list));
                  handleSelectCourse(id);
                }}
              />
            )
          )}

          {/* TAB: TEST CENTER */}
          {currentTab === 'tests' && (
            <TestCenter
              onStartTest={handleStartTest}
              onNavigate={handleNavigate}
            />
          )}

          {/* TAB: TEST RUNNER */}
          {currentTab === 'test-runner' && activeTestId && (
            <TestRunner
              testId={activeTestId}
              onBack={() => setCurrentTab('tests')}
            />
          )}

          {/* TAB: CREATE TEST (AI-Powered) */}
          {currentTab === 'create-test' && (
            <TestCreator
              onBack={() => setCurrentTab('tests')}
              onTestCreated={(id) => {
                handleStartTest(id);
              }}
            />
          )}

          {/* TAB: GAMES CENTER (14 Games) */}
          {currentTab === 'games' && (
            <GamesCenter
              onPlayGame={handlePlayGame}
            />
          )}

          {/* TAB: GAME PLAYER */}
          {currentTab === 'game-player' && activeGameId && (
            <GamePlayer
              gameId={activeGameId}
              onBack={() => setCurrentTab('games')}
            />
          )}

          {/* TAB: ASSIGNMENTS & HOMEWORK */}
          {currentTab === 'assignments' && (
            <AssignmentsCenter />
          )}

          {/* TAB: RESULTS & LEARNING ANALYTICS */}
          {currentTab === 'results' && (
            <ResultsMonitoring />
          )}

          {/* TAB: INVITATIONS */}
          {currentTab === 'invitations' && (
            <InvitationsManager onNavigate={handleNavigate} />
          )}

          {/* TAB: PRIVATE CHAT */}
          {currentTab === 'chat' && (
            <ChatCenter />
          )}

          {/* TAB: PROFILE & SETTINGS */}
          {currentTab === 'profile' && (
            user ? (
              <ProfileSettings onAccountDeleted={() => setCurrentTab('dashboard')} />
            ) : (
              <GuestLanding
                onOpenAuth={(mode = 'login', defaultRole = 'student') => {
                  setAuthModalMode(mode);
                  setAuthDefaultRole(defaultRole);
                  setAuthModalOpen(true);
                }}
                onNavigate={handleNavigate}
                onSelectCourse={handleSelectCourse}
              />
            )
          )}

          {/* TAB: ADMIN PANEL */}
          {currentTab === 'admin-panel' && (
            isAdmin ? (
              <AdminDashboard
                onNavigate={handleNavigate}
                onSelectCourse={handleSelectCourse}
              />
            ) : (
              <div className="max-w-xl mx-auto my-12 p-8 rounded-3xl bg-[#0F172A] border border-rose-500/30 text-center space-y-4 shadow-2xl">
                <h2 className="font-editorial text-2xl font-bold text-white">
                  {t('Kirish Taqiqlangan', 'Restricted Access')}
                </h2>
                <p className="text-xs sm:text-sm text-slate-400">
                  {t(
                    'Administrator boshqaruv paneli faqat platforma yaratuvchisi uchun ochiq.',
                    'The Chancellor administration console is reserved strictly for the academy creator.'
                  )}
                </p>
                <button
                  onClick={() => handleNavigate('dashboard')}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white transition"
                >
                  {t('Bosh sahifaga qaytish', 'Back to Academy Home')}
                </button>
              </div>
            )
          )}

        </main>
      </div>

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        defaultMode={authModalMode}
        defaultRole={authDefaultRole}
        onClose={() => setAuthModalOpen(false)}
      />

      {/* Notifications Drawer */}
      <NotificationDrawer
        isOpen={notifDrawerOpen}
        onClose={() => setNotifDrawerOpen(false)}
        notifications={notifications}
        onNavigate={handleNavigate}
      />

      {/* Live Class Started Floating Alert Banner for Students */}
      {user && role === 'student' && liveAlertSession && currentTab !== 'live-sessions' && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-sm rounded-2xl bg-[#0F172A]/95 backdrop-blur-md border border-emerald-500/50 shadow-2xl p-4 space-y-3 animate-in fade-in slide-in-from-bottom-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center flex-shrink-0">
                <Video className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{t('JONLI DARS BOSHLANDI', 'LIVE CLASS IN SESSION')}</span>
                </div>
                <p className="text-xs text-slate-400 font-mono">{liveAlertSession.roomCode}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                setDismissedLiveIds(prev => {
                  const next = new Set(prev);
                  next.add(liveAlertSession.id);
                  return next;
                })
              }
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              aria-label={t('Yopish', 'Dismiss')}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-1">
            <h4 className="text-sm font-bold text-white leading-snug">{liveAlertSession.title}</h4>
            <p className="text-xs text-slate-300">
              {t('Ustoz', 'Instructor')} {liveAlertSession.teacherName} · {liveAlertSession.courseTitle}
            </p>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setDismissedLiveIds(prev => {
                  const next = new Set(prev);
                  next.add(liveAlertSession.id);
                  return next;
                });
                const matchingNotif = notifications.find(n => n.sessionId === liveAlertSession.id && !n.read);
                if (matchingNotif) {
                  void lmsService.markNotificationAsRead(matchingNotif.id);
                }
                handleNavigate('live-sessions', liveAlertSession.id);
              }}
              className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors flex items-center justify-center gap-1.5"
            >
              <span>{t('Darsga kirish', 'Join Live Room')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <MainApp />
      </AuthProvider>
    </LanguageProvider>
  );
}
