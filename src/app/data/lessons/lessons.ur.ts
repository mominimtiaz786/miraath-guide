import { LessonText, localizeLessons } from '../content-localization.util';
import { LESSONS } from './lessons.data';
import { UR_LESSON_TEXT_PART1 } from './lessons.ur.part1';
import { UR_LESSON_TEXT_PART2 } from './lessons.ur.part2';

/** Every lesson's text in this locale, keyed by lesson id (released or not). */
export const UR_LESSON_TEXT: Record<string, LessonText> = { ...UR_LESSON_TEXT_PART1, ...UR_LESSON_TEXT_PART2 };

/** Released lessons only: built from the date-filtered LESSONS. */
export const UR_LESSONS = localizeLessons(LESSONS, UR_LESSON_TEXT);
