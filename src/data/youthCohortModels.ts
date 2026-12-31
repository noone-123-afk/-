import type {
  BilingualText,
  Chapter0ValiditySummary,
  Language,
  Likert0to4Value,
  LikertValue,
  SexOption,
  YouthChapterModule,
  YouthChapterScoreResult,
  YouthEditionReport,
  YouthInputScale,
  YouthItemReview,
  YouthLevelBand,
  YouthSubscaleScore,
} from '../types/platform.ts';
import {
  adaptArabicForSelectedGender,
  applyGenderTokens,
  formatGenderText,
  pickByGender,
} from '../utils/genderPhrasing.ts';

export const YOUTH_COHORT_ID = 'youth' as const;
export const YOUTH_SCHEMA_VERSION = 'YOUTH_V1' as const;
export const YOUTH_AGE_RANGE = { min: 18, max: 29 } as const;

export const YOUTH_LIKERT_LABELS: Array<{ value: 0 | 1 | 2 | 3 | 4; label: BilingualText }> = [
  { value: 0, label: { ar: 'لا ينطبق إطلاقاً', en: 'Never / Not at all' } },
  { value: 1, label: { ar: 'نادراً', en: 'Rarely' } },
  { value: 2, label: { ar: 'أحياناً', en: 'Sometimes' } },
  { value: 3, label: { ar: 'غالباً', en: 'Often' } },
  { value: 4, label: { ar: 'دائماً تقريباً', en: 'Almost Always' } },
];

export function isYouthCohort(ageCohort?: string): ageCohort is 'youth' {
  return ageCohort === YOUTH_COHORT_ID;
}

function clamp100(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

/**
 * Normalizes a Likert response onto the exact 0–4 scale.
 * - `inputScale === '1-5'` (default platform storage): `raw = clamp(round(value) - 1, 0, 4)`
 * - `inputScale === '0-4'` (native 0–4 input): `raw = clamp(round(value), 0, 4)`
 * - Reverse-scored items apply `scored = 4 - raw`.
 */
export function normalizeYouthLikert0to4(
  value: LikertValue | Likert0to4Value | undefined,
  reverse = false,
  inputScale: YouthInputScale = '1-5',
): { raw0to4: number; scored0to4: number } | null {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null;
  let raw: number;
  if (inputScale === '0-4') {
    if (value < 0 || value > 4) return null;
    raw = Math.max(0, Math.min(4, Math.round(value)));
  } else {
    if (value < 1 || value > 5) return null;
    raw = Math.max(0, Math.min(4, Math.round(value) - 1));
  }
  const scored = reverse ? 4 - raw : raw;
  return { raw0to4: raw, scored0to4: scored };
}

/**
 * Exact 0–100 normalization rule:
 * `score_100 = round((sum / (itemsCount * 4)) * 100)`, clamped to `[0, 100]`.
 */
export function normalizeYouthScore0to100(
  scoredSum0to4: number,
  answeredCount: number,
): number | null {
  if (answeredCount <= 0 || !Number.isFinite(scoredSum0to4)) return null;
  return clamp100((scoredSum0to4 / (answeredCount * 4)) * 100);
}

export function getYouthLevelBand(score100: number | null): YouthLevelBand {
  if (score100 === null || !Number.isFinite(score100)) return 'unanswered';
  if (score100 >= 67) return 'high';
  if (score100 >= 34) return 'moderate';
  return 'low';
}

export function getYouthBandLabel(level: YouthLevelBand, lang: Language): string {
  const labels: Record<YouthLevelBand, BilingualText> = {
    high: { ar: 'قوّة واضحة', en: 'Clear Strength' },
    moderate: { ar: 'توازن قيد النمو', en: 'Growing Steadily' },
    low: { ar: 'أولوية للرعاية والتدريب', en: 'Gentle Focus Area' },
    unanswered: { ar: 'لم يُجب بعد', en: 'Not Answered Yet' },
  };
  return labels[level][lang];
}

export function makeYouthGenderLetter(
  forms: { female: BilingualText; male: BilingualText; neutral: BilingualText },
  displayName: string,
  sex?: SexOption,
): BilingualText {
  const picked = pickByGender(sex, forms);
  const safeName = displayName.trim();
  return {
    ar: picked.ar.replace(/\{name\}/g, safeName ? ` ${safeName}` : ''),
    en: picked.en.replace(/\{name\}/g, safeName ? ` ${safeName}` : ''),
  };
}

/**
 * Pure scoring engine for a single dedicated Youth chapter (0–9).
 * Uses exact 0–4 Likert math, reverse-item flipping (`4 - raw`), 0–100 normalization,
 * pairwise direct/reverse consistency scoring, and gender-aware bilingual commentary.
 */
export function computeYouthChapterScore(
  mod: YouthChapterModule,
  answers: Record<string, LikertValue | Likert0to4Value>,
  sex?: SexOption,
  inputScale: YouthInputScale = '1-5',
): YouthChapterScoreResult<string> {
  let totalAnswered = 0;
  let totalSkipped = 0;
  let totalRawSum = 0;
  let totalScoredSum = 0;

  const subscales = {} as Record<string, YouthSubscaleScore<string>>;
  const itemReviews: YouthItemReview<string>[] = [];

  for (const sid of mod.subscaleOrder) {
    const meta = mod.subscales[sid];
    const qs = mod.questions.filter((q) => q.subscaleId === sid);
    let rawSum = 0;
    let scoredSum = 0;
    let count = 0;

    for (const q of qs) {
      const val = answers[q.id];
      if (val === 'skip') {
        totalSkipped += 1;
        continue;
      }
      const norm = normalizeYouthLikert0to4(val, q.reverse, inputScale);
      if (!norm) continue;
      rawSum += norm.raw0to4;
      scoredSum += norm.scored0to4;
      count += 1;
      totalRawSum += norm.raw0to4;
      totalScoredSum += norm.scored0to4;
      totalAnswered += 1;
    }

    const score100 = normalizeYouthScore0to100(scoredSum, count);
    const level = getYouthLevelBand(score100);
    const rawSummary =
      level === 'high'
        ? meta.highNote
        : level === 'moderate'
          ? meta.moderateNote
          : level === 'low'
            ? meta.lowNote
            : {
                ar: 'أجب عن بنود هذا المحور عندما تشعر بالاستعداد لرؤية نتيجتك بدقّة.',
                en: 'Answer this subscale whenever ready to view your calibrated result.',
              };

    subscales[sid] = {
      id: sid,
      label: formatGenderText(meta.label, sex),
      description: formatGenderText(meta.description, sex),
      rawSum0to4: rawSum,
      scoredSum0to4: scoredSum,
      score100,
      level,
      answeredCount: count,
      totalCount: qs.length,
      summary: formatGenderText(rawSummary, sex),
    };
  }

  for (const q of mod.questions) {
    const meta = mod.subscales[q.subscaleId];
    const val = answers[q.id];
    if (val === 'skip') {
      itemReviews.push({
        id: q.id,
        subscaleId: q.subscaleId,
        subscaleLabel: formatGenderText(meta.label, sex),
        reverse: q.reverse,
        situationTag: formatGenderText(q.situationTag, sex),
        text: formatGenderText(q.text, sex),
        selectedValue: 'skip',
        raw0to4: null,
        scored0to4: null,
        normalizedItem100: null,
        band: 'skipped',
        comment: formatGenderText(q.eduComment.skipped, sex),
      });
      continue;
    }
    const norm = normalizeYouthLikert0to4(val, q.reverse, inputScale);
    if (norm) {
      const band: 'low' | 'moderate' | 'high' =
        norm.scored0to4 >= 3 ? 'high' : norm.scored0to4 === 2 ? 'moderate' : 'low';
      itemReviews.push({
        id: q.id,
        subscaleId: q.subscaleId,
        subscaleLabel: formatGenderText(meta.label, sex),
        reverse: q.reverse,
        situationTag: formatGenderText(q.situationTag, sex),
        text: formatGenderText(q.text, sex),
        selectedValue: val,
        raw0to4: norm.raw0to4,
        scored0to4: norm.scored0to4,
        normalizedItem100: normalizeYouthScore0to100(norm.scored0to4, 1),
        band,
        comment: formatGenderText(q.eduComment[band], sex),
      });
      continue;
    }
    itemReviews.push({
      id: q.id,
      subscaleId: q.subscaleId,
      subscaleLabel: formatGenderText(meta.label, sex),
      reverse: q.reverse,
      situationTag: formatGenderText(q.situationTag, sex),
      text: formatGenderText(q.text, sex),
      selectedValue: undefined,
      raw0to4: null,
      scored0to4: null,
      normalizedItem100: null,
      band: 'unanswered',
      comment: formatGenderText(q.eduComment.skipped, sex),
    });
  }

  // Pairwise direct/reverse consistency check across each subscale
  let pairSum = 0;
  let pairCount = 0;
  for (const sid of mod.subscaleOrder) {
    const dirQ = mod.questions.find((q) => q.subscaleId === sid && !q.reverse);
    const revQ = mod.questions.find((q) => q.subscaleId === sid && q.reverse);
    if (!dirQ || !revQ) continue;
    const nd = normalizeYouthLikert0to4(answers[dirQ.id], false, inputScale);
    const nr = normalizeYouthLikert0to4(answers[revQ.id], true, inputScale);
    if (!nd || !nr) continue;
    const absDiff = Math.abs(nd.scored0to4 - nr.scored0to4);
    pairSum += clamp100(((4 - absDiff) / 4) * 100);
    pairCount += 1;
  }

  const consistencyScore100 = pairCount > 0 ? Math.round(pairSum / pairCount) : null;
  const consistencyNote: BilingualText =
    consistencyScore100 === null
      ? {
          ar: 'أجب عن البنود المباشرة والعكسية لتفعيل فحص الاتساق الهادئ.',
          en: 'Answer paired direct and reverse items to activate the calm consistency check.',
        }
      : consistencyScore100 >= 65
        ? {
            ar: 'اتساق جيّد ومطمئن بين الإجابات المباشرة والعكسية.',
            en: 'Steady, reassuring consistency across direct and reverse items.',
          }
        : {
            ar: 'ملاحظة هادئة: يظهر تباين بسيط بين بعض البنود المتقابلة؛ راجعها بهدوء دون استعجال.',
            en: 'Gentle note: slight contrast appears across paired items—review calmly at your pace.',
          };

  const overallScore100 = normalizeYouthScore0to100(totalScoredSum, totalAnswered);
  const overallLevel = getYouthLevelBand(overallScore100);
  const evalCopy = mod.evaluation[overallLevel];

  return {
    chapterId: mod.chapterId,
    schemaKey: mod.schemaKey,
    chapterNumber: mod.chapterNumber,
    cohort: YOUTH_COHORT_ID,
    scale: [0, 4],
    overallScore100,
    overallLevel,
    answeredCount: totalAnswered,
    skippedCount: totalSkipped,
    totalItems: mod.questions.length,
    rawSum0to4: totalRawSum,
    scoredSum0to4: totalScoredSum,
    subscales,
    subscaleOrder: mod.subscaleOrder,
    itemReviews,
    evaluationHeadline: formatGenderText(evalCopy.headline, sex),
    evaluationBody: formatGenderText(evalCopy.body, sex),
    consistencyScore100,
    consistencyNote,
  };
}

export function getYouthItemLiveComment(
  mod: YouthChapterModule,
  questionId: string,
  value: LikertValue | Likert0to4Value | undefined,
  lang: Language,
  sex?: SexOption,
  inputScale: YouthInputScale = '1-5',
): string | null {
  if (value === undefined) return null;
  const q = mod.questions.find((item) => item.id === questionId);
  if (!q) return null;
  if (value === 'skip') {
    const raw = applyGenderTokens(q.eduComment.skipped[lang], lang, sex);
    return lang === 'ar' ? adaptArabicForSelectedGender(raw, sex) : raw;
  }
  const norm = normalizeYouthLikert0to4(value, q.reverse, inputScale);
  if (!norm) return null;
  const band: 'high' | 'moderate' | 'low' =
    norm.scored0to4 >= 3 ? 'high' : norm.scored0to4 === 2 ? 'moderate' : 'low';
  const raw = applyGenderTokens(q.eduComment[band][lang], lang, sex);
  return lang === 'ar' ? adaptArabicForSelectedGender(raw, sex) : raw;
}

export function localizeYouthChapter(
  mod: YouthChapterModule,
  displayName: string,
  sex?: SexOption,
) {
  return {
    badge: formatGenderText(mod.badge, sex),
    title: formatGenderText(mod.title, sex),
    subtitle: formatGenderText(mod.subtitle, sex),
    sensitiveNotice: mod.sensitiveNotice ? formatGenderText(mod.sensitiveNotice, sex) : null,
    openingThought: formatGenderText(mod.openingThought, sex),
    openingLetter: mod.openingLetter(displayName, sex),
    guidanceTalk: (() => {
      const ft = formatGenderText(mod.guidanceTalk, sex);
      return { ar: adaptArabicForSelectedGender(ft.ar, sex), en: ft.en };
    })(),
    companionLetter: mod.companionLetter(displayName, sex),
    gentleDialogue: mod.gentleDialogue.map((t) => ({
      speaker: formatGenderText(t.speaker, sex),
      line: formatGenderText(t.line, sex),
    })),
    exercises: mod.exercises.map((ex) => ({
      ...ex,
      title: formatGenderText(ex.title, sex),
      duration: formatGenderText(ex.duration, sex),
      goal: formatGenderText(ex.goal, sex),
      steps: ex.steps.map((st) => formatGenderText(st, sex)),
      writePrompt: formatGenderText(ex.writePrompt, sex),
    })),
    tips: mod.tips.map((tip) => formatGenderText(tip, sex)),
    story: {
      title: formatGenderText(mod.story.title, sex),
      body: formatGenderText(mod.story.body, sex),
      moral: formatGenderText(mod.story.moral, sex),
    },
    motivationalThoughts: mod.motivationalThoughts.map((th) => formatGenderText(th, sex)),
  };
}

export function resolveYouthChapter0Status(
  ch0Score: YouthChapterScoreResult<string> | null,
  validitySummary?: Chapter0ValiditySummary,
): YouthEditionReport['chapter0Status'] {
  if (validitySummary && validitySummary.answeredCount > 0) {
    if (validitySummary.readingAlert.reasons.includes('high_defensive_perfectionism')) {
      return {
        key: 'defensive_perfectionism',
        label: { ar: 'مثالية دفاعية — قراءة متأنية', en: 'Defensive Perfectionism Note' },
        note: validitySummary.readingAlert.message,
      };
    }
    if (validitySummary.readingAlert.triggered) {
      return {
        key: 'consistency_review',
        label: { ar: 'مراجعة اتساق هادئة', en: 'Calm Consistency Review' },
        note: validitySummary.readingAlert.message,
      };
    }
    return {
      key: 'quiet',
      label: { ar: 'هادئ ومتسق', en: 'Quiet & Consistent' },
      note: validitySummary.readingAlert.message,
    };
  }

  if (!ch0Score || ch0Score.answeredCount === 0) {
    return {
      key: 'unanswered',
      label: { ar: 'لم يُجب الفصل 0 بعد', en: 'Chapter 0 Pending' },
      note: {
        ar: 'إكمال الفصل 0 (6 بنود) يفعّل فحص الصدق والاتساق والمثالية الدفاعية لنسخة الشباب.',
        en: 'Completing Chapter 0 (6 items) activates honesty, consistency & defensive checks.',
      },
    };
  }

  const defScore = ch0Score.subscales['defensive_perfectionism']?.score100 ?? null;
  if (defScore !== null && defScore >= 67) {
    return {
      key: 'defensive_perfectionism',
      label: { ar: 'مثالية دفاعية — قراءة متأنية', en: 'Defensive Perfectionism Note' },
      note: {
        ar: `مؤشر المثالية الدفاعية مرتفع (${defScore}/100)؛ يُفضّل قراءة النتائج بروح واقعية ومرنة.`,
        en: `Defensive perfectionism is elevated (${defScore}/100); read results flexibly with real-life examples.`,
      },
    };
  }

  if (ch0Score.consistencyScore100 !== null && ch0Score.consistencyScore100 < 65) {
    return {
      key: 'consistency_review',
      label: { ar: 'مراجعة اتساق هادئة', en: 'Calm Consistency Review' },
      note: ch0Score.consistencyNote,
    };
  }

  return {
    key: 'quiet',
    label: { ar: 'هادئ ومتسق', en: 'Quiet & Consistent' },
    note: {
      ar: 'إجابات الفصل 0 متسقة وواقعية وتمنح قراءة واضحة ومطمئنة لبقية الفصول.',
      en: 'Chapter 0 responses are steady and grounded, providing a reliable lens for remaining chapters.',
    },
  };
}
