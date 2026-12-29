import { getCohortChapterRule } from '../data/cohortMatrix.ts';
import type {
  ChapterCompletionInfo,
  ChapterCompletionStatus,
  ChapterCompletionSummary,
  ChapterDefinition,
  ChapterScore,
  Language,
  LikertValue,
  UserDemographics,
} from '../types/platform.ts';

function isValidLikertResponse(value: LikertValue | undefined): value is LikertValue {
  return (
    value === 'skip' ||
    (typeof value === 'number' && Number.isFinite(value) && value >= 1 && value <= 5)
  );
}

/**
 * Pure, canonical calculator for a single chapter's completion state based on
 * the user's actual recorded answers and optional age-cohort matrix rule.
 *
 * - `completed`: reviewed items meet the cohort's minimum required threshold.
 * - `in_progress`: partial responses exist, not yet complete.
 * - `intro_only`: no items answered yet; renders in the book/PDF as introductory reading.
 */
export function getChapterCompletion(
  chapter: ChapterDefinition,
  answers: Record<string, LikertValue> | undefined | null,
  demographics?: UserDemographics,
): ChapterCompletionInfo {
  const safeAnswers = answers && typeof answers === 'object' ? answers : {};
  const totalQuestions = chapter.questions.length;
  const rule = getCohortChapterRule(demographics, chapter.id, totalQuestions);
  const cohortRestricted = rule.availability === 'restricted';
  const minRequiredItems = cohortRestricted ? 0 : rule.minRequiredItems;

  let answeredCount = 0;
  let skippedCount = 0;

  for (const q of chapter.questions) {
    const val = safeAnswers[q.id];
    if (!isValidLikertResponse(val)) continue;
    if (val === 'skip') {
      skippedCount += 1;
    } else {
      answeredCount += 1;
    }
  }

  const reviewedCount = answeredCount + skippedCount;
  const threshold = minRequiredItems > 0 ? minRequiredItems : totalQuestions;
  const completionPercent = cohortRestricted
    ? 0
    : threshold > 0
      ? Math.min(100, Math.round((reviewedCount / threshold) * 100))
      : 0;

  let status: ChapterCompletionStatus = 'intro_only';
  if (!cohortRestricted && threshold > 0 && reviewedCount >= threshold) {
    status = 'completed';
  } else if (reviewedCount > 0) {
    status = 'in_progress';
  }

  return {
    chapterId: chapter.id,
    status,
    availability: rule.availability,
    cohortRestricted,
    minRequiredItems,
    answeredCount,
    skippedCount,
    reviewedCount,
    totalQuestions,
    completionPercent,
  };
}

/**
 * Backward-compatible fallback when only legacy `ChapterScore` records exist.
 */
export function getChapterCompletionFromScore(
  score: ChapterScore | undefined,
  chapterId: string,
): ChapterCompletionInfo {
  if (!score) {
    return {
      chapterId,
      status: 'intro_only',
      answeredCount: 0,
      skippedCount: 0,
      reviewedCount: 0,
      totalQuestions: 0,
      completionPercent: 0,
    };
  }
  const reviewedCount = score.answeredCount + score.skippedCount;
  const threshold =
    typeof score.minRequiredItems === 'number' && score.minRequiredItems > 0
      ? score.minRequiredItems
      : score.totalQuestions;
  const status: ChapterCompletionStatus =
    score.availability === 'restricted'
      ? 'intro_only'
      : threshold > 0 && reviewedCount >= threshold
        ? 'completed'
        : reviewedCount > 0
          ? 'in_progress'
          : 'intro_only';

  return {
    chapterId,
    status,
    availability: score.availability,
    cohortRestricted: score.availability === 'restricted',
    minRequiredItems: score.minRequiredItems,
    answeredCount: score.answeredCount,
    skippedCount: score.skippedCount,
    reviewedCount,
    totalQuestions: score.totalQuestions,
    completionPercent: score.completionPercent,
  };
}

/**
 * Computes completion states and aggregate counts across a list of chapters.
 * Chapters restricted for the active age cohort remain visible in `byChapterId`
 * but are excluded from the required `totalChapters` count.
 */
export function computeAllChaptersCompletion(
  chapters: ChapterDefinition[],
  answers: Record<string, LikertValue> | undefined | null,
  demographics?: UserDemographics,
): ChapterCompletionSummary {
  const byChapterId: Record<string, ChapterCompletionInfo> = {};
  let completedCount = 0;
  let inProgressCount = 0;
  let introOnlyCount = 0;
  let requiredTotal = 0;

  for (const ch of chapters) {
    const info = getChapterCompletion(ch, answers, demographics);
    byChapterId[ch.id] = info;
    if (info.cohortRestricted) {
      continue;
    }
    requiredTotal += 1;
    if (info.status === 'completed') {
      completedCount += 1;
    } else if (info.status === 'in_progress') {
      inProgressCount += 1;
    } else {
      introOnlyCount += 1;
    }
  }

  return {
    byChapterId,
    completedCount,
    inProgressCount,
    introOnlyCount,
    totalChapters: requiredTotal,
  };
}

export function getChapterCompletionLabel(
  status: ChapterCompletionStatus,
  lang: Language,
): string {
  if (status === 'completed') {
    return lang === 'ar' ? 'مكتمل' : 'Completed';
  }
  if (status === 'in_progress') {
    return lang === 'ar' ? 'قيد الإجابة' : 'In Progress';
  }
  return lang === 'ar' ? 'قراءة تمهيدية' : 'Intro Reading';
}

export function getChapterCompletionActionLabel(
  status: ChapterCompletionStatus,
  lang: Language,
): string {
  if (status === 'completed') {
    return lang === 'ar' ? 'مراجعة الفصل والنتائج' : 'Review & Results';
  }
  if (status === 'in_progress') {
    return lang === 'ar' ? 'متابعة الاختبار' : 'Continue Test';
  }
  return lang === 'ar' ? 'بدء اختبار الفصل' : 'Start Chapter Test';
}
