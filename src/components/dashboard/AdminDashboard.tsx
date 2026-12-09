import React, { useState, useEffect } from 'react';
import {
  Users,
  GraduationCap,
  BookOpen,
  CheckCircle2,
  ShieldCheck,
  Search,
  Plus,
  Key,
  ArrowRight
} from 'lucide-react';
import { lmsService } from '../../services/lmsService';
import { useAuth, isCreatorAdminEmail, SUPER_ADMIN_EMAIL } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { UserProfile, Course, UserRole } from '../../types';

interface AdminDashboardProps {
  onNavigate: (tab: string) => void;
  onSelectCourse?: (courseId: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigate }) => {
  const { isAdmin, profile } = useAuth();
  const { t } = useLanguage();
  const hasCreatorAccess = isAdmin && isCreatorAdminEmail(profile?.email);

  const [users, setUsers] = useState<UserProfile[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [submissionsCount, setSubmissionsCount] = useState(0);
  const [testAttemptsCount, setTestAttemptsCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'teacher' | 'student' | 'admin'>('all');
  const [updatingUserId, setUpdatingUserId] = useState<string | null>(null);

  useEffect(() => {
    if (hasCreatorAccess) {
      loadData();
    } else {
      setLoading(false);
    }
  }, [hasCreatorAccess]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [uList, cList, sList, tList] = await Promise.all([
        lmsService.getAllUsers(),
        lmsService.getCourses(),
        lmsService.getSubmissions(),
        lmsService.getAllTestAttempts()
      ]);
      setUsers(uList);
      setCourses(cList);
      setSubmissionsCount(sList.length);
      setTestAttemptsCount(tList.length);
    } catch (e) {
      console.error('Admin data load error:', e);
    } finally {
      setLoading(false);
    }
  };

  const teachersCount = users.filter(u => u.role === 'teacher').length;
  const studentsCount = users.filter(u => u.role === 'student').length;
  const totalEnrollments = courses.reduce((acc, c) => acc + (c.enrolledCount || 0), 0);

  const filteredUsers = users.filter(u => {
    const matchSearch =
      u.displayName.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.username.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'all' || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const handleToggleActive = async (u: UserProfile) => {
    if (isCreatorAdminEmail(u.email)) return;
    setUpdatingUserId(u.uid);
    try {
      await lmsService.toggleUserActive(u.uid, !u.active);
      setUsers(users.map(item => (item.uid === u.uid ? { ...item, active: !item.active } : item)));
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingUserId(null);
    }
  };

  const handleRoleChange = async (u: UserProfile, newRole: UserRole) => {
    if (isCreatorAdminEmail(u.email) || newRole === 'admin') return;
    setUpdatingUserId(u.uid);
    try {
      await lmsService.updateUserRole(u.uid, newRole);
      setUsers(users.map(item => (item.uid === u.uid ? { ...item, role: newRole } : item)));
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingUserId(null);
    }
  };

  if (!hasCreatorAccess) {
    return (
      <div className="max-w-xl mx-auto my-12 p-8 rounded-3xl bg-[#0F172A] border border-rose-500/30 text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-rose-400 flex items-center justify-center mx-auto">
          <ShieldCheck className="w-7 h-7" />
        </div>
        <h2 className="font-editorial text-2xl font-bold text-white">
          {t('Kirish Taqiqlangan', 'Restricted Access')}
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          {t('Administrator boshqaruv paneliga faqat platforma yaratuvchisi', 'This Chancellor console is restricted strictly to the academy creator')}{' '}
          (<span className="text-rose-300 font-mono font-semibold">{SUPER_ADMIN_EMAIL}</span>)
          {t(' kirishi mumkin.', '.')}
        </p>
        <button
          onClick={() => onNavigate('dashboard')}
          className="px-5 py-2.5 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white transition"
        >
          {t('Bosh sahifaga qaytish', 'Back to Academy Home')}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-7 animate-in fade-in max-w-6xl mx-auto pb-8">
      {/* Chancellor Console Header */}
      <div className="rounded-3xl bg-[#0F172A] border border-rose-500/25 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-rose-400 mb-1.5 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            {t('Administrator Boshqaruv Markazi · Creator Console', 'Chancellor Administration Console · Protected')}
          </p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {t('Platforma Boshqaruvi va Nazorat', 'Academy Governance & Directory')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            {t(
              "Foydalanuvchilar, o'qituvchilar, kurslar, baholar va tizim xavfsizligini to'liq nazorat qiling.",
              'Supervise faculty roles, student accounts, syllabus publishing, and platform security.'
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => onNavigate('create-course')}
            className="px-4 py-2.5 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl flex items-center gap-1.5 transition-colors"
          >
            <Plus className="w-4 h-4" /> {t('Yangi Kurs', 'New Syllabus')}
          </button>
          <button
            onClick={() => onNavigate('invitations')}
            className="px-4 py-2.5 text-xs font-bold text-sky-300 bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 rounded-xl flex items-center gap-1.5 transition-colors"
          >
            <Key className="w-3.5 h-3.5" /> {t("O'quvchiga Login & Parol", 'Provision Credentials')}
          </button>
        </div>
      </div>

      {/* Quick Action Strip: Student Credentials */}
      <div
        onClick={() => onNavigate('invitations')}
        className="cursor-pointer group p-5 sm:p-6 rounded-2xl bg-[#0F172A] border border-amber-500/25 hover:border-amber-400/50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center flex-shrink-0">
            <Key className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-bold text-white group-hover:text-amber-200 transition-colors">
              {t("O'quvchiga Login va Parol Berish Bo'limi", 'Registrar Desk: Student Login & Password Issuance')}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5 max-w-2xl">
              {t(
                "O'zingiz yaratgan kurslarga o'quvchi qo'shish uchun shaxsiy login va parol yarating yoki avtomatik generatsiya qiling.",
                'Create custom or auto-generated student usernames and passwords for your authored courses.'
              )}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onNavigate('invitations');
          }}
          className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold flex items-center gap-1.5 self-start sm:self-center flex-shrink-0 transition-colors"
        >
          {t('Login & Parol Yaratish', 'Open Registrar Desk')} <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* 4 KPI Stat Tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-[#0F172A] border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400">{t('Jami Foydalanuvchilar', 'Total Members')}</span>
            <Users className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-2xl font-bold text-white tabular-nums">{users.length}</div>
          <div className="text-[11px] text-slate-400 mt-1 tabular-nums">
            {teachersCount} {t("o'qituvchi", 'instructors')} · {studentsCount} {t("o'quvchi", 'scholars')}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#0F172A] border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400">{t('Faol Kurslar', 'Active Syllabi')}</span>
            <BookOpen className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-white tabular-nums">{courses.length}</div>
          <div className="text-[11px] text-slate-400 mt-1 tabular-nums">
            {courses.filter(c => c.published).length} {t('tasi nashr qilingan', 'published')}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#0F172A] border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400">{t("Kurs A'zoliklari", 'Enrollments')}</span>
            <GraduationCap className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-white tabular-nums">{totalEnrollments}</div>
          <div className="text-[11px] text-slate-400 mt-1">{t('Jami kursga yozilishlar', 'Across academy tracks')}</div>
        </div>

        <div className="p-5 rounded-2xl bg-[#0F172A] border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400">{t('Test & Topshiriqlar', 'Evaluations')}</span>
            <CheckCircle2 className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-2xl font-bold text-white tabular-nums">{submissionsCount + testAttemptsCount}</div>
          <div className="text-[11px] text-slate-400 mt-1 tabular-nums">
            {testAttemptsCount} {t('test', 'exams')} · {submissionsCount} {t('vazifa', 'essays')}
          </div>
        </div>
      </div>

      {/* User Directory Table */}
      <div className="bg-[#0F172A] rounded-3xl border border-slate-800 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="font-editorial text-lg font-bold text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-rose-400" />
              {t('Foydalanuvchilarni Boshqarish', 'Academy Member Directory')}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {t("O'qituvchilar va o'quvchilar ro'yxati, rollar va hisob holati", 'Inspect roles, activation state, and join dates')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={t('Foydalanuvchini qidirish...', 'Search directory...')}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-xs bg-slate-900 text-white rounded-xl border border-slate-800 focus:border-amber-500/60 focus:outline-none w-48 sm:w-60"
              />
            </div>

            <div className="flex bg-slate-900 rounded-xl p-0.5 border border-slate-800 text-[11px] font-semibold">
              <button
                onClick={() => setRoleFilter('all')}
                className={`px-2.5 py-1 rounded-lg transition-colors ${
                  roleFilter === 'all' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {t('Hammasi', 'All')}
              </button>
              <button
                onClick={() => setRoleFilter('teacher')}
                className={`px-2.5 py-1 rounded-lg transition-colors tabular-nums ${
                  roleFilter === 'teacher' ? 'bg-amber-400 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                {t("O'qituvchilar", 'Instructors')} ({teachersCount})
              </button>
              <button
                onClick={() => setRoleFilter('student')}
                className={`px-2.5 py-1 rounded-lg transition-colors tabular-nums ${
                  roleFilter === 'student' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {t("O'quvchilar", 'Scholars')} ({studentsCount})
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="text-[11px] uppercase tracking-wider text-slate-400 bg-slate-900/70 border-y border-slate-800">
              <tr>
                <th className="py-3 px-4">{t('Foydalanuvchi', 'Member')}</th>
                <th className="py-3 px-4">{t('Rol', 'Role')}</th>
                <th className="py-3 px-4">{t('Holat', 'Status')}</th>
                <th className="py-3 px-4">{t("Ro'yxatdan o'tgan", 'Joined')}</th>
                <th className="py-3 px-4 text-right">{t('Amallar', 'Actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-400">
                    {t('Yuklanmoqda...', 'Loading member directory...')}
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-500">
                    {t('Foydalanuvchi topilmadi.', 'No matching members found.')}
                  </td>
                </tr>
              ) : (
                filteredUsers.map(u => (
                  <tr key={u.uid} className="hover:bg-slate-900/40 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={u.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${u.displayName}`}
                          alt={u.displayName}
                          className="w-8 h-8 rounded-xl bg-slate-800 object-cover"
                        />
                        <div>
                          <p className="font-bold text-white">{u.displayName}</p>
                          <p className="text-[11px] text-slate-400">
                            @{u.username} · {u.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      {isCreatorAdminEmail(u.email) ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold bg-rose-500/15 text-rose-300 border border-rose-500/40">
                          <ShieldCheck className="w-3.5 h-3.5 text-rose-400" /> {t('Bosh Admin (Yaratuvchi)', 'Creator Admin')}
                        </span>
                      ) : (
                        <select
                          value={u.role === 'admin' ? 'student' : u.role}
                          disabled={updatingUserId === u.uid}
                          onChange={(e) => handleRoleChange(u, e.target.value as UserRole)}
                          className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-900 border ${
                            u.role === 'teacher'
                              ? 'text-amber-300 border-amber-500/35'
                              : 'text-sky-300 border-sky-500/35'
                          } focus:outline-none`}
                        >
                          <option value="student">{t("O'quvchi", 'Scholar')}</option>
                          <option value="teacher">{t("O'qituvchi", 'Instructor')}</option>
                        </select>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`text-[11px] font-semibold ${
                          u.active ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {u.active ? t('Faol', 'Active') : t('Faolsiz', 'Suspended')}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-slate-400 text-[11px] tabular-nums">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      {!isCreatorAdminEmail(u.email) && (
                        <button
                          onClick={() => handleToggleActive(u)}
                          disabled={updatingUserId === u.uid}
                          className={`px-3 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                            u.active
                              ? 'bg-rose-500/10 text-rose-300 hover:bg-rose-500/20 border border-rose-500/30'
                              : 'bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 border border-emerald-500/30'
                          }`}
                        >
                          {u.active ? t('Faolsizlantirish', 'Suspend') : t('Faollashtirish', 'Activate')}
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
