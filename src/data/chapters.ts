import { CORE_CHAPTERS } from './chaptersCore';
import { DEVELOPMENT_CHAPTERS } from './chaptersDevelopment';
import {
  EXTENDED_BATTERY_CHAPTERS,
  EXTENDED_QUESTIONS_COUNT,
} from './extendedBattery';
import type { ChapterDefinition } from '../types/platform';

export const ALL_CHAPTERS: ChapterDefinition[] = [
  ...CORE_CHAPTERS,
  ...DEVELOPMENT_CHAPTERS,
];

export const ALL_ASSESSMENT_CHAPTERS: ChapterDefinition[] = [
  ...ALL_CHAPTERS,
  ...EXTENDED_BATTERY_CHAPTERS,
];

export const TOTAL_QUESTIONS_COUNT = ALL_CHAPTERS.reduce(
  (sum, ch) => sum + ch.questions.length,
  0,
);

export const GRAND_TOTAL_QUESTIONS_COUNT =
  TOTAL_QUESTIONS_COUNT + EXTENDED_QUESTIONS_COUNT;

export { EXTENDED_BATTERY_CHAPTERS, EXTENDED_QUESTIONS_COUNT };
