import { EnglishModule, EnglishLesson } from '../../types';
import { MODULE_1 } from './module1';
import { MODULE_2 } from './module2';
import { MODULE_3 } from './module3';
import { MODULE_4 } from './module4';
import { MODULE_5 } from './module5';
import { MODULE_6 } from './module6';
import { MODULE_7 } from './module7';
import { MODULE_8 } from './module8';
import { MODULE_9 } from './module9';
import { MODULE_10 } from './module10';
import { MODULE_11 } from './module11';
import { MODULE_12 } from './module12';

export const ALL_A1_MODULES: EnglishModule[] = [
  MODULE_1,
  MODULE_2,
  MODULE_3,
  MODULE_4,
  MODULE_5,
  MODULE_6,
  MODULE_7,
  MODULE_8,
  MODULE_9,
  MODULE_10,
  MODULE_11,
  MODULE_12
];

export function getAllA1Lessons(): EnglishLesson[] {
  const lessons: EnglishLesson[] = [];
  for (const mod of ALL_A1_MODULES) {
    lessons.push(...mod.lessons);
  }
  return lessons.sort((a, b) => a.order - b.order);
}

export function getLessonById(id: string): EnglishLesson | undefined {
  for (const mod of ALL_A1_MODULES) {
    const found = mod.lessons.find((l) => l.id === id);
    if (found) return found;
  }
  return undefined;
}

export function getModuleByLessonId(lessonId: string): EnglishModule | undefined {
  for (const mod of ALL_A1_MODULES) {
    if (mod.lessons.some((l) => l.id === lessonId)) {
      return mod;
    }
  }
  return undefined;
}

export function getModuleById(moduleId: string): EnglishModule | undefined {
  return ALL_A1_MODULES.find((m) => m.id === moduleId);
}

export function getNextLesson(currentLessonId: string): EnglishLesson | undefined {
  const all = getAllA1Lessons();
  const currentIndex = all.findIndex((l) => l.id === currentLessonId);
  if (currentIndex >= 0 && currentIndex < all.length - 1) {
    return all[currentIndex + 1];
  }
  return undefined;
}

export function getPreviousLesson(currentLessonId: string): EnglishLesson | undefined {
  const all = getAllA1Lessons();
  const currentIndex = all.findIndex((l) => l.id === currentLessonId);
  if (currentIndex > 0) {
    return all[currentIndex - 1];
  }
  return undefined;
}

export {
  MODULE_1,
  MODULE_2,
  MODULE_3,
  MODULE_4,
  MODULE_5,
  MODULE_6,
  MODULE_7,
  MODULE_8,
  MODULE_9,
  MODULE_10,
  MODULE_11,
  MODULE_12
};
