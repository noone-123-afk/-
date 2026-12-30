import type { BilingualText } from '../types/platform.ts';

/**
 * Authentic, mathematically verified scoring engines & Classical Test Theory (CTT)
 * analytical utilities for the Adult (26–59) and Older Adult (60+) editions.
 *
 * Includes exact published reverse keys, scoring ranges, descriptive bands, and
 * non-diagnostic safety referrals — ZERO verbatim copyrighted item text embedded.
 */

function clamp100(v: number): number {
  return Math.max(0, Math.min(100, Math.round(v)));
}

function round2(v: number): number {
  return Math.round(v * 100) / 100;
}

function linearNorm(mean: number | null, min: number, max: number): number | null {
  if (mean === null || !Number.isFinite(mean) || max <= min) return null;
  return clamp100(((mean - min) / (max - min)) * 100);
}

// ============================================================================
// Classical Test Theory (CTT) Analytical Utilities
// ============================================================================

/**
 * Computes Cronbach's alpha (`α = (k / (k - 1)) * (1 - Σvar_i / var_total)`)
 * from a participants × items numeric matrix for real sample validation studies.
 */
export function computeCronbachAlpha(matrix: number[][]): number | null {
  if (matrix.length < 2) return null;
  const k = matrix[0]?.length ?? 0;
  if (k < 2) return null;
  const validRows = matrix.filter((row) => row.length === k && row.every(Number.isFinite));
  if (validRows.length < 2) return null;

  const variance = (arr: number[]) => {
    const mean = arr.reduce((a, b) => a + b, 0) / arr.length;
    return arr.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / (arr.length - 1);
  };

  let sumItemVar = 0;
  for (let j = 0; j < k; j += 1) {
    sumItemVar += variance(validRows.map((r) => r[j]));
  }
  const totals = validRows.map((r) => r.reduce((a, b) => a + b, 0));
  const totalVar = variance(totals);
  if (totalVar <= 0) return null;

  const alpha = (k / (k - 1)) * (1 - sumItemVar / totalVar);
  return round2(Math.max(-1, Math.min(1, alpha)));
}

/**
 * Standard Error of Measurement: `SEM = SD * sqrt(1 - reliabilityAlpha)`.
 */
export function computeStandardErrorOfMeasurement(
  sd: number,
  reliabilityAlpha: number,
): number {
  const safeAlpha = Math.max(0, Math.min(1, reliabilityAlpha));
  const safeSd = Math.max(0, sd);
  return round2(safeSd * Math.sqrt(1 - safeAlpha));
}

/**
 * Approximate 95% confidence interval (`score ± 1.96 * SEM`) around a normalized 0–100 score,
 * using the instrument's published reliability alpha and reference scale SD.
 */
export function computeScoreConfidenceInterval95(
  score0to100: number | null,
  reliabilityAlpha: number,
  referenceScaleSD = 18,
): { lower: number; upper: number; sem: number } | null {
  if (score0to100 === null || !Number.isFinite(score0to100)) return null;
  const sem = computeStandardErrorOfMeasurement(referenceScaleSD, reliabilityAlpha);
  const margin = 1.96 * sem;
  return {
    lower: clamp100(score0to100 - margin),
    upper: clamp100(score0to100 + margin),
    sem,
  };
}

export function computeWithinPersonSD(values: number[]): number | null {
  if (values.length < 2) return null;
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const v = values.reduce((acc, x) => acc + Math.pow(x - mean, 2), 0) / values.length;
  return round2(Math.sqrt(v));
}

export function computeProfileBalanceIndex(scores: Array<number | null>): {
  mean: number | null;
  min: number | null;
  max: number | null;
  spread: number | null;
  sd: number | null;
} {
  const valid = scores.filter((s): s is number => typeof s === 'number' && Number.isFinite(s));
  if (valid.length === 0) {
    return { mean: null, min: null, max: null, spread: null, sd: null };
  }
  const min = Math.min(...valid);
  const max = Math.max(...valid);
  const mean = round2(valid.reduce((a, b) => a + b, 0) / valid.length);
  return {
    mean,
    min,
    max,
    spread: round2(max - min),
    sd: computeWithinPersonSD(valid),
  };
}

// ============================================================================
// 1. PSS-10 — Perceived Stress Scale (Cohen, Kamarck, & Mermelstein, 1983)
// Exact reverse items: [4, 5, 7, 8], scale 0–4, raw sum 0–40
// Bands: 0–13 low, 14–26 moderate, 27–40 high
// ============================================================================

export interface Pss10ScoreResult {
  instrumentCode: 'PSS-10';
  answeredCount: number;
  totalItems: 10;
  rawSum0to40: number | null;
  score0to100: number | null;
  band: 'low' | 'moderate' | 'high' | 'unanswered';
  bandLabel: BilingualText;
  reverseItemNumbers: [4, 5, 7, 8];
  uniformCrossSexScoring: true;
}

export function scorePss10Responses(
  responses: Record<number, number | undefined>,
): Pss10ScoreResult {
  const reverse = new Set([4, 5, 7, 8]);
  let sum = 0;
  let count = 0;
  for (let i = 1; i <= 10; i += 1) {
    const raw = responses[i];
    if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < 0 || raw > 4) continue;
    const c = Math.round(raw);
    sum += reverse.has(i) ? 4 - c : c;
    count += 1;
  }
  const rawSum0to40 = count === 10 ? sum : null;
  const score0to100 = count > 0 ? clamp100((sum / (count * 4)) * 100) : null;
  const band: Pss10ScoreResult['band'] =
    rawSum0to40 === null
      ? 'unanswered'
      : rawSum0to40 <= 13
        ? 'low'
        : rawSum0to40 <= 26
          ? 'moderate'
          : 'high';
  const labels: Record<Pss10ScoreResult['band'], BilingualText> = {
    low: { ar: 'ضغط مُدرَك منخفض (0–13)', en: 'Low Perceived Stress (0–13)' },
    moderate: { ar: 'ضغط مُدرَك متوسط (14–26)', en: 'Moderate Perceived Stress (14–26)' },
    high: { ar: 'ضغط مُدرَك مرتفع (27–40)', en: 'High Perceived Stress (27–40)' },
    unanswered: { ar: 'غير مكتمل', en: 'Incomplete' },
  };
  return {
    instrumentCode: 'PSS-10',
    answeredCount: count,
    totalItems: 10,
    rawSum0to40,
    score0to100,
    band,
    bandLabel: labels[band],
    reverseItemNumbers: [4, 5, 7, 8],
    uniformCrossSexScoring: true,
  };
}

// ============================================================================
// 2. SWLS — Satisfaction with Life Scale (Diener et al., 1985)
// 5 items, scale 1–7, raw sum 5–35, zero reverse items
// ============================================================================

export interface SwlsScoreResult {
  instrumentCode: 'SWLS';
  answeredCount: number;
  totalItems: 5;
  rawSum5to35: number | null;
  score0to100: number | null;
  bandLabel: BilingualText;
  uniformCrossSexScoring: true;
}

export function scoreSwlsResponses(
  responses: Record<number, number | undefined>,
): SwlsScoreResult {
  let sum = 0;
  let count = 0;
  for (let i = 1; i <= 5; i += 1) {
    const raw = responses[i];
    if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < 1 || raw > 7) continue;
    sum += Math.round(raw);
    count += 1;
  }
  const rawSum5to35 = count === 5 ? sum : null;
  const mean = count > 0 ? sum / count : null;
  const score0to100 = linearNorm(mean, 1, 7);

  let bandLabel: BilingualText = { ar: 'غير مكتمل', en: 'Incomplete' };
  if (rawSum5to35 !== null) {
    if (rawSum5to35 >= 31) bandLabel = { ar: 'راضٍ جداً عن الحياة (31–35)', en: 'Extremely Satisfied (31–35)' };
    else if (rawSum5to35 >= 26) bandLabel = { ar: 'راضٍ (26–30)', en: 'Satisfied (26–30)' };
    else if (rawSum5to35 >= 21) bandLabel = { ar: 'راضٍ إلى حد ما (21–25)', en: 'Slightly Satisfied (21–25)' };
    else if (rawSum5to35 === 20) bandLabel = { ar: 'محايد (20)', en: 'Neutral (20)' };
    else if (rawSum5to35 >= 15) bandLabel = { ar: 'غير راضٍ قليلاً (15–19)', en: 'Slightly Dissatisfied (15–19)' };
    else if (rawSum5to35 >= 10) bandLabel = { ar: 'غير راضٍ (10–14)', en: 'Dissatisfied (10–14)' };
    else bandLabel = { ar: 'غير راضٍ جداً (5–9)', en: 'Extremely Dissatisfied (5–9)' };
  }

  return {
    instrumentCode: 'SWLS',
    answeredCount: count,
    totalItems: 5,
    rawSum5to35,
    score0to100,
    bandLabel,
    uniformCrossSexScoring: true,
  };
}

// ============================================================================
// 3. WHO-5 — Well-Being Index (WHO, 1998 / Topp et al., 2015)
// 5 items, scale 0–5, raw 0–25 multiplied by 4 => 0–100. < 52 => gentle check-in
// ============================================================================

export interface Who5ScoreResult {
  instrumentCode: 'WHO-5';
  answeredCount: number;
  totalItems: 5;
  rawSum0to25: number | null;
  percentageScore0to100: number | null;
  /** True when percentageScore0to100 < 52 (non-diagnostic prompt for a friendly clinician check). */
  recommendGentleClinicianCheck: boolean;
  uniformCrossSexScoring: true;
}

export function scoreWho5Responses(
  responses: Record<number, number | undefined>,
): Who5ScoreResult {
  let sum = 0;
  let count = 0;
  for (let i = 1; i <= 5; i += 1) {
    const raw = responses[i];
    if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < 0 || raw > 5) continue;
    sum += Math.round(raw);
    count += 1;
  }
  const rawSum0to25 = count === 5 ? sum : null;
  const percentageScore0to100 = rawSum0to25 !== null ? clamp100(rawSum0to25 * 4) : null;

  return {
    instrumentCode: 'WHO-5',
    answeredCount: count,
    totalItems: 5,
    rawSum0to25,
    percentageScore0to100,
    recommendGentleClinicianCheck:
      percentageScore0to100 !== null && percentageScore0to100 < 52,
    uniformCrossSexScoring: true,
  };
}

// ============================================================================
// 4. MSPSS — Perceived Social Support (Zimet et al., 1988)
// 12 items, scale 1–7, 3 separate subscales (Family, Friends, Significant Other)
// ============================================================================

export interface MspssSubscaleScore {
  id: 'family' | 'friends' | 'significant_other';
  label: BilingualText;
  answeredCount: number;
  mean1to7: number | null;
  score0to100: number | null;
}

export interface MspssScoreResult {
  instrumentCode: 'MSPSS';
  subscales: MspssSubscaleScore[];
  answeredCount: number;
  totalItems: 12;
  subscalesKeptSeparate: true;
  uniformCrossSexScoring: true;
}

export function scoreMspssResponses(
  responses: Record<number, number | undefined>,
): MspssScoreResult {
  const defs: Array<{
    id: MspssSubscaleScore['id'];
    label: BilingualText;
    items: number[];
  }> = [
    { id: 'family', label: { ar: 'دعم الأسرة', en: 'Family Support' }, items: [3, 4, 8, 11] },
    { id: 'friends', label: { ar: 'دعم الأصدقاء', en: 'Friends Support' }, items: [6, 7, 9, 12] },
    { id: 'significant_other', label: { ar: 'دعم الشخص المقرّب', en: 'Significant Other' }, items: [1, 2, 5, 10] },
  ];

  let totalAnswered = 0;
  const subscales: MspssSubscaleScore[] = defs.map((d) => {
    let sum = 0;
    let count = 0;
    for (const num of d.items) {
      const raw = responses[num];
      if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < 1 || raw > 7) continue;
      sum += Math.round(raw);
      count += 1;
      totalAnswered += 1;
    }
    const mean1to7 = count > 0 ? round2(sum / count) : null;
    return {
      id: d.id,
      label: d.label,
      answeredCount: count,
      mean1to7,
      score0to100: linearNorm(mean1to7, 1, 7),
    };
  });

  return {
    instrumentCode: 'MSPSS',
    subscales,
    answeredCount: totalAnswered,
    totalItems: 12,
    subscalesKeptSeparate: true,
    uniformCrossSexScoring: true,
  };
}

// ============================================================================
// 5. BRS — Brief Resilience Scale (Smith et al., 2008)
// 6 items, scale 1–5, exact reverse items [2, 4, 6]
// ============================================================================

export interface BrsScoreResult {
  instrumentCode: 'BRS';
  answeredCount: number;
  totalItems: 6;
  mean1to5: number | null;
  score0to100: number | null;
  band: 'low' | 'normal' | 'high' | 'unanswered';
  reverseItemNumbers: [2, 4, 6];
  uniformCrossSexScoring: true;
}

export function scoreBrsResponses(
  responses: Record<number, number | undefined>,
): BrsScoreResult {
  const reverse = new Set([2, 4, 6]);
  let sum = 0;
  let count = 0;
  for (let i = 1; i <= 6; i += 1) {
    const raw = responses[i];
    if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < 1 || raw > 5) continue;
    const c = Math.round(raw);
    sum += reverse.has(i) ? 6 - c : c;
    count += 1;
  }
  const mean1to5 = count > 0 ? round2(sum / count) : null;
  const band: BrsScoreResult['band'] =
    mean1to5 === null
      ? 'unanswered'
      : mean1to5 < 3.0
        ? 'low'
        : mean1to5 <= 4.3
          ? 'normal'
          : 'high';
  return {
    instrumentCode: 'BRS',
    answeredCount: count,
    totalItems: 6,
    mean1to5,
    score0to100: linearNorm(mean1to5, 1, 5),
    band,
    reverseItemNumbers: [2, 4, 6],
    uniformCrossSexScoring: true,
  };
}

// ============================================================================
// 6. MLQ — Meaning in Life Questionnaire (Steger et al., 2006)
// Presence [1,4,5,6,9R] & Search [2,3,7,8,10] strictly separate (1–7)
// ============================================================================

export interface MlqScoreResult {
  instrumentCode: 'MLQ';
  presenceSum5to35: number | null;
  presenceScore0to100: number | null;
  searchSum5to35: number | null;
  searchScore0to100: number | null;
  answeredCount: number;
  totalItems: 10;
  subscalesKeptSeparate: true;
  uniformCrossSexScoring: true;
}

export function scoreMlqResponses(
  responses: Record<number, number | undefined>,
): MlqScoreResult {
  const calc = (items: number[], rev: Set<number>) => {
    let sum = 0;
    let count = 0;
    for (const num of items) {
      const raw = responses[num];
      if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < 1 || raw > 7) continue;
      const c = Math.round(raw);
      sum += rev.has(num) ? 8 - c : c;
      count += 1;
    }
    return {
      fullSum: count === items.length ? sum : null,
      score100: count > 0 ? linearNorm(sum / count, 1, 7) : null,
      count,
    };
  };
  const presence = calc([1, 4, 5, 6, 9], new Set([9]));
  const search = calc([2, 3, 7, 8, 10], new Set());
  return {
    instrumentCode: 'MLQ',
    presenceSum5to35: presence.fullSum,
    presenceScore0to100: presence.score100,
    searchSum5to35: search.fullSum,
    searchScore0to100: search.score100,
    answeredCount: presence.count + search.count,
    totalItems: 10,
    subscalesKeptSeparate: true,
    uniformCrossSexScoring: true,
  };
}

// ============================================================================
// 7. ULS-8 — UCLA Loneliness Scale Short Form (Hays & DiMatteo, 1987)
// 8 items, scale 1–4, exact reverse items [3, 6], raw sum 8–32
// ============================================================================

export interface Uls8ScoreResult {
  instrumentCode: 'ULS-8';
  answeredCount: number;
  totalItems: 8;
  rawSum8to32: number | null;
  lonelinessScore0to100: number | null;
  /** Inverted companion metric: higher = stronger perceived connection. */
  connectednessScore0to100: number | null;
  reverseItemNumbers: [3, 6];
  uniformCrossSexScoring: true;
}

export function scoreUls8Responses(
  responses: Record<number, number | undefined>,
): Uls8ScoreResult {
  const reverse = new Set([3, 6]);
  let sum = 0;
  let count = 0;
  for (let i = 1; i <= 8; i += 1) {
    const raw = responses[i];
    if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < 1 || raw > 4) continue;
    const c = Math.round(raw);
    sum += reverse.has(i) ? 5 - c : c;
    count += 1;
  }
  const rawSum8to32 = count === 8 ? sum : null;
  const lonelinessScore0to100 = count > 0 ? linearNorm(sum / count, 1, 4) : null;
  return {
    instrumentCode: 'ULS-8',
    answeredCount: count,
    totalItems: 8,
    rawSum8to32,
    lonelinessScore0to100,
    connectednessScore0to100:
      lonelinessScore0to100 !== null ? 100 - lonelinessScore0to100 : null,
    reverseItemNumbers: [3, 6],
    uniformCrossSexScoring: true,
  };
}

// ============================================================================
// 8. CBI — Copenhagen Burnout Inventory (Kristensen et al., 2005)
// Official 5-step mapping: 1->0, 2->25, 3->50, 4->75, 5->100 (Personal/Work/Client)
// ============================================================================

export interface CbiScoreResult {
  instrumentCode: 'CBI';
  personalBurnout0to100: number | null;
  workBurnout0to100: number | null;
  clientBurnout0to100: number | null;
  domainsKeptSeparate: true;
  uniformCrossSexScoring: true;
}

export function scoreCbiResponses(params: {
  personal?: Array<number | undefined>;
  work?: Array<number | undefined>;
  client?: Array<number | undefined>;
}): CbiScoreResult {
  const mapStep = (arr?: Array<number | undefined>): number | null => {
    if (!arr || arr.length === 0) return null;
    const mapped: number[] = [];
    for (const raw of arr) {
      if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < 1 || raw > 5) continue;
      mapped.push((Math.round(raw) - 1) * 25);
    }
    if (mapped.length === 0) return null;
    return clamp100(mapped.reduce((a, b) => a + b, 0) / mapped.length);
  };
  return {
    instrumentCode: 'CBI',
    personalBurnout0to100: mapStep(params.personal),
    workBurnout0to100: mapStep(params.work),
    clientBurnout0to100: mapStep(params.client),
    domainsKeptSeparate: true,
    uniformCrossSexScoring: true,
  };
}
