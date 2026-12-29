import {
  COHORT_MATRIX_VERSION,
  getCohortToneGuidance,
} from '../data/cohortMatrix.ts';
import { EXTENDED_AXES_META } from '../data/extendedBattery.ts';
import type {
  BilingualText,
  ChapterDefinition,
  ChapterScore,
  ExtendedAxisId,
  LikertValue,
  UserDemographics,
} from '../types/platform.ts';
import {
  computeExtendedScoring,
  getAxisBand,
  type AxisBand,
  type ScoringOutputJson,
} from './extendedScoring.ts';
import { MAX_SLOT_WORDS } from './sixChapterOverrides.ts';
import {
  adaptAdolescentArabicPronouns,
  resolveGenderMode,
  type GenderMode,
} from './genderPhrasing.ts';

export type InjectionSlotName = 'origin_bridge' | 'evidence_callout' | 'action_7d';

export interface TestToAxisMapEntry {
  source_test_id: string;
  source_kind: 'legacy' | 'overlay';
  target_axis: ExtendedAxisId;
  weight: number;
}

export interface ChapterMergeConfig {
  chapter_id: string;
  legacy_id: string;
  number: number;
  title_keep_existing: true;
  injection_slots: [InjectionSlotName, InjectionSlotName, InjectionSlotName];
  max_injected_words_per_slot: 180;
  allowed_axes: ExtendedAxisId[];
}

export interface MergeManifest {
  keep_legacy_tests: true;
  keep_existing_chapters: true;
  scoring_merge_policy: {
    legacy_weight: 0.6;
    overlay_weight: 0.4;
    normalize_to: [1, 5];
  };
  test_to_axis_map: TestToAxisMapEntry[];
  chapters: ChapterMergeConfig[];
}

export interface CrossChapterLedger {
  book_id: string;
  cohort_matrix_version?: string;
  demographics_key?: string;
  gender_mode?: GenderMode;
  tone_state:
    | 'valid'
    | 'valid_with_caveat'
    | 'high_idealization'
    | 'contradiction_flagged'
    | 'safety_gate_active';
  used_axes_primary: string[];
  used_evidence_ids: string[];
  covered_exercises: string[];
  safety_gate_triggered: boolean;
  reading_alert_triggered?: boolean;
  chapter0_consistency_index?: number | null;
  completed_chapters: number[];
}

export interface BlendedAxisResult {
  axis: ExtendedAxisId;
  legacy_mean: number | null;
  overlay_mean: number | null;
  blended_mean: number | null;
  band: AxisBand;
}

export interface ChapterSlotPayload {
  chapter_id: string;
  legacy_id: string;
  allowed_axes: ExtendedAxisId[];
  origin_bridge: { text: BilingualText; wordCount: number };
  evidence_callout: {
    text: BilingualText;
    evidenceIds: string[];
    wordCount: number;
  };
  action_7d: {
    exercise_id: string;
    title: BilingualText;
    instruction: BilingualText;
    wordCount: number;
  };
  ledger_after: CrossChapterLedger;
}

export interface PrePublishAudit {
  word_budget_ok: boolean;
  max_slot_words_found: number;
  no_duplicate_exercises: boolean;
  duplicate_exercises: string[];
  no_duplicate_evidence: boolean;
  no_clinical_diagnosis: boolean;
  flagged_diagnosis_terms: string[];
  pagination_toc_synced: boolean;
  total_pages: number;
}

export interface MergedProfileResult {
  manifest: MergeManifest;
  scoring_output: ScoringOutputJson;
  blended_axes: Record<ExtendedAxisId, BlendedAxisResult>;
  chapter_plans: Record<string, ChapterSlotPayload>;
  final_ledger: CrossChapterLedger;
  pre_publish_audit: PrePublishAudit;
}

const AXIS_ORDER: ExtendedAxisId[] = ['EC', 'EM', 'PR', 'TS', 'AB', 'DS'];

export const MERGE_MANIFEST: MergeManifest = {
  keep_legacy_tests: true,
  keep_existing_chapters: true,
  scoring_merge_policy: {
    legacy_weight: 0.6,
    overlay_weight: 0.4,
    normalize_to: [1, 5],
  },
  test_to_axis_map: [
    // Legacy tests (60% merge weight pool)
    { source_test_id: 'personality', source_kind: 'legacy', target_axis: 'DS', weight: 0.5 },
    { source_test_id: 'emotional-intelligence', source_kind: 'legacy', target_axis: 'EM', weight: 0.6 },
    { source_test_id: 'attachment', source_kind: 'legacy', target_axis: 'AB', weight: 0.8 },
    { source_test_id: 'coping', source_kind: 'legacy', target_axis: 'DS', weight: 0.5 },
    { source_test_id: 'values', source_kind: 'legacy', target_axis: 'PR', weight: 0.4 },
    { source_test_id: 'childhood', source_kind: 'legacy', target_axis: 'EC', weight: 0.7 },
    { source_test_id: 'adolescence', source_kind: 'legacy', target_axis: 'EM', weight: 0.4 },
    { source_test_id: 'adulthood', source_kind: 'legacy', target_axis: 'PR', weight: 0.6 },
    { source_test_id: 'trauma-reflection', source_kind: 'legacy', target_axis: 'TS', weight: 1.0 },
    // Overlay original battery packs (40% merge weight pool)
    { source_test_id: 'ext-ec', source_kind: 'overlay', target_axis: 'EC', weight: 1.0 },
    { source_test_id: 'ext-em', source_kind: 'overlay', target_axis: 'EM', weight: 1.0 },
    { source_test_id: 'ext-pr', source_kind: 'overlay', target_axis: 'PR', weight: 1.0 },
    { source_test_id: 'ext-ts', source_kind: 'overlay', target_axis: 'TS', weight: 1.0 },
    { source_test_id: 'ext-ab', source_kind: 'overlay', target_axis: 'AB', weight: 1.0 },
    { source_test_id: 'ext-ds', source_kind: 'overlay', target_axis: 'DS', weight: 1.0 },
  ],
  chapters: [
    {
      chapter_id: 'ch_01',
      legacy_id: 'personality',
      number: 1,
      title_keep_existing: true,
      injection_slots: ['origin_bridge', 'evidence_callout', 'action_7d'],
      max_injected_words_per_slot: MAX_SLOT_WORDS,
      allowed_axes: ['DS', 'EC'],
    },
    {
      chapter_id: 'ch_02',
      legacy_id: 'emotional-intelligence',
      number: 2,
      title_keep_existing: true,
      injection_slots: ['origin_bridge', 'evidence_callout', 'action_7d'],
      max_injected_words_per_slot: MAX_SLOT_WORDS,
      allowed_axes: ['EM', 'TS'],
    },
    {
      chapter_id: 'ch_03',
      legacy_id: 'attachment',
      number: 3,
      title_keep_existing: true,
      injection_slots: ['origin_bridge', 'evidence_callout', 'action_7d'],
      max_injected_words_per_slot: MAX_SLOT_WORDS,
      allowed_axes: ['AB', 'EM', 'EC'],
    },
    {
      chapter_id: 'ch_04',
      legacy_id: 'coping',
      number: 4,
      title_keep_existing: true,
      injection_slots: ['origin_bridge', 'evidence_callout', 'action_7d'],
      max_injected_words_per_slot: MAX_SLOT_WORDS,
      allowed_axes: ['DS', 'TS'],
    },
    {
      chapter_id: 'ch_05',
      legacy_id: 'values',
      number: 5,
      title_keep_existing: true,
      injection_slots: ['origin_bridge', 'evidence_callout', 'action_7d'],
      max_injected_words_per_slot: MAX_SLOT_WORDS,
      allowed_axes: ['PR', 'AB'],
    },
    {
      chapter_id: 'ch_06',
      legacy_id: 'childhood',
      number: 6,
      title_keep_existing: true,
      injection_slots: ['origin_bridge', 'evidence_callout', 'action_7d'],
      max_injected_words_per_slot: MAX_SLOT_WORDS,
      allowed_axes: ['EC', 'EM', 'PR'],
    },
    {
      chapter_id: 'ch_07',
      legacy_id: 'adolescence',
      number: 7,
      title_keep_existing: true,
      injection_slots: ['origin_bridge', 'evidence_callout', 'action_7d'],
      max_injected_words_per_slot: MAX_SLOT_WORDS,
      allowed_axes: ['EM', 'AB', 'DS'],
    },
    {
      chapter_id: 'ch_08',
      legacy_id: 'adulthood',
      number: 8,
      title_keep_existing: true,
      injection_slots: ['origin_bridge', 'evidence_callout', 'action_7d'],
      max_injected_words_per_slot: MAX_SLOT_WORDS,
      allowed_axes: ['PR', 'AB'],
    },
    {
      chapter_id: 'ch_09',
      legacy_id: 'trauma-reflection',
      number: 9,
      title_keep_existing: true,
      injection_slots: ['origin_bridge', 'evidence_callout', 'action_7d'],
      max_injected_words_per_slot: MAX_SLOT_WORDS,
      allowed_axes: ['TS', 'EC'],
    },
  ],
};

interface ExercisePoolItem {
  id: string;
  axis: ExtendedAxisId;
  title: BilingualText;
  instruction: BilingualText;
}

function fixArabicSteps(axis: ExtendedAxisId): BilingualText {
  const steps = EXTENDED_AXES_META[axis].sevenDayExercise.steps;
  return {
    ar: steps.map((s) => s.ar).join(' '),
    en: steps.map((s) => s.en).join(' '),
  };
}

// 9 strictly unique 7-day exercises ensuring zero repetition across Ch 1..9
const EXERCISE_POOL_7D: ExercisePoolItem[] = [
  {
    id: 'ex7d_ds_shield',
    axis: 'DS',
    title: EXTENDED_AXES_META.DS.sevenDayExercise.title,
    instruction: fixArabicSteps('DS'),
  },
  {
    id: 'ex7d_em_naming',
    axis: 'EM',
    title: EXTENDED_AXES_META.EM.sevenDayExercise.title,
    instruction: fixArabicSteps('EM'),
  },
  {
    id: 'ex7d_ab_boundary',
    axis: 'AB',
    title: EXTENDED_AXES_META.AB.sevenDayExercise.title,
    instruction: fixArabicSteps('AB'),
  },
  {
    id: 'ex7d_pr_delegate',
    axis: 'PR',
    title: EXTENDED_AXES_META.PR.sevenDayExercise.title,
    instruction: fixArabicSteps('PR'),
  },
  {
    id: 'ex7d_ec_safety_anchor',
    axis: 'EC',
    title: EXTENDED_AXES_META.EC.sevenDayExercise.title,
    instruction: fixArabicSteps('EC'),
  },
  {
    id: 'ex7d_ts_grounding',
    axis: 'TS',
    title: EXTENDED_AXES_META.TS.sevenDayExercise.title,
    instruction: fixArabicSteps('TS'),
  },
  {
    id: 'ex7d_values_alignment',
    axis: 'PR',
    title: {
      ar: 'تمرين «ساعة واحدة لقيمك غير المشروطة» (7 أيام)',
      en: '7-Day “One Hour for Unconditional Values” Practice',
    },
    instruction: {
      ar: 'خصّص 15 دقيقة يومياً لعملٍ يخدم قيمة تختارها لذاتك لا لإرضاء أحد، وسجّل شعورك بالاتزان بعده.',
      en: 'Set aside 15 minutes daily for an action rooted in a chosen personal value rather than pleasing others.',
    },
  },
  {
    id: 'ex7d_self_voice',
    axis: 'EM',
    title: {
      ar: 'تمرين «رسالة تعاطف لنفسك المراهقة» (7 أيام)',
      en: '7-Day “Voice of Gentleness” Practice',
    },
    instruction: {
      ar: 'اكتب كل مساء جملة واحدة تنصف فيها نفسك في موقف نقد داخلي قديم، واقرأها بصوت هادئ.',
      en: 'Each evening write one fair, compassionate sentence answering an old inner criticism and read it quietly.',
    },
  },
  {
    id: 'ex7d_pause_repair',
    axis: 'AB',
    title: {
      ar: 'تمرين «الوقفة الهادئة قبل الرد» (7 أيام)',
      en: '7-Day “Ten-Breath Repair Pause” Practice',
    },
    instruction: {
      ar: 'عند أي خلاف أو تأخر ردّ، امنح نفسك 10 أنفاس بطيئة قبل تفسير النية أو إرسال رسالة.',
      en: 'Before interpreting silence or replying in friction, take 10 slow breaths to return to steady ground.',
    },
  },
];

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function clampToMaxWords(text: string, maxWords: number): string {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return text.trim();
  return `${words.slice(0, maxWords).join(' ')}…`;
}

/**
 * Legacy chapters (0–100%) measure positive balance / safety / resilience,
 * whereas extended overlay axes (1–5) measure pressure / activation / risk.
 * Invert legacy percentages so both pools point in the exact same direction.
 */
function normalizeLegacyBalanceToRisk1to5(percent: number): number {
  const clamped = Math.min(100, Math.max(0, percent));
  const riskPercent = 100 - clamped;
  return round2(1 + (riskPercent / 100) * 4);
}

/** Shared deterministic order / book reference ID (e.g., DY-261221-42). */
export function deriveBookOrderId(
  bookStartDate: string,
  answeredCount: number,
): string {
  const cleanDate = bookStartDate.replace(/[^0-9]/g, '').slice(2) || '260000';
  return `DY-${cleanDate}-${answeredCount}`;
}

function computeToneState(scoring: ScoringOutputJson): CrossChapterLedger['tone_state'] {
  if (scoring.safety_gate.triggered) return 'safety_gate_active';
  if (scoring.contradiction_flags.some((f) => f.triggered)) return 'contradiction_flagged';
  if (scoring.validity.status === 'high_idealization') return 'high_idealization';
  if (scoring.validity.status === 'valid_with_caveat') return 'valid_with_caveat';
  return 'valid';
}

export function computeMergedProfile(
  legacyScores: Record<string, ChapterScore>,
  answers: Record<string, LikertValue>,
  notes?: Record<string, string>,
  totalPages = 200,
  bookId = 'bk_user_001',
  demographics?: UserDemographics,
): MergedProfileResult {
  const scoring_output = computeExtendedScoring(answers, notes, demographics);
  const cohortTone = getCohortToneGuidance(demographics);
  const { legacy_weight, overlay_weight } = MERGE_MANIFEST.scoring_merge_policy;

  // 1) Compute blended legacy (0.6) + overlay (0.4) scores aligned to [1, 5] pressure scale
  const blended_axes = {} as Record<ExtendedAxisId, BlendedAxisResult>;
  for (const axis of AXIS_ORDER) {
    const legacyMappings = MERGE_MANIFEST.test_to_axis_map.filter(
      (m) => m.source_kind === 'legacy' && m.target_axis === axis,
    );
    let legacyWeightedSum = 0;
    let legacyWeightTotal = 0;
    for (const m of legacyMappings) {
      const sc = legacyScores[m.source_test_id]?.overallScore;
      if (typeof sc === 'number') {
        const norm = normalizeLegacyBalanceToRisk1to5(sc);
        legacyWeightedSum += norm * m.weight;
        legacyWeightTotal += m.weight;
      }
    }
    const legacy_mean =
      legacyWeightTotal > 0 ? round2(legacyWeightedSum / legacyWeightTotal) : null;
    const overlay_mean = scoring_output.axes[axis].mean;

    let blended_mean: number | null = null;
    if (legacy_mean !== null && overlay_mean !== null) {
      blended_mean = round2(legacy_mean * legacy_weight + overlay_mean * overlay_weight);
    } else if (overlay_mean !== null) {
      blended_mean = overlay_mean;
    } else if (legacy_mean !== null) {
      blended_mean = legacy_mean;
    }

    blended_axes[axis] = {
      axis,
      legacy_mean,
      overlay_mean,
      blended_mean,
      band: getAxisBand(blended_mean),
    };
  }

  // 2) Sequentially build Cross-Chapter Ledger & 3 Injection Slots for Ch 1..9
  const ledger: CrossChapterLedger = {
    book_id: bookId,
    cohort_matrix_version: demographics?.cohortMatrixVersion ?? COHORT_MATRIX_VERSION,
    ...(demographics
      ? { demographics_key: `${demographics.ageCohort}:${demographics.sex}` }
      : {}),
    gender_mode: resolveGenderMode(demographics?.sex),
    tone_state: computeToneState(scoring_output),
    used_axes_primary: [],
    used_evidence_ids: [],
    covered_exercises: [],
    safety_gate_triggered: scoring_output.safety_gate.triggered,
    reading_alert_triggered: scoring_output.readingAlert?.triggered ?? false,
    chapter0_consistency_index: scoring_output.validitySummary?.consistencyIndex ?? null,
    completed_chapters: [],
  };

  const chapter_plans: Record<string, ChapterSlotPayload> = {};
  const activeContradictions = scoring_output.contradiction_flags.filter((f) => f.triggered);
  let maxSlotWords = 0;
  const generatedCorpusParts: string[] = [];
  const allAssignedEvidenceIds: string[] = [];

  for (const cfg of MERGE_MANIFEST.chapters) {
    const primaryAxis = cfg.allowed_axes[0];
    const axisMeta = EXTENDED_AXES_META[primaryAxis];
    const axisScore = scoring_output.axes[primaryAxis].mean ?? blended_axes[primaryAxis].blended_mean;

    // Pick unused evidence IDs relevant to allowed_axes first
    const candidateEvidence = scoring_output.top_evidence_items.filter(
      (e) => cfg.allowed_axes.includes(e.axis) && !ledger.used_evidence_ids.includes(e.id),
    );
    const fallbackEvidence = scoring_output.top_evidence_items.filter(
      (e) => !ledger.used_evidence_ids.includes(e.id),
    );
    const chosenEvidence = (candidateEvidence.length > 0 ? candidateEvidence : fallbackEvidence)
      .slice(0, 2);
    const chosenEvidenceIds = chosenEvidence.map((e) => e.id);

    // Slot 1: origin_bridge
    const originAr = clampToMaxWords(axisMeta.anatomyTemplate.roots.ar, MAX_SLOT_WORDS);
    const originEn = clampToMaxWords(axisMeta.anatomyTemplate.roots.en, MAX_SLOT_WORDS);

    // Slot 2: evidence_callout
    const caveatAr =
      scoring_output.validity.status === 'high_idealization' ||
      scoring_output.validity.status === 'valid_with_caveat'
        ? ' ملاحظة هادئة: قد تحجب بعض الدفاعات أو المثالية شدّة الأثر الفعلي مؤقتاً.'
        : '';
    const caveatEn =
      scoring_output.validity.status === 'high_idealization' ||
      scoring_output.validity.status === 'valid_with_caveat'
        ? ' Gentle caveat: certain protective habits or idealization may soften how strongly some moments felt.'
        : '';
    const contradictionAr =
      activeContradictions.length > 0 && cfg.number % 3 === 0
        ? ` تنبيه اتساق: ${activeContradictions[0].explanation.ar}`
        : '';
    const contradictionEn =
      activeContradictions.length > 0 && cfg.number % 3 === 0
        ? ` Consistency note: ${activeContradictions[0].explanation.en}`
        : '';

    const evidenceTagAr =
      chosenEvidenceIds.length > 0 ? `الأدلة الأبرز: ${chosenEvidenceIds.join('، ')}.` : 'بانتظار استكمال بنود البطارية الموسّعة.';
    const evidenceTagEn =
      chosenEvidenceIds.length > 0 ? `Top evidence: ${chosenEvidenceIds.join(', ')}.` : 'Complete extended battery items to populate evidence codes.';

    const cohortNoteAr = demographics
      ? ` مرجع الفئة: ${cohortTone.label.ar} (${cohortTone.version}).`
      : '';
    const cohortNoteEn = demographics
      ? ` Cohort norm: ${cohortTone.label.en} (${cohortTone.version}).`
      : '';

    const calloutAr = clampToMaxWords(
      `المحور المرتبط: ${primaryAxis} — ${axisMeta.label.ar}${axisScore !== null ? ` (${axisScore.toFixed(2)}/5)` : ''}. ${evidenceTagAr}${cohortNoteAr}${contradictionAr}${caveatAr}`,
      MAX_SLOT_WORDS,
    );
    const calloutEn = clampToMaxWords(
      `Linked axis: ${primaryAxis} — ${axisMeta.label.en}${axisScore !== null ? ` (${axisScore.toFixed(2)}/5)` : ''}. ${evidenceTagEn}${cohortNoteEn}${contradictionEn}${caveatEn}`,
      MAX_SLOT_WORDS,
    );

    // Slot 3: unique non-repeating action_7d from EXERCISE_POOL_7D
    const chosenExercise =
      EXERCISE_POOL_7D.find(
        (ex) => cfg.allowed_axes.includes(ex.axis) && !ledger.covered_exercises.includes(ex.id),
      ) ??
      EXERCISE_POOL_7D.find((ex) => !ledger.covered_exercises.includes(ex.id)) ??
      EXERCISE_POOL_7D[0];

    const rawActionAr =
      demographics?.ageCohort === 'adolescent'
        ? adaptAdolescentArabicPronouns(chosenExercise.instruction.ar, demographics.sex)
        : chosenExercise.instruction.ar;
    const actionAr = clampToMaxWords(rawActionAr, MAX_SLOT_WORDS);
    const actionEn = clampToMaxWords(chosenExercise.instruction.en, MAX_SLOT_WORDS);

    // Update ledger immutably after this chapter
    if (!ledger.used_axes_primary.includes(primaryAxis)) {
      ledger.used_axes_primary.push(primaryAxis);
    }
    for (const id of chosenEvidenceIds) {
      allAssignedEvidenceIds.push(id);
      if (!ledger.used_evidence_ids.includes(id)) ledger.used_evidence_ids.push(id);
    }
    ledger.covered_exercises.push(chosenExercise.id);
    if (!ledger.completed_chapters.includes(cfg.number)) {
      ledger.completed_chapters.push(cfg.number);
    }

    generatedCorpusParts.push(originAr, originEn, calloutAr, calloutEn, actionAr, actionEn);

    const originWc = Math.max(countWords(originAr), countWords(originEn));
    const calloutWc = Math.max(countWords(calloutAr), countWords(calloutEn));
    const actionWc = Math.max(countWords(actionAr), countWords(actionEn));
    maxSlotWords = Math.max(maxSlotWords, originWc, calloutWc, actionWc);

    chapter_plans[cfg.legacy_id] = {
      chapter_id: cfg.chapter_id,
      legacy_id: cfg.legacy_id,
      allowed_axes: cfg.allowed_axes,
      origin_bridge: { text: { ar: originAr, en: originEn }, wordCount: originWc },
      evidence_callout: {
        text: { ar: calloutAr, en: calloutEn },
        evidenceIds: chosenEvidenceIds,
        wordCount: calloutWc,
      },
      action_7d: {
        exercise_id: chosenExercise.id,
        title: chosenExercise.title,
        instruction: { ar: actionAr, en: actionEn },
        wordCount: actionWc,
      },
      ledger_after: {
        book_id: ledger.book_id,
        ...(ledger.cohort_matrix_version
          ? { cohort_matrix_version: ledger.cohort_matrix_version }
          : {}),
        ...(ledger.demographics_key
          ? { demographics_key: ledger.demographics_key }
          : {}),
        ...(ledger.gender_mode ? { gender_mode: ledger.gender_mode } : {}),
        tone_state: ledger.tone_state,
        used_axes_primary: [...ledger.used_axes_primary],
        used_evidence_ids: [...ledger.used_evidence_ids],
        covered_exercises: [...ledger.covered_exercises],
        safety_gate_triggered: ledger.safety_gate_triggered,
        completed_chapters: [...ledger.completed_chapters],
      },
    };
  }

  // 3) Pre-Publish & Post-Generation QA Audit
  const seen = new Set<string>();
  const duplicates: string[] = [];
  for (const exId of ledger.covered_exercises) {
    if (seen.has(exId)) duplicates.push(exId);
    seen.add(exId);
  }
  const evidenceUnique =
    new Set(allAssignedEvidenceIds).size === allAssignedEvidenceIds.length;

  const diagnosticBanList = [
    'مصاب باضطراب',
    'تشخيص طبي قطعي',
    'مريض نفسي',
    'اضطراب شخصية حدية',
    'اضطراب اكتئابي جسيم',
    'diagnosed with',
    'clinically disordered',
    'major depressive disorder',
  ];
  const fullGeneratedText = generatedCorpusParts.join(' ').toLowerCase();
  const flaggedDiagnosisTerms = diagnosticBanList.filter((term) =>
    fullGeneratedText.includes(term.toLowerCase()),
  );

  const pre_publish_audit: PrePublishAudit = {
    word_budget_ok: maxSlotWords <= MAX_SLOT_WORDS,
    max_slot_words_found: maxSlotWords,
    no_duplicate_exercises: duplicates.length === 0,
    duplicate_exercises: duplicates,
    no_duplicate_evidence: evidenceUnique,
    no_clinical_diagnosis: flaggedDiagnosisTerms.length === 0,
    flagged_diagnosis_terms: flaggedDiagnosisTerms,
    pagination_toc_synced: totalPages === 200,
    total_pages: totalPages,
  };

  return {
    manifest: MERGE_MANIFEST,
    scoring_output,
    blended_axes,
    chapter_plans,
    final_ledger: ledger,
    pre_publish_audit,
  };
}

/**
 * Generates the exact Arabic non-destructive merge prompt for any existing chapter (1..9),
 * preserving existing text while adding the 3 capped injection slots and ledger update.
 */
export function buildMergeChapterPrompt(
  chapter: ChapterDefinition,
  scoringOutput: ScoringOutputJson,
  ledgerBefore: CrossChapterLedger,
  allowedAxes: ExtendedAxisId[],
): string {
  const existingSummary = [
    `عنوان الفصل: ${chapter.title.ar}`,
    `العنوان الفرعي: ${chapter.subtitle.ar}`,
    `الملخص: ${chapter.summary.ar}`,
    `الإطار العلمي: ${chapter.frameworkExplanation.ar}`,
  ].join('\n');

  return `الدور:
أنت محرّر كتب نفسية تطبيقية. مهمتك دمج طبقة تحليلية مبنية على بيانات الاختبار داخل فصل موجود مسبقاً دون حذف مضمونه الأساسي أو تغيير هويته.

المدخلات:
1. النص الأصلي للفصل:
${existingSummary}

2. مخرجات الحساب والاتساق (JSON):
${JSON.stringify(scoringOutput, null, 2)}

3. سجل الفصول السابقة (لمنع التكرار):
${JSON.stringify(ledgerBefore, null, 2)}

4. حدود الإضافة:
- أقصى طول لكل خانة حقن: ${MAX_SLOT_WORDS} كلمة.
- المحاور المسموح إبرازها في هذا الفصل: ${allowedAxes.join(', ')}

قواعد إلزامية:
1. حافظ على تسلسل الأفكار والعناوين الفرعية في النص الأصلي قدر الإمكان؛ لا تحذف فقرات جوهرية إلا إذا كانت تتعارض مباشرة مع تنبيه أمان.
2. أدرج 3 إضافات واضحة وموسومة ضمنياً بالسياق:
   - جسر النشأة [slot:origin_bridge]: ربط احتمالي بالطفولة دون جزم سريري.
   - صندوق الدليل [slot:evidence_callout]: إشارة للمحاور/البنود المرتفعة + ملاحظة التناقض إن وُجد \`triggered: true\`.
   - خطوة 7 أيام [slot:action_7d]: تمرين عملي واحد غير مكرر في \`covered_exercises\`.
3. إذا كانت \`validity.status\` تتضمن مثالية دفاعية مرتفعة، أضف جملة تحذير هادئة واحدة.
4. أعد في النهاية تحديثاً مختصراً لـ \`CHAPTER_LEDGER_JSON\` (البنود والتمرين المستخدم).`;
}
