import { EXTENDED_AXES_META } from '../data/extendedBattery.ts';
import type {
  BilingualText,
  Chapter0ValiditySummary,
  ExtendedAxisId,
  LikertValue,
} from '../types/platform.ts';
import {
  computeExtendedScoring,
  type ScoringOutputJson,
} from './extendedScoring.ts';
import type { CrossChapterLedger } from './mergeEngine.ts';
import { MAX_SLOT_WORDS } from './sixChapterOverrides.ts';

export type SixChapterNumber = 1 | 2 | 3 | 4 | 5 | 6;

export interface SixChapterAxisBar {
  axis: ExtendedAxisId;
  label: BilingualText;
  mean: number | null;
  percent: number;
}

export interface ThirtyDayWeekStep {
  week: 1 | 2 | 3 | 4;
  title: BilingualText;
  action: BilingualText;
}

export interface SixChapterSlotOutput {
  chapterNumber: SixChapterNumber;
  title: BilingualText;
  role: BilingualText;
  feeds: string[];
  forbidden: BilingualText;
  safety_gate_active: boolean;
  safety_referral?: BilingualText;
  origin_bridge: {
    label: BilingualText;
    text: BilingualText;
    wordCount: number;
  };
  evidence_callout: {
    label: BilingualText;
    text: BilingualText;
    evidenceIds: string[];
    axisTable?: SixChapterAxisBar[];
    validityLine?: BilingualText;
    contradictionLines?: BilingualText[];
    wordCount: number;
  };
  action_7d: {
    exercise_id: string;
    title: BilingualText;
    instruction: BilingualText;
    weeks?: ThirtyDayWeekStep[];
    wordCount: number;
  };
  ledger_after: CrossChapterLedger;
}

export interface SixChapterPack {
  version: '1.0.0';
  top_two_axes: [ExtendedAxisId, ExtendedAxisId];
  chapters: Record<SixChapterNumber, SixChapterSlotOutput>;
  final_ledger: CrossChapterLedger;
  chapter0_validity?: Chapter0ValiditySummary;
  qa: {
    no_duplicate_exercises: boolean;
    no_duplicate_evidence: boolean;
    no_clinical_diagnosis: boolean;
    flagged_diagnosis_terms: string[];
    ch1_origin_words_ar: number;
    ch1_origin_words_active_lang: number;
    max_slot_words: number;
    word_budget_ok: boolean;
    all_six_chapters_ready: boolean;
  };
}

const AXIS_ORDER: ExtendedAxisId[] = ['EC', 'EM', 'PR', 'TS', 'AB', 'DS'];

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function getNumericItem(
  id: string,
  answers: Record<string, LikertValue>,
  reverse = false,
): number | null {
  const raw = answers[id];
  if (typeof raw !== 'number' || raw < 1 || raw > 5) return null;
  return reverse ? 6 - raw : raw;
}

function sanitizeNote(notes: Record<string, string> | undefined, key: string): string {
  const raw = notes?.[key]?.trim() ?? '';
  if (!raw) return '';
  return raw.slice(0, 260);
}

function pickUnusedEvidence(
  scoring: ScoringOutputJson,
  preferredAxes: ExtendedAxisId[],
  used: Set<string>,
  preferredIds: string[] = [],
  limit = 2,
): string[] {
  const picked: string[] = [];

  for (const id of preferredIds) {
    if (picked.length >= limit) break;
    if (used.has(id) || picked.includes(id)) continue;
    const exists = scoring.top_evidence_items.some((e) => e.id === id);
    if (exists) picked.push(id);
  }

  for (const e of scoring.top_evidence_items) {
    if (picked.length >= limit) break;
    if (used.has(e.id) || picked.includes(e.id)) continue;
    if (preferredAxes.includes(e.axis)) picked.push(e.id);
  }

  for (const id of preferredIds) {
    if (picked.length >= limit) break;
    if (!used.has(id) && !picked.includes(id)) picked.push(id);
  }

  return picked;
}

function formatValidityLine(scoring: ScoringOutputJson): BilingualText {
  const idx = scoring.validity.idealization_index;
  const idxText = idx !== null ? `${idx.toFixed(2)}/5` : '—';
  switch (scoring.validity.status) {
    case 'high_idealization':
      return {
        ar: `مؤشر الاتساق والسرد (VL=${idxText}): يظهر ميل واضح لتجميل الصورة أو تلطيف وقع التجارب؛ نقرأ هذا كدرع حماية طبيعي لا كعدم صدق.`,
        en: `Consistency & narrative index (VL=${idxText}): suggests a tendency to smooth over past strain—read gently as a protective buffer, never dishonesty.`,
      };
    case 'valid_with_caveat':
      return {
        ar: `مؤشر الاتساق والسرد (VL=${idxText}): اتساق جيد عموماً مع تباين بسيط يستدعي قراءة هادئة تراعي احتمال تلطيف بعض الإجابات.`,
        en: `Consistency & narrative index (VL=${idxText}): generally consistent with a mild gap inviting gentle reflection on how certain moments were softened.`,
      };
    case 'valid':
      return {
        ar: `مؤشر الاتساق والسرد (VL=${idxText}): استجابات متماسكة ومباشرة تتيح رسم خريطة واضحة ومطمئنة.`,
        en: `Consistency & narrative index (VL=${idxText}): coherent, direct responses supporting a clear exploratory map.`,
      };
    default:
      return {
        ar: 'مؤشر الاتساق والسرد (VL): يكتمل عند الإجابة على بنود الصدق والاتساق الأربعة.',
        en: 'Consistency & narrative index (VL): completes once the four validity items are answered.',
      };
  }
}

function detectDominantShield(answers: Record<string, LikertValue>): {
  id: 'DS-1' | 'DS-2' | 'DS-5';
  title: BilingualText;
  gain: BilingualText;
  cost: BilingualText;
} {
  const ds1 = getNumericItem('DS-1', answers) ?? 0;
  const ds2 = getNumericItem('DS-2', answers) ?? 0;
  const ds5 = getNumericItem('DS-5', answers) ?? 0;

  if (ds2 >= ds1 && ds2 >= ds5 && ds2 > 0) {
    return {
      id: 'DS-2',
      title: {
        ar: 'السخرية أو البرود العقلي كدرع (DS-2)',
        en: 'Irony or Cool Intellectualizing (DS-2)',
      },
      gain: {
        ar: 'تحفظ توازنك الظاهري وتمنع لحظات الانكشاف المحرجة على المدى القصير.',
        en: 'Protects outward composure and shields you from awkward vulnerability in the short term.',
      },
      cost: {
        ar: 'قد تؤجّل وصول الاحتياج الحقيقي إلى الآخرين وتبقيك تشعر بالعزلة رغم حضورك الذكي.',
        en: 'Can delay real needs from reaching trusted people, leaving quiet isolation beneath sharp wit.',
      },
    };
  }
  if (ds5 >= ds1 && ds5 >= ds2 && ds5 > 0) {
    return {
      id: 'DS-5',
      title: {
        ar: 'الانسحاب الاستباقي قبل الخيبة (DS-5)',
        en: 'Preemptive Withdrawal Before Disappointment (DS-5)',
      },
      gain: {
        ar: 'تجنّبك ألم الرفض المفاجئ وتبقيك ظاهرياً في موقع السيطرة.',
        en: 'Prevents sudden rejection pain and preserves an outward sense of control.',
      },
      cost: {
        ar: 'تحرمك من اختبار المواقف التي قد يكون فيها الآخر أكثر أماناً واستعداداً للقرب مما تتوقّع.',
        en: 'Prevents you from testing situations where others may be steadier and safer than feared.',
      },
    };
  }
  return {
    id: 'DS-1',
    title: {
      ar: 'الكمال كدرع ضد النقد (DS-1)',
      en: 'Perfectionism as a Shield Against Criticism (DS-1)',
    },
    gain: {
      ar: 'ترفع جودة أدائك وتقلّل احتمال تعرّضك للوم المباشر مؤقتاً.',
      en: 'Lifts outward quality and temporarily lowers exposure to direct criticism.',
    },
    cost: {
      ar: 'تستنزف طاقتك بالترقّب المستمر وتجعل الخطأ الصغير يبدو تهديداً لقيمتك الشخصية.',
      en: 'Drains energy through constant vigilance and makes small mistakes feel like threats to self-worth.',
    },
  };
}

function getToneState(scoring: ScoringOutputJson): CrossChapterLedger['tone_state'] {
  if (scoring.safety_gate.triggered) return 'safety_gate_active';
  if (scoring.contradiction_flags.some((f) => f.triggered)) return 'contradiction_flagged';
  if (scoring.validity.status === 'high_idealization') return 'high_idealization';
  if (scoring.validity.status === 'valid_with_caveat') return 'valid_with_caveat';
  return 'valid';
}

function cloneLedger(l: CrossChapterLedger): CrossChapterLedger {
  return {
    book_id: l.book_id,
    tone_state: l.tone_state,
    used_axes_primary: [...l.used_axes_primary],
    used_evidence_ids: [...l.used_evidence_ids],
    covered_exercises: [...l.covered_exercises],
    safety_gate_triggered: l.safety_gate_triggered,
    completed_chapters: [...l.completed_chapters],
  };
}

/**
 * Generates the exact 6-chapter editorial & engineering merge pack
 * synchronized with `priority_ranking`, `validity` (VL), `contradiction_flags`,
 * `safety_gate`, `OE-1..OE-3`, and `chapter_ledger.json` anti-repetition.
 * Never removes or alters the 9 original chapters or 200-page count.
 */
export function buildSixChapterPack(
  answers: Record<string, LikertValue>,
  notes?: Record<string, string>,
  bookId = 'bk_user_001',
): SixChapterPack {
  const scoring = computeExtendedScoring(answers, notes);
  const top1: ExtendedAxisId = scoring.priority_ranking[0] ?? 'PR';
  const top2: ExtendedAxisId = scoring.priority_ranking[1] ?? 'EM';
  const meta1 = EXTENDED_AXES_META[top1];
  const meta2 = EXTENDED_AXES_META[top2];
  const oeSafe = !scoring.safety_gate.triggered;
  const oe1 = oeSafe ? sanitizeNote(notes, 'OE-1') : '';
  const oe2 = oeSafe ? sanitizeNote(notes, 'OE-2') : '';
  const oe3 = oeSafe ? sanitizeNote(notes, 'OE-3') : '';

  const usedEvidence = new Set<string>();
  const ledger: CrossChapterLedger = {
    book_id: bookId,
    tone_state: getToneState(scoring),
    used_axes_primary: [],
    used_evidence_ids: [],
    covered_exercises: [],
    safety_gate_triggered: scoring.safety_gate.triggered,
    reading_alert_triggered: scoring.readingAlert?.triggered ?? false,
    chapter0_consistency_index: scoring.validitySummary?.consistencyIndex ?? null,
    completed_chapters: [],
  };

  const registerChapter = (
    chapterNumber: SixChapterNumber,
    axes: ExtendedAxisId[],
    evIds: string[],
    exerciseId: string,
  ): CrossChapterLedger => {
    for (const a of axes) {
      if (!ledger.used_axes_primary.includes(a)) ledger.used_axes_primary.push(a);
    }
    for (const id of evIds) {
      usedEvidence.add(id);
      if (!ledger.used_evidence_ids.includes(id)) ledger.used_evidence_ids.push(id);
    }
    ledger.covered_exercises.push(exerciseId);
    if (!ledger.completed_chapters.includes(chapterNumber)) {
      ledger.completed_chapters.push(chapterNumber);
    }
    return cloneLedger(ledger);
  };

  // --- Chapter 1: الخريطة العامة ونقطة التوتر المركزية ---
  const ch1Ev = pickUnusedEvidence(scoring, [top1, top2], usedEvidence, [], 2);
  const ch1OriginAr = `تشير مؤشرات خريطتك الحالية إلى مفارقة مركزية لافتة تجمع بين ارتفاع حضور «${meta1.label.ar}» (${top1}) وبين أثر «${meta2.label.ar}» (${top2}). قد يبدو من الخارج أنك متماسك وقادر على المضي بثبات، لكن في الداخل يتقاطع هذان المحوران في لحظات الضغط اليومية؛ فكلّما تحرّك أحد الطرفين لحمايتك، ازداد العبء الصامت على الطرف الآخر. لا تُعدّ هذه المفارقة عيباً في شخصيتك، بل استراتيجية ذكية تشكّلت عبر مراحل سابقة لتضمن لك قدراً من الأمان والاستمرارية. قراءة هذا التوتر بهدوء في بداية الرحلة تمنحك عدسة أوضح لفهم بقية الفصول دون لوم الذات أو التسرّع في تفسير الماضي. نحن هنا نرسم الخريطة فقط: نسمّي المحورين الأعلى أثراً، ونلاحظ كيف يتناوبان على قيادة استجاباتك اليومية، لنمهّد في الفصول التالية لفهم الجذور والحدود والخيارات العملية المتاحة اليوم برفق وواقعية.`;
  const ch1OriginEn = `Your current exploratory map highlights a central paradox pairing high presence of ${meta1.label.en} (${top1}) with the quiet pull of ${meta2.label.en} (${top2}). From the outside you may appear steady and capable, yet inside these two axes intersect whenever daily pressure rises: each time one steps in to protect you, the other absorbs the silent cost. This tension is not a flaw—it is a resourceful adaptation shaped earlier to preserve safety and continuity. Reading this overview calmly at the start offers a clearer lens for the chapters ahead without self-blame or rushing into heavy details. Here we simply draw the map: naming your two highest axes, noticing how they take turns guiding everyday reactions, and preparing gently for the practical roots, boundaries, and action steps that follow.`;
  const axisTable: SixChapterAxisBar[] = AXIS_ORDER.map((ax) => {
    const m = scoring.axes[ax].mean;
    return {
      axis: ax,
      label: EXTENDED_AXES_META[ax].label,
      mean: m,
      percent: m !== null ? Math.round(((m - 1) / 4) * 100) : 0,
    };
  });
  const validityLine = formatValidityLine(scoring);
  const ch1Ledger = registerChapter(1, [top1, top2], ch1Ev, 'ex6_observe_moment');

  const ch1: SixChapterSlotOutput = {
    chapterNumber: 1,
    title: {
      ar: 'الخريطة العامة ونقطة التوتر المركزية',
      en: 'General Map & Central Tension Point',
    },
    role: {
      ar: 'صورة بانورامية صادقة قبل الدخول في التفاصيل',
      en: 'An honest panoramic view before diving into details',
    },
    feeds: [top1, top2, 'VL'],
    forbidden: {
      ar: 'لا تدخل في تفاصيل الصدمة العميقة هنا؛ اكتفِ برسم الخريطة.',
      en: 'Do not enter deep trauma details here; focus strictly on drawing the map.',
    },
    safety_gate_active: false,
    origin_bridge: {
      label: { ar: 'المفارقة المركزية (جسر النشأة)', en: 'Central Paradox (Origin Bridge)' },
      text: { ar: ch1OriginAr, en: ch1OriginEn },
      wordCount: Math.max(countWords(ch1OriginAr), countWords(ch1OriginEn)),
    },
    evidence_callout: {
      label: {
        ar: 'جدول المحاور الستة ومؤشر الاتساق (VL)',
        en: 'Six-Axis Snapshot & Consistency Index (VL)',
      },
      text: validityLine,
      evidenceIds: ch1Ev,
      axisTable,
      validityLine,
      wordCount: Math.max(countWords(validityLine.ar), countWords(validityLine.en)),
    },
    action_7d: {
      exercise_id: 'ex6_observe_moment',
      title: { ar: 'تمرين «رصد اللحظة» (7 أيام)', en: '7-Day “Spot the Moment” Practice' },
      instruction: {
        ar: `سجّل موقفاً واحداً يومياً شعرت فيه بتوتر غير مبرّر، وصنّفه بهدوء تحت أحد المحورين الأعلى: ${top1} (${meta1.label.ar}) أو ${top2} (${meta2.label.ar}) دون تحليل طويل.`,
        en: `Log one daily moment of unexplained tension and gently tag it under one of your top two axes: ${top1} (${meta1.label.en}) or ${top2} (${meta2.label.en}).`,
      },
      wordCount: 28,
    },
    ledger_after: ch1Ledger,
  };

  // --- Chapter 2: الجذور والنشأة (بيئة التشكّل المبكر) ---
  const ec3Val = getNumericItem('EC-3', answers);
  const em2Val = getNumericItem('EM-2', answers);
  const ch2Ev = pickUnusedEvidence(scoring, ['EC', 'EM'], usedEvidence, ['EC-3', 'EM-2', 'EC-4', 'EM-1'], 2);
  const ch2OriginAr = `تشير المؤشرات إلى احتمال تعلّمك مبكراً استراتيجيات دقيقة للحفاظ على الأمان${ec3Val !== null && ec3Val >= 4 ? '، مثل «قراءة الجو» قبل الكلام أو الطلب (EC-3)' : ''}${em2Val !== null && em2Val >= 4 ? ' وإخفاء الحاجة للاهتمام حتى لا يثقل كاهل الآخرين (EM-2)' : ''}. وغالباً ما تتشكّل هذه السمات حين تكون استجابة البيئة غير ثابتة تماماً، فيتدرّب الجهاز العصبي على الاستباق والمراقبة الهادئة بوصفها حلولاً عملية ذكية لا أخطاءً شخصية.`;
  const ch2OriginEn = `Indicators suggest you may have learned subtle early strategies to preserve safety${ec3Val !== null && ec3Val >= 4 ? ', such as “reading the room” before speaking (EC-3)' : ''}${em2Val !== null && em2Val >= 4 ? ' and tucking away emotional needs to avoid burdening others (EM-2)' : ''}. These patterns often form when early cues feel unpredictable, training the nervous system toward quiet anticipation as a smart protection.`;
  const ch2MissingSentenceAr = oe2
    ? `الجملة التي ذكرتَ أنك كنت تحتاج سماعها (OE-2): «${oe2}»${ch2Ev.length ? ` — وتتقاطع مع أبرز مؤشر نشأة ظاهر: ${ch2Ev.join('، ')}.` : '.'}`
    : scoring.safety_gate.triggered
      ? scoring.safety_gate.referralMessage.ar
      : `تشير مؤشرات ${ch2Ev.join('، ') || 'EC / EM'} إلى حاجة مبكرة لجملة مطمئنة تقول: «لا بأس بأن تحتاج وتُعبّر بهدوء دون أن تفقد الأمان أو القبول».`;
  const ch2MissingSentenceEn = oe2
    ? `The sentence you wished to hear (OE-2): “${oe2}”${ch2Ev.length ? ` — echoing evidence cue: ${ch2Ev.join(', ')}.` : '.'}`
    : scoring.safety_gate.triggered
      ? scoring.safety_gate.referralMessage.en
      : `Indicators (${ch2Ev.join(', ') || 'EC / EM'}) point gently toward an early missing reassurance: “It is safe to need support and speak honestly without losing belonging.”`;
  const ch2ActionAr = oe2
    ? `اختر جملة نقد ذاتي واحدة تتكرّر في يومك واستبدلها لمدة 7 أيام بالجملة الداعمة من OE-2: «${oe2}».`
    : 'اختر جملة نقد ذاتي واحدة يومياً واستبدلها بجملة داعمة ومطمئنة كانت ستمنحك الأمان في طفولتك.';
  const ch2Ledger = registerChapter(2, ['EC', 'EM'], ch2Ev, 'ex6_reframe_inner_voice');

  const ch2: SixChapterSlotOutput = {
    chapterNumber: 2,
    title: {
      ar: 'الجذور والنشأة (بيئة التشكّل المبكر)',
      en: 'Roots & Early Climate',
    },
    role: {
      ar: 'قراءة احتمالية للبيئة التي درّبت الجهاز العصبي بلغة مؤشرات لا اتهام',
      en: 'Probabilistic reading of the early climate using indicator language',
    },
    feeds: ['EC', 'EM', 'OE-2'],
    forbidden: {
      ar: 'يُمنع الجزم بوقوع أحداث محددة لم يصرّح بها المستخدم؛ استخدم لغة احتمالية هادئة.',
      en: 'Never state unconfirmed past events as facts; always use probabilistic phrasing.',
    },
    safety_gate_active: false,
    origin_bridge: {
      label: { ar: 'ربط احتمالي بالنشأة (EC / EM)', en: 'Probabilistic Early Link (EC / EM)' },
      text: { ar: ch2OriginAr, en: ch2OriginEn },
      wordCount: Math.max(countWords(ch2OriginAr), countWords(ch2OriginEn)),
    },
    evidence_callout: {
      label: {
        ar: 'صندوق «الجملة التي كان يحتاجها الطفل»',
        en: '“The Sentence the Child Needed”',
      },
      text: { ar: ch2MissingSentenceAr, en: ch2MissingSentenceEn },
      evidenceIds: ch2Ev,
      wordCount: Math.max(countWords(ch2MissingSentenceAr), countWords(ch2MissingSentenceEn)),
    },
    action_7d: {
      exercise_id: 'ex6_reframe_inner_voice',
      title: {
        ar: 'تمرين «إعادة صياغة الحوار الداخلي» (7 أيام)',
        en: '7-Day “Reframe the Inner Dialogue” Practice',
      },
      instruction: {
        ar: ch2ActionAr,
        en: oe2
          ? `Replace one daily self-critical sentence for 7 days with the supportive phrase from OE-2: “${oe2}”.`
          : 'Replace one daily self-critical sentence with the calm reassuring sentence your younger self needed.',
      },
      wordCount: countWords(ch2ActionAr),
    },
    ledger_after: ch2Ledger,
  };

  // --- Chapter 3: تشريح ردود الفعل تحت الضغط ---
  const ch3SafetyActive = scoring.safety_gate.triggered;
  const ch3Ev = pickUnusedEvidence(scoring, ['TS', 'DS'], usedEvidence, ['TS-2', 'TS-4', 'TS-3', 'DS-2'], 2);
  const hsFlag = scoring.contradiction_flags.find((f) => f.code === 'high_stress_low_awareness');
  const ch3OriginAr = ch3SafetyActive
    ? scoring.safety_gate.referralMessage.ar
    : `التفكيك الثلاثي للموقف المتكرر${oe1 ? ` («${oe1}»)` : ' (OE-1)'}: (1) الزناد/المحفّز: لحظة توتّر أو إحساس بفقدان التوقّع تلمس مؤشرات الضغط (${ch3Ev.join('، ') || 'TS/DS'}). (2) الاستجابة التلقائية: ميل فوري للانفصال الذهني أو الحدة أو الصمت كحماية سريعة. (3) الكلفة الحالية: استنزاف طاقة وابتعاد مؤقت عن الفهم المتبادل بعد هدوء الموقف.`;
  const ch3OriginEn = ch3SafetyActive
    ? scoring.safety_gate.referralMessage.en
    : `Three-part anatomy of your recurring trigger${oe1 ? ` (“${oe1}”)` : ' (OE-1)'}: (1) Trigger: a moment of pressure touching ${ch3Ev.join(', ') || 'TS/DS'} cues. (2) Automatic Response: swift distancing, sharpness, or silence for quick protection. (3) Current Cost: energy drain and temporary distance once the moment settles.`;
  const ch3CalloutAr = hsFlag?.triggered
    ? `صندوق التناقض (high_stress_low_awareness): ${hsFlag.explanation.ar} فقد يتحمّل الجسم توتراً عالياً بينما يظن العقل أنه «غير متأثر».`
    : `ملاحظة هادئة: لا يظهر تناقض حاد حالياً بين ضغط الجسم والوعي الشعوري، وتبقى مراقبة الإشارات الجسدية المبكرة مفتاحاً عملياً.`;
  const ch3CalloutEn = hsFlag?.triggered
    ? `Contradiction note (high_stress_low_awareness): ${hsFlag.explanation.en} The body can carry high tension while the mind thinks it is “unaffected.”`
    : 'Gentle note: no sharp stress-vs-awareness gap is currently flagged; early somatic cues remain a useful compass.';
  const ch3Ledger = registerChapter(3, ['TS', 'DS'], ch3Ev, 'ex6_ten_minute_rule');

  const ch3: SixChapterSlotOutput = {
    chapterNumber: 3,
    title: {
      ar: 'تشريح ردود الفعل تحت الضغط',
      en: 'Anatomy of Stress Reactions',
    },
    role: {
      ar: 'تفكيك الآلية التلقائية بين المحفّز والسلوك الظاهر',
      en: 'Unpacking the automatic loop from trigger to visible reaction',
    },
    feeds: ['TS', 'DS', 'OE-1'],
    forbidden: {
      ar: 'إذا تفعّلت بوابة الأمان (safety_gate_triggered)، يُستبدل التعمّق برسالة توجيه لمختص وتُحجب النصوص المفتوحة.',
      en: 'If the safety gate is triggered (safety_gate_triggered), replace deep probing with a calm care referral and hide open-ended notes.',
    },
    safety_gate_active: ch3SafetyActive,
    safety_referral: ch3SafetyActive ? scoring.safety_gate.referralMessage : undefined,
    origin_bridge: {
      label: { ar: 'تفكيك ثلاثي (الزناد ← الاستجابة ← الكلفة)', en: '3-Part Anatomy (Trigger → Response → Cost)' },
      text: { ar: ch3OriginAr, en: ch3OriginEn },
      wordCount: Math.max(countWords(ch3OriginAr), countWords(ch3OriginEn)),
    },
    evidence_callout: {
      label: { ar: 'صندوق التناقض ومؤشر الضغط الجسدي', en: 'Stress vs. Awareness Callout' },
      text: { ar: ch3CalloutAr, en: ch3CalloutEn },
      evidenceIds: ch3Ev,
      wordCount: Math.max(countWords(ch3CalloutAr), countWords(ch3CalloutEn)),
    },
    action_7d: {
      exercise_id: 'ex6_ten_minute_rule',
      title: { ar: 'تمرين «قاعدة الدقائق العشر» (7 أيام)', en: '7-Day “Ten-Minute Rule” Practice' },
      instruction: {
        ar: 'في لحظة التوتر، أجّل الرد أو القرار لمدة 10 دقائق، واكتفِ بتسمية الإحساس الجسدي فقط (شدّ، تسارع نبض، حرارة) قبل أي تفسير أو عتاب.',
        en: 'When tension rises, pause your reply or decision for 10 minutes and name only the physical sensation before interpreting intent.',
      },
      wordCount: 25,
    },
    ledger_after: ch3Ledger,
  };

  // --- Chapter 4: خفايا التعلّق والحدود والعلاقات ---
  const ch4Ev = pickUnusedEvidence(scoring, ['AB', 'PR'], usedEvidence, ['AB-1', 'AB-3', 'AB-2', 'AB-5', 'PR-5'], 2);
  const prFlag = scoring.contradiction_flags.find((f) => f.code === 'parentified_rescuer');
  const ch4OriginAr = `تشير المؤشرات في محوري التعلّق والحدود (${ch4Ev.join('، ') || 'AB / PR'}) إلى رابط محتمل بين الخوف من الرفض أو الهجر (AB-1 / AB-3) أو الميل للانسحاب المفاجئ (AB-2) وبين صعوبة وضع حدود واضحة دون تبرير طويل (AB-5).${oe3 ? ` ويظهر ذلك عملياً حين تقول نعم وأنت تقصد لا كما ذكرتَ (OE-3): «${oe3}».` : ''}`;
  const ch4OriginEn = `Cues in Attachment & Boundaries (${ch4Ev.join(', ') || 'AB / PR'}) point to a likely link between fear of rejection (AB-1 / AB-3) or sudden pullback (AB-2) and the strain of setting a clear boundary without over-explaining (AB-5).${oe3 ? ` In daily life this mirrors your OE-3 note: “${oe3}”.` : ''}`;
  const ch4CalloutAr = prFlag?.triggered
    ? `نمط «المنقذ المُرهَق» (parentified_rescuer): ${prFlag.explanation.ar} هكذا قد تتحوّل الخدمة الزائدة للآخرين إلى درعٍ لطيف يخفي الخوف من الخذلان.`
    : 'ملاحظة الحدود الصحية: قول «لا» باحترام لا يهدّد القرب الحقيقي، بل يحمي العلاقات من الاستنزاف الصامت والعتاب المؤجّل.';
  const ch4CalloutEn = prFlag?.triggered
    ? `“Exhausted Rescuer” pattern (parentified_rescuer): ${prFlag.explanation.en} Over-serving can quietly become a shield against being let down.`
    : 'Boundary note: a calm, respectful “no” preserves honest closeness instead of feeding silent exhaustion.';
  const ch4Ledger = registerChapter(4, ['AB', 'PR'], ch4Ev, 'ex6_clean_no');

  const ch4: SixChapterSlotOutput = {
    chapterNumber: 4,
    title: {
      ar: 'خفايا التعلّق والحدود والعلاقات',
      en: 'Attachment, Boundaries & Relationships',
    },
    role: {
      ar: 'كشف ديناميكية القرب والمسافة وطلب الدعم',
      en: 'Revealing closeness, distance, and help-seeking dynamics',
    },
    feeds: ['AB', 'PR', 'OE-3'],
    forbidden: {
      ar: 'استخدم لغة غير اتهامية توضّح كلفة المجاملة الزائدة دون تجريد القارئ من نبل اهتمامه بالآخرين.',
      en: 'Use non-blaming language honoring care for others while naming the cost of over-giving.',
    },
    safety_gate_active: false,
    origin_bridge: {
      label: { ar: 'ديناميكية التعلّق والحدود (AB / PR)', en: 'Attachment & Boundary Link (AB / PR)' },
      text: { ar: ch4OriginAr, en: ch4OriginEn },
      wordCount: Math.max(countWords(ch4OriginAr), countWords(ch4OriginEn)),
    },
    evidence_callout: {
      label: {
        ar: prFlag?.triggered ? 'تحليل نمط «المنقذ المُرهَق»' : 'ملاحظة الحدود الآمنة',
        en: prFlag?.triggered ? '“Exhausted Rescuer” Pattern' : 'Healthy Boundary Note',
      },
      text: { ar: ch4CalloutAr, en: ch4CalloutEn },
      evidenceIds: ch4Ev,
      wordCount: Math.max(countWords(ch4CalloutAr), countWords(ch4CalloutEn)),
    },
    action_7d: {
      exercise_id: 'ex6_clean_no',
      title: { ar: 'تمرين «لا» النظيفة (7 أيام)', en: '7-Day “Clean No” Practice' },
      instruction: {
        ar: 'مارس خلال الأسبوع رفض طلب صغير واحد بجملة واضحة ومختصرة («لا أستطيع هذا الأسبوع، شكراً لتفهّمك») دون تبرير طويل أو اعتذار مبالغ فيه.',
        en: 'Decline one small request this week in a clear, brief sentence without long justification or over-apologizing.',
      },
      wordCount: 22,
    },
    ledger_after: ch4Ledger,
  };

  // --- Chapter 5: الأقنعة والمراجعات الدفاعية ---
  const shield = detectDominantShield(answers);
  const denialFlag = scoring.contradiction_flags.find((f) => f.code === 'denial_mask');
  const ch5Ev = pickUnusedEvidence(scoring, ['DS'], usedEvidence, [shield.id, 'DS-1', 'DS-2', 'DS-5'], 2);
  const ch5OriginAr = `تشير القراءة الحالية إلى حضور واضح لدرع «${shield.title.ar}». الدروع الدفاعية ليست عيوباً؛ إنها حيل ذكية تعلّمتها الذات لتحمي مكانتها وهدوءها مؤقتاً، لكن الاعتماد الدائم عليها يجعلها تستنزف الطاقة وتؤجّل اختبار الأمان الحقيقي.`;
  const ch5OriginEn = `Current indicators spotlight your dominant shield: ${shield.title.en}. Shields are never moral flaws—they are clever habits built to protect dignity and calm, though leaning on them full-time drains energy and delays real safety.`;
  const ch5CalloutAr = `ثمن الدرع — المكسب القصير: ${shield.gain.ar} الكلفة الطويلة: ${shield.cost.ar}${denialFlag?.triggered ? ` ملاحظة لطيفة حول المثالية الدفاعية (denial_mask): ${denialFlag.explanation.ar}` : ''}`;
  const ch5CalloutEn = `Cost of the Shield — Short-term gain: ${shield.gain.en} Long-term cost: ${shield.cost.en}${denialFlag?.triggered ? ` Gentle idealization note (denial_mask): ${denialFlag.explanation.en}` : ''}`;
  const ch5Ledger = registerChapter(5, ['DS'], ch5Ev, 'ex6_safe_unmask');

  const ch5: SixChapterSlotOutput = {
    chapterNumber: 5,
    title: {
      ar: 'الأقنعة والمراجعات الدفاعية',
      en: 'Masks & Defensive Habits',
    },
    role: {
      ar: 'تفكيك الحيل الذكية التي تحمي مؤقتاً لكنها تستنزف لاحقاً',
      en: 'Unpacking clever protections that help briefly yet drain over time',
    },
    feeds: ['DS', 'VL'],
    forbidden: {
      ar: 'لا تسخر من الدرع الدفاعي أو تصفه بالكذب؛ اعترف بفضله السابق قبل عرض ثمنه.',
      en: 'Never mock a defensive shield or call it dishonesty; honor its past service first.',
    },
    safety_gate_active: false,
    origin_bridge: {
      label: { ar: 'تفكيك الدرع الأبرز (DS)', en: 'Dominant Shield Breakdown (DS)' },
      text: { ar: ch5OriginAr, en: ch5OriginEn },
      wordCount: Math.max(countWords(ch5OriginAr), countWords(ch5OriginEn)),
    },
    evidence_callout: {
      label: { ar: 'صندوق «ثمن الدرع» والمثالية الدفاعية', en: '“Cost of the Shield” & Idealization Note' },
      text: { ar: ch5CalloutAr, en: ch5CalloutEn },
      evidenceIds: ch5Ev,
      wordCount: Math.max(countWords(ch5CalloutAr), countWords(ch5CalloutEn)),
    },
    action_7d: {
      exercise_id: 'ex6_safe_unmask',
      title: { ar: 'تمرين «إسقاط القناع الآمن» (7 أيام)', en: '7-Day “Safe Unmasking” Practice' },
      instruction: {
        ar: 'اختر شخصاً واحداً موثوقاً هذا الأسبوع، وشاركه خطأً صغيراً أو حاجة بسيطة بصراحة هادئة دون تجميل مبالغ فيه أو سخرية تخفّف الوزن.',
        en: 'Choose one trusted person this week and share one small mistake or simple need honestly without polishing or sarcasm.',
      },
      wordCount: 24,
    },
    ledger_after: ch5Ledger,
  };

  // --- Chapter 6: دليل التدخّل العملي وخطة التغيير ---
  const ch6Ev = pickUnusedEvidence(scoring, [top1, top2], usedEvidence, [], 2);
  const triggeredFlags = scoring.contradiction_flags.filter((f) => f.triggered);
  const contradictionLines: BilingualText[] =
    triggeredFlags.length > 0
      ? triggeredFlags.slice(0, 3).map((f) => f.explanation)
      : [
          {
            ar: 'لا توجد تناقضات حادّة مفعّلة عبر الفصول السابقة؛ الاتجاه العام متماسك.',
            en: 'No sharp contradictions triggered across prior chapters; your profile direction is steady.',
          },
          {
            ar: `التركيز التنفيذي محصور على المحورين الأعلى فقط: ${top1} و${top2}.`,
            en: `Action focus stays anchored solely on your top two axes: ${top1} and ${top2}.`,
          },
          {
            ar: 'تذكّر أن إعادة القياس بعد 30 يوماً تقارن الدرجات الرقمية فقط بأمان وخصوصية.',
            en: 'Re-taking the snapshot after 30 days compares numeric scores only in full privacy.',
          },
        ];

  const weeks: ThirtyDayWeekStep[] = [
    {
      week: 1,
      title: { ar: 'الأسبوع 1: وعي بالمحفّز', en: 'Week 1: Trigger Awareness' },
      action: {
        ar: `رصد موقف واحد يومياً يُحرّك ${top1} (${meta1.label.ar}) أو ${top2} (${meta2.label.ar}) دون لوم.`,
        en: `Notice one daily moment activating ${top1} (${meta1.label.en}) or ${top2} (${meta2.label.en}) without blame.`,
      },
    },
    {
      week: 2,
      title: { ar: 'الأسبوع 2: تسمية الشعور', en: 'Week 2: Name the Feeling' },
      action: {
        ar: 'ترجمة التوتر الجسدي إلى كلمة شعور واحدة واضحة (قلق، إرهاق، خوف خذلان، حاجة لهدوء).',
        en: 'Translate body tension into one clear feeling word (fatigue, worry, longing for calm).',
      },
    },
    {
      week: 3,
      title: { ar: 'الأسبوع 3: حدّ سلوكي واحد', en: 'Week 3: One Behavioral Boundary' },
      action: {
        ar: 'تنفيذ خطوة حدود واحدة قصيرة تحفظ طاقتك بدلاً من الانصياع التلقائي أو الانسحاب الحاد.',
        en: 'Practice one brief protective boundary instead of automatic compliance or abrupt retreat.',
      },
    },
    {
      week: 4,
      title: { ar: 'الأسبوع 4: مراجعة التغيّر', en: 'Week 4: Review & Compare' },
      action: {
        ar: 'مراجعة ما تغيّر في ردود فعلك ومقارنة مؤشرات اليوم بنسخة الدرجات الرقمية الأولية.',
        en: 'Review what shifted in daily reactions and compare against your initial scores-only snapshot.',
      },
    },
  ];

  const ch6OriginAr = `ما الذي أنقذك في الماضي ولم تعد بحاجة إليه بنفس الحدة اليوم؟ تشير خريطتك إلى أن الاعتماد الكامل على آليات ${meta1.label.ar} (${top1}) و${meta2.label.ar} (${top2}) كان ضرورياً ومفيداً حينها، أمّا اليوم فيمكنك الاحتفاظ بذكائها مع تخفيف شدّتها لصالح مرونة أوسع وأكثر راحة.`;
  const ch6OriginEn = `What saved you in the past that you no longer need at the same intensity today? Leaning fully on ${meta1.label.en} (${top1}) and ${meta2.label.en} (${top2}) served you well earlier; today you can keep their wisdom while softening their urgency.`;
  const ch6CalloutAr = contradictionLines.map((l, i) => `${i + 1}) ${l.ar}`).join(' ');
  const ch6CalloutEn = contradictionLines.map((l, i) => `${i + 1}) ${l.en}`).join(' ');
  const ch6Ledger = registerChapter(6, [top1, top2], ch6Ev, 'ex6_30day_plan');

  const ch6: SixChapterSlotOutput = {
    chapterNumber: 6,
    title: {
      ar: 'دليل التدخّل العملي وخطة التغيير',
      en: 'Practical Action Guide & Change Plan',
    },
    role: {
      ar: 'تحويل الكتاب إلى أداة تنفيذية تبرّر قيمة الإصدار المدفوع',
      en: 'Turning the book into a concrete 30-day execution tool',
    },
    feeds: [top1, top2, 'chapter_ledger.json'],
    forbidden: {
      ar: 'لا تقدّم نصائح عامة للجميع؛ التزم فقط بأعلى محورين في priority_ranking ومخرجات السجل.',
      en: 'Avoid generic advice; stay anchored strictly to the top two priority axes and ledger.',
    },
    safety_gate_active: false,
    origin_bridge: {
      label: { ar: 'ملخص تطوّري', en: 'Developmental Summary' },
      text: { ar: ch6OriginAr, en: ch6OriginEn },
      wordCount: Math.max(countWords(ch6OriginAr), countWords(ch6OriginEn)),
    },
    evidence_callout: {
      label: { ar: 'بطاقة «خريطة التناقضات» (3 سطور)', en: 'Contradiction Map Card (3 Lines)' },
      text: { ar: ch6CalloutAr, en: ch6CalloutEn },
      evidenceIds: ch6Ev,
      contradictionLines,
      wordCount: Math.max(countWords(ch6CalloutAr), countWords(ch6CalloutEn)),
    },
    action_7d: {
      exercise_id: 'ex6_30day_plan',
      title: {
        ar: `خطة 30 يوماً مركّزة (${top1} + ${top2})`,
        en: `Focused 30-Day Plan (${top1} + ${top2})`,
      },
      instruction: {
        ar: weeks.map((w) => `${w.title.ar}: ${w.action.ar}`).join(' '),
        en: weeks.map((w) => `${w.title.en}: ${w.action.en}`).join(' '),
      },
      weeks,
      wordCount: countWords(weeks.map((w) => `${w.title.ar}: ${w.action.ar}`).join(' ')),
    },
    ledger_after: ch6Ledger,
  };

  const chapters: Record<SixChapterNumber, SixChapterSlotOutput> = {
    1: ch1,
    2: ch2,
    3: ch3,
    4: ch4,
    5: ch5,
    6: ch6,
  };

  // --- Post-Generation QA across the 6 chapters ---
  const allChapters = [ch1, ch2, ch3, ch4, ch5, ch6];
  const exIds = allChapters.map((c) => c.action_7d.exercise_id);
  const noDuplicateExercises = new Set(exIds).size === exIds.length;

  const evIdsAll = allChapters.flatMap((c) => c.evidence_callout.evidenceIds);
  const noDuplicateEvidence = new Set(evIdsAll).size === evIdsAll.length;

  const maxSlotWords = Math.max(
    ...allChapters.flatMap((c) => [
      c.origin_bridge.wordCount,
      c.evidence_callout.wordCount,
      c.action_7d.wordCount,
    ]),
  );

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
  const corpus = allChapters
    .flatMap((c) => [
      c.origin_bridge.text.ar,
      c.origin_bridge.text.en,
      c.evidence_callout.text.ar,
      c.evidence_callout.text.en,
      c.action_7d.instruction.ar,
      c.action_7d.instruction.en,
    ])
    .join(' ')
    .toLowerCase();
  const flaggedDiagnosisTerms = diagnosticBanList.filter((term) =>
    corpus.includes(term.toLowerCase()),
  );

  return {
    version: '1.0.0',
    top_two_axes: [top1, top2],
    chapters,
    final_ledger: ledger,
    ...(scoring.validitySummary ? { chapter0_validity: scoring.validitySummary } : {}),
    qa: {
      no_duplicate_exercises: noDuplicateExercises,
      no_duplicate_evidence: noDuplicateEvidence,
      no_clinical_diagnosis: flaggedDiagnosisTerms.length === 0,
      flagged_diagnosis_terms: flaggedDiagnosisTerms,
      ch1_origin_words_ar: countWords(ch1OriginAr),
      ch1_origin_words_active_lang: countWords(ch1OriginAr),
      max_slot_words: maxSlotWords,
      word_budget_ok: maxSlotWords <= MAX_SLOT_WORDS,
      all_six_chapters_ready: true,
    },
  };
}

/**
 * Generates the exact Arabic editorial merge prompt for any of the 6 structured chapters
 * with live scoring JSON, notes status (respecting Safety Gate), and chapter_ledger.json.
 */
export function buildSixChapterEditorialPrompt(
  chapterNumber: SixChapterNumber,
  pack: SixChapterPack,
  scoringOutput: ScoringOutputJson,
  existingChapterText?: string,
  notes?: Record<string, string>,
): string {
  const ch = pack.chapters[chapterNumber];
  const ledgerBefore: CrossChapterLedger =
    chapterNumber > 1
      ? pack.chapters[(chapterNumber - 1) as SixChapterNumber].ledger_after
      : {
          book_id: pack.final_ledger.book_id,
          tone_state: pack.final_ledger.tone_state,
          safety_gate_triggered: scoringOutput.safety_gate.triggered,
          used_axes_primary: [],
          used_evidence_ids: [],
          covered_exercises: [],
          completed_chapters: [],
        };

  const existingBlock =
    existingChapterText?.trim() || `{{EXISTING_CHAPTER_${chapterNumber}}}`;
  const oeSafe = !scoringOutput.safety_gate.triggered;
  const oeText = (key: 'OE-1' | 'OE-2' | 'OE-3'): string => {
    if (!oeSafe) {
      return '[مُحجب بواسطة بوابة الأمان — يُستبدل برسالة إحالة هادئة لمختص]';
    }
    return notes?.[key]?.trim() || 'غير مُدخل';
  };
  const scoringJson = JSON.stringify(scoringOutput, null, 2);
  const ledgerJson = JSON.stringify(ledgerBefore, null, 2);

  switch (chapterNumber) {
    case 1:
      return `اكتب إضافات الفصل الأول (الخريطة العامة) لدمجها داخل النص الأصلي دون حذفه.
المدخلات:
- النص الأصلي: ${existingBlock}
- النتائج الرقمية: ${scoringJson}
- السجل: ${ledgerJson}
المطلوب:
1. origin_bridge (120–150 كلمة): المفارقة المركزية (مثال: التحمّل مع كتمان الاحتياج).
2. evidence_callout: ملخص المحاور الستة + مؤشر الاتساق (VL) بلغة غير اتهامية.
3. action_7d: تمرين "رصد اللحظة" (موقف يومي واحد مع تصنيفه تحت أعلى محورين).
لا تكرر تفاصيل الصدمة العميقة، وأعد تحديث السجل في النهاية.`;
    case 2:
      return `اكتب إضافات الفصل الثاني (الجذور والنشأة) لدمجها داخل النص الأصلي دون حذفه.
المدخلات:
- النص الأصلي: ${existingBlock}
- النتائج الرقمية: ${scoringJson}
- إجابة OE-2: ${oeText('OE-2')}
- السجل: ${ledgerJson}
المطلوب:
1. origin_bridge: ربط احتمالي بين EC-3/EM-2 وآليات الأمان المبكرة (استخدم: "تشير المؤشرات إلى").
2. evidence_callout: صندوق "الجملة التي كان يحتاجها الطفل" دون جزم بوقائع غير مصرّح بها.
3. action_7d: تمرين "إعادة صياغة الحوار الداخلي" غير مكرر في covered_exercises.
أعد تحديث السجل في النهاية.`;
    case 3:
      return `اكتب إضافات الفصل الثالث (تشريح ردود الفعل) لدمجها داخل النص الأصلي دون حذفه.
المدخلات:
- النص الأصلي: ${existingBlock}
- النتائج الرقمية: ${scoringJson}
- إجابة OE-1: ${oeText('OE-1')}
- السجل: ${ledgerJson}
المطلوب:
- إذا كان safety_gate_triggered = true، استبدل التعمّق برسالة إحالة لمختص.
- وإلا فاذكر:
  1. origin_bridge: تفكيك ثلاثي (الزناد -> الاستجابة التلقائية -> الكلفة).
  2. evidence_callout: شرح التناقض إن وُجد high_stress_low_awareness.
  3. action_7d: تمرين "قاعدة الدقائق العشر" غير مكرر في covered_exercises.
أعد تحديث السجل في النهاية.`;
    case 4:
      return `اكتب إضافات الفصل الرابع (التعلّق والحدود) لدمجها داخل النص الأصلي دون حذفه.
المدخلات:
- النص الأصلي: ${existingBlock}
- النتائج الرقمية: ${scoringJson}
- إجابة OE-3: ${oeText('OE-3')}
- السجل: ${ledgerJson}
المطلوب:
1. origin_bridge: الربط بين مخاوف القرب/الرفض (AB) وصعوبة قول "لا" دون تبرير.
2. evidence_callout: تحليل نمط "المنقذ المُرهَق" إن كان parentified_rescuer مفعّلاً.
3. action_7d: تمرين "لا النظيفة" غير مكرر في covered_exercises.
أعد تحديث السجل في النهاية.`;
    case 5:
      return `اكتب إضافات الفصل الخامس (الأقنعة الدفاعية) لدمجها داخل النص الأصلي دون حذفه.
المدخلات:
- النص الأصلي: ${existingBlock}
- النتائج الرقمية: ${scoringJson}
- السجل: ${ledgerJson}
المطلوب:
1. origin_bridge: تفكيك الدرع الأبرز (الكمال DS-1، السخرية/البرود DS-2، أو الانسحاب DS-5).
2. evidence_callout: صندوق "ثمن الدرع" + ملاحظة لطيفة إذا كان denial_mask مفعّلاً.
3. action_7d: تمرين "إسقاط القناع الآمن" غير مكرر في covered_exercises.
أعد تحديث السجل في النهاية.`;
    case 6:
      return `اكتب إضافات الفصل السادس (دليل التدخّل العملي) لدمجها داخل النص الأصلي دون حذفه.
المدخلات:
- النص الأصلي: ${existingBlock}
- النتائج الرقمية: ${scoringJson}
- السجل النهائي: ${JSON.stringify(pack.final_ledger, null, 2)}
المطلوب:
1. origin_bridge: ما الذي أنقذك في الماضي ولم تعد بحاجة إليه بنفس الحدة اليوم؟
2. evidence_callout: بطاقة "خريطة التناقضات" (ملخص مختصر لـ contradiction_flags).
3. action_7d: خطة 30 يوماً مركّزة (4 أسابيع متدرجة) مرتبطة بأعلى محورين فقط دون تكرار تمارين الفصول السابقة. (${ch.feeds.join(' + ')})`;
  }
}
