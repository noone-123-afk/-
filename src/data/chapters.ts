import { CORE_CHAPTERS } from './chaptersCore.ts';
import { DEVELOPMENT_CHAPTERS } from './chaptersDevelopment.ts';
import {
  EXTENDED_BATTERY_CHAPTERS,
  EXTENDED_QUESTIONS_COUNT,
} from './extendedBattery.ts';
import type { ChapterDefinition } from '../types/platform.ts';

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
export {
  STANDALONE_BULLYING_ID,
  STANDALONE_BULLYING_PACKS,
  isBullyingModuleEligible,
  computeStandaloneBullyingScore,
} from './standaloneBullying.ts';