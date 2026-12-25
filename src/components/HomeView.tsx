import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, ChevronDown } from 'lucide-react';
import {
  EXTENDED_BATTERY_CHAPTERS,
  GRAND_TOTAL_QUESTIONS_COUNT,
} from '../data/chapters';
import { t } from '../data/uiStrings';
import type {
  BilingualText,
  ChapterDefinition,
  ChapterScore,
  Language,
  ViewRoute,
} from '../types/platform';

const HERO_IMG = '/src/assets/images/hero_self_discovery_editorial_1797748896741.jpg';
const BOOK_COVER_IMG = '/src/assets/images/book_cover_monograph_1797748895924.jpg';
const STAGES_IMG = '/src/assets/images/developmental_stages_triptych_1797748898898.jpg';
const SANCTUARY_IMG = '/src/assets/images/trauma_healing_sanctuary_1797748897509.jpg';

interface HomeViewProps {
  lang: Language;
  chapters: ChapterDefinition[];
  scores: Record<string, ChapterScore>;
  fullName: string;
  bookPhrase: BilingualText;
  onOpenChapter: (chapterId: string) => void;
  onNavigate: (view: ViewRoute) => void;
}

export function HomeView({
  lang,
  chapters,
  scores,
  fullName,
  bookPhrase,
  onOpenChapter,
  onNavigate,
}: HomeViewProps) {
  const s = t(lang);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const DirArrow = lang === 'ar' ? ArrowLeft : ArrowRight;
  const coreChapters = chapters.filter((c) => c.group === 'core');
  const devChapters = chapters.filter((c) => c.group === 'development');

  const allWithExtended = [...chapters, ...EXTENDED_BATTERY_CHAPTERS];
  const completedChaptersCount = chapters.filter(
    (c) => (scores[c.id]?.completionPercent ?? 0) >= 100,
  ).length;
  const reviewedQuestions = allWithExtended.reduce(
    (sum, c) =>
      sum + (scores[c.id]?.answeredCount ?? 0) + (scores[c.id]?.skippedCount ?? 0),
    0,
  );
  const nextIncompleteChapter =
    chapters.find((c) => (scores[c.id]?.completionPercent ?? 0) < 100) ??
    chapters[0];
  const overallPct = Math.round(
    (reviewedQuestions / Math.max(1, GRAND_TOTAL_QUESTIONS_COUNT)) * 100,
  );

  const displayName =
    fullName.trim() ||
    (lang === 'ar' ? 'القارئ الكريم' : 'Honored Reader');

  const faqs =
    lang === 'ar'
      ? [
          {
            q: 'هل «اكتشف ذاتك» اختبار نفسي تشخيصي أو طبي؟',
            a: 'لا. المنصة أداة استكشافية وتثقيفية مبنية على أطر علم النفس المعترف بها لمساعدتك على فهم أنماطك، ولا تقدّم تشخيصاً سريرياً ولا تغني عن استشارة مختص مرخّص.',
          },
          {
            q: 'لماذا يتم الطلب والتأكيد عبر واتساب مقابل 10 دولار؟',
            a: 'لغايتين واضحتين: أولاً لأن الكتاب الكامل (200 صفحة) خدمة مدفوعة بقيمة 10 دولار، وثانياً لمراجعة دقة واكتمال الكتاب وتنسيق اسمك وعبارتك يدوياً قبل إرساله إليك.',
          },
          {
            q: 'كيف سأستلم كتابي الكامل بعد تأكيد الدفع؟',
            a: 'يمكنك اختيار الاستلام عبر واتساب أو عبر البريد الإلكتروني بصيغة PDF جاهزة للقراءة والطباعة، وذلك بعد التواصل على ‎+962 77 079 5947.',
          },
          {
            q: 'هل إجاباتي وكتاباتي الحساسة آمنة وخاصة؟',
            a: 'نعم. جميع إجاباتك وخواطرك تُحفظ محلياً داخل متصفحك فقط، ولا تُرسل تلقائياً لأي خادم. كما يتيح فصل الخبرات الصعبة تخطّي أي سؤال لا ترتاح له.',
          },
          {
            q: 'هل يمكنني اختيار لغة الكتاب (العربية أو الإنجليزية)؟',
            a: 'بالتأكيد. يدعم الموقع اللغتين بالكامل مع اتجاه RTL للعربية وLTR للإنجليزية، ويمكنك تحديد اللغة التي تفضّلها عند الطلب.',
          },
        ]
      : [
          {
            q: 'Is Discover Yourself a clinical or diagnostic test?',
            a: 'No. It is an exploratory psychoeducational tool informed by established psychology frameworks. It never renders clinical diagnoses or replaces a licensed professional.',
          },
          {
            q: 'Why is the $10 book ordered and confirmed on WhatsApp?',
            a: 'For two clear reasons: the complete 200-page monograph is a paid $10 service, and every book is manually reviewed for accuracy and completeness before delivery.',
          },
          {
            q: 'How will I receive my finished PDF book?',
            a: 'You choose delivery via WhatsApp or Email once payment is confirmed at +962 77 079 5947.',
          },
          {
            q: 'Are my personal and sensitive answers kept private?',
            a: 'Yes. All answers stay strictly inside your browser storage and are never uploaded automatically. Sensitive chapters allow skipping any item freely.',
          },
          {
            q: 'Can I receive my book in Arabic or English?',
            a: 'Yes. Both languages are fully supported with authentic RTL Arabic and LTR English typography.',
          },
        ];

  const steps =
    lang === 'ar'
      ? [
          {
            num: '01',
            title: 'أجب عن الفصول التسعة',
            desc: 'خلال 12–15 دقيقة من التأمل الهادئ، مع حفظ تلقائي على جهازك وإمكانية تخطّي الأسئلة الحساسة.',
          },
          {
            num: '02',
            title: 'عاين غلافك واطلب ($10)',
            desc: 'أضف اسمك وعبارتك الخاصة، ثم أرسل رسالة الطلب وملف JSON عبر واتساب ‎+962 77 079 5947.',
          },
          {
            num: '03',
            title: 'مراجعة دقيقة وتسليم شخصي',
            desc: 'بعد تأكيد الدفع نراجع اكتمال كتابك (200 صفحة) ونرسله إليك بصيغة PDF عبر واتساب أو البريد.',
          },
        ]
      : [
          {
            num: '01',
            title: 'Complete the 9 Chapters',
            desc: 'About 12–15 minutes of calm reflection, saved locally with optional skipping on sensitive items.',
          },
          {
            num: '02',
            title: 'Preview & Order ($10)',
            desc: 'Personalize your cover name and epigraph, then send your request and JSON file via WhatsApp.',
          },
          {
            num: '03',
            title: 'Reviewed Personal Delivery',
            desc: 'After confirming payment, your complete 200-page PDF is verified and sent by Email or WhatsApp.',
          },
        ];

  return (
    <div className="space-y-24 pb-10">
      {/* 1. Asymmetric 2-Column Editorial Hero */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 pt-10 md:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs font-medium tracking-wide text-bronze">
              {lang === 'ar'
                ? 'منصة ثنائية اللغة للاستكشاف والتثقيف النفسي'
                : 'Bilingual Psychoeducation & Self-Discovery'}
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-ink text-balance leading-[1.28]">
              {s.heroTitle}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-ink-muted max-w-xl">
              {s.heroSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('assessments')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-lapis hover:bg-lapis-hover rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{s.primaryCta}</span>
                <DirArrow className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('book')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-ink border border-rule-strong hover:border-lapis hover:text-lapis rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>{s.heroSecondary}</span>
              </button>
            </div>
            <p className="text-xs leading-relaxed text-ink-subtle pt-2 border-t border-rule max-w-lg">
              {s.disclaimerShort}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] lg:min-h-[440px] rounded-xl overflow-hidden bg-surface">
              <img
                src={HERO_IMG}
                alt={
                  lang === 'ar'
                    ? 'كتاب مفتوح على مكتب حجري مضاء بنور الصباح'
                    : 'Open linen-bound journal resting on a pale limestone desk in morning light'
                }
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width quiet summary strip */}
        <div className="mt-12 pt-8 border-t border-rule grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-1">
            <div className="font-editorial text-2xl font-bold text-ink tabular-nums">5</div>
            <div className="text-xs text-ink-muted">{s.statDomains}</div>
          </div>
          <div className="space-y-1">
            <div className="font-editorial text-2xl font-bold text-ink tabular-nums">4</div>
            <div className="text-xs text-ink-muted">{s.statStages}</div>
          </div>
          <div className="space-y-1">
            <div className="font-editorial text-2xl font-bold text-ink tabular-nums">
              {GRAND_TOTAL_QUESTIONS_COUNT}
            </div>
            <div className="text-xs text-ink-muted">{s.statQuestions}</div>
          </div>
          <div className="space-y-1">
            <div className="font-editorial text-2xl font-bold text-ink tabular-nums">200</div>
            <div className="text-xs text-ink-muted">{s.statPages}</div>
          </div>
        </div>

        {/* Resume progress bar (only appears once user starts answering) */}
        {reviewedQuestions > 0 && (
          <div className="mt-8 bg-surface border border-rule rounded-xl px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5 flex-1 max-w-xl">
              <div className="flex items-center justify-between text-xs text-ink-muted tabular-nums">
                <span className="font-medium text-ink">
                  {lang === 'ar'
                    ? `تقدّمك الحالي: ${completedChaptersCount} من ${chapters.length} فصول مكتملة`
                    : `Your progress: ${completedChaptersCount} of ${chapters.length} chapters completed`}
                </span>
                <span>{overallPct}%</span>
              </div>
              <div className="h-1.5 w-full bg-card rounded-full overflow-hidden">
                <div
                  className="h-full bg-lapis rounded-full transition-all duration-300"
                  style={{ width: `${overallPct}%` }}
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                overallPct >= 100
                  ? onNavigate('book')
                  : onOpenChapter(nextIncompleteChapter.id)
              }
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-lapis bg-card border border-rule-strong hover:border-lapis rounded-md whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>
                {overallPct >= 100
                  ? lang === 'ar'
                    ? 'إكمال طلب الكتاب ($10)'
                    : 'Complete Book Order ($10)'
                  : lang === 'ar'
                    ? `أكمل: ${nextIncompleteChapter.title.ar}`
                    : `Resume: ${nextIncompleteChapter.title.en}`}
              </span>
              <DirArrow className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </section>

      {/* How It Works — 3 Clear Steps */}
      <section className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-y border-rule py-10">
          {steps.map((st) => (
            <div key={st.num} className="space-y-2">
              <div className="font-editorial text-xl font-bold text-bronze tabular-nums">
                {st.num}
              </div>
              <h3 className="font-editorial text-xl font-bold text-ink">{st.title}</h3>
              <p className="text-sm leading-relaxed text-ink-muted">{st.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Five Core Psychological Domains */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 space-y-10">
        <div className="max-w-2xl space-y-3">
          <div className="text-xs font-medium text-bronze">{s.sectionCoreKicker}</div>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-ink text-balance">
            {s.sectionCoreTitle}
          </h2>
          <p className="text-base leading-relaxed text-ink-muted">{s.sectionCoreDesc}</p>
        </div>

        <div className="divide-y divide-rule border-y border-rule">
          {coreChapters.map((ch) => {
            const sc = scores[ch.id];
            const pct = sc?.completionPercent ?? 0;
            const statusText =
              pct >= 100 ? s.completed : pct > 0 ? s.inProgress : s.notStarted;
            const statusColor =
              pct >= 100
                ? 'text-sage'
                : pct > 0
                  ? 'text-lapis'
                  : 'text-ink-subtle';

            return (
              <div
                key={ch.id}
                className="py-7 flex flex-col md:flex-row md:items-center justify-between gap-6 group"
              >
                <div className="flex items-start gap-6 max-w-2xl">
                  <span className="font-editorial text-2xl font-bold text-bronze tabular-nums shrink-0 w-9">
                    0{ch.number}
                  </span>
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-ink-subtle tabular-nums">
                      <span className={statusColor}>{statusText}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {ch.questions.length}{' '}
                        {lang === 'ar' ? 'سؤالاً' : 'items'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{lang === 'ar' ? '20 صفحة في الكتاب' : '20 book pages'}</span>
                    </div>
                    <h3 className="font-editorial text-2xl font-bold text-ink group-hover:text-lapis transition-colors">
                      {ch.title[lang]}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {ch.subtitle[lang]}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 md:shrink-0">
                  <button
                    type="button"
                    onClick={() => onOpenChapter(ch.id)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-lapis border border-rule-strong hover:border-lapis hover:bg-lapis-soft rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>
                      {pct >= 100
                        ? s.viewAnalysis
                        : pct > 0
                          ? s.continueChapter
                          : s.openChapter}
                    </span>
                    <DirArrow className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Developmental Stages & Trauma-Informed Section */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <div className="text-xs font-medium text-bronze">{s.sectionDevKicker}</div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-ink text-balance">
              {s.sectionDevTitle}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-ink-muted">{s.sectionDevDesc}</p>
          </div>
        </div>

        <div className="rounded-xl overflow-hidden bg-surface aspect-[16/7]">
          <img
            src={STAGES_IMG}
            alt={
              lang === 'ar'
                ? 'ثلاثة أقواس حجرية تمثّل مراحل الطفولة والمراهقة والشباب'
                : 'Three receding limestone arches symbolizing childhood, adolescence, and adulthood'
            }
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
          {devChapters.map((ch) => {
            const sc = scores[ch.id];
            const pct = sc?.completionPercent ?? 0;
            return (
              <div
                key={ch.id}
                className="bg-card border border-rule rounded-xl p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="text-xs text-ink-subtle tabular-nums">
                    {lang === 'ar' ? `الفصل ${ch.number}` : `Chapter ${ch.number}`}
                    <span aria-hidden="true" className="mx-2">·</span>
                    {ch.questions.length} {lang === 'ar' ? 'سؤالاً' : 'items'}
                    <span aria-hidden="true" className="mx-2">·</span>
                    {pct}%
                  </div>
                  <h3 className="font-editorial text-2xl font-bold text-ink">
                    {ch.title[lang]}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {ch.subtitle[lang]}
                  </p>
                </div>
                <div className="pt-4 border-t border-rule flex items-center justify-between gap-4">
                  <span className="text-xs text-ink-subtle truncate">
                    {ch.frameworkName[lang]}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenChapter(ch.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-lapis hover:text-lapis-hover whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{s.openChapter}</span>
                    <DirArrow className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3b. New Addition: Original 6-Axis Extended Battery & Validity Layer */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 space-y-8">
        <div className="bg-card border border-rule rounded-2xl p-7 sm:p-10 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-rule pb-5">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-medium text-bronze">
                {lang === 'ar'
                  ? 'إضافة جديدة · بنود أصلية غير منسوخة (64 بنداً)'
                  : 'New Addition · Original Non-Proprietary Items (64 Items)'}
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink">
                {lang === 'ar'
                  ? 'البطارية الموسّعة (6 محاور + طبقة الصدق والاتساق)'
                  : 'Extended Battery (6 Axes + Validity & Consistency Layer)'}
              </h2>
              <p className="text-sm leading-relaxed text-ink-muted">
                {lang === 'ar'
                  ? 'صُمِّمت هذه البنود حصرياً للمنصة استناداً إلى أطر نفسية مفتوحة (دون نسخ CTQ-SF أو YSQ أو ECR-R)، وتضيف قراءةً دقيقةً لمؤشر المثالية الدفاعية، وقواعد التناقض، وحارس الأمان، وتمارين الـ 7 أيام داخل كتابك المخصّص.'
                  : 'Authored strictly for this platform from open psychological theory (never copying CTQ-SF, YSQ, or ECR-R). Adds Defensive Idealization checks, contradiction flags, a Safety Gate, and 7-day exercises directly inside your $10 monograph.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenChapter('ext-ec')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-lapis border border-rule-strong hover:border-lapis hover:bg-lapis-soft rounded-md transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
            >
              <span>
                {lang === 'ar' ? 'ابدأ البطارية الموسّعة' : 'Start Extended Battery'}
              </span>
              <DirArrow className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
            {EXTENDED_BATTERY_CHAPTERS.slice(0, 6).map((ax) => {
              const code = ax.subscales[0]?.id ?? '';
              const pct = scores[ax.id]?.completionPercent ?? 0;
              return (
                <button
                  key={ax.id}
                  type="button"
                  onClick={() => onOpenChapter(ax.id)}
                  className="text-start border-t border-rule pt-3 space-y-1 hover:border-lapis transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between text-bronze tabular-nums">
                    <span className="font-semibold">{code}</span>
                    <span>{pct}%</span>
                  </div>
                  <div className="font-editorial text-base font-bold text-ink">
                    {ax.title[lang]}
                  </div>
                  <div className="text-ink-subtle tabular-nums">
                    {ax.questions.length} {lang === 'ar' ? 'بنود' : 'items'}
                  </div>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => onOpenChapter('ext-validity')}
              className="text-start border-t border-rule pt-3 space-y-1 hover:border-lapis transition-colors cursor-pointer sm:col-span-2"
            >
              <div className="flex items-center justify-between text-bronze tabular-nums">
                <span className="font-semibold">VL-1 — VL-4</span>
                <span>{scores['ext-validity']?.completionPercent ?? 0}%</span>
              </div>
              <div className="font-editorial text-base font-bold text-ink">
                {lang === 'ar'
                  ? 'مقياس الصدق والاتساق (المثالية الدفاعية)'
                  : 'Validity & Consistency Layer (Defensive Idealization)'}
              </div>
              <div className="text-ink-subtle">
                {lang === 'ar'
                  ? '4 بنود تحقق لا تدخل في المجموع بل تحمي دقة التحليل داخل الكتاب.'
                  : '4 check items excluded from totals to protect interpretive honesty.'}
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 4. Personalized 200-Page Monograph Showcase */}
      <section className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="bg-surface rounded-2xl p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[300px] aspect-[3/4] rounded-lg overflow-hidden book-sheet bg-lapis">
              <img
                src={BOOK_COVER_IMG}
                alt={
                  lang === 'ar'
                    ? 'غلاف كتاب اكتشف ذاتك باللون الكحلي العميق والبرونز'
                    : 'Deep lapis linen hardcover book artwork with subtle bronze geometric motif'
                }
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1f3a]/85 via-[#0d1f3a]/25 to-[#0d1f3a]/40 flex flex-col items-center justify-between p-6 text-center text-[#f7f3eb]">
                <div className="text-[11px] tracking-widest opacity-85">
                  {lang === 'ar'
                    ? 'إصدار شخصي · 200 صفحة · $10'
                    : 'Personal Edition · 200 Pages · $10'}
                </div>
                <div className="space-y-2">
                  <div className="font-editorial text-2xl font-bold">{s.brand}</div>
                  <div className="text-sm font-medium opacity-90">{displayName}</div>
                </div>
                <div className="text-[11px] leading-relaxed opacity-85 max-w-[22ch] line-clamp-3">
                  {bookPhrase[lang]}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="text-xs font-medium text-bronze">{s.sectionBookKicker}</div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-ink text-balance">
              {s.sectionBookTitle}
            </h2>
            <p className="text-base leading-relaxed text-ink-muted max-w-xl">
              {s.sectionBookDesc}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-rule-strong/60 text-sm">
              <div className="space-y-1">
                <div className="font-semibold text-ink tabular-nums">$10 USD</div>
                <div className="text-xs text-ink-muted">
                  {lang === 'ar'
                    ? 'تأكيد الدفع عبر واتساب'
                    : 'Payment confirmed on WhatsApp'}
                </div>
              </div>
              <div className="space-y-1">
                <div className="font-semibold text-ink tabular-nums">200</div>
                <div className="text-xs text-ink-muted">
                  {lang === 'ar'
                    ? 'مراجعة يدوية للاكتمال والدقة'
                    : 'Quality & accuracy review'}
                </div>
              </div>
              <div className="space-y-1">
                <div className="font-semibold text-ink">
                  {lang === 'ar' ? 'واتساب أو بريد' : 'WhatsApp or Email'}
                </div>
                <div className="text-xs text-ink-muted tabular-nums" dir="ltr">
                  +962 77 079 5947
                </div>
              </div>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('book')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-lapis hover:bg-lapis-hover rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>{s.heroSecondary}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Scientific Integrity & Local Privacy Sanctuary */}
      <section className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 rounded-xl overflow-hidden bg-surface min-h-[260px]">
            <img
              src={SANCTUARY_IMG}
              alt={
                lang === 'ar'
                  ? 'ماء هادئ وحصى ناعمة ترمز إلى الأمان والخصوصية النفسية'
                  : 'Calm morning water ripples beside river stones symbolizing safety and privacy'
              }
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <div className="text-xs font-medium text-bronze">
              {lang === 'ar' ? 'المنهجية والخصوصية' : 'Ethics & Privacy'}
            </div>
            <h2 className="font-editorial text-3xl font-bold text-ink">
              {s.privacyHeading}
            </h2>
            <p className="text-base leading-relaxed text-ink-muted">{s.privacyBody}</p>
            <div className="pt-3 border-t border-rule text-xs leading-relaxed text-ink-subtle">
              {lang === 'ar'
                ? 'أطر مرجعية: نموذج العوامل الخمسة (Costa & McCrae)، الذكاء العاطفي (Mayer & Salovey)، نظرية التعلق (Bowlby & ECR)، المواجهة (Lazarus & Carver)، تقرير المصير (Deci & Ryan)، مراحل إريكسون، والإطار الواعي بالصدمة (Herman).'
                : 'Informed by Costa & McCrae (Big Five), Mayer & Salovey (EI), Bowlby & ECR (Attachment), Lazarus & Carver (Coping), Deci & Ryan (SDT), Erikson (Development), and Herman (Trauma-Informed Care).'}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Concise FAQ Accordion */}
      <section className="max-w-4xl mx-auto px-5 md:px-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="text-xs font-medium text-bronze">
            {lang === 'ar' ? 'إجابات سريعة' : 'Quick Answers'}
          </div>
          <h2 className="font-editorial text-3xl font-bold text-ink">
            {lang === 'ar' ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
          </h2>
        </div>

        <div className="divide-y divide-rule border-y border-rule">
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-start py-1 cursor-pointer"
                >
                  <span className="font-medium text-base text-ink">{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-ink-muted shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-lapis' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pt-2.5 pb-1 text-sm leading-relaxed text-ink-muted max-w-3xl">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
