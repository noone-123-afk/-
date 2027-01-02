export type Language = 'ar' | 'en';

export type ViewRoute = 'home' | 'demographics' | 'assessments' | 'journey' | 'book' | 'owner' | 'privacy' | 'refund' | 'contact';

export type AgeCohort =
  | 'child'
  | 'adolescent'
  | 'youth'
  | 'young_adult'
  | 'adult'
  | 'older_adult';

export type SexOption = 'male' | 'female' | 'unspecified';

export interface UserDemographics {
  ageCohort: AgeCohort;
  age?: number | null;
  sex: SexOption;
  cohortMatrixVersion: string;
  confirmedAt?: string;
}

export type CohortChapterAvailability = 'enabled' | 'adapted' | 'restricted';

export interface CohortChapterRule {
  chapterId: string;
  availability: CohortChapterAvailability;
  minRequiredItems: number;
  altTitle?: BilingualText;
  altNote?: BilingualText;
  weightMultiplier?: number;
}

export interface CohortNormAdjustment {
  offset0to100: number;
  weightMultiplier: number;
  referenceMean0to100: number;
  referenceBandNote: BilingualText;
}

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

export type ChapterSectionOrder = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type ChapterSectionKey =
  | 'opening'
  | 'results'
  | 'item-review'
  | 'final-evaluation'
  | 'inner-accompaniment'
  | 'practical-application'
  | 'guidance-enrichment';

export interface ChapterSectionMeta {
  order: ChapterSectionOrder;
  key: ChapterSectionKey;
  title: BilingualText;
  description: BilingualText;
  /** Relative page offsets inside each 20-page chapter (1..20). */
  chapterPageRange: string;
}

export interface ChapterSectionsContent {
  openingThought?: BilingualText;
  openingLetter?: BilingualText;
  accompanimentNote?: BilingualText;
  accompanimentLetter?: BilingualText;
  enrichmentStory?: {
    title: BilingualText;
    body: BilingualText;
    lesson?: BilingualText;
  };
}

export type BookBranchId =
  | 'branch-1-architecture'
  | 'branch-2-relations'
  | 'branch-3-developmental'
  | 'branch-4-extended';

export interface BookBranchDefinition {
  id: BookBranchId;
  order: 1 | 2 | 3 | 4;
  shortLabel: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  chapterIds: string[];
  /** Book chapter numbers belonging to this branch in the 200-page edition (empty for Branch 4 extended integration). */
  bookChapterNumbers: number[];
  /** Note shown in TOC/Guide explaining how this branch links into the 200-page monograph. */
  tocNote: BilingualText;
}

export interface ChapterDefinition {
  id: string;
  number: number; // 1..9 (or 10..16 for extended battery)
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
  sections?: ChapterSectionsContent;
}

export type LikertValue = 1 | 2 | 3 | 4 | 5 | 'skip';

export interface UserState {
  language: Language;
  fullName: string;
  customPhrase: string;
  deliveryMethod?: 'whatsapp' | 'email';
  contactInfo?: string;
  demographics?: UserDemographics;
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
  rawOverallScore?: number | null;
  normAdjustment?: number;
  normReferenceMean?: number;
  cohortKey?: string;
  cohortMatrixVersion?: string;
  minRequiredItems?: number;
  availability?: CohortChapterAvailability;
  answeredCount: number;
  skippedCount: number;
  totalQuestions: number;
  completionPercent: number;
  subscaleScores: SubscaleScore[];
  dominantSubscale: SubscaleScore | null;
  growthSubscale: SubscaleScore | null;
}

export type ChapterCompletionStatus = 'completed' | 'in_progress' | 'intro_only';

export interface ChapterCompletionInfo {
  chapterId: string;
  status: ChapterCompletionStatus;
  availability?: CohortChapterAvailability;
  cohortRestricted?: boolean;
  minRequiredItems?: number;
  answeredCount: number;
  skippedCount: number;
  /** answeredCount + skippedCount (total items reviewed). */
  reviewedCount: number;
  totalQuestions: number;
  completionPercent: number;
}

export interface ChapterCompletionSummary {
  byChapterId: Record<string, ChapterCompletionInfo>;
  completedCount: number;
  inProgressCount: number;
  introOnlyCount: number;
  totalChapters: number;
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

export type Chapter0SubscaleId =
  | 'surface_honesty'
  | 'internal_consistency'
  | 'defensive_perfectionism';

export type ValidityLevelBand = 'low' | 'moderate' | 'high' | 'unanswered';

export interface Chapter0SubscaleResult {
  id: Chapter0SubscaleId;
  label: BilingualText;
  score100: number | null;
  level: ValidityLevelBand;
  answeredCount: number;
  totalCount: number;
}

export interface ConsistencyPairResult {
  pairId: string;
  itemA: string;
  itemB: string;
  label: BilingualText;
  rawA: number;
  rawB: number;
  adjustedA: number;
  adjustedB: number;
  absDiff: number;
  pairScore100: number;
  contradictory: boolean;
}

export interface Chapter0ReadingAlert {
  triggered: boolean;
  severity: 'none' | 'gentle' | 'elevated';
  reasons: string[];
  title: BilingualText;
  message: BilingualText;
  suggestion: BilingualText;
}

export interface Chapter0ValiditySummary {
  chapterId: 'ext-validity';
  schemaKey: 'chapter_0';
  scale: [0, 4];
  status: 'incomplete' | 'valid' | 'valid_with_caveat' | 'high_idealization';
  subscales: Record<Chapter0SubscaleId, Chapter0SubscaleResult>;
  consistencyIndex: number | null;
  contradictionCount: number;
  pairsChecked: number;
  pairs: ConsistencyPairResult[];
  surfaceHonestyScore: number | null;
  internalConsistencyScore: number | null;
  defensivePerfectionismScore: number | null;
  answeredCount: number;
  totalItems: number;
  readingAlert: Chapter0ReadingAlert;
}

export interface BookPage {
  pageNumber: number; // 1..200
  kind: BookPageKind;
  chapterId?: string;
  chapterNumber?: number;
  sectionOrder?: ChapterSectionOrder;
  sectionLabel?: BilingualText;
  cohortMatrixVersion?: string;
  demographicsTag?: string;
  readingAlertActive?: boolean;
  runningTitle: BilingualText;
  title: BilingualText;
  subtitle?: BilingualText;
  sliceIndex?: number;
  noteKey?: string;
}

/** Direct 0–4 Likert response scale used natively by the Youth cohort (`ageCohort === 'youth'`). */
export type Likert0to4Value = 0 | 1 | 2 | 3 | 4 | 'skip';

export type YouthInputScale = '1-5' | '0-4';

export type YouthLevelBand = 'low' | 'moderate' | 'high' | 'unanswered';

export interface YouthSubscaleDef<TId extends string = string> {
  id: TId;
  label: BilingualText;
  description: BilingualText;
  highNote: BilingualText;
  moderateNote: BilingualText;
  lowNote: BilingualText;
}

export interface YouthQuestionDef<TId extends string = string> {
  id: string;
  subscaleId: TId;
  /** When true, normalized 0–4 score uses `scored = 4 - raw`. */
  reverse: boolean;
  /** Optional flag marking emotionally sensitive reflection items (e.g., Chapter 9). */
  sensitive?: boolean;
  situationTag: BilingualText;
  text: BilingualText;
  eduComment: {
    high: BilingualText;
    moderate: BilingualText;
    low: BilingualText;
    skipped: BilingualText;
  };
}

export interface YouthSubscaleScore<TId extends string = string> {
  id: TId;
  label: BilingualText;
  description: BilingualText;
  rawSum0to4: number;
  scoredSum0to4: number;
  score100: number | null;
  level: YouthLevelBand;
  answeredCount: number;
  totalCount: number;
  summary: BilingualText;
}

export interface YouthItemReview<TId extends string = string> {
  id: string;
  subscaleId: TId;
  subscaleLabel: BilingualText;
  reverse: boolean;
  situationTag: BilingualText;
  text: BilingualText;
  selectedValue: LikertValue | Likert0to4Value | undefined;
  raw0to4: number | null;
  scored0to4: number | null;
  normalizedItem100: number | null;
  band: 'low' | 'moderate' | 'high' | 'skipped' | 'unanswered';
  comment: BilingualText;
}

export interface YouthExerciseDef {
  id: string;
  illustrationKey:
    | 'youth_career_compass'
    | 'youth_boundaries_balance'
    | 'youth_resilience_steps'
    | 'youth_digital_safety';
  title: BilingualText;
  duration: BilingualText;
  goal: BilingualText;
  steps: BilingualText[];
  writePrompt: BilingualText;
}

export interface YouthDialogueTurn {
  speaker: BilingualText;
  line: BilingualText;
}

export interface YouthChapterEvaluationCopy {
  high: { headline: BilingualText; body: BilingualText };
  moderate: { headline: BilingualText; body: BilingualText };
  low: { headline: BilingualText; body: BilingualText };
  unanswered: { headline: BilingualText; body: BilingualText };
}

export interface YouthChapterModule {
  chapterNumber: number; // 0..9
  chapterId: string;
  schemaKey: string;
  badge: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  heroIllustration:
    | 'youth_career_compass'
    | 'youth_boundaries_balance'
    | 'youth_resilience_steps'
    | 'youth_digital_safety';
  exerciseIllustration:
    | 'youth_career_compass'
    | 'youth_boundaries_balance'
    | 'youth_resilience_steps'
    | 'youth_digital_safety';
  sensitiveNotice?: BilingualText;
  subscaleOrder: string[];
  subscales: Record<string, YouthSubscaleDef<string>>;
  questions: YouthQuestionDef<string>[];
  evaluation: YouthChapterEvaluationCopy;
  openingThought: BilingualText;
  openingLetter: (displayName: string, sex?: SexOption) => BilingualText;
  guidanceTalk: BilingualText;
  companionLetter: (displayName: string, sex?: SexOption) => BilingualText;
  gentleDialogue: YouthDialogueTurn[];
  exercises: [YouthExerciseDef, YouthExerciseDef];
  tips: BilingualText[];
  story: {
    title: BilingualText;
    body: BilingualText;
    moral: BilingualText;
  };
  motivationalThoughts: BilingualText[];
}

export interface YouthChapterScoreResult<TId extends string = string> {
  chapterId: string;
  schemaKey: string;
  chapterNumber: number;
  cohort: 'youth';
  scale: [0, 4];
  overallScore100: number | null;
  overallLevel: YouthLevelBand;
  answeredCount: number;
  skippedCount: number;
  totalItems: number;
  rawSum0to4: number;
  scoredSum0to4: number;
  subscales: Record<TId, YouthSubscaleScore<TId>>;
  subscaleOrder: TId[];
  itemReviews: YouthItemReview<TId>[];
  evaluationHeadline: BilingualText;
  evaluationBody: BilingualText;
  consistencyScore100: number | null;
  consistencyNote: BilingualText;
}

export interface YouthEditionReport {
  cohort: 'youth';
  schemaVersion: string;
  scale: [0, 4];
  totalChapters: number;
  totalItems: number;
  answeredCount: number;
  skippedCount: number;
  overallScore100: number | null;
  overallLevel: YouthLevelBand;
  chapterScores: YouthChapterScoreResult<string>[];
  top3Strengths: Array<{
    chapterNumber: number;
    chapterId: string;
    subscaleId: string;
    label: BilingualText;
    score100: number;
  }>;
  growthPriorities: Array<{
    chapterNumber: number;
    chapterId: string;
    subscaleId: string;
    label: BilingualText;
    score100: number;
  }>;
  chapter0Status: {
    key: 'quiet' | 'consistency_review' | 'defensive_perfectionism' | 'unanswered';
    label: BilingualText;
    note: BilingualText;
  };
}
