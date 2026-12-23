export type Language = 'ar' | 'en';

export type ViewRoute = 'home' | 'assessments' | 'journey' | 'book' | 'owner';

export type ChapterGroup = 'core' | 'development' | 'extended';

export type ExtendedAxisId = 'EC' | 'EM' | 'PR' | 'TS' | 'AB' | 'DS';

export interface BilingualText {
  ar: string;
  en: string;
}

export interface Citation {
  authors: string;
  year: string;
  title: BilingualText;
  source: string;
}

export interface Subscale {
  id: string;
  label: BilingualText;
  description: BilingualText;
  highSummary: BilingualText;
  balancedSummary: BilingualText;
  lowSummary: BilingualText;
  selfImpact: BilingualText;
  familyImpact: BilingualText;
  socialImpact: BilingualText;
}

export interface AssessmentQuestion {
  id: string;
  subscaleId: string;
  text: BilingualText;
  reverse?: boolean;
  sensitive?: boolean;
  weight?: number;
}

export interface ChapterExercise {
  id: string;
  title: BilingualText;
  duration: BilingualText;
  purpose: BilingualText;
  steps: BilingualText[];
  prompt: BilingualText;
}

export interface ChapterQuote {
  text: BilingualText;
  author: BilingualText;
}

export interface ChapterDefinition {
  id: string;
  number: number; // 1..9
  group: ChapterGroup;
  title: BilingualText;
  subtitle: BilingualText;
  summary: BilingualText;
  epigraph: BilingualText;
  frameworkName: BilingualText;
  frameworkExplanation: BilingualText;
  sensitiveNotice?: BilingualText;
  subscales: Subscale[];
  questions: AssessmentQuestion[];
  exercises: ChapterExercise[];
  guidanceTips: BilingualText[];
  supportMessage: BilingualText;
  quotes: ChapterQuote[];
  journalPrompts: BilingualText[];
  citations: Citation[];
}

export type LikertValue = 1 | 2 | 3 | 4 | 5 | 'skip';

export interface UserState {
  language: Language;
  fullName: string;
  customPhrase: string;
  deliveryMethod?: 'whatsapp' | 'email';
  contactInfo?: string;
  answers: Record<string, LikertValue>;
  notes: Record<string, string>; // key: exerciseId or promptKey
  completedChapters: string[];
  bookStartDate: string;
}

export interface SubscaleScore {
  subscale: Subscale;
  score: number | null; // 0..100 or null if all skipped/unanswered
  answeredCount: number;
  totalCount: number;
  band: 'high' | 'balanced' | 'developing' | 'unanswered';
}

export interface ChapterScore {
  chapterId: string;
  overallScore: number | null;
  answeredCount: number;
  skippedCount: number;
  totalQuestions: number;
  completionPercent: number;
  subscaleScores: SubscaleScore[];
  dominantSubscale: SubscaleScore | null;
  growthSubscale: SubscaleScore | null;
}

export type BookPageKind =
  | 'cover'
  | 'disclaimer'
  | 'dedication'
  | 'guide'
  | 'toc'
  | 'executive-summary'
  | 'radar-overview'
  | 'chapter-divider'
  | 'chapter-framework'
  | 'chapter-questions'
  | 'chapter-analysis'
  | 'chapter-impact'
  | 'chapter-exercise'
  | 'chapter-guidance'
  | 'chapter-quotes'
  | 'chapter-journal'
  | 'synthesis'
  | 'roadmap'
  | 'bibliography'
  | 'support-resources'
  | 'closing-letter';

export interface BookPage {
  pageNumber: number; // 1..200
  kind: BookPageKind;
  chapterId?: string;
  chapterNumber?: number;
  runningTitle: BilingualText;
  title: BilingualText;
  subtitle?: BilingualText;
  sliceIndex?: number;
  noteKey?: string;
}
