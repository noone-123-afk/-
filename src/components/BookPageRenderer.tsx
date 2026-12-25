import { ProfileRadarChart, SubscaleBars } from './Charts';
import { EXTENDED_AXES_META } from '../data/extendedBattery';
import { t } from '../data/uiStrings';
import {
  computeExtendedScoring,
  getAxisBandLabel,
  type ScoringOutputJson,
} from '../utils/extendedScoring';
import {
  computeMergedProfile,
  type MergedProfileResult,
} from '../utils/mergeEngine';
import {
  buildSixChapterPack,
  type SixChapterNumber,
  type SixChapterPack,
} from '../utils/sixChapterBlueprint';
import { buildQuestionInsight, getChapterDepth } from '../data/chapterDepth';
import {
  ASSESSMENT_LINKING_MATRIX,
  getAccreditationCard,
  ROADMAP_90_DAYS,
  SUPERVISOR_REFERENCES,
} from '../data/scientificAccreditation';
import {
  ACCEPTANCE_THOUGHTS,
  buildPersonalizedSynthesisLetter,
  buildTailoredSelfDialogue,
  CHAPTER_COMPANION_BUNDLES,
  COMPARISON_LETTER,
  OPENING_LETTERS,
  PILLAR_META,
  ROADMAP_COMPASS_LETTERS,
} from '../data/companionLetters';
import {
  getPrioritizedDialogues,
  getSafeLiteraryReflections,
  MICRO_EXERCISES,
} from '../data/selfDialoguesLibrary';
import { getBandLabel } from '../utils/scoring';
import type {
  BilingualText,
  BookPage,
  ChapterDefinition,
  ChapterScore,
  Language,
  LikertValue,
} from '../types/platform';

const BOOK_COVER_IMG = '/src/assets/images/calm_modern_cover_1798159397337.jpg';
const BRAND_LOGO_URL =
  '/assets/aistudio/c2f72a4f-8d8a-4dc1-b065-694116b8c717_6a89e507.webp';

interface BookPageRendererProps {
  page: BookPage;
  lang: Language;
  fullName: string;
  bookPhrase: BilingualText;
  bookStartDate: string;
  chapters: ChapterDefinition[];
  scores: Record<string, ChapterScore>;
  answers: Record<string, LikertValue>;
  notes: Record<string, string>;
  editable?: boolean;
  onUpdateNote?: (key: string, value: string) => void;
  precomputedExtended?: ScoringOutputJson;
  precomputedMerged?: MergedProfileResult;
  precomputedSixPack?: SixChapterPack;
}

const SIX_CHAPTER_BY_LEGACY_ID: Record<string, SixChapterNumber> = {
  personality: 1,
  childhood: 2,
  'trauma-reflection': 3,
  attachment: 4,
  coping: 5,
};

export function BookPageRenderer({
  page,
  lang,
  fullName,
  bookPhrase,
  bookStartDate,
  chapters,
  scores,
  answers,
  notes,
  editable = false,
  onUpdateNote,
  precomputedExtended,
  precomputedMerged,
  precomputedSixPack,
}: BookPageRendererProps) {
  const s = t(lang);
  const displayName =
    fullName.trim() || (lang === 'ar' ? 'القارئ الكريم' : 'Honored Reader');
  const chapter = page.chapterId
    ? chapters.find((c) => c.id === page.chapterId) ?? null
    : null;
  const chapterScore = chapter ? scores[chapter.id] : null;
  const extendedScoring = precomputedExtended ?? computeExtendedScoring(answers, notes);
  const mergedProfile =
    precomputedMerged ?? computeMergedProfile(scores, answers, notes, 200);
  const sixChapterPack =
    precomputedSixPack ??
    buildSixChapterPack(answers, notes, mergedProfile.final_ledger.book_id);
  const chapterSlot = chapter ? mergedProfile.chapter_plans[chapter.id] ?? null : null;
  const semanticSixNum = chapter ? SIX_CHAPTER_BY_LEGACY_ID[chapter.id] : undefined;
  const sixSlot = semanticSixNum ? sixChapterPack.chapters[semanticSixNum] : null;
  const actionGuideSlot = sixChapterPack.chapters[6];
  const topAxisId = extendedScoring.priority_ranking[0] ?? 'EM';
  const secondAxisId = extendedScoring.priority_ranking[1] ?? 'EC';
  const topAxisMeta = EXTENDED_AXES_META[topAxisId];
  const activeContradictions = extendedScoring.contradiction_flags.filter(
    (f) => f.triggered,
  );
  const chapterDepth = chapter ? getChapterDepth(chapter.id) : null;
  const chapterBand: 'high' | 'balanced' | 'developing' =
    chapterScore?.overallScore === null || chapterScore?.overallScore === undefined
      ? 'balanced'
      : chapterScore.overallScore >= 68
        ? 'high'
        : chapterScore.overallScore >= 42
          ? 'balanced'
          : 'developing';
  const companionBundle = chapter ? CHAPTER_COMPANION_BUNDLES[chapter.id] ?? null : null;
  const effectiveTone: 'calm' | 'practical' | 'supportive' =
    extendedScoring.safety_gate.triggered
      ? 'supportive'
      : (() => {
          const vals = Object.values(scores)
            .map((sc) => sc.overallScore)
            .filter((v): v is number => v !== null);
          const avg = vals.length > 0 ? vals.reduce((a, b) => a + b, 0) / vals.length : 55;
          return avg >= 68 ? 'practical' : 'calm';
        })();

  if (page.kind === 'cover') {
    const phraseText = bookPhrase[lang].trim();
    const hasCustomName = fullName.trim().length > 0;
    return (
      <div className="relative w-full h-full min-h-[680px] print:min-h-[262mm] rounded-md overflow-hidden bg-gradient-to-b from-[#132c33] via-[#1c4048] to-[#11252b] text-[#f7f3eb] flex flex-col items-center justify-between px-8 py-9 sm:px-12 sm:py-11 text-center">
        {/* Hairline matte-gold inset frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 sm:inset-5 border border-[#c9a35f]/35 rounded-sm"
        />

        {/* Top row: Corner brand logo badge + edition note */}
        <div className="relative z-10 w-full flex items-start justify-between gap-4">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-[#0d2026]/90 border border-[#c9a35f]/40 p-1.5 shadow-sm flex items-center justify-center shrink-0">
            <img
              src={BRAND_LOGO_URL}
              alt={s.brand}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </div>
          <div className={`text-[11px] sm:text-xs font-medium text-[#d8be8a] text-end pt-1 ${lang === 'en' ? 'tracking-wider' : ''}`}>
            {lang === 'ar'
              ? 'إصدار شخصي مخصّص · 200 صفحة'
              : 'PERSONALIZED EDITION · 200 PAGES'}
          </div>
        </div>

        {/* Centerpiece: Modern, serene, encouraging dawn illustration + title */}
        <div className="relative z-10 w-full max-w-md flex flex-col items-center space-y-5 my-auto py-4">
          <div className="space-y-2">
            <div className="font-editorial text-4xl sm:text-5xl font-bold text-[#fbf8f1] leading-tight">
              {s.brand}
            </div>
            <div className="h-px w-20 mx-auto bg-[#c9a35f]/70" />
          </div>

          {/* Center cover illustration (cropped cleanly to hide outer woven margin) */}
          <div className="w-full max-w-[340px] sm:max-w-[370px] rounded-2xl overflow-hidden border border-[#c9a35f]/45 shadow-[0_14px_38px_-12px_rgba(0,0,0,0.45)] bg-[#142e35]">
            <div className="relative w-full aspect-[4/3] overflow-hidden">
              <img
                src={BOOK_COVER_IMG}
                alt={
                  lang === 'ar'
                    ? 'غلاف كتاب اكتشف ذاتك — طريق هادئ نحو الفهم والسكينة'
                    : 'Discover Yourself cover artwork — a serene path toward clarity'
                }
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center scale-[1.03]"
              />
            </div>
          </div>

          <div className="space-y-2.5 pt-1 max-w-sm">
            <div className={`text-lg sm:text-xl font-semibold text-[#f7f3eb] ${lang === 'en' ? 'tracking-wide' : ''}`}>
              {hasCustomName
                ? displayName
                : lang === 'ar'
                  ? 'نسخة قارئ خاصة'
                  : 'Private Reader Edition'}
            </div>
            {phraseText && (
              <p className="font-editorial text-base sm:text-lg leading-relaxed text-[#e6dfd1]">
                «{phraseText}»
              </p>
            )}
          </div>
        </div>

        {/* Footer metadata */}
        <div className="relative z-10 w-full flex items-center justify-between gap-4 border-t border-[#c9a35f]/25 pt-3 text-[11px] text-[#cfd9d8] tabular-nums">
          <span>
            {lang === 'ar' ? 'رحلة تأمل واستكشاف ذاتي' : 'Self-Discovery & Reflection'}
          </span>
          <span dir="ltr" className="bidi-ltr">
            {bookStartDate}
          </span>
        </div>
      </div>
    );
  }

  const renderNoteBlock = (noteKey: string, labelText: string, lineCount = 5) => {
    const val = notes[noteKey] ?? '';
    if (editable && onUpdateNote) {
      return (
        <div className="space-y-2 pt-3">
          <label className="block text-xs font-semibold text-lapis">{labelText}</label>
          <textarea
            rows={lineCount}
            value={val}
            onChange={(e) => onUpdateNote(noteKey, e.target.value)}
            placeholder={s.yourNotePlaceholder}
            className="w-full rounded-md border border-rule bg-paper/70 px-3.5 py-2.5 text-sm leading-relaxed text-ink placeholder:text-ink-subtle focus:border-lapis focus:outline-none"
          />
        </div>
      );
    }
    return (
      <div className="space-y-2 pt-3">
        <div className="text-xs font-semibold text-lapis">{labelText}</div>
        {val ? (
          <div className="text-sm leading-7 text-ink whitespace-pre-wrap border-b border-rule pb-3">
            {val}
          </div>
        ) : (
          <div className="space-y-5 pt-2">
            {Array.from({ length: lineCount }).map((_, idx) => (
              <div key={idx} className="h-px bg-rule" />
            ))}
          </div>
        )}
      </div>
    );
  };

  let body: React.ReactNode = null;

  switch (page.kind) {
    case 'disclaimer':
      body = (
        <div className="space-y-4 text-sm leading-8 text-ink-muted">
          <p className="book-dropcap text-ink leading-8">
            {lang === 'ar'
              ? 'يُعدّ هذا الكتاب مادةً إرشاديةً وتثقيفيةً مخصّصة للاستكشاف الذاتي والتأمل الواعي، صُمّمت بالاستناد إلى أطر الإرشاد التربوي والتثقيف النفسي المعترف بها. هذا الكتاب ليس تشخيصاً إكلينيكياً أو طبياً، ولا يُعدّ بديلاً عن المرشد النفسي أو الطبيب المختص المرخّص في أي حال.'
              : 'This book is a personalized educational and guidance resource designed for self-reflection and awareness, informed by recognized counseling and psychoeducational frameworks. It is not a clinical or medical diagnosis and never replaces a licensed counselor, psychologist, or physician.'}
          </p>

          <div className="rounded-lg border border-rule bg-surface/65 p-4 text-xs leading-7 text-ink-muted space-y-2">
            <div className="font-semibold text-lapis">
              {lang === 'ar'
                ? 'آلية الخصوصية وحفظ البيانات وحدود القياس'
                : 'Privacy, Data Storage & Measurement Scope'}
            </div>
            <p className="text-ink">
              {lang === 'ar'
                ? `أُعدّت هذه النسخة باسم «${displayName}». لا تدّعي المنصة تقديم قياس سريري مرخّص أو أداة تشخيص معتمدة؛ فجميع النتائج تُعرض كمؤشرات وصفية إرشادية للمساعدة على الفهم والتأمل فقط.`
                : `This copy is prepared for “${displayName}”. The platform makes no claim of providing a licensed clinical measurement or certified diagnostic instrument; results appear strictly as descriptive guidance indicators.`}
            </p>
            <p>
              {lang === 'ar'
                ? 'تُحفظ إجاباتك وملاحظاتك الشخصية محلياً داخل متصفح جهازك أثناء الاستخدام. فقط عند اختيارك الصريح لإرسال طلب إعداد الكتاب تُرسَل بيانات الطلب إلى مالك المنصة لغرض مراجعة النسخة وتجهيزها وتسليمها لك، ولا تُباع أو تُنشر أو تُستخدم لأي تصنيف تشخيصي.'
                : 'Your responses and journal notes remain stored locally inside your own browser during use. Only when you explicitly submit a book order are order details sent to the platform owner solely to review, prepare, and deliver your requested book—never sold, published, or used for clinical profiling.'}
            </p>
          </div>

          <div className="pt-2 border-t border-rule text-xs leading-7 text-ink-muted space-y-1.5">
            <div className="font-semibold text-ink">
              {lang === 'ar'
                ? 'شفافية الملكية الفكرية والمنهجية'
                : 'Intellectual Property & Methodological Transparency'}
            </div>
            <p>
              {lang === 'ar'
                ? 'تعتمد البطارية الموسّعة (60 بنداً في 6 محاور + 4 بنود صدق واتساق = 64 بنداً) على بنود أصلية صُمّمت خصيصاً لمنصة «اكتشف ذاتك» استناداً إلى أطر علمية مفتوحة في التعلّق والأنظمة الأسرية والمخططات، ولا تنسخ أو تدّعي تمثيل أي مقياس سريري تجاري محمي مثل CTQ-SF أو YSQ أو ECR-R.'
                : 'The extended battery (60 items across 6 axes + 4 validity items = 64 items) uses original items authored for Discover Yourself from open attachment, family-systems, and schema literature—never copying or claiming to represent proprietary clinical instruments such as CTQ-SF, YSQ, or ECR-R.'}
            </p>
          </div>

          <div className="rounded-lg border border-bronze/35 bg-bronze-soft/55 px-4 py-3 text-xs leading-6 text-ink">
            <span className="font-semibold text-bronze">
              {lang === 'ar' ? 'الإشراف والمراجعة المنهجية: ' : 'Methodological Review: '}
            </span>
            {lang === 'ar'
              ? 'مراجعة منهجية وإرشادية وفق أطر الإرشاد التربوي والتثقيف النفسي — لا تُعدّ هذه المراجعة شهادة تشخيص فردي أو تقريراً سريرياً.'
              : 'Methodological and guidance review aligned with educational-counseling and psychoeducational frameworks — this review is not an individual diagnostic certificate or clinical report.'}
          </div>

          <div className="pt-3 border-t border-rule text-xs leading-relaxed text-rose-ink">
            {s.footerDisclaimer}
          </div>
        </div>
      );
      break;

    case 'dedication': {
      const phraseText = bookPhrase[lang].trim();
      const hasCustomName = fullName.trim().length > 0;
      body = (
        <div className="flex flex-col items-center justify-center text-center space-y-6 py-16">
          <div className="text-xs text-bronze">
            {hasCustomName
              ? lang === 'ar'
                ? 'إهداء إلى'
                : 'Dedicated to'
              : lang === 'ar'
                ? 'إلى كل قارئ يبحث عن نفسه بهدوء'
                : 'For the reader seeking quiet clarity'}
          </div>
          <div className="font-editorial text-4xl font-bold text-ink">{displayName}</div>
          <div className="h-px w-20 bg-rule-strong" />
          {phraseText && (
            <p className="font-editorial text-2xl leading-relaxed text-lapis max-w-md">
              «{phraseText}»
            </p>
          )}
          <p className="text-xs text-ink-subtle max-w-sm leading-relaxed">
            {lang === 'ar'
              ? 'كُتبت هذه الصفحات لك لا لتقيّمك، بل لتساعدك أن تسمع صوتك الداخلي بوضوحٍ وأمان.'
              : 'These pages exist not to grade you, but to help you hear your own voice with clarity and kindness.'}
          </p>
        </div>
      );
      break;
    }

    case 'guide':
      body = (
        <div className="space-y-5 text-sm leading-8 text-ink-muted">
          <p className="book-dropcap text-ink leading-8">
            {lang === 'ar'
              ? 'يمتدّ هذا الكتاب على مئتي صفحة متوازنة ومنظّمة: عشر صفحات تمهيدية تعرّفك بالكتاب وملفّك العام، تليها تسعة فصول إرشادية بواقع عشرين صفحة لكل فصل، ثم عشر صفحات ختامية تجمع خيوط رحلتك في خطة نموّ هادئة ومتدرّجة لمدّة تسعين يوماً.'
              : 'This edition unfolds across exactly two hundred structured pages: ten opening pages introducing the guide and your profile, nine twenty-page guidance chapters, and ten closing pages weaving your reflections into a calm ninety-day roadmap.'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div className="rounded-lg border border-rule bg-surface/60 px-3.5 py-2.5">
              <div className="font-semibold text-lapis">
                {lang === 'ar' ? 'التمهيد والتعريف' : 'Opening Pages'}
              </div>
              <div className="text-ink-muted tabular-nums">
                {lang === 'ar' ? 'الصفحات ' : 'Pages '}
                <span dir="ltr" className="bidi-ltr">1–10</span>
              </div>
            </div>
            <div className="rounded-lg border border-rule bg-surface/60 px-3.5 py-2.5">
              <div className="font-semibold text-lapis">
                {lang === 'ar' ? 'الفصول التسعة' : 'Nine Chapters'}
              </div>
              <div className="text-ink-muted tabular-nums">
                {lang === 'ar' ? 'الصفحات ' : 'Pages '}
                <span dir="ltr" className="bidi-ltr">11–190</span>
              </div>
            </div>
            <div className="rounded-lg border border-rule bg-surface/60 px-3.5 py-2.5">
              <div className="font-semibold text-lapis">
                {lang === 'ar' ? 'الخاتمة وخطة 90 يوماً' : 'Closing & 90-Day Plan'}
              </div>
              <div className="text-ink-muted tabular-nums">
                {lang === 'ar' ? 'الصفحات ' : 'Pages '}
                <span dir="ltr" className="bidi-ltr">191–200</span>
              </div>
            </div>
          </div>

          <div className="text-xs font-semibold text-bronze pt-1">
            {lang === 'ar'
              ? 'كيف تتكوّن صفحات كل فصل (عشرون صفحة):'
              : 'How each twenty-page chapter is organized:'}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs leading-6">
            <div className="border-t border-rule pt-3 space-y-1">
              <div className="font-semibold text-ink">
                {lang === 'ar'
                  ? 'صفحات الافتتاحية والإطار'
                  : 'Opening & Framework Pages'}
              </div>
              <div className="text-[11px] text-bronze tabular-nums">
                {lang === 'ar' ? 'أوّل 6 صفحات من كل فصل' : 'Pages 1–6 of each chapter'}
              </div>
              <p>
                {lang === 'ar'
                  ? 'مدخل الفصل، الإطار التربوي والمعرفي، وبنود الاستكشاف الذاتي مع إجاباتك المسجّلة.'
                  : 'Chapter opener, educational framework, and exploratory items with your recorded responses.'}
              </p>
            </div>
            <div className="border-t border-rule pt-3 space-y-1">
              <div className="font-semibold text-ink">
                {lang === 'ar'
                  ? 'صفحات التحليل والقراءة التربوية'
                  : 'Analysis & Educational Reading Pages'}
              </div>
              <div className="text-[11px] text-bronze tabular-nums">
                {lang === 'ar' ? 'الصفحات 7 إلى 12 من كل فصل' : 'Pages 7–12 of each chapter'}
              </div>
              <p>
                {lang === 'ar'
                  ? 'المخطط البياني للمؤشرات، قراءة تفصيلية في أبعاد الفصل، وأثرها في الذات والأسرة والعلاقات.'
                  : 'Visual indicator profile, subscale reading, and reflection on self, family, and social life.'}
              </p>
            </div>
            <div className="border-t border-rule pt-3 space-y-1">
              <div className="font-semibold text-ink">
                {lang === 'ar'
                  ? 'صفحات التطبيق والتدريب الإرشادي'
                  : 'Applied Practice & Guidance Pages'}
              </div>
              <div className="text-[11px] text-bronze tabular-nums">
                {lang === 'ar' ? 'الصفحات 13 إلى 18 من كل فصل' : 'Pages 13–18 of each chapter'}
              </div>
              <p>
                {lang === 'ar'
                  ? 'ثلاثة تمارين عملية، ورقة متابعة أسبوعية، وإرشادات وتنبيهات تربوية ونفسية داعمة.'
                  : 'Three practical exercises, a weekly integration sheet, and supportive educational guidance.'}
              </p>
            </div>
            <div className="border-t border-rule pt-3 space-y-1">
              <div className="font-semibold text-ink">
                {lang === 'ar'
                  ? 'صفحات التأمل والكتابة الحرة'
                  : 'Contemplation & Journaling Pages'}
              </div>
              <div className="text-[11px] text-bronze tabular-nums">
                {lang === 'ar' ? 'آخر صفحتين من كل فصل (19–20)' : 'Pages 19–20 of each chapter'}
              </div>
              <p>
                {lang === 'ar'
                  ? 'أقوال وخواطر مختارة مرتبطة بالمحور، ومساحة تأمل وتدوين شخصي حرّ بالوتيرة التي تناسبك.'
                  : 'Curated quotes tied to the theme, and open journaling space at your own pace.'}
              </p>
            </div>
          </div>
        </div>
      );
      break;

    case 'toc': {
      const slice = page.sliceIndex === 0 ? chapters.slice(0, 5) : chapters.slice(5);
      body = (
        <div className="space-y-4">
          {page.sliceIndex === 0 && (
            <div className="flex items-baseline justify-between gap-4 border-b border-rule pb-3 bg-surface/45 px-3 py-2.5 rounded-lg">
              <div className="min-w-0 space-y-1">
                <div className="font-semibold text-base text-lapis leading-relaxed break-words">
                  {lang === 'ar'
                    ? 'الجزء التمهيدي: صفحات الافتتاحية والإطار'
                    : 'Front Matter: Opening & Overview Pages'}
                </div>
                <div className="text-xs text-ink-muted leading-6 break-words">
                  {lang === 'ar'
                    ? 'الغلاف، إخلاء المسؤولية العلمية والخصوصية، الإهداء، دليل القراءة، الفهرس، والملخص البصري'
                    : 'Cover, scientific disclaimer & privacy, dedication, reading guide, contents, and visual overview'}
                </div>
              </div>
              <div className="text-xs font-semibold text-bronze tabular-nums whitespace-nowrap shrink-0">
                <span dir="ltr" className="bidi-ltr">1–10</span>
              </div>
            </div>
          )}

          {slice.map((ch) => {
            const startP = 11 + (ch.number - 1) * 20;
            const endP = startP + 19;
            return (
              <div
                key={ch.id}
                className="flex items-baseline justify-between gap-4 border-b border-rule pb-3.5"
              >
                <div className="min-w-0 space-y-1">
                  <div className="text-base sm:text-lg font-bold text-ink leading-relaxed break-words">
                    {lang === 'ar'
                      ? `الفصل ${ch.number}: ${ch.title.ar}`
                      : `Chapter ${ch.number}: ${ch.title.en}`}
                  </div>
                  <div className="text-xs text-ink-muted leading-6 break-words">
                    {ch.subtitle[lang]}
                  </div>
                </div>
                <div className="text-xs font-semibold text-bronze tabular-nums whitespace-nowrap shrink-0">
                  <span dir="ltr" className="bidi-ltr">
                    {startP}–{endP}
                  </span>
                </div>
              </div>
            );
          })}

          {page.sliceIndex === 1 && (
            <div className="flex items-baseline justify-between gap-4 border-b border-rule pb-3.5 pt-1">
              <div className="min-w-0 space-y-1">
                <div className="text-base sm:text-lg font-bold text-lapis leading-relaxed break-words">
                  {lang === 'ar'
                    ? 'الخاتمة: الخلاصة الإرشادية وخطة 90 يوماً والمراجع'
                    : 'Closing: Guidance Synthesis, 90-Day Plan & References'}
                </div>
                <div className="text-xs text-ink-muted leading-6 break-words">
                  {lang === 'ar'
                    ? 'ربط خيوط الفصول التسعة، خطة عملية لثلاثة أشهر، المراجع العلمية، ومتى يُستعان بمختص، ورسالة إلى المستقبل'
                    : 'Connecting all nine chapters, a three-month action plan, scholarly references, professional support guide, and closing letter'}
                </div>
              </div>
              <div className="text-xs font-semibold text-bronze tabular-nums whitespace-nowrap shrink-0">
                <span dir="ltr" className="bidi-ltr">191–200</span>
              </div>
            </div>
          )}
        </div>
      );
      break;
    }

    case 'executive-summary': {
      const completed = chapters.filter(
        (c) => (scores[c.id]?.answeredCount ?? 0) > 0,
      );
      const topTraits = completed
        .map((c) => ({ ch: c, dom: scores[c.id]?.dominantSubscale }))
        .filter((x) => x.dom !== null && x.dom !== undefined)
        .slice(0, 4);
      const growthAreas = completed
        .map((c) => ({ ch: c, gr: scores[c.id]?.growthSubscale }))
        .filter((x) => x.gr !== null && x.gr !== undefined)
        .slice(0, 4);

      body = (
        <div className="space-y-5 text-sm leading-relaxed">
          <p className="text-ink-muted">
            {lang === 'ar'
              ? `أتمّ ${displayName} استكشاف ${completed.length} من أصل ${chapters.length} فصول حتى تاريخ الطباعة.`
              : `${displayName} has explored ${completed.length} of ${chapters.length} chapters as of this edition.`}
          </p>
          {page.sliceIndex === 0 ? (
            <div className="space-y-3">
              {chapters.slice(0, 5).map((ch) => (
                <div
                  key={ch.id}
                  className="flex items-center justify-between border-b border-rule pb-2.5"
                >
                  <span className="font-medium text-ink">{ch.title[lang]}</span>
                  <span className="text-xs text-lapis tabular-nums">
                    {scores[ch.id]?.overallScore !== null
                      ? `${scores[ch.id].overallScore}%`
                      : '—'}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="space-y-2">
                <h3 className="font-semibold text-sage">
                  {lang === 'ar' ? 'نقاط القوة البارزة' : 'Visible Strengths'}
                </h3>
                {topTraits.length === 0 ? (
                  <p className="text-xs text-ink-subtle">—</p>
                ) : (
                  topTraits.map(({ ch, dom }) => (
                    <div key={ch.id} className="text-xs border-b border-rule pb-2">
                      <div className="font-medium text-ink">{dom!.subscale.label[lang]}</div>
                      <div className="text-ink-muted">{ch.title[lang]}</div>
                    </div>
                  ))
                )}
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-bronze">
                  {lang === 'ar' ? 'مجالات النمو واللطف' : 'Gentle Growth Focus'}
                </h3>
                {growthAreas.length === 0 ? (
                  <p className="text-xs text-ink-subtle">—</p>
                ) : (
                  growthAreas.map(({ ch, gr }) => (
                    <div key={ch.id} className="text-xs border-b border-rule pb-2">
                      <div className="font-medium text-ink">{gr!.subscale.label[lang]}</div>
                      <div className="text-ink-muted">{ch.title[lang]}</div>
                    </div>
                  ))
                )}
              </div>
              {extendedScoring.completion.answeredCount > 0 && (
                <div className="sm:col-span-2 pt-3 border-t border-rule space-y-2 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-lapis">
                      {lang === 'ar'
                        ? 'ملخص البطارية الموسّعة ومؤشر الاتساق'
                        : 'Extended 6-Axis Battery & Validity Snapshot'}
                    </span>
                    <span className="text-bronze tabular-nums">
                      {lang === 'ar'
                        ? `المثالية الدفاعية: ${extendedScoring.validity.idealization_index ?? '—'} · ${extendedScoring.validity.status}`
                        : `Idealization: ${extendedScoring.validity.idealization_index ?? '—'} · ${extendedScoring.validity.status}`}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {extendedScoring.priority_ranking.map((axId) => {
                      const ax = extendedScoring.axes[axId];
                      return (
                        <div key={axId} className="border-b border-rule pb-1 flex justify-between gap-1">
                          <span className="truncate text-ink">{axId}</span>
                          <span className="tabular-nums text-ink-muted">
                            {ax.mean !== null ? `${ax.mean.toFixed(2)}` : '—'}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  {activeContradictions.length > 0 && (
                    <p className="text-bronze leading-relaxed pt-1">
                      {activeContradictions.map((c) => c.explanation[lang]).join(' ')}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      );
      break;
    }

    case 'radar-overview': {
      const target =
        page.sliceIndex === 0 ? chapters.slice(0, 5) : chapters.slice(5);
      const radarData = target.map((ch) => ({
        label: ch.title[lang].split(' ')[0],
        value: scores[ch.id]?.overallScore ?? null,
      }));
      body = (
        <div className="space-y-6">
          <ProfileRadarChart data={radarData} size={290} />
          <p className="text-xs text-center text-ink-muted leading-relaxed max-w-md mx-auto">
            {lang === 'ar'
              ? 'يعرض هذا المخطط المتوسط الاستكشافي لكل فصل بناءً على إجاباتك الحالية؛ كلما كانت النسبة أعلى زاد حضور البُعد.'
              : 'Displays exploratory averages per chapter based on your current responses.'}
          </p>
          {page.sliceIndex === 0 && (
            <div className="space-y-2.5 pt-2 border-t border-rule text-[11px] leading-5 print-avoid-break">
              <div className="bg-surface border-s-4 border-lapis rounded-md p-3 space-y-1">
                <div className="font-semibold text-lapis">
                  {OPENING_LETTERS[0].title[lang]}
                </div>
                <p className="text-ink">{OPENING_LETTERS[0].body[lang]}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {ACCEPTANCE_THOUGHTS.map((th) => (
                  <div key={th.id} className="bg-paper border border-rule rounded-lg p-2.5 space-y-0.5">
                    <div className="font-semibold text-bronze">{th.title[lang]}</div>
                    <p className="text-ink-muted">{th.body[lang]}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          {page.sliceIndex === 1 && (
            <div className="space-y-2.5 pt-2 border-t border-rule text-[11px] leading-5 print-avoid-break">
              <div className="bg-surface border-s-4 border-bronze rounded-md p-3 space-y-1">
                <div className="font-semibold text-bronze">
                  {OPENING_LETTERS[1].title[lang]}
                </div>
                <p className="text-ink">{OPENING_LETTERS[1].body[lang]}</p>
              </div>
              <div className="bg-paper border border-rule rounded-lg p-3 space-y-1">
                <div className="font-semibold text-lapis">
                  {COMPARISON_LETTER.title[lang]}
                </div>
                <p className="text-ink-muted">{COMPARISON_LETTER.body[lang]}</p>
              </div>
            </div>
          )}
          {page.sliceIndex === 1 && extendedScoring.completion.answeredCount > 0 && (
            <div className="mt-2 bg-surface border border-rule rounded-xl p-4 space-y-2 text-xs leading-relaxed">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-lapis">
                  {lang === 'ar'
                    ? 'ملحق خريطة التناقضات والمثالية الدفاعية (VL)'
                    : 'Contradiction Map & Defensive Idealization (VL)'}
                </span>
                <span className="text-bronze tabular-nums">
                  VL={extendedScoring.validity.idealization_index ?? '—'} · {extendedScoring.validity.status}
                </span>
              </div>
              <p className="text-ink-muted">
                {activeContradictions.length > 0
                  ? activeContradictions.map((c) => c.explanation[lang]).join(' ')
                  : lang === 'ar'
                    ? 'لا توجد فجوات تناقض حادّة بين ما تظنّه عن نفسك وما يظهر في استجاباتك الحالية.'
                    : 'No sharp discrepancy flags appeared between self-perception and reported reactions.'}
              </p>
            </div>
          )}
        </div>
      );
      break;
    }

    case 'chapter-divider':
      if (!chapter) break;
      body = (
        <div className="flex flex-col items-center justify-center text-center py-14 space-y-5">
          <div className={`text-xs font-semibold text-bronze tabular-nums ${lang === 'en' ? 'tracking-widest' : ''}`}>
            {lang === 'ar' ? `الفصل 0${chapter.number}` : `CHAPTER 0${chapter.number}`}
          </div>
          <h2 className="font-editorial text-4xl font-bold text-ink">
            {chapter.title[lang]}
          </h2>
          <p className="text-sm text-ink-muted max-w-md">{chapter.subtitle[lang]}</p>
          <div className="h-px w-20 bg-rule-strong my-2" />
          <p className="font-editorial text-xl text-lapis max-w-md leading-relaxed">
            «{chapter.epigraph[lang]}»
          </p>
          {companionBundle && (
            <div className="max-w-md mt-4 bg-surface/80 border border-rule rounded-xl px-5 py-3.5 space-y-1 text-center">
              <p className="text-xs leading-6 text-ink">
                «{companionBundle.dividerQuote[lang]}»
              </p>
              <div className="text-[11px] text-bronze font-medium">
                {companionBundle.dividerAuthor[lang]}
              </div>
            </div>
          )}
        </div>
      );
      break;

    case 'chapter-framework':
      if (!chapter) break;
      body =
        page.sliceIndex === 0 ? (
          <div className="space-y-4 text-sm leading-7 text-ink-muted">
            <div className="font-semibold text-lapis">{chapter.frameworkName[lang]}</div>
            <p className="book-dropcap text-ink">{chapter.frameworkExplanation[lang]}</p>
            {chapterDepth?.scienceLens.map((para, idx) => (
              <p key={idx} className="text-[13px] leading-7 text-ink-muted">
                {para[lang]}
              </p>
            ))}
            {chapterDepth && (
              <div className="bg-surface border-s-4 border-bronze rounded-md p-3.5 text-xs leading-6 text-ink">
                <span className="font-semibold text-bronze block mb-1">
                  {lang === 'ar' ? 'تشبيه يومي بسيط لتقريب الفكرة' : 'Simple Everyday Metaphor'}
                </span>
                {chapterDepth.everydayMetaphor[lang]}
              </div>
            )}
            {(() => {
              const card = getAccreditationCard(chapter.id);
              if (!card) return null;
              return (
                <div className="rounded-lg border border-rule bg-paper/90 p-3.5 text-[11px] leading-5 text-ink-muted space-y-1.5 print-avoid-break">
                  <div className="font-semibold text-lapis">
                    {lang === 'ar'
                      ? `بطاقة الاعتماد العلمي · ${card.targetItemRange.ar}`
                      : `Scientific Accreditation Card · ${card.targetItemRange.en}`}
                  </div>
                  <p>
                    <strong className="text-ink">
                      {lang === 'ar' ? 'الإطار المعتمد: ' : 'Framework: '}
                    </strong>
                    {card.frameworkTitle[lang]}
                  </p>
                  <p>
                    <strong className="text-ink">
                      {lang === 'ar' ? 'أصحاب النظرية: ' : 'Theorists: '}
                    </strong>
                    {card.theorists[lang]}
                  </p>
                  <p>
                    <strong className="text-ink">
                      {lang === 'ar' ? 'الأبعاد: ' : 'Dimensions: '}
                    </strong>
                    {card.dimensions[lang]}
                  </p>
                  <p>
                    <strong className="text-ink">
                      {lang === 'ar' ? 'تدقيق التطابق: ' : 'Alignment Audit: '}
                    </strong>
                    {card.alignmentAudit[lang]}
                  </p>
                  <p>
                    <strong className="text-ink">
                      {lang === 'ar' ? 'مرجع التحكيم: ' : 'Reference: '}
                    </strong>
                    {card.referenceSource[lang]}
                  </p>
                  <p className="text-bronze">{card.licensingNote[lang]}</p>
                </div>
              );
            })()}
            {sixSlot ? (
              <div className={`pt-3 border-t border-rule space-y-1.5 text-xs leading-relaxed ${sixSlot.safety_gate_active ? 'bg-rose-soft border border-rose-ink/25 rounded-lg p-3 text-rose-ink' : ''}`}>
                <div className={`font-semibold ${sixSlot.safety_gate_active ? 'text-rose-ink' : 'text-bronze'}`}>
                  {sixSlot.safety_gate_active
                    ? lang === 'ar'
                      ? 'بوابة الأمان مفعّلة — إحالة لطيفة لمختص مرخّص'
                      : 'Safety Gate Active — Licensed Care Referral'
                    : sixSlot.origin_bridge.label[lang]}
                </div>
                <p className={sixSlot.safety_gate_active ? 'text-rose-ink' : 'text-ink-muted'}>
                  {sixSlot.origin_bridge.text[lang]}
                </p>
              </div>
            ) : (
              chapterSlot && (
                <div className="pt-3 border-t border-rule space-y-1.5 text-xs leading-relaxed">
                  <div className="font-semibold text-bronze">
                    {lang === 'ar'
                      ? 'جسر النشأة (ربط احتمالي دون جزم سريري)'
                      : 'Origin Bridge (Tentative Developmental Link)'}
                  </div>
                  <p className="text-ink-muted">{chapterSlot.origin_bridge.text[lang]}</p>
                </div>
              )
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-3">
              {chapter.subscales.map((sub) => (
                <div key={sub.id} className="border-b border-rule pb-2.5 space-y-1">
                  <div className="font-semibold text-sm text-ink">{sub.label[lang]}</div>
                  <p className="text-xs leading-relaxed text-ink-muted">
                    {sub.description[lang]}
                  </p>
                </div>
              ))}
            </div>
            {chapterDepth && (
              <div className="bg-surface border border-rule rounded-xl p-4 space-y-2.5 text-xs leading-relaxed">
                <div className="font-semibold text-lapis">
                  {lang === 'ar'
                    ? 'خريطة التواصل مع الذات في هذا الفصل (4 خطوات)'
                    : 'Your 4-Step Self-Connection Map'}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    { step: lang === 'ar' ? '1. لاحِظ' : '1. Notice', text: chapterDepth.selfConnectionMap.notice[lang] },
                    { step: lang === 'ar' ? '2. تقبَّل' : '2. Accept', text: chapterDepth.selfConnectionMap.accept[lang] },
                    { step: lang === 'ar' ? '3. افهَم الجذر' : '3. Understand', text: chapterDepth.selfConnectionMap.understand[lang] },
                    { step: lang === 'ar' ? '4. خطوة لطيفة' : '4. Grow Gently', text: chapterDepth.selfConnectionMap.grow[lang] },
                  ].map((item, i) => (
                    <div key={i} className="bg-card border border-rule rounded-lg p-2.5 space-y-1">
                      <div className="font-semibold text-bronze">{item.step}</div>
                      <p className="text-ink-muted">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      break;

    case 'chapter-questions': {
      if (!chapter) break;
      const chunkSize = Math.ceil(chapter.questions.length / 3);
      const start = (page.sliceIndex ?? 0) * chunkSize;
      const subset = chapter.questions.slice(start, start + chunkSize);
      body = (
        <div className="space-y-3.5">
          {subset.map((q, i) => {
            const val = answers[q.id];
            const ansText =
              val === 'skip'
                ? s.skippedLabel
                : typeof val === 'number'
                  ? `${val}/5 — ${s.likert[val - 1]}`
                  : lang === 'ar'
                    ? 'لم يُجب بعد'
                    : 'Not answered';
            const insight = buildQuestionInsight(chapter, q, val, lang);
            return (
              <div
                key={q.id}
                className="bg-surface/70 border border-rule rounded-lg p-3 space-y-1.5 text-xs leading-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-[13px] font-semibold text-ink leading-snug">
                    <span className="text-bronze tabular-nums me-1.5">
                      {start + i + 1}.
                    </span>
                    {q.text[lang]}
                  </div>
                  <span className="text-[11px] font-medium text-lapis bg-card border border-rule rounded px-2 py-0.5 tabular-nums shrink-0">
                    <span dir="ltr" className="bidi-ltr">
                      {ansText}
                    </span>
                  </span>
                </div>
                <p className="text-ink">
                  <strong className="text-lapis">
                    {lang === 'ar' ? 'الاستنتاج: ' : 'Conclusion: '}
                  </strong>
                  {insight.conclusion}
                </p>
                <p className="text-ink-muted">
                  <strong className="text-bronze">
                    {lang === 'ar' ? 'التبعية والأثر: ' : 'Ripple Effect: '}
                  </strong>
                  {insight.consequence}
                </p>
                <p className="text-ink">
                  <strong className="text-sage">
                    {lang === 'ar' ? 'الحل العملي: ' : 'Practical Step: '}
                  </strong>
                  {insight.solution}
                </p>
                {insight.caution && (
                  <p className="text-rose-ink bg-rose-soft/70 border border-rose-ink/20 rounded px-2.5 py-1 text-[11px]">
                    {insight.caution}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      );
      break;
    }

    case 'chapter-analysis': {
      if (!chapter || !chapterScore) break;
      if (page.sliceIndex === 0) {
        const dialogueParas = chapterDepth?.innerDialogue[chapterBand] ?? [];
        body = (
          <div className="space-y-4">
            <SubscaleBars scores={chapterScore.subscaleScores} lang={lang} />
            <p className="text-xs text-ink-muted leading-relaxed">
              {lang === 'ar'
                ? `تمت الإجابة عن ${chapterScore.answeredCount} من أصل ${chapterScore.totalQuestions} بنود.`
                : `${chapterScore.answeredCount} of ${chapterScore.totalQuestions} items answered.`}
            </p>
            {dialogueParas.length > 0 && (
              <div className="bg-surface border-s-4 border-lapis rounded-md p-4 space-y-2.5 text-[13px] leading-7">
                <div className="text-xs font-semibold text-lapis">
                  {lang === 'ar'
                    ? `حديث نفسي صادق مع ذاتك — ${displayName}`
                    : `An Honest Inner Dialogue — ${displayName}`}
                </div>
                {dialogueParas.map((para, idx) => (
                  <p key={idx} className="text-ink">
                    {para[lang]}
                  </p>
                ))}
              </div>
            )}
            {(() => {
              const session = buildTailoredSelfDialogue(
                chapter.id,
                chapterBand,
                displayName,
                extendedScoring.safety_gate.triggered,
              );
              return (
                <div className="bg-paper border border-bronze/35 rounded-xl p-3.5 space-y-2 text-[11px] leading-5 print-avoid-break">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-bronze">{session.title[lang]}</span>
                  </div>
                  <p className="text-ink-muted">{session.focusLine[lang]}</p>
                  <div className="space-y-1.5">
                    {session.turns.map((turn, tIdx) => (
                      <div
                        key={tIdx}
                        className={`rounded-md px-3 py-2 border ${
                          turn.speaker === 'inner-critic'
                            ? 'bg-rose-soft/35 border-rose-ink/20 text-ink-muted'
                            : 'bg-surface border-sage/30 text-ink'
                        }`}
                      >
                        <strong
                          className={`block text-[10px] mb-0.5 ${
                            turn.speaker === 'inner-critic' ? 'text-rose-ink' : 'text-sage'
                          }`}
                        >
                          {turn.label[lang]}
                        </strong>
                        {turn.text[lang]}
                      </div>
                    ))}
                  </div>
                  <p className="text-lapis pt-0.5">
                    <strong>
                      {lang === 'ar' ? 'سؤال بوصلة للذات: ' : 'Compass Question: '}
                    </strong>
                    {session.compassQuestion[lang]}
                  </p>
                </div>
              );
            })()}
          </div>
        );
      } else if (page.sliceIndex === 1) {
        body = (
          <div className="space-y-4">
            {chapterScore.subscaleScores.slice(0, 3).map((item) => {
              const summary =
                item.band === 'high'
                  ? item.subscale.highSummary[lang]
                  : item.band === 'developing'
                    ? item.subscale.lowSummary[lang]
                    : item.subscale.balancedSummary[lang];
              return (
                <div key={item.subscale.id} className="border-b border-rule pb-2.5 space-y-1">
                  <div className="flex justify-between text-sm font-semibold text-ink">
                    <span>{item.subscale.label[lang]}</span>
                    <span className="text-xs text-bronze tabular-nums">
                      {getBandLabel(item.band, lang)}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-ink-muted">{summary}</p>
                </div>
              );
            })}
            {chapterDepth && (
              <div className="bg-paper border border-rule rounded-xl p-4 space-y-2 text-xs leading-6">
                <div className="font-semibold text-bronze">
                  {chapterDepth.realStory.title[lang]}
                </div>
                <p className="text-ink-muted">{chapterDepth.realStory.context[lang]}</p>
                <p className="text-ink">
                  <strong className="text-lapis">
                    {lang === 'ar' ? 'نقطة التحوّل: ' : 'Turning Point: '}
                  </strong>
                  {chapterDepth.realStory.turningPoint[lang]}
                </p>
                <p className="text-sage font-medium">{chapterDepth.realStory.lesson[lang]}</p>
              </div>
            )}
          </div>
        );
      } else {
        const isCh3ReactionAnatomy =
          chapter.number === 3 && extendedScoring.completion.answeredCount > 0;
        const evidenceCodes = extendedScoring.top_evidence_items
          .slice(0, 3)
          .map((e) => `${e.id} (${e.score}/5)`)
          .join(' · ');

        body = (
          <div className="space-y-4 text-sm leading-relaxed text-ink-muted">
            <p className="text-ink font-medium">
              {chapterScore.dominantSubscale
                ? lang === 'ar'
                  ? `أعلى بُعد لديك في هذا الفصل: ${chapterScore.dominantSubscale.subscale.label.ar} (${chapterScore.dominantSubscale.score}%).`
                  : `Strongest dimension in this chapter: ${chapterScore.dominantSubscale.subscale.label.en} (${chapterScore.dominantSubscale.score}%).`
                : lang === 'ar'
                  ? 'أجب عن أسئلة الفصل لظهور ملخص التوازن الشخصي.'
                  : 'Complete this chapter’s items to populate your personal balance note.'}
            </p>
            {sixSlot ? (
              <div className="mt-2 bg-surface border border-rule rounded-lg p-3.5 space-y-2.5 text-xs leading-relaxed">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-semibold text-bronze">
                    {sixSlot.evidence_callout.label[lang]}
                  </div>
                  {sixSlot.evidence_callout.evidenceIds.length > 0 && (
                    <span className="text-[11px] text-ink-subtle tabular-nums">
                      {sixSlot.evidence_callout.evidenceIds.join(' · ')}
                    </span>
                  )}
                </div>
                {sixSlot.evidence_callout.axisTable && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {sixSlot.evidence_callout.axisTable.map((row) => (
                      <div key={row.axis} className="space-y-1">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-medium text-ink truncate">
                            {row.axis} — {row.label[lang]}
                          </span>
                          <span
                            dir="ltr"
                            className="bidi-ltr tabular-nums text-bronze shrink-0"
                          >
                            {row.mean !== null ? `${row.mean.toFixed(2)}/5` : '—'}
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-paper overflow-hidden">
                          <div
                            className="h-full rounded-full bg-lapis"
                            style={{ width: `${row.percent}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {sixSlot.evidence_callout.contradictionLines ? (
                  <div className="space-y-1.5 text-ink">
                    {sixSlot.evidence_callout.contradictionLines.map((line, idx) => (
                      <p key={idx} className="border-b border-rule/60 last:border-b-0 pb-1 last:pb-0">
                        {idx + 1}. {line[lang]}
                      </p>
                    ))}
                  </div>
                ) : (
                  <p className="text-ink">{sixSlot.evidence_callout.text[lang]}</p>
                )}
                {sixSlot.safety_gate_active && sixSlot.safety_referral && (
                  <p className="bg-rose-soft border border-rose-ink/25 rounded-md p-2.5 text-rose-ink">
                    {sixSlot.safety_referral[lang]}
                  </p>
                )}
              </div>
            ) : (
              isCh3ReactionAnatomy ? (
                <div className="space-y-3 pt-2 border-t border-rule text-xs leading-relaxed">
                  <div className="font-editorial text-lg font-bold text-ink">
                    {lang === 'ar'
                      ? `تشريح ردود الفعل — ${topAxisMeta.anatomyTemplate.mechanismTitle.ar}`
                      : `Reaction Anatomy — ${topAxisMeta.anatomyTemplate.mechanismTitle.en}`}
                  </div>
                  <div className="text-bronze tabular-nums">
                    {lang === 'ar'
                      ? `مرتبط بأعلى محور: ${topAxisId} (${EXTENDED_AXES_META[topAxisId].label.ar}) · أبرز الأدلة: ${evidenceCodes || '—'}`
                      : `Linked to top axis: ${topAxisId} · Top evidence: ${evidenceCodes || '—'}`}
                  </div>
                  <div className="grid grid-cols-1 gap-2 border-y border-rule py-2.5">
                    <div>
                      <strong className="text-ink">
                        {lang === 'ar' ? '1. الزناد / المحفّز: ' : '1. Trigger: '}
                      </strong>
                      {topAxisMeta.anatomyTemplate.trigger[lang]}
                    </div>
                    <div>
                      <strong className="text-ink">
                        {lang === 'ar' ? '2. الاستجابة التلقائية: ' : '2. Automatic Response: '}
                      </strong>
                      {topAxisMeta.anatomyTemplate.response[lang]}
                    </div>
                    <div>
                      <strong className="text-ink">
                        {lang === 'ar' ? '3. الكلفة العلائقية أو المهنية: ' : '3. Cost: '}
                      </strong>
                      {topAxisMeta.anatomyTemplate.cost[lang]}
                    </div>
                  </div>
                  <p>{topAxisMeta.anatomyTemplate.roots[lang]}</p>
                  {activeContradictions.length > 0 && (
                    <p className="bg-surface border border-rule rounded-md p-2.5 text-ink">
                      {activeContradictions[0].explanation[lang]}
                    </p>
                  )}
                  {(extendedScoring.validity.status === 'valid_with_caveat' ||
                    extendedScoring.validity.status === 'high_idealization') && (
                    <p className="text-bronze">
                      {lang === 'ar'
                        ? 'تنبيه هادئ (المثالية الدفاعية): قد تحجب بعض الدفاعات شدّة الأثر الفعلي مؤقتاً؛ خذ هذه القراءة كدعوة لطف لا كنقد.'
                        : 'Gentle note (Defensive Idealization): certain protective habits may temporarily veil how strongly some moments felt.'}
                    </p>
                  )}
                  <div className="bg-paper border border-rule rounded-md p-3 space-y-1">
                    <div className="font-semibold text-lapis">
                      {lang === 'ar' ? 'خلاصة الفصل (3 نقاط)' : 'Chapter Summary (3 Points)'}
                    </div>
                    <div>• {topAxisMeta.sevenDayExercise.title[lang]}</div>
                    <div>• {topAxisMeta.sevenDayExercise.steps[0][lang]}</div>
                    <div>
                      •{' '}
                      {lang === 'ar'
                        ? 'تشير المعطيات إلى أنماط استكشافية قابلة للتعديل برفق، لا تشخيصاً طبياً.'
                        : 'Findings reflect flexible exploratory patterns, never a medical diagnosis.'}
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <p>
                    {chapterScore.growthSubscale
                      ? lang === 'ar'
                        ? `البُعد الذي يدعوك إلى رفق وتطوير لطيف: ${chapterScore.growthSubscale.subscale.label.ar} (${chapterScore.growthSubscale.score}%).`
                        : `Dimension inviting gentle practice: ${chapterScore.growthSubscale.subscale.label.en} (${chapterScore.growthSubscale.score}%).`
                      : ''}
                  </p>
                  <p className="pt-2 text-lapis">{chapter.supportMessage[lang]}</p>
                  {chapterSlot && (
                    <div className="mt-3 bg-surface border border-rule rounded-lg p-3.5 space-y-1 text-xs leading-relaxed">
                      <div className="font-semibold text-bronze">
                        {lang === 'ar'
                          ? 'صندوق الدليل (سجل التناسق بين الفصول)'
                          : 'Evidence Callout (Cross-Chapter Ledger)'}
                      </div>
                      <p className="text-ink">{chapterSlot.evidence_callout.text[lang]}</p>
                    </div>
                  )}
                </>
              )
            )}
          </div>
        );
      }
      break;
    }

    case 'chapter-impact': {
      if (!chapter) break;
      const mode = page.sliceIndex ?? 0;
      if (chapter.number === 9 && mode === 0 && extendedScoring.safety_gate.triggered) {
        body = (
          <div className="bg-rose-soft border border-rose-ink/25 rounded-xl p-6 space-y-4 text-sm leading-8 text-rose-ink">
            <div className="font-editorial text-xl font-bold">
              {lang === 'ar'
                ? 'حارس الأمان مفعّل — إحالة لطيفة لمختص مرخّص'
                : 'Safety Gate Active — Licensed Care Referral'}
            </div>
            <p>{extendedScoring.safety_gate.referralMessage[lang]}</p>
            <div className="text-xs opacity-90 pt-2 border-t border-rose-ink/20 tabular-nums">
              {lang === 'ar' ? 'أسباب التفعيل: ' : 'Triggered cues: '}
              {extendedScoring.safety_gate.reasons.join(' · ')}
            </div>
          </div>
        );
        break;
      }
      body = (
        <div className="space-y-4">
          <div className="space-y-3">
            {chapter.subscales.map((sub) => (
              <div key={sub.id} className="border-b border-rule pb-2.5 space-y-1">
                <div className="text-sm font-semibold text-ink">{sub.label[lang]}</div>
                <p className="text-xs leading-relaxed text-ink-muted">
                  {mode === 0
                    ? sub.selfImpact[lang]
                    : mode === 1
                      ? sub.familyImpact[lang]
                      : sub.socialImpact[lang]}
                </p>
              </div>
            ))}
          </div>
          {chapterDepth && mode === 0 && (
            <div className="bg-surface border border-rule rounded-xl p-4 space-y-2 text-xs leading-6">
              <div className="font-semibold text-lapis">
                {lang === 'ar'
                  ? 'خريطة التواصل مع ذاتك لقبول هذا الجزء وتطويره'
                  : 'Self-Connection Map for Acceptance & Growth'}
              </div>
              <p className="text-ink"><strong>{lang === 'ar' ? 'لاحِظ: ' : 'Notice: '}</strong>{chapterDepth.selfConnectionMap.notice[lang]}</p>
              <p className="text-ink"><strong>{lang === 'ar' ? 'تقبَّل: ' : 'Accept: '}</strong>{chapterDepth.selfConnectionMap.accept[lang]}</p>
              <p className="text-ink"><strong>{lang === 'ar' ? 'افهَم: ' : 'Understand: '}</strong>{chapterDepth.selfConnectionMap.understand[lang]}</p>
              <p className="text-sage"><strong>{lang === 'ar' ? 'خطوتك: ' : 'Grow: '}</strong>{chapterDepth.selfConnectionMap.grow[lang]}</p>
            </div>
          )}
          {chapterDepth && mode === 1 && (
            <div className="bg-paper border border-bronze/35 rounded-xl p-4 space-y-2 text-xs leading-6">
              <div className="font-semibold text-bronze">
                {lang === 'ar' ? 'ملاحظات وتنبيهات مهمّة لحماية قلبك' : 'Important Cautions & Gentle Alerts'}
              </div>
              {chapterDepth.cautionsAndAlerts.map((alert, idx) => (
                <p key={idx} className="text-ink-muted">
                  • {alert[lang]}
                </p>
              ))}
            </div>
          )}
          {chapterDepth && mode === 2 && (
            <div className="bg-surface border border-rule rounded-xl p-4 space-y-2.5 text-xs leading-6">
              <div className="font-semibold text-lapis">
                {lang === 'ar' ? 'أدوات عملية سهلة لتطبيقها في يومك' : 'Simple Daily Tools You Can Use Right Away'}
              </div>
              {chapterDepth.dailyTools.map((tool, idx) => (
                <div key={idx} className="bg-card border border-rule rounded-lg p-2.5 space-y-0.5">
                  <div className="font-semibold text-ink">{tool.name[lang]}</div>
                  <div className="text-[11px] text-ink-muted">{tool.whenToUse[lang]}</div>
                  <p className="text-lapis">{tool.script[lang]}</p>
                </div>
              ))}
            </div>
          )}
          {(() => {
            const safetyActive = extendedScoring.safety_gate.triggered;
            const dialogues = getPrioritizedDialogues(chapter.id, chapterBand, safetyActive);
            const slice = mode === 0 ? dialogues.slice(0, 3) : mode === 1 ? dialogues.slice(3) : [];
            if (slice.length > 0) {
              return (
                <div className="pt-2 border-t border-rule space-y-2 print-avoid-break">
                  <div className="text-[11px] font-semibold text-bronze">
                    {mode === 0
                      ? lang === 'ar'
                        ? 'حوارات الذات المتزنة (مرتّبة حسب نتيجتك)'
                        : 'Balanced Self-Dialogues (Ordered for Your Profile)'
                      : lang === 'ar'
                        ? 'حوارات إضافية لفهم ردود فعلك بهدوء'
                        : 'Additional Self-Dialogues for Calm Clarity'}
                  </div>
                  <div className="space-y-2 text-[10.5px] leading-4.5">
                    {slice.map((dl) => (
                      <div key={dl.id} className="bg-paper border border-rule rounded-lg p-2.5 space-y-1">
                        <div className="font-semibold text-lapis">{dl.archetype[lang]}</div>
                        <p className="text-rose-ink/90">
                          <strong className="text-ink">
                            {lang === 'ar' ? 'حوار الذات: ' : 'Inner Voice: '}
                          </strong>
                          {dl.innerDialogue[lang]}
                        </p>
                        <p className="text-ink">
                          <strong className="text-sage">
                            {lang === 'ar' ? 'رد الذات المتزنة: ' : 'Balanced Reply: '}
                          </strong>
                          {dl.balancedReply[lang]}
                        </p>
                        <p className="text-ink-muted">
                          <strong className="text-bronze">
                            {lang === 'ar' ? 'كيف تفكر للوصول إليها: ' : 'How to Shift: '}
                          </strong>
                          {dl.howToThink[lang]}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            }
            if (mode === 2) {
              const reflections = getSafeLiteraryReflections(chapter.id, safetyActive);
              if (reflections.length === 0 && !safetyActive) return null;
              return (
                <div className="pt-2 border-t border-rule space-y-2 print-avoid-break">
                  <div className="text-[11px] font-semibold text-bronze">
                    {lang === 'ar'
                      ? 'تأملات عميقة من زاوية مختلفة'
                      : 'Deep Reflections From a Quiet Angle'}
                  </div>
                  {safetyActive && chapter.number === 9 && (
                    <p className="bg-rose-soft/50 border border-rose-ink/25 rounded-lg p-2.5 text-[11px] leading-5 text-ink">
                      {lang === 'ar'
                        ? 'بوابة الأمان مفعّلة: حُجبت التأملات الحادّة مؤقتاً لتقديم دعم وتأريض هادئ دون استعجال.'
                        : 'Safety Gate active: sharper accountability essays are paused in favor of gentle grounding.'}
                    </p>
                  )}
                  <div className="space-y-2 text-[10.5px] leading-4.5">
                    {reflections.map((rf) => (
                      <div key={rf.id} className="bg-paper border-s-4 border-lapis/60 rounded-md p-2.5 space-y-0.5">
                        <div className="font-semibold text-ink">{rf.title[lang]}</div>
                        <p className="text-ink-muted">{rf.body[lang]}</p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            }
            return null;
          })()}
        </div>
      );
      break;
    }

    case 'chapter-exercise': {
      if (!chapter) break;
      const sIdx = page.sliceIndex ?? 0;
      if (sIdx < 3) {
        const ex = chapter.exercises[sIdx];
        const pairedTool = chapterDepth?.dailyTools[sIdx % (chapterDepth.dailyTools.length || 1)];
        body = (
          <div className="space-y-4 text-sm">
            <div className="text-xs text-bronze">{ex.duration[lang]}</div>
            <p className="text-ink-muted leading-relaxed">{ex.purpose[lang]}</p>
            <ol className="list-decimal list-inside space-y-2 leading-relaxed text-ink">
              {ex.steps.map((st, idx) => (
                <li key={idx}>{st[lang]}</li>
              ))}
            </ol>
            {pairedTool && (
              <div className="bg-surface border-s-4 border-sage rounded-md p-3 text-xs leading-6 space-y-0.5">
                <div className="font-semibold text-sage">
                  {lang === 'ar'
                    ? `عبارة حوار ذاتي مرافقة — ${pairedTool.name.ar}`
                    : `Companion Self-Talk Script — ${pairedTool.name.en}`}
                </div>
                <p className="text-ink">{pairedTool.script[lang]}</p>
              </div>
            )}
            {renderNoteBlock(ex.id, ex.prompt[lang], 4)}
          </div>
        );
      } else {
        body = (
          <div className="space-y-4 text-sm leading-relaxed text-ink-muted">
            <p>
              {lang === 'ar'
                ? 'اختر تمريناً واحداً من هذا الفصل وطبّقه بهدوء خلال سبعة أيام، ثم سجّل هنا ما لاحظتَه دون حكم.'
                : 'Choose one exercise from this chapter to practice gently for seven days, and record what shifts here.'}
            </p>
            {sixSlot ? (
              <div className="bg-surface border border-rule rounded-lg p-3.5 space-y-2 text-xs leading-relaxed">
                <div className="font-semibold text-lapis">
                  {sixSlot.action_7d.title[lang]}
                </div>
                {sixSlot.action_7d.weeks ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {sixSlot.action_7d.weeks.map((wk) => (
                      <div key={wk.week} className="bg-paper border border-rule rounded-md p-2.5 space-y-0.5">
                        <div className="font-semibold text-bronze">{wk.title[lang]}</div>
                        <p className="text-ink">{wk.action[lang]}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-ink">{sixSlot.action_7d.instruction[lang]}</p>
                )}
              </div>
            ) : (
              chapterSlot && (
                <div className="bg-surface border border-rule rounded-lg p-3.5 space-y-1.5 text-xs leading-relaxed">
                  <div className="font-semibold text-lapis">
                    {lang === 'ar' ? 'خطوة 7 أيام (غير مكررة): ' : 'Unique 7-Day Action: '}
                    {chapterSlot.action_7d.title[lang]}
                  </div>
                  <p className="text-ink">{chapterSlot.action_7d.instruction[lang]}</p>
                </div>
              )
            )}
            {renderNoteBlock(
              page.noteKey ?? `${chapter.id}_weekly`,
              lang === 'ar' ? 'ملاحظات التطبيق الأسبوعي' : 'Weekly Practice Observations',
              6,
            )}
          </div>
        );
      }
      break;
    }

    case 'chapter-guidance':
      if (!chapter) break;
      body =
        page.sliceIndex === 0 ? (
          <div className="space-y-4 text-sm leading-7">
            <div className="space-y-3">
              {chapter.guidanceTips.map((tip, i) => (
                <div key={i} className="border-b border-rule pb-2.5 flex items-start gap-3">
                  <span className="font-editorial text-lg font-bold text-bronze tabular-nums">
                    {i + 1}.
                  </span>
                  <p className="text-ink text-[13px]">{tip[lang]}</p>
                </div>
              ))}
            </div>
            {chapterDepth && (
              <div className="bg-rose-soft/45 border border-rose-ink/20 rounded-xl p-4 space-y-1.5 text-xs leading-6">
                <div className="font-semibold text-rose-ink">
                  {lang === 'ar' ? 'تنبيهات عملية لتفادي الإرهاق أو سوء الفهم' : 'Practical Cautions to Keep in Mind'}
                </div>
                {chapterDepth.cautionsAndAlerts.map((alert, idx) => (
                  <p key={idx} className="text-ink">
                    • {alert[lang]}
                  </p>
                ))}
              </div>
            )}
            {companionBundle && (
              <div className="space-y-2.5 pt-2 border-t border-rule text-[11px] leading-5 print-avoid-break">
                {companionBundle.counselingCards.map((card) => (
                  <div key={card.id} className="bg-surface border border-rule rounded-lg p-3 space-y-1">
                    <div className="font-semibold text-lapis">{card.title[lang]}</div>
                    <p className="text-ink font-medium">«{card.quote[lang]}»</p>
                    <p className="text-ink-muted">{card.advice[lang]}</p>
                    {card.extraPoints && (
                      <ul className="space-y-0.5 pt-1 text-ink">
                        {card.extraPoints.map((pt, pIdx) => (
                          <li key={pIdx}>• {pt[lang]}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
                {companionBundle.essay && (
                  <div className="bg-paper border-s-4 border-bronze rounded-md p-3 space-y-1">
                    <div className="font-semibold text-bronze">{companionBundle.essay.title[lang]}</div>
                    <p className="text-ink">{companionBundle.essay.body[lang]}</p>
                  </div>
                )}
                {companionBundle.shortLetters.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {companionBundle.shortLetters.map((sl) => (
                      <div key={sl.id} className="bg-paper border border-rule rounded-lg p-2.5 space-y-0.5">
                        <div className="font-semibold text-ink">{sl.title[lang]}</div>
                        <p className="text-ink-muted">{sl.body[lang]}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {chapterDepth && (
              <div className="bg-surface border-s-4 border-lapis rounded-md p-3.5 space-y-1.5">
                <div className="text-xs font-semibold text-lapis">
                  {lang === 'ar'
                    ? `رسالة تحفيز ودعم نفسي لك يا ${displayName}`
                    : `A Warm Note of Encouragement for ${displayName}`}
                </div>
                <p className="text-xs leading-6 text-ink">
                  {chapterDepth.encouragementLetter[lang]}
                </p>
              </div>
            )}
            <p className="font-editorial text-base leading-relaxed text-lapis">
              {chapter.supportMessage[lang]}
            </p>
            {companionBundle && companionBundle.pillarLetters.length > 0 && (
              <div className="pt-2 border-t border-rule space-y-2 print-avoid-break">
                <div className="text-xs font-semibold text-bronze">
                  {lang === 'ar'
                    ? 'خطابات مختارة لتقوية هذا المحور'
                    : 'Curated Letters to Anchor This Chapter'}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10.5px] leading-4.5">
                  {companionBundle.pillarLetters.map((pl) => (
                    <div key={pl.id} className="bg-paper border border-rule rounded-lg p-2.5 space-y-0.5">
                      <div className="flex items-baseline justify-between gap-1">
                        <span className="font-semibold text-ink">{pl.title[lang]}</span>
                        <span className="text-[9px] text-bronze shrink-0">
                          {PILLAR_META[pl.pillar].title[lang]}
                        </span>
                      </div>
                      <p className="text-ink-muted">{pl.body[lang]}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="pt-2 border-t border-rule space-y-1.5">
              <div className="text-xs font-semibold text-ink">{s.referencesHeading}</div>
              {chapter.citations.map((cit, i) => (
                <p key={i} className="text-[11px] leading-relaxed text-ink-muted">
                  <strong>{cit.authors}</strong> ({cit.year}). <em>{cit.title[lang]}</em>.{' '}
                  {cit.source}.
                </p>
              ))}
            </div>
          </div>
        );
      break;

    case 'chapter-quotes':
      if (!chapter) break;
      body = (
        <div className="space-y-5 py-2">
          {chapter.quotes.map((qt, i) => (
            <blockquote key={i} className="border-y border-rule py-4 space-y-2 text-center">
              <p className="font-editorial text-xl leading-relaxed text-ink">
                {qt.text[lang]}
              </p>
              <footer className="text-xs text-bronze">{qt.author[lang]}</footer>
              {chapterDepth?.quoteReflections[i] && (
                <p className="text-xs text-ink-muted leading-6 max-w-lg mx-auto pt-1">
                  {chapterDepth.quoteReflections[i][lang]}
                </p>
              )}
            </blockquote>
          ))}
          {companionBundle && (
            <div className="bg-surface border border-bronze/30 rounded-xl px-5 py-3.5 text-center space-y-1 print-avoid-break">
              <div className="text-[11px] font-semibold text-bronze">
                {lang === 'ar' ? 'خلاصة تأملية للفصل' : 'Chapter Reflection Anchor'}
              </div>
              <p className="text-xs leading-6 text-ink">
                «{companionBundle.closingReflection[lang]}»
              </p>
            </div>
          )}
        </div>
      );
      break;

    case 'chapter-journal':
      if (!chapter) break;
      body = (
        <div className="space-y-4">
          {chapterDepth && (
            <div className="bg-surface border border-rule rounded-lg p-3.5 text-xs leading-6 text-lapis">
              <strong className="block mb-0.5">
                {lang === 'ar' ? 'جملة قبول قبل الكتابة:' : 'Acceptance Line Before You Write:'}
              </strong>
              {chapterDepth.selfConnectionMap.accept[lang]}
            </div>
          )}
          <div className="space-y-2">
            {chapter.journalPrompts.map((pr, idx) => (
              <p key={idx} className="text-sm text-ink-muted leading-relaxed">
                • {pr[lang]}
              </p>
            ))}
          </div>
          {(() => {
            const ex = MICRO_EXERCISES[chapter.id];
            if (!ex) return null;
            if (ex.sensitive && extendedScoring.safety_gate.triggered) return null;
            return (
              <div className="bg-paper border-s-4 border-bronze rounded-md p-3 text-xs leading-6 space-y-1 print-avoid-break">
                <div className="font-semibold text-bronze">{ex.title[lang]}</div>
                <p className="text-ink">{ex.body[lang]}</p>
              </div>
            );
          })()}
          {renderNoteBlock(
            page.noteKey ?? `${chapter.id}_journal`,
            lang === 'ar' ? 'مساحة كتابتك الخاصة' : 'Your Personal Reflection',
            7,
          )}
        </div>
      );
      break;

    case 'synthesis':
      body = (
        <div className="space-y-4 text-sm leading-8 text-ink-muted">
          <p className="book-dropcap text-ink">
            {page.sliceIndex === 0
              ? lang === 'ar'
                ? 'عندما تقرأ الفصول التسعة معاً تظهر لك خريطة واحدة مترابطة: كيف تغذّي الجذورُ المبكرة نمط التعلق، وكيف يؤثّر التعلق في استراتيجيات المواجهة، وكيف تعود القيم لتضيء بوصلة الاختيار اليومي.'
                : 'Read together, the nine chapters reveal one connected story: how early safety informs attachment, how attachment shapes coping under stress, and how honest values illuminate everyday choices.'
              : lang === 'ar'
                ? 'الأنماط التي رافقتك سنوات طويلة لم تكن أخطاءً؛ كانت حلولاً ذكية لتلك المراحل. اليوم، بعد أن اتضحت الصورة، يمكنك الاحتفاظ بما ينفعك وتبديل ما يرهقك بخطوات متدرّجة وآمنة.'
                : 'Long-standing patterns were never random defects—they were workable solutions for earlier chapters. With clarity in hand, you can keep what nourishes you and gently revise what no longer fits.'}
          </p>
          <div className="pt-4 border-t border-rule grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {chapters.map((ch) => (
              <div key={ch.id} className="flex justify-between border-b border-rule pb-1.5">
                <span className="text-ink">{ch.title[lang]}</span>
                <span className="tabular-nums text-bronze">
                  {scores[ch.id]?.overallScore !== null
                    ? `${scores[ch.id].overallScore}%`
                    : '—'}
                </span>
              </div>
            ))}
          </div>
          {page.sliceIndex === 0 && (notes['OE-1'] || notes['OE-2'] || notes['OE-3']) && (
            <div className="pt-3 border-t border-rule text-xs leading-relaxed space-y-2">
              <div className="font-semibold text-lapis">
                {lang === 'ar'
                  ? 'البصمة السردية الشخصية (OE-1 إلى OE-3)'
                  : 'Personal Narrative Fingerprint (OE-1 to OE-3)'}
              </div>
              {extendedScoring.safety_gate.oe_flagged ? (
                <p className="bg-rose-soft border border-rose-ink/25 rounded-md p-3 text-rose-ink">
                  {extendedScoring.safety_gate.referralMessage[lang]}
                </p>
              ) : (
                <div className="space-y-1.5 text-ink-muted">
                  {notes['OE-1'] && (
                    <p>
                      <strong className="text-ink">OE-1:</strong> {notes['OE-1']}
                    </p>
                  )}
                  {notes['OE-2'] && (
                    <p>
                      <strong className="text-ink">OE-2:</strong> {notes['OE-2']}
                    </p>
                  )}
                  {notes['OE-3'] && (
                    <p>
                      <strong className="text-ink">OE-3:</strong> {notes['OE-3']}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
          {page.sliceIndex === 0 && (() => {
            const titleMap = Object.fromEntries(chapters.map((c) => [c.id, c.title]));
            const synthLetter = buildPersonalizedSynthesisLetter(
              scores,
              titleMap,
              displayName,
              effectiveTone,
              extendedScoring.safety_gate.triggered,
            );
            return (
              <div className="pt-3 border-t border-rule space-y-2 text-[11px] leading-5 print-avoid-break">
                <div className="bg-surface border-s-4 border-lapis rounded-md p-3.5 space-y-1.5">
                  <div className="font-semibold text-lapis">{synthLetter.heading[lang]}</div>
                  <p className="text-ink">{synthLetter.letterBody[lang]}</p>
                </div>
                <div className="bg-paper border border-rule rounded-lg p-3 space-y-1">
                  <div className="font-semibold text-bronze">
                    {lang === 'ar'
                      ? 'جلسة خاصة مع ذاتك بناءً على نتائجك'
                      : 'A Personal Self-Session From Your Results'}
                  </div>
                  {synthLetter.focusQuestions.map((fq, fIdx) => (
                    <p key={fIdx} className="text-ink">
                      {fIdx + 1}. {fq[lang]}
                    </p>
                  ))}
                </div>
              </div>
            );
          })()}
          {page.sliceIndex === 1 && (
            <div className="pt-4 border-t border-rule space-y-3 text-xs print-avoid-break">
              <div className="font-semibold text-lapis">
                {actionGuideSlot.title[lang]} ({actionGuideSlot.feeds.join(' + ')})
              </div>
              <p className="text-ink-muted leading-relaxed">
                {actionGuideSlot.origin_bridge.text[lang]}
              </p>
              {actionGuideSlot.action_7d.weeks && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {actionGuideSlot.action_7d.weeks.map((wk) => (
                    <div key={wk.week} className="bg-surface border border-rule rounded-md p-2.5 space-y-0.5">
                      <div className="font-semibold text-bronze">{wk.title[lang]}</div>
                      <p className="text-ink leading-relaxed">{wk.action[lang]}</p>
                    </div>
                  ))}
                </div>
              )}
              {extendedScoring.completion.answeredCount > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                  {extendedScoring.priority_ranking.map((axId) => {
                    const ax = extendedScoring.axes[axId];
                    return (
                      <div key={axId} className="flex justify-between gap-2 border-b border-rule pb-1">
                        <span className="text-ink truncate">
                          {axId} — {lang === 'ar' ? ax.label : ax.label_en}
                        </span>
                        <span className="tabular-nums text-bronze shrink-0">
                          {ax.mean !== null ? `${ax.mean.toFixed(2)} · ${getAxisBandLabel(ax.band, lang)}` : '—'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
              <div className="pt-3 border-t border-rule space-y-2 print-avoid-break">
                <div className="font-semibold text-lapis text-xs">
                  {lang === 'ar'
                    ? 'مصفوفة ربط الاختبارات بفصول الكتاب (1–9)'
                    : 'Assessment-to-Chapter Linking Matrix (1–9)'}
                </div>
                <table className="w-full table-fixed border-collapse text-[10px] leading-4 text-ink-muted">
                  <thead>
                    <tr className="bg-surface text-ink border-y border-rule">
                      <th className="py-1.5 px-1.5 text-start font-semibold w-[22%]">
                        {lang === 'ar' ? 'باب الكتاب' : 'Chapter'}
                      </th>
                      <th className="py-1.5 px-1.5 text-start font-semibold w-[20%]">
                        {lang === 'ar' ? 'المحور الأساسي' : 'Primary Axis'}
                      </th>
                      <th className="py-1.5 px-1.5 text-start font-semibold w-[18%]">
                        {lang === 'ar' ? 'المحاور المساندة' : 'Supporting'}
                      </th>
                      <th className="py-1.5 px-1.5 text-start font-semibold w-[40%]">
                        {lang === 'ar' ? 'ما يتغيّر فعلياً داخل الفصل' : 'Actual Change in Chapter'}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {ASSESSMENT_LINKING_MATRIX.map((row) => (
                      <tr key={row.chapterNumber} className="border-b border-rule/70 align-top">
                        <td className="py-1 px-1.5 font-medium text-ink break-words">
                          {row.chapterTitle[lang]}
                        </td>
                        <td className="py-1 px-1.5 break-words">{row.primaryAxis[lang]}</td>
                        <td className="py-1 px-1.5 text-bronze font-medium break-words">
                          <span dir="ltr" className="bidi-ltr inline-block">
                            {row.supportingAxes[lang]}
                          </span>
                        </td>
                        <td className="py-1 px-1.5 break-words">{row.actualChange[lang]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      );
      break;

    case 'roadmap': {
      const stage = ROADMAP_90_DAYS[page.sliceIndex ?? 0] ?? ROADMAP_90_DAYS[0];
      body = (
        <div className="space-y-4 text-sm leading-7 text-ink-muted">
          <div className="flex items-center justify-between gap-2 text-xs text-bronze font-semibold border-b border-rule pb-2">
            <span>
              <span dir="ltr" className="bidi-ltr inline-block">{stage.daysLabel[lang]}</span>
            </span>
            <span>{stage.title[lang]}</span>
          </div>
          <p className="text-ink">{stage.summary[lang]}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs leading-6">
            {stage.weeks.map((wk, idx) => (
              <div key={idx} className="bg-surface border border-rule rounded-lg p-3 space-y-0.5">
                <div className="font-semibold text-bronze">{wk.label[lang]}</div>
                <p className="text-ink">{wk.action[lang]}</p>
              </div>
            ))}
          </div>
          {ROADMAP_COMPASS_LETTERS[page.sliceIndex ?? 0] && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px] leading-5 print-avoid-break">
              {ROADMAP_COMPASS_LETTERS[page.sliceIndex ?? 0].map((cl) => (
                <div key={cl.id} className="bg-paper border-s-4 border-bronze rounded-md p-2.5 space-y-0.5">
                  <div className="font-semibold text-lapis">{cl.title[lang]}</div>
                  <p className="text-ink-muted">{cl.body[lang]}</p>
                </div>
              ))}
            </div>
          )}
          {extendedScoring.safety_gate.triggered && (
            <div className="rounded-lg border border-rose-ink/35 bg-rose-soft/50 px-3.5 py-2.5 text-xs leading-6 text-ink">
              <span className="font-semibold text-rose-ink">
                {lang === 'ar' ? 'ملاحظة بوابة الأمان: ' : 'Safety Gate Note: '}
              </span>
              {lang === 'ar'
                ? 'لُوحظت مؤشرات ضغط مرتفعة، لذا يُنصح بتقديم التأريض والتهدئة والنوم المنتظم قبل أي تمارين استرجاع عميقة، والتواصل مع مختص موثوق عند الحاجة.'
                : 'Elevated stress cues were noted; prioritize grounding, calming, and steady sleep before deeper reflective exercises, and reach out to a trusted professional if needed.'}
            </div>
          )}
          {renderNoteBlock(
            page.noteKey ?? `roadmap_m${stage.phase}`,
            lang === 'ar' ? 'خطواتي والتزامي لهذه المرحلة' : 'My Commitments for This Phase',
            6,
          )}
        </div>
      );
      break;
    }

    case 'bibliography': {
      const allCits = chapters.flatMap((c) => c.citations);
      const mid = Math.ceil(allCits.length / 2);
      const slice = page.sliceIndex === 0 ? allCits.slice(0, mid) : allCits.slice(mid);
      body = (
        <div className="space-y-3 text-xs leading-relaxed text-ink-muted">
          {slice.map((cit, i) => (
            <div key={i} className="border-b border-rule pb-2.5">
              <strong className="text-ink">{cit.authors}</strong> ({cit.year}).{' '}
              <em>{cit.title[lang]}</em>. {cit.source}.
            </div>
          ))}
          {page.sliceIndex === 1 && (
            <div className="mt-4 pt-3 border-t border-rule space-y-2.5 text-[11px] leading-6 print-avoid-break">
              <div className="rounded-lg border border-lapis/30 bg-surface p-3 space-y-1">
                <div className="font-semibold text-lapis">
                  {lang === 'ar'
                    ? 'إفصاح المراجعة العلمية والأطر المرجعية'
                    : 'Scientific Review & Reference Frameworks'}
                </div>
                <p className="text-ink">{SUPERVISOR_REFERENCES.accreditedFrameworks[lang]}</p>
              </div>
              <div className="rounded-lg border border-bronze/35 bg-bronze-soft/50 p-3 space-y-1">
                <div className="font-semibold text-bronze">
                  {lang === 'ar'
                    ? 'التمييز المنهجي للبطارية الموسّعة (EC–DS + VL)'
                    : 'Methodological Distinction: Extended Battery (EC–DS + VL)'}
                </div>
                <p className="text-ink">{SUPERVISOR_REFERENCES.extendedBatteryDisclosure[lang]}</p>
              </div>
            </div>
          )}
        </div>
      );
      break;
    }

    case 'support-resources':
      body = (
        <div className="space-y-4 text-sm leading-7 text-ink-muted">
          <p className="book-dropcap text-ink">
            {lang === 'ar'
              ? 'الاستعانة بمختص نفسي مرخّص خطوةٌ حكيمة وشجاعة عندما تستمر الضائقة العاطفية أو القلق أو ذكريات الصدمة في التأثير على نومك أو عملك أو علاقاتك. العلاج النفسي ليس علامة انكسار؛ بل بيئة آمنة ومخصّصة لتتعلّم أدوات تناسب قصّتك.'
              : 'Reaching out to a licensed mental health clinician is a wise, courageous step whenever distress, anxiety, sleep disruption, or painful memories linger into daily life.'}
          </p>
          <div className="bg-surface border border-rule rounded-xl p-4 space-y-2 text-xs leading-6">
            <div className="font-semibold text-lapis">
              {lang === 'ar' ? 'علامات تدعو للتفكير في دعم مختص' : 'Signs It May Help to Speak With a Professional'}
            </div>
            <p className="text-ink">• {lang === 'ar' ? 'استمرار الحزن أو القلق أو فقدان المتعة لأكثر من أسبوعين متواصلين.' : 'Persistent sadness, anxiety, or numbness lasting longer than two weeks.'}</p>
            <p className="text-ink">• {lang === 'ar' ? 'صعوبة متكرّرة في النوم أو نوبات ذعر أو كوابيس تستنزف طاقتك.' : 'Repeated sleep disruption, panic surges, or distressing flashbacks.'}</p>
            <p className="text-ink">• {lang === 'ar' ? 'شعور بالوحدة الشديدة أو تكرار نفس الأزمة في علاقاتك دون وضوح للمخرج.' : 'Deep isolation or painful relationship loops that feel hard to untangle alone.'}</p>
            <p className="text-rose-ink font-medium">• {lang === 'ar' ? 'وجود أي أفكار لإيذاء النفس يستدعي تواصلاً فورياً مع جهة طوارئ موثوقة أو طبيب مختص.' : 'Any thoughts of self-harm call for immediate contact with emergency support or a licensed clinician.'}</p>
          </div>
          <p className="text-xs">{s.footerDisclaimer}</p>
        </div>
      );
      break;

    case 'closing-letter':
      body =
        page.sliceIndex === 1 ? (
          <div className="flex flex-col items-center justify-center text-center py-16 space-y-5">
            <div className="font-editorial text-3xl font-bold text-ink">{s.brand}</div>
            <div className="h-px w-20 bg-rule-strong" />
            <p className="font-editorial text-xl text-lapis max-w-md leading-relaxed">
              «{bookPhrase[lang]}»
            </p>
            <div className="w-full max-w-md bg-surface border border-rule rounded-xl p-4 text-xs leading-relaxed space-y-1.5 text-start mt-2">
              <div className="font-semibold text-bronze">
                {lang === 'ar'
                  ? `بطاقة جملة الـ 7 أيام (${topAxisId} + ${secondAxisId})`
                  : `7-Day Anchor Card (${topAxisId} + ${secondAxisId})`}
              </div>
              <p className="text-ink font-medium">
                {lang === 'ar'
                  ? `«ألاحظ الآن أثر ${EXTENDED_AXES_META[topAxisId].label.ar} مع ${EXTENDED_AXES_META[secondAxisId].label.ar}، وأختار خطوة واحدة لطيفة هذا الأسبوع: ${topAxisMeta.sevenDayExercise.title.ar}.»`
                  : `“I notice ${EXTENDED_AXES_META[topAxisId].label.en} alongside ${EXTENDED_AXES_META[secondAxisId].label.en}, and choose one steady step this week: ${topAxisMeta.sevenDayExercise.title.en}.”`}
              </p>
            </div>
            <p className="text-xs leading-6 text-ink-muted max-w-md">
              {extendedScoring.safety_gate.triggered
                ? lang === 'ar'
                  ? '«الاستشفاء مرحلة لا اختبار كفاءة؛ امنح نفسك اليوم هدوءاً ومرافقة آمنة دون استعجال.»'
                  : '“Recovery is a season, not an exam; grant yourself calm and safe support without rushing.”'
                : lang === 'ar'
                  ? '«الهدف من التطوير أن تصبح أقدر وأهدأ وأكثر نفعاً، لا أن تتنكر لهويتك. كل خطوة صغيرة صادقة تُحسب لك.»'
                  : '“Growth makes you steadier and more capable without erasing your roots. Every honest small step counts.”'}
            </p>
            <div className="text-xs text-ink-subtle pt-4 tabular-nums">
              {displayName} · 200 {lang === 'ar' ? 'صفحة' : 'Pages'} · {bookStartDate}
            </div>
          </div>
        ) : (
          <div className="space-y-4 text-sm leading-relaxed text-ink-muted">
            <div className="bg-surface border-s-4 border-lapis rounded-md p-3.5 text-xs leading-6 space-y-1">
              <div className="font-semibold text-lapis">
                {lang === 'ar'
                  ? `جلسة ختامية هادئة مع ذاتك — ${displayName}`
                  : `A Quiet Closing Self-Session — ${displayName}`}
              </div>
              <p className="text-ink">
                {lang === 'ar'
                  ? 'قبل أن تكتب رسالتك، أغلِق ملفات المحاكمة الداخلية لثلاث دقائق واسأل نفسك: ما العيب الذي أتوقف عن شتمه اليوم لأبدأ بتحسينه بهدوء؟ وما العادة الصغيرة التي سأحافظ عليها حتى في الأيام الباردة؟'
                  : 'Before writing, close internal trials for three quiet minutes: which habit will I stop shaming so I can gently reshape it? And which small step will I keep even on low-energy days?'}
              </p>
            </div>
            <p>
              {lang === 'ar'
                ? 'اكتب لنفسك رسالة صادقة تقرأها بعد ستة أشهر: ما الذي تفخر بأنك بدأتَ بفهمه اليوم؟'
                : 'Write an honest note to open six months from today: what are you proud of beginning to understand right now?'}
            </p>
            {renderNoteBlock(
              'closing_letter',
              lang === 'ar' ? 'رسالتي لنفسي بعد ستة أشهر' : 'My Letter Ahead',
              8,
            )}
          </div>
        );
      break;
  }

  return (
    <div className="relative w-full max-w-full min-w-0 box-border h-full min-h-[620px] flex flex-col justify-between bg-card text-ink p-6 sm:p-9 print:p-4 overflow-hidden">
      {/* Subtle non-intrusive logo watermark centered behind page content */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
      >
        <img
          src={BRAND_LOGO_URL}
          alt=""
          referrerPolicy="no-referrer"
          className="w-[240px] sm:w-[300px] max-w-[60%] h-auto object-contain opacity-[0.038] print:opacity-[0.035]"
        />
      </div>

      {/* Running header */}
      <div className="relative z-10 flex items-center justify-between gap-4 border-b border-rule pb-3 text-[11px] text-ink-subtle min-w-0">
        <span className="truncate">{page.runningTitle[lang]}</span>
        <span className="whitespace-nowrap shrink-0">{displayName}</span>
      </div>

      {/* Main page content */}
      <div className="relative z-10 py-6 print:py-4 flex-1 flex flex-col justify-start space-y-5 min-w-0">
        {page.kind !== 'chapter-divider' && page.kind !== 'dedication' && (
          <div className="space-y-1 min-w-0">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink break-words">
              {page.title[lang]}
            </h2>
            {page.subtitle && (
              <p className="text-xs text-ink-muted break-words">{page.subtitle[lang]}</p>
            )}
          </div>
        )}
        {body}
      </div>

      {/* Running footer */}
      <div className="relative z-10 flex items-center justify-between gap-4 border-t border-rule pt-3 text-[11px] text-ink-subtle tabular-nums min-w-0">
        <span className="truncate">{s.brand}</span>
        <span className="whitespace-nowrap shrink-0">
          {s.pageOf}{' '}
          <span dir="ltr" className="bidi-ltr">
            {page.pageNumber}
          </span>{' '}
          {s.ofTotal}{' '}
          <span dir="ltr" className="bidi-ltr">
            200
          </span>
        </span>
      </div>
    </div>
  );
}
