import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Loader2,
  Lock,
  Mail,
  MessageCircle,
  RefreshCw,
  Send,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { BookPageRenderer } from './BookPageRenderer';
import { ChildIllustrationCard } from './ChildIllustrationCard';
import { ParadoxTeaserCard } from './ParadoxTeaserCard';
import { apiUrl } from '../utils/apiBase';
import { ParentalSupervisionBanner, REFUND_POLICY_COPY } from './PolicyViews';
import { CHILD_GUARDIAN_NOTE } from '../data/childEdition';
import {
  COHORT_MATRIX_VERSION,
  formatDemographicsLabel,
} from '../data/cohortMatrix';
import { t } from '../data/uiStrings';
import {
  BOOK_PHRASE_BANK,
  detectBookTone,
  getCoverDisplayName,
  getPhrasesByTone,
  getSuggestedPhraseBatch,
  PHRASE_TONE_LABELS,
  validateCoverName,
  type PhraseTone,
} from '../utils/coverPersonalization';
import {
  computeAllChaptersCompletion,
  getChapterCompletionActionLabel,
  getChapterCompletionLabel,
} from '../utils/chapterCompletion';
import { computeExtendedScoring } from '../utils/extendedScoring';
import { deriveBookOrderId } from '../utils/mergeEngine';
import { buildOwnerOrderLink, encodeOrderLinkCode } from '../utils/orderLinkCodec';
import type {
  BilingualText,
  BookPage,
  ChapterCompletionSummary,
  ChapterDefinition,
  ChapterScore,
  Language,
  LikertValue,
  UserDemographics,
} from '../types/platform';

const OWNER_WHATSAPP_NUMBER = '962770795947';
const OWNER_DISPLAY_PHONE = '+962 77 079 5947';
const OWNER_EMAIL = 'one497303@gmail.com';
const BOOK_PRICE_USD = 10;

interface BookViewProps {
  lang: Language;
  pages: BookPage[];
  chapters: ChapterDefinition[];
  scores: Record<string, ChapterScore>;
  answers: Record<string, LikertValue>;
  notes: Record<string, string>;
  demographics?: UserDemographics;
  cohortMatrixVersion?: string;
  onEditDemographics?: () => void;
  chapterCompletion?: ChapterCompletionSummary;
  fullName: string;
  customPhrase: string;
  suggestedPhrase: BilingualText;
  deliveryMethod: 'whatsapp' | 'email';
  contactInfo: string;
  bookStartDate: string;
  currentPageNumber: number;
  onChangePage: (pageNumber: number) => void;
  onOpenChapterTest?: (chapterId: string) => void;
  onUpdateName: (name: string) => void;
  onUpdatePhrase: (phrase: string) => void;
  onUpdateDeliveryMethod: (method: 'whatsapp' | 'email') => void;
  onUpdateContactInfo: (info: string) => void;
  onUpdateNote: (key: string, value: string) => void;
  onExportComparison: () => void;
  onResetAll: () => void;
  onOpenPolicy?: (view: 'privacy' | 'refund' | 'contact') => void;
}

function isPreviewPage(page: BookPage): boolean {
  if (
    page.kind === 'cover' ||
    page.kind === 'disclaimer' ||
    page.kind === 'dedication' ||
    page.kind === 'guide' ||
    page.kind === 'toc' ||
    page.kind === 'chapter-divider'
  ) {
    return true;
  }
  return false;
}

export function BookView({
  lang,
  pages,
  chapters,
  scores,
  answers,
  notes,
  demographics,
  cohortMatrixVersion,
  onEditDemographics,
  chapterCompletion,
  fullName,
  customPhrase,
  suggestedPhrase,
  deliveryMethod,
  contactInfo,
  bookStartDate,
  currentPageNumber,
  onChangePage,
  onOpenChapterTest,
  onUpdateName,
  onUpdatePhrase,
  onUpdateDeliveryMethod,
  onUpdateContactInfo,
  onUpdateNote,
  onExportComparison,
  onResetAll,
  onOpenPolicy,
}: BookViewProps) {
  const s = t(lang);
  const orderSectionRef = useRef<HTMLDivElement | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [orderConsent, setOrderConsent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showPhrasePicker, setShowPhrasePicker] = useState(false);
  const [phraseFilter, setPhraseFilter] = useState<'recommended' | PhraseTone | 'all'>('recommended');
  const [phraseBatchIdx, setPhraseBatchIdx] = useState(0);
  const [sidebarFilter, setSidebarFilter] = useState<'all' | 'incomplete'>('all');
  const [orderSubmitting, setOrderSubmitting] = useState(false);
  const [orderSubmitResult, setOrderSubmitResult] = useState<{
    ok: boolean;
    emailDelivered?: boolean;
    orderRef?: string;
    message: string;
  } | null>(null);

  const coverNameValidation = useMemo(() => validateCoverName(fullName), [fullName]);
  const safeCoverName = coverNameValidation.ok ? fullName.trim() : '';

  const effectivePhrase: BilingualText = customPhrase.trim()
    ? { ar: customPhrase.trim(), en: customPhrase.trim() }
    : suggestedPhrase;

  const clampedPageNum = Math.min(200, Math.max(1, currentPageNumber));
  const currentPage = pages[clampedPageNum - 1] ?? pages[0];
  const unlockedForPreview = isPreviewPage(currentPage);

  const activeMatrixVersion =
    cohortMatrixVersion ?? demographics?.cohortMatrixVersion ?? COHORT_MATRIX_VERSION;
  const completionSummary = useMemo(
    () =>
      chapterCompletion ??
      computeAllChaptersCompletion(chapters, answers, demographics),
    [chapterCompletion, chapters, answers, demographics],
  );
  const completedCount = completionSummary.completedCount;
  const currentChapterCompletion = currentPage.chapterId
    ? completionSummary.byChapterId[currentPage.chapterId] ?? null
    : null;
  const extendedScoring = useMemo(
    () => computeExtendedScoring(answers, notes, demographics),
    [answers, notes, demographics],
  );
  const answeredTotal = useMemo(() => {
    const keys = Object.keys(answers);
    let count = 0;
    for (const k of keys) {
      // Avoid double-counting legacy V-1..V-4 when canonical VL-1..VL-4 exists
      if (/^V-[1-4]$/.test(k) && answers[`VL-${k.slice(2)}`] !== undefined) {
        continue;
      }
      count += 1;
    }
    return count;
  }, [answers]);
  const orderRefCode = useMemo(
    () => deriveBookOrderId(bookStartDate, answeredTotal),
    [bookStartDate, answeredTotal],
  );

  const detectedTone = useMemo(
    () => detectBookTone(scores, extendedScoring),
    [scores, extendedScoring],
  );
  const visiblePhrases = useMemo(() => {
    if (phraseFilter === 'recommended') {
      return getSuggestedPhraseBatch(detectedTone, 4, phraseBatchIdx);
    }
    return getPhrasesByTone(phraseFilter);
  }, [detectedTone, phraseBatchIdx, phraseFilter]);

  const ownerOrderLink = useMemo(() => {
    if (!contactInfo.trim() || !coverNameValidation.ok) return '';
    try {
      const code = encodeOrderLinkCode({
        language: lang,
        fullName: safeCoverName,
        customPhrase: customPhrase.trim() || undefined,
        deliveryMethod,
        contactInfo: contactInfo.trim(),
        bookStartDate,
        answers,
      });
      const origin =
        typeof window !== 'undefined' ? window.location.origin : '';
      return origin ? buildOwnerOrderLink(origin, code) : '';
    } catch {
      return '';
    }
  }, [
    answers,
    bookStartDate,
    contactInfo,
    coverNameValidation.ok,
    customPhrase,
    deliveryMethod,
    lang,
    safeCoverName,
  ]);

  const orderSummaryText = useMemo(() => {
    const nameText =
      safeCoverName ||
      (lang === 'ar'
        ? 'بدون اسم (القارئ الكريم)'
        : 'Anonymous (Honored Reader)');
    const contactText =
      contactInfo.trim() ||
      (lang === 'ar' ? '(لم تُدخَل وسيلة التواصل بعد)' : '(Contact not entered)');
    const deliveryText =
      deliveryMethod === 'whatsapp'
        ? lang === 'ar'
          ? 'واتساب'
          : 'WhatsApp'
        : lang === 'ar'
          ? 'البريد الإلكتروني'
          : 'Email';

    const topAxesCodes = extendedScoring.priority_ranking
      .filter((ax) => extendedScoring.axes[ax]?.mean !== null)
      .slice(0, 2);
    const topAxesLine = topAxesCodes.length > 0 ? topAxesCodes.join(' + ') : '—';

    const emailNoteAr = orderSubmitResult?.emailDelivered
      ? 'تم إرسال نسخة من الكتاب أيضاً إلى بريد المالك.'
      : 'اضغط الرابط التالي داخل بوابة المالك لفتح الكتاب مباشرة وتصديره بصيغة PDF بعد الاتفاق على دفع ($10):';
    const emailNoteEn = orderSubmitResult?.emailDelivered
      ? 'A full copy was also emailed to the owner.'
      : 'Open the owner link below to load the book directly and export the PDF after agreeing on the $10 payment:';

    if (lang === 'ar') {
      return [
        'طلب كتاب «اكتشف ذاتك» الشخصي — $10',
        `رقم الطلب: ${orderRefCode}`,
        `الاسم على الغلاف: ${nameText}`,
        `اللغة: العربية`,
        `طريقة الاستلام المفضّلة بعد الدفع: ${deliveryText}`,
        `رقم/بريد التواصل: ${contactText}`,
        `أعلى محورين (معاينة): ${topAxesLine}`,
        `نسبة الفصول المبدوءة: ${completedCount} / ${chapters.length} (${answeredTotal} إجابة)`,
        '',
        emailNoteAr,
        ownerOrderLink || '',
        '',
        'أرغب في الاتفاق على دفع قيمة الكتاب ($10) حتى ترسل لي النسخة الكاملة.',
      ]
        .filter((line, idx, arr) => line !== '' || arr[idx - 1] !== '')
        .join('\n');
    }

    return [
      'Discover Yourself Personal Book Order — $10 USD',
      `Order Reference: ${orderRefCode}`,
      `Name on Cover: ${nameText}`,
      `Language: English`,
      `Preferred Delivery After Payment: ${deliveryText}`,
      `Contact Info: ${contactText}`,
      `Top 2 Axes (Preview): ${topAxesLine}`,
      `Chapters Started: ${completedCount} / ${chapters.length} (${answeredTotal} responses)`,
      '',
      emailNoteEn,
      ownerOrderLink || '',
      '',
      'I would like to agree on the $10 payment so you can send me my finished copy.',
    ]
      .filter((line, idx, arr) => line !== '' || arr[idx - 1] !== '')
      .join('\n');
  }, [
    answeredTotal,
    chapters.length,
    completedCount,
    contactInfo,
    deliveryMethod,
    extendedScoring.axes,
    extendedScoring.priority_ranking,
    lang,
    orderRefCode,
    orderSubmitResult?.emailDelivered,
    ownerOrderLink,
    safeCoverName,
  ]);

  const whatsAppHref = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    orderSummaryText,
  )}`;
  const emailSubject =
    lang === 'ar'
      ? `طلب كتاب «اكتشف ذاتك» وتأكيد الدفع ($10) — ${orderRefCode}`
      : `Discover Yourself Book Order & Payment Confirmation ($10) — ${orderRefCode}`;
  const emailHref = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(
    emailSubject,
  )}&body=${encodeURIComponent(orderSummaryText)}`;

  const canSendOrder =
    coverNameValidation.ok && contactInfo.trim().length > 0 && orderConsent;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        onChangePage(
          lang === 'ar'
            ? Math.max(1, clampedPageNum - 1)
            : Math.min(200, clampedPageNum + 1),
        );
      } else if (e.key === 'ArrowLeft') {
        onChangePage(
          lang === 'ar'
            ? Math.min(200, clampedPageNum + 1)
            : Math.max(1, clampedPageNum - 1),
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [clampedPageNum, lang, onChangePage]);

  const handleCopyOrder = async () => {
    try {
      await navigator.clipboard.writeText(orderSummaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmitOrderToOwner = async () => {
    if (!canSendOrder || orderSubmitting) return;
    setOrderSubmitting(true);
    setOrderSubmitResult(null);
    try {
      const resp = await fetch(apiUrl('/api/orders/submit'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          consent: true,
          language: lang,
          fullName: safeCoverName,
          customPhrase: customPhrase.trim(),
          deliveryMethod,
          contactInfo: contactInfo.trim(),
          bookStartDate,
          ...(demographics ? { demographics } : {}),
          cohortMatrixVersion: activeMatrixVersion,
          ...(extendedScoring.validitySummary
            ? { chapter0Validity: extendedScoring.validitySummary }
            : {}),
          answers,
          notes,
        }),
      });
      const data = (await resp.json().catch(() => ({}))) as {
        ok?: boolean;
        orderRef?: string;
        inboxSaved?: boolean;
        emailDelivered?: boolean;
        emailCode?: string;
        emailError?: string;
        code?: string;
        error?: string;
      };
      if (!resp.ok || !data.ok) {
        setOrderSubmitResult({
          ok: false,
          emailDelivered: false,
          orderRef: data.orderRef,
          message:
            lang === 'ar'
              ? `تعذّر تسجيل الطلب على الخادم (${data.error ?? resp.status})، لكن رابط كتابك جاهز! اضغط الآن على زر واتساب لإرسال الرابط مباشرة إلى المالك.`
              : `Could not record the order on the server (${data.error ?? resp.status}), but your direct owner link is ready. Open WhatsApp below to send it straight to the owner.`,
        });
        return;
      }

      if (data.emailDelivered) {
        setOrderSubmitResult({
          ok: true,
          emailDelivered: true,
          orderRef: data.orderRef ?? orderRefCode,
          message:
            lang === 'ar'
              ? `تم إرسال بيانات طلبك إلى المالك وحُفظت برقم (${data.orderRef ?? orderRefCode}). لا تُسلَّم النسخة الكاملة إلا بعد التواصل عبر الرقم ‎${OWNER_DISPLAY_PHONE} أو البريد ${OWNER_EMAIL} وتأكيد دفع $10.`
              : `Your order request was emailed to the owner and saved (Ref: ${data.orderRef ?? orderRefCode}). No full copy is released until after contacting ${OWNER_DISPLAY_PHONE} or ${OWNER_EMAIL} and confirming the $10 payment.`,
        });
      } else {
        setOrderSubmitResult({
          ok: true,
          emailDelivered: false,
          orderRef: data.orderRef ?? orderRefCode,
          message:
            lang === 'ar'
              ? `تم حفظ طلبك برقم (${data.orderRef ?? orderRefCode}) في صندوق المالك (إشعار البريد غير متاح حالياً). تواصل الآن عبر الرقم ‎${OWNER_DISPLAY_PHONE} أو البريد ${OWNER_EMAIL} لتأكيد دفع $10 قبل استلام النسخة الكاملة.`
              : `Your order (${data.orderRef ?? orderRefCode}) is saved in the owner inbox (email alert unavailable right now). Contact ${OWNER_DISPLAY_PHONE} or ${OWNER_EMAIL} now to confirm the $10 payment before receiving your full copy.`,
        });
      }
    } catch {
      setOrderSubmitResult({
        ok: false,
        emailDelivered: false,
        message:
          lang === 'ar'
            ? 'تعذّر الاتصال بالخادم، لكن رابط كتابك جاهز داخل رسالة واتساب. اضغط على زر «2. فتح واتساب» لإرساله مباشرة للمالك.'
            : 'Network error contacting the server, but your direct book link is already embedded in the WhatsApp message. Click "2. Open WhatsApp" to send it straight to the owner.',
      });
    } finally {
      setOrderSubmitting(false);
    }
  };

  const scrollToOrder = () => {
    orderSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const PrevIcon = lang === 'ar' ? ChevronRight : ChevronLeft;
  const NextIcon = lang === 'ar' ? ChevronLeft : ChevronRight;

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-8 py-12 space-y-10">
      {/* Studio Header & Personalization Controls */}
      <div className="bg-surface rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs font-medium text-bronze tabular-nums">
              {lang === 'ar'
                ? `إصدار شخصي مدفوع · 200 صفحة · $${BOOK_PRICE_USD}`
                : `Paid Personal Edition · 200 Pages · $${BOOK_PRICE_USD} USD`}
            </div>
            <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-ink">
              {s.bookStudioTitle}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={scrollToOrder}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-lapis hover:bg-lapis-hover rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{s.goToOrderBtn}</span>
            </button>
          </div>
        </div>

        <div className="space-y-5 pt-3 border-t border-rule-strong/60">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <div className="md:col-span-5 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="book-name" className="block text-xs font-medium text-ink">
                  {s.bookNameLabel}
                </label>
                {fullName && (
                  <button
                    type="button"
                    onClick={() => onUpdateName('')}
                    className="inline-flex items-center gap-1 text-[11px] text-ink-subtle hover:text-ink cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                    <span>{lang === 'ar' ? 'مسح' : 'Clear'}</span>
                  </button>
                )}
              </div>
              <input
                id="book-name"
                type="text"
                maxLength={80}
                value={fullName}
                onChange={(e) => onUpdateName(e.target.value)}
                placeholder={s.bookNamePlaceholder}
                aria-invalid={!coverNameValidation.ok}
                className={`w-full rounded-md border bg-card px-3.5 py-2.5 text-sm text-ink focus:outline-none ${
                  coverNameValidation.ok
                    ? 'border-rule focus:border-lapis'
                    : 'border-rose-ink focus:border-rose-ink'
                }`}
              />
              {!coverNameValidation.ok && coverNameValidation.message ? (
                <p className="text-[11px] leading-relaxed text-rose-ink flex items-start gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{coverNameValidation.message[lang]}</span>
                </p>
              ) : (
                <p className="text-[11px] leading-relaxed text-ink-subtle">
                  {lang === 'ar'
                    ? `اختياري تماماً — يظهر كـ «${getCoverDisplayName(fullName, 'ar')}» إن تُرك فارغاً. تجنّب إدخال هاتف أو بريد أو رقم هوية على الغلاف.`
                    : `Fully optional — appears as “${getCoverDisplayName(fullName, 'en')}” when blank. Avoid emails, phone numbers, or IDs.`}
                </p>
              )}
            </div>

            <div className="md:col-span-7 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="book-phrase" className="block text-xs font-medium text-ink">
                  {s.bookPhraseLabel}
                </label>
                <div className="flex items-center gap-3">
                  {customPhrase && (
                    <button
                      type="button"
                      onClick={() => onUpdatePhrase('')}
                      className="inline-flex items-center gap-1 text-[11px] text-ink-subtle hover:text-ink cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                      <span>{lang === 'ar' ? 'مسح' : 'Clear'}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      if (!showPhrasePicker) {
                        setPhraseFilter('recommended');
                        setShowPhrasePicker(true);
                      } else if (phraseFilter === 'recommended') {
                        setPhraseBatchIdx((i) => i + 1);
                      } else {
                        setPhraseFilter('recommended');
                        setPhraseBatchIdx((i) => i + 1);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-lapis bg-lapis-soft hover:bg-lapis/15 border border-lapis/25 rounded-md px-2.5 py-1 transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>
                      {showPhrasePicker && phraseFilter === 'recommended'
                        ? lang === 'ar'
                          ? 'اقترح عبارات أخرى'
                          : 'More Suggestions'
                        : s.useSuggestedPhrase}
                    </span>
                  </button>
                </div>
              </div>
              <input
                id="book-phrase"
                type="text"
                maxLength={220}
                value={customPhrase}
                onChange={(e) => onUpdatePhrase(e.target.value)}
                placeholder={suggestedPhrase[lang]}
                className="w-full rounded-md border border-rule bg-card px-3.5 py-2.5 text-sm text-ink focus:border-lapis focus:outline-none"
              />
              <p className="text-[11px] leading-relaxed text-ink-subtle">
                {lang === 'ar'
                  ? `النبرة المقترحة وفق نتائجك: ${PHRASE_TONE_LABELS[detectedTone].ar}. يمكنك ترك الحقل فارغاً لاستخدام العبارة التلقائية.`
                  : `Matched tone from your results: ${PHRASE_TONE_LABELS[detectedTone].en}. Leave blank to use the automatic epigraph.`}
              </p>
            </div>
          </div>

          {showPhrasePicker && (
            <div className="bg-card border border-rule rounded-xl p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-2.5">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                  {(
                    [
                      {
                        id: 'recommended',
                        label:
                          lang === 'ar'
                            ? `الأنسب لنتائجك (4)`
                            : 'Matched to You (4)',
                      },
                      {
                        id: 'calm',
                        label: PHRASE_TONE_LABELS.calm[lang],
                      },
                      {
                        id: 'practical',
                        label: PHRASE_TONE_LABELS.practical[lang],
                      },
                      {
                        id: 'high_stress',
                        label: PHRASE_TONE_LABELS.high_stress[lang],
                      },
                      {
                        id: 'all',
                        label:
                          lang === 'ar'
                            ? `الكل (${BOOK_PHRASE_BANK.length})`
                            : `All (${BOOK_PHRASE_BANK.length})`,
                      },
                    ] as const
                  ).map((tab) => {
                    const active = phraseFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setPhraseFilter(tab.id)}
                        className={`px-2.5 py-1 rounded-md border transition-colors cursor-pointer ${
                          active
                            ? 'bg-lapis text-white border-lapis font-medium'
                            : 'bg-paper text-ink-muted border-rule hover:border-lapis/50'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
                <div className="flex items-center gap-2">
                  {phraseFilter === 'recommended' && (
                    <button
                      type="button"
                      onClick={() => setPhraseBatchIdx((i) => i + 1)}
                      className="inline-flex items-center gap-1 text-[11px] text-lapis hover:underline cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>{lang === 'ar' ? 'تحديث المجموعة' : 'Refresh'}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowPhrasePicker(false)}
                    aria-label={lang === 'ar' ? 'إغلاق الاقتراحات' : 'Close suggestions'}
                    className="p-1 text-ink-subtle hover:text-ink cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {visiblePhrases.map((entry) => {
                  const selected = customPhrase.trim() === entry.text[lang].trim();
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => onUpdatePhrase(entry.text[lang])}
                      className={`text-start p-3 rounded-lg border transition-colors space-y-1.5 cursor-pointer ${
                        selected
                          ? 'bg-lapis-soft border-lapis text-ink'
                          : 'bg-paper/60 border-rule hover:border-lapis/50 text-ink'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[10px]">
                        <span className="font-medium text-bronze">
                          {PHRASE_TONE_LABELS[entry.tone][lang]}
                        </span>
                        {selected && (
                          <span className="inline-flex items-center gap-1 text-lapis font-semibold">
                            <Check className="w-3 h-3" />
                            {lang === 'ar' ? 'مختارة' : 'Selected'}
                          </span>
                        )}
                      </div>
                      <p className="font-editorial text-sm leading-relaxed">
                        «{entry.text[lang]}»
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Chapter Completion & Reference Norm Strip (synced with Page 2 & PDF Preview) */}
      <div className="bg-card border border-rule rounded-xl p-4 sm:p-5 flex flex-col gap-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5 text-xs tabular-nums">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sage-soft border border-sage/30 text-sage font-medium">
              <span className="w-2 h-2 rounded-full bg-sage" aria-hidden="true" />
              {lang === 'ar'
                ? `مكتمل: ${completionSummary.completedCount} / ${completionSummary.totalChapters}`
                : `Completed: ${completionSummary.completedCount} / ${completionSummary.totalChapters}`}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bronze-soft border border-bronze/35 text-bronze font-medium">
              <span className="w-2 h-2 rounded-full bg-bronze" aria-hidden="true" />
              {lang === 'ar'
                ? `قيد الإجابة: ${completionSummary.inProgressCount}`
                : `In Progress: ${completionSummary.inProgressCount}`}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-rule text-ink-muted font-medium">
              <span className="w-2 h-2 rounded-full bg-ink-subtle/60" aria-hidden="true" />
              {lang === 'ar'
                ? `قراءة تمهيدية: ${completionSummary.introOnlyCount}`
                : `Intro Reading: ${completionSummary.introOnlyCount}`}
            </span>
          </div>
          <p className="text-xs text-ink-muted leading-relaxed lg:max-w-md">
            {completionSummary.introOnlyCount > 0 || completionSummary.inProgressCount > 0
              ? lang === 'ar'
                ? 'الفصول غير المكتملة ستُعرَض في الكتاب والـ PDF بصيغة «قراءة تمهيدية» أو بنتائج جزئية حتى تُستكمَل اختباراتها.'
                : 'Incomplete chapters appear in this book & PDF as introductory reading or partial results until completed.'
              : lang === 'ar'
                ? 'جميع الفصول المطلوبة مكتملة وجاهزة للتصدير بنتائجك الشخصية الكاملة.'
                : 'All required chapters are complete and ready with your full personalized results.'}
          </p>
        </div>

        {(demographics || onEditDemographics) && (
          <div className="pt-3 border-t border-rule flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 text-ink-muted">
              <SlidersHorizontal className="w-3.5 h-3.5 text-lapis shrink-0" />
              {demographics ? (
                <span>
                  {lang === 'ar' ? 'المعيار المرجعي: ' : 'Reference Norm: '}
                  <strong className="text-ink">
                    {formatDemographicsLabel(demographics, lang)}
                  </strong>{' '}
                  <span className="tabular-nums text-ink-subtle">
                    ({activeMatrixVersion})
                  </span>
                </span>
              ) : (
                <span>
                  {lang === 'ar'
                    ? 'لم تُضبط الفئة العمرية بعد — يُستخدم المعيار العام.'
                    : 'Cohort not set — using general reference norm.'}
                </span>
              )}
            </span>
            {onEditDemographics && (
              <button
                type="button"
                onClick={onEditDemographics}
                className="text-xs font-medium text-lapis hover:underline cursor-pointer"
              >
                {lang === 'ar' ? 'تعديل الفئة والعمر' : 'Edit Cohort & Age'}
              </button>
            )}
          </div>
        )}

        {(demographics?.ageCohort === 'child' || demographics?.ageCohort === 'adolescent') && (
          <ParentalSupervisionBanner
            lang={lang}
            className="mt-3 print-avoid-break break-inside-avoid [print-color-adjust:exact] [-webkit-print-color-adjust:exact]"
          />
        )}

        {demographics?.ageCohort === 'child' && (
          <div className="mt-3 rounded-xl border border-[#c9a35f]/45 bg-[#fbf9f5] p-3.5 flex flex-col sm:flex-row items-center gap-3.5 print-avoid-break break-inside-avoid [print-color-adjust:exact] [-webkit-print-color-adjust:exact]">
            <ChildIllustrationCard
              illustrationKey="compass_star"
              lang={lang}
              compact
              className="w-full sm:w-40 shrink-0"
            />
            <div className="space-y-1 text-xs leading-5 text-[#1f3a3d]">
              <div className="font-bold text-[#1f3a3d]">
                {CHILD_GUARDIAN_NOTE.title[lang]}
              </div>
              <p className="text-[#3e4c4e]">{CHILD_GUARDIAN_NOTE.body[lang]}</p>
              <p className="font-medium text-[#1b6b52]">
                {CHILD_GUARDIAN_NOTE.reassurance[lang]}
              </p>
            </div>
          </div>
        )}

        {extendedScoring.validitySummary && (
          <div
            className={`pt-3 border-t border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs ${
              extendedScoring.validitySummary.readingAlert.triggered
                ? 'text-[#6b4810]'
                : 'text-ink-muted'
            }`}
          >
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border font-medium shrink-0 ${
                  extendedScoring.validitySummary.readingAlert.triggered
                    ? 'bg-[#fbf4e6] border-amber-600/35 text-[#7a5211]'
                    : extendedScoring.validitySummary.answeredCount > 0
                      ? 'bg-sage-soft border-sage/30 text-sage'
                      : 'bg-surface border-rule text-ink-muted'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    extendedScoring.validitySummary.readingAlert.triggered
                      ? 'bg-amber-600'
                      : extendedScoring.validitySummary.answeredCount > 0
                        ? 'bg-sage'
                        : 'bg-ink-subtle/60'
                  }`}
                  aria-hidden="true"
                />
                {extendedScoring.validitySummary.readingAlert.triggered
                  ? lang === 'ar'
                    ? 'تنبيه القراءة مفعّل (الفصل 0)'
                    : 'Reading Alert Active (Ch. 0)'
                  : extendedScoring.validitySummary.answeredCount > 0
                    ? lang === 'ar'
                      ? 'الفصل 0: اتساق مقبول'
                      : 'Ch. 0: Consistent'
                    : lang === 'ar'
                      ? 'الفصل 0: لم يُجب بعد'
                      : 'Ch. 0: Not Answered'}
              </span>
              <span className="tabular-nums text-[11px]">
                {lang === 'ar'
                  ? `الاتساق: ${extendedScoring.validitySummary.internalConsistencyScore ?? '—'}/100 · الدفاعية الكمالية: ${extendedScoring.validitySummary.defensivePerfectionismScore ?? '—'}/100`
                  : `Consistency: ${extendedScoring.validitySummary.internalConsistencyScore ?? '—'}/100 · Defensive: ${extendedScoring.validitySummary.defensivePerfectionismScore ?? '—'}/100`}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onChangePage(4)}
                className="text-xs font-medium text-lapis hover:underline cursor-pointer"
              >
                {lang === 'ar' ? 'عرض التنبيه في المقدمة (ص 4)' : 'View in Intro (p. 4)'}
              </button>
              {onOpenChapterTest && (
                <button
                  type="button"
                  onClick={() => onOpenChapterTest('ext-validity')}
                  className="text-xs font-medium text-bronze hover:underline cursor-pointer"
                >
                  {lang === 'ar' ? 'مراجعة الفصل 0' : 'Review Ch. 0'}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Main 200-Page Preview Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-3 bg-card border border-rule rounded-xl p-4 space-y-2 max-h-[680px] overflow-y-auto">
          <div className="flex items-center gap-1 p-0.5 bg-surface border border-rule rounded-lg text-[11px] mb-1">
            <button
              type="button"
              onClick={() => setSidebarFilter('all')}
              className={`flex-1 py-1 px-2 rounded-md transition-colors cursor-pointer ${
                sidebarFilter === 'all'
                  ? 'bg-card text-ink font-medium shadow-xs'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              {lang === 'ar' ? 'الكل' : 'All'}
            </button>
            <button
              type="button"
              onClick={() => setSidebarFilter('incomplete')}
              className={`flex-1 py-1 px-2 rounded-md transition-colors cursor-pointer ${
                sidebarFilter === 'incomplete'
                  ? 'bg-card text-bronze font-medium shadow-xs'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              {lang === 'ar'
                ? `غير مكتملة (${completionSummary.inProgressCount + completionSummary.introOnlyCount})`
                : `Incomplete (${completionSummary.inProgressCount + completionSummary.introOnlyCount})`}
            </button>
          </div>
          {sidebarFilter === 'all' && (
            <button
              type="button"
              onClick={() => onChangePage(1)}
              className={`w-full text-start px-3 py-2 rounded-md text-xs transition-colors flex justify-between cursor-pointer ${
                clampedPageNum <= 10
                  ? 'bg-lapis-soft text-lapis font-semibold'
                  : 'text-ink-muted hover:bg-surface'
              }`}
            >
              <span>{lang === 'ar' ? 'المقدمة والفهرس' : 'Front Matter'}</span>
              <span className="tabular-nums">1–10</span>
            </button>
          )}
          {chapters
            .filter((ch) => {
              if (sidebarFilter === 'all') return true;
              return completionSummary.byChapterId[ch.id]?.status !== 'completed';
            })
            .map((ch) => {
              const start = 11 + (ch.number - 1) * 20;
              const end = start + 19;
              const active = clampedPageNum >= start && clampedPageNum <= end;
              const info = completionSummary.byChapterId[ch.id];
              const status = info?.status ?? 'intro_only';
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onChangePage(start)}
                  className={`w-full text-start px-3 py-2 rounded-md text-xs transition-colors space-y-1 cursor-pointer ${
                    active
                      ? 'bg-lapis-soft text-lapis font-semibold'
                      : 'text-ink-muted hover:bg-surface'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate flex items-center gap-1.5 min-w-0">
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          status === 'completed'
                            ? 'bg-sage'
                            : status === 'in_progress'
                              ? 'bg-bronze'
                              : 'bg-ink-subtle/60'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="truncate">
                        {ch.number}. {ch.title[lang]}
                      </span>
                    </span>
                    <span className="tabular-nums shrink-0 opacity-80">
                      {start}–{end}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] ps-3 opacity-85 tabular-nums">
                    <span
                      className={
                        status === 'completed'
                          ? 'text-sage font-medium'
                          : status === 'in_progress'
                            ? 'text-bronze font-medium'
                            : 'text-ink-subtle'
                      }
                    >
                      {getChapterCompletionLabel(status, lang)}
                    </span>
                    {info && (
                      <span dir="ltr" className="bidi-ltr text-ink-subtle">
                        {info.reviewedCount}/{info.totalQuestions}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          {sidebarFilter === 'incomplete' &&
            completionSummary.inProgressCount + completionSummary.introOnlyCount === 0 && (
              <p className="text-[11px] text-sage text-center py-3">
                {lang === 'ar'
                  ? 'جميع الفصول مكتملة'
                  : 'All chapters completed'}
              </p>
            )}
          {sidebarFilter === 'all' && (
            <button
              type="button"
              onClick={() => onChangePage(191)}
              className={`w-full text-start px-3 py-2 rounded-md text-xs transition-colors flex justify-between cursor-pointer ${
                clampedPageNum >= 191
                  ? 'bg-lapis-soft text-lapis font-semibold'
                  : 'text-ink-muted hover:bg-surface'
              }`}
            >
              <span>{lang === 'ar' ? 'الخلاصة والخاتمة' : 'Closing & Plan'}</span>
              <span className="tabular-nums">191–200</span>
            </button>
          )}
        </aside>

        <div className="lg:col-span-9 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onChangePage(Math.max(1, clampedPageNum - 1))}
                disabled={clampedPageNum <= 1}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium bg-card border border-rule rounded-md hover:border-lapis disabled:opacity-40 cursor-pointer"
              >
                <PrevIcon className="w-4 h-4" />
                <span>{s.prevPage}</span>
              </button>
              <button
                type="button"
                onClick={() => onChangePage(Math.min(200, clampedPageNum + 1))}
                disabled={clampedPageNum >= 200}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium bg-card border border-rule rounded-md hover:border-lapis disabled:opacity-40 cursor-pointer"
              >
                <span>{s.nextPage}</span>
                <NextIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-3 text-xs text-ink-muted tabular-nums">
              <label htmlFor="page-jump" className="whitespace-nowrap">
                {s.pageOf}
              </label>
              <input
                id="page-jump"
                type="number"
                min={1}
                max={200}
                value={clampedPageNum}
                onChange={(e) => {
                  const val = Number.parseInt(e.target.value, 10);
                  if (Number.isFinite(val)) {
                    onChangePage(Math.min(200, Math.max(1, val)));
                  }
                }}
                className="w-16 rounded-md border border-rule bg-card px-2 py-1 text-center text-ink tabular-nums"
              />
              <span>{s.ofTotal} 200</span>
            </div>
          </div>

          <input
            type="range"
            min={1}
            max={200}
            value={clampedPageNum}
            aria-label="Page slider"
            onChange={(e) => onChangePage(Number(e.target.value))}
            className="w-full accent-lapis cursor-pointer"
          />

          {/* Subtle per-chapter status notice above sheet (never affects pages 1–3) */}
          {currentChapterCompletion && currentChapterCompletion.status !== 'completed' && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-bronze/35 bg-bronze-soft/55 px-4 py-2.5 text-xs text-ink">
              <div className="space-y-0.5">
                <span className="font-semibold text-bronze">
                  {getChapterCompletionLabel(currentChapterCompletion.status, lang)}
                  {currentChapterCompletion.reviewedCount > 0 && (
                    <span dir="ltr" className="bidi-ltr ms-1.5 tabular-nums">
                      ({currentChapterCompletion.reviewedCount}/{currentChapterCompletion.totalQuestions})
                    </span>
                  )}
                </span>
                <p className="text-[11px] text-ink-muted">
                  {currentChapterCompletion.status === 'intro_only'
                    ? lang === 'ar'
                      ? 'لم يُجب عن اختبار هذا الفصل بعد — يُعرض حالياً بصيغة قراءة تمهيدية.'
                      : 'This chapter test is unanswered — currently rendered as introductory reading.'
                    : lang === 'ar'
                      ? 'تم حفظ إجابات جزئية لهذا الفصل — أكمل الاختبار لتظهر النتيجة الكاملة.'
                      : 'Partial responses saved — complete the chapter test for full personalized results.'}
                </p>
              </div>
              {onOpenChapterTest && currentPage.chapterId && (
                <button
                  type="button"
                  onClick={() => onOpenChapterTest(currentPage.chapterId!)}
                  className="px-3 py-1.5 rounded-md bg-card border border-bronze/40 text-xs font-medium text-lapis hover:border-lapis cursor-pointer whitespace-nowrap"
                >
                  {getChapterCompletionActionLabel(currentChapterCompletion.status, lang)}
                </button>
              )}
            </div>
          )}

          <div className="border border-rule rounded-md overflow-hidden book-sheet">
            {unlockedForPreview ? (
              <BookPageRenderer
                page={currentPage}
                lang={lang}
                fullName={safeCoverName}
                bookPhrase={effectivePhrase}
                bookStartDate={bookStartDate}
                chapters={chapters}
                scores={scores}
                answers={answers}
                notes={notes}
                editable
                onUpdateNote={onUpdateNote}
                demographics={demographics}
                cohortMatrixVersion={activeMatrixVersion}
              />
            ) : (
              <div className="w-full min-h-[620px] flex flex-col justify-between bg-card text-ink p-8 sm:p-10">
                <div className="flex items-center justify-between border-b border-rule pb-3 text-[11px] text-ink-subtle">
                  <span className="truncate">{currentPage.runningTitle[lang]}</span>
                  <span>{s.lockedPageBadge}</span>
                </div>

                <div className="py-16 flex flex-col items-center justify-center text-center space-y-5 max-w-md mx-auto">
                  <div className="w-12 h-12 rounded-full bg-surface border border-rule flex items-center justify-center text-bronze">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs text-bronze tabular-nums">
                      {s.pageOf} {currentPage.pageNumber} {s.ofTotal} 200
                    </div>
                    <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink">
                      {currentPage.title[lang]}
                    </h2>
                    <p className="text-xs text-ink-muted font-medium">
                      {s.lockedPageTitle}
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {s.lockedPageDesc}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-ink-subtle" dir="ltr">
                    <span>{OWNER_DISPLAY_PHONE}</span>
                    <span aria-hidden="true">·</span>
                    <span>{OWNER_EMAIL}</span>
                  </div>
                  <button
                    type="button"
                    onClick={scrollToOrder}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-lapis hover:bg-lapis-hover rounded-md transition-colors cursor-pointer"
                  >
                    <Lock className="w-4 h-4" />
                    <span>{s.goToOrderBtn}</span>
                  </button>
                </div>

                <div className="flex items-center justify-between border-t border-rule pt-3 text-[11px] text-ink-subtle tabular-nums">
                  <span>{s.brand}</span>
                  <span>
                    {s.pageOf} {currentPage.pageNumber} {s.ofTotal} 200
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Top-2 Axes Paradox Teaser Card (concise conversion preview only) */}
      <ParadoxTeaserCard
        lang={lang}
        scoring={extendedScoring}
        onGoToOrder={scrollToOrder}
      />

      {/* Paid $10 Order & Manual Quality Review Section */}
      <div
        ref={orderSectionRef}
        className="bg-card border border-rule rounded-2xl p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-rule pb-5">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-medium text-bronze tabular-nums">
              {s.bookPriceLabel} · {orderRefCode}
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink">
              {s.orderSectionTitle}
            </h2>
            <p className="text-sm leading-relaxed text-ink-muted">
              {s.orderSectionDesc}
            </p>
          </div>
          <div className="text-start md:text-end shrink-0 space-y-1">
            <div className="font-editorial text-3xl font-bold text-lapis tabular-nums">
              $10
            </div>
            <a
              href={`https://wa.me/${OWNER_WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-xs text-lapis hover:underline tabular-nums"
              dir="ltr"
            >
              {OWNER_DISPLAY_PHONE}
            </a>
            <a
              href={`mailto:${OWNER_EMAIL}`}
              className="block text-xs text-lapis hover:underline"
              dir="ltr"
            >
              {OWNER_EMAIL}
            </a>
          </div>
        </div>

        {/* Explicit Payment-Confirmation Gate Notice */}
        <div className="rounded-xl border border-bronze/40 bg-bronze-soft/40 px-4 py-3.5 flex items-start gap-3 text-xs leading-relaxed text-ink">
          <Lock className="w-4 h-4 text-bronze shrink-0 mt-0.5" />
          <p>
            {lang === 'ar'
              ? `تنبيه مهم: لا يتم الحصول على أو تسليم أي نسخة كاملة من الكتاب (200 صفحة) إلا بعد التواصل المباشر على الرقم ‎${OWNER_DISPLAY_PHONE} (واتساب أو هاتف) أو عبر البريد الإلكتروني ${OWNER_EMAIL}، ومن ثم تأكيد دفع القيمة ($10) ومراجعة اكتمال الكتاب.`
              : `Important: No full copy of the 200-page book can be obtained or delivered until after contacting ${OWNER_DISPLAY_PHONE} (WhatsApp or phone) or ${OWNER_EMAIL}, confirming the $10 USD payment, and completing quality review.`}
          </p>
        </div>

        {/* Two clear reasons explained cleanly */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div className="space-y-1 border-b md:border-b-0 md:border-e border-rule pb-4 md:pb-0 md:pe-6">
            <div className="font-semibold text-ink">
              {lang === 'ar'
                ? '1. التواصل وتأكيد الدفع قبل التسليم'
                : '1. Contact & Payment Confirmation Before Delivery'}
            </div>
            <p className="text-xs leading-relaxed text-ink-muted">
              {lang === 'ar'
                ? `تتواصل معنا مباشرة على الرقم ‎${OWNER_DISPLAY_PHONE} (واتساب/هاتف) أو البريد ${OWNER_EMAIL} لتأكيد دفع قيمة الكتاب (10 دولار)، وبعد التأكيد فقط نُرسل لك نسختك الكاملة.`
                : `Contact us directly at ${OWNER_DISPLAY_PHONE} (WhatsApp/phone) or ${OWNER_EMAIL} to confirm the $10 fee. Only after payment is confirmed do we release and deliver your complete book.`}
            </p>
          </div>
          <div className="space-y-1">
            <div className="font-semibold text-ink">
              {lang === 'ar'
                ? '2. مراجعة الدقة واكتمال الكتاب'
                : '2. Accuracy & Completeness Review'}
            </div>
            <p className="text-xs leading-relaxed text-ink-muted">
              {lang === 'ar'
                ? 'نراجع كل كتاب مكوّن من 200 صفحة قبل إرساله للتأكد من صحة النتائج، وتنسيق الاسم والعبارة، واكتمال جميع الفصول والتمارين.'
                : 'Every 200-page monograph is reviewed before delivery to ensure your name, epigraph, scores, exercises, and formatting are complete and accurate.'}
            </p>
          </div>
        </div>

        {/* Delivery choice & contact */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 pt-2">
          <div className="md:col-span-5 space-y-2">
            <div className="text-xs font-medium text-ink">
              {s.deliveryMethodLabel}
            </div>
            <div className="inline-flex items-center gap-1 p-1 bg-surface rounded-lg border border-rule w-full">
              <button
                type="button"
                onClick={() => onUpdateDeliveryMethod('whatsapp')}
                className={`flex-1 py-2 px-3 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  deliveryMethod === 'whatsapp'
                    ? 'bg-card text-ink shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {s.deliveryWhatsApp}
              </button>
              <button
                type="button"
                onClick={() => onUpdateDeliveryMethod('email')}
                className={`flex-1 py-2 px-3 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  deliveryMethod === 'email'
                    ? 'bg-card text-ink shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {s.deliveryEmail}
              </button>
            </div>
          </div>

          <div className="md:col-span-7 space-y-2">
            <label htmlFor="delivery-contact" className="block text-xs font-medium text-ink">
              {deliveryMethod === 'whatsapp'
                ? s.contactWhatsAppLabel
                : s.contactEmailLabel}
            </label>
            <input
              id="delivery-contact"
              type={deliveryMethod === 'email' ? 'email' : 'tel'}
              dir="ltr"
              maxLength={120}
              value={contactInfo}
              onChange={(e) => onUpdateContactInfo(e.target.value)}
              placeholder={
                deliveryMethod === 'whatsapp'
                  ? s.contactWhatsAppPlaceholder
                  : s.contactEmailPlaceholder
              }
              className="w-full rounded-md border border-rule bg-paper px-3.5 py-2.5 text-sm text-ink text-start focus:border-lapis focus:outline-none"
            />
          </div>
        </div>

        {/* Live Order Readiness Checklist */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-rule text-xs">
          {[
            {
              ok: coverNameValidation.ok,
              label:
                lang === 'ar'
                  ? coverNameValidation.ok
                    ? 'اسم الغلاف (اختياري)'
                    : 'أزل البيانات الحساسة من اسم الغلاف'
                  : coverNameValidation.ok
                    ? 'Cover name (optional)'
                    : 'Remove sensitive data from cover name',
            },
            {
              ok: contactInfo.trim().length > 0,
              label:
                lang === 'ar'
                  ? 'بيانات الاستلام (واتساب/بريد)'
                  : 'Delivery contact entered',
            },
            {
              ok: completedCount >= chapters.length,
              label:
                lang === 'ar'
                  ? `مكتمل: ${completedCount}/${chapters.length} · قراءة تمهيدية: ${completionSummary.introOnlyCount}`
                  : `Completed: ${completedCount}/${chapters.length} · Intro: ${completionSummary.introOnlyCount}`,
            },
            {
              ok: orderConsent,
              label: lang === 'ar' ? 'الموافقة الصريحة' : 'Explicit consent',
            },
          ].map((chk, i) => (
            <div
              key={i}
              className="flex items-center gap-2 text-ink-muted"
            >
              <span
                className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                  chk.ok
                    ? 'bg-sage text-white border-sage'
                    : 'bg-paper border-rule-strong text-transparent'
                }`}
                aria-hidden="true"
              >
                <Check className="w-2.5 h-2.5" />
              </span>
              <span className={chk.ok ? 'text-ink font-medium' : ''}>
                {chk.label}
              </span>
            </div>
          ))}
        </div>

        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-ink cursor-pointer max-w-3xl">
          <input
            type="checkbox"
            checked={orderConsent}
            onChange={(e) => setOrderConsent(e.target.checked)}
            className="mt-1 accent-lapis shrink-0"
          />
          <span>{s.orderConsentLabel}</span>
        </label>

        {/* Clear 2-Step Automatic Delivery to Owner + Payment Receipt Flow */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-surface border border-rule rounded-xl p-4 text-xs">
          {[
            {
              step: '1',
              done: Boolean(orderSubmitResult?.ok),
              title:
                lang === 'ar'
                  ? 'إرسال الكتاب تلقائياً إلى المالك'
                  : 'Send Book to Owner',
              desc:
                lang === 'ar'
                  ? 'بضغطة واحدة يصل طلبك ونسخة الكتاب المخصّصة مع رقم تواصلك أو بريدك إلى المالك لتبقى جاهزة باسمك.'
                  : 'One click delivers your personalized book and chosen contact (WhatsApp or Email) to the owner.',
            },
            {
              step: '2',
              done: false,
              title:
                lang === 'ar'
                  ? 'التواصل وتأكيد الدفع ($10) قبل التسليم'
                  : 'Contact & Confirm Payment ($10)',
              desc:
                lang === 'ar'
                  ? `تواصل عبر الرقم ‎${OWNER_DISPLAY_PHONE} أو البريد الإلكتروني ${OWNER_EMAIL} لإرسال وصل دفع الـ $10. لا تُسلَّم النسخة الكاملة إلا بعد تأكيد الدفع، ثم تصلك بالطريقة التي اخترتها.`
                  : `Contact ${OWNER_DISPLAY_PHONE} or ${OWNER_EMAIL} to share your $10 payment confirmation. No full copy is issued until payment is confirmed, then it is sent via your chosen method.`,
            },
          ].map((item) => (
            <div
              key={item.step}
              className="bg-card border border-rule rounded-lg p-3.5 space-y-1"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums ${
                    item.done
                      ? 'bg-sage text-white'
                      : 'bg-lapis-soft text-lapis border border-lapis/25'
                  }`}
                >
                  {item.done ? <Check className="w-3 h-3" /> : item.step}
                </span>
                <span className="font-semibold text-ink">{item.title}</span>
              </div>
              <p className="text-[11px] leading-relaxed text-ink-muted ps-7">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {orderSubmitResult && (
          <div
            role="status"
            className={`rounded-xl border px-4 py-3 text-xs leading-relaxed flex items-start gap-2.5 ${
              orderSubmitResult.ok
                ? 'bg-sage-soft border-sage/35 text-sage'
                : 'bg-rose-soft border-rose-ink/30 text-rose-ink'
            }`}
          >
            {orderSubmitResult.ok ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            )}
            <span>{orderSubmitResult.message}</span>
          </div>
        )}

        <div className="rounded-xl border border-bronze/40 bg-surface/90 px-4 py-3.5 text-xs leading-relaxed text-ink space-y-2">
          <div className="font-bold text-ink">
            {REFUND_POLICY_COPY.title[lang]}
          </div>
          <p className="text-ink-muted">
            {REFUND_POLICY_COPY.shortNotice[lang]}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-0.5">
            <a
              href="/refund"
              onClick={(e) => {
                if (onOpenPolicy) {
                  e.preventDefault();
                  onOpenPolicy('refund');
                }
              }}
              className="font-semibold text-lapis hover:underline cursor-pointer"
            >
              {REFUND_POLICY_COPY.readLinkLabel[lang]}
            </a>
            <span aria-hidden="true" className="text-rule-strong">·</span>
            <a
              href="/privacy"
              onClick={(e) => {
                if (onOpenPolicy) {
                  e.preventDefault();
                  onOpenPolicy('privacy');
                }
              }}
              className="text-ink-muted hover:text-lapis hover:underline cursor-pointer"
            >
              {lang === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}
            </a>
            <span aria-hidden="true" className="text-rule-strong">·</span>
            <a
              href="/contact"
              onClick={(e) => {
                if (onOpenPolicy) {
                  e.preventDefault();
                  onOpenPolicy('contact');
                }
              }}
              className="text-ink-muted hover:text-lapis hover:underline cursor-pointer"
            >
              {lang === 'ar' ? 'معلومات التواصل' : 'Contact'}
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleSubmitOrderToOwner}
            disabled={!canSendOrder || orderSubmitting}
            className={`inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white rounded-md transition-colors whitespace-nowrap ${
              !canSendOrder || orderSubmitting
                ? 'bg-lapis/45 cursor-not-allowed'
                : 'bg-lapis hover:bg-lapis-hover cursor-pointer'
            }`}
          >
            {orderSubmitting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
            <span>
              {orderSubmitting
                ? lang === 'ar'
                  ? 'جاري إرسال طلبك للمالك...'
                  : 'Sending order to owner...'
                : orderSubmitResult?.ok
                  ? lang === 'ar'
                    ? 'تم إرسال الكتاب للمالك (إعادة إرسال)'
                    : 'Sent to Owner (Send Again)'
                  : lang === 'ar'
                    ? '1. تأكيد الطلب وإرسال الكتاب للمالك'
                    : '1. Submit Order & Send Book to Owner'}
            </span>
          </button>

          {canSendOrder ? (
            <>
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-md border transition-colors whitespace-nowrap ${
                  orderSubmitResult?.ok
                    ? 'bg-sage text-white border-sage hover:opacity-95'
                    : 'bg-card text-lapis border-lapis hover:bg-lapis-soft'
                }`}
              >
                <MessageCircle className="w-4 h-4" />
                <span>
                  {lang === 'ar'
                    ? '2. تواصل عبر واتساب لتأكيد الدفع ($10)'
                    : '2. WhatsApp to Confirm Payment ($10)'}
                </span>
              </a>
              <a
                href={emailHref}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-md border border-lapis/50 bg-card text-lapis hover:bg-lapis-soft transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4" />
                <span>
                  {lang === 'ar'
                    ? 'أو عبر البريد الإلكتروني'
                    : 'Or Confirm via Email'}
                </span>
              </a>
            </>
          ) : (
            <>
              <button
                type="button"
                disabled
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-md border border-rule bg-surface text-ink-subtle cursor-not-allowed whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>
                  {lang === 'ar'
                    ? '2. تواصل عبر واتساب لتأكيد الدفع ($10)'
                    : '2. WhatsApp to Confirm Payment ($10)'}
                </span>
              </button>
              <button
                type="button"
                disabled
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-md border border-rule bg-surface text-ink-subtle cursor-not-allowed whitespace-nowrap"
              >
                <Mail className="w-4 h-4" />
                <span>
                  {lang === 'ar'
                    ? 'أو عبر البريد الإلكتروني'
                    : 'Or Confirm via Email'}
                </span>
              </button>
            </>
          )}

          <button
            type="button"
            onClick={handleCopyOrder}
            className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-ink bg-paper border border-rule-strong hover:border-lapis rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-sage" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? s.copiedOrderLabel : s.copyOrderBtn}</span>
          </button>

          <button
            type="button"
            onClick={onExportComparison}
            className="inline-flex items-center gap-2 px-3 py-3 text-xs font-medium text-ink-muted hover:text-lapis hover:underline whitespace-nowrap cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>
              {lang === 'ar'
                ? 'نسخة مقارنة مستقبلية (درجات فقط)'
                : 'Future Comparison Snapshot (Scores Only)'}
            </span>
          </button>
        </div>

        <p className="text-xs text-ink-subtle leading-relaxed">
          {lang === 'ar'
            ? 'لا يتاح تنزيل نسخة كاملة من الكتاب تلقائياً: عند إرسال الطلب تُحفَظ بياناتك لدى المالك فقط، ولا تُسلَّم النسخة الكاملة إلا بعد التواصل عبر الرقم أو البريد الإلكتروني ومن ثم تأكيد الدفع ($10). للاستفسار وتأكيد الطلب: '
            : 'No automatic full-book download is available: submitting sends your request to the owner only, and no full copy is released until after contacting via phone or email and confirming payment ($10 USD). Contact: '}
          <a
            href={`https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(
              lang === 'ar'
                ? 'مرحباً، لديّ استفسار عن كتاب اكتشف ذاتك وتأكيد الدفع ($10).'
                : 'Hello, I have a question about the Discover Yourself book and payment confirmation ($10).',
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lapis hover:underline tabular-nums"
            dir="ltr"
          >
            {OWNER_DISPLAY_PHONE}
          </a>
          <span className="mx-1.5" aria-hidden="true">·</span>
          <a
            href={`mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(
              lang === 'ar'
                ? 'استفسار عن كتاب اكتشف ذاتك ($10)'
                : 'Question about Discover Yourself Book ($10)',
            )}`}
            className="text-lapis hover:underline"
            dir="ltr"
          >
            {OWNER_EMAIL}
          </a>
        </p>
      </div>

      {/* Safe local reset control */}
      <div className="pt-4 border-t border-rule flex items-center justify-end">
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 text-xs text-rose-ink hover:underline cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{s.resetBtn}</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onResetAll();
                setConfirmReset(false);
              }}
              className="px-3 py-1.5 text-xs font-medium bg-rose-ink text-white rounded-md cursor-pointer"
            >
              {s.resetConfirm}
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-3 py-1.5 text-xs border border-rule rounded-md text-ink-muted cursor-pointer"
            >
              {s.cancelBtn}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
