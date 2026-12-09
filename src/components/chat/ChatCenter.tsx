import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { lmsService } from '../../services/lmsService';
import { Chat, Message, UserProfile } from '../../types';

export const ChatCenter: React.FC = () => {
  const { user, profile } = useAuth();
  const { t, lang } = useLanguage();
  const [chats, setChats] = useState<Chat[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);
  const [newChatModalOpen, setNewChatModalOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (user) {
      loadChats();
      lmsService.getAllUsers().then(users => {
        setAllUsers(users.filter(u => u.uid !== user.uid));
      });
    }
  }, [user]);

  const loadChats = async () => {
    if (!user) return;
    try {
      const userChats = await lmsService.getUserChats(user.uid);
      setChats(userChats);
      if (userChats.length > 0 && !activeChatId) {
        setActiveChatId(userChats[0].id);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    if (!activeChatId) return;

    const unsubscribe = lmsService.subscribeToMessages(activeChatId, (msgs) => {
      setMessages(msgs);
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    });

    return () => unsubscribe();
  }, [activeChatId]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !activeChatId || !inputText.trim()) return;

    const textToSend = inputText.trim();
    setInputText('');

    try {
      await lmsService.sendMessage(
        activeChatId,
        user.uid,
        profile?.displayName || t('Foydalanuvchi', 'Scholar'),
        textToSend
      );
    } catch (e) {
      console.error(e);
    }
  };

  const handleStartChatWithUser = async (targetUser: UserProfile) => {
    if (!user) return;
    try {
      const chatId = await lmsService.getOrCreateChat(
        user.uid,
        profile?.displayName || t('Foydalanuvchi', 'Scholar'),
        targetUser.uid,
        targetUser.displayName
      );
      setActiveChatId(chatId);
      setNewChatModalOpen(false);
      await loadChats();
    } catch (e) {
      console.error(e);
    }
  };

  const activeChat = chats.find(c => c.id === activeChatId);
  const otherParticipantName = activeChat
    ? Object.entries(activeChat.participantNames || {}).find(([uid]) => uid !== user?.uid)?.[1] ||
      t('Muloqotdoshingiz', 'Tutor Partner')
    : t('Suhbat', 'Direct Lounge');

  return (
    <div className="h-[calc(100vh-140px)] min-h-[500px] flex flex-col md:flex-row rounded-2xl bg-[#0F172A] border border-slate-800 shadow-2xl overflow-hidden animate-in fade-in">
      {/* Sidebar: Chats List */}
      <div className="w-full md:w-80 border-b md:border-b-0 md:border-r border-slate-800 flex flex-col bg-slate-950/60">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <h2 className="font-editorial font-bold text-white text-base flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-amber-400" />
            {t('Ustoz & Guruh Chati', '1-on-1 Coaching Lounge')}
          </h2>
          <button
            type="button"
            onClick={() => setNewChatModalOpen(true)}
            className="px-2.5 py-1 text-[11px] font-bold text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded-lg hover:bg-amber-500/20 transition-all"
          >
            + {t('Yangi Chat', 'New Thread')}
          </button>
        </div>

        {/* Chats list */}
        <div className="flex-1 overflow-y-auto divide-y divide-slate-800/50 p-2 space-y-1">
          {chats.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-500">
              {t(
                "Hozircha suhbatlar yo'q. \"+ Yangi Chat\" orqali o'qituvchi yoki talaba bilan muloqotni boshlang.",
                'No conversations started yet. Use "+ New Thread" to message an instructor or peer.'
              )}
            </div>
          ) : (
            chats.map(chat => {
              const otherName =
                Object.entries(chat.participantNames || {}).find(([uid]) => uid !== user?.uid)?.[1] ||
                t('Foydalanuvchi', 'Scholar');
              const isActive = chat.id === activeChatId;

              return (
                <button
                  key={chat.id}
                  type="button"
                  onClick={() => setActiveChatId(chat.id)}
                  className={`w-full p-3 rounded-xl text-left transition-colors flex items-center gap-3 ${
                    isActive
                      ? 'bg-amber-500/15 ring-1 ring-inset ring-amber-500/40'
                      : 'hover:bg-slate-900/60'
                  }`}
                >
                  <div className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-xs font-bold text-amber-300 flex-shrink-0">
                    {otherName.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="font-bold text-white text-xs truncate">{otherName}</span>
                      <span className="text-[10px] text-slate-500 tabular-nums">
                        {chat.lastMessageAt
                          ? new Date(chat.lastMessageAt).toLocaleTimeString(lang === 'en' ? 'en-GB' : 'uz-UZ', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })
                          : ''}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 truncate">
                      {chat.lastMessage || t('Suhbat boshlandi', 'Conversation started')}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-[#0F172A]">
        {activeChatId ? (
          <>
            {/* Chat header */}
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-300 font-bold text-xs">
                  {otherParticipantName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-white">{otherParticipantName}</h3>
                  <span className="text-[10px] text-emerald-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    {t('Real vaqt muloqoti', 'Direct Tutoring Channel')}
                  </span>
                </div>
              </div>
            </div>

            {/* Messages box */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.length === 0 ? (
                <div className="py-20 text-center text-xs text-slate-500">
                  {t("Xabarlar yo'q. Birinchi bo'lib salom yozing!", 'No messages yet. Say hello to begin!')}
                </div>
              ) : (
                messages.map(msg => {
                  const isMe = msg.senderId === user?.uid;

                  return (
                    <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                      <div
                        className={`max-w-md p-3 rounded-2xl text-xs ${
                          isMe
                            ? 'bg-sky-600 text-white rounded-tr-sm shadow-md'
                            : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-tl-sm'
                        }`}
                      >
                        <span className="block text-[10px] font-bold text-slate-300 mb-0.5 opacity-80">
                          {isMe ? t('Siz', 'You') : msg.senderName}
                        </span>
                        <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                      </div>
                      <span className="text-[10px] text-slate-500 mt-1 px-1 tabular-nums">
                        {new Date(msg.createdAt).toLocaleTimeString(lang === 'en' ? 'en-GB' : 'uz-UZ', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input form */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-800 flex gap-2">
              <input
                type="text"
                placeholder={t('Xabarni yozing...', 'Write a message...')}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 px-4 py-2 text-xs bg-slate-950 text-white rounded-xl border border-slate-800 focus:border-amber-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                className="px-4 py-2 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl disabled:opacity-40 transition-all flex items-center gap-1.5 shadow-md"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-500 text-xs p-8 text-center">
            <MessageSquare className="w-12 h-12 text-slate-700 mb-2" />
            <p className="font-semibold text-slate-400">
              {t('Hech qaysi suhbat tanlanmagan', 'No Thread Selected')}
            </p>
            <p className="text-[11px] text-slate-600 mt-0.5">
              {t('Chap menyudan suhbat tanlang yoki yangi chat oching.', 'Select a thread on the left or start a new conversation.')}
            </p>
          </div>
        )}
      </div>

      {/* NEW CHAT MODAL */}
      {newChatModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-sm bg-[#0F172A] border border-slate-800 rounded-2xl p-6 shadow-2xl relative">
            <h3 className="font-editorial text-base font-bold text-white mb-3">
              {t('Muloqot Uchun Foydalanuvchini Tanlang', 'Select Instructor or Peer')}
            </h3>
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1 divide-y divide-slate-800">
              {allUsers.length === 0 ? (
                <p className="text-xs text-slate-500 py-4 text-center">
                  {t('Boshqa foydalanuvchilar topilmadi.', 'No other academy members found.')}
                </p>
              ) : (
                allUsers.map(u => (
                  <button
                    key={u.uid}
                    type="button"
                    onClick={() => handleStartChatWithUser(u)}
                    className="w-full p-2.5 text-left hover:bg-slate-900 rounded-xl transition-colors flex items-center justify-between"
                  >
                    <div>
                      <p className="font-bold text-white text-xs">{u.displayName}</p>
                      <p className="text-[10px] text-slate-400">
                        @{u.username} · {u.role}
                      </p>
                    </div>
                    <span className="text-[11px] text-amber-400 font-semibold">
                      {t('Yozish', 'Message')} →
                    </span>
                  </button>
                ))
              )}
            </div>
            <button
              type="button"
              onClick={() => setNewChatModalOpen(false)}
              className="mt-4 w-full py-2 text-xs text-slate-400 hover:text-white"
            >
              {t('Yopish', 'Close')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
