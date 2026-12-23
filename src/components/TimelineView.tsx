import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Lock, Pause, Play, RotateCcw } from 'lucide-react';
import { t } from '../data/uiStrings';
import type { ChapterDefinition, ChapterScore, Language } from '../types/platform';

const STAGES_IMG = '/src/assets/images/developmental_stages_triptych_1797748898898.jpg';

interface TimelineViewProps {
  lang: Language;
  chapters: ChapterDefinition[];
  scores: Record<string, ChapterScore>;
  onOpenChapter: (chapterId: string) => void;
  onGoToOrder: () => void;
}

export function TimelineView({
  lang,
  chapters,
  scores,
  onOpenChapter,
  onGoToOrder,
}: TimelineViewProps) {
  const s = t(lang);
  const DirArrow = lang === 'ar' ? ArrowLeft : ArrowRight;
  const devChapters = chapters.filter((c) => c.group === 'development');

  const [breathingActive, setBreathingActive] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(4);

  useEffect(() => {
    if (!breathingActive) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        setPhaseIdx((p) => (p + 1) % 4);
        return 4;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [breathingActive]);

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-8 py-12 space-y-14">
      <div className="max-w-3xl space-y-3">
        <div className="text-xs font-medium text-bronze">
          {lang === 'ar'
            ? 'عرض تشويقي مختصر · الفصول 6 إلى 9'
            : 'Brief Teaser Overview · Chapters 6–9'}
        </div>
        <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-ink text-balance">
          {s.journeyTitle}
        </h1>
        <p className="text-base leading-relaxed text-ink-muted">
          {lang === 'ar'
            ? 'لمحة سريعة عن المسار النمائي والخبرات الصعبة كما يُدرَس في كتابك الشخصي الكامل (200 صفحة · $10).'
            : 'A concise overview of the developmental and trauma-informed path explored in depth inside your complete 200-page book ($10).'}
        </p>
      </div>

      <div className="rounded-xl overflow-hidden bg-surface aspect-[16/6]">
        <img
          src={STAGES_IMG}
          alt={lang === 'ar' ? 'مراحل تطور الشخصية' : 'Architectural triptych of life stages'}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Concise teaser stage rows */}
      <div className="divide-y divide-rule border-y border-rule">
        {devChapters.map((ch) => {
          const pct = scores[ch.id]?.completionPercent ?? 0;
          return (
            <div
              key={ch.id}
              className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-5"
            >
              <div className="flex items-start gap-5 max-w-2xl">
                <span className="font-editorial text-2xl font-bold text-bronze tabular-nums shrink-0 w-9">
                  0{ch.number}
                </span>
                <div className="space-y-1">
                  <div className="text-xs text-ink-subtle tabular-nums">
                    {pct}% {lang === 'ar' ? 'مكتمل' : 'complete'}
                    <span aria-hidden="true" className="mx-2">·</span>
                    {lang === 'ar' ? '20 صفحة في الكتاب الكامل' : '20 pages in full book'}
                  </div>
                  <h2 className="font-editorial text-2xl font-bold text-ink">
                    {ch.title[lang]}
                  </h2>
                  <p className="text-sm text-ink-muted">{ch.subtitle[lang]}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenChapter(ch.id)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-lapis border border-rule-strong hover:border-lapis rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-center"
              >
                <span>{s.openChapter}</span>
                <DirArrow className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Compact calming anchor + teaser CTA */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 bg-card border border-rule rounded-xl p-7 flex flex-col items-center text-center justify-center space-y-4">
          <div className="text-xs font-medium text-bronze">
            {lang === 'ar' ? 'وقفة تهدئة سريعة' : 'Quick Grounding Pause'}
          </div>
          <div
            className={`w-24 h-24 rounded-full border-2 flex flex-col items-center justify-center transition-transform duration-1000 ${
              breathingActive
                ? phaseIdx === 0 || phaseIdx === 1
                  ? 'scale-110 border-lapis bg-lapis-soft'
                  : 'scale-95 border-sage bg-sage-soft'
                : 'scale-100 border-rule-strong bg-paper'
            }`}
          >
            <span className="font-editorial text-2xl font-bold text-ink tabular-nums">
              {breathingActive ? secondsLeft : '4'}
            </span>
          </div>
          <div className="text-sm font-medium text-ink">
            {breathingActive ? s.breathPhases[phaseIdx] : s.breathPhases[0]}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setBreathingActive((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-lapis hover:bg-lapis-hover rounded-md cursor-pointer"
            >
              {breathingActive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{breathingActive ? s.stopBreathing : s.startBreathing}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setBreathingActive(false);
                setPhaseIdx(0);
                setSecondsLeft(4);
              }}
              aria-label="Reset timer"
              className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-rule text-ink-muted hover:text-ink cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 bg-surface border border-rule rounded-xl p-7 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <Lock className="w-5 h-5 text-bronze" />
            <h3 className="font-editorial text-2xl font-bold text-ink">
              {lang === 'ar'
                ? 'القراءة العميقة لردود فعلك ضمن الكتاب الكامل ($10)'
                : 'Deep Pattern Analysis Lives Inside the $10 Book'}
            </h3>
            <p className="text-sm leading-relaxed text-ink-muted">
              {lang === 'ar'
                ? 'يشرح الكتاب الكامل استجابات الحماية (المواجهة، الهروب، التجمّد، الإرضاء) مع تمارين التأريض والرسائل التأملية المخصّصة لحالتك، وتتم مراجعته يدوياً قبل التسليم عبر البريد أو واتساب.'
                : 'The full verified 200-page edition covers protective survival responses, tailored exercises, and guided journaling reviewed carefully before delivery by Email or WhatsApp.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToOrder}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-lapis hover:bg-lapis-hover rounded-md self-start cursor-pointer"
          >
            <span>{s.goToOrderBtn}</span>
            <DirArrow className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
