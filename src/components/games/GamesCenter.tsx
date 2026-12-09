import React, { useState, useEffect } from 'react';
import {
  Gamepad2,
  Zap,
  Award,
  Sparkles,
  Trophy,
  Play,
  Brain,
  Code2,
  Languages,
  Atom,
  History,
  BookMarked,
  Type,
  Edit3,
  Bug,
  ListOrdered,
  Shield,
  Calculator
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { lmsService } from '../../services/lmsService';
import { AVAILABLE_GAMES } from '../../data/gamesData';
import { GameSession } from '../../types';
import wordcraftImg from '../../assets/images/english_wordcraft_games_1794993678074.jpg';

interface GamesCenterProps {
  onPlayGame: (gameId: string) => void;
}

export const GamesCenter: React.FC<GamesCenterProps> = ({ onPlayGame }) => {
  const { user } = useAuth();
  const { t, lang } = useLanguage();
  const [sessions, setSessions] = useState<GameSession[]>([]);

  useEffect(() => {
    if (user) {
      lmsService.getStudentGameSessions(user.uid).then(list => {
        setSessions(list);
      });
    }
  }, [user]);

  const totalGameXp = sessions.reduce((acc, s) => acc + (s.xpEarned || 0), 0);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap':
        return Zap;
      case 'Languages':
        return Languages;
      case 'BookMarked':
        return BookMarked;
      case 'Sparkles':
        return Sparkles;
      case 'Type':
        return Type;
      case 'Edit3':
        return Edit3;
      case 'Bug':
        return Bug;
      case 'ListOrdered':
        return ListOrdered;
      case 'Shield':
        return Shield;
      case 'Calculator':
        return Calculator;
      case 'Code2':
        return Code2;
      case 'Brain':
        return Brain;
      case 'History':
        return History;
      case 'Atom':
        return Atom;
      default:
        return Gamepad2;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in">
      {/* Lexical Wordcraft Atelier Header */}
      <section className="relative overflow-hidden rounded-2xl bg-[#0F172A] border border-rose-900/40 p-6 sm:p-8 shadow-xl">
        <img
          src={wordcraftImg}
          alt="English Wordcraft Atelier"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-right opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080D1A] via-[#080D1A]/95 to-[#080D1A]/75" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-rose-300">
              <Gamepad2 className="w-3.5 h-3.5 text-amber-400" />
              <span>{t('Leksik O‘yinlar Atelyesi · 14 ta Interaktiv Mashq', 'Lexical Wordcraft Atelier · 14 Tactile Drills')}</span>
            </div>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {t("O'yinlar Markazi — Interaktiv Mashg'ulotlar", 'Wordcraft Arcade & Fluency Drills')}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              {t(
                "Tillar, mantiq, grammatika va tezkor fikrlashni o'yin orqali mustahkamlang. Har bir g'alaba sizga XP va rekordlar keltiradi!",
                'Sharpen vocabulary recall, syntax speed, idioms, and analytical agility through rapid interactive wordcraft rounds.'
              )}
            </p>
          </div>

          <div className="px-5 py-3.5 rounded-2xl bg-slate-950/90 border border-amber-500/30 flex items-center gap-3 shadow-lg self-start sm:self-auto">
            <Trophy className="w-6 h-6 text-amber-400" />
            <div>
              <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">
                {t("O'yin XP", 'Wordcraft XP')}
              </span>
              <span className="text-xl font-black text-amber-300 tabular-nums">+{totalGameXp} XP</span>
            </div>
          </div>
        </div>
      </section>

      {/* 14 Games Tactile Tile Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {AVAILABLE_GAMES.map(game => {
          const Icon = getIcon(game.icon);

          return (
            <div
              key={game.id}
              onClick={() => onPlayGame(game.id)}
              className="p-5 rounded-2xl bg-[#0F172A] border border-slate-800 hover:border-rose-400/50 transition-all duration-200 shadow-xl flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-500/30 p-2 text-rose-300 group-hover:scale-105 transition-transform">
                    <Icon className="w-full h-full" />
                  </div>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-amber-500/10 border border-amber-500/30 text-amber-300 tabular-nums">
                    +{game.xpReward} XP
                  </span>
                </div>

                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider block mb-1">
                  {game.category}
                </span>

                <h3 className="font-bold text-white text-sm group-hover:text-amber-300 transition-colors">
                  {game.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                  {game.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <span className="text-[11px] text-slate-500">
                  {t("Tayyor mashq", 'Interactive round')}
                </span>
                <span className="text-rose-300 font-bold group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                  {t("O'ynash", 'Play')} <Play className="w-3 h-3 fill-current" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Game Sessions History */}
      {sessions.length > 0 && (
        <div className="bg-[#0F172A] rounded-2xl border border-slate-800 p-6 shadow-xl">
          <h2 className="font-editorial text-lg font-bold text-white flex items-center gap-2 mb-4">
            <Award className="w-5 h-5 text-amber-400" />
            {t("O'yin Seanslari va Shaxsiy Natijalar", 'Wordcraft Session Leaderboard')}
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300 tabular-nums">
              <thead className="text-[11px] uppercase tracking-wider text-slate-400 bg-slate-950/60 border-y border-slate-800">
                <tr>
                  <th className="py-3 px-4">{t("O'yin Nomi", 'Drill')}</th>
                  <th className="py-3 px-4">{t('Toifa', 'Category')}</th>
                  <th className="py-3 px-4">{t('Ball', 'Score')}</th>
                  <th className="py-3 px-4">{t('Olingan XP', 'XP Earned')}</th>
                  <th className="py-3 px-4">{t('Sana', 'Date')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {sessions.map(s => (
                  <tr key={s.id} className="hover:bg-slate-900/40">
                    <td className="py-3 px-4 font-bold text-white">{s.gameType}</td>
                    <td className="py-3 px-4 text-slate-400">{s.courseCategory}</td>
                    <td className="py-3 px-4 text-sky-400 font-bold">{s.score}</td>
                    <td className="py-3 px-4 text-amber-300 font-bold">+{s.xpEarned} XP</td>
                    <td className="py-3 px-4 text-slate-400">
                      {new Date(s.completedAt).toLocaleDateString(lang === 'en' ? 'en-GB' : 'uz-UZ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
