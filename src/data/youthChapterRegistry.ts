import type {
  Chapter0ValiditySummary,
  Language,
  Likert0to4Value,
  LikertValue,
  SexOption,
  YouthChapterModule,
  YouthChapterScoreResult,
  YouthEditionReport,
  YouthInputScale,
} from '../types/platform.ts';
import {
  computeYouthChapterScore,
  getYouthBandLabel,
  getYouthItemLiveComment,
  getYouthLevelBand,
  isYouthCohort,
  localizeYouthChapter,
  normalizeYouthLikert0to4,
  normalizeYouthScore0to100,
  resolveYouthChapter0Status,
  YOUTH_AGE_RANGE,
  YOUTH_COHORT_ID,
  YOUTH_LIKERT_LABELS,
  YOUTH_SCHEMA_VERSION,
} from './youthCohortModels.ts';
import { YOUTH_CHAPTERS_0_TO_4 } from './youthChapters0to4.ts';
import { YOUTH_CHAPTERS_5_TO_9 } from './youthChapters5to9.ts';
import {
  getPsychometricSpecForChapter,
  PSYCHOMETRIC_SPECS,
  scoreBfi2sResponses,
  scoreWleisResponses,
} from './psychometricSpecs.ts';
import type {
  Bfi2sDomainScore,
  Bfi2sScoreResult,
  WleisDomainScore,
  WleisPatternInsight,
  WleisScoreResult,
} from './psychometricSpecs.ts';
import {
  scoreAces10Responses,
  scoreBpnsfsResponses,
  scoreBriefCopeResponses,
  scoreCaasResponses,
  scoreCdRisc10Responses,
  scoreDidsResponses,
  scoreEcrsResponses,
  scoreErqResponses,
  scoreGsesResponses,
  scorePbiResponses,
  scorePvq21Responses,
  YOUTH_CLOSING_APPENDICES_MAP,
  YOUTH_EXTENDED_BATTERY_MAP,
} from './youthPsychometricScorers.ts';
import type {
  Aces10ScoreResult,
  BpnsfsNeedPair,
  BpnsfsScoreResult,
  BriefCopeDomainResult,
  BriefCopeScoreResult,
  CaasDimensionId,
  CaasDimensionResult,
  CaasScoreResult,
  CdRisc10ScoreResult,
  DidsProcessId,
  DidsProcessResult,
  DidsScoreResult,
  EcrsScoreResult,
  ErqScoreResult,
  ErqSubscaleResult,
  GsesScoreResult,
  PbiScoreResult,
  Pvq21DomainResult,
  Pvq21ScoreResult,
  YouthAppendixSectionSpec,
  YouthExtendedAxisSpec,
} from './youthPsychometricScorers.ts';

export type {
  Aces10ScoreResult,
  Bfi2sDomainScore,
  Bfi2sScoreResult,
  BpnsfsNeedPair,
  BpnsfsScoreResult,
  BriefCopeDomainResult,
  BriefCopeScoreResult,
  CaasDimensionId,
  CaasDimensionResult,
  CaasScoreResult,
  CdRisc10ScoreResult,
  DidsProcessId,
  DidsProcessResult,
  DidsScoreResult,
  EcrsScoreResult,
  ErqScoreResult,
  ErqSubscaleResult,
  GsesScoreResult,
  PbiScoreResult,
  Pvq21DomainResult,
  Pvq21ScoreResult,
  WleisDomainScore,
  WleisPatternInsight,
  WleisScoreResult,
  YouthAppendixSectionSpec,
  YouthExtendedAxisSpec,
};
import {
  selectYouthWisdomForChapter,
  selectYouthWisdomHighlights,
  YOUTH_CHAPTER_WISDOM,
  YOUTH_WISDOM_BANK,
} from './youthWisdomLibrary.ts';
import type {
  YouthChapterWisdomPack,
  YouthWisdomCategory,
  YouthWisdomChapterKey,
  YouthWisdomEntry,
} from './youthWisdomLibrary.ts';

export type {
  YouthChapterWisdomPack,
  YouthWisdomCategory,
  YouthWisdomChapterKey,
  YouthWisdomEntry,
};
import {
  buildYouth7SectionChapter,
  YOUTH_7_SECTION_PAGE_BUDGET,
  YOUTH_REFLECTIVE_PROMPTS,
} from './youthSevenSectionBuilder.ts';
import type {
  Youth7SectionChapter,
  YouthChapterSectionItem,
  YouthSectionKey,
} from './youthSevenSectionBuilder.ts';

export type {
  Youth7SectionChapter,
  YouthChapterSectionItem,
  YouthSectionKey,
};

export {
  computeYouthChapterScore,
  getPsychometricSpecForChapter,
  getYouthBandLabel,
  getYouthItemLiveComment,
  getYouthLevelBand,
  isYouthCohort,
  localizeYouthChapter,
  normalizeYouthLikert0to4,
  normalizeYouthScore0to100,
  PSYCHOMETRIC_SPECS,
  resolveYouthChapter0Status,
  scoreAces10Responses,
  scoreBfi2sResponses,
  scoreBpnsfsResponses,
  scoreBriefCopeResponses,
  scoreCaasResponses,
  scoreCdRisc10Responses,
  scoreDidsResponses,
  scoreEcrsResponses,
  scoreErqResponses,
  scoreGsesResponses,
  scorePbiResponses,
  scorePvq21Responses,
  buildYouth7SectionChapter,
  scoreWleisResponses,
  selectYouthWisdomForChapter,
  selectYouthWisdomHighlights,
  YOUTH_7_SECTION_PAGE_BUDGET,
  YOUTH_AGE_RANGE,
  YOUTH_CHAPTER_WISDOM,
  YOUTH_CLOSING_APPENDICES_MAP,
  YOUTH_COHORT_ID,
  YOUTH_EXTENDED_BATTERY_MAP,
  YOUTH_LIKERT_LABELS,
  YOUTH_REFLECTIVE_PROMPTS,
  YOUTH_SCHEMA_VERSION,
  YOUTH_WISDOM_BANK,
};

/**
 * Dedicated Youth Cohort (`ageCohort === 'youth'`) Chapter Registry (Chapters 0–9).
 * Keeps `ALL_CHAPTERS` (9), `CHILD_CHAPTER_MODULES` (13), and `TEEN_CHAPTER_MODULES` (15)
 * completely untouched and isolated.
 */
export const YOUTH_CHAPTER_MODULES: YouthChapterModule[] = [
  ...YOUTH_CHAPTERS_0_TO_4,
  ...YOUTH_CHAPTERS_5_TO_9,
].sort((a, b) => a.chapterNumber - b.chapterNumber);

export const YOUTH_ALL_QUESTIONS = YOUTH_CHAPTER_MODULES.flatMap((mod) =>
  mod.questions.map((q) => ({
    ...q,
    chapterNumber: mod.chapterNumber,
    chapterId: mod.chapterId,
    schemaKey: mod.schemaKey,
  })),
);

export const YOUTH_COHORT_JSON_SCHEMA = {
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  title: 'DiscoverYourselfYouthCohortReport',
  type: 'object',
  required: [
    'cohort',
    'schemaVersion',
    'scale',
    'totalChapters',
    'totalItems',
    'chapterScores',
    'chapter0Status',
  ],
  properties: {
    cohort: { const: 'youth' },
    schemaVersion: { const: YOUTH_SCHEMA_VERSION },
    scale: { type: 'array', const: [0, 4] },
    totalChapters: { type: 'integer', const: 10 },
    totalItems: { type: 'integer', const: 60 },
    overallScore100: { type: ['integer', 'null'], minimum: 0, maximum: 100 },
    chapterScores: {
      type: 'array',
      items: {
        type: 'object',
        required: ['chapterNumber', 'chapterId', 'schemaKey', 'overallScore100', 'subscales', 'itemReviews'],
      },
    },
  },
} as const;

export function getYouthChapterById(chapterId: string): YouthChapterModule | null {
  return YOUTH_CHAPTER_MODULES.find((m) => m.chapterId === chapterId) ?? null;
}

export function getYouthChapterByNumber(chapterNumber: number): YouthChapterModule | null {
  return YOUTH_CHAPTER_MODULES.find((m) => m.chapterNumber === chapterNumber) ?? null;
}

export function computeYouthChapterScoreById(
  chapterId: string,
  answers: Record<string, LikertValue | Likert0to4Value>,
  sex?: SexOption,
  inputScale: YouthInputScale = '1-5',
): YouthChapterScoreResult<string> | null {
  const mod = getYouthChapterById(chapterId);
  if (!mod) return null;
  return computeYouthChapterScore(mod, answers, sex, inputScale);
}

export function getYouthChapterQuestionLiveComment(
  chapterId: string,
  questionId: string,
  value: LikertValue | Likert0to4Value | undefined,
  lang: Language,
  sex?: SexOption,
  inputScale: YouthInputScale = '1-5',
): string | null {
  const mod = getYouthChapterById(chapterId);
  if (!mod) return null;
  return getYouthItemLiveComment(mod, questionId, value, lang, sex, inputScale);
}

/**
 * Computes the complete Youth Cohort report across Chapters 0–9 (60 items total),
 * using exact 0–4 Likert math (`scored = reverse ? 4 - raw : raw`) and 0–100 normalization.
 */
export function computeYouthBookReport(params: {
  answers: Record<string, LikertValue | Likert0to4Value>;
  sex?: SexOption;
  inputScale?: YouthInputScale;
  validitySummary?: Chapter0ValiditySummary;
}): YouthEditionReport {
  const { answers, sex, inputScale = '1-5', validitySummary } = params;

  const chapterScores = YOUTH_CHAPTER_MODULES.map((mod) =>
    computeYouthChapterScore(mod, answers, sex, inputScale),
  );

  let answeredCount = 0;
  let skippedCount = 0;
  let totalItems = 0;
  let coreScoredSum = 0;
  let coreAnsweredCount = 0;

  const subscalePool: Array<{
    chapterNumber: number;
    chapterId: string;
    subscaleId: string;
    label: { ar: string; en: string };
    score100: number;
  }> = [];

  for (const cs of chapterScores) {
    answeredCount += cs.answeredCount;
    skippedCount += cs.skippedCount;
    totalItems += cs.totalItems;
    // Aggregate overall youth score from core Chapters 1–9 (excluding validity mirror Ch 0)
    if (cs.chapterNumber >= 1) {
      coreScoredSum += cs.scoredSum0to4;
      coreAnsweredCount += cs.answeredCount;
      for (const sid of cs.subscaleOrder) {
        const sub = cs.subscales[sid];
        if (sub.score100 !== null) {
          subscalePool.push({
            chapterNumber: cs.chapterNumber,
            chapterId: cs.chapterId,
            subscaleId: sid,
            label: sub.label,
            score100: sub.score100,
          });
        }
      }
    }
  }

  const overallScore100 = normalizeYouthScore0to100(coreScoredSum, coreAnsweredCount);
  const top3Strengths = [...subscalePool]
    .sort((a, b) => b.score100 - a.score100 || a.chapterNumber - b.chapterNumber)
    .slice(0, 3);
  const growthPriorities = [...subscalePool]
    .sort((a, b) => a.score100 - b.score100 || a.chapterNumber - b.chapterNumber)
    .slice(0, 3);

  const ch0Score = chapterScores.find((cs) => cs.chapterNumber === 0) ?? null;

  return {
    cohort: YOUTH_COHORT_ID,
    schemaVersion: YOUTH_SCHEMA_VERSION,
    scale: [0, 4],
    totalChapters: YOUTH_CHAPTER_MODULES.length,
    totalItems,
    answeredCount,
    skippedCount,
    overallScore100,
    overallLevel: getYouthLevelBand(overallScore100),
    chapterScores,
    top3Strengths,
    growthPriorities,
    chapter0Status: resolveYouthChapter0Status(ch0Score, validitySummary),
  };
}
