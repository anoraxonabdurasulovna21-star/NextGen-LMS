import React, { useState, useEffect } from 'react';
import {
  UserPlus,
  Copy,
  Check,
  CheckCircle2,
  AlertCircle,
  Link,
  Key,
  PlusCircle,
  BookOpen
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { lmsService, isCourseOwnedByUser } from '../../services/lmsService';
import {
  englishService,
  isEnglishCenterManagedCourse,
  isMarjonaProfile
} from '../../services/englishService';
import { Invitation } from '../../types';
import {
  StudentCredentialProvisioner,
  ProvisionableCourse
} from './StudentCredentialProvisioner';

interface InvitationsManagerProps {
  onNavigate?: (tab: string) => void;
}

export const InvitationsManager: React.FC<InvitationsManagerProps> = ({ onNavigate }) => {
  const { user, profile, isTeacher, isAdmin } = useAuth();
  const { t, lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<'credentials' | 'codes'>('credentials');
  const [myCourses, setMyCourses] = useState<ProvisionableCourse[]>([]);
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [validityDays, setValidityDays] = useState(7);
  const [creating, setCreating] = useState(false);

  const [redeemCode, setRedeemCode] = useState('');
  const [redeemStatus, setRedeemStatus] = useState<{ success: boolean; message: string } | null>(null);
  const [redeeming, setRedeeming] = useState(false);

  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, [user?.uid]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [stdList, engList] = await Promise.all([
        lmsService.getCourses(),
        englishService.getCourses()
      ]);

      const isMarjona = isMarjonaProfile({
        displayName: profile?.displayName,
        username: profile?.username,
        email: user?.email
      });

      // Strictly filter to courses created by the currently logged-in teacher / Marjona A1-C1 & Korean
      const ownedStd: ProvisionableCourse[] = stdList
        .filter(c => isCourseOwnedByUser(user, c))
        .map(c => ({ id: c.id, title: c.title }));

      const ownedEng: ProvisionableCourse[] = engList
        .filter(c => user?.uid && (c.teacherId === user.uid || (isMarjona && isEnglishCenterManagedCourse(c))))
        .map(c => ({ id: c.id, title: c.title, badge: `English ${c.level}` }));

      const combined = [...ownedStd, ...ownedEng];
      setMyCourses(combined);

      if (combined.length > 0 && !combined.some(c => c.id === selectedCourseId)) {
        setSelectedCourseId(combined[0].id);
      }

      if (user) {
        const invList = await lmsService.getInvitationsByTeacher(user.uid);
        setInvitations(invList);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateInvitation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !selectedCourseId || !recipientEmail.trim()) return;

    const courseObj = myCourses.find(c => c.id === selectedCourseId);
    if (!courseObj) return;

    setCreating(true);
    try {
      const newInv = await lmsService.createInvitation(
        selectedCourseId,
        courseObj.title,
        user.uid,
        recipientEmail.trim(),
        validityDays
      );
      setInvitations(prev => [newInv, ...prev]);
      setRecipientEmail('');
    } catch (e) {
      console.error(e);
    } finally {
      setCreating(false);
    }
  };

  const handleCancelInvitation = async (invId: string) => {
    try {
      await lmsService.updateInvitationStatus(invId, 'cancelled');
      setInvitations(prev => prev.map(i => (i.id === invId ? { ...i, status: 'cancelled' } : i)));
    } catch (e) {
      console.error(e);
    }
  };

  const handleRedeemCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !redeemCode.trim()) return;

    setRedeeming(true);
    setRedeemStatus(null);
    try {
      const res = await lmsService.acceptInvitationByCode(
        redeemCode.trim(),
        user.uid,
        profile?.displayName || t("O'quvchi", 'Scholar')
      );
      setRedeemStatus(res);
      if (res.success) setRedeemCode('');
    } catch (err: any) {
      setRedeemStatus({
        success: false,
        message: err.message || t('Xatolik yuz berdi', 'An error occurred')
      });
    } finally {
      setRedeeming(false);
    }
  };

  const copyToClipboard = (text: string, fieldKey: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldKey);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const myCourseIds = new Set(myCourses.map(c => c.id));
  const codeInvitations = invitations.filter(i => !i.studentUsername && myCourseIds.has(i.courseId));

  return (
    <div className="space-y-8 animate-in fade-in max-w-5xl mx-auto">
      {/* Registrar Admissions Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-[#0F172A] border border-amber-900/40 p-6 sm:p-8 shadow-xl">
        <div className="max-w-3xl space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-400">
            <UserPlus className="w-3.5 h-3.5" />
            <span>{t("Qabul Bo'limi · Mualliflik Kurslari Uchun Taklif Tizimi", 'Registrar & Admissions Desk')}</span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {t(
              "O'quvchiga Login & Parol Berish va Kursga Biriktirish",
              'Student Credential Desk & Course Admissions'
            )}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {t(
              "Har bir o'qituvchi faqat o'zi yaratgan kurslari uchun o'quvchiga o'zi istagan login va parolni belgilashi yoki tizim orqali avtomatik yaratishi mumkin.",
              'Issue manual or auto-generated scholar credentials and private enrollment codes strictly scoped to courses you author or direct.'
            )}
          </p>
        </div>

        {(isTeacher || isAdmin) && (
          <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setActiveTab('credentials')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 border ${
                activeTab === 'credentials'
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-lg'
                  : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border-slate-800'
              }`}
            >
              <Key className="w-3.5 h-3.5" />
              {t(
                "1. O'quvchiga Login & Parol Berish (Qo'lda / Avto)",
                '1. Issue Login & Password (Manual / Auto)'
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('codes')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 border ${
                activeTab === 'codes'
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-lg'
                  : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border-slate-800'
              }`}
            >
              <Link className="w-3.5 h-3.5" />
              {t('2. Taklif Kodi va Havolasi Orqali', '2. Invite Codes & Links')}
            </button>
          </div>
        )}
      </section>

      {/* STUDENT REDEEM SECTION */}
      {!isTeacher && !isAdmin && (
        <div className="p-6 sm:p-7 rounded-2xl bg-[#0F172A] border border-slate-800 shadow-xl">
          <h2 className="font-editorial text-lg font-bold text-white flex items-center gap-2 mb-1">
            <Link className="w-4 h-4 text-sky-400" />
            {t("Taklif Kodi Orqali Kursga Qo'shilish", 'Redeem Course Invitation Code')}
          </h2>
          <p className="text-xs text-slate-400 mb-4">
            {t("Agar o'qituvchingiz sizga maxsus kod bergan bo'lsa (masalan:", 'Enter the admission code provided by your instructor (e.g.')}{' '}
            <code className="text-amber-300 font-mono font-bold">INV-ABC123</code>
            {t('), uni kiriting va kursga a’zo bo’ling:', '):')}
          </p>

          {redeemStatus && (
            <div
              className={`mb-4 p-3.5 rounded-xl border flex items-center gap-2 text-xs ${
                redeemStatus.success
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
              }`}
            >
              {redeemStatus.success ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-400" />
              )}
              <span>{redeemStatus.message}</span>
            </div>
          )}

          <form onSubmit={handleRedeemCode} className="flex flex-col sm:flex-row gap-3 max-w-md">
            <input
              type="text"
              required
              placeholder="INV-ABC123"
              value={redeemCode}
              onChange={(e) => setRedeemCode(e.target.value.toUpperCase())}
              className="flex-1 px-4 py-2.5 text-xs font-mono font-bold uppercase bg-slate-950 text-white rounded-xl border border-slate-800 focus:border-amber-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={redeeming}
              className="px-6 py-2.5 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl shadow-lg transition-all disabled:opacity-50"
            >
              {redeeming
                ? t('Tekshirilmoqda...', 'Verifying...')
                : t("Kursga Qo'shilish", 'Redeem & Enroll')}
            </button>
          </form>
        </div>
      )}

      {/* TAB 1: TEACHER PROVISIONS STUDENT CREDENTIALS */}
      {(isTeacher || isAdmin) && activeTab === 'credentials' && (
        loading ? (
          <div className="py-12 text-center text-xs text-slate-400">
            {t('Kurslaringiz yuklanmoqda...', 'Loading authored courses...')}
          </div>
        ) : (
          <StudentCredentialProvisioner
            courses={myCourses}
            theme="dark"
            onCreateCourse={() => onNavigate?.('create-course')}
            onStudentCreated={(inv) => setInvitations(prev => [inv, ...prev])}
          />
        )
      )}

      {/* TAB 2: STANDARD INVITATIONS BY EMAIL OR CODE */}
      {(isTeacher || isAdmin) && activeTab === 'codes' && (
        myCourses.length === 0 ? (
          <div className="p-8 rounded-2xl bg-[#0F172A] border border-slate-800 text-center space-y-4">
            <BookOpen className="w-10 h-10 text-amber-400 mx-auto" />
            <div className="max-w-md mx-auto space-y-1">
              <h3 className="text-base font-bold text-white">
                {t('Sizda hali yaratilgan kurs mavjud emas', 'No Authored Courses Found')}
              </h3>
              <p className="text-xs text-slate-400">
                {t(
                  "Taklif kodi yoki havolasi yaratish uchun avval o'zingiz yangi kurs yarating.",
                  'Author a course first to generate enrollment codes for your scholars.'
                )}
              </p>
            </div>
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('create-course')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-bold"
              >
                <PlusCircle className="w-4 h-4" />
                {t('Yangi Kurs Yaratish', 'Author New Course')}
              </button>
            )}
          </div>
        ) : (
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0F172A] border border-slate-800 shadow-xl space-y-6">
            <div>
              <h2 className="font-editorial text-lg font-bold text-white flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-amber-400" />
                {t("O'z Kursingiz Uchun Taklif Havolasi yoki Kodi Yaratish", 'Generate Course Invitation Code')}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                {t(
                  "Faqat o'zingiz yaratgan kurslar uchun unikal taklif kodi yarating.",
                  'Create single-course admission codes bound to your authored syllabi.'
                )}
              </p>
            </div>

            <form onSubmit={handleCreateInvitation} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {t('Siz yaratgan kurs:', 'Authored Course:')}
                </label>
                <select
                  value={selectedCourseId}
                  onChange={(e) => setSelectedCourseId(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-950 text-white rounded-xl border border-slate-800 focus:border-amber-500 focus:outline-none"
                >
                  {myCourses.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.badge ? `[${c.badge}] ` : ''}
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {t("O'quvchi elektron pochtasi:", 'Scholar Email:')}
                </label>
                <input
                  type="email"
                  required
                  placeholder="scholar@academy.edu"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-950 text-white rounded-xl border border-slate-800 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {t('Amal qilish muddati (kun):', 'Validity (Days):')}
                </label>
                <div className="flex gap-2">
                  <select
                    value={validityDays}
                    onChange={(e) => setValidityDays(parseInt(e.target.value, 10))}
                    className="w-full px-3 py-2 text-xs bg-slate-950 text-white rounded-xl border border-slate-800 focus:outline-none"
                  >
                    <option value={3}>3 {t('kun', 'days')}</option>
                    <option value={7}>7 {t('kun', 'days')}</option>
                    <option value={14}>14 {t('kun', 'days')}</option>
                    <option value={30}>30 {t('kun', 'days')}</option>
                  </select>

                  <button
                    type="submit"
                    disabled={creating}
                    className="px-4 py-2 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl whitespace-nowrap disabled:opacity-50"
                  >
                    {creating ? '...' : t('Yaratish', 'Generate')}
                  </button>
                </div>
              </div>
            </form>

            <div className="pt-6 border-t border-slate-800">
              <h3 className="text-sm font-bold text-white mb-4 tabular-nums">
                {t('Yuborilgan Taklif Kodlari', 'Issued Admission Codes')} ({codeInvitations.length})
              </h3>

              {codeInvitations.length === 0 ? (
                <div className="py-8 text-center text-slate-500 text-xs">
                  {t("Hozircha yuborilgan taklif kodlari yo'q.", 'No admission codes issued yet.')}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300 tabular-nums">
                    <thead className="text-[11px] uppercase tracking-wider text-slate-400 bg-slate-950/60 border-y border-slate-800">
                      <tr>
                        <th className="py-3 px-4">{t('Kurs', 'Course')}</th>
                        <th className="py-3 px-4">{t('Qabul qiluvchi Email', 'Recipient Email')}</th>
                        <th className="py-3 px-4">{t('Taklif Kodi', 'Code')}</th>
                        <th className="py-3 px-4">{t('Holat', 'Status')}</th>
                        <th className="py-3 px-4">{t('Muddati', 'Expires')}</th>
                        <th className="py-3 px-4 text-right">{t('Amallar', 'Actions')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {codeInvitations.map(inv => {
                        const badge =
                          inv.status === 'sent'
                            ? {
                                label: t('Yuborildi', 'Active'),
                                color: 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                              }
                            : inv.status === 'accepted'
                            ? {
                                label: t('Qabul qilindi', 'Redeemed'),
                                color: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                              }
                            : inv.status === 'expired'
                            ? {
                                label: t('Muddati tugadi', 'Expired'),
                                color: 'bg-rose-500/10 text-rose-300 border-rose-500/30'
                              }
                            : {
                                label: t('Bekor qilindi', 'Revoked'),
                                color: 'bg-rose-500/10 text-rose-300 border-rose-500/30'
                              };

                        return (
                          <tr key={inv.id} className="hover:bg-slate-900/40">
                            <td className="py-3 px-4 font-bold text-white">{inv.courseTitle}</td>
                            <td className="py-3 px-4">{inv.recipientEmail}</td>
                            <td className="py-3 px-4 font-mono font-bold text-sky-400">
                              <span className="flex items-center gap-1.5">
                                {inv.code}
                                <button
                                  type="button"
                                  onClick={() => copyToClipboard(inv.code, `code_${inv.id}`)}
                                  className="text-slate-400 hover:text-white"
                                >
                                  {copiedField === `code_${inv.id}` ? (
                                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                                  ) : (
                                    <Copy className="w-3.5 h-3.5" />
                                  )}
                                </button>
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${badge.color}`}>
                                {badge.label}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-slate-400">
                              {new Date(inv.expiresAt).toLocaleDateString(lang === 'en' ? 'en-GB' : 'uz-UZ')}
                            </td>
                            <td className="py-3 px-4 text-right">
                              {inv.status === 'sent' && (
                                <button
                                  type="button"
                                  onClick={() => handleCancelInvitation(inv.id)}
                                  className="text-xs text-rose-400 hover:text-rose-300 font-semibold"
                                >
                                  {t('Bekor qilish', 'Revoke')}
                                </button>
                              )}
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
        )
      )}
    </div>
  );
};
