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
import { getBandLabel } from '../utils/scoring';
import type {
  BilingualText,
  BookPage,
  ChapterDefinition,
  ChapterScore,
  Language,
  LikertValue,
} from '../types/platform';

const BOOK_COVER_IMG = '/src/assets/images/book_cover_monograph_1797748895924.jpg';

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

  if (page.kind === 'cover') {
    return (
      <div className="relative w-full h-full min-h-[620px] rounded-md overflow-hidden bg-lapis text-[#f7f3eb] flex flex-col items-center justify-between p-10 text-center">
        <img
          src={BOOK_COVER_IMG}
          alt={s.brand}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="relative z-10 text-xs tracking-widest opacity-90">
          {lang === 'ar'
            ? 'إصدار شخصي مخصّص · 200 صفحة'
            : 'PERSONALIZED MONOGRAPH · 200 PAGES'}
        </div>
        <div className="relative z-10 space-y-5 max-w-md">
          <div className="font-editorial text-5xl font-bold">{s.brand}</div>
          <div className="h-px w-24 mx-auto bg-[#d2b889]/70" />
          <div className="text-xl font-medium tracking-wide">{displayName}</div>
          <p className="font-editorial text-lg leading-relaxed opacity-95 pt-3">
            «{bookPhrase[lang]}»
          </p>
        </div>
        <div className="relative z-10 text-xs opacity-80 tabular-nums">
          {bookStartDate}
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
        <div className="space-y-5 text-sm leading-8 text-ink-muted">
          <p className="book-dropcap text-ink">
            {lang === 'ar'
              ? 'صُمِّم هذا الكتاب الشخصي ليكون رفيقاً هادئاً للتأمل الذاتي والتثقيف النفسي المستند إلى أطر علم النفس المعترف بها. إنه لا يمثّل اختباراً معيارياً مرخّصاً، ولا يصدر تشخيصاً طبياً أو سريرياً، ولا يغني بأي حال عن استشارة طبيب نفسي أو أخصائي مرخّص.'
              : 'This monograph is crafted as a quiet companion for self-reflection and research-informed psychoeducation. It is not a standardized diagnostic instrument, does not render clinical diagnoses, and never replaces care from a licensed mental health professional.'}
          </p>
          <p>
            {lang === 'ar'
              ? `أُعدّت هذه النسخة خصّيصاً باسم ${displayName}. تبقى جميع الإجابات والكتابات الشخصية محفوظة محلياً داخل متصفح القارئ فقط.`
              : `This edition was prepared personally for ${displayName}. All responses and journal entries remain stored privately on the reader’s own device.`}
          </p>
          <div className="pt-3 border-t border-rule text-xs leading-relaxed text-ink-muted space-y-2">
            <div className="font-semibold text-ink">
              {lang === 'ar'
                ? 'شفافية الملكية الفكرية والمنهجية'
                : 'Intellectual Property & Methodological Transparency'}
            </div>
            <p>
              {lang === 'ar'
                ? 'تعتمد البطارية الموسّعة (6 محاور + طبقة الصدق والاتساق = 41 بنداً) على بنود أصلية صُمِّمت خصيصاً لمنصة «اكتشف ذاتك» استناداً إلى أطر علمية مفتوحة في التعلّق والأنظمة الأسرية والمخططات، ولا تنسخ أو تدّعي تمثيل أي مقياس سريري تجاري محمي مثل CTQ-SF أو YSQ أو ECR-R.'
                : 'The extended battery (6 axes + 4 validity items = 41 items) consists strictly of original items authored for Discover Yourself from open attachment, family-systems, and schema research—never copying proprietary instruments such as CTQ-SF, YSQ, or ECR-R.'}
            </p>
          </div>
          <div className="pt-4 border-t border-rule text-xs leading-relaxed text-rose-ink">
            {s.footerDisclaimer}
          </div>
        </div>
      );
      break;

    case 'dedication':
      body = (
        <div className="flex flex-col items-center justify-center text-center space-y-6 py-16">
          <div className="text-xs text-bronze">
            {lang === 'ar' ? 'إلى' : 'For'}
          </div>
          <div className="font-editorial text-4xl font-bold text-ink">{displayName}</div>
          <div className="h-px w-20 bg-rule-strong" />
          <p className="font-editorial text-2xl leading-relaxed text-lapis max-w-md">
            «{bookPhrase[lang]}»
          </p>
          <p className="text-xs text-ink-subtle max-w-sm leading-relaxed">
            {lang === 'ar'
              ? 'كُتبت هذه الصفحات لك لا لتقيّمك، بل لتساعدك أن تسمع صوتك الداخلي بوضوحٍ وأمان.'
              : 'These pages exist not to grade you, but to help you hear your own voice with clarity and kindness.'}
          </p>
        </div>
      );
      break;

    case 'guide':
      body = (
        <div className="space-y-4 text-sm leading-8 text-ink-muted">
          <p className="book-dropcap text-ink">
            {lang === 'ar'
              ? 'يمتدّ هذا الكتاب على مئتي صفحة متوازنة: عشر صفحات تمهيدية تقدّم ملفّك العام، تليها تسعة فصول في عشرين صفحة لكل فصل، ثم عشر صفحات ختامية تجمع خيوط رحلتك في خطة نموّ هادئة لمدّة تسعين يوماً.'
              : 'This edition unfolds across exactly two hundred pages: ten opening pages introducing your profile, nine twenty-page chapters, and ten closing pages weaving your reflections into a calm ninety-day roadmap.'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 text-xs">
            <div className="border-t border-rule pt-3 space-y-1">
              <div className="font-semibold text-ink">
                {lang === 'ar' ? 'الصفحات +1 إلى +6' : 'Pages +1 to +6'}
              </div>
              <p>
                {lang === 'ar'
                  ? 'افتتاحية الفصل، الإطار العلمي، والأسئلة الاستكشافية مع إجاباتك المسجّلة.'
                  : 'Chapter opener, scholarly framework, and recorded exploratory responses.'}
              </p>
            </div>
            <div className="border-t border-rule pt-3 space-y-1">
              <div className="font-semibold text-ink">
                {lang === 'ar' ? 'الصفحات +7 إلى +12' : 'Pages +7 to +12'}
              </div>
              <p>
                {lang === 'ar'
                  ? 'التحليل البياني واللفظي للأبعاد، وأثرها في الذات والأسرة والمجتمع.'
                  : 'Visual score profile, subscale interpretation, and self/family/social impact.'}
              </p>
            </div>
            <div className="border-t border-rule pt-3 space-y-1">
              <div className="font-semibold text-ink">
                {lang === 'ar' ? 'الصفحات +13 إلى +18' : 'Pages +13 to +18'}
              </div>
              <p>
                {lang === 'ar'
                  ? 'ثلاثة تمارين عملية وورقة متابعة أسبوعية وإرشادات ودعم نفسي.'
                  : 'Three practical exercises, weekly integration sheet, guidance, and support.'}
              </p>
            </div>
            <div className="border-t border-rule pt-3 space-y-1">
              <div className="font-semibold text-ink">
                {lang === 'ar' ? 'الصفحات +19 إلى +20' : 'Pages +19 to +20'}
              </div>
              <p>
                {lang === 'ar'
                  ? 'أقوال وخواطر مختارة، ومساحة تأمل وكتابة شخصية حرّة.'
                  : 'Curated quotes, contemplations, and open guided journaling space.'}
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
          {slice.map((ch) => {
            const startP = 11 + (ch.number - 1) * 20;
            const endP = startP + 19;
            return (
              <div
                key={ch.id}
                className="flex items-baseline justify-between gap-4 border-b border-rule pb-3"
              >
                <div>
                  <div className="font-editorial text-lg font-bold text-ink">
                    {lang === 'ar'
                      ? `الفصل ${ch.number}: ${ch.title.ar}`
                      : `Chapter ${ch.number}: ${ch.title.en}`}
                  </div>
                  <div className="text-xs text-ink-muted">{ch.subtitle[lang]}</div>
                </div>
                <div className="text-xs text-bronze tabular-nums whitespace-nowrap">
                  {startP}–{endP}
                </div>
              </div>
            );
          })}
          {page.sliceIndex === 1 && (
            <div className="flex items-baseline justify-between gap-4 border-b border-rule pb-3 pt-2">
              <div className="font-editorial text-lg font-bold text-ink">
                {lang === 'ar'
                  ? 'الخلاصة، خطة 90 يوماً والمراجع'
                  : 'Synthesis, 90-Day Plan & Bibliography'}
              </div>
              <div className="text-xs text-bronze tabular-nums whitespace-nowrap">
                191–200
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
          <div className="text-xs font-semibold text-bronze tracking-widest tabular-nums">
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
        </div>
      );
      break;

    case 'chapter-framework':
      if (!chapter) break;
      body =
        page.sliceIndex === 0 ? (
          <div className="space-y-4 text-sm leading-8 text-ink-muted">
            <div className="font-semibold text-lapis">{chapter.frameworkName[lang]}</div>
            <p className="book-dropcap text-ink">{chapter.frameworkExplanation[lang]}</p>
            <p>{chapter.summary[lang]}</p>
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
            {chapter.subscales.map((sub) => (
              <div key={sub.id} className="border-b border-rule pb-3 space-y-1">
                <div className="font-semibold text-sm text-ink">{sub.label[lang]}</div>
                <p className="text-xs leading-relaxed text-ink-muted">
                  {sub.description[lang]}
                </p>
              </div>
            ))}
          </div>
        );
      break;

    case 'chapter-questions': {
      if (!chapter) break;
      const chunkSize = Math.ceil(chapter.questions.length / 3);
      const start = (page.sliceIndex ?? 0) * chunkSize;
      const subset = chapter.questions.slice(start, start + chunkSize);
      body = (
        <div className="space-y-4">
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
            return (
              <div key={q.id} className="border-b border-rule pb-3 space-y-1.5">
                <div className="text-sm text-ink leading-relaxed">
                  <span className="text-bronze font-semibold tabular-nums me-2">
                    {start + i + 1}.
                  </span>
                  {q.text[lang]}
                </div>
                <div className="text-xs text-lapis tabular-nums">{ansText}</div>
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
        body = (
          <div className="space-y-6">
            <SubscaleBars scores={chapterScore.subscaleScores} lang={lang} />
            <p className="text-xs text-ink-muted leading-relaxed">
              {lang === 'ar'
                ? `تمت الإجابة عن ${chapterScore.answeredCount} من أصل ${chapterScore.totalQuestions} بنود.`
                : `${chapterScore.answeredCount} of ${chapterScore.totalQuestions} items answered.`}
            </p>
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
                <div key={item.subscale.id} className="border-b border-rule pb-3 space-y-1">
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
          {chapter.subscales.map((sub) => (
            <div key={sub.id} className="border-b border-rule pb-3 space-y-1">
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
      );
      break;
    }

    case 'chapter-exercise': {
      if (!chapter) break;
      const sIdx = page.sliceIndex ?? 0;
      if (sIdx < 3) {
        const ex = chapter.exercises[sIdx];
        body = (
          <div className="space-y-4 text-sm">
            <div className="text-xs text-bronze">{ex.duration[lang]}</div>
            <p className="text-ink-muted leading-relaxed">{ex.purpose[lang]}</p>
            <ol className="list-decimal list-inside space-y-2 leading-relaxed text-ink">
              {ex.steps.map((st, idx) => (
                <li key={idx}>{st[lang]}</li>
              ))}
            </ol>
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
          <div className="space-y-5 text-sm leading-8">
            {chapter.guidanceTips.map((tip, i) => (
              <div key={i} className="border-b border-rule pb-3 flex items-start gap-3">
                <span className="font-editorial text-lg font-bold text-bronze tabular-nums">
                  {i + 1}.
                </span>
                <p className="text-ink">{tip[lang]}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            <p className="font-editorial text-xl leading-relaxed text-lapis">
              {chapter.supportMessage[lang]}
            </p>
            <div className="pt-4 border-t border-rule space-y-2">
              <div className="text-xs font-semibold text-ink">{s.referencesHeading}</div>
              {chapter.citations.map((cit, i) => (
                <p key={i} className="text-xs leading-relaxed text-ink-muted">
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
        <div className="space-y-7 py-4">
          {chapter.quotes.map((qt, i) => (
            <blockquote key={i} className="border-y border-rule py-5 space-y-2 text-center">
              <p className="font-editorial text-xl leading-relaxed text-ink">
                {qt.text[lang]}
              </p>
              <footer className="text-xs text-bronze">{qt.author[lang]}</footer>
            </blockquote>
          ))}
        </div>
      );
      break;

    case 'chapter-journal':
      if (!chapter) break;
      body = (
        <div className="space-y-5">
          {chapter.journalPrompts.map((pr, idx) => (
            <p key={idx} className="text-sm text-ink-muted leading-relaxed">
              • {pr[lang]}
            </p>
          ))}
          {renderNoteBlock(
            page.noteKey ?? `${chapter.id}_journal`,
            lang === 'ar' ? 'مساحة كتابتك الخاصة' : 'Your Personal Reflection',
            8,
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
            </div>
          )}
        </div>
      );
      break;

    case 'roadmap':
      body = (
        <div className="space-y-4 text-sm leading-relaxed text-ink-muted">
          <p>
            {page.sliceIndex === 0
              ? lang === 'ar'
                ? 'الشهر الأول (الوعي والأمان): ثبّت عادة تأريض يومية مدتها خمس دقائق وراقب مشاعرك دون محاكمة.'
                : 'Month 1 (Awareness & Safety): Anchor a five-minute daily grounding habit and label emotions gently.'
              : page.sliceIndex === 1
                ? lang === 'ar'
                  ? 'الشهر الثاني (الحدود والتواصل): طبّق جملة «أنا» في موقف واحد، وجرّب حداً لطيفاً يحفظ طاقتك.'
                  : 'Month 2 (Boundaries & Dialogue): Practice one honest “I” statement and one kind protective boundary.'
                : lang === 'ar'
                  ? 'الشهر الثالث (القيم والمعنى): عد إلى قيمك الثلاث المختارة، وقِس تقدّمك نحوها برفق وواقعية.'
                  : 'Month 3 (Values & Meaning): Revisit your three chosen values and evaluate progress with gentle honesty.'}
          </p>
          {renderNoteBlock(
            page.noteKey ?? `roadmap_m${(page.sliceIndex ?? 0) + 1}`,
            lang === 'ar' ? 'خطواتي والتزامي لهذا الشهر' : 'My Commitments for This Month',
            7,
          )}
        </div>
      );
      break;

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
        </div>
      );
      break;
    }

    case 'support-resources':
      body = (
        <div className="space-y-4 text-sm leading-8 text-ink-muted">
          <p className="book-dropcap text-ink">
            {lang === 'ar'
              ? 'الاستعانة بمختص نفسي مرخّص خطوةٌ حكيمة عندما تستمر الضائقة العاطفية أو القلق أو ذكريات الصدمة في التأثير على نومك أو عملك أو علاقاتك.'
              : 'Reaching out to a licensed mental health clinician is a wise step whenever distress, anxiety, sleep disruption, or painful memories linger into daily life.'}
          </p>
          <p>{s.footerDisclaimer}</p>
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
            <div className="text-xs text-ink-subtle pt-4 tabular-nums">
              {displayName} · 200 {lang === 'ar' ? 'صفحة' : 'Pages'} · {bookStartDate}
            </div>
          </div>
        ) : (
          <div className="space-y-4 text-sm leading-relaxed text-ink-muted">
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
    <div className="w-full max-w-full min-w-0 box-border h-full min-h-[620px] flex flex-col justify-between bg-card text-ink p-6 sm:p-9 print:p-4 overflow-hidden">
      {/* Running header */}
      <div className="flex items-center justify-between gap-4 border-b border-rule pb-3 text-[11px] text-ink-subtle min-w-0">
        <span className="truncate">{page.runningTitle[lang]}</span>
        <span className="whitespace-nowrap shrink-0">{displayName}</span>
      </div>

      {/* Main page content */}
      <div className="py-6 print:py-4 flex-1 flex flex-col justify-start space-y-5 min-w-0">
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
      <div className="flex items-center justify-between gap-4 border-t border-rule pt-3 text-[11px] text-ink-subtle tabular-nums min-w-0">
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
