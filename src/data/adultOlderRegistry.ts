import type {
  BilingualText,
  Chapter0ValiditySummary,
  Likert0to4Value,
  LikertValue,
  SexOption,
  YouthChapterModule,
  YouthChapterScoreResult,
  YouthEditionReport,
  YouthInputScale,
  YouthLevelBand,
} from '../types/platform.ts';
import {
  computeYouthChapterScore,
  getYouthLevelBand,
  normalizeYouthScore0to100,
  resolveYouthChapter0Status,
} from './youthCohortModels.ts';
import { ADULT_CHAPTER_MODULES } from './adultChapters.ts';
import { OLDER_ADULT_CHAPTER_MODULES } from './olderAdultChapters.ts';
import {
  ADULT_PSYCHOMETRIC_SPECS,
  getAdultOlderSpec,
  getPeerReviewedBibliography,
  OLDER_ADULT_PSYCHOMETRIC_SPECS,
} from './adultOlderPsychometrics.ts';
import type { PeerReviewedChapterSpec } from './adultOlderPsychometrics.ts';
import {
  computeCronbachAlpha,
  computeProfileBalanceIndex,
  computeScoreConfidenceInterval95,
  computeStandardErrorOfMeasurement,
  computeWithinPersonSD,
  scoreBrsResponses,
  scoreCbiResponses,
  scoreMlqResponses,
  scoreMspssResponses,
  scorePss10Responses,
  scoreSwlsResponses,
  scoreUls8Responses,
  scoreWho5Responses,
} from './adultOlderScorers.ts';
import type {
  BrsScoreResult,
  CbiScoreResult,
  MlqScoreResult,
  MspssScoreResult,
  MspssSubscaleScore,
  Pss10ScoreResult,
  SwlsScoreResult,
  Uls8ScoreResult,
  Who5ScoreResult,
} from './adultOlderScorers.ts';

export type {
  BrsScoreResult,
  CbiScoreResult,
  MlqScoreResult,
  MspssScoreResult,
  MspssSubscaleScore,
  PeerReviewedChapterSpec,
  Pss10ScoreResult,
  SwlsScoreResult,
  Uls8ScoreResult,
  Who5ScoreResult,
};

export {
  ADULT_CHAPTER_MODULES,
  ADULT_PSYCHOMETRIC_SPECS,
  computeCronbachAlpha,
  computeProfileBalanceIndex,
  computeScoreConfidenceInterval95,
  computeStandardErrorOfMeasurement,
  computeWithinPersonSD,
  getAdultOlderSpec,
  getPeerReviewedBibliography,
  OLDER_ADULT_CHAPTER_MODULES,
  OLDER_ADULT_PSYCHOMETRIC_SPECS,
  scoreBrsResponses,
  scoreCbiResponses,
  scoreMlqResponses,
  scoreMspssResponses,
  scorePss10Responses,
  scoreSwlsResponses,
  scoreUls8Responses,
  scoreWho5Responses,
};
export type {
  Adult90DayPlanPhase,
  AdultAppendixSectionSpec,
  AdultChapterEnrichment,
  AdultChapterSectionSpec,
  AdultExtendedAxisSpec,
  AdultSubCohortId,
  AdultSubCohortMeta,
} from './adultBlueprintLibrary.ts';
export {
  ADULT_7_SECTION_PAGE_BUDGET,
  ADULT_7_SECTION_TEMPLATE,
  ADULT_90_DAY_IMPLEMENTATION_INTENTIONS,
  ADULT_CHAPTER_ENRICHMENTS,
  ADULT_CLOSING_APPENDICES_MAP,
  ADULT_EXTENDED_BATTERY_MAP,
  ADULT_STANDALONE_BULLYING_MODULE,
  ADULT_SUB_COHORTS,
  buildAdult7SectionChapter,
} from './adultBlueprintLibrary.ts';
export {
  FINAL_PREPRINT_CHECKLIST_SECTIONS,
  selectUnifiedWisdomForChapter,
  selectUnifiedWisdomHighlights,
  TOTAL_PREPRINT_CHECKLIST_ITEMS,
  UNIFIED_AUDIT_EXECUTION_NOTES,
  UNIFIED_EDITION_AUDIT_MATRIX,
  UNIFIED_WISDOM_BANK_64,
  UNIFIED_WISDOM_CATEGORY_META,
} from './unifiedAuditLibrary.ts';
export {
  buildOlderAdult7SectionChapter,
  getOlderAdult90DayPlan,
  getOlderAdultStandaloneBullyingModule,
  OLDER_ADULT_7_SECTION_PAGE_BUDGET,
  OLDER_ADULT_7_SECTION_TEMPLATE,
  OLDER_ADULT_CHAPTER_ENRICHMENTS,
  OLDER_ADULT_CLOSING_APPENDICES_MAP,
  OLDER_ADULT_EXTENDED_BATTERY_MAP,
  OLDER_ADULT_PREPRINT_CHECKS,
  OLDER_ADULT_READING_COMFORT,
} from './olderAdultBlueprintLibrary.ts';

export type AdultOlderCohortId = 'adult' | 'older_adult';

export interface AdultOlderChapterScoreWithCI extends YouthChapterScoreResult<string> {
  instrumentCode: string;
  referenceReliabilityAlpha: number;
  ci95: { lower: number; upper: number; sem: number } | null;
  supportGuidePage: 198 | null;
}

export interface AdultOlderEditionReport {
  cohort: AdultOlderCohortId;
  ageRangeLabel: BilingualText;
  scale: [0, 4];
  totalChapters: number;
  totalItems: number;
  answeredCount: number;
  skippedCount: number;
  overallScore100: number | null;
  overallLevel: YouthLevelBand;
  profileBalance: {
    mean: number | null;
    min: number | null;
    max: number | null;
    spread: number | null;
    sd: number | null;
  };
  chapterScores: AdultOlderChapterScoreWithCI[];
  top3Strengths: Array<{
    chapterNumber: number;
    chapterId: string;
    subscaleId: string;
    label: BilingualText;
    score100: number;
  }>;
  growthPriorities: Array<{
    chapterNumber: number;
    chapterId: string;
    subscaleId: string;
    label: BilingualText;
    score100: number;
  }>;
  chapter0Status: YouthEditionReport['chapter0Status'];
  bibliography: PeerReviewedChapterSpec[];
}

export function isAdultOrOlderCohort(
  cohort?: string | null,
): cohort is AdultOlderCohortId {
  return cohort === 'adult' || cohort === 'older_adult';
}

export function getCohortChapterModules(
  cohort: AdultOlderCohortId,
): YouthChapterModule[] {
  return cohort === 'older_adult' ? OLDER_ADULT_CHAPTER_MODULES : ADULT_CHAPTER_MODULES;
}

export function getCohortChapterById(
  cohort: AdultOlderCohortId,
  chapterId: string,
): YouthChapterModule | null {
  return getCohortChapterModules(cohort).find((m) => m.chapterId === chapterId) ?? null;
}

export function getCohortAllQuestions(cohort: AdultOlderCohortId) {
  return getCohortChapterModules(cohort).flatMap((mod) =>
    mod.questions.map((q) => ({
      ...q,
      chapterNumber: mod.chapterNumber,
      chapterId: mod.chapterId,
      schemaKey: mod.schemaKey,
    })),
  );
}

/**
 * Computes the complete peer-reviewed Adult (26–59) or Older Adult (60+) report
 * across Chapters 0–9 (60 original bilingual items), enriching every chapter score
 * with CTT 95% confidence interval (`score ± 1.96 × SEM`), profile balance index,
 * Chapter 0 validity status, and full peer-reviewed bibliography (DOIs).
 */
export function computeAdultOlderBookReport(params: {
  cohort: AdultOlderCohortId;
  answers: Record<string, LikertValue | Likert0to4Value>;
  sex?: SexOption;
  inputScale?: YouthInputScale;
  validitySummary?: Chapter0ValiditySummary;
}): AdultOlderEditionReport {
  const { cohort, answers, sex, inputScale = '1-5', validitySummary } = params;
  const modules = getCohortChapterModules(cohort);
  const bibliography = getPeerReviewedBibliography(cohort);

  const chapterScores: AdultOlderChapterScoreWithCI[] = modules.map((mod) => {
    const base = computeYouthChapterScore(mod, answers, sex, inputScale);
    const spec = getAdultOlderSpec(cohort, mod.chapterId);
    const alpha = spec?.referenceReliabilityAlpha ?? 0.82;
    const ci95 = computeScoreConfidenceInterval95(base.overallScore100, alpha);
    return {
      ...base,
      instrumentCode: spec?.instrumentCode ?? mod.chapterId,
      referenceReliabilityAlpha: alpha,
      ci95,
      supportGuidePage: spec?.supportGuidePage ?? null,
    };
  });

  let answeredCount = 0;
  let skippedCount = 0;
  let totalItems = 0;
  let coreScoredSum = 0;
  let coreAnsweredCount = 0;

  const subscalePool: Array<{
    chapterNumber: number;
    chapterId: string;
    subscaleId: string;
    label: BilingualText;
    score100: number;
  }> = [];

  for (const cs of chapterScores) {
    answeredCount += cs.answeredCount;
    skippedCount += cs.skippedCount;
    totalItems += cs.totalItems;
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

  const coreChapter100s = chapterScores
    .filter((cs) => cs.chapterNumber >= 1)
    .map((cs) => cs.overallScore100);
  const overallScore100 = normalizeYouthScore0to100(coreScoredSum, coreAnsweredCount);
  const profileBalance = computeProfileBalanceIndex(coreChapter100s);

  const top3Strengths = [...subscalePool]
    .sort((a, b) => b.score100 - a.score100 || a.chapterNumber - b.chapterNumber)
    .slice(0, 3);
  const growthPriorities = [...subscalePool]
    .sort((a, b) => a.score100 - b.score100 || a.chapterNumber - b.chapterNumber)
    .slice(0, 3);

  const ch0Score = chapterScores.find((cs) => cs.chapterNumber === 0) ?? null;

  return {
    cohort,
    ageRangeLabel:
      cohort === 'older_adult'
        ? { ar: 'كبار السن (60+)', en: 'Older Adults (60+)' }
        : { ar: 'الراشدون (26–59)', en: 'Adults (26–59)' },
    scale: [0, 4],
    totalChapters: modules.length,
    totalItems,
    answeredCount,
    skippedCount,
    overallScore100,
    overallLevel: getYouthLevelBand(overallScore100),
    profileBalance,
    chapterScores,
    top3Strengths,
    growthPriorities,
    chapter0Status: resolveYouthChapter0Status(ch0Score, validitySummary),
    bibliography,
  };
}
