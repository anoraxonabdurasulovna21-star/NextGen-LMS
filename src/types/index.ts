export type UserRole = 'admin' | 'teacher' | 'student';

export interface UserProfile {
  uid: string;
  email: string;
  username: string;
  displayName: string;
  role: UserRole;
  active: boolean;
  createdAt: string;
  avatarUrl?: string;
  bio?: string;
  password?: string;
  invitedByTeacherId?: string;
  invitedByTeacherName?: string;
  assignedCourseId?: string;
  assignedCourseTitle?: string;
}

export interface LessonExample {
  title: string;
  scenario: string;
  solution: string;
  codeOrFormula?: string;
}

export interface LessonConcept {
  term: string;
  definition: string;
}

export interface LessonVideoPhrase {
  korean: string;
  pronunciation: string;
  meaningUz: string;
}

export interface LessonVideo {
  title: string;
  videoUrl: string;
  watchUrl?: string;
  durationMinutes: number;
  instructorNoteUz: string;
  keyPhrases?: LessonVideoPhrase[];
  transcript?: string;
}

export interface Lesson {
  id: string;
  title: string;
  order: number;
  durationMinutes: number;
  goals: string[];
  theory: string;
  concepts: LessonConcept[];
  stepByStep: string[];
  examples: LessonExample[];
  practicalExercises: string[];
  keyTakeaways: string[];
  completionCriteria: string;
  quizId?: string;
  gameType?: string;
  assignmentId?: string;
  videoLesson?: LessonVideo;
}

export interface Module {
  id: string;
  title: string;
  order: number;
  description: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  teacherId: string;
  teacherName: string;
  published: boolean;
  enrolledCount: number;
  coverImage: string;
  modules: Module[];
  createdAt: string;
  updatedAt: string;
}

export interface Enrollment {
  id: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseTitle: string;
  progress: number;
  completedLessons: string[];
  enrolledAt: string;
  lastAccessedAt: string;
}

export interface Invitation {
  id: string;
  code: string;
  courseId: string;
  courseTitle: string;
  teacherId: string;
  teacherName?: string;
  recipientEmail: string;
  status: 'sent' | 'accepted' | 'declined' | 'expired' | 'cancelled';
  expiresAt: string;
  createdAt: string;
  studentName?: string;
  studentUsername?: string;
  studentPassword?: string;
  studentUid?: string;
}

export interface CourseRosterStudent {
  key: string;
  courseId: string;
  courseTitle: string;
  studentId?: string;
  studentName: string;
  email: string;
  username?: string;
  password?: string;
  hasIssuedCredentials: boolean;
  joinSource: 'credentials' | 'self_enrolled' | 'invite_code' | 'join_request';
  joinedAt: string;
  progress: number;
  enrollmentId?: string;
  invitationId?: string;
  joinRequestId?: string;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  courseId: string;
  courseTitle: string;
  lessonId?: string;
  teacherId: string;
  maxPoints: number;
  dueDate: string;
  rubric: string;
  createdAt: string;
}

export interface Submission {
  id: string;
  assignmentId: string;
  courseId: string;
  studentId: string;
  studentName: string;
  content: string;
  fileUrl?: string;
  status: 'submitted' | 'graded' | 'needs_revision';
  grade?: number;
  feedback?: string;
  submittedAt: string;
  gradedAt?: string;
}

export type QuestionType = 'single' | 'multiple' | 'true_false' | 'fill_blank' | 'matching' | 'code';

export interface Question {
  id: string;
  type?: QuestionType | string;
  prompt?: string;
  question?: string;
  options?: string[];
  correctAnswer: any; // index, array of indices, boolean, or string
  points?: number;
  explanation?: string;
}

export interface Test {
  id: string;
  title: string;
  description: string;
  courseId: string;
  lessonId?: string;
  teacherId: string;
  timeLimitMinutes: number; // 0 = unlimited
  passingScore: number;
  maxAttempts: number;
  questions: Question[];
  createdAt: string;
}

export interface TestAttempt {
  id: string;
  testId: string;
  testTitle: string;
  courseId: string;
  studentId: string;
  studentName: string;
  score: number;
  maxScore: number;
  percentage: number;
  passed: boolean;
  timeSpentSeconds: number;
  answers: Record<string, any>;
  completedAt: string;
}

export interface GameSession {
  id: string;
  studentId: string;
  studentName: string;
  gameType: string;
  courseCategory: string;
  score: number;
  xpEarned: number;
  accuracy: number;
  completedAt: string;
}

export interface Chat {
  id: string;
  participants: string[];
  participantNames: Record<string, string>;
  lastMessage: string;
  lastMessageAt: string;
  unreadBy: string[];
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  senderName: string;
  text: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'course' | 'assignment' | 'test' | 'chat' | 'live' | 'system';
  read: boolean;
  createdAt: string;
  link?: string;
  sessionId?: string;
  roomCode?: string;
  courseId?: string;
  teacherName?: string;
}

// ==========================================
// ENGLISH LEARNING CENTER SPECIFIC TYPES
// ==========================================

export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B1+' | 'B2' | 'C1';

export type EnglishSkill = 'grammar' | 'vocabulary' | 'listening' | 'reading' | 'writing' | 'speaking';

export interface EnglishSkillScores {
  grammar: number;
  vocabulary: number;
  listening: number;
  reading: number;
  writing: number;
  speaking: number;
  overall: number;
}

export interface EnglishVocabularyWord {
  id?: string;
  word: string;
  phonetic?: string;
  transcription?: string;
  partOfSpeech: string;
  meaningUz?: string;
  translation?: string;
  definitionEn?: string;
  exampleSentence?: string;
  example?: string;
  audioText?: string;
}

export interface EnglishListeningDialogue {
  speaker: string;
  text: string;
}

export interface EnglishListeningSection {
  id: string;
  title: string;
  audioScript: EnglishListeningDialogue[];
  questions: {
    id: string;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
}

export interface EnglishReadingSection {
  id: string;
  title: string;
  level: CEFRLevel;
  passage: string;
  wordCount: number;
  footnotes: { term: string; definition: string }[];
  questions: {
    id: string;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
}

export interface EnglishWritingTask {
  id: string;
  title: string;
  prompt: string;
  minWords: number;
  maxWords: number;
  rubric: {
    taskAchievement: string;
    coherence: string;
    lexicalResource: string;
    grammaticalAccuracy: string;
  };
}

export interface EnglishSpeakingTask {
  id: string;
  topic: string;
  prompt: string;
  prepTimeSeconds: number;
  speakTimeSeconds: number;
  criteria: string[];
  sampleAnswerText?: string;
}

export interface EnglishVideoLesson {
  title: string;
  videoUrl: string;
  durationMinutes: number;
  explanationUz: string;
  transcriptEn: string;
  subtitlesEn?: string;
  questions: {
    id: string;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
}

export type EnglishExerciseType = string;

export interface EnglishExercise {
  id: string;
  type: EnglishExerciseType;
  prompt?: string;
  instruction?: string;
  question?: string;
  sentence?: string;
  statement?: string;
  words?: string[];
  pairs?: { left: string; right: string }[];
  items?: string[];
  correctOrder?: string[];
  sentenceUz?: string;
  incorrectSentence?: string;
  correctedSentence?: string;
  dialogueSnippet?: string;
  jumbledText?: string;
  isTrue?: boolean;
  options?: string[];
  correctAnswer?: any;
  correctSentence?: string;
  explanation?: string;
  matchingPairs?: { left: string; right: string }[];
  points?: number;
}

export interface EnglishGrammarRule {
  rule?: string;
  title?: string;
  formula: string;
  explanationUz?: string;
  explanation?: string;
  examples: any[];
  commonMistakes?: string[];
}

export interface EnglishGamification {
  xp?: number;
  xpReward?: number;
  badgeName?: string;
  badgeIcon?: string;
  badgeUnlocked?: string;
  achievementDescription?: string;
  streakBonus?: number | boolean;
  levelProgressPercentage?: number;
  badgeAwarded?: string;
}

export interface EnglishHomework {
  id?: string;
  title?: string;
  taskTitle?: string;
  instructions?: string;
  instructionsUz?: string;
  dueDateOffsetDays?: number;
  tasks?: string[];
  submissionType?: string;
  gradingCriteria?: string[];
  allowFileUpload?: boolean;
  allowAudioUpload?: boolean;
  minWords?: number;
  maxWords?: number;
}

// 15-Part Comprehensive English Lesson
export interface EnglishLesson {
  id: string;
  order: number;
  moduleId?: string;
  moduleTitle?: string;
  level?: CEFRLevel;
  title: string;
  description?: string;
  objectives?: string[];
  learningOutcomes?: string[];
  estimatedMinutes?: number;
  introduction?: {
    description: string;
    objectives: string[];
    learningOutcomes: string[];
  };
  videoLesson?: any;
  explanation?: string;
  detailedTheory?: any;
  theory?: any;
  examples: any[];
  vocabulary: EnglishVocabularyWord[];
  listeningActivity?: any;
  listening?: any;
  listeningDialogue?: any;
  readingActivity?: any;
  reading?: any;
  readingText?: any;
  speakingTask?: any;
  speaking?: any;
  speakingPractice?: any;
  writingTask?: any;
  writing?: any;
  writingAssignment?: any;
  interactiveExercises?: any[];
  practice?: any[];
  interactivePractice?: any[];
  teacherReview?: any;
  lessonCompletion?: any;
  completion?: any;
  gamification?: EnglishGamification;
  finalQuiz?: any;
  quiz?: any;
  homework?: EnglishHomework;
  grammarRules?: any[];
}

export interface StudentLearningProgress {
  id?: string;
  studentId: string;
  courseId: string;
  completedLessonIds: string[];
  currentLessonId: string;
  overallProgress?: number;
  totalXp: number;
  streakDays: number;
  earnedBadges?: { id: string; name: string; icon: string; earnedAt: string }[];
  unlockedBadges?: string[];
  quizScores: Record<string, number>;
  examScores?: Record<string, number>;
  lastAccessedAt?: string;
  lastStudiedDate?: string;
}

export interface EnglishModule {
  id: string;
  order: number;
  title: string;
  level?: string;
  description: string;
  lessons: EnglishLesson[];
  finalExam?: any;
}

export interface EnglishCourse {
  id: string;
  title: string;
  description: string;
  level: CEFRLevel;
  coverImage: string;
  teacherId: string;
  teacherName: string;
  startDate: string;
  endDate: string;
  capacity: number;
  enrolledCount: number;
  durationWeeks: number;
  lessonsCount: number;
  courseCode: string; // Unique code e.g. ENG-A1-8842
  status: 'active' | 'draft' | 'completed';
  modules: EnglishModule[];
  createdAt: string;
  updatedAt: string;
  isEnglishCenter: true;
}

export type EnglishTaskType = 
  | 'multiple_choice' 
  | 'fill_blank' 
  | 'sentence_building' 
  | 'translation' 
  | 'reading' 
  | 'listening' 
  | 'writing' 
  | 'speaking' 
  | 'vocabulary' 
  | 'grammar';

export interface CorrectionItem {
  id?: string;
  original: string;
  corrected: string;
  explanation: string;
  rule?: string;
}

export interface EnglishSubmission {
  id: string;
  courseId: string;
  courseTitle: string;
  level: CEFRLevel;
  lessonId: string;
  lessonTitle: string;
  studentId: string;
  studentName: string;
  studentEmail?: string;
  taskType: EnglishTaskType;
  title: string;
  taskTitle?: string;
  studentAnswer: string;
  studentContent?: string;
  audioUrl?: string;
  submittedAt: string;
  status: 'pending' | 'graded' | 'needs_revision' | 'late';
  score?: number;
  maxScore: number;
  corrections: CorrectionItem[];
  highlightedAnswers?: string[];
  teacherFeedback?: string;
  gradedAt?: string;
  gradedBy?: string;
  needsRedo?: boolean;
}

export interface CourseJoinRequest {
  id: string;
  courseId: string;
  courseTitle: string;
  courseCode: string;
  teacherId: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  status: 'pending' | 'approved' | 'rejected';
  method: 'link' | 'code' | 'catalog';
  requestedAt: string;
  reviewedAt?: string;
}

// ==========================================
// SYNCHRONOUS LEARNING (LIVE CLASSROOM) TYPES
// ==========================================

export type LiveSessionStatus = 'scheduled' | 'live' | 'ended';
export type LiveSessionType = 'lecture' | 'practice' | 'qa' | 'exam_prep';

export interface LiveSession {
  id: string;
  roomCode: string;
  title: string;
  description: string;
  agenda: string[];
  completedAgendaIndices?: number[];
  courseId: string;
  courseTitle: string;
  teacherId: string;
  teacherName: string;
  status: LiveSessionStatus;
  sessionType: LiveSessionType;
  scheduledAt: string;
  durationMinutes: number;
  startedAt?: string;
  endedAt?: string;
  externalMeetingUrl?: string;
  liveNotes: string;
  pinnedMessage?: string;
  allowStudentDraw: boolean;
  allowStudentAudio: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface LiveParticipant {
  uid: string;
  displayName: string;
  role: UserRole;
  isOnline: boolean;
  handRaised: boolean;
  handRaisedAt?: string;
  micEnabled: boolean;
  camEnabled: boolean;
  spotlighted?: boolean;
  joinedAt: string;
  lastSeenAt: string;
}

export interface LiveChatMessage {
  id: string;
  sessionId: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  text: string;
  createdAt: string;
}

export interface LivePoll {
  id: string;
  sessionId: string;
  question: string;
  options: string[];
  votes: Record<string, number>;
  createdBy: string;
  isOpen: boolean;
  createdAt: string;
}

export interface BoardPoint {
  x: number;
  y: number;
}

export type BoardToolType = 'pen' | 'highlighter' | 'line' | 'rect' | 'text' | 'eraser';

export interface BoardStroke {
  id: string;
  sessionId: string;
  authorId: string;
  authorName: string;
  tool: BoardToolType;
  color: string;
  size: number;
  points: BoardPoint[];
  text?: string;
  createdAt: string;
}

export interface LiveSignal {
  id: string;
  sessionId: string;
  fromUid: string;
  toUid: string;
  type: 'offer' | 'answer' | 'candidate' | 'ready';
  payload: string;
  createdAt: string;
}
