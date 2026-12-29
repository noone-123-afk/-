import type {
  BilingualText,
  Language,
  LikertValue,
  SexOption,
} from '../types/platform.ts';
import {
  applyGenderTokens,
  formatGenderText,
  pickByGender,
} from '../utils/genderPhrasing.ts';
import type { TeenIllustrationKey } from '../utils/teenIllustrations.ts';

export interface TeenSubscaleDef<TId extends string = string> {
  id: TId;
  label: BilingualText;
  description: BilingualText;
  highNote: BilingualText;
  moderateNote: BilingualText;
  lowNote: BilingualText;
}

export interface TeenQuestionDef<TId extends string = string> {
  id: string;
  subscaleId: TId;
  /** When true, normalized 0–4 score uses `reversed = 4 - raw`. */
  reverse: boolean;
  text: BilingualText;
  situationTag: BilingualText;
  eduComment: {
    high: BilingualText;
    moderate: BilingualText;
    low: BilingualText;
    skipped: BilingualText;
  };
}

export interface TeenSubscaleScore<TId extends string = string> {
  id: TId;
  label: BilingualText;
  description: BilingualText;
  score100: number | null;
  level: 'low' | 'moderate' | 'high' | 'unanswered';
  answeredCount: number;
  totalCount: number;
  summary: BilingualText;
}

export interface TeenItemReview<TId extends string = string> {
  id: string;
  subscaleId: TId;
  subscaleLabel: BilingualText;
  reverse: boolean;
  text: BilingualText;
  situationTag: BilingualText;
  selectedValue: LikertValue | undefined;
  raw0to4: number | null;
  adjusted0to4: number | null;
  band: 'low' | 'moderate' | 'high' | 'skipped' | 'unanswered';
  comment: BilingualText;
}

export interface TeenChapterScoreResult<TId extends string = string> {
  chapterId: string;
  schemaKey: string;
  chapterNumber: number;
  scale: [0, 4];
  overallScore100: number | null;
  overallLevel: 'low' | 'moderate' | 'high' | 'unanswered';
  answeredCount: number;
  skippedCount: number;
  totalItems: number;
  subscales: Record<TId, TeenSubscaleScore<TId>>;
  subscaleOrder: TId[];
  itemReviews: TeenItemReview<TId>[];
  evaluationHeadline: BilingualText;
  evaluationBody: BilingualText;
  consistencyScore100: number | null;
  consistencyNote: BilingualText;
}

export interface TeenDialogueTurn {
  speaker: BilingualText;
  line: BilingualText;
}

export interface TeenExerciseDef {
  id: string;
  illustrationKey: TeenIllustrationKey;
  title: BilingualText;
  duration: BilingualText;
  goal: BilingualText;
  steps: BilingualText[];
  writePrompt: BilingualText;
}

export interface TeenMiniDialogue {
  situation: BilingualText;
  insteadOf: BilingualText;
  trySaying: BilingualText;
}

export interface TeenChapterEvaluationCopy {
  high: { headline: BilingualText; body: BilingualText };
  moderate: { headline: BilingualText; body: BilingualText };
  low: { headline: BilingualText; body: BilingualText };
  unanswered: { headline: BilingualText; body: BilingualText };
}

export interface TeenFullChapterModule {
  chapterNumber: number;
  chapterId: string;
  schemaKey: string;
  badge: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  heroIllustration: TeenIllustrationKey;
  exerciseIllustration: TeenIllustrationKey;
  linkBodyExercise?: boolean;
  linkBullying?: boolean;
  subscaleOrder: string[];
  subscales: Record<string, TeenSubscaleDef<string>>;
  questions: TeenQuestionDef<string>[];
  evaluation: TeenChapterEvaluationCopy;
  openingThought: BilingualText;
  openingLetter: (displayName: string, sex?: SexOption) => BilingualText;
  bodyAxisBridge?: BilingualText;
  dialogueTitle: BilingualText;
  guidanceTalk: BilingualText;
  companionLetter: (displayName: string, sex?: SexOption) => BilingualText;
  gentleDialogue: TeenDialogueTurn[];
  exercises: [TeenExerciseDef, TeenExerciseDef];
  tipsTitle: BilingualText;
  tips: BilingualText[];
  miniDialogues: TeenMiniDialogue[];
  story: {
    title: BilingualText;
    body: BilingualText;
    moral: BilingualText;
  };
  motivationalThoughts: BilingualText[];
}

function clamp100(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function getTeenLevelBand(
  score100: number | null,
): 'low' | 'moderate' | 'high' | 'unanswered' {
  if (score100 === null || !Number.isFinite(score100)) return 'unanswered';
  if (score100 >= 67) return 'high';
  if (score100 >= 34) return 'moderate';
  return 'low';
}

export function getTeenBandLabel(
  level: 'low' | 'moderate' | 'high' | 'unanswered',
  lang: Language,
): string {
  const map: Record<'low' | 'moderate' | 'high' | 'unanswered', BilingualText> = {
    high: { ar: 'قوّة واضحة', en: 'Clear Strength' },
    moderate: { ar: 'يتطوّر بتوازن', en: 'Growing Steadily' },
    low: { ar: 'يستحق رعاية وتركيزاً', en: 'Worth Gentle Focus' },
    unanswered: { ar: 'لم يُجب بعد', en: 'Not Answered Yet' },
  };
  return map[level][lang];
}

/**
 * Pure gender-aware 0–4 Likert scoring engine for adolescent Chapters 0–14.
 * - Converts stored 1–5 Likert responses to raw 0–4 (`raw = value - 1`).
 * - Applies `reversed = 4 - raw` for reverse-phrased items.
 * - Normalizes via `score_100 = (sum / (itemsCount * 4)) * 100`.
 * - Resolves gender tokens cleanly for `female`, `male`, and neutral fallback.
 */
export function computeTeenChapterScore(
  mod: TeenFullChapterModule,
  answers: Record<string, LikertValue>,
  sex?: SexOption,
): TeenChapterScoreResult<string> {
  let totalAnswered = 0;
  let totalSkipped = 0;
  let totalAdjustedSum = 0;

  const subscales = {} as Record<string, TeenSubscaleScore<string>>;
  const itemReviews: TeenItemReview<string>[] = [];

  for (const sid of mod.subscaleOrder) {
    const meta = mod.subscales[sid];
    const qs = mod.questions.filter((q) => q.subscaleId === sid);
    let sum = 0;
    let count = 0;
    for (const q of qs) {
      const val = answers[q.id];
      if (val === 'skip') {
        totalSkipped += 1;
        continue;
      }
      if (typeof val === 'number' && Number.isFinite(val) && val >= 1 && val <= 5) {
        const raw = Math.max(0, Math.min(4, Math.round(val) - 1));
        const adj = q.reverse ? 4 - raw : raw;
        sum += adj;
        count += 1;
        totalAdjustedSum += adj;
        totalAnswered += 1;
      }
    }
    const score100 = count > 0 ? clamp100((sum / (count * 4)) * 100) : null;
    const level = getTeenLevelBand(score100);
    const rawSummary =
      level === 'high'
        ? meta.highNote
        : level === 'moderate'
          ? meta.moderateNote
          : level === 'low'
            ? meta.lowNote
            : {
                ar: 'أجب عن هذه الأسئلة عندما تشعر بالراحة لنرسم نتيجتك بدقّة.',
                en: 'Answer these items whenever ready to see your personalized result.',
              };

    subscales[sid] = {
      id: sid,
      label: formatGenderText(meta.label, sex),
      description: formatGenderText(meta.description, sex),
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
        text: formatGenderText(q.text, sex),
        situationTag: formatGenderText(q.situationTag, sex),
        selectedValue: 'skip',
        raw0to4: null,
        adjusted0to4: null,
        band: 'skipped',
        comment: formatGenderText(q.eduComment.skipped, sex),
      });
      continue;
    }
    if (typeof val === 'number' && Number.isFinite(val) && val >= 1 && val <= 5) {
      const raw = Math.max(0, Math.min(4, Math.round(val) - 1));
      const adj = q.reverse ? 4 - raw : raw;
      const band: 'low' | 'moderate' | 'high' =
        adj >= 3 ? 'high' : adj === 2 ? 'moderate' : 'low';
      itemReviews.push({
        id: q.id,
        subscaleId: q.subscaleId,
        subscaleLabel: formatGenderText(meta.label, sex),
        reverse: q.reverse,
        text: formatGenderText(q.text, sex),
        situationTag: formatGenderText(q.situationTag, sex),
        selectedValue: val,
        raw0to4: raw,
        adjusted0to4: adj,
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
      text: formatGenderText(q.text, sex),
      situationTag: formatGenderText(q.situationTag, sex),
      selectedValue: undefined,
      raw0to4: null,
      adjusted0to4: null,
      band: 'unanswered',
      comment: formatGenderText(q.eduComment.skipped, sex),
    });
  }

  // Pairwise direct/reverse consistency check per subscale
  let pairSum = 0;
  let pairCount = 0;
  for (const sid of mod.subscaleOrder) {
    const dirQ = mod.questions.find((q) => q.subscaleId === sid && !q.reverse);
    const revQ = mod.questions.find((q) => q.subscaleId === sid && q.reverse);
    if (!dirQ || !revQ) continue;
    const vd = answers[dirQ.id];
    const vr = answers[revQ.id];
    if (typeof vd !== 'number' || typeof vr !== 'number') continue;
    const ad = Math.max(0, Math.min(4, Math.round(vd) - 1));
    const ar = 4 - Math.max(0, Math.min(4, Math.round(vr) - 1));
    pairSum += Math.round(((4 - Math.abs(ad - ar)) / 4) * 100);
    pairCount += 1;
  }
  const consistencyScore100 = pairCount > 0 ? Math.round(pairSum / pairCount) : null;
  const consistencyNote: BilingualText =
    consistencyScore100 === null
      ? {
          ar: 'أجب عن الأسئلة المباشرة والعكسية لتفعيل مؤشر الاتساق الهادئ.',
          en: 'Answer direct and reverse items to activate the calm consistency check.',
        }
      : consistencyScore100 >= 65
        ? {
            ar: 'اتساق جيّد ومطمئن بين الإجابات المباشرة والعكسية.',
            en: 'Steady, reassuring consistency across direct and reverse-phrased items.',
          }
        : {
            ar: 'ملاحظة هادئة: هناك تباين بسيط في بعض البنود المتقابلة؛ راجعها على مهلك دون استعجال.',
            en: 'Gentle note: slight contrast appears across paired items—feel free to review calmly.',
          };

  const overallScore100 =
    totalAnswered > 0 ? clamp100((totalAdjustedSum / (totalAnswered * 4)) * 100) : null;
  const overallLevel = getTeenLevelBand(overallScore100);
  const evalCopy = mod.evaluation[overallLevel];

  return {
    chapterId: mod.chapterId,
    schemaKey: mod.schemaKey,
    chapterNumber: mod.chapterNumber,
    scale: [0, 4],
    overallScore100,
    overallLevel,
    answeredCount: totalAnswered,
    skippedCount: totalSkipped,
    totalItems: mod.questions.length,
    subscales,
    subscaleOrder: mod.subscaleOrder,
    itemReviews,
    evaluationHeadline: formatGenderText(evalCopy.headline, sex),
    evaluationBody: formatGenderText(evalCopy.body, sex),
    consistencyScore100,
    consistencyNote,
  };
}

export function getTeenItemLiveComment(
  mod: TeenFullChapterModule,
  questionId: string,
  value: LikertValue | undefined,
  lang: Language,
  sex?: SexOption,
): string | null {
  if (value === undefined) return null;
  const q = mod.questions.find((item) => item.id === questionId);
  if (!q) return null;
  if (value === 'skip') return applyGenderTokens(q.eduComment.skipped[lang], lang, sex);
  if (typeof value !== 'number' || value < 1 || value > 5) return null;
  const raw = Math.max(0, Math.min(4, Math.round(value) - 1));
  const adj = q.reverse ? 4 - raw : raw;
  const band: 'high' | 'moderate' | 'low' = adj >= 3 ? 'high' : adj === 2 ? 'moderate' : 'low';
  return applyGenderTokens(q.eduComment[band][lang], lang, sex);
}

/**
 * Resolves a personalized Arabic/English chapter letter cleanly for any sex option.
 */
export function makeGenderLetter(
  forms: { female: BilingualText; male: BilingualText; neutral: BilingualText },
  displayName: string,
  sex?: SexOption,
): BilingualText {
  const picked = pickByGender(sex, forms);
  return {
    ar: picked.ar.replace(/\{name\}/g, displayName),
    en: picked.en.replace(/\{name\}/g, displayName),
  };
}

/**
 * Formats an entire teen chapter module's visible text for a given gender mode.
 */
export function localizeTeenModule(
  mod: TeenFullChapterModule,
  displayName: string,
  sex?: SexOption,
) {
  return {
    badge: formatGenderText(mod.badge, sex),
    title: formatGenderText(mod.title, sex),
    subtitle: formatGenderText(mod.subtitle, sex),
    openingThought: formatGenderText(mod.openingThought, sex),
    openingLetter: mod.openingLetter(displayName, sex),
    bodyAxisBridge: mod.bodyAxisBridge ? formatGenderText(mod.bodyAxisBridge, sex) : null,
    dialogueTitle: formatGenderText(mod.dialogueTitle, sex),
    guidanceTalk: formatGenderText(mod.guidanceTalk, sex),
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
    })) as [TeenExerciseDef, TeenExerciseDef],
    tipsTitle: formatGenderText(mod.tipsTitle, sex),
    tips: mod.tips.map((tip) => formatGenderText(tip, sex)),
    miniDialogues: mod.miniDialogues.map((md) => ({
      situation: formatGenderText(md.situation, sex),
      insteadOf: formatGenderText(md.insteadOf, sex),
      trySaying: formatGenderText(md.trySaying, sex),
    })),
    story: {
      title: formatGenderText(mod.story.title, sex),
      body: formatGenderText(mod.story.body, sex),
      moral: formatGenderText(mod.story.moral, sex),
    },
    motivationalThoughts: mod.motivationalThoughts.map((th) => formatGenderText(th, sex)),
  };
}
