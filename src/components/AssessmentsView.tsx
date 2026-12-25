import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, Lock } from 'lucide-react';
import { SubscaleBars } from './Charts';
import { ParadoxTeaserCard } from './ParadoxTeaserCard';
import { OE_QUESTIONS } from '../data/assessmentSchema';
import {
  getAccreditationCard,
  INTERNAL_SCALE_PROTOCOL,
} from '../data/scientificAccreditation';
import { t } from '../data/uiStrings';
import { computeExtendedScoring } from '../utils/extendedScoring';
import type {
  ChapterDefinition,
  ChapterScore,
  Language,
  LikertValue,
} from '../types/platform';

type ChapterTab = 'test' | 'preview';
type QuestionLayout = 'focus' | 'list';

interface AssessmentsViewProps {
  lang: Language;
  chapters: ChapterDefinition[];
  scores: Record<string, ChapterScore>;
  answers: Record<string, LikertValue>;
  notes: Record<string, string>;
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
  const [filter, setFilter] = useState<'all' | 'core' | 'development' | 'extended'>('all');
  const [activeTab, setActiveTab] = useState<ChapterTab>('test');
  const [questionLayout, setQuestionLayout] = useState<QuestionLayout>('focus');
  const [focusIdx, setFocusIdx] = useState(0);

  const activeChapter = selectedChapterId
    ? chapters.find((c) => c.id === selectedChapterId) ?? null
    : null;

  const extendedScoring = useMemo(
    () => computeExtendedScoring(answers, notes),
    [answers, notes],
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

  if (!activeChapter) {
    const visibleChapters =
      filter === 'all' ? chapters : chapters.filter((c) => c.group === filter);
    const totalDone = chapters.filter(
      (c) => (scores[c.id]?.completionPercent ?? 0) >= 100,
    ).length;

    return (
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-12 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-medium text-bronze tabular-nums">
              {lang === 'ar'
                ? `${totalDone} / ${chapters.length} فصول مكتملة · الوقت المتوقع ~12–15 دقيقة`
                : `${totalDone} / ${chapters.length} chapters completed · ~12–15 min total`}
            </div>
            <h1 className="font-editorial text-4xl font-bold text-ink">
              {s.navAssessments}
            </h1>
            <p className="text-sm leading-relaxed text-ink-muted">
              {lang === 'ar'
                ? 'يعرض الموقع ملخصاً تشويقياً مختصراً فقط؛ وتُحفظ التحليلات الكاملة والتمارين والإرشادات والأقوال داخل كتابك المخصّص (200 صفحة · $10) بعد تأكيد الطلب عبر واتساب.'
                : 'The website shows a brief teaser preview only. Full analyses, exercises, guidance, and curated quotes are delivered inside your verified 200-page book ($10).'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-surface rounded-lg border border-rule self-start">
            {(
              [
                { id: 'all', label: s.filterAll },
                { id: 'core', label: s.filterCore },
                { id: 'development', label: s.filterDev },
                {
                  id: 'extended',
                  label:
                    lang === 'ar'
                      ? 'البطارية الموسّعة (6 محاور + صدق)'
                      : 'Extended Battery (6 Axes + Validity)',
                },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id)}
                className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  filter === btn.id
                    ? 'bg-card text-ink shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {(filter === 'all' || filter === 'core') && (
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

        {(filter === 'all' || filter === 'extended') && (
          <div className="bg-surface border border-rule rounded-xl px-5 py-4 text-xs leading-relaxed text-ink-muted">
            {lang === 'ar'
              ? 'إضافة جديدة — البطارية الأصلية للمنصة (60 بنداً في 6 محاور + 4 بنود صدق واتساق = 64 بنداً): صُمِّمت كأداة استكشافية أصلية مستلهمة من الأبحاث المفتوحة في التعلّق والأنظمة الأسرية والمخططات دون نسخ أي مقياس تجاري محمي مثل CTQ-SF أو YSQ أو ECR-R، وتُدمَج نتائجها مع قواعد التناقض وحارس الأمان داخل كتابك المخصّص.'
              : 'New Addition — Original Platform Battery (60 items across 6 axes + 4 validity items = 64 items): authored specifically as an exploratory tool grounded in open psychological theory without copying proprietary instruments such as CTQ-SF, YSQ, or ECR-R, integrated with contradiction flags and Safety Gate inside your personalized book.'}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleChapters.map((ch) => {
            const sc = scores[ch.id];
            const pct = sc?.completionPercent ?? 0;
            const isComplete = pct >= 100;
            return (
              <div
                key={ch.id}
                className="bg-card border border-rule rounded-xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-ink-subtle tabular-nums">
                    <span>
                      {ch.group === 'extended'
                        ? ch.id === 'ext-validity'
                          ? lang === 'ar'
                            ? 'طبقة الصدق والاتساق'
                            : 'Validity Layer'
                          : lang === 'ar'
                            ? `محور إضافي · ${ch.subscales[0]?.id ?? ch.number}`
                            : `Extended Axis · ${ch.subscales[0]?.id ?? ch.number}`
                        : lang === 'ar'
                          ? `الفصل ${ch.number}`
                          : `Chapter ${ch.number}`}
                    </span>
                    <span className={isComplete ? 'text-sage font-medium' : ''}>
                      {isComplete ? s.completed : `${pct}%`}
                    </span>
                  </div>
                  <h2 className="font-editorial text-2xl font-bold text-ink">
                    {ch.title[lang]}
                  </h2>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {ch.subtitle[lang]}
                  </p>
                  <div className="h-1.5 w-full bg-surface rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isComplete ? 'bg-sage' : 'bg-lapis'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-rule">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectChapter(ch.id);
                      setActiveTab('test');
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-lapis hover:text-lapis-hover whitespace-nowrap cursor-pointer"
                  >
                    <span>
                      {isComplete
                        ? lang === 'ar'
                          ? 'ملخص تشويقي'
                          : 'Teaser Preview'
                        : pct > 0
                          ? s.continueChapter
                          : s.openChapter}
                    </span>
                    <DirArrow className="w-4 h-4" />
                  </button>
                  <span className="text-xs text-ink-subtle tabular-nums">
                    {ch.questions.length} {lang === 'ar' ? 'سؤال' : 'items'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <ParadoxTeaserCard
          lang={lang}
          scoring={extendedScoring}
          onStartExtended={() => {
            const firstExtended = chapters.find((c) => c.group === 'extended');
            if (firstExtended) {
              onSelectChapter(firstExtended.id);
              setActiveTab('test');
            }
          }}
          onGoToOrder={onGoToOrder}
        />

        {(filter === 'all' || filter === 'extended') && (
          <div className="bg-card border border-rule rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="space-y-1.5 border-b border-rule pb-4">
              <div className="text-xs font-medium text-bronze">
                {lang === 'ar'
                  ? 'طبقة الأسئلة النصية القصيرة (اختيارية · OE-1 إلى OE-3)'
                  : 'Optional Short-Text Narrative Layer (OE-1 to OE-3)'}
              </div>
              <h2 className="font-editorial text-2xl font-bold text-ink">
                {lang === 'ar'
                  ? 'بصمتك السردية الخاصة داخل الكتاب'
                  : 'Your Personal Narrative Fingerprint'}
              </h2>
              <p className="text-xs leading-relaxed text-ink-muted">
                {lang === 'ar'
                  ? 'تُحفظ هذه السطور محلياً فقط لتمنح كتابك لمسةً شخصيةً صادقة دون إطالة، وتخضع تلقائياً لبوابة الأمان قبل التضمين.'
                  : 'Saved strictly locally on your device to personalize your book, and screened by the Safety Gate before rendering.'}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {OE_QUESTIONS.map((oe) => (
                <div key={oe.id} className="space-y-1.5">
                  <label
                    htmlFor={`oe-${oe.id}`}
                    className="flex items-center justify-between gap-2 text-xs font-medium text-ink"
                  >
                    <span>
                      <span className="text-bronze font-semibold me-2">{oe.id}</span>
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
                    className="w-full rounded-md border border-rule bg-paper px-3.5 py-2 text-sm text-ink placeholder:text-ink-subtle focus:border-lapis focus:outline-none"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  const score = scores[activeChapter.id];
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
            <span>{s.backToChapters}</span>
          </button>
          <span className="text-xs text-ink-subtle tabular-nums">
            {s.savedLocally} · {score.completionPercent}%
          </span>
        </div>

        <div className="space-y-2 pt-2">
          <div className="text-xs font-medium text-bronze">
            {activeChapter.group === 'extended'
              ? activeChapter.id === 'ext-validity'
                ? lang === 'ar'
                  ? 'البطارية الأصلية · طبقة الصدق والاتساق (4 بنود تحقق)'
                  : 'Original Battery · Validity & Consistency Layer'
                : lang === 'ar'
                  ? `البطارية الأصلية · محور ${activeChapter.subscales[0]?.id ?? ''}`
                  : `Original Battery · Axis ${activeChapter.subscales[0]?.id ?? ''}`
              : lang === 'ar'
                ? `الفصل ${activeChapter.number} من 9`
                : `Chapter ${activeChapter.number} of 9`}
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-ink">
            {activeChapter.title[lang]}
          </h1>
          <p className="text-sm leading-relaxed text-ink-muted">
            {activeChapter.frameworkName[lang]}
          </p>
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

        {activeChapter.sensitiveNotice && (
          <div className="bg-rose-soft border border-rose-ink/20 rounded-lg px-4 py-3 text-xs leading-relaxed text-rose-ink">
            {activeChapter.sensitiveNotice[lang]}
          </div>
        )}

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

              <p className="font-editorial text-2xl sm:text-3xl font-bold text-ink leading-relaxed">
                {focusedQuestion.text[lang]}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 pt-2">
                {([1, 2, 3, 4, 5] as const).map((val) => {
                  const active = answers[focusedQuestion.id] === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        onAnswer(focusedQuestion.id, val);
                        if (clampedFocus < activeChapter.questions.length - 1) {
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
                      <span>{s.likert[val - 1]}</span>
                    </button>
                  );
                })}
              </div>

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
                          {q.text[lang]}
                        </p>
                      </div>
                      {selected && (
                        <Check
                          className="w-4 h-4 text-sage shrink-0 mt-1"
                          aria-label="Answered"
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
                            {s.likert[val - 1]}
                          </button>
                        );
                      })}
                    </div>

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
                onClick={onGoToOrder}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-lapis hover:bg-lapis-hover rounded-md cursor-pointer"
              >
                <span>{s.goToOrderBtn}</span>
                <DirArrow className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenBookAtChapter(
                    activeChapter.group === 'extended' ? 3 : activeChapter.number,
                  )
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-lapis border border-rule-strong hover:border-lapis rounded-md bg-card cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>
                  {activeChapter.group === 'extended'
                    ? lang === 'ar'
                      ? 'معاينة موضع الإضافة في الكتاب'
                      : 'Preview Placement in Book'
                    : s.openInBook}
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
