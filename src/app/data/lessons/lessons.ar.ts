import { LessonText, localizeLessons } from '../content-localization.util';
import { LESSONS } from './lessons.data';
import { AR_LESSON_TEXT_PART1 } from './lessons.ar.part1';
import { AR_LESSON_TEXT_PART2 } from './lessons.ar.part2';

/** Every lesson's text in this locale, keyed by lesson id (released or not). */
export const AR_LESSON_TEXT: Record<string, LessonText> = { ...AR_LESSON_TEXT_PART1, ...AR_LESSON_TEXT_PART2 };

/** Released lessons only: built from the date-filtered LESSONS. */
export const AR_LESSONS = localizeLessons(LESSONS, AR_LESSON_TEXT);
