import React, { useState } from 'react';
import {
  Search,
  BookOpen,
  GraduationCap,
  ArrowRight,
  Layers
} from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { useLanguage } from '../../context/LanguageContext';
import { Course } from '../../types';
import academyHeroImg from '../../assets/images/english_academy_hero_1794991545304.jpg';

interface CourseCatalogProps {
  courses: Course[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSelectCourse: (courseId: string) => void;
  onNavigate: (tab: string) => void;
}

export const CourseCatalog: React.FC<CourseCatalogProps> = ({
  courses,
  searchQuery,
  setSearchQuery,
  onSelectCourse
}) => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');

  const filteredCourses = courses.filter(c => {
    const matchSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCategory = selectedCategory === 'all' || c.category === selectedCategory;
    const matchLevel = selectedLevel === 'all' || c.level === selectedLevel;
    return matchSearch && matchCategory && matchLevel;
  });

  const getLevelBadge = (level: string) => {
    switch (level) {
      case 'beginner':
        return {
          label: t("Boshlang'ich · A1–A2", 'Foundation · A1–A2'),
          color: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
        };
      case 'intermediate':
        return {
          label: t("O'rta bosqich · B1–B2", 'Intermediate · B1–B2'),
          color: 'bg-sky-500/15 text-sky-300 border-sky-500/30'
        };
      case 'advanced':
        return {
          label: t("Ilg'or bosqich · C1", 'Advanced · C1'),
          color: 'bg-amber-500/15 text-amber-300 border-amber-500/30'
        };
      default:
        return { label: level, color: 'bg-slate-800 text-slate-300 border-slate-700' };
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Academic Syllabus Library Header */}
      <section className="relative overflow-hidden rounded-2xl bg-[#0F172A] border border-slate-800 p-6 sm:p-8 shadow-xl">
        <div className="max-w-3xl space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-sky-400">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{t('Akademik Sillabuslar Kutubxonasi', 'Academic Syllabus Library')}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums text-slate-400">
              {courses.length} {t('ta kurs', 'Syllabi')}
            </span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-white tracking-tight text-balance">
            {t('Zamonaviy Kurslar Katalogi', 'Curated Courses & Syllabus Catalog')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-2xl">
            {t(
              "Har bir kurs boshlang'ichdan ilg'or darajagacha tuzilgan modullar, nazariy qo'llanmalar va amaliy darslarni o'z ichiga oladi.",
              'Structured academic volumes spanning foundational literacy to specialized mastery, complete with guided modules, labs, and assessments.'
            )}
          </p>
        </div>
      </section>

      {/* Disciplines Strip */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-sky-400" />
            {t("Fan va Yo'nalishlar", 'Disciplines & Faculties')}
          </span>
          <span className="text-xs text-slate-500 tabular-nums">
            {CATEGORIES.length} {t("yo'nalish", 'disciplines')}
          </span>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-800">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${
              selectedCategory === 'all'
                ? 'bg-sky-600 text-white border-sky-500 shadow-md shadow-sky-600/20'
                : 'bg-[#0F172A] text-slate-400 hover:text-white border-slate-800'
            }`}
          >
            {t('Barchasi', 'All')} ({courses.length})
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${
                selectedCategory === cat.id
                  ? 'bg-sky-600 text-white border-sky-500 shadow-md shadow-sky-600/20'
                  : 'bg-[#0F172A] text-slate-400 hover:text-white border-slate-800'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Filter and Level Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#0F172A] p-4 rounded-2xl border border-slate-800">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={t('Kurs nomi yoki mavzusi...', 'Search by title or topic...')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-950 text-white rounded-xl border border-slate-800 focus:border-sky-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 self-start sm:self-auto">
          <span className="text-xs text-slate-400 font-semibold mr-1">
            {t('Daraja:', 'Tier:')}
          </span>
          {(['all', 'beginner', 'intermediate', 'advanced'] as const).map(lvl => (
            <button
              key={lvl}
              type="button"
              onClick={() => setSelectedLevel(lvl)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                selectedLevel === lvl
                  ? 'bg-sky-500/20 text-sky-300 border-sky-500/40'
                  : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              {lvl === 'all'
                ? t('Hammasi', 'All')
                : lvl === 'beginner'
                ? t("Boshlang'ich", 'Beginner')
                : lvl === 'intermediate'
                ? t("O'rta", 'Intermediate')
                : t("Ilg'or", 'Advanced')}
            </button>
          ))}
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.length === 0 ? (
          <div className="col-span-full py-16 text-center text-slate-500 bg-[#0F172A] rounded-2xl border border-slate-800">
            <BookOpen className="w-10 h-10 mx-auto mb-2 text-slate-600" />
            <p className="text-sm font-semibold text-slate-300">
              {t("Ushbu parametrlar bo'yicha kurs topilmadi.", 'No matching syllabi found.')}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {t("Boshqa toifa yoki qidiruv so'zini sinab ko'ring.", 'Try adjusting your discipline filter or search query.')}
            </p>
          </div>
        ) : (
          filteredCourses.map(course => {
            const badge = getLevelBadge(course.level);
            const totalLessons = course.modules?.reduce((acc, m) => acc + (m.lessons?.length || 0), 0) || 0;

            return (
              <article
                key={course.id}
                onClick={() => onSelectCourse(course.id)}
                className="bg-[#0F172A] rounded-2xl border border-slate-800 hover:border-sky-500/50 transition-all duration-300 shadow-xl overflow-hidden flex flex-col group cursor-pointer"
              >
                <div className="relative h-44 overflow-hidden bg-slate-950">
                  <img
                    src={course.coverImage || academyHeroImg}
                    alt={course.title}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = academyHeroImg;
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/20 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold border backdrop-blur-md ${badge.color}`}>
                      {badge.label}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-mono text-slate-500 mb-1.5 flex items-center gap-1.5 tabular-nums">
                      <span>{course.modules?.length || 0} {t('modul', 'modules')}</span>
                      <span aria-hidden="true">·</span>
                      <span>{totalLessons} {t('dars', 'lessons')}</span>
                    </div>
                    <h3 className="font-bold text-white text-base group-hover:text-sky-300 transition-colors line-clamp-2">
                      {course.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                    <div className="flex items-center gap-1.5 text-slate-300 font-medium">
                      <GraduationCap className="w-4 h-4 text-sky-400 flex-shrink-0" />
                      <span className="truncate max-w-[140px]">{course.teacherName}</span>
                    </div>

                    <div className="flex items-center gap-1 text-sky-400 font-bold group-hover:translate-x-0.5 transition-transform">
                      <span>{t('Batafsil', 'Open Syllabus')}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
};
