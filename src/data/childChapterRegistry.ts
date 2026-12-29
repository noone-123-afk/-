import type {
  BilingualText,
  Language,
  LikertValue,
} from '../types/platform.ts';
import type { ChildIllustrationKey } from './childEdition.ts';
import {
  CHILD_CHAPTER1_BOOK,
  CHILD_CHAPTER1_ID,
  CHILD_CHAPTER1_QUESTIONS,
  CHILD_CHAPTER1_SCHEMA_KEY,
  CHILD_CHAPTER1_SUBSCALE_ORDER,
  CHILD_CHAPTER1_SUBSCALES,
  computeChildChapter1Score,
} from './childChapter1.ts';
import {
  CHILD_CHAPTER2_BOOK,
  CHILD_CHAPTER2_ID,
  CHILD_CHAPTER2_QUESTIONS,
  CHILD_CHAPTER2_SCHEMA_KEY,
  CHILD_CHAPTER2_SUBSCALE_ORDER,
  CHILD_CHAPTER2_SUBSCALES,
  computeChildChapter2Score,
} from './childChapter2.ts';
import {
  CHILD_CHAPTER3_BOOK,
  CHILD_CHAPTER3_ID,
  CHILD_CHAPTER3_QUESTIONS,
  CHILD_CHAPTER3_SCHEMA_KEY,
  CHILD_CHAPTER3_SUBSCALE_ORDER,
  CHILD_CHAPTER3_SUBSCALES,
  computeChildChapter3Score,
} from './childChapter3.ts';
import {
  CHILD_CHAPTER5_BOOK,
  CHILD_CHAPTER5_ID,
  CHILD_CHAPTER5_QUESTIONS,
  CHILD_CHAPTER5_SCHEMA_KEY,
  CHILD_CHAPTER5_SUBSCALES,
  computeChildChapter5Score,
} from './childChapter5.ts';
import {
  CHILD_CHAPTER6_BOOK,
  CHILD_CHAPTER6_ID,
  CHILD_CHAPTER6_QUESTIONS,
  CHILD_CHAPTER6_SCHEMA_KEY,
  CHILD_CHAPTER6_SUBSCALES,
  computeChildChapter6Score,
} from './childChapter6.ts';
import {
  CHILD_CHAPTER7_BOOK,
  CHILD_CHAPTER7_ID,
  CHILD_CHAPTER7_QUESTIONS,
  CHILD_CHAPTER7_SCHEMA_KEY,
  CHILD_CHAPTER7_SUBSCALES,
  computeChildChapter7Score,
} from './childChapter7.ts';
import {
  CHILD_CHAPTER8_BOOK,
  CHILD_CHAPTER8_ID,
  CHILD_CHAPTER8_QUESTIONS,
  CHILD_CHAPTER8_SCHEMA_KEY,
  CHILD_CHAPTER8_SUBSCALES,
  computeChildChapter8Score,
} from './childChapter8.ts';
import {
  CHILD_CHAPTER9_BOOK,
  CHILD_CHAPTER9_ID,
  CHILD_CHAPTER9_QUESTIONS,
  CHILD_CHAPTER9_SCHEMA_KEY,
  CHILD_CHAPTER9_SUBSCALES,
  computeChildChapter9Score,
} from './childChapter9.ts';
import {
  CHILD_CHAPTER10_BOOK,
  CHILD_CHAPTER10_ID,
  CHILD_CHAPTER10_QUESTIONS,
  CHILD_CHAPTER10_SCHEMA_KEY,
  CHILD_CHAPTER10_SUBSCALES,
  computeChildChapter10Score,
} from './childChapter10.ts';
import {
  CHILD_CHAPTER11_BOOK,
  CHILD_CHAPTER11_ID,
  CHILD_CHAPTER11_QUESTIONS,
  CHILD_CHAPTER11_SCHEMA_KEY,
  CHILD_CHAPTER11_SUBSCALES,
  computeChildChapter11Score,
} from './childChapter11.ts';
import {
  CHILD_CHAPTER12_BOOK,
  CHILD_CHAPTER12_ID,
  CHILD_CHAPTER12_QUESTIONS,
  CHILD_CHAPTER12_SCHEMA_KEY,
  CHILD_CHAPTER12_SUBSCALES,
  computeChildChapter12Score,
} from './childChapter12.ts';
import {
  CHILD_CHAPTER13_BOOK,
  CHILD_CHAPTER13_ID,
  CHILD_CHAPTER13_QUESTIONS,
  CHILD_CHAPTER13_SCHEMA_KEY,
  CHILD_CHAPTER13_SUBSCALES,
  computeChildChapter13Score,
} from './childChapter13.ts';
import {
  CHILD_CHAPTER14_BOOK,
  CHILD_CHAPTER14_ID,
  CHILD_CHAPTER14_QUESTIONS,
  CHILD_CHAPTER14_SCHEMA_KEY,
  CHILD_CHAPTER14_SUBSCALES,
  computeChildChapter14Score,
} from './childChapter14.ts';
import type {
  ChildChapterBookPack,
  ChildChapterScoreResult,
  ChildItemReview,
  ChildQuestionDef,
  ChildSubscaleScore,
} from './childChapterTypes.ts';

export type ChildModuleNumber =
  | 1
  | 2
  | 3
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 13
  | 14;

export interface ChildChapterModuleEntry {
  number: ChildModuleNumber;
  chapterId: string;
  schemaKey: string;
  book: ChildChapterBookPack;
  questions: ChildQuestionDef[];
  subscaleMeta: Array<{ id: string; label: BilingualText }>;
  getQuestion: (id: string) => ChildQuestionDef | undefined;
  computeScore: (answers: Record<string, LikertValue>) => ChildChapterScoreResult;
}

function adaptEarlyBook(
  raw: typeof CHILD_CHAPTER1_BOOK | typeof CHILD_CHAPTER2_BOOK | typeof CHILD_CHAPTER3_BOOK,
  chapterId: string,
  schemaKey: string,
  heroIllustration: ChildIllustrationKey,
  exerciseIllustration: ChildIllustrationKey,
  tipsTitle: BilingualText,
): ChildChapterBookPack {
  const ex0 = raw.exercises[0];
  const ex1 = raw.exercises[1];
  return {
    chapterNumber: raw.number,
    chapterId,
    schemaKey,
    badge: raw.badge,
    title: raw.title,
    subtitle: raw.subtitle,
    heroIllustration,
    exerciseIllustration,
    openingThought: raw.openingThought,
    openingLetter: raw.openingLetter,
    dialogueTitle: raw.gentleDialogue.title,
    guidanceTalk: raw.guidanceTalk.body,
    companionLetter: raw.safetyLetter,
    gentleDialogue: raw.gentleDialogue.turns.map((turn) => ({
      speaker: turn.label,
      line: turn.text,
    })),
    exercises: [
      {
        id: ex0.id,
        illustrationKey: exerciseIllustration,
        title: ex0.title,
        duration: ex0.duration,
        goal: ex0.prompt,
        steps: ex0.steps.map((s) => s),
        writePrompt: ex0.prompt,
      },
      {
        id: ex1.id,
        illustrationKey: heroIllustration,
        title: ex1.title,
        duration: ex1.duration,
        goal: ex1.prompt,
        steps: ex1.steps.map((s) => s),
        writePrompt: ex1.prompt,
      },
    ],
    tipsTitle,
    tips: raw.tips.map((t) => t),
    miniDialogues: raw.miniDialogues.map((m) => ({
      situation: m.prompt,
      insteadOf: { ar: '', en: '' },
      trySaying: m.say,
    })),
    story: raw.story,
    motivationalThoughts: raw.motivationalThoughts.map((t) => t),
  };
}

function adaptCh1Score(answers: Record<string, LikertValue>): ChildChapterScoreResult {
  const res = computeChildChapter1Score(answers);
  const subscales: Record<string, ChildSubscaleScore> = {};
  for (const sid of CHILD_CHAPTER1_SUBSCALE_ORDER) {
    const sc = res.subscales[sid];
    subscales[sid] = {
      id: sc.id,
      label: sc.label,
      description: sc.description,
      score100: sc.score100,
      level: sc.level,
      answeredCount: sc.answeredCount,
      totalCount: sc.totalCount,
      summary: sc.summary,
    };
  }
  const itemReviews: ChildItemReview[] = res.itemReviews.map((r) => ({
    id: r.id,
    subscaleId: r.subscaleId,
    subscaleLabel: r.subscaleLabel,
    reverse: r.reverse,
    text: r.text,
    situationTag: r.situationTag,
    selectedValue: r.selectedValue,
    raw0to4: r.raw0to4,
    adjusted0to4: r.adjustedSafety0to4,
    band: r.band,
    comment: r.comment,
  }));
  return {
    chapterId: res.chapterId,
    schemaKey: res.schemaKey,
    scale: res.scale,
    overallScore100: res.overallSafetyScore100,
    overallLevel: res.overallLevel,
    answeredCount: res.answeredCount,
    skippedCount: res.skippedCount,
    totalItems: res.totalItems,
    subscales,
    subscaleOrder: [...CHILD_CHAPTER1_SUBSCALE_ORDER],
    itemReviews,
    evaluationHeadline: res.evaluationHeadline,
    evaluationBody: res.evaluationBody,
  };
}

function adaptCh2Score(answers: Record<string, LikertValue>): ChildChapterScoreResult {
  const res = computeChildChapter2Score(answers);
  const subscales: Record<string, ChildSubscaleScore> = {};
  for (const sid of CHILD_CHAPTER2_SUBSCALE_ORDER) {
    const sc = res.subscales[sid];
    subscales[sid] = {
      id: sc.id,
      label: sc.label,
      description: sc.description,
      score100: sc.score100,
      level: sc.level,
      answeredCount: sc.answeredCount,
      totalCount: sc.totalCount,
      summary: sc.summary,
    };
  }
  const itemReviews: ChildItemReview[] = res.itemReviews.map((r) => ({
    id: r.id,
    subscaleId: r.subscaleId,
    subscaleLabel: r.subscaleLabel,
    reverse: r.reverse,
    text: r.text,
    situationTag: r.situationTag,
    selectedValue: r.selectedValue,
    raw0to4: r.raw0to4,
    adjusted0to4: r.adjusted0to4,
    band: r.band,
    comment: r.comment,
  }));
  return {
    chapterId: res.chapterId,
    schemaKey: res.schemaKey,
    scale: res.scale,
    overallScore100: res.overallScore100,
    overallLevel: res.overallLevel,
    answeredCount: res.answeredCount,
    skippedCount: res.skippedCount,
    totalItems: res.totalItems,
    subscales,
    subscaleOrder: [...CHILD_CHAPTER2_SUBSCALE_ORDER],
    itemReviews,
    evaluationHeadline: res.evaluationHeadline,
    evaluationBody: res.evaluationBody,
  };
}

function adaptCh3Score(answers: Record<string, LikertValue>): ChildChapterScoreResult {
  const res = computeChildChapter3Score(answers);
  const subscales: Record<string, ChildSubscaleScore> = {};
  for (const sid of CHILD_CHAPTER3_SUBSCALE_ORDER) {
    const sc = res.subscales[sid];
    subscales[sid] = {
      id: sc.id,
      label: sc.label,
      description: sc.description,
      score100: sc.score100,
      level: sc.level,
      answeredCount: sc.answeredCount,
      totalCount: sc.totalCount,
      summary: sc.summary,
    };
  }
  const itemReviews: ChildItemReview[] = res.itemReviews.map((r) => ({
    id: r.id,
    subscaleId: r.subscaleId,
    subscaleLabel: r.subscaleLabel,
    reverse: r.reverse,
    text: r.text,
    situationTag: r.situationTag,
    selectedValue: r.selectedValue,
    raw0to4: r.raw0to4,
    adjusted0to4: r.adjusted0to4,
    band: r.band,
    comment: r.comment,
  }));
  return {
    chapterId: res.chapterId,
    schemaKey: res.schemaKey,
    scale: res.scale,
    overallScore100: res.overallScore100,
    overallLevel: res.overallLevel,
    answeredCount: res.answeredCount,
    skippedCount: res.skippedCount,
    totalItems: res.totalItems,
    subscales,
    subscaleOrder: [...CHILD_CHAPTER3_SUBSCALE_ORDER],
    itemReviews,
    evaluationHeadline: res.evaluationHeadline,
    evaluationBody: res.evaluationBody,
    isGapScale: true,
    secondaryOverallLabel: {
      ar: 'مؤشر دفء المرآة العاطفية',
      en: 'Mirror Warmth Index',
    },
    secondaryOverallScore100: res.mirrorWarmthScore100,
  };
}

function wrapQuestions<T extends { id: string; subscaleId: string; reverse: boolean; text: BilingualText; situationTag: BilingualText; eduComment: ChildQuestionDef['eduComment'] }>(
  qs: T[],
): ChildQuestionDef[] {
  return qs.map((q) => ({
    id: q.id,
    subscaleId: q.subscaleId,
    reverse: q.reverse,
    text: q.text,
    situationTag: q.situationTag,
    eduComment: q.eduComment,
  }));
}

export const CHILD_CHAPTER_MODULES: ChildChapterModuleEntry[] = [
  {
    number: 1,
    chapterId: CHILD_CHAPTER1_ID,
    schemaKey: CHILD_CHAPTER1_SCHEMA_KEY,
    book: adaptEarlyBook(
      CHILD_CHAPTER1_BOOK,
      CHILD_CHAPTER1_ID,
      CHILD_CHAPTER1_SCHEMA_KEY,
      'safety_nest',
      'safety_corner',
      { ar: 'نصائح لطيفة للأمان والدفء اليومي', en: 'Gentle Daily Safety Tips' },
    ),
    questions: wrapQuestions(CHILD_CHAPTER1_QUESTIONS),
    subscaleMeta: CHILD_CHAPTER1_SUBSCALE_ORDER.map((id) => ({
      id,
      label: CHILD_CHAPTER1_SUBSCALES[id].label,
    })),
    getQuestion: (id) => wrapQuestions(CHILD_CHAPTER1_QUESTIONS).find((q) => q.id === id),
    computeScore: adaptCh1Score,
  },
  {
    number: 2,
    chapterId: CHILD_CHAPTER2_ID,
    schemaKey: CHILD_CHAPTER2_SCHEMA_KEY,
    book: adaptEarlyBook(
      CHILD_CHAPTER2_BOOK,
      CHILD_CHAPTER2_ID,
      CHILD_CHAPTER2_SCHEMA_KEY,
      'routine_board',
      'calm_plan',
      { ar: 'نصائح لطيفة لروتين هادئ وواضح', en: 'Gentle Tips for a Calm Routine' },
    ),
    questions: wrapQuestions(CHILD_CHAPTER2_QUESTIONS),
    subscaleMeta: CHILD_CHAPTER2_SUBSCALE_ORDER.map((id) => ({
      id,
      label: CHILD_CHAPTER2_SUBSCALES[id].label,
    })),
    getQuestion: (id) => wrapQuestions(CHILD_CHAPTER2_QUESTIONS).find((q) => q.id === id),
    computeScore: adaptCh2Score,
  },
  {
    number: 3,
    chapterId: CHILD_CHAPTER3_ID,
    schemaKey: CHILD_CHAPTER3_SCHEMA_KEY,
    book: adaptEarlyBook(
      CHILD_CHAPTER3_BOOK,
      CHILD_CHAPTER3_ID,
      CHILD_CHAPTER3_SCHEMA_KEY,
      'color_mirror',
      'feeling_cards',
      { ar: 'نصائح لطيفة لمرآة المشاعر اليومية', en: 'Gentle Tips for Your Feelings Mirror' },
    ),
    questions: wrapQuestions(CHILD_CHAPTER3_QUESTIONS),
    subscaleMeta: CHILD_CHAPTER3_SUBSCALE_ORDER.map((id) => ({
      id,
      label: CHILD_CHAPTER3_SUBSCALES[id].label,
    })),
    getQuestion: (id) => wrapQuestions(CHILD_CHAPTER3_QUESTIONS).find((q) => q.id === id),
    computeScore: adaptCh3Score,
  },
  {
    number: 5,
    chapterId: CHILD_CHAPTER5_ID,
    schemaKey: CHILD_CHAPTER5_SCHEMA_KEY,
    book: CHILD_CHAPTER5_BOOK,
    questions: CHILD_CHAPTER5_QUESTIONS,
    subscaleMeta: Object.values(CHILD_CHAPTER5_SUBSCALES).map((s) => ({
      id: s.id,
      label: s.label,
    })),
    getQuestion: (id) => CHILD_CHAPTER5_QUESTIONS.find((q) => q.id === id),
    computeScore: computeChildChapter5Score,
  },
  {
    number: 6,
    chapterId: CHILD_CHAPTER6_ID,
    schemaKey: CHILD_CHAPTER6_SCHEMA_KEY,
    book: CHILD_CHAPTER6_BOOK,
    questions: CHILD_CHAPTER6_QUESTIONS,
    subscaleMeta: Object.values(CHILD_CHAPTER6_SUBSCALES).map((s) => ({
      id: s.id,
      label: s.label,
    })),
    getQuestion: (id) => CHILD_CHAPTER6_QUESTIONS.find((q) => q.id === id),
    computeScore: computeChildChapter6Score,
  },
  {
    number: 7,
    chapterId: CHILD_CHAPTER7_ID,
    schemaKey: CHILD_CHAPTER7_SCHEMA_KEY,
    book: CHILD_CHAPTER7_BOOK,
    questions: CHILD_CHAPTER7_QUESTIONS,
    subscaleMeta: Object.values(CHILD_CHAPTER7_SUBSCALES).map((s) => ({
      id: s.id,
      label: s.label,
    })),
    getQuestion: (id) => CHILD_CHAPTER7_QUESTIONS.find((q) => q.id === id),
    computeScore: computeChildChapter7Score,
  },
  {
    number: 8,
    chapterId: CHILD_CHAPTER8_ID,
    schemaKey: CHILD_CHAPTER8_SCHEMA_KEY,
    book: CHILD_CHAPTER8_BOOK,
    questions: CHILD_CHAPTER8_QUESTIONS,
    subscaleMeta: Object.values(CHILD_CHAPTER8_SUBSCALES).map((s) => ({
      id: s.id,
      label: s.label,
    })),
    getQuestion: (id) => CHILD_CHAPTER8_QUESTIONS.find((q) => q.id === id),
    computeScore: computeChildChapter8Score,
  },
  {
    number: 9,
    chapterId: CHILD_CHAPTER9_ID,
    schemaKey: CHILD_CHAPTER9_SCHEMA_KEY,
    book: CHILD_CHAPTER9_BOOK,
    questions: CHILD_CHAPTER9_QUESTIONS,
    subscaleMeta: Object.values(CHILD_CHAPTER9_SUBSCALES).map((s) => ({
      id: s.id,
      label: s.label,
    })),
    getQuestion: (id) => CHILD_CHAPTER9_QUESTIONS.find((q) => q.id === id),
    computeScore: computeChildChapter9Score,
  },
  {
    number: 10,
    chapterId: CHILD_CHAPTER10_ID,
    schemaKey: CHILD_CHAPTER10_SCHEMA_KEY,
    book: CHILD_CHAPTER10_BOOK,
    questions: CHILD_CHAPTER10_QUESTIONS,
    subscaleMeta: Object.values(CHILD_CHAPTER10_SUBSCALES).map((s) => ({
      id: s.id,
      label: s.label,
    })),
    getQuestion: (id) => CHILD_CHAPTER10_QUESTIONS.find((q) => q.id === id),
    computeScore: computeChildChapter10Score,
  },
  {
    number: 11,
    chapterId: CHILD_CHAPTER11_ID,
    schemaKey: CHILD_CHAPTER11_SCHEMA_KEY,
    book: CHILD_CHAPTER11_BOOK,
    questions: CHILD_CHAPTER11_QUESTIONS,
    subscaleMeta: Object.values(CHILD_CHAPTER11_SUBSCALES).map((s) => ({
      id: s.id,
      label: s.label,
    })),
    getQuestion: (id) => CHILD_CHAPTER11_QUESTIONS.find((q) => q.id === id),
    computeScore: computeChildChapter11Score,
  },
  {
    number: 12,
    chapterId: CHILD_CHAPTER12_ID,
    schemaKey: CHILD_CHAPTER12_SCHEMA_KEY,
    book: CHILD_CHAPTER12_BOOK,
    questions: CHILD_CHAPTER12_QUESTIONS,
    subscaleMeta: Object.values(CHILD_CHAPTER12_SUBSCALES).map((s) => ({
      id: s.id,
      label: s.label,
    })),
    getQuestion: (id) => CHILD_CHAPTER12_QUESTIONS.find((q) => q.id === id),
    computeScore: computeChildChapter12Score,
  },
  {
    number: 13,
    chapterId: CHILD_CHAPTER13_ID,
    schemaKey: CHILD_CHAPTER13_SCHEMA_KEY,
    book: CHILD_CHAPTER13_BOOK,
    questions: CHILD_CHAPTER13_QUESTIONS,
    subscaleMeta: Object.values(CHILD_CHAPTER13_SUBSCALES).map((s) => ({
      id: s.id,
      label: s.label,
    })),
    getQuestion: (id) => CHILD_CHAPTER13_QUESTIONS.find((q) => q.id === id),
    computeScore: computeChildChapter13Score,
  },
  {
    number: 14,
    chapterId: CHILD_CHAPTER14_ID,
    schemaKey: CHILD_CHAPTER14_SCHEMA_KEY,
    book: CHILD_CHAPTER14_BOOK,
    questions: CHILD_CHAPTER14_QUESTIONS,
    subscaleMeta: Object.values(CHILD_CHAPTER14_SUBSCALES).map((s) => ({
      id: s.id,
      label: s.label,
    })),
    getQuestion: (id) => CHILD_CHAPTER14_QUESTIONS.find((q) => q.id === id),
    computeScore: computeChildChapter14Score,
  },
];

const MODULE_BY_CHAPTER_ID = new Map<string, ChildChapterModuleEntry>(
  CHILD_CHAPTER_MODULES.map((m) => [m.chapterId, m]),
);

export function getChildModuleByChapterId(
  chapterId: string,
): ChildChapterModuleEntry | null {
  return MODULE_BY_CHAPTER_ID.get(chapterId) ?? null;
}

export function getChildModuleByNumber(
  num: ChildModuleNumber,
): ChildChapterModuleEntry | null {
  return CHILD_CHAPTER_MODULES.find((m) => m.number === num) ?? null;
}

export function getChildModuleCardBadge(
  chapterId: string,
  lang: Language,
): string | null {
  const mod = getChildModuleByChapterId(chapterId);
  if (!mod) return null;
  return lang === 'ar'
    ? `الفصل ${mod.number} · ${mod.book.title.ar}`
    : `Chapter ${mod.number} · ${mod.book.title.en}`;
}

export function getChildQuestionLiveComment(
  moduleEntry: ChildChapterModuleEntry,
  questionId: string,
  value: LikertValue | undefined,
  lang: Language,
): string | null {
  if (value === undefined) return null;
  const q = moduleEntry.getQuestion(questionId);
  if (!q) return null;
  if (value === 'skip') return q.eduComment.skipped[lang];
  if (typeof value !== 'number' || value < 1 || value > 5) return null;
  const raw = Math.max(0, Math.min(4, Math.round(value) - 1));
  const adj = q.reverse ? 4 - raw : raw;
  const band: 'high' | 'moderate' | 'low' =
    adj >= 3 ? 'high' : adj === 2 ? 'moderate' : 'low';
  return q.eduComment[band][lang];
}

export {
  BULLYING_SUBSCALE_ORDER,
  computeStandaloneBullyingScore,
  getStandaloneBullyingQuestionComment,
  isBullyingModuleEligible,
  STANDALONE_BULLYING_ID,
  STANDALONE_BULLYING_PACKS,
  STANDALONE_BULLYING_SCHEMA_KEY,
} from './standaloneBullying.ts';
export type {
  BullyingAudience,
  BullyingModulePack,
  BullyingSafetyReferralCard,
  BullyingScoreSummary,
  BullyingSubscaleId,
} from './standaloneBullying.ts';

