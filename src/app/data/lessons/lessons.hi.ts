import { LessonText, localizeLessons } from '../content-localization.util';
import { LESSONS } from './lessons.data';
import { HI_LESSON_TEXT_PART1 } from './lessons.hi.part1';
import { HI_LESSON_TEXT_PART2 } from './lessons.hi.part2';

/** Every lesson's text in this locale, keyed by lesson id (released or not). */
export const HI_LESSON_TEXT: Record<string, LessonText> = { ...HI_LESSON_TEXT_PART1, ...HI_LESSON_TEXT_PART2 };

/** Released lessons only: built from the date-filtered LESSONS. */
export const HI_LESSONS = localizeLessons(LESSONS, HI_LESSON_TEXT);
