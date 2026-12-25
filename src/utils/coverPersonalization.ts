import type {
  BilingualText,
  ChapterScore,
  Language,
} from '../types/platform.ts';
import type { ScoringOutputJson } from './extendedScoring.ts';

export type PhraseTone = 'calm' | 'practical' | 'high_stress';

export interface PhraseEntry {
  id: string;
  tone: PhraseTone;
  text: BilingualText;
}

export const PHRASE_TONE_LABELS: Record<PhraseTone, BilingualText> = {
  calm: {
    ar: 'هادئة / تأملية',
    en: 'Calm / Reflective',
  },
  practical: {
    ar: 'عملية / تربوية',
    en: 'Practical / Growth',
  },
  high_stress: {
    ar: 'داعمة للضغط العالي',
    en: 'Gentle High-Stress Support',
  },
};

/**
 * 12 original bilingual epigraphs grouped evenly across three tones.
 * Filtered dynamically by the reader's computed profile tone or manual selection.
 */
export const BOOK_PHRASE_BANK: PhraseEntry[] = [
  // Calm / Reflective (هادئة / تأملية) — 4 phrases
  {
    id: 'calm_1',
    tone: 'calm',
    text: {
      ar: 'صفحاتٌ لا تستعجل إجابتك، بل تفتح لك نافذة هادئة لترى نفسك بصدق.',
      en: 'Pages that never rush your answers, opening a quiet window to see yourself honestly.',
    },
  },
  {
    id: 'calm_2',
    tone: 'calm',
    text: {
      ar: 'حين تخفّتُ الضوضاء من حولك، يصبح لصوتك الداخلي لغةٌ أوضح وأرحم.',
      en: 'When outside noise softens, your inner voice finds a clearer and kinder language.',
    },
  },
  {
    id: 'calm_3',
    tone: 'calm',
    text: {
      ar: 'ليس الغرض من المعرفة أن تغيّر من أنت، بل أن تصادق حقيقتك بسلام.',
      en: 'Self-knowledge is not about becoming someone else, but befriending who you already are.',
    },
  },
  {
    id: 'calm_4',
    tone: 'calm',
    text: {
      ar: 'كلّ سؤالٍ صادق يفتح مساحةً جديدة بين ما مررتَ به وما تختاره اليوم.',
      en: 'Every honest question opens breathing room between what happened and what you choose today.',
    },
  },

  // Practical / Educational (عملية / تربوية) — 4 phrases
  {
    id: 'prac_1',
    tone: 'practical',
    text: {
      ar: 'الوعي يصنع فرقاً حين يتحوّل إلى عادةٍ يومية صغيرة يمكن تكرارها بلطف.',
      en: 'Awareness turns meaningful the moment it becomes one small, repeatable daily habit.',
    },
  },
  {
    id: 'prac_2',
    tone: 'practical',
    text: {
      ar: 'افهم نمطك، وسمِّ حاجتك، ثم اختر خطوةً واحدة واضحة تصنع اتزان يومك.',
      en: 'Notice the pattern, name the need, and choose one clear step that steadies your day.',
    },
  },
  {
    id: 'prac_3',
    tone: 'practical',
    text: {
      ar: 'التعلّم عن الذات رحلةٌ متدرّجة؛ كل ملاحظةٍ بسيطة تقرّبك من قراراتٍ أنضج.',
      en: 'Learning yourself is gradual work; each clear observation guides steadier decisions.',
    },
  },
  {
    id: 'prac_4',
    tone: 'practical',
    text: {
      ar: 'لا تحتاج إلى خطة مثالية اليوم، بل إلى أداةٍ سهلة تعود إليها كلما احتجت وضوحاً.',
      en: 'You do not need a perfect plan today—only a simple tool you can return to whenever clarity slips.',
    },
  },

  // High-Stress Support (داعمة للضغط العالي) — 4 phrases
  {
    id: 'stress_1',
    tone: 'high_stress',
    text: {
      ar: 'لا يُطلب منك أن تحلّ كل شيء دفعةً واحدة؛ يكفي الآن أن تتنفّس وتمنح قلبك هدنةً آمنة.',
      en: 'Nothing asks you to solve everything at once; pausing for one safe breath is enough right now.',
    },
  },
  {
    id: 'stress_2',
    tone: 'high_stress',
    text: {
      ar: 'إن كنتَ منهكاً اليوم، فهذه الصفحات هنا لتسندك لا لتضيف إليك عبئاً جديداً.',
      en: 'If today feels heavy, these pages are here to steady you—never to add another demand.',
    },
  },
  {
    id: 'stress_3',
    tone: 'high_stress',
    text: {
      ar: 'يبدأ التعافي لحظة تشعر بأن الأمان حقّك الآن، قبل أي تحليلٍ أو مقارنة.',
      en: 'Recovery begins the moment safety comes first—before any analysis, fix, or comparison.',
    },
  },
  {
    id: 'stress_4',
    tone: 'high_stress',
    text: {
      ar: 'امضِ بإيقاعك الأبطأ؛ فالخطوة الهادئة في أوقات الضغط هي أشجع أنواع الثبات.',
      en: 'Move at your gentlest pace; one calm step amid pressure is the bravest kind of steadiness.',
    },
  },
];

export function detectBookTone(
  scores: Record<string, ChapterScore>,
  extended?: ScoringOutputJson,
): PhraseTone {
  // Prioritize gentle high-stress tone when safety gate or pressure indicators are elevated
  if (extended?.safety_gate?.triggered) return 'high_stress';
  const tsMean = extended?.axes?.TS?.mean ?? null;
  const ecMean = extended?.axes?.EC?.mean ?? null;
  const abMean = extended?.axes?.AB?.mean ?? null;
  if (
    (tsMean !== null && tsMean >= 3.3) ||
    (ecMean !== null && ecMean >= 3.6) ||
    (abMean !== null && abMean >= 3.8)
  ) {
    return 'high_stress';
  }

  const traumaScore = scores['trauma-reflection']?.overallScore;
  const copingScore = scores['coping']?.overallScore;
  const stabilityScore = scores['personality']?.subscaleScores.find(
    (s) => s.subscale.id === 'stability',
  )?.score;
  if (
    (traumaScore !== null && traumaScore !== undefined && traumaScore < 45) ||
    (copingScore !== null && copingScore !== undefined && copingScore < 45) ||
    (stabilityScore !== null && stabilityScore !== undefined && stabilityScore < 40)
  ) {
    return 'high_stress';
  }

  // Practical tone when structured/goal-oriented dimensions lead
  const pDom = scores['personality']?.dominantSubscale?.subscale.id;
  const vDom = scores['values']?.dominantSubscale?.subscale.id;
  const cDom = scores['coping']?.dominantSubscale?.subscale.id;
  if (
    pDom === 'conscientiousness' ||
    vDom === 'competence' ||
    cDom === 'problem-focused'
  ) {
    return 'practical';
  }

  return 'calm';
}

/**
 * Returns a tailored list of 3–4 suggestions prioritized by the reader's book tone,
 * cycling through the bank so clicking «اقترح لي عبارة» always yields fresh options.
 */
export function getSuggestedPhraseBatch(
  primaryTone: PhraseTone,
  count = 4,
  batchIndex = 0,
): PhraseEntry[] {
  const safeCount = Math.min(4, Math.max(3, count));
  const primary = BOOK_PHRASE_BANK.filter((p) => p.tone === primaryTone);
  const secondary = BOOK_PHRASE_BANK.filter((p) => p.tone !== primaryTone);

  if (batchIndex % 3 === 0) {
    // Pure tone-matched set (up to 4)
    return primary.slice(0, safeCount);
  }
  if (batchIndex % 3 === 1) {
    // Blend 2 primary + 2 complementary so reader discovers related nuances
    return [
      primary[0],
      primary[1],
      secondary[0],
      secondary[Math.min(4, secondary.length - 1)],
    ]
      .filter(Boolean)
      .slice(0, safeCount);
  }
  // Rotated complementary blend
  return [
    primary[2] ?? primary[0],
    secondary[1] ?? secondary[0],
    secondary[2] ?? secondary[0],
    primary[3] ?? primary[1] ?? primary[0],
  ]
    .filter(Boolean)
    .slice(0, safeCount);
}

export function getPhrasesByTone(tone: PhraseTone | 'all'): PhraseEntry[] {
  if (tone === 'all') return BOOK_PHRASE_BANK;
  return BOOK_PHRASE_BANK.filter((p) => p.tone === tone);
}

export interface CoverNameValidationResult {
  ok: boolean;
  code?: 'email' | 'phone_or_id' | 'url';
  message?: BilingualText;
}

const SENSITIVE_EMAIL_REGEX = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const SENSITIVE_URL_REGEX =
  /(https?:\/\/|www\.|[a-z0-9-]+\.(com|net|org|io|me|info|co|app|dev|ai|ly|gg|sa|jo|ae)\b)/i;
const ARABIC_DIGITS_MAP: Record<string, string> = {
  '٠': '0',
  '١': '1',
  '٢': '2',
  '٣': '3',
  '٤': '4',
  '٥': '5',
  '٦': '6',
  '٧': '7',
  '٨': '8',
  '٩': '9',
  '۰': '0',
  '۱': '1',
  '۲': '2',
  '۳': '3',
  '۴': '4',
  '۵': '5',
  '۶': '6',
  '۷': '7',
  '۸': '8',
  '۹': '9',
};

function normalizeDigits(input: string): string {
  return input.replace(/[٠-٩۰-۹]/g, (d) => ARABIC_DIGITS_MAP[d] ?? d);
}

/**
 * Validates optional cover name/nickname/reader code.
 * Empty string is allowed! Short reader codes like "R-104" or "قارئ-12" are allowed.
 * Blocks unnecessary sensitive identifiers (email, phone/national ID with 7+ digits, URLs).
 */
export function validateCoverName(rawName: string): CoverNameValidationResult {
  const trimmed = rawName.trim();
  if (!trimmed) return { ok: true };

  if (SENSITIVE_EMAIL_REGEX.test(trimmed)) {
    return {
      ok: false,
      code: 'email',
      message: {
        ar: 'حمايةً لخصوصيتك، لا تضع بريداً إلكترونياً على غلاف الكتاب. اترك الحقل فارغاً أو استخدم اسماً مستعاراً أو رمز قارئ.',
        en: 'For privacy, avoid placing an email address on the cover. Leave it blank or use a nickname or reader code.',
      },
    };
  }

  if (SENSITIVE_URL_REGEX.test(trimmed)) {
    return {
      ok: false,
      code: 'url',
      message: {
        ar: 'حمايةً لخصوصيتك، لا تضع روابط أو حسابات شخصية على الغلاف. استخدم اسماً مستعاراً أو رمزاً بسيطاً.',
        en: 'For privacy, avoid links on the book cover. Leave it blank or use a simple nickname or reader code.',
      },
    };
  }

  const normalized = normalizeDigits(trimmed);
  const digitCount = (normalized.match(/\d/g) ?? []).length;
  if (digitCount >= 7) {
    return {
      ok: false,
      code: 'phone_or_id',
      message: {
        ar: 'حمايةً لخصوصيتك، لا تُدخل رقم هاتف أو رقم هوية على الغلاف (يُسمح برمز قارئ قصير مثل قارئ-12 أو R-204).',
        en: 'For privacy, do not enter a phone or ID number on the cover (short reader codes like R-204 are welcome).',
      },
    };
  }

  return { ok: true };
}

export function getCoverDisplayName(rawName: string, lang: Language): string {
  const trimmed = rawName.trim();
  if (trimmed && validateCoverName(trimmed).ok) return trimmed;
  return lang === 'ar' ? 'القارئ الكريم' : 'Honored Reader';
}
