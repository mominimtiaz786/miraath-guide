import { LessonText, localizeLessons } from '../content-localization.util';
import { LESSONS } from './lessons.data';
import { FR_LESSON_TEXT_PART1 } from './lessons.fr.part1';
import { FR_LESSON_TEXT_PART2 } from './lessons.fr.part2';

/** Every lesson's text in this locale, keyed by lesson id (released or not). */
export const FR_LESSON_TEXT: Record<string, LessonText> = { ...FR_LESSON_TEXT_PART1, ...FR_LESSON_TEXT_PART2 };

/** Released lessons only: built from the date-filtered LESSONS. */
export const FR_LESSONS = localizeLessons(LESSONS, FR_LESSON_TEXT);
