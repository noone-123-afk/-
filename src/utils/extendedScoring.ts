import { EXTENDED_AXES_META, EXTENDED_BATTERY_CHAPTERS } from '../data/extendedBattery.ts';
import type { ExtendedAxisId, Language, LikertValue } from '../types/platform.ts';

export type AxisBand = 'low' | 'moderate' | 'high' | 'unanswered';
export type ValidityStatus = 'incomplete' | 'valid' | 'valid_with_caveat' | 'high_idealization';

export interface AxisScoreResult {
  label: string;
  label_en: string;
  mean: number | null;
  band: AxisBand;
  weight: number;
  answeredCount: number;
  totalCount: number;
}

export interface ContradictionFlag {
  code: 'high_stress_low_awareness' | 'denial_mask' | 'parentified_rescuer';
  triggered: boolean;
  rule: string;
  explanation: {
    ar: string;
    en: string;
  };
}

export interface EvidenceItem {
  id: string;
  axis: ExtendedAxisId;
  score: number;
}

export interface SafetyGateResult {
  triggered: boolean;
  oe_flagged: boolean;
  reasons: string[];
  referralMessage: {
    ar: string;
    en: string;
  };
}

export interface ScoringOutputJson {
  meta: {
    assessment_version: '1.0.0';
    scale_range: [1, 5];
    disclaimer_required: true;
    original_non_proprietary_items: true;
  };
  reverse_scored_items: string[];
  axes: Record<ExtendedAxisId, AxisScoreResult>;
  validity: {
    idealization_index: number | null;
    inconsistency_count: number;
    status: ValidityStatus;
  };
  contradiction_flags: ContradictionFlag[];
  priority_ranking: ExtendedAxisId[];
  top_evidence_items: EvidenceItem[];
  safety_gate: SafetyGateResult;
  completion: {
    answeredCount: number;
    skippedCount: number;
    totalItems: number;
    percent: number;
  };
}

const AXIS_ORDER: ExtendedAxisId[] = ['EC', 'EM', 'PR', 'TS', 'AB', 'DS'];
const REVERSE_ITEMS_LIST: string[] = [
  'EC-5', 'EC-6', 'EC-7', 'EC-9',
  'EM-1', 'EM-8', 'EM-10',
  'PR-8', 'PR-10',
  'TS-9',
  'AB-8', 'AB-10',
  'DS-9',
  'VL-3', 'V-3',
];
const REVERSE_ITEMS = new Set<string>(REVERSE_ITEMS_LIST);
const BATTERY_REVERSE_MAP = new Map<string, boolean>();
for (const chapter of EXTENDED_BATTERY_CHAPTERS) {
  for (const q of chapter.questions) {
    BATTERY_REVERSE_MAP.set(q.id, Boolean(q.reverse));
  }
}

const isReverseItem = (id: string, qReverse?: boolean): boolean => {
  if (typeof qReverse === 'boolean') return qReverse;
  const batteryReverse = BATTERY_REVERSE_MAP.get(id);
  if (typeof batteryReverse === 'boolean') return batteryReverse;
  return REVERSE_ITEMS.has(id);
};

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function getAxisBand(mean: number | null): AxisBand {
  if (mean === null) return 'unanswered';
  if (mean >= 3.6) return 'high';
  if (mean >= 2.4) return 'moderate';
  return 'low';
}

export function getAxisBandLabel(band: AxisBand, lang: Language): string {
  const labels: Record<AxisBand, { ar: string; en: string }> = {
    low: { ar: 'منخفض / ضابط نسبي', en: 'Low / Relative Buffer' },
    moderate: { ar: 'متوسط / مشروط بالمواقف', en: 'Moderate / Situational' },
    high: { ar: 'مرتفع / محور ضغط رئيسي', en: 'High / Primary Focus' },
    unanswered: { ar: 'لم يُجب بعد', en: 'Not Answered Yet' },
  };
  return labels[band][lang];
}

function getNumericScore(
  id: string,
  answers: Record<string, LikertValue>,
  reverseOverride?: boolean,
): number | null {
  const val = answers[id];
  if (typeof val !== 'number' || val < 1 || val > 5) return null;
  const shouldReverse = isReverseItem(id, reverseOverride);
  return shouldReverse ? 6 - val : val;
}

/** Supports both canonical VL-1..VL-4 and legacy V-1..V-4 validity keys seamlessly. */
function getValidityRaw(
  idx: 1 | 2 | 3 | 4,
  answers: Record<string, LikertValue>,
): LikertValue | undefined {
  return answers[`VL-${idx}`] ?? answers[`V-${idx}`];
}

function getValidityNumeric(
  idx: 1 | 2 | 3 | 4,
  answers: Record<string, LikertValue>,
): number | null {
  const raw = getValidityRaw(idx, answers);
  if (typeof raw !== 'number' || raw < 1 || raw > 5) return null;
  const key = `VL-${idx}`;
  const shouldReverse = isReverseItem(key, BATTERY_REVERSE_MAP.get(key));
  return shouldReverse ? 6 - raw : raw;
}

/**
 * Deterministic scoring engine executed before any narrative or book assembly.
 * Mirrors the exact scoring_output.json contract (1.00–5.00 means, reverse items,
 * validity/idealization index, contradiction flags, priority ranking, and Safety Gate).
 */
export function computeExtendedScoring(
  answers: Record<string, LikertValue>,
  notes?: Record<string, string>,
): ScoringOutputJson {
  const axes = {} as Record<ExtendedAxisId, AxisScoreResult>;
  const evidenceCandidates: EvidenceItem[] = [];
  let totalAnswered = 0;
  let totalSkipped = 0;
  let totalItems = 0;

  for (const axisId of AXIS_ORDER) {
    const ch = EXTENDED_BATTERY_CHAPTERS.find((c) => c.id === `ext-${axisId.toLowerCase()}`);
    const qs = ch?.questions ?? [];
    totalItems += qs.length;

    let weightedSum = 0;
    let weightTotal = 0;
    let count = 0;

    for (const q of qs) {
      const raw = answers[q.id];
      if (raw === 'skip') {
        totalSkipped += 1;
        continue;
      }
      const adj = getNumericScore(q.id, answers, q.reverse);
      if (adj !== null) {
        const w = typeof q.weight === 'number' && q.weight > 0 ? q.weight : 1;
        weightedSum += adj * w;
        weightTotal += w;
        count += 1;
        totalAnswered += 1;
        evidenceCandidates.push({ id: q.id, axis: axisId, score: adj });
      }
    }

    const mean = weightTotal > 0 ? round2(weightedSum / weightTotal) : null;
    axes[axisId] = {
      label: EXTENDED_AXES_META[axisId].label.ar,
      label_en: EXTENDED_AXES_META[axisId].label.en,
      mean,
      band: getAxisBand(mean),
      weight: EXTENDED_AXES_META[axisId].weight,
      answeredCount: count,
      totalCount: qs.length,
    };
  }

  // Validity Layer (4 items: supports both VL-1..VL-4 and legacy V-1..V-4)
  totalItems += 4;
  for (const idx of [1, 2, 3, 4] as const) {
    const raw = getValidityRaw(idx, answers);
    if (raw === 'skip') totalSkipped += 1;
    else if (typeof raw === 'number' && raw >= 1 && raw <= 5) totalAnswered += 1;
  }

  const idealVals = ([1, 2, 4] as const)
    .map((idx) => getValidityNumeric(idx, answers))
    .filter((v): v is number => v !== null);
  const idealization_index =
    idealVals.length > 0
      ? round2(idealVals.reduce((a, b) => a + b, 0) / idealVals.length)
      : null;

  let inconsistency_count = 0;
  const em2 = getNumericScore('EM-2', answers, BATTERY_REVERSE_MAP.get('EM-2'));
  const vl3Rev = getValidityNumeric(3, answers); // already 6 - raw
  if (em2 !== null && vl3Rev !== null && Math.abs(em2 - vl3Rev) >= 2) {
    inconsistency_count += 1;
  }
  const vl1 = getValidityNumeric(1, answers);
  const tsMean = axes.TS.mean;
  if (vl1 !== null && vl1 >= 4 && tsMean !== null && tsMean >= 3.6) {
    inconsistency_count += 1;
  }

  let status: ValidityStatus = 'incomplete';
  if (totalAnswered >= 1) {
    if (idealization_index !== null && idealization_index >= 3.75) {
      status = 'high_idealization';
    } else if (
      inconsistency_count > 0 ||
      (idealization_index !== null && idealization_index >= 2.75)
    ) {
      status = 'valid_with_caveat';
    } else {
      status = 'valid';
    }
  }

  // AB no-help proxy (average of AB-4, AB-5, PR-6 if answered)
  const noHelpVals = ['AB-4', 'AB-5', 'PR-6']
    .map((id) => getNumericScore(id, answers, BATTERY_REVERSE_MAP.get(id)))
    .filter((v): v is number => v !== null);
  const abNoHelpProxy =
    noHelpVals.length > 0
      ? noHelpVals.reduce((a, b) => a + b, 0) / noHelpVals.length
      : null;

  const ecMean = axes.EC.mean;
  const emMean = axes.EM.mean;
  const prMean = axes.PR.mean;
  const abMean = axes.AB.mean;

  const contradiction_flags: ContradictionFlag[] = [
    {
      code: 'high_stress_low_awareness',
      triggered: tsMean !== null && emMean !== null && tsMean >= 3.6 && emMean <= 2.39,
      rule: 'TS.mean >= 3.60 AND EM.mean <= 2.39',
      explanation: {
        ar: 'تظهر إشارات ضغط مرتفعة بينما تبدو فجوة الوعي العاطفي منخفضة؛ قد يعكس ذلك فصلاً انفعالياً هادئاً يتعامل مع الضغط ذهنياً لا وجدانياً.',
        en: 'High stress cues appear alongside low reported emotional neglect; this may reflect calm emotional compartmentalization.',
      },
    },
    {
      code: 'denial_mask',
      triggered:
        idealization_index !== null &&
        idealization_index >= 3.75 &&
        tsMean !== null &&
        tsMean <= 2.39 &&
        abMean !== null &&
        abMean <= 2.39,
      rule: 'validity.idealization_index >= 3.75 AND TS.mean <= 2.39 AND AB.mean <= 2.39',
      explanation: {
        ar: 'ارتفاع مؤشر المثالية الدفاعية مع انخفاض مؤشرات الضغط والتعلّق لا يُعدّ كذباً، بل يُشير إلى أن بعض الجذور قد تكون مقنّعة بغطاء «كل شيء على ما يرام».',
        en: 'High idealization paired with low stress/attachment scores is never read as lying—it signals roots may be veiled behind “everything is fine.”',
      },
    },
    {
      code: 'parentified_rescuer',
      triggered:
        prMean !== null && prMean >= 3.5 && abNoHelpProxy !== null && abNoHelpProxy >= 3.5,
      rule: 'PR.mean >= 3.50 AND AB_no_help_proxy >= 3.50',
      explanation: {
        ar: 'يظهر توتر واضح بين اعتيادك على إنقاذ الآخرين وتنظيم أزماتهم، وبين صعوبة قول «لا» أو طلب مساعدة حقيقية لنفسك.',
        en: 'There is a quiet tension between stepping in to rescue others and finding it hard to set boundaries or ask for help yourself.',
      },
    },
  ];

  // Priority ranking: answered axes sorted by mean descending, breaking ties by weight
  const priority_ranking: ExtendedAxisId[] = [...AXIS_ORDER].sort((a, b) => {
    const ma = axes[a].mean ?? -1;
    const mb = axes[b].mean ?? -1;
    if (mb !== ma) return mb - ma;
    return axes[b].weight - axes[a].weight;
  });

  // Top evidence items (sorted by score desc, then axis weight desc)
  const top_evidence_items: EvidenceItem[] = [...evidenceCandidates]
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return EXTENDED_AXES_META[b.axis].weight - EXTENDED_AXES_META[a.axis].weight;
    })
    .slice(0, 5);

  // Safety Gate: checks high somatic/dissociation screening items (TS-2 or TS-4 >= 4)
  // plus gentle lexical distress signal check in optional user notes.
  const safetyReasons: string[] = [];
  let oeFlagged = false;
  const ts2 = getNumericScore('TS-2', answers, BATTERY_REVERSE_MAP.get('TS-2'));
  const ts4 = getNumericScore('TS-4', answers, BATTERY_REVERSE_MAP.get('TS-4'));
  if (ts2 !== null && ts2 >= 4) {
    safetyReasons.push('TS-2 >= 4');
  }
  if (ts4 !== null && ts4 >= 4) {
    safetyReasons.push('TS-4 >= 4');
  }
  if (notes) {
    const normalizeArabicForMatch = (input: string): string =>
      input
        .toLowerCase()
        .replace(/[\u064B-\u065F\u0670]/g, '') // strip diacritics
        .replace(/[أإآ]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ة/g, 'ه')
        .replace(/\s+/g, ' ')
        .trim();

    const distressKeywords = [
      'اذي نفسي',
      'ايذاء نفسي',
      'اوذي نفسي',
      'اذي ذاتي',
      'انتحار',
      'انهاء حياتي',
      'انهي حياتي',
      'لا استطيع الاستمرار',
      'ما اقدر اكمل',
      'اريد الموت',
      'اتمني الموت',
      'خطر علي نفسي',
      'اؤذي حالي',
      'self-harm',
      'self harm',
      'suicide',
      'suicidal',
      'end my life',
      'want to die',
      'harm myself',
      'hurt myself',
    ];
    const oeText = normalizeArabicForMatch(
      [notes['OE-1'] ?? '', notes['OE-2'] ?? '', notes['OE-3'] ?? ''].join(' '),
    );
    if (oeText && distressKeywords.some((kw) => oeText.includes(kw))) {
      oeFlagged = true;
      safetyReasons.push('OE_distress_signal');
    }
    const joined = normalizeArabicForMatch(Object.values(notes).join(' '));
    if (!oeFlagged && distressKeywords.some((kw) => joined.includes(kw))) {
      safetyReasons.push('distress_note_signal');
    }
  }

  const safety_gate: SafetyGateResult = {
    triggered: safetyReasons.length > 0,
    oe_flagged: oeFlagged,
    reasons: safetyReasons,
    referralMessage: {
      ar: 'ملاحظة رعاية وأمان (حارس الأمان مفعّل): أظهرت مؤشراتك استجابةً مرتفعةً تجاه الذكريات الضاغطة أو الفصل الذهني. حرصاً على سلامتك، يتوقّف الكتاب هنا عن التعمّق التحليلي في خبرات الصدمة ويستبدل ذلك بدعوة لطيفة للتواصل مع مختص نفسي مرخّص يرافقك بوتيرة آمنة ومخصّصة. إذا كنت تمرّ بضائقة حالية، تواصل فوراً مع مختص أو خط مساعدة موثوق في بلدك.',
      en: 'Care & Safety Notice (Safety Gate Active): Your responses indicate elevated physical stress reactions or mental distancing. Out of care for your well-being, this book pauses deep trauma analysis here and offers a warm referral to a licensed mental health professional who can support you safely. If you are in acute distress, please contact a licensed clinician or local helpline.',
    },
  };

  // Suppress unused variable warnings while keeping clear references
  void ecMean;

  const reverseScoredItems: string[] = [];
  for (const ch of EXTENDED_BATTERY_CHAPTERS) {
    for (const q of ch.questions) {
      if (isReverseItem(q.id, q.reverse)) {
        reverseScoredItems.push(q.id);
      }
    }
  }
  if (isReverseItem('V-3') && !reverseScoredItems.includes('V-3')) {
    reverseScoredItems.push('V-3');
  }

  return {
    meta: {
      assessment_version: '1.0.0',
      scale_range: [1, 5],
      disclaimer_required: true,
      original_non_proprietary_items: true,
    },
    reverse_scored_items: reverseScoredItems,
    axes,
    validity: {
      idealization_index,
      inconsistency_count,
      status,
    },
    contradiction_flags,
    priority_ranking,
    top_evidence_items,
    safety_gate,
    completion: {
      answeredCount: totalAnswered,
      skippedCount: totalSkipped,
      totalItems,
      percent: totalItems > 0 ? Math.round(((totalAnswered + totalSkipped) / totalItems) * 100) : 0,
    },
  };
}

/**
 * Generates the strict deterministic prompt template for Chapter 3
 * ("تشريح ردود الفعل") with the live scoring_output.json embedded verbatim.
 */
export function buildChapter3Prompt(scoringOutput: ScoringOutputJson): string {
  const jsonString = JSON.stringify(scoringOutput, null, 2);
  return `الدور:
أنت كاتب تحليلي ومحرّر كتب نفسية تطبيقية. تكتب فصلاً واحداً ضمن كتاب شخصي مدفوع (10 دولارات) يعتمد على مؤشرات استكشافية لا على تشخيص طبي.

المدخلات الرقمية (JSON):
${jsonString}

الفصل المطلوب:
الفصل الثالث — تشريح ردود الفعل: لماذا يغضب أو ينسحب أو يبرّر القارئ تحت الضغط؟

قواعد إلزامية:
1. لا تصدر تشخيصاً سريرياً أو حكماً قاطعاً على الماضي (استخدم: "تشير المعطيات إلى"، "غالباً ما يرتبط هذا النمط بـ").
2. اربط كل استنتاج صراحةً برمز محور أو بند مرتفع من \`priority_ranking\` و\`top_evidence_items\` (مثال: EM-2، EC-3).
3. إذا كانت \`contradiction_flags\` تحتوي على \`triggered: true\`، خصّص فقرة مستقلة تشرح التوتر بين الظاهر والسلوك دون اتهام أو سخرية.
4. إذا كان \`validity.status\` هو \`valid_with_caveat\` أو \`high_idealization\`، أضف تنبيهاً هادئاً بأن بعض الدفاعات قد تحجب شدة الأثر الفعلي.
5. إذا كان \`safety_gate.triggered\` يساوي \`true\`، يتوقف التوليد العميق عن الصدمة ويُستبدل بفقرة إحالة لطيفة لمختص مرخّص.
6. يمنع تكرار مقدمات عامة أو وعظ إنشائي لا يخدم هذا المستخدم تحديداً.

البنية المطلوبة للفصل (بالعربية الفصحى السلسة):
- عنوان فرعي يعبّر عن "آلية الضغط الغالبة" لدى المستخدم.
- تشريح ثلاثي: (الزناد/المحفّز) -> (الاستجابة التلقائية) -> (الكلفة العلائقية أو المهنية).
- ربط احتمالي بالنشأة (بحد أقصى فقرتان).
- تمرين واحد محدد لـ 7 أيام مرتبط بأعلى محور في الترتيب.
- صندوق "خلاصة الفصل" في 3 نقاط قصيرة.`;
}

/**
 * Builds the compact { user_id, answers } JSON template (canonical VL-1..VL-4 validity keys)
 * matching v1.0.0 ready-to-import format.
 */
export function buildCompactAnswersTemplate(
  answers: Record<string, LikertValue>,
  userId = 'usr_001',
): { user_id: string; answers: Record<string, LikertValue> } {
  const compact: Record<string, LikertValue> = {};
  for (const ch of EXTENDED_BATTERY_CHAPTERS) {
    if (ch.id === 'ext-validity') continue;
    for (const q of ch.questions) {
      if (answers[q.id] !== undefined) {
        compact[q.id] = answers[q.id];
      }
    }
  }
  for (const idx of [1, 2, 3, 4] as const) {
    const val = getValidityRaw(idx, answers);
    if (val !== undefined) {
      compact[`VL-${idx}`] = val;
    }
  }
  return { user_id: userId, answers: compact };
}
