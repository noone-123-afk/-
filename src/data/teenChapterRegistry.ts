import type {
  Language,
  LikertValue,
  SexOption,
} from '../types/platform.ts';
import {
  computeTeenChapterScore,
  getTeenBandLabel,
  getTeenItemLiveComment,
  getTeenLevelBand,
  localizeTeenModule,
  type TeenChapterScoreResult,
  type TeenFullChapterModule,
} from './teenChapterTypes.ts';
import { TEEN_CHAPTERS_0_TO_4 } from './teenChapters0to4.ts';
import { TEEN_CHAPTERS_5_TO_9 } from './teenChapters5to9.ts';
import { TEEN_CHAPTERS_10_TO_14 } from './teenChapters10to14.ts';

export {
  BODY_IMAGE_EXERCISE_ID,
  computeTeenBodyExerciseScore,
  getTeenBodyBookCopy,
  getTeenBodyQuestionComment,
  isTeenBodyModuleEligible,
  TEEN_BODY_EXERCISE_ID,
  TEEN_BODY_EXERCISE_SCHEMA_KEY,
  TEEN_BODY_PRACTICAL_EXERCISES,
  TEEN_BODY_QUESTIONS,
  TEEN_BODY_SUBSCALE_ORDER,
  TEEN_BODY_SUBSCALES,
} from './teenBodyExercise.ts';

export {
  BULLYING_SUBSCALE_ORDER,
  computeStandaloneBullyingScore,
  getStandaloneBullyingLetters,
  getStandaloneBullyingQuestionComment,
  getStandaloneBullyingSafetyCard,
  isBullyingModuleEligible,
  STANDALONE_BULLYING_ID,
  STANDALONE_BULLYING_PACKS,
  STANDALONE_BULLYING_SCHEMA_KEY,
} from './standaloneBullying.ts';

export {
  computeTeenChapterScore,
  getTeenBandLabel,
  getTeenItemLiveComment,
  getTeenLevelBand,
  localizeTeenModule,
  type TeenChapterScoreResult,
  type TeenFullChapterModule,
};

/**
 * Unified Adolescent Edition registry covering ALL 15 core chapters (0–14).
 * Leaves core chapter numbering 0–14, `ALL_CHAPTERS` (9), and the child edition untouched.
 */
export const TEEN_CHAPTER_MODULES: TeenFullChapterModule[] = [
  ...TEEN_CHAPTERS_0_TO_4,
  ...TEEN_CHAPTERS_5_TO_9,
  ...TEEN_CHAPTERS_10_TO_14,
].sort((a, b) => a.chapterNumber - b.chapterNumber);

export function getTeenModuleByChapterId(
  chapterId: string,
): TeenFullChapterModule | null {
  return TEEN_CHAPTER_MODULES.find((m) => m.chapterId === chapterId) ?? null;
}

export function getTeenModuleByNumber(
  chapterNumber: number,
): TeenFullChapterModule | null {
  return TEEN_CHAPTER_MODULES.find((m) => m.chapterNumber === chapterNumber) ?? null;
}

export function computeTeenChapterScoreById(
  chapterId: string,
  answers: Record<string, LikertValue>,
  sex?: SexOption,
): TeenChapterScoreResult<string> | null {
  const mod = getTeenModuleByChapterId(chapterId);
  if (!mod) return null;
  return computeTeenChapterScore(mod, answers, sex);
}

export function getTeenChapterQuestionLiveComment(
  chapterId: string,
  questionId: string,
  value: LikertValue | undefined,
  lang: Language,
  sex?: SexOption,
): string | null {
  const mod = getTeenModuleByChapterId(chapterId);
  if (!mod) return null;
  return getTeenItemLiveComment(mod, questionId, value, lang, sex);
}
