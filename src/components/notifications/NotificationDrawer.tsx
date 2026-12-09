import React from 'react';
import {
  X,
  Bell,
  CheckCheck,
  BookOpen,
  ClipboardList,
  HelpCircle,
  MessageSquare,
  Video,
  ArrowRight
} from 'lucide-react';
import { lmsService } from '../../services/lmsService';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { Notification } from '../../types';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: Notification[];
  onNavigate: (tab: string, sessionId?: string) => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  isOpen,
  onClose,
  notifications,
  onNavigate
}) => {
  const { user } = useAuth();
  const { t, lang } = useLanguage();

  if (!isOpen) return null;

  const unreadIds = notifications.filter(n => !n.read).map(n => n.id);

  const handleNotificationClick = async (notif: Notification) => {
    if (!notif.read) {
      await lmsService.markNotificationAsRead(notif.id);
    }
    if (notif.link) {
      onNavigate(notif.link, notif.sessionId);
      onClose();
    }
  };

  const handleMarkAllRead = async () => {
    if (!user || unreadIds.length === 0) return;
    await lmsService.markAllNotificationsAsRead(user.uid, unreadIds);
  };

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'live':
        return Video;
      case 'course':
        return BookOpen;
      case 'assignment':
        return ClipboardList;
      case 'test':
        return HelpCircle;
      case 'chat':
        return MessageSquare;
      default:
        return Bell;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm bg-[#0F172A] border-l border-slate-800 h-full flex flex-col shadow-2xl p-6 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-amber-400" />
            <h2 className="font-editorial text-lg font-bold text-white">
              {t('Bildirishnomalar', 'Campus Alerts')}
            </h2>
          </div>
          <div className="flex items-center gap-1.5">
            {unreadIds.length > 0 && (
              <button
                type="button"
                onClick={handleMarkAllRead}
                className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-800/70 transition-colors"
                title={t("Barchasini o'qilgan deb belgilash", 'Mark all as read')}
              >
                <CheckCheck className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-4 space-y-3">
          {notifications.length === 0 ? (
            <div className="py-20 text-center text-xs text-slate-500">
              {t('Hozircha yangi bildirishnomalar mavjud emas.', 'No new academy alerts at this time.')}
            </div>
          ) : (
            notifications.map(notif => {
              const Icon = getIcon(notif.type);
              const isLive = notif.type === 'live';

              return (
                <div
                  key={notif.id}
                  onClick={() => handleNotificationClick(notif)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                    notif.read
                      ? 'bg-slate-950/40 border-slate-800/60 opacity-80'
                      : isLive
                      ? 'bg-emerald-950/30 border-emerald-500/40 shadow-sm hover:border-emerald-400/60'
                      : 'bg-sky-950/30 border-sky-800/60 shadow-sm'
                  }`}
                >
                  <div
                    className={`p-2 rounded-lg flex-shrink-0 mt-0.5 ${
                      isLive ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-sky-400'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <h4 className="text-xs font-bold text-white truncate">{notif.title}</h4>
                      {!notif.read && (
                        <span
                          className={`w-2 h-2 rounded-full flex-shrink-0 ${
                            isLive ? 'bg-emerald-400 animate-pulse' : 'bg-sky-400'
                          }`}
                        />
                      )}
                    </div>
                    <p className="text-[11px] text-slate-300 leading-relaxed">{notif.message}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-[10px] text-slate-500 tabular-nums">
                        {new Date(notif.createdAt).toLocaleTimeString(lang === 'en' ? 'en-GB' : 'uz-UZ', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                      {isLive && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                          {t('Darsga kirish', 'Join Studio')} <ArrowRight className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
