import type { BilingualText } from '../types/platform.ts';
import { PSYCHOMETRIC_SPECS } from './psychometricSpecs.ts';

/**
 * Pure, research-aligned scoring helpers for Youth Edition Chapters 3–7:
 * - Ch. 3 (`attachment`): ECR-S (Wei et al., 2007) — ANX & AVD kept separate.
 * - Ch. 4 (`coping`): Brief-COPE (Carver, 1997) 3 separate domains + CD-RISC-10 (0–40 -> 0–100).
 * - Ch. 5 (`values`): PVQ-21 (Schwartz, 2003: `7 - raw` + MRAT centering) + BPNSFS (6 separate scores).
 * - Ch. 6 (`childhood`): PBI (Parker et al., 1979: Care 0–36 & Overprotection 0–39) + ACEs-10 (non-diagnostic + p. 198 referral).
 * - Ch. 7 (`adolescence`): DIDS (Crocetti et al., 2008: 5 separate identity processes, never summed).
 *
 * No verbatim copyrighted questionnaire items are embedded here.
 * Reverse-key indices are parameterized so unverified keys are never fabricated.
 */

function clamp0to100(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

function computeSD(values: number[]): number | null {
  if (values.length < 2) return null;
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const variance =
    values.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / values.length;
  return round2(Math.sqrt(variance));
}

function linearNorm(mean: number | null, min: number, max: number): number | null {
  if (mean === null || !Number.isFinite(mean) || max <= min) return null;
  return clamp0to100(((mean - min) / (max - min)) * 100);
}

// ============================================================================
// Chapter 3 — ECR-S (Attachment Anxiety & Avoidance)
// ============================================================================

export interface EcrsScoreResult {
  instrumentCode: 'ECR-S';
  scale: '1-7' | '1-5' | '0-4';
  anxMean: number | null;
  anxScore0to100: number | null;
  avdMean: number | null;
  avdScore0to100: number | null;
  answeredCount: number;
  totalItems: 12;
  /** Strictly true: ANX and AVD are never collapsed into a single score. */
  dimensionsKeptSeparate: true;
  uniformCrossSexScoring: true;
  disclaimer: BilingualText;
}

export function scoreEcrsResponses(
  responses: Record<number, number | undefined>,
  options?: {
    scale?: '1-7' | '1-5' | '0-4';
    /** Verified reverse-keyed item indices from official Wei et al. (2007) key once archived. */
    reverseItemNumbers?: number[];
    anxItemNumbers?: number[];
    avdItemNumbers?: number[];
  },
): EcrsScoreResult {
  const scale = options?.scale ?? '1-7';
  const minVal = scale === '0-4' ? 0 : 1;
  const maxVal = scale === '1-7' ? 7 : scale === '1-5' ? 5 : 4;
  const reverseSum = minVal + maxVal; // 8 on 1–7, 6 on 1–5, 4 on 0–4
  const reverseSet = new Set(options?.reverseItemNumbers ?? []);
  const anxItems = options?.anxItemNumbers ?? [1, 2, 3, 4, 5, 6];
  const avdItems = options?.avdItemNumbers ?? [7, 8, 9, 10, 11, 12];

  const calcMean = (items: number[]) => {
    let sum = 0;
    let count = 0;
    for (const num of items) {
      const raw = responses[num];
      if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < minVal || raw > maxVal) {
        continue;
      }
      const clamped = Math.round(raw);
      sum += reverseSet.has(num) ? reverseSum - clamped : clamped;
      count += 1;
    }
    return { mean: count > 0 ? round2(sum / count) : null, count };
  };

  const anx = calcMean(anxItems);
  const avd = calcMean(avdItems);

  return {
    instrumentCode: 'ECR-S',
    scale,
    anxMean: anx.mean,
    anxScore0to100: linearNorm(anx.mean, minVal, maxVal),
    avdMean: avd.mean,
    avdScore0to100: linearNorm(avd.mean, minVal, maxVal),
    answeredCount: anx.count + avd.count,
    totalItems: 12,
    dimensionsKeptSeparate: true,
    uniformCrossSexScoring: true,
    disclaimer: PSYCHOMETRIC_SPECS.attachment.descriptiveBandsMean1to5.disclaimer,
  };
}

// ============================================================================
// Chapter 4 — Brief-COPE (3 separate domains) + CD-RISC-10 (0–40 -> 0–100)
// ============================================================================

export interface BriefCopeDomainResult {
  id: 'problem_focused' | 'emotion_focused' | 'avoidant_coping';
  label: BilingualText;
  answeredCount: number;
  totalItems: number;
  mean: number | null;
  score0to100: number | null;
}

export interface BriefCopeScoreResult {
  instrumentCode: 'Brief-COPE';
  scale: '1-4' | '0-3';
  domains: BriefCopeDomainResult[];
  answeredCount: number;
  totalItems: 28;
  withinPersonSD: number | null;
  straightLineFlag: boolean;
  /** Strictly true: 14 subscales / 3 domains are never collapsed into one total. */
  domainsKeptSeparate: true;
  uniformCrossSexScoring: true;
  disclaimer: BilingualText;
}

export function scoreBriefCopeResponses(
  responses: Record<number, number | undefined>,
  options?: { scale?: '1-4' | '0-3' },
): BriefCopeScoreResult {
  const scale = options?.scale ?? '1-4';
  const minVal = scale === '0-3' ? 0 : 1;
  const maxVal = scale === '0-3' ? 3 : 4;
  const spec = PSYCHOMETRIC_SPECS.coping;
  const allValues: number[] = [];

  const domains: BriefCopeDomainResult[] = spec.domains.map((domain) => {
    let sum = 0;
    let count = 0;
    for (const num of domain.itemNumbers) {
      const raw = responses[num];
      if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < minVal || raw > maxVal) {
        continue;
      }
      const clamped = Math.round(raw);
      sum += clamped;
      count += 1;
      allValues.push(clamped);
    }
    const mean = count > 0 ? round2(sum / count) : null;
    return {
      id: domain.id as 'problem_focused' | 'emotion_focused' | 'avoidant_coping',
      label: domain.label,
      answeredCount: count,
      totalItems: domain.itemNumbers.length,
      mean,
      score0to100: linearNorm(mean, minVal, maxVal),
    };
  });

  const withinPersonSD = computeSD(allValues);
  const straightLineFlag =
    allValues.length >= 12 && withinPersonSD !== null && withinPersonSD <= 0.25;

  return {
    instrumentCode: 'Brief-COPE',
    scale,
    domains,
    answeredCount: allValues.length,
    totalItems: 28,
    withinPersonSD,
    straightLineFlag,
    domainsKeptSeparate: true,
    uniformCrossSexScoring: true,
    disclaimer: spec.descriptiveBandsMean1to5.disclaimer,
  };
}

export interface CdRisc10ScoreResult {
  instrumentCode: 'CD-RISC-10';
  answeredCount: number;
  totalItems: 10;
  /** Raw sum on 0–40 scale (only comparable directly when all 10 items are answered). */
  rawSum0to40: number | null;
  score0to100: number | null;
  withinPersonSD: number | null;
  straightLineFlag: boolean;
  uniformCrossSexScoring: true;
  disclaimer: BilingualText;
}

export function scoreCdRisc10Responses(
  responses: Record<number, number | undefined>,
): CdRisc10ScoreResult {
  const values: number[] = [];
  for (let i = 1; i <= 10; i += 1) {
    const raw = responses[i];
    if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < 0 || raw > 4) {
      continue;
    }
    values.push(Math.round(raw));
  }
  const sum = values.length > 0 ? values.reduce((a, b) => a + b, 0) : null;
  const rawSum0to40 = values.length === 10 && sum !== null ? sum : null;
  const score0to100 =
    values.length > 0 && sum !== null
      ? clamp0to100((sum / (values.length * 4)) * 100)
      : null;
  const withinPersonSD = computeSD(values);
  const straightLineFlag =
    values.length >= 8 && withinPersonSD !== null && withinPersonSD <= 0.25;

  return {
    instrumentCode: 'CD-RISC-10',
    answeredCount: values.length,
    totalItems: 10,
    rawSum0to40,
    score0to100,
    withinPersonSD,
    straightLineFlag,
    uniformCrossSexScoring: true,
    disclaimer: PSYCHOMETRIC_SPECS.coping.descriptiveBandsMean1to5.disclaimer,
  };
}

// ============================================================================
// Chapter 5 — PVQ-21 (7 - raw + MRAT centering) + BPNSFS (6 separate scores)
// ============================================================================

export interface Pvq21DomainResult {
  id: 'openness_to_change' | 'self_enhancement' | 'self_transcendence' | 'conservation';
  label: BilingualText;
  answeredCount: number;
  totalItems: number;
  meanReversed1to6: number | null;
  /** Person-centered value score (`meanReversed - mratMean`) to remove scale-use bias. */
  mratCentered: number | null;
  score0to100: number | null;
}

export interface Pvq21ScoreResult {
  instrumentCode: 'PVQ-21';
  mratMean: number | null;
  domains: Pvq21DomainResult[];
  answeredCount: number;
  totalItems: 21;
  reverseApplied: '7 - raw';
  uniformCrossSexScoring: true;
  disclaimer: BilingualText;
}

export function scorePvq21Responses(
  responses: Record<number, number | undefined>,
): Pvq21ScoreResult {
  const spec = PSYCHOMETRIC_SPECS.values;
  const correctedMap = new Map<number, number>();
  const allCorrected: number[] = [];

  for (let i = 1; i <= 21; i += 1) {
    const raw = responses[i];
    if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < 1 || raw > 6) {
      continue;
    }
    const corrected = 7 - Math.round(raw); // 1 (very much like me) -> 6; 6 (not like me at all) -> 1
    correctedMap.set(i, corrected);
    allCorrected.push(corrected);
  }

  const mratMean =
    allCorrected.length > 0
      ? round2(allCorrected.reduce((a, b) => a + b, 0) / allCorrected.length)
      : null;

  const domains: Pvq21DomainResult[] = spec.domains.map((domain) => {
    const vals: number[] = [];
    for (const num of domain.itemNumbers) {
      const v = correctedMap.get(num);
      if (v !== undefined) vals.push(v);
    }
    const meanReversed1to6 =
      vals.length > 0 ? round2(vals.reduce((a, b) => a + b, 0) / vals.length) : null;
    const mratCentered =
      meanReversed1to6 !== null && mratMean !== null
        ? round2(meanReversed1to6 - mratMean)
        : null;
    return {
      id: domain.id as Pvq21DomainResult['id'],
      label: domain.label,
      answeredCount: vals.length,
      totalItems: domain.itemNumbers.length,
      meanReversed1to6,
      mratCentered,
      score0to100: linearNorm(meanReversed1to6, 1, 6),
    };
  });

  return {
    instrumentCode: 'PVQ-21',
    mratMean,
    domains,
    answeredCount: allCorrected.length,
    totalItems: 21,
    reverseApplied: '7 - raw',
    uniformCrossSexScoring: true,
    disclaimer: spec.descriptiveBandsMean1to5.disclaimer,
  };
}

export interface BpnsfsNeedPair {
  mean: number | null;
  score0to100: number | null;
  answeredCount: number;
}

export interface BpnsfsScoreResult {
  instrumentCode: 'BPNSFS';
  needs: {
    autonomy: { satisfaction: BpnsfsNeedPair; frustration: BpnsfsNeedPair };
    competence: { satisfaction: BpnsfsNeedPair; frustration: BpnsfsNeedPair };
    relatedness: { satisfaction: BpnsfsNeedPair; frustration: BpnsfsNeedPair };
  };
  answeredCount: number;
  totalItems: 24;
  /** Strictly true: satisfaction and frustration are never merged into one score. */
  satisfactionFrustrationKeptSeparate: true;
  uniformCrossSexScoring: true;
  disclaimer: BilingualText;
}

export function scoreBpnsfsResponses(
  responses: Record<number, number | undefined>,
  options?: {
    autonomySat?: number[];
    autonomyFru?: number[];
    competenceSat?: number[];
    competenceFru?: number[];
    relatednessSat?: number[];
    relatednessFru?: number[];
  },
): BpnsfsScoreResult {
  const calc = (items: number[]): BpnsfsNeedPair => {
    let sum = 0;
    let count = 0;
    for (const num of items) {
      const raw = responses[num];
      if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < 1 || raw > 5) {
        continue;
      }
      sum += Math.round(raw);
      count += 1;
    }
    const mean = count > 0 ? round2(sum / count) : null;
    return {
      mean,
      score0to100: linearNorm(mean, 1, 5),
      answeredCount: count,
    };
  };

  const autonomy = {
    satisfaction: calc(options?.autonomySat ?? [1, 2, 3, 4]),
    frustration: calc(options?.autonomyFru ?? [5, 6, 7, 8]),
  };
  const competence = {
    satisfaction: calc(options?.competenceSat ?? [9, 10, 11, 12]),
    frustration: calc(options?.competenceFru ?? [13, 14, 15, 16]),
  };
  const relatedness = {
    satisfaction: calc(options?.relatednessSat ?? [17, 18, 19, 20]),
    frustration: calc(options?.relatednessFru ?? [21, 22, 23, 24]),
  };

  return {
    instrumentCode: 'BPNSFS',
    needs: { autonomy, competence, relatedness },
    answeredCount:
      autonomy.satisfaction.answeredCount +
      autonomy.frustration.answeredCount +
      competence.satisfaction.answeredCount +
      competence.frustration.answeredCount +
      relatedness.satisfaction.answeredCount +
      relatedness.frustration.answeredCount,
    totalItems: 24,
    satisfactionFrustrationKeptSeparate: true,
    uniformCrossSexScoring: true,
    disclaimer: PSYCHOMETRIC_SPECS.values.descriptiveBandsMean1to5.disclaimer,
  };
}

// ============================================================================
// Chapter 6 — PBI (Care 0–36 & Overprotection 0–39) + ACEs-10 (non-diagnostic)
// ============================================================================

export interface PbiScoreResult {
  instrumentCode: 'PBI';
  caregiverRole: 'mother' | 'father' | 'other';
  careRawSum0to36: number | null;
  careScore0to100: number | null;
  careAnsweredCount: number;
  overprotectionRawSum0to39: number | null;
  overprotectionScore0to100: number | null;
  overprotectionAnsweredCount: number;
  /** Strictly true: Care and Overprotection are never merged into one number. */
  dimensionsKeptSeparate: true;
  uniformCrossSexScoring: true;
  disclaimer: BilingualText;
}

export function scorePbiResponses(
  responses: Record<number, number | undefined>,
  options?: {
    caregiverRole?: 'mother' | 'father' | 'other';
    careItemNumbers?: number[];
    overprotectionItemNumbers?: number[];
    /** Verified reverse-keyed indices from Parker et al. (1979) once archived. */
    reverseItemNumbers?: number[];
  },
): PbiScoreResult {
  const careItems = options?.careItemNumbers ?? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const overItems =
    options?.overprotectionItemNumbers ?? [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25];
  const reverseSet = new Set(options?.reverseItemNumbers ?? []);

  const calc = (items: number[]) => {
    let sum = 0;
    let count = 0;
    for (const num of items) {
      const raw = responses[num];
      if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < 0 || raw > 3) {
        continue;
      }
      const clamped = Math.round(raw);
      sum += reverseSet.has(num) ? 3 - clamped : clamped;
      count += 1;
    }
    return {
      rawFull: count === items.length ? sum : null,
      score100: count > 0 ? clamp0to100((sum / (count * 3)) * 100) : null,
      count,
    };
  };

  const care = calc(careItems);
  const over = calc(overItems);

  return {
    instrumentCode: 'PBI',
    caregiverRole: options?.caregiverRole ?? 'other',
    careRawSum0to36: care.rawFull,
    careScore0to100: care.score100,
    careAnsweredCount: care.count,
    overprotectionRawSum0to39: over.rawFull,
    overprotectionScore0to100: over.score100,
    overprotectionAnsweredCount: over.count,
    dimensionsKeptSeparate: true,
    uniformCrossSexScoring: true,
    disclaimer: PSYCHOMETRIC_SPECS.childhood.descriptiveBandsMean1to5.disclaimer,
  };
}

export interface Aces10ScoreResult {
  instrumentCode: 'ACEs-10';
  answeredCount: number;
  totalItems: 10;
  /** Non-diagnostic cumulative yes count (0–10). */
  rawSum0to10: number;
  score0to100: number | null;
  /** Gentle referral prompt pointing to Support Guide (page 198) when score >= 4. */
  showSupportGuideReferral: boolean;
  supportGuidePage: 198;
  nonDiagnosticOnly: true;
  disclaimer: BilingualText;
}

export function scoreAces10Responses(
  responses: Record<number, 0 | 1 | boolean | undefined>,
): Aces10ScoreResult {
  let answered = 0;
  let yesCount = 0;
  for (let i = 1; i <= 10; i += 1) {
    const val = responses[i];
    if (val === undefined) continue;
    if (typeof val === 'boolean') {
      answered += 1;
      if (val) yesCount += 1;
    } else if (val === 0 || val === 1) {
      answered += 1;
      yesCount += val;
    }
  }
  const score0to100 = answered > 0 ? clamp0to100((yesCount / 10) * 100) : null;

  return {
    instrumentCode: 'ACEs-10',
    answeredCount: answered,
    totalItems: 10,
    rawSum0to10: yesCount,
    score0to100,
    showSupportGuideReferral: yesCount >= 4,
    supportGuidePage: 198,
    nonDiagnosticOnly: true,
    disclaimer: PSYCHOMETRIC_SPECS.childhood.descriptiveBandsMean1to5.disclaimer,
  };
}

// ============================================================================
// Chapter 7 — DIDS (5 separate identity processes, never summed)
// ============================================================================

export type DidsProcessId =
  | 'commitment'
  | 'in_depth_exploration'
  | 'reconsideration'
  | 'identification_with_commitment'
  | 'ruminative_exploration';

export interface DidsProcessResult {
  id: DidsProcessId;
  label: BilingualText;
  answeredCount: number;
  totalItems: 5;
  mean1to5: number | null;
  score0to100: number | null;
}

export interface DidsScoreResult {
  instrumentCode: 'DIDS';
  processes: DidsProcessResult[];
  answeredCount: number;
  totalItems: 25;
  /** Flags tension between high claimed Commitment and high Ruminative Exploration (links to Ch. 0). */
  commitmentRuminationTensionFlag: boolean;
  /** Strictly true: the 5 identity processes are never summed into one total. */
  processesKeptSeparate: true;
  uniformCrossSexScoring: true;
  disclaimer: BilingualText;
}

export function scoreDidsResponses(
  responses: Record<number, number | undefined>,
  options?: { reverseItemNumbers?: number[] },
): DidsScoreResult {
  const spec = PSYCHOMETRIC_SPECS.adolescence;
  const reverseSet = new Set(options?.reverseItemNumbers ?? []);
  let totalAnswered = 0;

  const processes: DidsProcessResult[] = spec.domains.map((domain) => {
    let sum = 0;
    let count = 0;
    for (const num of domain.itemNumbers) {
      const raw = responses[num];
      if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < 1 || raw > 5) {
        continue;
      }
      const clamped = Math.round(raw);
      sum += reverseSet.has(num) ? 6 - clamped : clamped;
      count += 1;
      totalAnswered += 1;
    }
    const mean1to5 = count > 0 ? round2(sum / count) : null;
    return {
      id: domain.id as DidsProcessId,
      label: domain.label,
      answeredCount: count,
      totalItems: 5,
      mean1to5,
      score0to100: linearNorm(mean1to5, 1, 5),
    };
  });

  const commit = processes.find((p) => p.id === 'commitment')?.score0to100 ?? null;
  const ruminative = processes.find((p) => p.id === 'ruminative_exploration')?.score0to100 ?? null;
  const commitmentRuminationTensionFlag =
    commit !== null && ruminative !== null && commit >= 70 && ruminative >= 70;

  return {
    instrumentCode: 'DIDS',
    processes,
    answeredCount: totalAnswered,
    totalItems: 25,
    commitmentRuminationTensionFlag,
    processesKeptSeparate: true,
    uniformCrossSexScoring: true,
    disclaimer: spec.descriptiveBandsMean1to5.disclaimer,
  };
}

// ============================================================================
// Chapter 8 — CAAS (4 separate dimensions) + GSES (unidimensional 1–4)
// ============================================================================

export type CaasDimensionId = 'concern' | 'control' | 'curiosity' | 'confidence';

export interface CaasDimensionResult {
  id: CaasDimensionId;
  label: BilingualText;
  answeredCount: number;
  totalItems: 6;
  mean1to5: number | null;
  score0to100: number | null;
}

export interface CaasScoreResult {
  instrumentCode: 'CAAS';
  dimensions: CaasDimensionResult[];
  answeredCount: number;
  totalItems: 24;
  dimensionsKeptSeparate: true;
  uniformCrossSexScoring: true;
  disclaimer: BilingualText;
}

export function scoreCaasResponses(
  responses: Record<number, number | undefined>,
): CaasScoreResult {
  const spec = PSYCHOMETRIC_SPECS.adulthood;
  let totalAnswered = 0;

  const dimensions: CaasDimensionResult[] = spec.domains.map((domain) => {
    let sum = 0;
    let count = 0;
    for (const num of domain.itemNumbers) {
      const raw = responses[num];
      if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < 1 || raw > 5) {
        continue;
      }
      sum += Math.round(raw);
      count += 1;
      totalAnswered += 1;
    }
    const mean1to5 = count > 0 ? round2(sum / count) : null;
    return {
      id: domain.id as CaasDimensionId,
      label: domain.label,
      answeredCount: count,
      totalItems: 6,
      mean1to5,
      score0to100: linearNorm(mean1to5, 1, 5),
    };
  });

  return {
    instrumentCode: 'CAAS',
    dimensions,
    answeredCount: totalAnswered,
    totalItems: 24,
    dimensionsKeptSeparate: true,
    uniformCrossSexScoring: true,
    disclaimer: spec.descriptiveBandsMean1to5.disclaimer,
  };
}

export interface GsesScoreResult {
  instrumentCode: 'GSES';
  answeredCount: number;
  totalItems: 10;
  rawSum10to40: number | null;
  mean1to4: number | null;
  score0to100: number | null;
  uniformCrossSexScoring: true;
  disclaimer: BilingualText;
}

export function scoreGsesResponses(
  responses: Record<number, number | undefined>,
): GsesScoreResult {
  let sum = 0;
  let count = 0;
  for (let i = 1; i <= 10; i += 1) {
    const raw = responses[i];
    if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < 1 || raw > 4) {
      continue;
    }
    sum += Math.round(raw);
    count += 1;
  }
  const mean1to4 = count > 0 ? round2(sum / count) : null;

  return {
    instrumentCode: 'GSES',
    answeredCount: count,
    totalItems: 10,
    rawSum10to40: count === 10 ? sum : null,
    mean1to4,
    score0to100: linearNorm(mean1to4, 1, 4),
    uniformCrossSexScoring: true,
    disclaimer: PSYCHOMETRIC_SPECS.adulthood.descriptiveBandsMean1to5.disclaimer,
  };
}

// ============================================================================
// Chapter 9 — ERQ (Cognitive Reappraisal & Expressive Suppression, never merged)
// ============================================================================

export interface ErqSubscaleResult {
  id: 'cognitive_reappraisal' | 'expressive_suppression';
  label: BilingualText;
  answeredCount: number;
  totalItems: number;
  mean1to7: number | null;
  score0to100: number | null;
}

export interface ErqScoreResult {
  instrumentCode: 'ERQ';
  cognitiveReappraisal: ErqSubscaleResult;
  expressiveSuppression: ErqSubscaleResult;
  answeredCount: number;
  totalItems: 10;
  /** Strictly true: Reappraisal and Suppression are never merged into one score. */
  subscalesKeptSeparate: true;
  /** Gentle non-diagnostic referral prompt pointing to Support Guide (page 198). */
  showSupportGuideReferral: boolean;
  supportGuidePage: 198;
  uniformCrossSexScoring: true;
  disclaimer: BilingualText;
}

export function scoreErqResponses(
  responses: Record<number, number | undefined>,
  options?: {
    reappraisalItems?: number[];
    suppressionItems?: number[];
    distressFlag?: boolean;
  },
): ErqScoreResult {
  const spec = PSYCHOMETRIC_SPECS['trauma-reflection'];
  const reapItems = options?.reappraisalItems ?? [1, 3, 5, 7, 8, 10];
  const suppItems = options?.suppressionItems ?? [2, 4, 6, 9];

  const calc = (
    id: 'cognitive_reappraisal' | 'expressive_suppression',
    items: number[],
    label: BilingualText,
  ): ErqSubscaleResult => {
    let sum = 0;
    let count = 0;
    for (const num of items) {
      const raw = responses[num];
      if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < 1 || raw > 7) {
        continue;
      }
      sum += Math.round(raw);
      count += 1;
    }
    const mean1to7 = count > 0 ? round2(sum / count) : null;
    return {
      id,
      label,
      answeredCount: count,
      totalItems: items.length,
      mean1to7,
      score0to100: linearNorm(mean1to7, 1, 7),
    };
  };

  const cognitiveReappraisal = calc(
    'cognitive_reappraisal',
    reapItems,
    spec.domains[0].label,
  );
  const expressiveSuppression = calc(
    'expressive_suppression',
    suppItems,
    spec.domains[1].label,
  );

  const highSuppression =
    expressiveSuppression.score0to100 !== null && expressiveSuppression.score0to100 >= 75;

  return {
    instrumentCode: 'ERQ',
    cognitiveReappraisal,
    expressiveSuppression,
    answeredCount:
      cognitiveReappraisal.answeredCount + expressiveSuppression.answeredCount,
    totalItems: 10,
    subscalesKeptSeparate: true,
    showSupportGuideReferral: Boolean(options?.distressFlag || highSuppression),
    supportGuidePage: 198,
    uniformCrossSexScoring: true,
    disclaimer: spec.descriptiveBandsMean1to5.disclaimer,
  };
}

// ============================================================================
// Part 4 — Extended Battery Map (EC · EM · PR · TS · AB · DS = 60 items, 0–4)
// ============================================================================

export interface YouthExtendedAxisSpec {
  code: 'EC' | 'EM' | 'PR' | 'TS' | 'AB' | 'DS';
  itemCount: 10;
  label: BilingualText;
  integrationTarget: BilingualText;
}

export const YOUTH_EXTENDED_BATTERY_MAP: YouthExtendedAxisSpec[] = [
  {
    code: 'EC',
    itemCount: 10,
    label: { ar: 'التواصل الانفعالي (EC)', en: 'Emotional Communication (EC)' },
    integrationTarget: { ar: 'الملخص البصري + الفصلان 2–3', en: 'Visual Summary + Ch. 2–3' },
  },
  {
    code: 'EM',
    itemCount: 10,
    label: { ar: 'إدارة المزاج (EM)', en: 'Mood Management (EM)' },
    integrationTarget: { ar: 'سجل الأدلة + الفصل 4', en: 'Evidence Log + Ch. 4' },
  },
  {
    code: 'PR',
    itemCount: 10,
    label: { ar: 'المرونة الشخصية (PR)', en: 'Personal Resilience (PR)' },
    integrationTarget: { ar: 'الخلاصة التكاملية + الفصل 4', en: 'Integrative Summary + Ch. 4' },
  },
  {
    code: 'TS',
    itemCount: 10,
    label: { ar: 'تحمّل الضغط (TS)', en: 'Stress Tolerance (TS)' },
    integrationTarget: { ar: 'سجل الأدلة + الفصلان 8–9', en: 'Evidence Log + Ch. 8–9' },
  },
  {
    code: 'AB',
    itemCount: 10,
    label: { ar: 'التوازن السلوكي (AB)', en: 'Behavioral Balance (AB)' },
    integrationTarget: { ar: 'الملخص البصري + الفصول 1–5', en: 'Visual Summary + Ch. 1–5' },
  },
  {
    code: 'DS',
    itemCount: 10,
    label: { ar: 'اتخاذ القرار (DS)', en: 'Decision Self-Efficacy (DS)' },
    integrationTarget: { ar: 'الخلاصة التكاملية + الفصل 8', en: 'Integrative Summary + Ch. 8' },
  },
];

// ============================================================================
// Closing & Appendices Map (Pages 191–200)
// ============================================================================

export interface YouthAppendixSectionSpec {
  pages: string;
  title: BilingualText;
  summary: BilingualText;
  isSupportGuide?: boolean;
}

export const YOUTH_CLOSING_APPENDICES_MAP: YouthAppendixSectionSpec[] = [
  {
    pages: '191–192',
    title: { ar: 'الخلاصة التكاملية', en: 'Integrative Summary' },
    summary: {
      ar: 'ربط الفصول 1–9 والبطارية الموسّعة وأنماط الحماية.',
      en: 'Synthesizes Chapters 1–9, the Extended Battery, and protective patterns.',
    },
  },
  {
    pages: '193–195',
    title: { ar: 'خطة 90 يوماً', en: '90-Day Growth Plan' },
    summary: {
      ar: 'خطة نمو موزّعة على 3 أشهر مع مؤشرات متابعة عملية.',
      en: 'Three-month growth roadmap with practical check-in indicators.',
    },
  },
  {
    pages: '196–197',
    title: { ar: 'المراجع العلمية', en: 'Scientific References' },
    summary: {
      ar: 'قائمة المصادر والأطر البحثية المساندة للفصول 0–9.',
      en: 'Bibliography of peer-reviewed frameworks across Chapters 0–9.',
    },
  },
  {
    pages: '198',
    title: { ar: 'دليل الدعم المختص', en: 'Licensed Support Guide' },
    summary: {
      ar: 'معايير وطرق الاستعانة بمختص نفسي مرخّص (هدف الإحالة من الفصلين 6 و9).',
      en: 'Referral criteria for licensed support (target of Ch. 6 & Ch. 9 notices).',
    },
    isSupportGuide: true,
  },
  {
    pages: '199–200',
    title: { ar: 'رسالة إلى المستقبل والخاتمة', en: 'Letter to Future Self & Closing' },
    summary: {
      ar: 'رسالة للذات بعد 6 أشهر وصفحة الختام.',
      en: 'Six-month reflection letter and closing page.',
    },
  },
];

