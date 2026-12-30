import {
  COHORT_MATRIX_VERSION,
  getCohortChapterRule,
  getNormativeCalibration,
} from '../data/cohortMatrix.ts';
import type {
  BilingualText,
  ChapterDefinition,
  ChapterScore,
  LikertValue,
  SubscaleScore,
  UserDemographics,
} from '../types/platform.ts';

function clampScore(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function getBandForScore(score: number | null): SubscaleScore['band'] {
  if (score === null) return 'unanswered';
  if (score >= 68) return 'high';
  if (score >= 42) return 'balanced';
  return 'developing';
}

export function getBandLabel(
  band: SubscaleScore['band'],
  lang: 'ar' | 'en',
): string {
  const labels: Record<SubscaleScore['band'], BilingualText> = {
    high: { ar: 'حضور مرتفع', en: 'High Presence' },
    balanced: { ar: 'توازن وسطي', en: 'Balanced' },
    developing: { ar: 'مجال للنمو واللطف', en: 'Growth Focus' },
    unanswered: { ar: 'لم يُجب بعد', en: 'Not Answered' },
  };
  return labels[band][lang];
}

export function scoreChapter(
  chapter: ChapterDefinition,
  answers: Record<string, LikertValue>,
  demographics?: UserDemographics,
): ChapterScore {
  const norm = getNormativeCalibration(demographics, chapter.id);
  const cohortRule = getCohortChapterRule(
    demographics,
    chapter.id,
    chapter.questions.length,
  );
  const cohortKey = demographics
    ? `${demographics.ageCohort}:${demographics.sex}`
    : undefined;

  let totalAnswered = 0;
  let totalSkipped = 0;

  const subscaleScores: SubscaleScore[] = chapter.subscales.map((subscale) => {
    const qs = chapter.questions.filter((q) => q.subscaleId === subscale.id);
    let sum0to4 = 0;
    let weightTotal = 0;
    let count = 0;

    for (const q of qs) {
      const val = answers[q.id];
      if (val === 'skip') {
        totalSkipped += 1;
        continue;
      }
      if (typeof val === 'number' && val >= 1 && val <= 5) {
        // Normalize stored 1–5 Likert response to 0–4 scale; reverse uses 4 - raw.
        const raw0to4 = val - 1;
        const adjusted0to4 = q.reverse ? 4 - raw0to4 : raw0to4;
        const baseWeight = typeof q.weight === 'number' && q.weight > 0 ? q.weight : 1;
        const w = baseWeight * norm.weightMultiplier;
        sum0to4 += adjusted0to4 * w;
        weightTotal += w;
        count += 1;
        totalAnswered += 1;
      }
    }

    const rawSubScore =
      weightTotal > 0 ? clampScore(((sum0to4 / weightTotal) / 4) * 100) : null;
    const score =
      rawSubScore !== null
        ? demographics
          ? clampScore(rawSubScore + norm.offset0to100)
          : rawSubScore
        : null;
    return {
      subscale,
      score,
      answeredCount: count,
      totalCount: qs.length,
      band: getBandForScore(score),
    };
  });

  // Compute raw (unadjusted) chapter average from 0–4 math for transparent display.
  let rawSubSum = 0;
  let rawSubCount = 0;
  for (const subscale of chapter.subscales) {
    const qs = chapter.questions.filter((q) => q.subscaleId === subscale.id);
    let sSum = 0;
    let sWeight = 0;
    for (const q of qs) {
      const val = answers[q.id];
      if (typeof val === 'number' && val >= 1 && val <= 5) {
        const raw0to4 = val - 1;
        const adjusted0to4 = q.reverse ? 4 - raw0to4 : raw0to4;
        const baseWeight = typeof q.weight === 'number' && q.weight > 0 ? q.weight : 1;
        sSum += adjusted0to4 * baseWeight;
        sWeight += baseWeight;
      }
    }
    if (sWeight > 0) {
      rawSubSum += clampScore(((sSum / sWeight) / 4) * 100);
      rawSubCount += 1;
    }
  }
  const rawOverallScore =
    rawSubCount > 0 ? Math.round(rawSubSum / rawSubCount) : null;

  const scoredSubscales = subscaleScores.filter(
    (s): s is SubscaleScore & { score: number } => s.score !== null,
  );

  const overallScore =
    scoredSubscales.length > 0
      ? Math.round(
          scoredSubscales.reduce((acc, s) => acc + s.score, 0) /
            scoredSubscales.length,
        )
      : null;

  const sortedDesc = [...scoredSubscales].sort((a, b) => b.score - a.score);
  const dominantSubscale = sortedDesc[0] ?? null;
  const growthSubscale =
    sortedDesc.length > 1 ? sortedDesc[sortedDesc.length - 1] : null;

  const totalQuestions = chapter.questions.length;
  const denominator =
    demographics && cohortRule.availability !== 'restricted' && cohortRule.minRequiredItems > 0
      ? cohortRule.minRequiredItems
      : totalQuestions;
  const completionPercent =
    denominator > 0
      ? Math.min(100, Math.round(((totalAnswered + totalSkipped) / denominator) * 100))
      : 0;

  return {
    chapterId: chapter.id,
    overallScore,
    rawOverallScore,
    normAdjustment: norm.offset0to100,
    normReferenceMean: norm.referenceMean0to100,
    cohortKey,
    cohortMatrixVersion: demographics?.cohortMatrixVersion ?? COHORT_MATRIX_VERSION,
    minRequiredItems: cohortRule.minRequiredItems,
    availability: cohortRule.availability,
    answeredCount: totalAnswered,
    skippedCount: totalSkipped,
    totalQuestions,
    completionPercent,
    subscaleScores,
    dominantSubscale,
    growthSubscale,
  };
}

/**
 * Weighted overall chapter score using each scored subscale's answeredCount
 * so smaller subscales do not outweigh larger ones. Keeps `scoreChapter().overallScore`
 * unchanged for backward compatibility.
 */
export function scoreChapterWeighted(
  chapter: ChapterDefinition,
  answers: Record<string, LikertValue>,
  demographics?: UserDemographics,
): number | null {
  let sum = 0;
  let count = 0;
  for (const s of scoreChapter(chapter, answers, demographics).subscaleScores) {
    if (s.score !== null && s.answeredCount > 0) {
      sum += s.score * s.answeredCount;
      count += s.answeredCount;
    }
  }
  return count > 0 ? Math.round(sum / count) : null;
}

export function suggestBookPhrase(
  chapters: ChapterDefinition[],
  scores: Record<string, ChapterScore>,
): BilingualText {
  const personality = scores['personality']?.dominantSubscale?.subscale.id;
  const ei = scores['emotional-intelligence']?.dominantSubscale?.subscale.id;
  const values = scores['values']?.dominantSubscale?.subscale.id;

  // Match bespoke epigraph to strongest measured dimension
  if (ei === 'empathy' || personality === 'agreeableness') {
    return {
      ar: 'حين تفهم قلبك بصدق، تصبح رِقّتك قوةً لا تنكسر وحضورك مأوىً آمناً لنفسك ولمن تحب.',
      en: 'When you listen honestly to your own heart, gentleness becomes an unbreakable strength.',
    };
  }
  if (personality === 'openness' || values === 'growth') {
    return {
      ar: 'أنت لا تُكتشف مرّةً واحدة؛ أنت رحلةٌ من الأسئلة الصادقة التي تُنير ما كان مخفيّاً في داخلك.',
      en: 'You are not discovered all at once; you unfold through honest questions and quiet reflection.',
    };
  }
  if (personality === 'conscientiousness' || values === 'competence') {
    return {
      ar: 'الثبات الحقيقي لا يعني الكمال، بل أن تعود إلى ذاتك بوعيٍ ورحمة في كل خطوة تبنيها.',
      en: 'True steadiness is not perfection; it is returning to yourself with clarity at every step.',
    };
  }
  if (values === 'autonomy') {
    return {
      ar: 'الحرية الأعمق أن تعرف ما ينبض باسمك حقاً، ثم تمضي نحوه بسلامٍ لا يحتاج لإثبات.',
      en: 'The deepest freedom is knowing what genuinely belongs to your life and walking toward it calmly.',
    };
  }
  if (values === 'contribution' || values === 'belonging') {
    return {
      ar: 'أثرُ الإنسان يولد حين يلتقي صدقه الداخلي بصلته الدافئة بالآخرين.',
      en: 'A meaningful life takes shape where inner honesty meets warm connection with others.',
    };
  }

  // Warm default if user hasn't answered yet
  const completedCount = chapters.filter(
    (ch) => (scores[ch.id]?.completionPercent ?? 0) > 0,
  ).length;
  if (completedCount === 0) {
    return {
      ar: 'كلّ رحلةٍ نحو الفهم تبدأ بصفحةٍ بيضاء وشجاعةٍ هادئة لرؤية الذات كما هي.',
      en: 'Every journey toward clarity begins with an open page and quiet courage to see yourself as you are.',
    };
  }

  return {
    ar: 'الوعيُ لا يمحو ما مررتَ به، لكنه يمنحك لغةً جديدة لتحويل الخبرة إلى حكمةٍ وسلام.',
    en: 'Awareness does not erase what you lived through; it gives you a new language to turn experience into wisdom.',
  };
}

export function normalizeLikert0to4(
  value: LikertValue | undefined,
  reverse = false,
): number | null {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 1 || value > 5) {
    return null;
  }
  const raw = Math.max(0, Math.min(4, Math.round(value) - 1));
  return reverse ? 4 - raw : raw;
}

export function getValidityLevelBand(
  score100: number | null,
): 'low' | 'moderate' | 'high' | 'unanswered' {
  if (score100 === null || !Number.isFinite(score100)) return 'unanswered';
  if (score100 >= 67) return 'high';
  if (score100 >= 34) return 'moderate';
  return 'low';
}

export function getValidityLevelLabel(
  band: 'low' | 'moderate' | 'high' | 'unanswered',
  lang: 'ar' | 'en',
): string {
  const labels = {
    low: { ar: 'منخفض (0–33)', en: 'Low (0–33)' },
    moderate: { ar: 'متوسط (34–66)', en: 'Moderate (34–66)' },
    high: { ar: 'مرتفع (67–100)', en: 'High (67–100)' },
    unanswered: { ar: 'غير مجاب بعد', en: 'Not Answered' },
  };
  return labels[band][lang];
}

interface Chapter0SubscaleSpec {
  id: 'surface_honesty' | 'internal_consistency' | 'defensive_perfectionism';
  label: BilingualText;
  items: Array<{ id: string; reverse: boolean }>;
}

const CHAPTER_0_SUBSCALES: Chapter0SubscaleSpec[] = [
  {
    id: 'surface_honesty',
    label: { ar: 'الصدق الظاهري', en: 'Surface Honesty' },
    items: [
      { id: 'VL-3', reverse: true },
      { id: 'VL-5', reverse: false },
      { id: 'VL-6', reverse: true },
    ],
  },
  {
    id: 'internal_consistency',
    label: { ar: 'الاتساق الداخلي', en: 'Internal Consistency' },
    items: [
      { id: 'VL-7', reverse: false },
      { id: 'VL-8', reverse: true },
      { id: 'VL-9', reverse: false },
    ],
  },
  {
    id: 'defensive_perfectionism',
    label: { ar: 'الدفاعية الكمالية', en: 'Defensive Perfectionism' },
    items: [
      { id: 'VL-1', reverse: false },
      { id: 'VL-2', reverse: false },
      { id: 'VL-4', reverse: false },
      { id: 'VL-10', reverse: false },
    ],
  },
];

const CHAPTER_0_OPPOSING_PAIRS: Array<{
  pairId: string;
  itemA: string;
  reverseA: boolean;
  itemB: string;
  reverseB: boolean;
  label: BilingualText;
}> = [
  {
    pairId: 'em2_vs_vl3',
    itemA: 'EM-2',
    reverseA: false,
    itemB: 'VL-3',
    reverseB: true,
    label: {
      ar: 'إخفاء الاحتياج العاطفي مقابل إظهار الحاجة للدعم',
      en: 'Hiding emotional needs vs. comfort asking for support',
    },
  },
  {
    pairId: 'vl5_vs_vl6',
    itemA: 'VL-5',
    reverseA: false,
    itemB: 'VL-6',
    reverseB: true,
    label: {
      ar: 'الاعتراف بالضعف والتناقضات مقابل إخفاء الأخطاء',
      en: 'Admitting everyday weakness vs. hiding personal mistakes',
    },
  },
  {
    pairId: 'vl7_vs_vl8',
    itemA: 'VL-7',
    reverseA: false,
    itemB: 'VL-8',
    reverseB: true,
    label: {
      ar: 'مراجعة الحكم عند التسرّع مقابل التمسّك الصلب بالرأي الأول',
      en: 'Revising hasty judgments vs. clinging rigidly to first opinion',
    },
  },
  {
    pairId: 'vl1_vs_ts1',
    itemA: 'VL-1',
    reverseA: false,
    itemB: 'TS-1',
    reverseB: true,
    label: {
      ar: 'نفي أي توتر بالطفولة مقابل الإقرار بمواقف ضاغطة',
      en: 'Claiming zero childhood tension vs. reporting stressful events',
    },
  },
];

function readChapter0ItemValue(
  id: string,
  answers: Record<string, LikertValue>,
): LikertValue | undefined {
  if (answers[id] !== undefined) return answers[id];
  if (/^VL-[1-4]$/.test(id)) {
    return answers[`V-${id.slice(3)}`];
  }
  return undefined;
}

/**
 * Pure Chapter 0 (`chapter_0` / `ext-validity`) scoring engine using exact 0–4 Likert math:
 * - Reversed items use `reversed = 4 - raw` (validated within 0..4).
 * - Subscale normalized score uses `score_100 = (sum / (itemsCount * 4)) * 100`.
 * - Internal consistency evaluates opposing-phrased item pairs (lower |diff| = higher consistency).
 * - Activates a gentle, non-clinical `readingAlert` when defensive perfectionism >= 67 or
 *   when opposing-pair contradictions / low internal consistency are detected.
 */
export function computeChapter0Validity(
  answers: Record<string, LikertValue>,
): import('../types/platform.ts').Chapter0ValiditySummary {
  const subscales = {} as import('../types/platform.ts').Chapter0ValiditySummary['subscales'];
  let totalAnswered = 0;
  let totalItems = 0;

  for (const spec of CHAPTER_0_SUBSCALES) {
    let sum = 0;
    let count = 0;
    for (const item of spec.items) {
      totalItems += 1;
      const val = readChapter0ItemValue(item.id, answers);
      const adj = normalizeLikert0to4(val, item.reverse);
      if (adj !== null) {
        sum += adj;
        count += 1;
        totalAnswered += 1;
      }
    }
    const score100 =
      count > 0 ? clampScore((sum / (count * 4)) * 100) : null;
    subscales[spec.id] = {
      id: spec.id,
      label: spec.label,
      score100,
      level: getValidityLevelBand(score100),
      answeredCount: count,
      totalCount: spec.items.length,
    };
  }

  const pairs: import('../types/platform.ts').ConsistencyPairResult[] = [];
  let contradictionCount = 0;

  for (const p of CHAPTER_0_OPPOSING_PAIRS) {
    const valA = readChapter0ItemValue(p.itemA, answers);
    const valB = readChapter0ItemValue(p.itemB, answers);
    const rawA = normalizeLikert0to4(valA, false);
    const rawB = normalizeLikert0to4(valB, false);
    if (rawA === null || rawB === null) continue;
    const adjustedA = p.reverseA ? 4 - rawA : rawA;
    const adjustedB = p.reverseB ? 4 - rawB : rawB;
    const absDiff = Math.abs(adjustedA - adjustedB);
    const pairScore100 = clampScore(((4 - absDiff) / 4) * 100);
    const contradictory = absDiff >= 2;
    if (contradictory) contradictionCount += 1;
    pairs.push({
      pairId: p.pairId,
      itemA: p.itemA,
      itemB: p.itemB,
      label: p.label,
      rawA,
      rawB,
      adjustedA,
      adjustedB,
      absDiff,
      pairScore100,
      contradictory,
    });
  }

  const consistencyIndex =
    pairs.length > 0
      ? clampScore(pairs.reduce((acc, p) => acc + p.pairScore100, 0) / pairs.length)
      : null;

  // Blend opposing-pair consistency into the internal_consistency subscale when pairs exist
  const itemInternalScore = subscales.internal_consistency.score100;
  const effectiveInternalConsistency =
    consistencyIndex !== null
      ? itemInternalScore !== null
        ? clampScore(consistencyIndex * 0.75 + itemInternalScore * 0.25)
        : consistencyIndex
      : itemInternalScore;

  if (effectiveInternalConsistency !== null) {
    subscales.internal_consistency = {
      ...subscales.internal_consistency,
      score100: effectiveInternalConsistency,
      level: getValidityLevelBand(effectiveInternalConsistency),
    };
  }

  const defensiveScore = subscales.defensive_perfectionism.score100;
  const surfaceHonestyScore = subscales.surface_honesty.score100;

  const reasons: string[] = [];
  if (defensiveScore !== null && defensiveScore >= 67) {
    reasons.push('high_defensive_perfectionism');
  }
  if (contradictionCount > 0) {
    reasons.push('opposing_pair_contradiction');
  }
  if (
    effectiveInternalConsistency !== null &&
    (pairs.length > 0 || subscales.internal_consistency.answeredCount >= 2) &&
    effectiveInternalConsistency <= 50
  ) {
    reasons.push('low_internal_consistency');
  }

  const alertTriggered = reasons.length > 0;
  const elevated =
    (defensiveScore !== null && defensiveScore >= 67) ||
    contradictionCount >= 2 ||
    (consistencyIndex !== null && consistencyIndex <= 33);

  let status: import('../types/platform.ts').Chapter0ValiditySummary['status'] =
    'incomplete';
  if (totalAnswered >= 1 || pairs.length >= 1) {
    if (defensiveScore !== null && defensiveScore >= 67) {
      status = 'high_idealization';
    } else if (
      alertTriggered ||
      (defensiveScore !== null && defensiveScore >= 44)
    ) {
      status = 'valid_with_caveat';
    } else {
      status = 'valid';
    }
  }

  const severity: 'none' | 'gentle' | 'elevated' = !alertTriggered
    ? 'none'
    : elevated
      ? 'elevated'
      : 'gentle';

  const alertPartsAr: string[] = [];
  const alertPartsEn: string[] = [];
  if (reasons.includes('high_defensive_perfectionism')) {
    alertPartsAr.push(
      `ارتفاع مؤشر الدفاعية الكمالية (${defensiveScore}/100)، مما قد يشير إلى ميل طبيعي لإظهار صورة متماسكة أو مثالية`,
    );
    alertPartsEn.push(
      `elevated defensive perfectionism (${defensiveScore}/100), suggesting a natural pull toward a polished, ideal self-image`,
    );
  }
  if (reasons.includes('opposing_pair_contradiction') || reasons.includes('low_internal_consistency')) {
    alertPartsAr.push(
      `تباين ملحوظ في البنود المتقابلة الصياغة (مؤشر الاتساق ${effectiveInternalConsistency ?? consistencyIndex ?? '—'}/100، عدد التناقضات: ${contradictionCount})، وهو أمر قد ينتج عن التسرّع أو التشتّت أثناء الإجابة`,
    );
    alertPartsEn.push(
      `variance across opposing-phrased items (consistency ${effectiveInternalConsistency ?? consistencyIndex ?? '—'}/100, contradictions: ${contradictionCount}), which can reflect rushing or distraction while answering`,
    );
  }

  const readingAlert: import('../types/platform.ts').Chapter0ReadingAlert = alertTriggered
    ? {
        triggered: true,
        severity,
        reasons,
        title: {
          ar: 'تنبيه القراءة: ملاحظة منهجية هادئة حول دقة القراءة',
          en: 'Reading Alert: Gentle Methodological Note',
        },
        message: {
          ar: `رصد الفصل 0 (مقياس الصدق والاتساق والمثالية الدفاعية) ${alertPartsAr.join('، إضافة إلى ')}. هذا التنبيه ليس حكماً أو تشخيصاً سريرياً ولا يعني عدم الصدق المتعمّد؛ بل يوضّح أن بعض الفصول قد تعكس صورةً مثاليةً أو متأثرةً بالتسرّع.`,
          en: `Chapter 0 noted ${alertPartsEn.join(' alongside ')}. This is not a judgment, label, or clinical diagnosis, and never implies deliberate dishonesty; it simply notes that some chapters may reflect an idealized self-view or rushed pacing.`,
        },
        suggestion: {
          ar: 'يمكنك متابعة قراءة الكتاب وتوليده بشكل طبيعي، ونقترح إعادة قراءة الفصول البارزة بهدوء مع ربط كل إجابة بمثال حياتي واقعي من الشهر الماضي.',
          en: 'You may read and generate the book normally. We gently suggest revisiting key chapters calmly while anchoring each statement in one concrete real-life example from the past month.',
        },
      }
    : {
        triggered: false,
        severity: 'none',
        reasons: [],
        title: {
          ar: 'قراءة متسقة وواقعية',
          en: 'Consistent & Grounded Reading',
        },
        message: {
          ar:
            totalAnswered >= 1 || pairs.length >= 1
              ? 'تشير مؤشرات الفصل 0 الحالية إلى اتساقٍ مقبول وتوازن واقعي بين البنود دون ارتفاع ملحوظ في الدفاعية الكمالية.'
              : 'لم تُستكمَل بنود الفصل 0 بعد؛ إكمالها يفعّل مؤشر الصدق والاتساق وتنبيه القراءة التلقائي.',
          en:
            totalAnswered >= 1 || pairs.length >= 1
              ? 'Current Chapter 0 indicators suggest steady consistency and grounded realism with no elevated defensive perfectionism.'
              : 'Chapter 0 items have not been completed yet; completing them activates the consistency check and automatic Reading Alert.',
        },
        suggestion: {
          ar: 'أبقِ قراءتك متأنية واربط نتائج كل فصل بأمثلة عملية من يومك.',
          en: 'Keep reading at a calm pace and anchor reflections in everyday examples.',
        },
      };

  return {
    chapterId: 'ext-validity',
    schemaKey: 'chapter_0',
    scale: [0, 4],
    status,
    subscales,
    consistencyIndex,
    contradictionCount,
    pairsChecked: pairs.length,
    pairs,
    surfaceHonestyScore,
    internalConsistencyScore: effectiveInternalConsistency,
    defensivePerfectionismScore: defensiveScore,
    answeredCount: totalAnswered,
    totalItems,
    readingAlert,
  };
}

export { computeChildChapter1Score } from '../data/childChapter1.ts';
export { computeChildChapter2Score } from '../data/childChapter2.ts';
export { computeChildChapter3Score } from '../data/childChapter3.ts';
export { computeChildChapter5Score } from '../data/childChapter5.ts';
export { computeChildChapter6Score } from '../data/childChapter6.ts';
export { computeChildChapter7Score } from '../data/childChapter7.ts';
export { computeChildChapter8Score } from '../data/childChapter8.ts';
export { computeChildChapter9Score } from '../data/childChapter9.ts';
export { computeChildChapter10Score } from '../data/childChapter10.ts';
export { computeChildChapter11Score } from '../data/childChapter11.ts';
export { computeChildChapter12Score } from '../data/childChapter12.ts';
export { computeChildChapter13Score } from '../data/childChapter13.ts';
export { computeChildChapter14Score } from '../data/childChapter14.ts';
export { computeStandaloneBullyingScore } from '../data/standaloneBullying.ts';
export { computeTeenBodyExerciseScore } from '../data/teenBodyExercise.ts';
export { computeTeenChapterScoreById } from '../data/teenChapterRegistry.ts';
export { computeYouthAdultSupplement } from '../data/youthAdultEdition.ts';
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
} from '../data/youthChapterRegistry.ts';
export {
  computeYouthBookReport,
  computeYouthChapterScore,
  computeYouthChapterScoreById,
  normalizeYouthLikert0to4,
  normalizeYouthScore0to100,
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
  scoreWleisResponses,
  YOUTH_CLOSING_APPENDICES_MAP,
  YOUTH_EXTENDED_BATTERY_MAP,
} from '../data/youthChapterRegistry.ts';
export type {
  AdultOlderChapterScoreWithCI,
  AdultOlderCohortId,
  AdultOlderEditionReport,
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
} from '../data/adultOlderRegistry.ts';
export {
  computeAdultOlderBookReport,
  computeCronbachAlpha,
  computeProfileBalanceIndex,
  computeScoreConfidenceInterval95,
  computeStandardErrorOfMeasurement,
  computeWithinPersonSD,
  getAdultOlderSpec,
  getCohortChapterModules,
  getPeerReviewedBibliography,
  isAdultOrOlderCohort,
  scoreBrsResponses,
  scoreCbiResponses,
  scoreMlqResponses,
  scoreMspssResponses,
  scorePss10Responses,
  scoreSwlsResponses,
  scoreUls8Responses,
  scoreWho5Responses,
} from '../data/adultOlderRegistry.ts';
