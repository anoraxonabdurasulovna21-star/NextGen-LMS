import React, { useState } from 'react';
import {
  Save,
  CheckCircle2,
  Lock,
  LogOut,
  Trash2,
  AlertTriangle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

interface ProfileSettingsProps {
  onAccountDeleted?: () => void;
}

export const ProfileSettings: React.FC<ProfileSettingsProps> = ({ onAccountDeleted }) => {
  const { user, profile, updateProfileData, resetPassword, logout, deleteAccount } = useAuth();
  const { t } = useLanguage();

  const [displayName, setDisplayName] = useState(profile?.displayName || '');
  const [bio, setBio] = useState(profile?.bio || '');
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedSuccess(false);
    try {
      await updateProfileData({
        displayName: displayName.trim(),
        bio: bio.trim()
      });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const handleResetPassword = async () => {
    if (!user?.email) return;
    try {
      await resetPassword(user.email);
      setResetSent(true);
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteProfile = async () => {
    setDeleting(true);
    setDeleteError(null);
    try {
      await deleteAccount();
      onAccountDeleted?.();
    } catch (err: any) {
      setDeleteError(
        err?.message || t("Profilni o'chirishda xatolik yuz berdi.", 'Unable to permanently delete profile.')
      );
      setDeleting(false);
    }
  };

  const roleLabel =
    profile?.role === 'admin'
      ? t('Administrator', 'Chancellor Admin')
      : profile?.role === 'teacher'
      ? t("O'qituvchi", 'Instructor')
      : t("O'quvchi", 'Scholar');

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in pb-16">
      <div className="p-6 sm:p-8 rounded-2xl bg-[#0F172A] border border-slate-800 shadow-2xl space-y-6">
        <div className="flex items-center gap-4 pb-6 border-b border-slate-800">
          {profile?.avatarUrl ? (
            <img
              src={profile.avatarUrl}
              alt={profile.displayName || 'Avatar'}
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-2xl bg-slate-900 border-2 border-amber-500/40 object-cover shadow-lg"
            />
          ) : (
            <div className="w-16 h-16 rounded-2xl bg-amber-500/15 border-2 border-amber-500/40 flex items-center justify-center text-xl font-bold text-amber-300 shadow-lg">
              {(profile?.displayName || 'S').charAt(0).toUpperCase()}
            </div>
          )}
          <div>
            <h1 className="font-editorial text-xl font-bold text-white tracking-tight">
              {profile?.displayName}
            </h1>
            <p className="text-xs text-slate-400">
              @{profile?.username} · {user?.email}
            </p>
            <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-amber-500/15 text-amber-300 border border-amber-500/30">
              {t('Rol:', 'Role:')} {roleLabel}
            </span>
          </div>
        </div>

        {savedSuccess && (
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            {t("Profil ma'lumotlari muvaffaqiyatli yangilandi!", 'Profile dossier updated successfully!')}
          </div>
        )}

        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              {t("To'liq Ism va Familiya", 'Full Name')}
            </label>
            <input
              type="text"
              required
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full px-4 py-2 text-xs bg-slate-950 text-white rounded-xl border border-slate-800 focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              {t("Foydalanuvchi nomi (Username - o'zgarmas)", 'Academy Handle (Immutable)')}
            </label>
            <input
              type="text"
              disabled
              value={profile?.username || ''}
              className="w-full px-4 py-2 text-xs font-mono bg-slate-950 text-slate-500 rounded-xl border border-slate-800 cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              {t('Elektron pochta', 'Email Address')}
            </label>
            <input
              type="email"
              disabled
              value={user?.email || ''}
              className="w-full px-4 py-2 text-xs bg-slate-950 text-slate-500 rounded-xl border border-slate-800 cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              {t("Shaxsiy ma'lumot yoki mutaxassislik (Bio)", 'Academic Bio & Specialization')}
            </label>
            <textarea
              rows={3}
              placeholder={t("O'zingiz haqingizda qisqacha ma'lumot...", 'Short academic profile or target CEFR goals...')}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-4 py-2 text-xs bg-slate-950 text-white rounded-xl border border-slate-800 focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl shadow-lg flex items-center gap-1.5 transition-all disabled:opacity-50"
            >
              <Save className="w-3.5 h-3.5" />
              {saving ? t('Saqlanmoqda...', 'Saving...') : t("O'zgarishlarni Saqlash", 'Save Dossier')}
            </button>
          </div>
        </form>

        {/* Security & Password reset */}
        <div className="pt-6 border-t border-slate-800 space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Lock className="w-4 h-4 text-sky-400" />
            {t('Xavfsizlik & Parol', 'Security & Password')}
          </h3>
          <p className="text-xs text-slate-400">
            {t(
              'Parolni yangilash uchun emailingizga xavfsiz tiklash havolasini yuboring.',
              'Send a secure password reset link directly to your registered email address.'
            )}
          </p>

          {resetSent ? (
            <p className="text-xs text-emerald-400">
              ✓ {t('Parolni tiklash havolasi emailingizga yuborildi!', 'Password reset link sent to your email!')}
            </p>
          ) : (
            <button
              type="button"
              onClick={handleResetPassword}
              className="px-4 py-2 text-xs font-semibold text-slate-300 bg-slate-950 hover:bg-slate-900 border border-slate-800 rounded-xl transition-all"
            >
              {t('Parolni Yangilash Havolasini Olish', 'Send Password Reset Link')}
            </button>
          )}
        </div>

        {/* Logout */}
        <div className="pt-6 border-t border-slate-800 flex justify-between items-center">
          <div>
            <span className="text-xs text-slate-300 font-semibold block">
              {t('Tizimdan chiqish', 'Sign Out')}
            </span>
            <span className="text-[11px] text-slate-500">
              {t("Hisobingiz ma'lumotlari xavfsiz saqlanadi.", 'Your progress and credentials remain safely stored.')}
            </span>
          </div>
          <button
            type="button"
            onClick={logout}
            className="px-4 py-2 text-xs font-bold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl flex items-center gap-1.5 transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
            {t('Chiqish', 'Sign Out')}
          </button>
        </div>

        {/* Danger Zone: Permanently Delete Profile */}
        <div className="pt-6 border-t border-rose-900/40 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-rose-400 flex items-center gap-2">
                <Trash2 className="w-4 h-4" />
                {t("Profilni butunlay o'chirish", 'Permanently Delete Profile')}
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {t(
                  "Profilingiz butunlay o'chiriladi. Keyingi safar ushbu elektron pochtadan foydalanilganda yangi profil ochiladi.",
                  'Your account will be completely removed. Future sign-ups using this email will create a fresh profile.'
                )}
              </p>
            </div>

            {!confirmDeleteOpen && (
              <button
                type="button"
                onClick={() => {
                  setConfirmDeleteOpen(true);
                  setDeleteError(null);
                }}
                className="px-4 py-2 text-xs font-bold text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/40 rounded-xl flex items-center gap-1.5 transition-all self-start sm:self-auto flex-shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
                {t("Profilni o'chirish", 'Delete Profile')}
              </button>
            )}
          </div>

          {confirmDeleteOpen && (
            <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-500/40 space-y-3 animate-in fade-in">
              <div className="flex items-start gap-2.5 text-xs text-rose-200">
                <AlertTriangle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">
                    {t(
                      "Rostdan ham profilingizni butunlay o'chirmoqchimisiz?",
                      'Permanently delete this academy profile?'
                    )}
                  </p>
                  <p className="text-[11px] text-rose-300/80 mt-1">
                    <strong>{user?.email || profile?.email}</strong>{' '}
                    {t(
                      "hisobi tizimdan o'chiriladi. Keyingi safar bu elektron pochta bilan kirilganda yoki ro'yxatdan o'tilganda mutlaqo yangi profil yaratiladi.",
                      'will be permanently erased. Registering or signing in with this email next time will initialize a brand-new profile.'
                    )}
                  </p>
                </div>
              </div>

              {deleteError && (
                <p className="text-xs text-rose-300 bg-rose-500/10 border border-rose-500/30 px-3 py-2 rounded-xl">
                  {deleteError}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-end gap-2">
                <button
                  type="button"
                  disabled={deleting}
                  onClick={() => setConfirmDeleteOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-xl transition-all"
                >
                  {t('Bekor qilish', 'Cancel')}
                </button>
                <button
                  type="button"
                  disabled={deleting}
                  onClick={handleDeleteProfile}
                  className="px-4 py-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-500 rounded-xl shadow-lg shadow-rose-600/30 flex items-center gap-1.5 transition-all disabled:opacity-50"
                >
                  {deleting ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      {t("O'chirilmoqda...", 'Deleting...')}
                    </>
                  ) : (
                    <>
                      <Trash2 className="w-3.5 h-3.5" />
                      {t("Ha, butunlay o'chirish", 'Yes, Permanently Delete')}
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
