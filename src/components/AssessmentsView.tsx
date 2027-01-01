import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Lock,
  ShieldAlert,
  SlidersHorizontal,
} from 'lucide-react';
import { ChildIllustrationCard } from './ChildIllustrationCard';
import { TeenIllustrationCard } from './TeenIllustrationCard';
import { SubscaleBars } from './Charts';
import { ParadoxTeaserCard } from './ParadoxTeaserCard';
import { ParentalSupervisionBanner } from './PolicyViews';
import { OE_QUESTIONS } from '../data/assessmentSchema';
import {
  computeStandaloneBullyingScore,
  getChildModuleByChapterId,
  getChildQuestionLiveComment,
  getStandaloneBullyingQuestionComment,
  isBullyingModuleEligible,
  STANDALONE_BULLYING_PACKS,
} from '../data/childChapterRegistry';
import {
  CHILD_GUARDIAN_NOTE,
  CHILD_LIKERT_LABELS,
  getChildChapterPack,
  getChildQuestionText,
} from '../data/childEdition';
import {
  getStandaloneBullyingLetters,
  getStandaloneBullyingSafetyCard,
} from '../data/standaloneBullying';
import {
  getTeenModuleByChapterId,
  localizeTeenModule,
  TEEN_CHAPTER_MODULES,
} from '../data/teenChapterRegistry';
import {
  computeTeenBodyExerciseScore,
  getTeenBodyBookCopy,
  getTeenBodyQuestionComment,
  TEEN_BODY_PRACTICAL_EXERCISES,
  TEEN_BODY_QUESTIONS,
} from '../data/teenBodyExercise';
import { getTeenGuideOverview } from '../data/teenEdition';
import {
  computeYouthAdultSupplement,
  getYouthAdultQuestionLiveComment,
  isYouthOrAdultCohort,
  YOUTH_ADULT_EXERCISES,
  YOUTH_ADULT_QUESTIONS,
} from '../data/youthAdultEdition';
import {
  buildYouth7SectionChapter,
  computeYouthBookReport,
  computeYouthChapterScore,
  getPsychometricSpecForChapter,
  getYouthBandLabel,
  getYouthItemLiveComment,
  isYouthCohort,
  localizeYouthChapter,
  selectYouthWisdomForChapter,
  YOUTH_CHAPTER_MODULES,
  YOUTH_LIKERT_LABELS,
} from '../data/youthChapterRegistry';
import type { YouthWisdomChapterKey } from '../data/youthChapterRegistry';
import {
  ADULT_90_DAY_IMPLEMENTATION_INTENTIONS,
  ADULT_CHAPTER_ENRICHMENTS,
  ADULT_CLOSING_APPENDICES_MAP,
  ADULT_EXTENDED_BATTERY_MAP,
  ADULT_STANDALONE_BULLYING_MODULE,
  ADULT_SUB_COHORTS,
  buildAdult7SectionChapter,
  buildOlderAdult7SectionChapter,
  computeAdultOlderBookReport,
  computeScoreConfidenceInterval95,
  getAdultOlderSpec,
  getCohortChapterModules,
  getOlderAdult90DayPlan,
  getOlderAdultStandaloneBullyingModule,
  isAdultOrOlderCohort,
  OLDER_ADULT_CHAPTER_ENRICHMENTS,
  OLDER_ADULT_CLOSING_APPENDICES_MAP,
  OLDER_ADULT_EXTENDED_BATTERY_MAP,
  OLDER_ADULT_READING_COMFORT,
  selectUnifiedWisdomForChapter,
} from '../data/adultOlderRegistry';
import { adaptArabicForSelectedGender } from '../utils/genderPhrasing';
import type { AdultSubCohortId } from '../data/adultOlderRegistry';
import { renderYouthAdultIllustrationSvg } from '../utils/youthAdultIllustrations';
import {
  BOOK_BRANCHES,
  getBranchBookPageRange,
  getChapterBranch,
  getChapterPageRange,
  VERIFICATION_LAYER_CHAPTER_ID,
  VERIFICATION_LAYER_META,
} from '../data/chapterBranches';
import {
  COHORT_MATRIX_VERSION,
  formatDemographicsLabel,
  getAvailableChapterIdsForCohort,
  getCohortChapterRule,
} from '../data/cohortMatrix';
import {
  getAccreditationCard,
  INTERNAL_SCALE_PROTOCOL,
} from '../data/scientificAccreditation';
import { t } from '../data/uiStrings';
import {
  computeAllChaptersCompletion,
  getChapterCompletionActionLabel,
  getChapterCompletionLabel,
} from '../utils/chapterCompletion';
import { computeExtendedScoring } from '../utils/extendedScoring';
import type {
  BookBranchId,
  ChapterCompletionSummary,
  ChapterDefinition,
  ChapterScore,
  Language,
  LikertValue,
  UserDemographics,
} from '../types/platform';

type ChapterTab = 'test' | 'preview';
type YouthAdultTab = 'test' | 'analysis' | 'exercises';
type QuestionLayout = 'focus' | 'list';

interface AssessmentsViewProps {
  lang: Language;
  chapters: ChapterDefinition[];
  scores: Record<string, ChapterScore>;
  answers: Record<string, LikertValue>;
  notes: Record<string, string>;
  demographics?: UserDemographics;
  cohortMatrixVersion?: string;
  onEditDemographics?: () => void;
  chapterCompletion?: ChapterCompletionSummary;
  selectedChapterId: string | null;
  onSelectChapter: (chapterId: string | null) => void;
  onAnswer: (questionId: string, value: LikertValue) => void;
  onUpdateNote: (key: string, value: string) => void;
  onOpenBookAtChapter: (chapterNumber: number) => void;
  onGoToOrder: () => void;
}

export function AssessmentsView({
  lang,
  chapters,
  scores,
  answers,
  notes,
  demographics,
  cohortMatrixVersion,
  onEditDemographics,
  chapterCompletion,
  selectedChapterId,
  onSelectChapter,
  onAnswer,
  onUpdateNote,
  onOpenBookAtChapter,
  onGoToOrder,
}: AssessmentsViewProps) {
  const s = t(lang);
  const DirArrow = lang === 'ar' ? ArrowLeft : ArrowRight;
  const BackArrow = lang === 'ar' ? ArrowRight : ArrowLeft;
  const [filter, setFilter] = useState<'all' | 'verification' | BookBranchId>('all');
  const [activeTab, setActiveTab] = useState<ChapterTab>('test');
  const [questionLayout, setQuestionLayout] = useState<QuestionLayout>('focus');
  const [focusIdx, setFocusIdx] = useState(0);
  const [bullyingOpen, setBullyingOpen] = useState(false);
  const [bullyingTab, setBullyingTab] = useState<ChapterTab>('test');
  const [bullyingFocusIdx, setBullyingFocusIdx] = useState(0);
  const [teenBodyOpen, setTeenBodyOpen] = useState(false);
  const [teenBodyTab, setTeenBodyTab] = useState<ChapterTab>('test');
  const [teenBodyFocusIdx, setTeenBodyFocusIdx] = useState(0);
  const [youthAdultOpen, setYouthAdultOpen] = useState(false);
  const [youthAdultTab, setYouthAdultTab] = useState<YouthAdultTab>('test');
  const [youthChapterNum, setYouthChapterNum] = useState<number | null>(null);
  const [youthTab, setYouthTab] = useState<YouthAdultTab>('test');
  const [adultOlderChapterNum, setAdultOlderChapterNum] = useState<number | null>(null);
  const [adultOlderTab, setAdultOlderTab] = useState<YouthAdultTab>('test');
  const [adultSubCohort, setAdultSubCohort] = useState<AdultSubCohortId>('26_39');
  const [adultBullyingOpen, setAdultBullyingOpen] = useState(false);

  const activeChapter = selectedChapterId
    ? chapters.find((c) => c.id === selectedChapterId) ?? null
    : null;

  const activeMatrixVersion =
    cohortMatrixVersion ?? demographics?.cohortMatrixVersion ?? COHORT_MATRIX_VERSION;
  const isChild = demographics?.ageCohort === 'child';
  const isAdolescent = demographics?.ageCohort === 'adolescent';
  const isYouth = isYouthCohort(demographics?.ageCohort);
  const isAdultOrOlder = isAdultOrOlderCohort(demographics?.ageCohort);
  const isYouthOrAdult = isYouthOrAdultCohort(demographics?.ageCohort);
  const bullyingAudience = isBullyingModuleEligible(demographics?.ageCohort)
    ? demographics!.ageCohort
    : null;
  const activeLikertLabels = isChild ? CHILD_LIKERT_LABELS[lang] : s.likert;

  const extendedScoring = useMemo(
    () => computeExtendedScoring(answers, notes, demographics),
    [answers, notes, demographics],
  );

  const completionSummary = useMemo(
    () =>
      chapterCompletion ??
      computeAllChaptersCompletion(chapters, answers, demographics),
    [chapterCompletion, chapters, answers, demographics],
  );

  useEffect(() => {
    setFocusIdx(0);
  }, [selectedChapterId]);

  // Keyboard shortcuts 1–5 in focused mode for effortless calm pacing
  useEffect(() => {
    if (!activeChapter || activeTab !== 'test' || questionLayout !== 'focus') {
      return;
    }
    const q = activeChapter.questions[focusIdx];
    if (!q) return;

    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      if (e.key >= '1' && e.key <= '5') {
        const val = Number(e.key) as 1 | 2 | 3 | 4 | 5;
        onAnswer(q.id, val);
        if (focusIdx < activeChapter.questions.length - 1) {
          setTimeout(() => setFocusIdx((i) => Math.min(activeChapter.questions.length - 1, i + 1)), 180);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeChapter, activeTab, questionLayout, focusIdx, onAnswer]);

  // Standalone Bullying Supplement (independent outside Chapters 0–14, child & adolescent only)
  if (!activeChapter && bullyingOpen && bullyingAudience) {
    const bp = STANDALONE_BULLYING_PACKS[bullyingAudience];
    const bSafety = getStandaloneBullyingSafetyCard(bullyingAudience, demographics?.sex);
    const bScore = computeStandaloneBullyingScore(bullyingAudience, answers);
    const bClamped = Math.min(bp.questions.length - 1, Math.max(0, bullyingFocusIdx));
    const bFocused = bp.questions[bClamped];
    const bLikert = bullyingAudience === 'child' ? CHILD_LIKERT_LABELS[lang] : s.likert;
    const bReviewed = bScore.answeredCount + bScore.skippedCount;
    const bPct = Math.round((bReviewed / bp.questions.length) * 100);

    return (
      <div className="max-w-4xl mx-auto px-5 md:px-8 py-10 space-y-8">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setBullyingOpen(false)}
              className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-lapis transition-colors cursor-pointer"
            >
              <BackArrow className="w-4 h-4" />
              <span>
                {lang === 'ar' ? 'العودة إلى الأبواب والفصول' : 'Back to Branches & Chapters'}
              </span>
            </button>
            <span className="text-xs text-ink-subtle tabular-nums">
              {s.savedLocally} · {bReviewed}/{bp.questions.length} ({bPct}%)
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 bg-[#fbf9f5] border border-[#d9b2b8] rounded-xl p-5">
            <ChildIllustrationCard
              illustrationKey="shield_heart"
              lang={lang}
              compact
              className="shrink-0 w-full sm:w-[175px]"
            />
            <div className="space-y-2 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#8e3b46]">
                <span>{bp.book.badge[lang]}</span>
                <span>·</span>
                <span>{bSafety.nonDiagnosticBadge[lang]}</span>
              </div>
              <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1f3a3d]">
                {bp.book.title[lang]}
              </h1>
              <p className="text-xs leading-6 text-ink-muted">{bp.book.subtitle[lang]}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {bScore.subscaleOrder.map((sid) => (
                  <span
                    key={sid}
                    className="px-2 py-0.5 rounded-full bg-white border border-[#e2ddd2] text-[10.5px] font-medium text-[#1f3a3d]"
                  >
                    {bp.subscales[sid].label[lang]}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="h-1.5 w-full bg-surface rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${bPct >= 100 ? 'bg-sage' : 'bg-[#8e3b46]'}`}
              style={{ width: `${bPct}%` }}
            />
          </div>

          <div className="border-b border-rule flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setBullyingTab('test')}
                className={`py-3 text-sm border-b-2 cursor-pointer ${
                  bullyingTab === 'test'
                    ? 'border-[#8e3b46] text-[#8e3b46] font-semibold'
                    : 'border-transparent text-ink-muted hover:text-ink'
                }`}
              >
                {s.tabTest}
              </button>
              <button
                type="button"
                onClick={() => setBullyingTab('preview')}
                className={`py-3 text-sm border-b-2 cursor-pointer ${
                  bullyingTab === 'preview'
                    ? 'border-[#8e3b46] text-[#8e3b46] font-semibold'
                    : 'border-transparent text-ink-muted hover:text-ink'
                }`}
              >
                {lang === 'ar' ? 'النتيجة وبطاقة الأمان' : 'Results & Safety Card'}
              </button>
            </div>
            {bullyingTab === 'test' && (
              <div className="inline-flex items-center gap-1 p-0.5 bg-surface rounded-md border border-rule mb-2">
                <button
                  type="button"
                  onClick={() => setQuestionLayout('focus')}
                  className={`px-2.5 py-1 text-xs rounded cursor-pointer ${
                    questionLayout === 'focus' ? 'bg-card text-ink font-medium shadow-xs' : 'text-ink-muted'
                  }`}
                >
                  {lang === 'ar' ? 'تركيز سؤال' : 'Focused'}
                </button>
                <button
                  type="button"
                  onClick={() => setQuestionLayout('list')}
                  className={`px-2.5 py-1 text-xs rounded cursor-pointer ${
                    questionLayout === 'list' ? 'bg-card text-ink font-medium shadow-xs' : 'text-ink-muted'
                  }`}
                >
                  {lang === 'ar' ? 'القائمة' : 'List'}
                </button>
              </div>
            )}
          </div>
        </div>

        {bullyingTab === 'test' ? (
          questionLayout === 'focus' && bFocused ? (
            <div className="bg-card border border-rule rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-subtle tabular-nums">
                <span>
                  {lang === 'ar'
                    ? `سؤال ${bClamped + 1} من ${bp.questions.length}`
                    : `Item ${bClamped + 1} of ${bp.questions.length}`}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#eef5f1] border border-[#c9dfd3] text-[#1b6b52] font-medium">
                  {bFocused.situationTag[lang]}
                </span>
              </div>
              <p className="font-editorial text-2xl sm:text-3xl font-bold text-ink leading-relaxed">
                {bFocused.text[lang]}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
                {([1, 2, 3, 4, 5] as const).map((val) => {
                  const active = answers[bFocused.id] === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => onAnswer(bFocused.id, val)}
                      className={`min-h-[52px] px-3 py-2.5 rounded-lg border text-xs font-medium cursor-pointer flex flex-col items-center justify-center gap-1 text-center ${
                        active
                          ? 'bg-[#1f3a3d] text-white border-[#1f3a3d]'
                          : 'bg-paper text-ink-muted border-rule hover:border-[#1f3a3d] hover:text-ink'
                      }`}
                    >
                      <span className="text-[11px] opacity-75 tabular-nums">{val}</span>
                      <span>{bLikert[val - 1]}</span>
                    </button>
                  );
                })}
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => onAnswer(bFocused.id, 'skip')}
                  className="text-xs text-ink-subtle hover:text-ink cursor-pointer"
                >
                  {answers[bFocused.id] === 'skip' ? s.skippedLabel : s.skipQuestion}
                </button>
              </div>
              {(() => {
                const live = getStandaloneBullyingQuestionComment(
                  bullyingAudience,
                  bFocused.id,
                  answers[bFocused.id],
                  lang,
                );
                if (!live) return null;
                return (
                  <div className="rounded-lg bg-[#eef5f1] border border-[#c9dfd3] border-s-4 border-s-[#1b6b52] px-4 py-3 text-xs leading-6 text-[#1f3a3d]">
                    {live}
                  </div>
                );
              })()}
              <div className="pt-4 border-t border-rule flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setBullyingFocusIdx((i) => Math.max(0, i - 1))}
                  disabled={bClamped === 0}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border border-rule rounded-md text-ink-muted disabled:opacity-40 cursor-pointer"
                >
                  <BackArrow className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'السؤال السابق' : 'Previous'}</span>
                </button>
                {bClamped < bp.questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setBullyingFocusIdx((i) => Math.min(bp.questions.length - 1, i + 1))}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border border-rule-strong rounded-md text-ink cursor-pointer"
                  >
                    <span>{lang === 'ar' ? 'السؤال التالي' : 'Next Item'}</span>
                    <DirArrow className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setBullyingTab('preview')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1f3a3d] rounded-md cursor-pointer"
                  >
                    <span>{lang === 'ar' ? 'عرض النتيجة وبطاقة الأمان' : 'View Results & Safety Card'}</span>
                    <DirArrow className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {bp.questions.map((q, idx) => {
                const selected = answers[q.id];
                const live = getStandaloneBullyingQuestionComment(
                  bullyingAudience,
                  q.id,
                  selected,
                  lang,
                );
                return (
                  <div key={q.id} className="bg-card border border-rule rounded-xl p-5 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p className="text-sm font-medium text-ink leading-relaxed">
                        <span className="text-bronze font-semibold me-2 tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        {q.text[lang]}
                      </p>
                      <span className="px-2 py-0.5 rounded-full bg-[#eef5f1] border border-[#c9dfd3] text-[#1b6b52] text-[10.5px] font-medium shrink-0">
                        {q.situationTag[lang]}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                      {([1, 2, 3, 4, 5] as const).map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => onAnswer(q.id, val)}
                          className={`min-h-[42px] px-2.5 py-2 rounded-md border text-xs font-medium cursor-pointer ${
                            selected === val
                              ? 'bg-[#1f3a3d] text-white border-[#1f3a3d]'
                              : 'bg-paper text-ink-muted border-rule hover:border-[#1f3a3d]'
                          }`}
                        >
                          {bLikert[val - 1]}
                        </button>
                      ))}
                    </div>
                    {live && (
                      <div className="rounded-md bg-[#eef5f1] border border-[#c9dfd3] px-3 py-2 text-xs text-[#1f3a3d]">
                        {live}
                      </div>
                    )}
                  </div>
                );
              })}
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setBullyingTab('preview')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1f3a3d] rounded-md cursor-pointer"
                >
                  <span>{lang === 'ar' ? 'عرض النتيجة وبطاقة الأمان' : 'View Results & Safety Card'}</span>
                  <DirArrow className="w-4 h-4" />
                </button>
              </div>
            </div>
          )
        ) : (
          <div className="space-y-6">
            <div className="bg-card border border-rule rounded-xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-editorial text-2xl font-bold text-[#1f3a3d]">
                  {bScore.evaluationHeadline[lang]}
                </h2>
                <span dir="ltr" className="text-lg font-bold text-[#1b6b52] tabular-nums">
                  {bScore.overallScore100 !== null ? `${bScore.overallScore100}%` : '—'}
                </span>
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">{bScore.evaluationBody[lang]}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {bScore.subscaleOrder.map((sid) => {
                  const sub = bScore.subscales[sid];
                  const pct = sub.score100 ?? 0;
                  const barColor =
                    pct >= 67 ? 'bg-[#1b6b52]' : pct >= 34 ? 'bg-[#c9a35f]' : 'bg-[#c8643c]';
                  return (
                    <div key={sid} className="rounded-lg border border-rule bg-paper p-3 space-y-1.5">
                      <div className="flex justify-between gap-2 text-xs font-semibold text-[#1f3a3d]">
                        <span>{sub.label[lang]}</span>
                        <span dir="ltr" className="tabular-nums text-[#b88b4a]">
                          {sub.score100 !== null ? `${sub.score100}%` : '—'}
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-[#e6ebe9] overflow-hidden">
                        <div className={`h-full rounded-full ${barColor}`} style={{ width: `${pct}%` }} />
                      </div>
                      <p className="text-[11px] text-ink-muted leading-5">{sub.summary[lang]}</p>
                    </div>
                  );
                })}
              </div>
              <div className="rounded-lg bg-[#fbf4e6] border border-[#e3c995] px-4 py-2.5 text-xs text-[#543b12]">
                <strong>{lang === 'ar' ? 'ملاحظة الاتساق: ' : 'Consistency Note: '}</strong>
                {bScore.validity.note[lang]}
              </div>
              {bullyingAudience === 'adolescent' && (
                <div className="rounded-lg bg-[#f4f7f5] border border-[#d8e0dc] px-4 py-3 text-xs leading-6 text-[#1f3a3d] space-y-1">
                  <p>{getStandaloneBullyingLetters('adolescent', lang === 'ar' ? 'أنت' : 'You', demographics?.sex).openingLetter[lang]}</p>
                  <p className="font-semibold text-[#1b6b52]">
                    {getStandaloneBullyingLetters('adolescent', lang === 'ar' ? 'أنت' : 'You', demographics?.sex).companionLetter[lang]}
                  </p>
                </div>
              )}
            </div>

            <div className="rounded-xl border-2 border-[#d9b2b8] border-s-4 border-s-[#8e3b46] bg-[#fcf3f4] p-5 space-y-3 text-[#542229]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-editorial text-xl font-bold text-[#6e2731]">
                  {bSafety.title[lang]}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#d9b2b8] text-[11px] font-semibold text-[#8e3b46]">
                  {bSafety.nonDiagnosticBadge[lang]}
                </span>
              </div>
              <p className="text-xs leading-6">{bSafety.body[lang]}</p>
              <ol className="list-decimal list-inside space-y-1.5 text-xs leading-6">
                {bSafety.steps.map((st, idx) => (
                  <li key={idx}>{st[lang]}</li>
                ))}
              </ol>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <ChildIllustrationCard illustrationKey="shield_heart" lang={lang} compact />
                <ChildIllustrationCard illustrationKey="helping_hands" lang={lang} compact />
              </div>
              <p className="text-[11px] font-semibold text-[#6e2731] pt-1 border-t border-[#d9b2b8]">
                {bSafety.disclaimer[lang]}
              </p>
            </div>

            <div className="bg-card border border-rule rounded-xl p-5 space-y-3">
              <h3 className="font-editorial text-xl font-bold text-[#1f3a3d]">
                {lang === 'ar' ? 'مراجعة البنود مع تعليقات إرشادية' : 'Item-by-Item Guidance Review'}
              </h3>
              <div className="space-y-2.5">
                {bScore.itemReviews.map((r, i) => (
                  <div key={r.id} className="rounded-lg border border-rule bg-paper p-3 text-xs space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 font-semibold text-[#1f3a3d]">
                      <span>{i + 1}. {r.text[lang]}</span>
                      <span className="text-[10.5px] text-[#1b6b52] bg-[#eef5f1] border border-[#c9dfd3] rounded-full px-2 py-0.5">
                        {r.situationTag[lang]}
                      </span>
                    </div>
                    <p className="text-ink-muted leading-5">{r.comment[lang]}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Dedicated Youth Cohort Chapter Detail View (ageCohort === 'youth', Chapters 0–9)
  if (!activeChapter && isYouth && youthChapterNum !== null) {
    const mod = YOUTH_CHAPTER_MODULES.find((m) => m.chapterNumber === youthChapterNum) ?? YOUTH_CHAPTER_MODULES[0];
    const loc = localizeYouthChapter(mod, '', demographics?.sex);
    const sc = computeYouthChapterScore(mod, answers, demographics?.sex);
    const pSpec = getPsychometricSpecForChapter(mod.chapterId);
    const wisdom = selectYouthWisdomForChapter(
      mod.chapterId as YouthWisdomChapterKey,
      sc.overallScore100,
      2,
    );
    const sevenSection = buildYouth7SectionChapter(mod, sc, '', demographics?.sex);
    const done = sc.answeredCount + sc.skippedCount;
    const pct = Math.round((done / sc.totalItems) * 100);
    return (
      <div className="max-w-4xl mx-auto px-5 md:px-8 py-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setYouthChapterNum(null)}
            className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-lapis transition-colors cursor-pointer"
          >
            <BackArrow className="w-4 h-4" />
            <span>{lang === 'ar' ? 'العودة إلى فصول الشباب (0–9)' : 'Back to Youth Chapters (0–9)'}</span>
          </button>
          <span className="text-xs text-ink-subtle tabular-nums">
            {s.savedLocally} · {done}/{sc.totalItems} ({pct}%)
          </span>
        </div>

        <div className="rounded-2xl border border-[#1f3a3d]/20 bg-[#f4f7f5] p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#1b6b52]">{loc.badge[lang]}</span>
            <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#c9dfd3] text-[11px] font-semibold text-[#1f3a3d] tabular-nums">
              {sc.overallScore100 !== null ? `${sc.overallScore100}% · ${getYouthBandLabel(sc.overallLevel, lang)}` : getYouthBandLabel('unanswered', lang)}
            </span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1f3a3d]">{loc.title[lang]}</h1>
          <p className="text-xs leading-6 text-ink-muted">{loc.openingLetter[lang]}</p>
          {loc.sensitiveNotice && (
            <div className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-950">
              {loc.sensitiveNotice[lang]}
            </div>
          )}
          <div className="flex flex-wrap gap-2 pt-1">
            {(['test', 'analysis', 'exercises'] as YouthAdultTab[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setYouthTab(tab)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-medium cursor-pointer border ${
                  youthTab === tab
                    ? 'bg-[#1f3a3d] text-white border-[#1f3a3d]'
                    : 'bg-white text-ink border-rule hover:border-lapis'
                }`}
              >
                {tab === 'test'
                  ? lang === 'ar' ? `الاختبار (${sc.totalItems} بنود · 0–4)` : `Assessment (${sc.totalItems} items · 0–4)`
                  : tab === 'analysis'
                    ? lang === 'ar' ? 'النتائج والاتساق' : 'Results & Consistency'
                    : lang === 'ar' ? 'التمارين والقصة' : 'Exercises & Story'}
              </button>
            ))}
          </div>
        </div>

        {youthTab === 'test' && (
          <div className="space-y-3">
            {mod.questions.map((q, idx) => {
              const val = answers[q.id];
              const live = getYouthItemLiveComment(mod, q.id, val, lang, demographics?.sex);
              return (
                <div key={q.id} className="bg-card border border-rule rounded-xl p-4 space-y-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-ink">{idx + 1}. {q.text[lang]}</span>
                    <span className="text-[10.5px] px-2 py-0.5 rounded-full bg-surface border border-rule text-ink-muted">
                      {q.situationTag[lang]}{q.reverse ? (lang === 'ar' ? ' · عكسي' : ' · Reverse') : ''}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {YOUTH_LIKERT_LABELS.map((opt) => {
                      const storedVal = (opt.value + 1) as 1 | 2 | 3 | 4 | 5;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => onAnswer(q.id, storedVal)}
                          className={`px-3 py-1.5 rounded-md text-[11px] border cursor-pointer ${
                            val === storedVal
                              ? 'bg-[#1f3a3d] text-white border-[#1f3a3d]'
                              : 'bg-paper text-ink border-rule hover:border-lapis'
                          }`}
                        >
                          {opt.value} · {opt.label[lang]}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() => onAnswer(q.id, 'skip')}
                      className={`px-3 py-1.5 rounded-md text-[11px] border cursor-pointer ${
                        val === 'skip'
                          ? 'bg-amber-100 text-amber-900 border-amber-400'
                          : 'bg-paper text-ink-muted border-rule'
                      }`}
                    >
                      {s.skipQuestion}
                    </button>
                  </div>
                  {live && (
                    <p className="text-xs leading-5 text-[#1b6b52] bg-[#f4f7f5] border border-[#d8e0dc] rounded-lg px-3 py-2">
                      {live}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {youthTab === 'analysis' && (
          <div className="space-y-4">
            <div className="bg-card border border-rule rounded-xl p-5 space-y-3">
              <h2 className="font-editorial text-xl font-bold text-[#1f3a3d]">{sc.evaluationHeadline[lang]}</h2>
              <p className="text-xs leading-6 text-ink-muted">{sc.evaluationBody[lang]}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {sc.subscaleOrder.map((sid) => {
                  const sub = sc.subscales[sid];
                  const barPct = sub.score100 ?? 0;
                  return (
                    <div key={sid} className="rounded-lg border border-rule bg-paper p-3 space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#1f3a3d]">
                        <span>{sub.label[lang]}</span>
                        <span dir="ltr" className="tabular-nums text-[#b88b4a]">{sub.score100 !== null ? `${sub.score100}%` : '—'}</span>
                      </div>
                      <div className="h-2 rounded-full bg-[#e6ebe9] overflow-hidden">
                        <div className={`h-full rounded-full ${barPct >= 67 ? 'bg-[#1b6b52]' : barPct >= 34 ? 'bg-[#c9a35f]' : 'bg-[#c8643c]'}`} style={{ width: `${barPct}%` }} />
                      </div>
                      <p className="text-[11px] text-ink-muted leading-5">{sub.summary[lang]}</p>
                    </div>
                  );
                })}
              </div>
              <div className="rounded-lg bg-surface border border-rule px-3.5 py-2.5 text-xs space-y-1">
                <div><strong>{lang === 'ar' ? 'مؤشر الاتساق: ' : 'Consistency Check: '}</strong>{sc.consistencyScore100 !== null ? `${sc.consistencyScore100}%` : '—'}</div>
                <div className="text-ink-muted">{sc.consistencyNote[lang]}</div>
              </div>
              {pSpec && (
                <div className="rounded-lg border border-[#d8e0dc] bg-[#f4f7f5] px-3.5 py-3 text-[11px] leading-5 text-[#1f3a3d] space-y-1">
                  <div className="font-bold text-[#1b6b52]">
                    {lang === 'ar' ? `المرجع العلمي (${pSpec.instrumentCode})` : `Scientific Reference (${pSpec.instrumentCode})`}
                  </div>
                  {pSpec.constructFramingNote && (
                    <p className="font-medium text-[#1f3a3d]">{pSpec.constructFramingNote[lang]}</p>
                  )}
                  {pSpec.reliabilitySummary && (
                    <p className="text-ink-muted">{pSpec.reliabilitySummary[lang]}</p>
                  )}
                  <p>{pSpec.descriptiveBandsMean1to5.disclaimer[lang]}</p>
                  <p className="text-ink-muted">{pSpec.arabicValidationStudies[0]?.notes[lang]}</p>
                  <p className="text-[10.5px] text-ink-subtle">{pSpec.license.commercialActionNote[lang]}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {youthTab === 'exercises' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {loc.exercises.map((ex) => (
                <div key={ex.id} className="bg-card border border-rule rounded-xl p-4 space-y-2.5 text-xs">
                  <div className="w-full" dangerouslySetInnerHTML={{ __html: renderYouthAdultIllustrationSvg(ex.illustrationKey, lang) }} />
                  <div className="font-bold text-[#1f3a3d] text-sm">{ex.title[lang]}</div>
                  <div className="text-[11px] text-[#b88b4a] font-semibold">{ex.duration[lang]}</div>
                  <p className="text-ink-muted leading-5">{ex.goal[lang]}</p>
                  <ol className="list-decimal list-inside space-y-1 text-ink leading-5">
                    {ex.steps.map((st, idx) => <li key={idx}>{st[lang]}</li>)}
                  </ol>
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-rule bg-paper p-4 space-y-1.5 text-xs">
              <strong className="text-sm text-[#1f3a3d]">{loc.story.title[lang]}</strong>
              <p className="text-ink-muted leading-6">{loc.story.body[lang]}</p>
              <p className="font-semibold text-[#1b6b52]">{loc.story.moral[lang]}</p>
            </div>
            <div className="rounded-xl border border-[#d8e0dc] bg-[#f4f7f5] p-4 space-y-2.5 text-xs">
              <div className="font-bold text-[#1b6b52]">
                {lang === 'ar' ? 'إثراء إرشادي ومقتطفات مختارة لهذا الفصل' : 'Curated Reflection & Matched Wisdom'}
              </div>
              <blockquote className="font-editorial text-sm italic text-[#1f3a3d] leading-6 border-s-2 border-[#b88b4a] ps-3">
                “{wisdom.pack.quote[lang]}”
              </blockquote>
              <p className="text-ink leading-6">{wisdom.pack.shortLetter[lang]}</p>
              <p className="text-ink-muted leading-5">
                <strong className="text-[#1f3a3d]">
                  {lang === 'ar' ? 'نصيحة عملية: ' : 'Practical Tip: '}
                </strong>
                {wisdom.pack.practicalTip[lang]}
              </p>
              {wisdom.matchedQuotes.length > 0 && (
                <div className="pt-2 border-t border-[#d8e0dc] space-y-1.5">
                  {wisdom.matchedQuotes.map((entry) => (
                    <div key={entry.id} className="text-[11px] leading-5 text-ink-muted">
                      <strong className="text-[#1f3a3d]">{entry.attribution[lang]}: </strong>
                      <span>{entry.text[lang]}</span>
                    </div>
                  ))}
                </div>
              )}
              <div className="pt-2 border-t border-[#d8e0dc] space-y-2">
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#1f3a3d]">
                  <span>{lang === 'ar' ? 'الهيكل السباعي للفصل (20 صفحة)' : '7-Section Chapter Structure (20 Pages)'}</span>
                  <span dir="ltr" className="tabular-nums text-[#b88b4a]">1+2+3+3+3+4+4</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {sevenSection.sections.map((sec) => (
                    <div key={sec.key} className="rounded-lg bg-white/80 border border-[#d8e0dc] px-2.5 py-1.5 text-[11px]">
                      <div className="flex items-center justify-between gap-2 font-semibold text-[#1f3a3d]">
                        <span>{sec.sectionNumber}. {sec.title[lang]}</span>
                        <span className="text-[10px] text-ink-subtle tabular-nums">
                          {lang === 'ar' ? `${sec.pageCount} ص` : `${sec.pageCount} p`}
                        </span>
                      </div>
                      {sec.reflectivePrompt && sec.sectionNumber === 7 && (
                        <p className="mt-1 text-[10.5px] leading-4 text-[#1b6b52]">
                          <strong>{lang === 'ar' ? 'سؤال التأمل: ' : 'Reflection: '}</strong>
                          {sec.reflectivePrompt[lang]}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
                {sevenSection.supportGuidePage && (
                  <p className="text-[10.5px] font-medium text-[#b88b4a]">
                    {lang === 'ar'
                      ? `ملاحظة أمان: يتضمّن هذا الفصل إحالة إلى دليل الدعم المختص (ص ${sevenSection.supportGuidePage}).`
                      : `Safety note: This chapter links to the Licensed Support Guide (p. ${sevenSection.supportGuidePage}).`}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Dedicated Adult (26–59) & Older Adult (60+) Chapter Detail View (Chapters 0–9)
  if (!activeChapter && isAdultOrOlder && demographics && isAdultOrOlderCohort(demographics.ageCohort) && adultOlderChapterNum !== null) {
    const cohortId = demographics.ageCohort;
    const isOlder = cohortId === 'older_adult';
    const cohortModules = getCohortChapterModules(cohortId);
    const mod = cohortModules.find((m) => m.chapterNumber === adultOlderChapterNum) ?? cohortModules[0];
    const loc = localizeYouthChapter(mod, '', demographics.sex);
    const sc = computeYouthChapterScore(mod, answers, demographics.sex);
    const pSpec = getAdultOlderSpec(cohortId, mod.chapterId);
    const ci95 = computeScoreConfidenceInterval95(
      sc.overallScore100,
      pSpec?.referenceReliabilityAlpha ?? 0.82,
    );
    const done = sc.answeredCount + sc.skippedCount;
    const pct = Math.round((done / sc.totalItems) * 100);
    return (
      <div className="max-w-4xl mx-auto px-5 md:px-8 py-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setAdultOlderChapterNum(null)}
            className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-lapis transition-colors cursor-pointer"
          >
            <BackArrow className="w-4 h-4" />
            <span>
              {lang === 'ar'
                ? `العودة إلى فصول ${isOlder ? 'كبار السن (60+)' : 'الراشدين (26–59)'} (0–9)`
                : `Back to ${isOlder ? 'Older Adult (60+)' : 'Adult (26–59)'} Chapters (0–9)`}
            </span>
          </button>
          <span className="text-xs text-ink-subtle tabular-nums">
            {s.savedLocally} · {done}/{sc.totalItems} ({pct}%)
          </span>
        </div>

        <div className="rounded-2xl border border-[#1f3a3d]/20 bg-[#f4f7f5] p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#1b6b52]">{loc.badge[lang]}</span>
            <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#c9dfd3] text-[11px] font-semibold text-[#1f3a3d] tabular-nums">
              {sc.overallScore100 !== null
                ? `${sc.overallScore100}%${ci95 ? ` · 95% CI [${ci95.lower}–${ci95.upper}]` : ''} · ${getYouthBandLabel(sc.overallLevel, lang)}`
                : getYouthBandLabel('unanswered', lang)}
            </span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1f3a3d]">{loc.title[lang]}</h1>
          <p className="text-xs leading-6 text-ink-muted">{loc.openingLetter[lang]}</p>
          {loc.sensitiveNotice && (
            <div className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-950">
              {loc.sensitiveNotice[lang]}
            </div>
          )}
          <div className="flex flex-wrap gap-2 pt-1">
            {(['test', 'analysis', 'exercises'] as YouthAdultTab[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setAdultOlderTab(tab)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-medium cursor-pointer border ${
                  adultOlderTab === tab
                    ? 'bg-[#1f3a3d] text-white border-[#1f3a3d]'
                    : 'bg-white text-ink border-rule hover:border-lapis'
                }`}
              >
                {tab === 'test'
                  ? lang === 'ar' ? `الاختبار (${sc.totalItems} بنود · 0–4)` : `Assessment (${sc.totalItems} items · 0–4)`
                  : tab === 'analysis'
                    ? lang === 'ar' ? 'النتائج وفترة الثقة 95%' : 'Results & 95% CI'
                    : lang === 'ar' ? 'التمارين والقصة' : 'Exercises & Story'}
              </button>
            ))}
          </div>
        </div>

        {adultOlderTab === 'test' && (
          <div className="space-y-3">
            {mod.questions.map((q, idx) => {
              const val = answers[q.id];
              const live = getYouthItemLiveComment(mod, q.id, val, lang, demographics.sex);
              return (
                <div key={q.id} className="bg-card border border-rule rounded-xl p-4 space-y-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-ink">{idx + 1}. {q.text[lang]}</span>
                    <span className="text-[10.5px] px-2 py-0.5 rounded-full bg-surface border border-rule text-ink-muted">
                      {q.situationTag[lang]}{q.reverse ? (lang === 'ar' ? ' · عكسي' : ' · Reverse') : ''}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {YOUTH_LIKERT_LABELS.map((opt) => {
                      const storedVal = (opt.value + 1) as 1 | 2 | 3 | 4 | 5;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => onAnswer(q.id, storedVal)}
                          className={`px-3 py-1.5 rounded-md text-[11px] border cursor-pointer ${
                            val === storedVal
                              ? 'bg-[#1f3a3d] text-white border-[#1f3a3d]'
                              : 'bg-paper text-ink border-rule hover:border-lapis'
                          }`}
                        >
                          {opt.value} · {opt.label[lang]}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() => onAnswer(q.id, 'skip')}
                      className={`px-3 py-1.5 rounded-md text-[11px] border cursor-pointer ${
                        val === 'skip'
                          ? 'bg-amber-100 text-amber-900 border-amber-400'
                          : 'bg-paper text-ink-muted border-rule'
                      }`}
                    >
                      {s.skipQuestion}
                    </button>
                  </div>
                  {live && (
                    <p className="text-xs leading-5 text-[#1b6b52] bg-[#f4f7f5] border border-[#d8e0dc] rounded-lg px-3 py-2">
                      {live}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {adultOlderTab === 'analysis' && (
          <div className="space-y-4">
            <div className="bg-card border border-rule rounded-xl p-5 space-y-3">
              <h2 className="font-editorial text-xl font-bold text-[#1f3a3d]">{sc.evaluationHeadline[lang]}</h2>
              <p className="text-xs leading-6 text-ink-muted">{sc.evaluationBody[lang]}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {sc.subscaleOrder.map((sid) => {
                  const sub = sc.subscales[sid];
                  const barPct = sub.score100 ?? 0;
                  return (
                    <div key={sid} className="rounded-lg border border-rule bg-paper p-3 space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#1f3a3d]">
                        <span>{sub.label[lang]}</span>
                        <span dir="ltr" className="tabular-nums text-[#b88b4a]">{sub.score100 !== null ? `${sub.score100}%` : '—'}</span>
                      </div>
                      <div className="h-2 rounded-full bg-[#e6ebe9] overflow-hidden">
                        <div className={`h-full rounded-full ${barPct >= 67 ? 'bg-[#1b6b52]' : barPct >= 34 ? 'bg-[#c9a35f]' : 'bg-[#c8643c]'}`} style={{ width: `${barPct}%` }} />
                      </div>
                      <p className="text-[11px] text-ink-muted leading-5">{sub.summary[lang]}</p>
                    </div>
                  );
                })}
              </div>
              <div className="rounded-lg bg-surface border border-rule px-3.5 py-2.5 text-xs space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span><strong>{lang === 'ar' ? 'مؤشر الاتساق: ' : 'Consistency Check: '}</strong>{sc.consistencyScore100 !== null ? `${sc.consistencyScore100}%` : '—'}</span>
                  {ci95 && (
                    <span dir="ltr" className="tabular-nums text-[#1b6b52] font-semibold">
                      95% CI [{ci95.lower}–{ci95.upper}] · SEM {ci95.sem}
                    </span>
                  )}
                </div>
                <div className="text-ink-muted">{sc.consistencyNote[lang]}</div>
              </div>
              {pSpec && (
                <div className="rounded-lg border border-[#d8e0dc] bg-[#f4f7f5] px-3.5 py-3 text-[11px] leading-5 text-[#1f3a3d] space-y-1">
                  <div className="font-bold text-[#1b6b52]">
                    {lang === 'ar'
                      ? `المرجع العلمي المحكم (${pSpec.instrumentCode}) — ${pSpec.reportedAlpha}`
                      : `Peer-Reviewed Reference (${pSpec.instrumentCode}) — ${pSpec.reportedAlpha}`}
                  </div>
                  <p className="font-medium text-[#1f3a3d]">{pSpec.fullName[lang]}</p>
                  <p className="text-ink-muted">{pSpec.primaryCitation}{pSpec.doi ? ` · DOI: ${pSpec.doi}` : ''}</p>
                  <p className="text-ink-muted">{pSpec.scoringRuleSummary[lang]}</p>
                  <p>{pSpec.nonDiagnosticDisclaimer[lang]}</p>
                  <p className="text-[10.5px] text-ink-subtle">{pSpec.licenseNote[lang]}</p>
                  {pSpec.supportGuidePage && (
                    <p className="text-[10.5px] font-semibold text-[#b88b4a]">
                      {lang === 'ar'
                        ? `ملاحظة أمان: يتضمّن هذا الفصل إحالة إلى دليل الدعم المختص (ص ${pSpec.supportGuidePage}).`
                        : `Safety note: This chapter links to the Licensed Support Guide (p. ${pSpec.supportGuidePage}).`}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {adultOlderTab === 'exercises' && (() => {
          const adultEnrich = !isOlder ? ADULT_CHAPTER_ENRICHMENTS[mod.chapterId] : undefined;
          const olderEnrich = isOlder ? OLDER_ADULT_CHAPTER_ENRICHMENTS[mod.chapterId] : undefined;
          const allExercises = adultEnrich
            ? [...loc.exercises, adultEnrich.thirdExercise]
            : olderEnrich
              ? [...loc.exercises, olderEnrich.thirdExercise(demographics.sex)]
              : loc.exercises;
          const sevenSection = !isOlder
            ? buildAdult7SectionChapter(mod.chapterId, '', demographics.sex)
            : buildOlderAdult7SectionChapter(mod.chapterId, '', demographics.sex);
          const noMergeRule = adultEnrich?.noMergeRule ?? olderEnrich?.noMergeRule;
          const featuredQuote = adultEnrich?.featuredQuote ?? olderEnrich?.featuredQuote ?? loc.openingThought;
          const shortLetterText = adultEnrich
            ? adultEnrich.shortLetter('', demographics.sex)
            : olderEnrich
              ? olderEnrich.shortLetter('', demographics.sex)
              : loc.companionLetter;
          const practicalTipText = adultEnrich
            ? adultEnrich.practicalTip
            : olderEnrich
              ? olderEnrich.practicalTip(demographics.sex)
              : null;
          const reflectivePromptText = adultEnrich
            ? adultEnrich.reflectivePrompt
            : olderEnrich
              ? olderEnrich.reflectivePrompt(demographics.sex)
              : null;
          const supportGuidePage = adultEnrich?.supportGuidePage ?? olderEnrich?.supportGuidePage ?? null;
          const unifiedQuotes = selectUnifiedWisdomForChapter(
            mod.chapterId as YouthWisdomChapterKey,
            sc.overallScore100 ?? null,
            2,
          ).matchedQuotes;
          const proseSizeClass = isOlder ? 'text-[15px] leading-[1.85]' : 'text-xs leading-6';
          const genderBadgeLabel =
            demographics.sex === 'female'
              ? { ar: 'صياغة مخصّصة: أنثى', en: 'Tailored: Female' }
              : demographics.sex === 'male'
                ? { ar: 'صياغة مخصّصة: ذكر', en: 'Tailored: Male' }
                : { ar: 'صياغة محايدة (غير محدد)', en: 'Neutral phrasing' };
          return (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                {isOlder && (
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#c9dfd3] bg-[#f4f7f5] px-3 py-1.5 text-[#1b6b52] font-medium">
                    {OLDER_ADULT_READING_COMFORT.note(demographics.sex)[lang]}
                  </span>
                )}
                <span className="inline-flex items-center rounded-lg border border-rule bg-paper px-2.5 py-1 text-ink-muted font-medium">
                  {genderBadgeLabel[lang]}
                </span>
              </div>
              {olderEnrich?.instrumentRef && (
                <div className="rounded-xl border border-rule bg-paper px-4 py-2 text-xs text-ink-muted leading-5">
                  <strong className="text-[#1f3a3d]">
                    {lang === 'ar' ? 'المرجع العلمي (+60): ' : 'Scientific Ref (60+): '}
                  </strong>
                  {olderEnrich.instrumentRef[lang]}
                </div>
              )}
              {noMergeRule && (
                <div className={`rounded-xl border border-[#c9dfd3] bg-[#f4f7f5] px-4 py-2.5 text-[#1f3a3d] ${isOlder ? 'text-sm leading-7' : 'text-xs leading-5'}`}>
                  <strong className="text-[#1b6b52]">
                    {lang === 'ar' ? 'ضابط الدقة العلمية (عدم الدمج): ' : 'Scientific Precision (No-Merge Rule): '}
                  </strong>
                  {noMergeRule[lang]}
                </div>
              )}
              {adultEnrich?.subCohortNote && (
                <div className="rounded-xl border border-rule bg-paper px-4 py-2.5 text-xs text-ink-muted leading-5">
                  <strong className="text-[#1f3a3d]">
                    {ADULT_SUB_COHORTS[adultSubCohort].label[lang]}: 
                  </strong>
                  {adultEnrich.subCohortNote[adultSubCohort][lang]}
                </div>
              )}
              {supportGuidePage && (
                <div className="rounded-xl border border-[#d9b2b8] bg-[#fcf3f4] px-4 py-2.5 text-xs text-[#6e2731] leading-6">
                  {lang === 'ar'
                    ? `تأطير استكشافي آمن غير تشخيصي — يرتبط هذا الفصل مباشرةً بدليل الدعم المختص (ص ${supportGuidePage}).`
                    : `Safe non-diagnostic exploratory framing — this chapter links directly to the Licensed Support Guide (p. ${supportGuidePage}).`}
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {allExercises.map((ex) => (
                  <div key={ex.id} className={`bg-card border border-rule rounded-xl p-4 space-y-2.5 ${isOlder ? 'text-sm' : 'text-xs'}`}>
                    <div className="w-full" dangerouslySetInnerHTML={{ __html: renderYouthAdultIllustrationSvg(ex.illustrationKey, lang) }} />
                    <div className={`font-bold text-[#1f3a3d] ${isOlder ? 'text-base' : 'text-sm'}`}>{ex.title[lang]}</div>
                    <div className="text-[11px] text-[#b88b4a] font-semibold">{ex.duration[lang]}</div>
                    <p className={`text-ink-muted ${isOlder ? 'leading-7' : 'leading-5'}`}>{ex.goal[lang]}</p>
                    <ol className={`list-decimal list-inside space-y-1 text-ink ${isOlder ? 'leading-7' : 'leading-5'}`}>
                      {ex.steps.map((st, idx) => <li key={idx}>{st[lang]}</li>)}
                    </ol>
                  </div>
                ))}
              </div>
              <div className={`rounded-xl border border-rule bg-paper p-4 space-y-1.5 ${isOlder ? 'text-[15px]' : 'text-xs'}`}>
                <strong className={`${isOlder ? 'text-base' : 'text-sm'} text-[#1f3a3d]`}>{loc.story.title[lang]}</strong>
                <p className={`text-ink-muted ${isOlder ? 'leading-8' : 'leading-6'}`}>{loc.story.body[lang]}</p>
                <p className="font-semibold text-[#1b6b52]">{loc.story.moral[lang]}</p>
              </div>
              <div className={`rounded-xl border border-[#d8e0dc] bg-[#f4f7f5] p-4 space-y-3 ${isOlder ? 'text-[15px]' : 'text-xs'}`}>
                <blockquote className={`font-editorial italic text-[#1f3a3d] border-s-2 border-[#b88b4a] ps-3 ${isOlder ? 'text-base leading-8' : 'text-sm leading-6'}`}>
                  “{featuredQuote[lang]}”
                </blockquote>
                <p className={`text-ink ${proseSizeClass}`}>
                  {shortLetterText[lang]}
                </p>
                {practicalTipText && (
                  <p className={`text-ink-muted ${isOlder ? 'leading-7' : 'leading-5'}`}>
                    <strong className="text-[#1f3a3d]">{lang === 'ar' ? 'نصيحة عملية: ' : 'Practical Tip: '}</strong>
                    {lang === 'ar'
                      ? adaptArabicForSelectedGender(practicalTipText.ar, demographics.sex)
                      : practicalTipText.en}
                  </p>
                )}
                {reflectivePromptText && (
                  <p className={`text-[#1b6b52] font-medium ${isOlder ? 'leading-7' : 'leading-5'}`}>
                    <strong>{lang === 'ar' ? 'سؤال التأمل: ' : 'Reflective Prompt: '}</strong>
                    {lang === 'ar'
                      ? adaptArabicForSelectedGender(reflectivePromptText.ar, demographics.sex)
                      : reflectivePromptText.en}
                  </p>
                )}
                {unifiedQuotes.length > 0 && (
                  <div className="pt-2 border-t border-[#d8e0dc] space-y-2">
                    <div className="text-[11px] font-bold text-[#1f3a3d]">
                      {lang === 'ar'
                        ? 'مختارات من بنك الأقوال والقواعد النفسية الموحّد (64 بنداً)'
                        : 'Selected from the Unified 64-Item Wisdom & Principles Bank'}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {unifiedQuotes.map((q) => (
                        <div
                          key={q.id}
                          className={`rounded-lg bg-white/85 border border-[#d8e0dc] px-3 py-2 space-y-1 ${isOlder ? 'text-sm leading-7' : 'text-[11px]'}`}
                        >
                          <p className="text-ink">“{q.text[lang]}”</p>
                          <div className="text-[10.5px] font-semibold text-[#b88b4a]">
                            — {q.attribution[lang]}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {sevenSection && (
                  <div className="pt-2 border-t border-[#d8e0dc] space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#1f3a3d]">
                      <span>{lang === 'ar' ? 'الهيكل السباعي للفصل (20 صفحة)' : '7-Section Chapter Structure (20 Pages)'}</span>
                      <span dir="ltr" className="tabular-nums text-[#b88b4a]">1+2+3+3+3+4+4</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {sevenSection.sections.map((sec) => (
                        <div key={sec.sectionNumber} className="rounded-lg bg-white/80 border border-[#d8e0dc] px-2.5 py-1.5 text-[11px]">
                          <div className="flex items-center justify-between gap-2 font-semibold text-[#1f3a3d]">
                            <span>{sec.sectionNumber}. {sec.title[lang]}</span>
                            <span className="text-[10px] text-ink-subtle tabular-nums">
                              {lang === 'ar' ? `${sec.pageCount} ص` : `${sec.pageCount} p`}
                            </span>
                          </div>
                          <div className="text-[10px] text-ink-muted mt-0.5">{sec.contentFocus[lang]}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })()}
      </div>
    );
  }

  // Dedicated Additive Young Adult & Adult Supplement (Chapters 1–9 remain untouched)
  if (!activeChapter && youthAdultOpen && isYouthOrAdult && demographics && isYouthOrAdultCohort(demographics.ageCohort)) {
    const extMap = {
      EC: extendedScoring.axes.EC?.norm_score_0_100 ?? extendedScoring.axes.EC?.raw_score_0_100 ?? null,
      EM: extendedScoring.axes.EM?.norm_score_0_100 ?? extendedScoring.axes.EM?.raw_score_0_100 ?? null,
      PR: extendedScoring.axes.PR?.norm_score_0_100 ?? extendedScoring.axes.PR?.raw_score_0_100 ?? null,
      TS: extendedScoring.axes.TS?.norm_score_0_100 ?? extendedScoring.axes.TS?.raw_score_0_100 ?? null,
      AB: extendedScoring.axes.AB?.norm_score_0_100 ?? extendedScoring.axes.AB?.raw_score_0_100 ?? null,
      DS: extendedScoring.axes.DS?.norm_score_0_100 ?? extendedScoring.axes.DS?.raw_score_0_100 ?? null,
    };
    const ya = computeYouthAdultSupplement({
      cohort: demographics.ageCohort,
      answers,
      displayName: lang === 'ar' ? '' : '',
      sex: demographics.sex,
      validitySummary: extendedScoring.validitySummary,
      extendedAxisScores: extMap,
    });
    const yaDone = ya.answeredCount + ya.skippedCount;
    const yaPct = Math.round((yaDone / ya.totalItems) * 100);
    return (
      <div className="max-w-4xl mx-auto px-5 md:px-8 py-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setYouthAdultOpen(false)}
            className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-lapis transition-colors cursor-pointer"
          >
            <BackArrow className="w-4 h-4" />
            <span>{lang === 'ar' ? 'العودة إلى الأبواب والفصول' : 'Back to Branches & Chapters'}</span>
          </button>
          <span className="text-xs text-ink-subtle tabular-nums">
            {s.savedLocally} · {yaDone}/{ya.totalItems} ({yaPct}%)
          </span>
        </div>

        <div className="rounded-2xl border border-[#1f3a3d]/20 bg-[#f4f7f5] p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#1b6b52]">
              {lang === 'ar' ? 'ملحق الشباب والراشدين التكميلي (0–4)' : 'Young Adult & Adult Additive Supplement (0–4)'}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#c9dfd3] text-[11px] font-semibold text-[#1f3a3d]">
              {ya.chapter0Status.label[lang]}
            </span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1f3a3d]">
            {lang === 'ar'
              ? 'المسار الأول، الحدود الرقمية، القرارات المالية، والمرونة المبكرة'
              : 'Early Career, Digital Boundaries, First Money Choices & Resilience'}
          </h1>
          <p className="text-xs leading-6 text-ink-muted">{ya.openingLetter[lang]}</p>
          <div className="flex flex-wrap gap-2 pt-1">
            {(['test', 'analysis', 'exercises'] as YouthAdultTab[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setYouthAdultTab(tab)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-medium cursor-pointer border ${
                  youthAdultTab === tab
                    ? 'bg-[#1f3a3d] text-white border-[#1f3a3d]'
                    : 'bg-white text-ink border-rule hover:border-lapis'
                }`}
              >
                {tab === 'test'
                  ? lang === 'ar' ? 'الاختبار (16 بنداً)' : 'Assessment (16 items)'
                  : tab === 'analysis'
                    ? lang === 'ar' ? 'النتائج ونقاط القوة' : 'Results & Strengths'
                    : lang === 'ar' ? 'التمارين وبطاقة الأمان' : 'Exercises & Safety Card'}
              </button>
            ))}
          </div>
        </div>

        {youthAdultTab === 'test' && (
          <div className="space-y-3">
            {YOUTH_ADULT_QUESTIONS.map((q, idx) => {
              const val = answers[q.id];
              const live = getYouthAdultQuestionLiveComment(q.id, val, lang, demographics.sex);
              return (
                <div key={q.id} className="bg-card border border-rule rounded-xl p-4 space-y-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-ink">{idx + 1}. {q.text[lang]}</span>
                    <span className="text-[10.5px] px-2 py-0.5 rounded-full bg-surface border border-rule text-ink-muted">
                      {q.situationTag[lang]}{q.reverse ? (lang === 'ar' ? ' · عكسي' : ' · Reverse') : ''}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {([1, 2, 3, 4, 5] as const).map((scoreVal) => (
                      <button
                        key={scoreVal}
                        type="button"
                        onClick={() => onAnswer(q.id, scoreVal)}
                        className={`px-3 py-1.5 rounded-md text-[11px] border cursor-pointer ${
                          val === scoreVal
                            ? 'bg-[#1f3a3d] text-white border-[#1f3a3d]'
                            : 'bg-paper text-ink border-rule hover:border-lapis'
                        }`}
                      >
                        {scoreVal - 1} · {s.likert[scoreVal - 1]}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => onAnswer(q.id, 'skip')}
                      className={`px-3 py-1.5 rounded-md text-[11px] border cursor-pointer ${
                        val === 'skip'
                          ? 'bg-amber-100 text-amber-900 border-amber-400'
                          : 'bg-paper text-ink-muted border-rule'
                      }`}
                    >
                      {s.skipQuestion}
                    </button>
                  </div>
                  {live && (
                    <p className="text-xs leading-5 text-[#1b6b52] bg-[#f4f7f5] border border-[#d8e0dc] rounded-lg px-3 py-2">
                      {live}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {youthAdultTab === 'analysis' && (
          <div className="space-y-4">
            <div className="bg-card border border-rule rounded-xl p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-editorial text-xl font-bold text-[#1f3a3d]">
                  {lang === 'ar' ? 'نتائج المحاور الأربعة (0–100)' : 'Four Pillars Results (0–100)'}
                </h2>
                <span dir="ltr" className="tabular-nums font-bold text-[#b88b4a]">
                  {ya.overallScore100 !== null ? `${ya.overallScore100}%` : '—'}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {ya.pillarOrder.map((pid) => {
                  const p = ya.pillars[pid];
                  const pct = p.score100 ?? 0;
                  return (
                    <div key={pid} className="rounded-lg border border-rule bg-paper p-3 space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#1f3a3d]">
                        <span>{p.label[lang]}</span>
                        <span dir="ltr" className="tabular-nums text-[#b88b4a]">{p.score100 !== null ? `${p.score100}%` : '—'}</span>
                      </div>
                      <div className="h-2 rounded-full bg-[#e6ebe9] overflow-hidden">
                        <div className={`h-full rounded-full ${pct >= 67 ? 'bg-[#1b6b52]' : pct >= 34 ? 'bg-[#c9a35f]' : 'bg-[#c8643c]'}`} style={{ width: `${pct}%` }} />
                      </div>
                      <p className="text-[11px] text-ink-muted leading-5">{p.summary[lang]}</p>
                    </div>
                  );
                })}
              </div>
              <p className="text-xs text-[#1b6b52] font-medium">{ya.companionLetter[lang]}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="rounded-lg bg-[#f4f7f5] border border-[#d8e0dc] p-3 space-y-1">
                  <div className="font-bold text-[#1b6b52]">{lang === 'ar' ? 'أعلى 3 نقاط قوة' : 'Top 3 Strengths'}</div>
                  {ya.top3Strengths.length > 0 ? ya.top3Strengths.map((st) => (
                    <div key={st.id}>{st.label[lang]} — <span dir="ltr">{st.score100}%</span></div>
                  )) : <div className="text-ink-muted">—</div>}
                </div>
                <div className="rounded-lg bg-[#fbf4e6] border border-[#e3c995] p-3 space-y-1">
                  <div className="font-bold text-[#7a5211]">{lang === 'ar' ? 'أبرز أولويات النمو' : 'Growth Priorities'}</div>
                  {ya.growthPriorities.length > 0 ? ya.growthPriorities.map((st) => (
                    <div key={st.id}>{st.label[lang]} — <span dir="ltr">{st.score100}%</span></div>
                  )) : <div className="text-ink-muted">—</div>}
                </div>
              </div>
              <div className="rounded-lg bg-surface border border-rule px-3.5 py-2.5 text-xs space-y-1">
                <div><strong>{lang === 'ar' ? 'حالة الفصل 0: ' : 'Chapter 0 Status: '}</strong>{ya.chapter0Status.label[lang]}</div>
                <div className="text-ink-muted">{ya.chapter0Status.note[lang]}</div>
                <div className="text-ink-muted"><strong>{lang === 'ar' ? 'مؤشر الاتساق: ' : 'Consistency: '}</strong>{ya.consistencyNote[lang]}</div>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                {ya.extendedAxesSnapshot.map((ax) => (
                  <span key={ax.axisId} className="px-2.5 py-1 rounded-md bg-white border border-rule tabular-nums">
                    <strong>{ax.axisId}</strong>: {ax.score100 !== null ? `${ax.score100}%` : '—'}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {youthAdultTab === 'exercises' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {YOUTH_ADULT_EXERCISES.map((ex) => (
                <div key={ex.id} className="bg-card border border-rule rounded-xl p-4 space-y-2.5 text-xs">
                  <div
                    className="w-full"
                    dangerouslySetInnerHTML={{
                      __html: renderYouthAdultIllustrationSvg(ex.illustrationKey, lang),
                    }}
                  />
                  <div className="font-bold text-[#1f3a3d] text-sm">{ex.title[lang]}</div>
                  <div className="text-[11px] text-[#b88b4a] font-semibold">{ex.duration[lang]}</div>
                  <p className="text-ink-muted leading-5">{ex.goal[lang]}</p>
                  <ol className="list-decimal list-inside space-y-1 text-ink leading-5">
                    {ex.steps.map((st, idx) => <li key={idx}>{st[lang]}</li>)}
                  </ol>
                </div>
              ))}
            </div>
            <div className="rounded-xl border-2 border-[#d9b2b8] border-s-4 border-s-[#8e3b46] bg-[#fcf3f4] p-5 space-y-2 text-xs text-[#542229]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <strong className="text-sm text-[#6e2731]">{ya.bullyingSupplement.title[lang]}</strong>
                <span className="px-2 py-0.5 rounded-full bg-white border border-[#d9b2b8] text-[10.5px] font-semibold text-[#8e3b46]">
                  {ya.bullyingSupplement.nonDiagnosticBadge[lang]}
                </span>
              </div>
              <p className="leading-6">{ya.bullyingSupplement.body[lang]}</p>
              <ol className="list-decimal list-inside space-y-1 leading-5">
                {ya.bullyingSupplement.steps.map((st, idx) => <li key={idx}>{st[lang]}</li>)}
              </ol>
              <p className="text-[11px] font-semibold text-[#6e2731] border-t border-[#d9b2b8] pt-2">
                {ya.bullyingSupplement.disclaimer[lang]}
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Dedicated Adolescent Body Changes, Physical Flaws & Exercise-as-Lifestyle Axis
  if (!activeChapter && teenBodyOpen && isAdolescent) {
    const tbScore = computeTeenBodyExerciseScore(answers, demographics?.sex);
    const tbCopy = getTeenBodyBookCopy(demographics?.sex);
    const tbClamped = Math.min(TEEN_BODY_QUESTIONS.length - 1, Math.max(0, teenBodyFocusIdx));
    const tbFocused = TEEN_BODY_QUESTIONS[tbClamped];
    const tbReviewed = tbScore.answeredCount + tbScore.skippedCount;
    const tbPct = Math.round((tbReviewed / TEEN_BODY_QUESTIONS.length) * 100);
    const readerLabel = lang === 'ar' ? 'أنت' : 'You';

    return (
      <div className="max-w-4xl mx-auto px-5 md:px-8 py-10 space-y-8">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setTeenBodyOpen(false)}
              className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-lapis transition-colors cursor-pointer"
            >
              <BackArrow className="w-4 h-4" />
              <span>{lang === 'ar' ? 'العودة إلى قائمة الفصول' : 'Back to Chapters'}</span>
            </button>
            <span className="text-xs font-semibold text-[#1b6b52] tabular-nums">
              {tbReviewed}/{TEEN_BODY_QUESTIONS.length} ({tbPct}%)
            </span>
          </div>

          <div className="rounded-2xl border border-[#1f3a3d]/20 bg-[#f4f7f5] p-5 flex flex-col sm:flex-row sm:items-center gap-4">
            <TeenIllustrationCard
              illustrationKey="teen_body_balance"
              lang={lang}
              compact
              className="w-full sm:w-[175px] shrink-0"
            />
            <div className="space-y-1.5 min-w-0">
              <div className="text-xs font-semibold text-[#c8643c]">
                {tbCopy.badge[lang]} · {tbCopy.genderExamples.addressBadge[lang]}
              </div>
              <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1f3a3d]">
                {tbCopy.title[lang]}
              </h1>
              <p className="text-xs leading-6 text-[#3e4c4e]">
                {tbCopy.openingLetter(readerLabel)[lang]}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-3">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setTeenBodyTab('test')}
                className={`px-4 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
                  teenBodyTab === 'test'
                    ? 'bg-[#1f3a3d] text-white'
                    : 'bg-surface border border-rule text-ink-muted'
                }`}
              >
                {lang === 'ar' ? 'الاستبيان (١٢ بنداً)' : 'Assessment (12 Items)'}
              </button>
              <button
                type="button"
                onClick={() => setTeenBodyTab('preview')}
                className={`px-4 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
                  teenBodyTab === 'preview'
                    ? 'bg-[#1f3a3d] text-white'
                    : 'bg-surface border border-rule text-ink-muted'
                }`}
              >
                {lang === 'ar' ? 'النتائج والتمارين العملية' : 'Results & Practical Tools'}
              </button>
            </div>
            {teenBodyTab === 'test' && (
              <div className="flex gap-1.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setQuestionLayout('focus')}
                  className={`px-2.5 py-1 rounded border cursor-pointer ${
                    questionLayout === 'focus'
                      ? 'bg-lapis-soft border-lapis text-lapis font-semibold'
                      : 'bg-card border-rule text-ink-muted'
                  }`}
                >
                  {lang === 'ar' ? 'بطاقة واحدة' : 'Focus Card'}
                </button>
                <button
                  type="button"
                  onClick={() => setQuestionLayout('list')}
                  className={`px-2.5 py-1 rounded border cursor-pointer ${
                    questionLayout === 'list'
                      ? 'bg-lapis-soft border-lapis text-lapis font-semibold'
                      : 'bg-card border-rule text-ink-muted'
                  }`}
                >
                  {lang === 'ar' ? 'كل الأسئلة' : 'Full List'}
                </button>
              </div>
            )}
          </div>
        </div>

        {teenBodyTab === 'test' ? (
          questionLayout === 'focus' ? (
            <div className="bg-card border border-rule rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between text-xs text-ink-muted">
                <span className="font-semibold text-[#1b6b52]">{tbFocused.situationTag[lang]}</span>
                <span className="tabular-nums">{tbClamped + 1} / {TEEN_BODY_QUESTIONS.length}</span>
              </div>
              <p className="font-editorial text-xl sm:text-2xl text-ink leading-relaxed">
                {tbFocused.text[lang]}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                {([1, 2, 3, 4, 5] as const).map((v) => {
                  const selected = answers[tbFocused.id] === v;
                  return (
                    <button
                      key={v}
                      type="button"
                      onClick={() => onAnswer(tbFocused.id, v)}
                      className={`px-3 py-2.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors ${
                        selected
                          ? 'bg-[#1f3a3d] text-white border-[#1f3a3d]'
                          : 'bg-paper border-rule text-ink hover:border-[#1f3a3d]'
                      }`}
                    >
                      <span className="block font-bold tabular-nums">{v}</span>
                      <span className="block text-[10.5px] opacity-90">{s.likert[v - 1]}</span>
                    </button>
                  );
                })}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onAnswer(tbFocused.id, 'skip')}
                  className="text-xs text-ink-muted hover:text-ink underline cursor-pointer"
                >
                  {lang === 'ar' ? 'تخطّي هذا البند' : 'Skip this item'}
                </button>
                {getTeenBodyQuestionComment(tbFocused.id, answers[tbFocused.id], lang, demographics?.sex) && (
                  <p className="text-xs text-[#1b6b52] bg-[#eef5f1] border border-[#c9dfd3] rounded-lg px-3 py-2 max-w-md">
                    {getTeenBodyQuestionComment(tbFocused.id, answers[tbFocused.id], lang, demographics?.sex)}
                  </p>
                )}
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-rule">
                <button
                  type="button"
                  disabled={tbClamped === 0}
                  onClick={() => setTeenBodyFocusIdx((i) => Math.max(0, i - 1))}
                  className="px-4 py-2 rounded-md border border-rule text-xs disabled:opacity-40 cursor-pointer"
                >
                  {lang === 'ar' ? 'السابق' : 'Previous'}
                </button>
                {tbClamped < TEEN_BODY_QUESTIONS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setTeenBodyFocusIdx((i) => Math.min(TEEN_BODY_QUESTIONS.length - 1, i + 1))}
                    className="px-4 py-2 rounded-md bg-[#1f3a3d] text-white text-xs font-medium cursor-pointer"
                  >
                    {lang === 'ar' ? 'التالي' : 'Next'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setTeenBodyTab('preview')}
                    className="px-4 py-2 rounded-md bg-[#1b6b52] text-white text-xs font-medium cursor-pointer"
                  >
                    {lang === 'ar' ? 'عرض النتائج والتمارين' : 'View Results & Tools'}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {TEEN_BODY_QUESTIONS.map((q, i) => {
                const live = getTeenBodyQuestionComment(q.id, answers[q.id], lang, demographics?.sex);
                return (
                  <div key={q.id} className="bg-card border border-rule rounded-xl p-4 space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-medium text-ink">
                        <strong className="text-[#1f3a3d] me-1">{i + 1}.</strong>
                        {q.text[lang]}
                      </p>
                      <span className="text-[10.5px] text-[#1b6b52] bg-[#eef5f1] border border-[#c9dfd3] rounded-full px-2 py-0.5">
                        {q.situationTag[lang]}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-6 gap-1.5">
                      {([1, 2, 3, 4, 5] as const).map((v) => (
                        <button
                          key={v}
                          type="button"
                          onClick={() => onAnswer(q.id, v)}
                          className={`px-2 py-1.5 rounded border text-[11px] cursor-pointer ${
                            answers[q.id] === v
                              ? 'bg-[#1f3a3d] text-white border-[#1f3a3d]'
                              : 'bg-paper border-rule text-ink'
                          }`}
                        >
                          {v} · {s.likert[v - 1]}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => onAnswer(q.id, 'skip')}
                        className={`px-2 py-1.5 rounded border text-[11px] cursor-pointer ${
                          answers[q.id] === 'skip'
                            ? 'bg-surface border-ink text-ink font-semibold'
                            : 'bg-paper border-rule text-ink-muted'
                        }`}
                      >
                        {lang === 'ar' ? 'تخطّي' : 'Skip'}
                      </button>
                    </div>
                    {live && <p className="text-xs text-[#1b6b52]">{live}</p>}
                  </div>
                );
              })}
            </div>
          )
        ) : (
          <div className="space-y-6">
            <div className="bg-card border border-rule rounded-2xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-editorial text-2xl font-bold text-[#1f3a3d]">
                  {tbScore.evaluationHeadline[lang]}
                </h2>
                <span dir="ltr" className="text-lg font-bold text-[#1b6b52] tabular-nums">
                  {tbScore.overallScore100 !== null ? `${tbScore.overallScore100}%` : '—'}
                </span>
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">{tbScore.evaluationBody[lang]}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {tbScore.subscaleOrder.map((sid) => {
                  const sub = tbScore.subscales[sid];
                  const pct = sub.score100 ?? 0;
                  const barColor =
                    pct >= 67 ? 'bg-[#1b6b52]' : pct >= 34 ? 'bg-[#c9a35f]' : 'bg-[#c8643c]';
                  return (
                    <div key={sid} className="rounded-lg border border-rule bg-paper p-3 space-y-1.5">
                      <div className="flex justify-between gap-2 text-xs font-semibold text-[#1f3a3d]">
                        <span>{sub.label[lang]}</span>
                        <span dir="ltr" className="tabular-nums text-[#b88b4a]">
                          {sub.score100 !== null ? `${sub.score100}%` : '—'}
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-[#e6ebe9] overflow-hidden">
                        <div className={`h-full rounded-full ${barColor}`} style={{ width: `${pct}%` }} />
                      </div>
                      <p className="text-[11px] text-ink-muted leading-5">{sub.summary[lang]}</p>
                    </div>
                  );
                })}
              </div>
              <div className="rounded-lg bg-[#fbf4e6] border border-[#e3c995] px-4 py-2.5 text-xs text-[#543b12]">
                <strong>{lang === 'ar' ? 'ملاحظة الاتساق: ' : 'Consistency Note: '}</strong>
                {tbScore.validity.note[lang]}
              </div>
              <div className="rounded-lg bg-[#f4f7f5] border border-[#d8e0dc] px-4 py-3 text-xs text-[#1f3a3d] space-y-1.5">
                <div className="font-bold">{tbCopy.genderExamples.addressBadge[lang]}</div>
                <p>{tbCopy.genderExamples.bodyChangesContext[lang]}</p>
                <p>{tbCopy.genderExamples.exerciseContext[lang]}</p>
              </div>
            </div>

            <div className="space-y-4">
              {TEEN_BODY_PRACTICAL_EXERCISES.map((ex) => (
                <div
                  key={ex.id}
                  className="rounded-2xl border border-rule bg-card p-5 space-y-3 print-avoid-break break-inside-avoid"
                >
                  <div className="flex flex-col sm:flex-row gap-4 items-start">
                    <TeenIllustrationCard
                      illustrationKey={ex.illustrationKey}
                      lang={lang}
                      compact
                      className="w-full sm:w-[170px] shrink-0"
                    />
                    <div className="space-y-1.5 flex-1">
                      <div className="text-[11px] font-semibold text-[#c8643c]">{ex.duration[lang]}</div>
                      <h3 className="font-editorial text-xl font-bold text-[#1f3a3d]">{ex.title[lang]}</h3>
                      <p className="text-xs text-ink-muted leading-6">{ex.goal[lang]}</p>
                      <ol className="list-decimal list-inside text-xs text-ink space-y-1 pt-1">
                        {ex.steps.map((st, idx) => (
                          <li key={idx}>{st[lang]}</li>
                        ))}
                      </ol>
                    </div>
                  </div>
                  {ex.scheduleTemplate && (
                    <div className="overflow-x-auto border border-rule rounded-lg">
                      <table className="w-full text-xs border-collapse">
                        <thead>
                          <tr className="bg-[#1f3a3d] text-white">
                            <th className="px-3 py-2 text-start">{lang === 'ar' ? 'اليوم' : 'Day'}</th>
                            <th className="px-3 py-2 text-start">{lang === 'ar' ? 'النشاط المقترح' : 'Suggested Movement'}</th>
                            <th className="px-3 py-2 text-start">{lang === 'ar' ? 'المدة' : 'Time'}</th>
                            <th className="px-3 py-2 text-start">{lang === 'ar' ? 'الوتيرة' : 'Intensity'}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {ex.scheduleTemplate.map((row, idx) => (
                            <tr key={idx} className="border-t border-rule bg-paper/60">
                              <td className="px-3 py-2 font-semibold text-[#1f3a3d]">{row.day[lang]}</td>
                              <td className="px-3 py-2 text-ink">{row.suggestedType[lang]}</td>
                              <td className="px-3 py-2 text-[#b88b4a] font-semibold">{row.duration[lang]}</td>
                              <td className="px-3 py-2 text-ink-muted">{row.intensity[lang]}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  <p className="text-xs text-[#1b6b52] font-medium pt-1 border-t border-dashed border-rule">
                    {ex.writePrompt[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (!activeChapter) {
    const verificationChapter =
      chapters.find((c) => c.id === VERIFICATION_LAYER_CHAPTER_ID) ?? null;
    const bookChapters = chapters.filter((c) => c.group !== 'extended');
    const bookCompletedCount = bookChapters.filter(
      (c) => completionSummary.byChapterId[c.id]?.status === 'completed',
    ).length;
    const bookInProgressCount = bookChapters.filter(
      (c) => completionSummary.byChapterId[c.id]?.status === 'in_progress',
    ).length;
    const bookIntroOnlyCount = bookChapters.filter(
      (c) =>
        (completionSummary.byChapterId[c.id]?.status ?? 'intro_only') ===
        'intro_only',
    ).length;

    const showVerification = filter === 'all' || filter === 'verification';
    const visibleBranches =
      filter === 'all'
        ? BOOK_BRANCHES
        : filter === 'verification'
          ? []
          : BOOK_BRANCHES.filter((b) => b.id === filter);

    const renderChapterCard = (ch: ChapterDefinition) => {
      const rule = getCohortChapterRule(demographics, ch.id, ch.questions.length);
      const isRestricted = rule.availability === 'restricted';
      const isAdapted = rule.availability === 'adapted';
      const childMod = isChild ? getChildModuleByChapterId(ch.id) : null;
      const childPack = isChild ? getChildChapterPack(ch.id) : null;
      const displayTitle = childMod
        ? childMod.book.title[lang]
        : childPack
          ? childPack.friendlyTitle[lang]
          : rule.altTitle
            ? rule.altTitle[lang]
            : ch.title[lang];
      const displaySubtitle = childMod ? childMod.book.subtitle[lang] : ch.subtitle[lang];
      const info = completionSummary.byChapterId[ch.id] ?? {
        chapterId: ch.id,
        status: 'intro_only' as const,
        availability: rule.availability,
        cohortRestricted: isRestricted,
        minRequiredItems: rule.minRequiredItems,
        answeredCount: 0,
        skippedCount: 0,
        reviewedCount: 0,
        totalQuestions: ch.questions.length,
        completionPercent: 0,
      };
      const isComplete = !isRestricted && info.status === 'completed';
      const isInProgress = !isRestricted && info.status === 'in_progress';
      const isBookChapter = ch.group !== 'extended';
      const pageRange = isBookChapter ? getChapterPageRange(ch.number) : null;
      const statusLabel = isRestricted
        ? lang === 'ar'
          ? 'مقيّد للفئة'
          : 'Restricted'
        : getChapterCompletionLabel(info.status, lang);
      const badgeClass = isRestricted
        ? 'bg-rose-soft text-rose-ink border-rose-ink/25'
        : isComplete
          ? 'bg-sage-soft text-sage border-sage/30'
          : isInProgress
            ? 'bg-bronze-soft text-bronze border-bronze/35'
            : 'bg-surface text-ink-muted border-rule';
      const requiredTarget =
        rule.minRequiredItems > 0 ? rule.minRequiredItems : ch.questions.length;

      return (
        <div
          key={ch.id}
          className={`bg-card border rounded-xl p-6 flex flex-col justify-between gap-5 ${
            isRestricted
              ? 'border-rose-ink/20 bg-surface/50'
              : isComplete
                ? 'border-sage/35'
                : isInProgress
                  ? 'border-bronze/35'
                  : 'border-rule'
          }`}
        >
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-subtle tabular-nums">
              <span>
                {ch.id === VERIFICATION_LAYER_CHAPTER_ID
                  ? lang === 'ar'
                    ? 'الفصل 0 · طبقة التحقّق والصدق'
                    : 'Ch. 0 · Validity Layer'
                  : ch.group === 'extended'
                    ? lang === 'ar'
                      ? `محور موسّع · ${ch.subscales[0]?.id ?? ch.number}`
                      : `Extended Axis · ${ch.subscales[0]?.id ?? ch.number}`
                    : lang === 'ar'
                      ? `الفصل ${ch.number} · ص ${pageRange?.start}–${pageRange?.end}`
                      : `Chapter ${ch.number} · pp. ${pageRange?.start}–${pageRange?.end}`}
              </span>
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-medium shrink-0 ${badgeClass}`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isRestricted
                      ? 'bg-rose-ink'
                      : isComplete
                        ? 'bg-sage'
                        : isInProgress
                          ? 'bg-bronze'
                          : 'bg-ink-subtle/60'
                  }`}
                  aria-hidden="true"
                />
                <span>{statusLabel}</span>
                {!isRestricted && info.reviewedCount > 0 && (
                  <span dir="ltr" className="bidi-ltr opacity-85">
                    · {info.reviewedCount}/{requiredTarget}
                    {isInProgress ? ` (${info.completionPercent}%)` : ''}
                  </span>
                )}
              </span>
            </div>
            <h3 className="font-editorial text-2xl font-bold text-ink">
              {displayTitle}
            </h3>
            <p className="text-sm leading-relaxed text-ink-muted">
              {displaySubtitle}
            </p>
            {isAdapted && rule.altNote && (
              <p className="text-[11px] leading-relaxed text-lapis bg-lapis-soft/60 border border-lapis/20 rounded-md px-2.5 py-1.5">
                {rule.altNote[lang]}
              </p>
            )}
            {isRestricted && rule.altNote && (
              <p className="text-[11px] leading-relaxed text-rose-ink bg-rose-soft/70 border border-rose-ink/20 rounded-md px-2.5 py-1.5">
                {rule.altNote[lang]}
              </p>
            )}
            {!isRestricted && info.status === 'intro_only' && isBookChapter && (
              <p className="text-[11px] leading-relaxed text-ink-subtle">
                {lang === 'ar'
                  ? 'سيظهر هذا الفصل داخل الكتاب والـ PDF بصيغة قراءة تمهيدية استرشادية حتى تُكمل اختباره.'
                  : 'Appears in the book & PDF as introductory reading until its test is completed.'}
              </p>
            )}
            <div className="h-1.5 w-full bg-surface rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  isRestricted
                    ? 'bg-rose-ink/35'
                    : isComplete
                      ? 'bg-sage'
                      : isInProgress
                        ? 'bg-bronze'
                        : 'bg-lapis'
                }`}
                style={{ width: `${isRestricted ? 0 : info.completionPercent}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-3 border-t border-rule">
            {isRestricted ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-ink">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>
                  {lang === 'ar' ? 'محمي لهذه الفئة العمرية' : 'Protected for this cohort'}
                </span>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onSelectChapter(ch.id);
                  setActiveTab('test');
                }}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-lapis hover:text-lapis-hover whitespace-nowrap cursor-pointer"
              >
                <span>{getChapterCompletionActionLabel(info.status, lang)}</span>
                <DirArrow className="w-4 h-4" />
              </button>
            )}
            <span className="text-xs text-ink-subtle tabular-nums">
              {isRestricted
                ? lang === 'ar'
                  ? 'اختياري'
                  : 'N/A'
                : requiredTarget < ch.questions.length
                  ? `${info.reviewedCount}/${requiredTarget} (${lang === 'ar' ? 'أدنى' : 'min'})`
                  : `${info.reviewedCount}/${info.totalQuestions} ${lang === 'ar' ? 'بند' : 'items'}`}
            </span>
          </div>
        </div>
      );
    };

    return (
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-12 space-y-10">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="text-xs font-medium text-bronze tabular-nums">
                {lang === 'ar'
                  ? `4 أبواب · ${completionSummary.completedCount} / ${completionSummary.totalChapters} فصول مكتملة · الحفظ تلقائي على جهازك`
                  : `4 Branches · ${completionSummary.completedCount} / ${completionSummary.totalChapters} chapters completed · Saved locally`}
              </div>
              <h1 className="font-editorial text-4xl font-bold text-ink">
                {lang === 'ar' ? 'الأبواب والفصول' : 'Branches & Chapters'}
              </h1>
              <p className="text-sm leading-relaxed text-ink-muted">
                {lang === 'ar'
                  ? 'اختر أي فصل لفتح اختباره المخصّص؛ تُحفَظ إجاباتك خطوة بخطوة على جهازك وتُحدَّث بيانات الفصل تلقائياً داخل كتابك الشخصي (200 صفحة).'
                  : 'Select any chapter to open its dedicated test. Responses auto-save step by step on your device and immediately update that chapter inside your 200-page book.'}
              </p>
            </div>
          </div>

          {/* Demographics & Reference Norm Context Bar */}
          <div className="bg-surface border border-rule rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-ink">
              <SlidersHorizontal className="w-4 h-4 text-lapis shrink-0" />
              {demographics ? (
                <span>
                  <strong className="text-lapis">
                    {lang === 'ar' ? 'المعيار المرجعي النشط: ' : 'Active Reference Norm: '}
                  </strong>
                  {formatDemographicsLabel(demographics, lang)}{' '}
                  <span className="text-ink-subtle tabular-nums">
                    ({activeMatrixVersion})
                  </span>
                </span>
              ) : (
                <span className="text-ink-muted">
                  {lang === 'ar'
                    ? 'لم تُضبط الفئة العمرية والمعيار المرجعي بعد — يُستخدم المعيار العام مؤقتاً.'
                    : 'Age cohort and reference norm not yet configured — using general default.'}
                </span>
              )}
            </div>
            {onEditDemographics && (
              <button
                type="button"
                onClick={onEditDemographics}
                className="px-3 py-1.5 rounded-md bg-card border border-rule-strong text-xs font-medium text-lapis hover:border-lapis cursor-pointer whitespace-nowrap"
              >
                {demographics
                  ? lang === 'ar'
                    ? 'تعديل الفئة والعمر'
                    : 'Edit Cohort & Age'
                  : lang === 'ar'
                    ? 'ضبط بوابة ما قبل الاختبار'
                    : 'Open Demographics Gate'}
              </button>
            )}
          </div>

          {(isChild || isAdolescent) && (
            <ParentalSupervisionBanner lang={lang} />
          )}

          {isChild && (
            <div className="bg-[#fbf9f5] border border-[#c9a35f]/45 border-s-4 border-s-[#1b6b52] rounded-xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center gap-4">
              <ChildIllustrationCard
                illustrationKey="compass_star"
                lang={lang}
                compact
                className="shrink-0 w-full md:w-[190px]"
              />
              <div className="space-y-1.5 text-xs leading-6 text-ink min-w-0">
                <div className="font-bold text-[#1f3a3d] text-sm">
                  {CHILD_GUARDIAN_NOTE.title[lang]}
                </div>
                <p className="text-ink-muted">{CHILD_GUARDIAN_NOTE.body[lang]}</p>
                <p className="font-medium text-[#1b6b52]">
                  {CHILD_GUARDIAN_NOTE.reassurance[lang]}
                </p>
                <div className="pt-1 flex flex-wrap gap-1.5">
                  {getAvailableChapterIdsForCohort('child').map((cid) => {
                    const found = chapters.find((c) => c.id === cid);
                    if (!found) return null;
                    const cp = getChildChapterPack(cid);
                    return (
                      <button
                        key={cid}
                        type="button"
                        onClick={() => onSelectChapter(cid)}
                        className="px-2.5 py-1 rounded-md bg-white border border-[#e2ddd2] text-[11px] font-medium text-[#1f3a3d] hover:border-[#1f3a3d] cursor-pointer"
                      >
                        {cp ? cp.badge[lang] : found.title[lang]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {isAdolescent && (() => {
            const teenGuide = getTeenGuideOverview(lang, demographics?.sex);
            return (
              <div className="bg-[#f4f7f5] border border-[#1f3a3d]/20 border-s-4 border-s-[#1b6b52] rounded-xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center gap-4">
                <TeenIllustrationCard
                  illustrationKey="teen_identity_compass"
                  lang={lang}
                  compact
                  className="shrink-0 w-full md:w-[190px]"
                />
                <div className="space-y-2 text-xs leading-6 text-ink min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-[#1f3a3d] text-sm">{teenGuide.title}</span>
                    <span className="px-2 py-0.5 rounded-full bg-white border border-[#c9dfd3] text-[#1b6b52] text-[10.5px] font-semibold">
                      {teenGuide.badge}
                    </span>
                  </div>
                  <p className="text-ink-muted">{teenGuide.intro}</p>
                  <p className="text-[11px] text-[#1b6b52] font-medium">
                    {lang === 'ar'
                      ? `الفصول المكيّفة: ${TEEN_CHAPTER_MODULES.length} فصلاً (0–14) · محور الجسد والرياضة · ملحق مناهضة التنمر المستقل`
                      : `Adapted Modules: ${TEEN_CHAPTER_MODULES.length} chapters (0–14) · Body & Movement Axis · Standalone Bullying Supplement`}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        setTeenBodyOpen(true);
                        setTeenBodyTab('test');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-3 py-1.5 rounded-md bg-[#1f3a3d] text-white text-[11px] font-medium hover:bg-[#162b2e] cursor-pointer"
                    >
                      {lang === 'ar'
                        ? 'محور الجسد والرياضة'
                        : 'Body & Movement Axis'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBullyingOpen(true);
                        setBullyingTab('test');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-3 py-1.5 rounded-md bg-white border border-[#d9b2b8] text-[#6e2731] text-[11px] font-medium hover:border-[#8e3b46] cursor-pointer"
                    >
                      {lang === 'ar'
                        ? 'ملحق مناهضة التنمر'
                        : 'Bullying Prevention Supplement'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Chapter Completion Summary Strip (synced with BookView & PdfPreviewModal) */}
          <div className="bg-card border border-rule rounded-xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 text-xs tabular-nums">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sage-soft border border-sage/30 text-sage font-medium">
                <span className="w-2 h-2 rounded-full bg-sage" aria-hidden="true" />
                {lang === 'ar'
                  ? `مكتمل: ${bookCompletedCount} / ${bookChapters.length}`
                  : `Completed: ${bookCompletedCount} / ${bookChapters.length}`}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bronze-soft border border-bronze/35 text-bronze font-medium">
                <span className="w-2 h-2 rounded-full bg-bronze" aria-hidden="true" />
                {lang === 'ar'
                  ? `قيد الإجابة: ${bookInProgressCount}`
                  : `In Progress: ${bookInProgressCount}`}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-rule text-ink-muted font-medium">
                <span className="w-2 h-2 rounded-full bg-ink-subtle/60" aria-hidden="true" />
                {lang === 'ar'
                  ? `قراءة تمهيدية: ${bookIntroOnlyCount}`
                  : `Intro Reading: ${bookIntroOnlyCount}`}
              </span>
            </div>
            <p className="text-xs text-ink-muted leading-relaxed lg:max-w-md">
              {lang === 'ar'
                ? 'الفصول المكتملة تُعرَض في الكتاب والـ PDF بتحليل شخصي كامل لإجاباتك؛ أما الفصول غير المجاب عنها فتُدرَج كـ «قراءة تمهيدية» حتى تكمل اختبارها.'
                : 'Completed chapters render with personalized analysis inside the book & PDF; unanswered chapters appear as introductory reading until completed.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-surface rounded-lg border border-rule self-start">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                filter === 'all'
                  ? 'bg-card text-ink shadow-xs'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              {lang === 'ar' ? 'الكل (4 أبواب + التحقّق)' : 'All (4 Branches + Ch. 0)'}
            </button>
            <button
              type="button"
              onClick={() => setFilter('verification')}
              className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                filter === 'verification'
                  ? 'bg-card text-ink shadow-xs'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              {lang === 'ar' ? 'الفصل 0: التحقّق' : 'Ch. 0: Validity'}
            </button>
            {BOOK_BRANCHES.map((branch) => (
              <button
                key={branch.id}
                type="button"
                onClick={() => setFilter(branch.id)}
                className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  filter === branch.id
                    ? 'bg-card text-ink shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {branch.shortLabel[lang]}
              </button>
            ))}
          </div>
        </div>

        {(filter === 'all' || filter === 'branch-1-architecture') && (
          <details className="bg-card border border-rule rounded-xl px-5 py-3.5 text-xs leading-6 text-ink-muted">
            <summary className="cursor-pointer font-semibold text-lapis select-none">
              {INTERNAL_SCALE_PROTOCOL.title[lang]} —{' '}
              <span className="font-normal text-ink-muted">
                {lang === 'ar'
                  ? 'مقياس ليكرت (1–5 + تخطي)، العكس (6−X)، وبوابة الأمان (الفصول 1–9 والبطارية الموسّعة)'
                  : 'Likert (1–5 + Skip), Reverse (6−X) & Safety Gate (Chapters 1–9 & Extended Battery)'}
              </span>
            </summary>
            <div className="pt-3 mt-3 border-t border-rule space-y-2">
              <p className="text-ink">{INTERNAL_SCALE_PROTOCOL.likertRule[lang]}</p>
              <p>{INTERNAL_SCALE_PROTOCOL.reverseRule[lang]}</p>
              <p>{INTERNAL_SCALE_PROTOCOL.safetyGateRule[lang]}</p>
              <p className="text-bronze">{INTERNAL_SCALE_PROTOCOL.licensingRule[lang]}</p>
            </div>
          </details>
        )}

        {/* Verification Layer (Chapter 0) */}
        {showVerification && verificationChapter && (
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-rule pb-3">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-bronze">
                  {isChild
                    ? CHILD_GUARDIAN_NOTE.chapter0Title[lang]
                    : VERIFICATION_LAYER_META.label[lang]}
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink">
                  {isChild
                    ? CHILD_GUARDIAN_NOTE.chapter0Title[lang]
                    : VERIFICATION_LAYER_META.title[lang]}
                </h2>
                <p className="text-xs leading-relaxed text-ink-muted max-w-2xl">
                  {isChild
                    ? CHILD_GUARDIAN_NOTE.chapter0Body[lang]
                    : VERIFICATION_LAYER_META.description[lang]}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 space-y-3">
                {renderChapterCard(verificationChapter)}
                {extendedScoring.validitySummary &&
                  extendedScoring.validitySummary.answeredCount > 0 && (
                    <div
                      className={`rounded-xl border p-4 space-y-2.5 text-xs ${
                        extendedScoring.validitySummary.readingAlert.triggered
                          ? 'border-amber-600/35 bg-[#fbf4e6] text-[#543b12]'
                          : 'border-sage/30 bg-sage-soft/50 text-ink'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 font-semibold">
                        <span className="inline-flex items-center gap-1.5">
                          <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                          {extendedScoring.validitySummary.readingAlert.title[lang]}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 tabular-nums text-[11px]">
                        {(
                          [
                            'surface_honesty',
                            'internal_consistency',
                            'defensive_perfectionism',
                          ] as const
                        ).map((subId) => {
                          const sub = extendedScoring.validitySummary!.subscales[subId];
                          return (
                            <div
                              key={subId}
                              className="rounded-md bg-card/85 border border-rule px-2 py-1.5"
                            >
                              <div className="text-[10px] text-ink-muted truncate">
                                {sub.label[lang]}
                              </div>
                              <div className="font-bold text-ink">
                                {sub.score100 !== null ? `${sub.score100}/100` : '—'}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <p className="text-[11px] leading-relaxed">
                        {extendedScoring.validitySummary.readingAlert.message[lang]}
                      </p>
                    </div>
                  )}
              </div>
              <div className="lg:col-span-7 bg-card border border-rule rounded-xl p-6 space-y-4">
                <div className="space-y-1 border-b border-rule pb-3">
                  <div className="text-xs font-medium text-bronze">
                    {lang === 'ar'
                      ? 'أسئلة نصية قصيرة اختيارية (OE-1 إلى OE-3)'
                      : 'Optional Short-Text Narrative Layer (OE-1 to OE-3)'}
                  </div>
                  <h3 className="font-editorial text-xl font-bold text-ink">
                    {lang === 'ar'
                      ? 'بصمتك السردية الخاصة داخل الكتاب'
                      : 'Your Personal Narrative Fingerprint'}
                  </h3>
                  <p className="text-xs leading-relaxed text-ink-muted">
                    {lang === 'ar'
                      ? 'تُحفظ محلياً فقط لتخصيص كتابك، وتخضع تلقائياً لبوابة الأمان قبل التضمين.'
                      : 'Saved strictly locally to personalize your book, and screened by the Safety Gate.'}
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-3.5">
                  {OE_QUESTIONS.map((oe) => (
                    <div key={oe.id} className="space-y-1">
                      <label
                        htmlFor={`oe-${oe.id}`}
                        className="flex items-center justify-between gap-2 text-xs font-medium text-ink"
                      >
                        <span>
                          <span className="text-bronze font-semibold me-1.5">{oe.id}</span>
                          {oe.prompt[lang]}
                        </span>
                        <span className="text-ink-subtle shrink-0">{oe.label[lang]}</span>
                      </label>
                      <textarea
                        id={`oe-${oe.id}`}
                        rows={2}
                        maxLength={500}
                        value={notes[oe.id] ?? ''}
                        onChange={(e) => onUpdateNote(oe.id, e.target.value)}
                        placeholder={oe.placeholder[lang]}
                        className="w-full rounded-md border border-rule bg-paper px-3 py-2 text-xs text-ink placeholder:text-ink-subtle focus:border-lapis focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* The 4 Branches & Their Approved Chapters */}
        {visibleBranches.map((branch) => {
          const branchChapters = branch.chapterIds
            .map((id) => chapters.find((c) => c.id === id))
            .filter((c): c is ChapterDefinition => Boolean(c));
          const branchDone = branchChapters.filter(
            (c) => (scores[c.id]?.completionPercent ?? 0) >= 100,
          ).length;
          const branchPct =
            branchChapters.length > 0
              ? Math.round(
                  branchChapters.reduce(
                    (sum, c) => sum + (scores[c.id]?.completionPercent ?? 0),
                    0,
                  ) / branchChapters.length,
                )
              : 0;
          const range = getBranchBookPageRange(branch);

          return (
            <section key={branch.id} className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-rule pb-3.5">
                <div className="space-y-1 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-bronze tabular-nums">
                    <span>{branch.shortLabel[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{branch.subtitle[lang]}</span>
                    {range && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>
                          {lang === 'ar'
                            ? `في الكتاب: ص ${range.start}–${range.end}`
                            : `In Book: pp. ${range.start}–${range.end}`}
                        </span>
                      </>
                    )}
                  </div>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink">
                    {branch.title[lang]}
                  </h2>
                  <p className="text-xs leading-relaxed text-ink-muted">
                    {branch.description[lang]}
                  </p>
                </div>

                <div className="text-xs text-ink-subtle tabular-nums shrink-0 sm:text-end space-y-1">
                  <div className={branchDone === branchChapters.length && branchChapters.length > 0 ? 'text-sage font-semibold' : ''}>
                    {lang === 'ar'
                      ? `${branchDone} / ${branchChapters.length} مكتملة (${branchPct}%)`
                      : `${branchDone} / ${branchChapters.length} complete (${branchPct}%)`}
                  </div>
                  <div className="h-1 w-32 bg-surface rounded-full overflow-hidden sm:ms-auto">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        branchPct >= 100 ? 'bg-sage' : 'bg-lapis'
                      }`}
                      style={{ width: `${branchPct}%` }}
                    />
                  </div>
                </div>
              </div>

              {branch.id === 'branch-4-extended' && (
                <div className="bg-surface border border-rule rounded-xl px-5 py-3.5 text-xs leading-relaxed text-ink-muted">
                  {lang === 'ar'
                    ? 'البطارية الأصلية للمنصة (60 بنداً في 6 محاور): أداة استكشافية مستلهمة من الأطر المفتوحة دون نسخ أي مقياس تجاري محمي مثل CTQ-SF أو YSQ أو ECR-R، وتُدمج نتائجها تلقائياً مع قواعد التناقض وحارس الأمان داخل كتابك.'
                    : 'Original Platform Battery (60 items across 6 axes): grounded in open theory without copying proprietary instruments (CTQ-SF, YSQ, ECR-R), automatically integrated with contradiction checks and the Safety Gate inside your book.'}
                </div>
              )}

              <div
                className={`grid grid-cols-1 md:grid-cols-2 ${
                  branchChapters.length >= 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
                } gap-6`}
              >
                {branchChapters.map(renderChapterCard)}
              </div>
            </section>
          );
        })}

        {/* Dedicated Adolescent Body Changes, Physical Flaws & Exercise-as-Lifestyle Card */}
        {isAdolescent && (() => {
          const tbScore = computeTeenBodyExerciseScore(answers, demographics?.sex);
          const tbCopy = getTeenBodyBookCopy(demographics?.sex);
          const tbDone = tbScore.answeredCount + tbScore.skippedCount;
          const tbPct = Math.round((tbDone / TEEN_BODY_QUESTIONS.length) * 100);
          return (
            <section className="rounded-2xl border-2 border-[#c9a35f]/60 bg-[#f4f7f5] p-5 sm:p-6 flex flex-col md:flex-row md:items-center gap-5">
              <TeenIllustrationCard
                illustrationKey="teen_body_balance"
                lang={lang}
                compact
                className="shrink-0 w-full md:w-[190px]"
              />
              <div className="flex-1 space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#1b6b52]">
                  <span>{tbCopy.badge[lang]}</span>
                  <span>·</span>
                  <span>{tbCopy.genderExamples.addressBadge[lang]}</span>
                </div>
                <h2 className="font-editorial text-2xl font-bold text-[#1f3a3d]">
                  {tbCopy.title[lang]}
                </h2>
                <p className="text-xs leading-6 text-ink-muted">{tbCopy.subtitle[lang]}</p>
                <div className="h-1.5 w-full max-w-sm bg-white rounded-full overflow-hidden border border-[#e2ddd2]">
                  <div
                    className={`h-full rounded-full ${tbPct >= 100 ? 'bg-sage' : 'bg-[#c9a35f]'}`}
                    style={{ width: `${tbPct}%` }}
                  />
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setTeenBodyOpen(true);
                      setTeenBodyTab('test');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#1f3a3d] text-white text-xs font-medium hover:bg-[#162b2e] cursor-pointer"
                  >
                    <span>
                      {tbDone > 0
                        ? lang === 'ar'
                          ? 'متابعة محور الجسد والرياضة'
                          : 'Continue Body & Movement Axis'
                        : lang === 'ar'
                          ? 'بدء محور التغيّرات الجسدية والرياضة'
                          : 'Start Body & Movement Axis'}
                    </span>
                    <DirArrow className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[11px] text-ink-muted tabular-nums">
                    {tbDone}/{TEEN_BODY_QUESTIONS.length} ·{' '}
                    {lang === 'ar'
                      ? '3 أبعاد فرعية + جدول الحركة + تحدي المقارنة + بطاقة التقبّل'
                      : '3 subscales + weekly schedule + digital challenge + acceptance card'}
                  </span>
                </div>
              </div>
            </section>
          );
        })()}

        {/* Independent Standalone Bullying Supplement Card (child & adolescent only, outside Chapters 0–14) */}
        {bullyingAudience && (() => {
          const bp = STANDALONE_BULLYING_PACKS[bullyingAudience];
          const bSafety = getStandaloneBullyingSafetyCard(bullyingAudience, demographics?.sex);
          const bScore = computeStandaloneBullyingScore(bullyingAudience, answers);
          const bDone = bScore.answeredCount + bScore.skippedCount;
          const bPct = Math.round((bDone / bp.questions.length) * 100);
          return (
            <section className="rounded-2xl border-2 border-[#d9b2b8] bg-[#fcf3f4]/60 p-5 sm:p-6 flex flex-col md:flex-row md:items-center gap-5">
              <ChildIllustrationCard
                illustrationKey="shield_heart"
                lang={lang}
                compact
                className="shrink-0 w-full md:w-[190px]"
              />
              <div className="flex-1 space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#8e3b46]">
                  <span>{bp.book.badge[lang]}</span>
                  <span>·</span>
                  <span>{bSafety.nonDiagnosticBadge[lang]}</span>
                </div>
                <h2 className="font-editorial text-2xl font-bold text-[#1f3a3d]">
                  {bp.book.title[lang]}
                </h2>
                <p className="text-xs leading-6 text-ink-muted">{bp.book.subtitle[lang]}</p>
                <div className="h-1.5 w-full max-w-sm bg-white rounded-full overflow-hidden border border-[#e2ddd2]">
                  <div
                    className={`h-full rounded-full ${bPct >= 100 ? 'bg-sage' : 'bg-[#8e3b46]'}`}
                    style={{ width: `${bPct}%` }}
                  />
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setBullyingOpen(true);
                      setBullyingTab('test');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#1f3a3d] text-white text-xs font-medium hover:bg-[#162b2e] cursor-pointer"
                  >
                    <span>
                      {bDone > 0
                        ? lang === 'ar'
                          ? 'متابعة الملحق المستقل'
                          : 'Continue Supplement'
                        : lang === 'ar'
                          ? 'بدء ملحق الأمان من التنمر'
                          : 'Start Bullying Safety Supplement'}
                    </span>
                    <DirArrow className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[11px] text-ink-muted tabular-nums">
                    {bDone}/{bp.questions.length} ·{' '}
                    {lang === 'ar' ? '5 أبعاد فرعية + بطاقة أمان وإحالة' : '5 subscales + Safety & Referral Card'}
                  </span>
                </div>
              </div>
            </section>
          );
        })()}

        {isYouthOrAdult && demographics && isYouthOrAdultCohort(demographics.ageCohort) && (() => {
          const ya = computeYouthAdultSupplement({
            cohort: demographics.ageCohort,
            answers,
            sex: demographics.sex,
            validitySummary: extendedScoring.validitySummary,
          });
          const yaDone = ya.answeredCount + ya.skippedCount;
          const yaPct = Math.round((yaDone / ya.totalItems) * 100);
          return (
            <section className="rounded-2xl border border-[#1f3a3d]/25 bg-[#f4f7f5] p-5 sm:p-6 flex flex-col md:flex-row md:items-center gap-5">
              <div
                className="shrink-0 w-full md:w-[190px]"
                dangerouslySetInnerHTML={{
                  __html: renderYouthAdultIllustrationSvg('youth_career_compass', lang),
                }}
              />
              <div className="flex-1 space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#1b6b52]">
                  <span>{lang === 'ar' ? 'ملحق الشباب والراشدين التكميلي' : 'Young Adult & Adult Supplement'}</span>
                  <span>·</span>
                  <span>{ya.chapter0Status.label[lang]}</span>
                </div>
                <h2 className="font-editorial text-2xl font-bold text-[#1f3a3d]">
                  {lang === 'ar'
                    ? 'المسار الأول، الحدود الرقمية، القرارات المالية، والمرونة المبكرة'
                    : 'Early Career, Digital Boundaries, First Money Choices & Resilience'}
                </h2>
                <p className="text-xs leading-6 text-ink-muted">
                  {lang === 'ar'
                    ? 'محاور إضافية غير تشخيصية مخصّصة لفئة الشباب والراشدين دون تعديل فصول الكتاب الأساسية 1–9.'
                    : 'Additive non-diagnostic modules tailored for young adults & adults without altering Chapters 1–9.'}
                </p>
                <div className="h-1.5 w-full max-w-sm bg-white rounded-full overflow-hidden border border-[#d8e0dc]">
                  <div className={`h-full rounded-full ${yaPct >= 100 ? 'bg-sage' : 'bg-[#1f3a3d]'}`} style={{ width: `${yaPct}%` }} />
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setYouthAdultOpen(true);
                      setYouthAdultTab('test');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#1f3a3d] text-white text-xs font-medium hover:bg-[#162b2e] cursor-pointer"
                  >
                    <span>
                      {yaDone > 0
                        ? lang === 'ar' ? 'متابعة ملحق الشباب والراشدين' : 'Continue Supplement'
                        : lang === 'ar' ? 'فتح ملحق الشباب والراشدين' : 'Open Youth & Adult Supplement'}
                    </span>
                    <DirArrow className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[11px] text-ink-muted tabular-nums">
                    {yaDone}/{ya.totalItems} · {lang === 'ar' ? '4 محاور + نقاط قوة + بطاقة أمان' : '4 pillars + Top Strengths + Safety Card'}
                  </span>
                </div>
              </div>
            </section>
          );
        })()}

        {isYouth && (() => {
          const report = computeYouthBookReport({
            answers,
            sex: demographics?.sex,
            validitySummary: extendedScoring.validitySummary,
          });
          const totalDone = report.answeredCount + report.skippedCount;
          const totalPct = Math.round((totalDone / report.totalItems) * 100);
          return (
            <section className="rounded-2xl border border-[#1f3a3d]/25 bg-[#f4f7f5] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-[#1b6b52]">
                    {lang === 'ar' ? `نسخة الشباب المستقلة · ${report.totalChapters} فصول (0–9) · مقياس 0–4` : `Dedicated Youth Edition · ${report.totalChapters} Chapters (0–9) · 0–4 Scale`}
                  </div>
                  <h2 className="font-editorial text-2xl font-bold text-[#1f3a3d]">
                    {lang === 'ar' ? 'رحلة الشباب: الهوية، العلاقات، القرارات المالية، والمسار الأول' : 'Youth Journey: Identity, Boundaries, Money & First Career'}
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white border border-[#c9dfd3] text-[11px] font-semibold text-[#1b6b52] tabular-nums">
                  {totalDone}/{report.totalItems} ({totalPct}%) · {report.chapter0Status.label[lang]}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                {YOUTH_CHAPTER_MODULES.map((mod) => {
                  const cs = report.chapterScores[mod.chapterNumber];
                  const done = (cs?.answeredCount ?? 0) + (cs?.skippedCount ?? 0);
                  return (
                    <button
                      key={mod.chapterId}
                      type="button"
                      onClick={() => {
                        setYouthChapterNum(mod.chapterNumber);
                        setYouthTab('test');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-start bg-white border border-[#d8e0dc] hover:border-[#1f3a3d] rounded-xl p-3 space-y-1.5 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-1 text-[10.5px] font-bold text-[#1b6b52]">
                        <span>{lang === 'ar' ? `الفصل ${mod.chapterNumber}` : `Ch. ${mod.chapterNumber}`}</span>
                        <span dir="ltr" className="tabular-nums text-[#b88b4a]">
                          {cs?.overallScore100 !== null && cs?.overallScore100 !== undefined ? `${cs.overallScore100}%` : `${done}/${mod.questions.length}`}
                        </span>
                      </div>
                      <div className="text-xs font-semibold text-[#1f3a3d] leading-snug line-clamp-2">{mod.title[lang]}</div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })()}

        {isAdultOrOlder && demographics && isAdultOrOlderCohort(demographics.ageCohort) && (() => {
          const cohortId = demographics.ageCohort;
          const isOlder = cohortId === 'older_adult';
          const cohortModules = getCohortChapterModules(cohortId);
          const report = computeAdultOlderBookReport({
            cohort: cohortId,
            answers,
            sex: demographics.sex,
            validitySummary: extendedScoring.validitySummary,
          });
          const totalDone = report.answeredCount + report.skippedCount;
          const totalPct = Math.round((totalDone / report.totalItems) * 100);
          return (
            <section className="rounded-2xl border border-[#1f3a3d]/25 bg-[#f4f7f5] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-[#1b6b52]">
                    {lang === 'ar'
                      ? `نسخة ${isOlder ? 'كبار السن (60+)' : 'الراشدين (26–59)'} المستقلة · ${report.totalChapters} فصول (0–9) · مقياس 0–4 · فترة ثقة 95%`
                      : `Dedicated ${isOlder ? 'Older Adult (60+)' : 'Adult (26–59)'} Edition · ${report.totalChapters} Chapters (0–9) · 0–4 Scale · 95% CI`}
                  </div>
                  <h2 className="font-editorial text-2xl font-bold text-[#1f3a3d]">
                    {isOlder
                      ? lang === 'ar'
                        ? 'رحلة النضج والحكمة: الدعم، المرونة، المعنى، والأثر الممتد'
                        : 'Later-Life Journey: Support, Resilience, Legacy & Peace'
                      : lang === 'ar'
                        ? 'رحلة الرشد: السمات، الاحتراق الوظيفي، المعنى، والتوازن الأسري'
                        : 'Adult Journey: Traits, Burnout Recovery, Purpose & Family Roots'}
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white border border-[#c9dfd3] text-[11px] font-semibold text-[#1b6b52] tabular-nums">
                  {totalDone}/{report.totalItems} ({totalPct}%) · {report.chapter0Status.label[lang]}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                {cohortModules.map((mod) => {
                  const cs = report.chapterScores[mod.chapterNumber];
                  const done = (cs?.answeredCount ?? 0) + (cs?.skippedCount ?? 0);
                  return (
                    <button
                      key={mod.chapterId}
                      type="button"
                      onClick={() => {
                        setAdultOlderChapterNum(mod.chapterNumber);
                        setAdultOlderTab('test');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-start bg-white border border-[#d8e0dc] hover:border-[#1f3a3d] rounded-xl p-3 space-y-1.5 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-1 text-[10.5px] font-bold text-[#1b6b52]">
                        <span>{lang === 'ar' ? `الفصل ${mod.chapterNumber}` : `Ch. ${mod.chapterNumber}`}</span>
                        <span dir="ltr" className="tabular-nums text-[#b88b4a]">
                          {cs?.overallScore100 !== null && cs?.overallScore100 !== undefined
                            ? `${cs.overallScore100}%`
                            : `${done}/${mod.questions.length}`}
                        </span>
                      </div>
                      <div className="text-xs font-semibold text-[#1f3a3d] leading-snug line-clamp-2">{mod.title[lang]}</div>
                      {cs?.instrumentCode && (
                        <div className="text-[10px] text-ink-subtle truncate">{cs.instrumentCode}</div>
                      )}
                    </button>
                  );
                })}
              </div>
              {!isOlder && (
                <div className="space-y-3 pt-2 border-t border-[#d8e0dc]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-[#1f3a3d]">
                      {lang === 'ar' ? 'الشريحة العمرية الداخلية للراشدين:' : 'Adult Internal Life-Stage Focus:'}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {(['26_39', '40_59'] as AdultSubCohortId[]).map((subId) => (
                        <button
                          key={subId}
                          type="button"
                          onClick={() => setAdultSubCohort(subId)}
                          className={`px-2.5 py-1 rounded-full text-[10.5px] font-semibold border cursor-pointer ${
                            adultSubCohort === subId
                              ? 'bg-[#1f3a3d] text-white border-[#1f3a3d]'
                              : 'bg-white text-ink border-[#d8e0dc]'
                          }`}
                        >
                          {ADULT_SUB_COHORTS[subId].label[lang]}
                        </button>
                      ))}
                    </div>
                  </div>
                  <p className="text-[11px] text-ink-muted leading-5">
                    {ADULT_SUB_COHORTS[adultSubCohort].focusSummary[lang]}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-white border border-[#d8e0dc] rounded-xl p-3.5 space-y-2 text-[11px]">
                      <div className="font-bold text-[#1b6b52]">
                        {lang === 'ar'
                          ? 'البطارية الموسّعة للراشدين (EC–DS · 60 بنداً)'
                          : 'Adult Extended Battery (EC–DS · 60 Items)'}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {ADULT_EXTENDED_BATTERY_MAP.map((ax) => (
                          <div key={ax.code} className="rounded bg-[#f4f7f5] px-2 py-1">
                            <strong className="text-[#1f3a3d]">{ax.code}:</strong> {ax.label[lang]}
                            <div className="text-[10px] text-ink-muted">{ax.adultSignificance[lang]}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white border border-[#d8e0dc] rounded-xl p-3.5 space-y-2 text-[11px]">
                      <div className="font-bold text-[#1b6b52]">
                        {lang === 'ar'
                          ? 'خطة 90 يوماً (إذا حدث X ← أفعل Y)'
                          : '90-Day Implementation Intentions (If X → Y)'}
                      </div>
                      <div className="space-y-1.5">
                        {ADULT_90_DAY_IMPLEMENTATION_INTENTIONS.map((phase) => (
                          <div key={phase.month} className="rounded bg-[#f4f7f5] px-2.5 py-1.5 leading-4">
                            <div className="font-semibold text-[#1f3a3d]">{phase.pillar[lang]}</div>
                            <div className="text-[10px] text-ink-muted mt-0.5">{phase.ifThenRule[lang]}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-[#d8e0dc] rounded-xl p-3.5 space-y-1.5 text-[11px]">
                    <div className="font-bold text-[#1f3a3d]">
                      {lang === 'ar' ? 'خريطة الخاتمة والملاحق (ص 191–200)' : 'Closing & Appendices Map (pp. 191–200)'}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-1.5">
                      {ADULT_CLOSING_APPENDICES_MAP.map((sec) => (
                        <div key={sec.pages} className="rounded bg-[#fafbf9] border border-[#e2ddd2] p-2">
                          <div dir="ltr" className="text-[10px] font-bold text-[#b88b4a] tabular-nums">{sec.pages}</div>
                          <div className="font-semibold text-[#1f3a3d] leading-snug">{sec.title[lang]}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#d9b2b8] bg-[#fcf3f4] p-3.5 space-y-2 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setAdultBullyingOpen((v) => !v)}
                      className="w-full flex items-center justify-between gap-2 text-start font-bold text-[#6e2731] cursor-pointer"
                    >
                      <span>{ADULT_STANDALONE_BULLYING_MODULE.title[lang]}</span>
                      <span className="text-[10px] underline shrink-0">
                        {adultBullyingOpen
                          ? lang === 'ar' ? 'إخفاء' : 'Hide'
                          : lang === 'ar' ? 'عرض دليل الأمان والتوثيق' : 'Show Safety & Documentation'}
                      </span>
                    </button>
                    {adultBullyingOpen && (
                      <div className="space-y-2 pt-1 text-[#542229] leading-5">
                        <p>{ADULT_STANDALONE_BULLYING_MODULE.safetyMessage[lang]}</p>
                        <ol className="list-decimal list-inside space-y-1">
                          {ADULT_STANDALONE_BULLYING_MODULE.documentationSteps.map((st, idx) => (
                            <li key={idx}>{st[lang]}</li>
                          ))}
                        </ol>
                        <p className="text-[10.5px] font-semibold text-[#6e2731]">
                          {ADULT_STANDALONE_BULLYING_MODULE.scoringNote[lang]}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}
              {isOlder && (() => {
                const oaBullying = getOlderAdultStandaloneBullyingModule(demographics.sex);
                const oaPlan = getOlderAdult90DayPlan(demographics.sex);
                return (
                  <div className="space-y-3 pt-2 border-t border-[#d8e0dc]">
                    <div className="rounded-xl border border-[#c9dfd3] bg-[#f4f7f5] px-3.5 py-2 text-xs text-[#1b6b52] font-medium">
                      {OLDER_ADULT_READING_COMFORT.note(demographics.sex)[lang]}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="bg-white border border-[#d8e0dc] rounded-xl p-4 space-y-2 text-xs">
                        <div className="font-bold text-[#1b6b52]">
                          {lang === 'ar'
                            ? 'البطارية الموسّعة لكبار السن (EC–DS · 60 بنداً)'
                            : 'Older Adult Extended Battery (EC–DS · 60 Items)'}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                          {OLDER_ADULT_EXTENDED_BATTERY_MAP.map((ax) => (
                            <div key={ax.code} className="rounded bg-[#f4f7f5] px-2.5 py-1.5">
                              <strong className="text-[#1f3a3d]">{ax.code}:</strong> {ax.label[lang]}
                              <div className="text-[11px] text-ink-muted mt-0.5">{ax.olderFocus[lang]}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="bg-white border border-[#d8e0dc] rounded-xl p-4 space-y-2 text-xs">
                        <div className="font-bold text-[#1b6b52]">
                          {lang === 'ar'
                            ? 'خطة 90 يوماً ميسّرة (حركة · تواصل · ذاكرة · راحة)'
                            : 'Gentle 90-Day Plan (Move · Connect · Memory · Rest)'}
                        </div>
                        <div className="space-y-1.5">
                          {oaPlan.map((phase) => (
                            <div key={phase.month} className="rounded bg-[#f4f7f5] px-3 py-2 leading-6">
                              <div className="font-semibold text-[#1f3a3d]">{phase.pillar[lang]}</div>
                              <div className="text-[11.5px] text-ink-muted mt-0.5">{phase.step[lang]}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="bg-white border border-[#d8e0dc] rounded-xl p-4 space-y-2 text-xs">
                      <div className="font-bold text-[#1f3a3d]">
                        {lang === 'ar' ? 'خريطة الخاتمة والملاحق (+60 · ص 191–200)' : 'Closing & Appendices Map (60+ · pp. 191–200)'}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
                        {OLDER_ADULT_CLOSING_APPENDICES_MAP.map((sec) => (
                          <div key={sec.pages} className="rounded bg-[#fafbf9] border border-[#e2ddd2] p-2.5">
                            <div dir="ltr" className="text-[10.5px] font-bold text-[#b88b4a] tabular-nums">{sec.pages}</div>
                            <div className="font-semibold text-[#1f3a3d] leading-snug mt-0.5">{sec.title[lang]}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#d9b2b8] bg-[#fcf3f4] p-4 space-y-2 text-xs">
                      <button
                        type="button"
                        onClick={() => setAdultBullyingOpen((v) => !v)}
                        className="w-full flex items-center justify-between gap-2 text-start font-bold text-[#6e2731] cursor-pointer"
                      >
                        <span>{oaBullying.title[lang]}</span>
                        <span className="text-[11px] underline shrink-0">
                          {adultBullyingOpen
                            ? lang === 'ar' ? 'إخفاء' : 'Hide'
                            : lang === 'ar' ? 'عرض دليل الأمان والحماية' : 'Show Safety & Protection'}
                        </span>
                      </button>
                      {adultBullyingOpen && (
                        <div className="space-y-2 pt-1 text-[#542229] leading-7 text-sm">
                          <p>{oaBullying.safetyMessage[lang]}</p>
                          <ol className="list-decimal list-inside space-y-1.5">
                            {oaBullying.documentationSteps.map((st, idx) => (
                              <li key={idx}>{st[lang]}</li>
                            ))}
                          </ol>
                          <p className="text-xs font-semibold text-[#6e2731]">
                            {oaBullying.scoringNote[lang]}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })()}
            </section>
          );
        })()}

        <ParadoxTeaserCard
          lang={lang}
          scoring={extendedScoring}
          onStartExtended={() => {
            const firstExtended = chapters.find(
              (c) => c.group === 'extended' && c.id !== VERIFICATION_LAYER_CHAPTER_ID,
            );
            if (firstExtended) {
              onSelectChapter(firstExtended.id);
              setActiveTab('test');
            }
          }}
          onGoToOrder={onGoToOrder}
        />
      </div>
    );
  }

  const score = scores[activeChapter.id];
  const activeCompletion = completionSummary.byChapterId[activeChapter.id] ?? {
    chapterId: activeChapter.id,
    status: 'intro_only' as const,
    answeredCount: 0,
    skippedCount: 0,
    reviewedCount: 0,
    totalQuestions: activeChapter.questions.length,
    completionPercent: 0,
  };
  const activeBranch = getChapterBranch(activeChapter.id);
  const nextChapter = chapters.find((c) => c.number === activeChapter.number + 1) ?? null;
  const clampedFocus = Math.min(activeChapter.questions.length - 1, Math.max(0, focusIdx));
  const focusedQuestion = activeChapter.questions[clampedFocus];

  return (
    <div className="max-w-4xl mx-auto px-5 md:px-8 py-10 space-y-8">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSelectChapter(null)}
            className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-lapis transition-colors cursor-pointer"
          >
            <BackArrow className="w-4 h-4" />
            <span>
              {lang === 'ar' ? 'العودة إلى الأبواب والفصول' : 'Back to Branches & Chapters'}
            </span>
          </button>
          <div className="flex flex-wrap items-center gap-2 text-xs tabular-nums">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-medium ${
                activeCompletion.status === 'completed'
                  ? 'bg-sage-soft text-sage border-sage/30'
                  : activeCompletion.status === 'in_progress'
                    ? 'bg-bronze-soft text-bronze border-bronze/35'
                    : 'bg-surface text-ink-muted border-rule'
              }`}
            >
              <span>{getChapterCompletionLabel(activeCompletion.status, lang)}</span>
              <span dir="ltr" className="bidi-ltr">
                {activeCompletion.reviewedCount}/{activeCompletion.totalQuestions}
              </span>
            </span>
            <span className="text-ink-subtle">
              {s.savedLocally} · {activeCompletion.completionPercent}%
            </span>
          </div>
        </div>

        <div className="space-y-2 pt-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-bronze">
            {activeBranch && (
              <>
                <span>
                  {activeBranch.shortLabel[lang]}: {activeBranch.title[lang]}
                </span>
                <span aria-hidden="true">·</span>
              </>
            )}
            <span>
              {activeChapter.group === 'extended'
                ? activeChapter.id === VERIFICATION_LAYER_CHAPTER_ID
                  ? isChild
                    ? CHILD_GUARDIAN_NOTE.chapter0Title[lang]
                    : lang === 'ar'
                      ? 'الفصل 0 · طبقة الصدق والاتساق (10 بنود تحقق)'
                      : 'Chapter 0 · Validity & Consistency Layer'
                  : lang === 'ar'
                    ? `محور ${activeChapter.subscales[0]?.id ?? ''}`
                    : `Axis ${activeChapter.subscales[0]?.id ?? ''}`
                : lang === 'ar'
                  ? `الفصل ${activeChapter.number} من 9`
                  : `Chapter ${activeChapter.number} of 9`}
            </span>
          </div>
          {(() => {
            const activeChildMod = isChild ? getChildModuleByChapterId(activeChapter.id) : null;
            if (activeChildMod) {
              return (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 bg-[#fbf9f5] border border-[#c9a35f]/40 rounded-xl p-4">
                    <ChildIllustrationCard
                      illustrationKey={activeChildMod.book.heroIllustration}
                      lang={lang}
                      compact
                      className="shrink-0 w-full sm:w-[175px]"
                    />
                    <div className="space-y-1.5 min-w-0">
                      <div className="text-[11px] font-semibold text-[#c8643c]">
                        {activeChildMod.book.badge[lang]}
                      </div>
                      <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1f3a3d]">
                        {activeChildMod.book.title[lang]}
                      </h1>
                      <p className="text-xs leading-6 text-ink-muted">
                        {activeChildMod.book.subtitle[lang]}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {activeChildMod.subscaleMeta.map((sm) => (
                          <span
                            key={sm.id}
                            className="px-2 py-0.5 rounded-full bg-white border border-[#e2ddd2] text-[10.5px] font-medium text-[#1b6b52]"
                          >
                            {sm.label[lang]}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            }
            const activeChildPack = isChild ? getChildChapterPack(activeChapter.id) : null;
            if (activeChildPack) {
              return (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 bg-[#fbf9f5] border border-[#c9a35f]/40 rounded-xl p-4">
                    <ChildIllustrationCard
                      illustrationKey={activeChildPack.illustrationKey}
                      lang={lang}
                      compact
                      className="shrink-0 w-full sm:w-[175px]"
                    />
                    <div className="space-y-1.5 min-w-0">
                      <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1f3a3d]">
                        {activeChildPack.friendlyTitle[lang]}
                      </h1>
                      <p className="text-xs leading-6 text-ink-muted">
                        {CHILD_GUARDIAN_NOTE.reassurance[lang]}
                      </p>
                      <p className="text-[11px] font-medium text-[#1b6b52]">
                        {activeChildPack.cheerNote[lang]}
                      </p>
                    </div>
                  </div>
                </div>
              );
            }
            return (
              <>
                <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-ink">
                  {activeChapter.title[lang]}
                </h1>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {activeChapter.frameworkName[lang]}
                </p>
              </>
            );
          })()}
        </div>

        {/* Thin chapter completion progress bar */}
        <div className="h-1.5 w-full bg-surface rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              score.completionPercent >= 100 ? 'bg-sage' : 'bg-lapis'
            }`}
            style={{ width: `${score.completionPercent}%` }}
          />
        </div>

        {(isChild || isAdolescent) && (
          <ParentalSupervisionBanner lang={lang} />
        )}

        {activeChapter.sensitiveNotice && !isChild && (
          <div className="bg-rose-soft border border-rose-ink/20 rounded-lg px-4 py-3 text-xs leading-relaxed text-rose-ink">
            {activeChapter.sensitiveNotice[lang]}
          </div>
        )}
        {isChild && activeChapter.id === VERIFICATION_LAYER_CHAPTER_ID && (
          <div className="bg-[#fbf9f5] border border-[#c9a35f]/40 rounded-lg px-4 py-3 text-xs leading-relaxed text-[#1f3a3d]">
            {CHILD_GUARDIAN_NOTE.chapter0Body[lang]}
          </div>
        )}
        {isAdolescent && (() => {
          const teenMod = getTeenModuleByChapterId(activeChapter.id);
          if (!teenMod) return null;
          const loc = localizeTeenModule(
            teenMod,
            lang === 'ar' ? 'أنت' : 'You',
            demographics?.sex,
          );
          return (
            <details className="bg-[#f4f7f5] border border-[#1f3a3d]/20 border-s-4 border-s-[#1b6b52] rounded-xl px-4 py-3 text-xs leading-6 text-[#1f3a3d] space-y-2">
              <summary className="cursor-pointer font-bold text-[#1f3a3d] select-none flex flex-wrap items-center gap-2">
                <span>{loc.badge[lang]}</span>
                <span className="text-[#1b6b52] font-medium">— {loc.title[lang]}</span>
              </summary>
              <div className="pt-2 border-t border-[#d8e0dc] space-y-2.5">
                <p>{loc.openingLetter[lang]}</p>
                {loc.bodyAxisBridge && (
                  <p className="rounded-lg bg-[#fbf9f5] border border-[#c9a35f]/40 px-3 py-2 text-[11px] text-[#3e4c4e]">
                    {loc.bodyAxisBridge[lang]}
                  </p>
                )}
                <p className="font-medium text-[#1b6b52]">{loc.companionLetter[lang]}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {loc.exercises.map((ex) => (
                    <div key={ex.id} className="rounded-lg bg-white border border-[#d8e0dc] p-3 space-y-1">
                      <div className="font-bold text-[#1f3a3d]">{ex.title[lang]}</div>
                      <p className="text-[11px] text-ink-muted">{ex.goal[lang]}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-lg bg-white border border-[#d8e0dc] p-3 space-y-1">
                  <div className="font-semibold text-[#1f3a3d]">{loc.story.title[lang]}</div>
                  <p className="text-[11px] text-ink-muted">{loc.story.moral[lang]}</p>
                </div>
              </div>
            </details>
          );
        })()}

        {(() => {
          const card = getAccreditationCard(activeChapter.id);
          if (!card) return null;
          return (
            <details className="bg-surface/70 border border-rule rounded-xl px-4 py-3 text-xs leading-6 text-ink-muted">
              <summary className="cursor-pointer font-semibold text-lapis select-none">
                {lang === 'ar'
                  ? `بطاقة الاعتماد العلمي · الفصل ${card.chapterNumber} (${card.targetItemRange.ar})`
                  : `Scientific Accreditation Card · Chapter ${card.chapterNumber} (${card.targetItemRange.en})`}
              </summary>
              <div className="mt-3 pt-3 border-t border-rule grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <span className="font-semibold text-ink block">
                    {lang === 'ar' ? 'الأداة / الإطار العلمي المعتمد' : 'Framework / Instrument Basis'}
                  </span>
                  <span>{card.frameworkTitle[lang]}</span>
                </div>
                <div>
                  <span className="font-semibold text-ink block">
                    {lang === 'ar' ? 'أصحاب الاختبار / النظرية' : 'Theorists / Authors'}
                  </span>
                  <span>{card.theorists[lang]}</span>
                </div>
                <div>
                  <span className="font-semibold text-ink block">
                    {lang === 'ar' ? 'أبعاد القياس' : 'Measured Dimensions'}
                  </span>
                  <span>{card.dimensions[lang]}</span>
                </div>
                <div>
                  <span className="font-semibold text-ink block">
                    {lang === 'ar' ? 'آلية الاختيار' : 'Selection Rationale'}
                  </span>
                  <span>{card.selectionRationale[lang]}</span>
                </div>
                <div className="md:col-span-2">
                  <span className="font-semibold text-ink block">
                    {lang === 'ar' ? 'تدقيق التطابق البُعدي' : 'Dimensional Alignment Audit'}
                  </span>
                  <span>{card.alignmentAudit[lang]}</span>
                </div>
                <div className="md:col-span-2">
                  <span className="font-semibold text-ink block">
                    {lang === 'ar' ? 'مصدر التحكيم والمرجعية' : 'Peer-Review & Reference Basis'}
                  </span>
                  <span>{card.referenceSource[lang]}</span>
                </div>
                <div className="md:col-span-2 rounded-lg bg-bronze-soft/60 border border-bronze/30 px-3 py-2 text-ink">
                  <strong className="text-bronze">
                    {lang === 'ar' ? 'تنبيه حقوق الملكية العلمية: ' : 'Licensing Note: '}
                  </strong>
                  {card.licensingNote[lang]}
                </div>
              </div>
            </details>
          );
        })()}

        <div className="border-b border-rule flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveTab('test')}
              className={`py-3 text-sm whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                activeTab === 'test'
                  ? 'border-lapis text-lapis font-semibold'
                  : 'border-transparent text-ink-muted hover:text-ink'
              }`}
            >
              {s.tabTest}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('preview')}
              className={`py-3 text-sm whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                activeTab === 'preview'
                  ? 'border-lapis text-lapis font-semibold'
                  : 'border-transparent text-ink-muted hover:text-ink'
              }`}
            >
              {lang === 'ar' ? 'ملخص تشويقي للفصل' : 'Chapter Teaser Preview'}
            </button>
          </div>

          {activeTab === 'test' && (
            <div className="inline-flex items-center gap-1 p-0.5 bg-surface rounded-md border border-rule mb-2">
              <button
                type="button"
                onClick={() => setQuestionLayout('focus')}
                className={`px-2.5 py-1 text-xs rounded transition-colors cursor-pointer ${
                  questionLayout === 'focus'
                    ? 'bg-card text-ink font-medium shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {lang === 'ar' ? 'تركيز سؤال' : 'Focused'}
              </button>
              <button
                type="button"
                onClick={() => setQuestionLayout('list')}
                className={`px-2.5 py-1 text-xs rounded transition-colors cursor-pointer ${
                  questionLayout === 'list'
                    ? 'bg-card text-ink font-medium shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {lang === 'ar' ? 'القائمة' : 'List'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* TAB 1: Focused or List Questionnaire */}
      {activeTab === 'test' && (
        <div className="space-y-6">
          {questionLayout === 'focus' && focusedQuestion ? (
            <div className="bg-card border border-rule rounded-2xl p-6 sm:p-9 space-y-6">
              <div className="flex items-center justify-between text-xs text-ink-subtle tabular-nums">
                <span>
                  {lang === 'ar'
                    ? `سؤال ${clampedFocus + 1} من ${activeChapter.questions.length}`
                    : `Item ${clampedFocus + 1} of ${activeChapter.questions.length}`}
                </span>
                <span className="hidden sm:inline">
                  {lang === 'ar'
                    ? 'اختصار لوحة المفاتيح: 1–5'
                    : 'Keyboard shortcut: 1–5'}
                </span>
              </div>

              {(() => {
                const mod = isChild ? getChildModuleByChapterId(activeChapter.id) : null;
                const mq = mod ? mod.getQuestion(focusedQuestion.id) : undefined;
                return (
                  <>
                    {mq && (
                      <div className="flex justify-start">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#eef5f1] border border-[#c9dfd3] text-[#1b6b52] text-[11px] font-medium">
                          {mq.situationTag[lang]}
                        </span>
                      </div>
                    )}
                    <p className="font-editorial text-2xl sm:text-3xl font-bold text-ink leading-relaxed">
                      {mq
                        ? mq.text[lang]
                        : isChild
                          ? getChildQuestionText(focusedQuestion, lang)
                          : focusedQuestion.text[lang]}
                    </p>
                  </>
                );
              })()}

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 pt-2">
                {([1, 2, 3, 4, 5] as const).map((val) => {
                  const active = answers[focusedQuestion.id] === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        onAnswer(focusedQuestion.id, val);
                        if (
                          !isChild &&
                          clampedFocus < activeChapter.questions.length - 1
                        ) {
                          setTimeout(
                            () =>
                              setFocusIdx((i) =>
                                Math.min(activeChapter.questions.length - 1, i + 1),
                              ),
                            180,
                          );
                        }
                      }}
                      className={`min-h-[52px] px-3 py-2.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer flex flex-col items-center justify-center gap-1 text-center ${
                        active
                          ? 'bg-lapis text-white border-lapis'
                          : 'bg-paper text-ink-muted border-rule hover:border-lapis hover:text-ink'
                      }`}
                    >
                      <span className="text-[11px] opacity-75 tabular-nums">{val}</span>
                      <span>{activeLikertLabels[val - 1]}</span>
                    </button>
                  );
                })}
              </div>

              {(() => {
                const mod = isChild ? getChildModuleByChapterId(activeChapter.id) : null;
                if (!mod) return null;
                const live = getChildQuestionLiveComment(
                  mod,
                  focusedQuestion.id,
                  answers[focusedQuestion.id],
                  lang,
                );
                if (!live) return null;
                return (
                  <div className="rounded-lg bg-[#eef5f1] border border-[#c9dfd3] border-s-4 border-s-[#1b6b52] px-4 py-3 text-xs leading-6 text-[#1f3a3d]">
                    {live}
                  </div>
                );
              })()}

              {focusedQuestion.sensitive && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      onAnswer(focusedQuestion.id, 'skip');
                      if (clampedFocus < activeChapter.questions.length - 1) {
                        setFocusIdx((i) => i + 1);
                      }
                    }}
                    className="text-xs text-ink-subtle hover:text-ink cursor-pointer"
                  >
                    {answers[focusedQuestion.id] === 'skip'
                      ? s.skippedLabel
                      : s.skipQuestion}
                  </button>
                </div>
              )}

              <div className="pt-5 border-t border-rule flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setFocusIdx((i) => Math.max(0, i - 1))}
                  disabled={clampedFocus === 0}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border border-rule rounded-md text-ink-muted disabled:opacity-40 hover:border-lapis cursor-pointer"
                >
                  <BackArrow className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'السؤال السابق' : 'Previous'}</span>
                </button>

                {clampedFocus < activeChapter.questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setFocusIdx((i) =>
                        Math.min(activeChapter.questions.length - 1, i + 1),
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border border-rule-strong rounded-md text-ink hover:border-lapis cursor-pointer"
                  >
                    <span>{lang === 'ar' ? 'السؤال التالي' : 'Next Item'}</span>
                    <DirArrow className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveTab('preview')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-lapis hover:bg-lapis-hover rounded-md cursor-pointer"
                  >
                    <span>
                      {lang === 'ar' ? 'عرض الملخص التشويقي' : 'View Teaser Preview'}
                    </span>
                    <DirArrow className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {activeChapter.questions.map((q, idx) => {
                const selected = answers[q.id];
                return (
                  <div
                    key={q.id}
                    className="bg-card border border-rule rounded-xl p-5 sm:p-6 space-y-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <span className="text-xs font-semibold text-bronze tabular-nums pt-1">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <p className="text-base leading-relaxed text-ink">
                          {(() => {
                            const mod = isChild
                              ? getChildModuleByChapterId(activeChapter.id)
                              : null;
                            const mq = mod ? mod.getQuestion(q.id) : undefined;
                            return mq
                              ? mq.text[lang]
                              : isChild
                                ? getChildQuestionText(q, lang)
                                : q.text[lang];
                          })()}
                        </p>
                      </div>
                      {selected && (
                        <Check
                          className="w-4 h-4 text-sage shrink-0 mt-1"
                          aria-label={lang === 'ar' ? 'تمت الإجابة' : 'Answered'}
                        />
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                      {([1, 2, 3, 4, 5] as const).map((val) => {
                        const active = selected === val;
                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() => onAnswer(q.id, val)}
                            className={`min-h-[44px] px-3 py-2 rounded-md border text-xs font-medium transition-colors cursor-pointer flex items-center justify-center text-center ${
                              active
                                ? 'bg-lapis text-white border-lapis'
                                : 'bg-paper text-ink-muted border-rule hover:border-lapis hover:text-ink'
                            }`}
                          >
                            {activeLikertLabels[val - 1]}
                          </button>
                        );
                      })}
                    </div>

                    {(() => {
                      const mod = isChild
                        ? getChildModuleByChapterId(activeChapter.id)
                        : null;
                      if (!mod) return null;
                      const live = getChildQuestionLiveComment(mod, q.id, selected, lang);
                      if (!live) return null;
                      return (
                        <div className="rounded-md bg-[#eef5f1] border border-[#c9dfd3] px-3 py-2 text-xs leading-5 text-[#1f3a3d]">
                          {live}
                        </div>
                      );
                    })()}

                    {q.sensitive && (
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => onAnswer(q.id, 'skip')}
                          className={`text-xs cursor-pointer transition-colors ${
                            selected === 'skip'
                              ? 'text-bronze font-semibold'
                              : 'text-ink-subtle hover:text-ink'
                          }`}
                        >
                          {selected === 'skip' ? s.skippedLabel : s.skipQuestion}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-rule">
                <span className="text-xs text-ink-muted tabular-nums">
                  {score.answeredCount + score.skippedCount} / {score.totalQuestions}{' '}
                  {lang === 'ar' ? 'بند تمت مراجعته' : 'items reviewed'}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveTab('preview')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-lapis hover:bg-lapis-hover rounded-md cursor-pointer"
                >
                  <span>
                    {lang === 'ar' ? 'عرض الملخص التشويقي' : 'View Teaser Preview'}
                  </span>
                  <DirArrow className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Concise Teaser Preview Only */}
      {activeTab === 'preview' && (
        <div className="space-y-8">
          {(() => {
            const mod = isChild ? getChildModuleByChapterId(activeChapter.id) : null;
            if (mod) {
              const cScore = mod.computeScore(answers);
              return (
                <div className="bg-card border border-rule rounded-xl p-6 sm:p-8 space-y-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h2 className="font-editorial text-2xl font-bold text-[#1f3a3d]">
                      {cScore.evaluationHeadline[lang]}
                    </h2>
                    <span dir="ltr" className="text-lg font-bold text-[#1b6b52] tabular-nums">
                      {cScore.overallScore100 !== null ? `${cScore.overallScore100}%` : '—'}
                    </span>
                  </div>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {cScore.evaluationBody[lang]}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {cScore.subscaleOrder.map((sid) => {
                      const sub = cScore.subscales[sid];
                      const pct = sub.score100 ?? 0;
                      const barColor =
                        pct >= 67 ? 'bg-[#1b6b52]' : pct >= 34 ? 'bg-[#c9a35f]' : 'bg-[#c8643c]';
                      return (
                        <div key={sid} className="rounded-lg border border-rule bg-paper p-3 space-y-1.5">
                          <div className="flex justify-between gap-2 text-xs font-semibold text-[#1f3a3d]">
                            <span>{sub.label[lang]}</span>
                            <span dir="ltr" className="tabular-nums text-[#b88b4a]">
                              {sub.score100 !== null ? `${sub.score100}%` : '—'}
                            </span>
                          </div>
                          <div className="h-2 rounded-full bg-[#e6ebe9] overflow-hidden">
                            <div className={`h-full rounded-full ${barColor}`} style={{ width: `${pct}%` }} />
                          </div>
                          <p className="text-[11px] text-ink-muted leading-5">{sub.summary[lang]}</p>
                        </div>
                      );
                    })}
                  </div>
                  <div className="space-y-2 pt-3 border-t border-rule">
                    <div className="text-xs font-bold text-[#1f3a3d]">
                      {lang === 'ar' ? 'تعليقات لطيفة لكل موقف' : 'Friendly Item-by-Item Feedback'}
                    </div>
                    {cScore.itemReviews.map((r, i) => (
                      <div key={r.id} className="rounded-lg border border-rule bg-paper p-3 text-xs space-y-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2 font-semibold text-[#1f3a3d]">
                          <span>{i + 1}. {r.text[lang]}</span>
                          <span className="text-[10.5px] text-[#1b6b52] bg-[#eef5f1] border border-[#c9dfd3] rounded-full px-2 py-0.5">
                            {r.situationTag[lang]}
                          </span>
                        </div>
                        <p className="text-ink-muted leading-5">{r.comment[lang]}</p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            }
            return (
              <div className="bg-card border border-rule rounded-xl p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h2 className="font-editorial text-2xl font-bold text-ink">
                    {lang === 'ar' ? 'لمحة مختصرة عن مؤشّراتك' : 'Brief Indicator Snapshot'}
                  </h2>
                  <span className="text-xs text-ink-subtle tabular-nums">
                    {score.overallScore !== null ? `${score.overallScore}%` : '—'}
                  </span>
                </div>
                <SubscaleBars scores={score.subscaleScores} lang={lang} />
                {score.dominantSubscale && (
                  <p className="text-sm text-ink leading-relaxed pt-2 border-t border-rule">
                    {lang === 'ar'
                      ? `أبرز سمة حاضرة حالياً في هذا الفصل: «${score.dominantSubscale.subscale.label.ar}». القراءة الكاملة وأثرها في الذات والأسرة والمجتمع متاحة داخل النسخة الكاملة من كتابك.`
                      : `Most prominent indicator in this chapter: “${score.dominantSubscale.subscale.label.en}.” Full interpretations across self, family, and social life live inside your complete 200-page book.`}
                  </p>
                )}
              </div>
            );
          })()}

          <div className="bg-surface border border-rule rounded-xl p-6 sm:p-8 space-y-5">
            <div className="flex items-start gap-3">
              <Lock className="w-5 h-5 text-bronze shrink-0 mt-0.5" />
              <div className="space-y-1.5">
                <h3 className="font-editorial text-xl font-bold text-ink">
                  {lang === 'ar'
                    ? 'تفاصيل هذا الفصل الكاملة (20 صفحة) ضمن الكتاب المدفوع — $10'
                    : 'Full 20-Page Chapter Included in the $10 Book'}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {lang === 'ar'
                    ? 'يُعرض هنا ملخص تشويقي مختصر فقط. يشمل كتابك المخصّص بعد تأكيد الدفع والمراجعة اليدوية:'
                    : 'Only a concise teaser is shown here. After payment confirmation and review, your complete monograph includes:'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-ink pt-2 border-t border-rule-strong/60">
              <div>
                •{' '}
                {lang === 'ar'
                  ? 'التحليل التفصيلي للأثر على الذات والأسرة والمجتمع'
                  : 'Detailed self, family, and social impact analysis'}
              </div>
              <div>
                •{' '}
                {lang === 'ar'
                  ? `${activeChapter.exercises.length} تمارين نفسية عملية بخطواتها الكاملة`
                  : `${activeChapter.exercises.length} step-by-step psychological exercises`}
              </div>
              <div>
                •{' '}
                {lang === 'ar'
                  ? 'إرشادات ودعم نفسي وأقوال وخواطر مختارة'
                  : 'Guidance, supportive notes, quotes & contemplations'}
              </div>
              <div>
                •{' '}
                {lang === 'ar'
                  ? `المراجع العلمية (${activeChapter.citations.map((c) => c.year).join('، ')})`
                  : `Scholarly citations (${activeChapter.citations.map((c) => c.year).join(', ')})`}
              </div>
            </div>

            <div className="pt-3 border-t border-rule-strong/60 space-y-2">
              <label
                htmlFor={`note-${activeChapter.id}`}
                className="block text-xs font-medium text-lapis"
              >
                {lang === 'ar'
                  ? 'خاطرة اختيارية تُدرَج داخل صفحة التأمل في كتابك النهائي'
                  : 'Optional reflection note to include in your final printed chapter'}
              </label>
              <textarea
                id={`note-${activeChapter.id}`}
                rows={2}
                value={notes[`${activeChapter.id}_journal`] ?? ''}
                onChange={(e) =>
                  onUpdateNote(`${activeChapter.id}_journal`, e.target.value)
                }
                placeholder={s.yourNotePlaceholder}
                className="w-full rounded-md border border-rule bg-card px-3.5 py-2 text-sm text-ink placeholder:text-ink-subtle focus:border-lapis focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() =>
                  onOpenBookAtChapter(
                    activeChapter.group === 'extended' ? 3 : activeChapter.number,
                  )
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-lapis hover:bg-lapis-hover rounded-md cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>
                  {activeChapter.group === 'extended'
                    ? lang === 'ar'
                      ? 'معاينة موضع الإضافة في الكتاب'
                      : 'Preview Placement in Book'
                    : lang === 'ar'
                      ? 'معاينة هذا الفصل في كتابي'
                      : 'Preview This Chapter in My Book'}
                </span>
              </button>
              <button
                type="button"
                onClick={onGoToOrder}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-lapis border border-rule-strong hover:border-lapis rounded-md bg-card cursor-pointer"
              >
                <span>{s.goToOrderBtn}</span>
                <DirArrow className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectChapter(null)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-ink-muted hover:text-ink rounded-md cursor-pointer"
              >
                <BackArrow className="w-4 h-4" />
                <span>
                  {lang === 'ar' ? 'العودة إلى الأبواب والفصول' : 'Back to Branches'}
                </span>
              </button>
            </div>
          </div>

          {nextChapter && (
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => {
                  onSelectChapter(nextChapter.id);
                  setActiveTab('test');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 text-sm font-medium text-lapis hover:underline cursor-pointer"
              >
                <span>
                  {s.nextChapter}: {nextChapter.title[lang]}
                </span>
                <DirArrow className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
