import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Eye,
  EyeOff,
  Inbox,
  LogOut,
  Mail,
  MessageCircle,
  Printer,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { BookPageRenderer } from './BookPageRenderer';
import { CompactSixChapterBook } from './CompactSixChapterBook';
import { PdfPreviewModal, type PdfPreviewAction } from './PdfPreviewModal';
import { apiUrl } from '../utils/apiBase';
import {
  OwnerBatchWorkspace,
  type OrderQaChecks,
  type OrderQueueStatus,
  type QueuedOrderItem,
} from './OwnerBatchWorkspace';
import { OwnerAuditPanel } from './OwnerAuditPanel';
import { ProfileRadarChart } from './Charts';
import { ALL_CHAPTERS } from '../data/chapters';
import { ASSESSMENT_SCHEMA } from '../data/assessmentSchema';
import { SAMPLE_EXTENDED_ANSWERS_TEMPLATE } from '../data/extendedBattery';
import type {
  BilingualText,
  BookPage,
  ChapterScore,
  Language,
  LikertValue,
  UserDemographics,
  UserState,
} from '../types/platform';
import {
  buildChapter3Prompt,
  buildCompactAnswersTemplate,
  computeExtendedScoring,
  getAxisBandLabel,
} from '../utils/extendedScoring';
import {
  buildMergeChapterPrompt,
  computeMergedProfile,
  deriveBookOrderId,
} from '../utils/mergeEngine';
import {
  buildSixChapterEditorialPrompt,
  buildSixChapterPack,
  type SixChapterNumber,
} from '../utils/sixChapterBlueprint';
import {
  applySixChapterOverrides,
  countTotalOverriddenSlots,
  type SixChapterOverrides,
  type SixChapterSlotOverride,
} from '../utils/sixChapterOverrides';
import { buildCompactPrintHtml } from '../utils/exportCompactHtml';
import {
  decodeOrderLinkCode,
  readOrderCodeFromHash,
} from '../utils/orderLinkCodec';
import { scoreChapter, suggestBookPhrase } from '../utils/scoring';

interface ServerInboxOrder {
  orderRef: string;
  submissionId?: string;
  submittedAt: string;
  language: Language;
  fullName: string;
  customPhrase: string;
  deliveryMethod: 'whatsapp' | 'email';
  contactInfo: string;
  bookStartDate: string;
  answers: Record<string, LikertValue>;
  notes: Record<string, string>;
  answeredCount: number;
  topAxesLabel: string;
  safetyTriggered: boolean;
  emailDelivered: boolean;
  emailStatusNote?: string;
}

interface OwnerMailConfig {
  emailConfigured: boolean;
  fromConfigured: boolean;
  ownerEmailConfigured: boolean;
  recipientEmail: string;
}

interface OwnerViewProps {
  lang: Language;
  pages: BookPage[];
}

function sanitizeImportedOrder(raw: unknown): UserState | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const obj = raw as Record<string, unknown>;
  const language: Language = obj.language === 'en' ? 'en' : 'ar';
  const fullName =
    typeof obj.fullName === 'string'
      ? obj.fullName.slice(0, 120)
      : typeof obj.user_id === 'string'
        ? obj.user_id.slice(0, 60)
        : '';
  const customPhrase =
    typeof obj.customPhrase === 'string' ? obj.customPhrase.slice(0, 240) : '';
  const deliveryMethod =
    obj.deliveryMethod === 'email' ? 'email' : 'whatsapp';
  const contactInfo =
    typeof obj.contactInfo === 'string' ? obj.contactInfo.slice(0, 140) : '';
  const bookStartDate =
    typeof obj.bookStartDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(obj.bookStartDate)
      ? obj.bookStartDate
      : new Date().toISOString().slice(0, 10);

  const answers: Record<string, LikertValue> = {};
  if (obj.answers && typeof obj.answers === 'object' && !Array.isArray(obj.answers)) {
    for (const [k, v] of Object.entries(obj.answers as Record<string, unknown>)) {
      if (k.length <= 40 && (v === 'skip' || v === 1 || v === 2 || v === 3 || v === 4 || v === 5)) {
        answers[k] = v;
      }
    }
  }

  const notes: Record<string, string> = {};
  if (obj.notes && typeof obj.notes === 'object' && !Array.isArray(obj.notes)) {
    for (const [k, v] of Object.entries(obj.notes as Record<string, unknown>)) {
      if (k.length <= 60 && typeof v === 'string') {
        notes[k] = v.slice(0, 5000);
      }
    }
  }

  let demographics: UserDemographics | undefined;
  if (obj.demographics && typeof obj.demographics === 'object' && !Array.isArray(obj.demographics)) {
    const rawDemo = obj.demographics as Record<string, unknown>;
    const validCohorts = new Set([
      'child',
      'adolescent',
      'emerging-adult',
      'young-adult',
      'early-midlife',
      'midlife',
      'mature-adult',
      'older-adult',
    ]);
    if (typeof rawDemo.ageCohort === 'string' && validCohorts.has(rawDemo.ageCohort)) {
      demographics = {
        ageCohort: rawDemo.ageCohort as UserDemographics['ageCohort'],
        age: typeof rawDemo.age === 'number' && Number.isFinite(rawDemo.age) ? rawDemo.age : 25,
        sex:
          rawDemo.sex === 'female' || rawDemo.sex === 'male'
            ? rawDemo.sex
            : 'unspecified',
        cohortMatrixVersion:
          typeof rawDemo.cohortMatrixVersion === 'string'
            ? rawDemo.cohortMatrixVersion.slice(0, 32)
            : '2026.1.0',
      };
    }
  }

  return {
    language,
    fullName,
    customPhrase,
    deliveryMethod,
    contactInfo,
    answers,
    notes,
    completedChapters: [],
    bookStartDate,
    ...(demographics ? { demographics } : {}),
  };
}

function buildSafeCustomerWhatsAppUrl(rawPhone: string, prefillText?: string): string | null {
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 16) return null;
  const query = prefillText ? `?text=${encodeURIComponent(prefillText)}` : '';
  return `https://wa.me/${digits}${query}`;
}

function buildSafeMailtoUrl(rawEmail: string, subject: string): string | null {
  const trimmed = rawEmail.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return null;
  return `mailto:${encodeURIComponent(trimmed)}?subject=${encodeURIComponent(subject)}`;
}

export function OwnerView({ lang, pages }: OwnerViewProps) {
  const [authStatus, setAuthStatus] = useState<{
    loaded: boolean;
    configured: boolean;
    envManaged: boolean;
    claimAllowed: boolean;
  }>({ loaded: false, configured: true, envManaged: false, claimAllowed: false });
  // Session token lives strictly in React memory (never localStorage/sessionStorage).
  const [token, setToken] = useState<string | null>(null);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [authError, setAuthError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [queue, setQueue] = useState<QueuedOrderItem[]>([]);
  const [activeQueueId, setActiveQueueId] = useState<string | null>(null);
  const [orderData, setOrderData] = useState<UserState | null>(null);
  const [importError, setImportError] = useState('');
  const [reviewLang, setReviewLang] = useState<Language>(lang);
  const [pageNum, setPageNum] = useState(1);
  const [qaChecks, setQaChecks] = useState<OrderQaChecks>({
    paymentConfirmed: false,
    coverChecked: false,
    chaptersChecked: false,
    pdfInspected: false,
  });
  const [internalNotes, setInternalNotes] = useState('');
  const [slotOverrides, setSlotOverrides] = useState<SixChapterOverrides>({});
  const [copiedMode, setCopiedMode] = useState<
    | 'none'
    | 'json'
    | 'prompt'
    | 'manifest'
    | 'mergePrompt'
    | 'template'
    | 'schema'
    | 'ledger'
    | 'sixPack'
    | 'sixPrompt'
  >('none');
  const [mergeTargetCh, setMergeTargetCh] = useState<number>(1);
  const [sixTargetCh, setSixTargetCh] = useState<SixChapterNumber>(1);
  const [printMode, setPrintMode] = useState<'full200' | 'compact6'>('full200');
  const [showCompactPreview, setShowCompactPreview] = useState(false);
  const [previewModalAction, setPreviewModalAction] = useState<PdfPreviewAction | null>(
    null,
  );
  const [diagLoading, setDiagLoading] = useState(false);
  const [diagStatus, setDiagStatus] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [inboxOrders, setInboxOrders] = useState<ServerInboxOrder[]>([]);
  const [inboxLoading, setInboxLoading] = useState(false);
  const [inboxError, setInboxError] = useState('');
  const [mailConfig, setMailConfig] = useState<OwnerMailConfig | null>(null);
  const [pendingLinkOrder, setPendingLinkOrder] = useState<UserState | null>(() => {
    if (typeof window === 'undefined') return null;
    const code = readOrderCodeFromHash(window.location.hash);
    return code ? decodeOrderLinkCode(code) : null;
  });
  const [linkOrderNotice, setLinkOrderNotice] = useState<string>('');
  const [customerEmailTarget, setCustomerEmailTarget] = useState('');
  const [sendingToCustomer, setSendingToCustomer] = useState(false);
  const [customerSendStatus, setCustomerSendStatus] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  useEffect(() => {
    setCustomerSendStatus(null);
    if (orderData?.deliveryMethod === 'email' && orderData.contactInfo) {
      setCustomerEmailTarget(orderData.contactInfo);
    } else {
      setCustomerEmailTarget('');
    }
  }, [orderData?.contactInfo, orderData?.deliveryMethod, orderData?.fullName]);

  const handleSendBookToCustomerEmail = async () => {
    if (!token || !orderData || sendingToCustomer) return;
    const targetEmail = customerEmailTarget.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(targetEmail)) {
      setCustomerSendStatus({
        ok: false,
        message:
          lang === 'ar'
            ? 'أدخل بريداً إلكترونياً صحيحاً للعميل أولاً.'
            : 'Please enter a valid customer email address first.',
      });
      return;
    }
    setSendingToCustomer(true);
    setCustomerSendStatus(null);
    try {
      const resp = await fetch(apiUrl('/api/owner/send-to-customer'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          recipientEmail: targetEmail,
          language: reviewLang,
          fullName: orderData.fullName,
          customPhrase: orderData.customPhrase,
          bookStartDate: orderData.bookStartDate,
          answers: orderData.answers,
          notes: orderData.notes,
          slotOverrides,
        }),
      });
      const data = (await resp.json().catch(() => ({}))) as {
        ok?: boolean;
        orderRef?: string;
        recipientEmail?: string;
        code?: string;
        error?: string;
      };
      if (!resp.ok || !data.ok) {
        setCustomerSendStatus({
          ok: false,
          message:
            data.code === 'EMAIL_NOT_CONFIGURED'
              ? lang === 'ar'
                ? 'تعذّر الإرسال: مفتاح RESEND_API_KEY غير مضاف على الخادم بعد. يمكنك فتح تطبيق البريد أدناه وإرفاق الكتاب يدوياً.'
                : 'RESEND_API_KEY is not configured on the server yet. Use your email client button below to attach the book manually.'
              : lang === 'ar'
                ? `فشل إرسال البريد للعميل: ${data.error ?? resp.status}`
                : `Failed to email customer: ${data.error ?? resp.status}`,
        });
        return;
      }
      setCustomerSendStatus({
        ok: true,
        message:
          lang === 'ar'
            ? `تم إرسال الكتاب بنجاح إلى ${data.recipientEmail ?? targetEmail} (مرجع: ${data.orderRef ?? dynamicBookId}).`
            : `Book emailed successfully to ${data.recipientEmail ?? targetEmail} (Ref: ${data.orderRef ?? dynamicBookId}).`,
      });
      if (activeQueueId) {
        setQueue((prev) =>
          prev.map((item) =>
            item.id === activeQueueId
              ? {
                  ...item,
                  status: 'sent',
                  lastExportedAt: new Date().toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  }),
                }
              : item,
          ),
        );
      }
    } catch {
      setCustomerSendStatus({
        ok: false,
        message:
          lang === 'ar'
            ? 'تعذّر الاتصال بالخادم أثناء إرسال البريد.'
            : 'Network error while emailing customer.',
      });
    } finally {
      setSendingToCustomer(false);
    }
  };

  const handleRunResendDiagnostic = async () => {
    if (!token) return;
    setDiagLoading(true);
    setDiagStatus(null);
    try {
      const res = await fetch(apiUrl('/api/diagnostics/resend-pdf'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        id?: string;
        recipient?: string;
        error?: string;
      };
      if (!res.ok || !json.ok) {
        setDiagStatus({
          ok: false,
          message:
            lang === 'ar'
              ? `فشل الإرسال: ${json.error ?? res.status}`
              : `Send failed: ${json.error ?? res.status}`,
        });
      } else {
        setDiagStatus({
          ok: true,
          message:
            lang === 'ar'
              ? `تم الإرسال (المعرّف: ${json.id ?? '—'}) إلى ${json.recipient ?? ''}`
              : `Sent (ID: ${json.id ?? '—'}) to ${json.recipient ?? ''}`,
        });
      }
    } catch (err) {
      setDiagStatus({
        ok: false,
        message:
          lang === 'ar'
            ? `خطأ في الشبكة: ${(err as Error).message}`
            : `Network error: ${(err as Error).message}`,
      });
    } finally {
      setDiagLoading(false);
    }
  };

  const stampOrderExported = () => {
    if (!activeQueueId) return;
    const stamp = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    setQueue((prev) =>
      prev.map((item) =>
        item.id === activeQueueId
          ? {
              ...item,
              lastExportedAt: stamp,
              status: item.status === 'new' ? 'in_review' : item.status,
            }
          : item,
      ),
    );
  };

  const handleTriggerPrint = (mode: 'full200' | 'compact6') => {
    setPrintMode(mode);
    stampOrderExported();
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.print();
      });
    });
  };

  const handleDownloadCompactHtml = () => {
    if (!orderData) return;
    const html = buildCompactPrintHtml({
      fullName: orderData.fullName,
      customPhrase: orderData.customPhrase || undefined,
      issueDate: orderData.bookStartDate,
      chapters: ALL_CHAPTERS,
      pack: sixChapterPack,
      lang: reviewLang,
      demographics: orderData.demographics,
      answers: orderData.answers,
    });
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${sixChapterPack.final_ledger.book_id}-print.html`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    stampOrderExported();
  };

  const fetchServerInbox = async (activeToken: string) => {
    setInboxLoading(true);
    setInboxError('');
    try {
      const resp = await fetch(apiUrl('/api/owner/orders'), {
        headers: { Authorization: `Bearer ${activeToken}` },
      });
      const data = (await resp.json().catch(() => ({}))) as {
        ok?: boolean;
        orders?: ServerInboxOrder[];
        mailConfig?: OwnerMailConfig;
        error?: string;
      };
      if (!resp.ok || !data.ok) {
        setInboxError(
          data.error ||
            (lang === 'ar' ? 'تعذّر تحميل صندوق الطلبات.' : 'Failed to load orders inbox.'),
        );
        return;
      }
      setInboxOrders(Array.isArray(data.orders) ? data.orders : []);
      if (data.mailConfig) {
        setMailConfig(data.mailConfig);
      }
    } catch {
      setInboxError(
        lang === 'ar' ? 'خطأ في الشبكة أثناء جلب الطلبات.' : 'Network error loading orders.',
      );
    } finally {
      setInboxLoading(false);
    }
  };

  useEffect(() => {
    fetch(apiUrl('/api/owner/status'))
      .then((r) => r.json())
      .then((data: { configured?: boolean; envManaged?: boolean; claimAllowed?: boolean }) => {
        setAuthStatus({
          loaded: true,
          configured: Boolean(data.configured),
          envManaged: Boolean(data.envManaged),
          claimAllowed: Boolean(data.claimAllowed),
        });
      })
      .catch(() => {
        setAuthStatus({ loaded: true, configured: true, envManaged: false, claimAllowed: false });
      });
  }, []);

  useEffect(() => {
    const onHash = () => {
      const code = readOrderCodeFromHash(window.location.hash);
      if (code) {
        const decoded = decodeOrderLinkCode(code);
        if (decoded) {
          setPendingLinkOrder(decoded);
        }
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    if (!token) return;
    fetchServerInbox(token);
    if (pendingLinkOrder) {
      const item = createQueuedItem(pendingLinkOrder);
      setQueue((prev) => [item, ...prev.filter((q) => q.bookRef !== item.bookRef)]);
      applyActiveQueueItem(item);
      setLinkOrderNotice(
        lang === 'ar'
          ? `تم فتح طلب العميل «${pendingLinkOrder.fullName}» تلقائياً من رابط واتساب (${item.bookRef}).`
          : `Loaded customer order "${pendingLinkOrder.fullName}" directly from WhatsApp link (${item.bookRef}).`,
      );
      setPendingLinkOrder(null);
      if (typeof window !== 'undefined' && window.location.hash.includes('?order=')) {
        window.history.replaceState(null, '', '#owner');
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const scores = useMemo<Record<string, ChapterScore>>(() => {
    const map: Record<string, ChapterScore> = {};
    const answers = orderData?.answers ?? {};
    for (const ch of ALL_CHAPTERS) {
      map[ch.id] = scoreChapter(ch, answers, orderData?.demographics);
    }
    return map;
  }, [orderData]);

  const suggestedPhrase = useMemo<BilingualText>(
    () => suggestBookPhrase(ALL_CHAPTERS, scores),
    [scores],
  );

  const extendedScoring = useMemo(
    () =>
      computeExtendedScoring(
        orderData?.answers ?? {},
        orderData?.notes,
        orderData?.demographics,
      ),
    [orderData],
  );

  const dynamicBookId = useMemo(() => {
    if (!orderData) return 'DY-PREVIEW-0';
    return deriveBookOrderId(
      orderData.bookStartDate,
      Object.keys(orderData.answers).length,
    );
  }, [orderData]);

  const mergedProfile = useMemo(
    () =>
      computeMergedProfile(
        scores,
        orderData?.answers ?? {},
        orderData?.notes,
        pages.length,
        dynamicBookId,
        orderData?.demographics,
      ),
    [dynamicBookId, orderData, pages.length, scores],
  );

  const baseSixChapterPack = useMemo(
    () =>
      buildSixChapterPack(
        orderData?.answers ?? {},
        orderData?.notes,
        mergedProfile.final_ledger.book_id,
      ),
    [mergedProfile.final_ledger.book_id, orderData],
  );

  const sixChapterPack = useMemo(
    () => applySixChapterOverrides(baseSixChapterPack, slotOverrides, reviewLang),
    [baseSixChapterPack, reviewLang, slotOverrides],
  );

  const handleCopyPayload = async (
    mode:
      | 'json'
      | 'prompt'
      | 'manifest'
      | 'mergePrompt'
      | 'schema'
      | 'ledger'
      | 'sixPack'
      | 'sixPrompt',
  ) => {
    let text = '';
    if (mode === 'json') {
      text = JSON.stringify(extendedScoring, null, 2);
    } else if (mode === 'prompt') {
      text = buildChapter3Prompt(extendedScoring);
    } else if (mode === 'manifest') {
      text = JSON.stringify(mergedProfile.manifest, null, 2);
    } else if (mode === 'schema') {
      text = JSON.stringify(ASSESSMENT_SCHEMA, null, 2);
    } else if (mode === 'ledger') {
      text = JSON.stringify(mergedProfile.final_ledger, null, 2);
    } else if (mode === 'sixPack') {
      text = JSON.stringify(sixChapterPack, null, 2);
    } else if (mode === 'sixPrompt') {
      const semanticMap: Record<SixChapterNumber, string> = {
        1: 'personality',
        2: 'childhood',
        3: 'trauma-reflection',
        4: 'attachment',
        5: 'coping',
        6: 'adulthood',
      };
      const existingChText = ALL_CHAPTERS.find(
        (c) => c.id === semanticMap[sixTargetCh],
      )?.summary.ar;
      text = buildSixChapterEditorialPrompt(
        sixTargetCh,
        sixChapterPack,
        extendedScoring,
        existingChText,
        orderData?.notes,
      );
    } else {
      const ch = ALL_CHAPTERS.find((c) => c.number === mergeTargetCh) ?? ALL_CHAPTERS[0];
      const prevCh =
        mergeTargetCh > 1
          ? ALL_CHAPTERS.find((c) => c.number === mergeTargetCh - 1)
          : null;
      const fallbackLedger = {
        book_id: mergedProfile.final_ledger.book_id,
        tone_state: mergedProfile.final_ledger.tone_state,
        used_axes_primary: [],
        used_evidence_ids: [],
        covered_exercises: [],
        safety_gate_triggered: extendedScoring.safety_gate.triggered,
        completed_chapters: [],
      };
      const ledgerBefore = prevCh
        ? mergedProfile.chapter_plans[prevCh.id]?.ledger_after ?? fallbackLedger
        : fallbackLedger;
      const allowedAxes =
        mergedProfile.chapter_plans[ch.id]?.allowed_axes ?? ['EM', 'EC'];
      text = buildMergeChapterPrompt(ch, extendedScoring, ledgerBefore, allowedAxes);
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMode(mode);
      setTimeout(() => setCopiedMode('none'), 2500);
    } catch {
      setCopiedMode('none');
    }
  };

  const effectivePhrase: BilingualText = orderData?.customPhrase?.trim()
    ? { ar: orderData.customPhrase.trim(), en: orderData.customPhrase.trim() }
    : suggestedPhrase;

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setSubmitting(true);
    const endpoint = apiUrl(authStatus.configured ? '/api/owner/login' : '/api/owner/claim');
    try {
      const resp = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput }),
      });
      const json = (await resp.json().catch(() => ({}))) as {
        ok?: boolean;
        token?: string;
        error?: string;
      };
      if (!resp.ok || !json.ok || !json.token) {
        const rawErr = (json.error ?? '').toLowerCase();
        if (resp.status === 401 || rawErr.includes('invalid passcode')) {
          setAuthError(
            lang === 'ar'
              ? 'رمز الدخول غير مطابق للرمز المحفوظ على هذا الخادم. تأكد من لغة لوحة المفاتيح وحالة الأحرف (كبيرة/صغيرة)؛ وإذا كنت تدخل على الموقع المنشور فتأكد أن قيمة OWNER_REVIEW_PASSCODE في Secrets تطابق الرمز نفسه تماماً دون مسافات أو علامات اقتباس.'
              : 'Passcode does not match the value stored on this server. Check keyboard layout and uppercase/lowercase; on the published site, verify OWNER_REVIEW_PASSCODE in Secrets matches without quotes or extra spaces.',
          );
        } else if (resp.status === 429 || rawErr.includes('too many attempts')) {
          setAuthError(
            lang === 'ar'
              ? 'تمت محاولات كثيرة متتالية. يُرجى الانتظار عدة دقائق ثم المحاولة مجدداً.'
              : 'Too many login attempts. Please wait a few minutes and try again.',
          );
        } else if (resp.status === 503 || rawErr.includes('must be configured')) {
          setAuthError(
            lang === 'ar'
              ? 'لم يتم ضبط متغيّر البيئة OWNER_REVIEW_PASSCODE على هذا الخادم بعد. أضفه في إعدادات Secrets ثم أعد تشغيل/نشر الموقع.'
              : 'OWNER_REVIEW_PASSCODE is not configured on this server yet. Add it in Secrets and redeploy.',
          );
        } else {
          setAuthError(
            json.error ||
              (lang === 'ar'
                ? 'تعذّر التحقق من رمز الدخول.'
                : 'Unable to verify passcode.'),
          );
        }
        return;
      }
      setToken(json.token);
      setPasscodeInput('');
      setAuthStatus((prev) => ({ ...prev, configured: true }));
    } catch {
      setAuthError(
        lang === 'ar'
          ? 'خطأ في الاتصال بالخادم.'
          : 'Network error contacting server.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const createQueuedItem = (valid: UserState): QueuedOrderItem => {
    const answeredCount = Object.keys(valid.answers).length;
    const bookRef = deriveBookOrderId(valid.bookStartDate, answeredCount);
    const ext = computeExtendedScoring(valid.answers, valid.notes);
    let totalPct = 0;
    for (const ch of ALL_CHAPTERS) {
      totalPct += scoreChapter(ch, valid.answers).completionPercent;
    }
    const completionPercent = Math.round(totalPct / ALL_CHAPTERS.length);
    return {
      id: `${bookRef}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      bookRef,
      order: valid,
      status: 'new',
      qaChecks: {
        paymentConfirmed: false,
        coverChecked: false,
        chaptersChecked: false,
        pdfInspected: false,
      },
      internalNotes: '',
      slotOverrides: {},
      editedSlotsCount: 0,
      safetyFlag: ext.safety_gate.triggered,
      completionPercent,
      importedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
  };

  const applyActiveQueueItem = (item: QueuedOrderItem) => {
    setActiveQueueId(item.id);
    setOrderData(item.order);
    setQaChecks(item.qaChecks);
    setInternalNotes(item.internalNotes);
    setSlotOverrides(item.slotOverrides);
    setReviewLang(item.order.language);
    setPageNum(1);
  };

  const syncActiveQueuePatch = (patch: Partial<QueuedOrderItem>) => {
    if (!activeQueueId) return;
    setQueue((prev) =>
      prev.map((item) => (item.id === activeQueueId ? { ...item, ...patch } : item)),
    );
  };

  const handleSelectQueuedOrder = (id: string) => {
    const found = queue.find((item) => item.id === id);
    if (!found) return;
    applyActiveQueueItem(found);
  };

  const handleRemoveQueuedOrder = (id: string) => {
    const remaining = queue.filter((item) => item.id !== id);
    setQueue(remaining);
    if (activeQueueId === id) {
      const next = remaining[0];
      if (next) {
        applyActiveQueueItem(next);
      } else {
        setActiveQueueId(null);
        setOrderData(null);
        setQaChecks({
          paymentConfirmed: false,
          coverChecked: false,
          chaptersChecked: false,
          pdfInspected: false,
        });
        setInternalNotes('');
        setSlotOverrides({});
        setPageNum(1);
      }
    }
  };

  const handleUpdateQueuedStatus = (id: string, status: OrderQueueStatus) => {
    setQueue((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item)),
    );
  };

  const handleUpdateActiveOrderField = (nextOrder: UserState) => {
    setOrderData(nextOrder);
    syncActiveQueuePatch({ order: nextOrder });
  };

  const handleUpdateSlotOverride = (
    chapter: SixChapterNumber,
    field: keyof SixChapterSlotOverride,
    value: string,
  ) => {
    setSlotOverrides((prev) => {
      const next: SixChapterOverrides = {
        ...prev,
        [chapter]: {
          ...prev[chapter],
          [field]: value,
        },
      };
      syncActiveQueuePatch({
        slotOverrides: next,
        editedSlotsCount: countTotalOverriddenSlots(next),
      });
      return next;
    });
  };

  const handleResetChapterOverrides = (chapter: SixChapterNumber) => {
    setSlotOverrides((prev) => {
      const next: SixChapterOverrides = { ...prev };
      delete next[chapter];
      syncActiveQueuePatch({
        slotOverrides: next,
        editedSlotsCount: countTotalOverriddenSlots(next),
      });
      return next;
    });
  };

  const handleExportBatchReport = () => {
    const report = {
      exported_at: new Date().toISOString(),
      privacy_note: 'metadata_only_no_raw_answers',
      total_orders: queue.length,
      orders: queue.map((item) => ({
        bookRef: item.bookRef,
        fullName: item.order.fullName,
        deliveryMethod: item.order.deliveryMethod,
        status: item.status,
        qaChecks: item.qaChecks,
        completionPercent: item.completionPercent,
        safetyFlag: item.safetyFlag,
        editedSlotsCount: item.editedSlotsCount,
        lastExportedAt: item.lastExportedAt ?? null,
        internalNotes: item.internalNotes,
      })),
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `owner-batch-qa-report-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleLogout = async () => {
    const activeToken = token;
    setToken(null);
    setQueue([]);
    setActiveQueueId(null);
    setOrderData(null);
    setInternalNotes('');
    setSlotOverrides({});
    setPageNum(1);
    setInboxOrders([]);
    setMailConfig(null);
    setLinkOrderNotice('');
    if (activeToken) {
      await fetch(apiUrl('/api/owner/logout'), {
        method: 'POST',
        headers: { Authorization: `Bearer ${activeToken}` },
      }).catch(() => {});
    }
  };

  const handleOpenInboxOrder = (entry: ServerInboxOrder) => {
    const state: UserState = {
      language: entry.language,
      fullName: entry.fullName,
      customPhrase: entry.customPhrase,
      deliveryMethod: entry.deliveryMethod,
      contactInfo: entry.contactInfo,
      answers: entry.answers,
      notes: entry.notes,
      completedChapters: [],
      bookStartDate: entry.bookStartDate,
    };
    const item = createQueuedItem(state);
    item.bookRef = entry.orderRef;
    setQueue((prev) => [item, ...prev.filter((q) => q.bookRef !== entry.orderRef)]);
    applyActiveQueueItem(item);
  };

  const getInboxOrderKey = (order: ServerInboxOrder) =>
    order.submissionId ? `${order.orderRef}:${order.submissionId}` : order.orderRef;

  const handleDeleteInboxOrder = async (orderKey: string) => {
    if (!token) return;
    try {
      const resp = await fetch(apiUrl(`/api/owner/orders/${encodeURIComponent(orderKey)}`), {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (resp.ok) {
        setInboxOrders((prev) => prev.filter((o) => getInboxOrderKey(o) !== orderKey));
      }
    } catch {
      // Ignore network hiccup safely
    }
  };

  const handleImportJson = async (e: ChangeEvent<HTMLInputElement>) => {
    setImportError('');
    const fileList = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (fileList.length === 0) return;

    const importedItems: QueuedOrderItem[] = [];
    const errors: string[] = [];

    for (const file of fileList) {
      if (file.size > 2 * 1024 * 1024) {
        errors.push(
          lang === 'ar'
            ? `${file.name}: حجم الملف يتجاوز 2MB.`
            : `${file.name}: exceeds 2 MB limit.`,
        );
        continue;
      }
      try {
        const text = await file.text();
        const parsed: unknown = JSON.parse(text);
        const valid = sanitizeImportedOrder(parsed);
        if (!valid) {
          errors.push(
            lang === 'ar'
              ? `${file.name}: صيغة غير صالحة.`
              : `${file.name}: invalid order JSON format.`,
          );
          continue;
        }
        importedItems.push(createQueuedItem(valid));
      } catch {
        errors.push(
          lang === 'ar'
            ? `${file.name}: تعذّر قراءة JSON.`
            : `${file.name}: unable to parse JSON.`,
        );
      }
    }

    if (errors.length > 0) {
      setImportError(errors.join(' · '));
    }

    if (importedItems.length > 0) {
      setQueue((prev) => [...importedItems, ...prev]);
      applyActiveQueueItem(importedItems[0]);
    }
  };

  const handleLoadSampleOrder = () => {
    const sample = sanitizeImportedOrder(SAMPLE_EXTENDED_ANSWERS_TEMPLATE);
    if (!sample) return;
    const item = createQueuedItem(sample);
    setImportError('');
    setQueue((prev) => [item, ...prev]);
    applyActiveQueueItem(item);
  };

  if (!token) {
    return (
      <div className="max-w-md mx-auto px-5 py-20">
        <div className="bg-card border border-rule rounded-2xl p-7 space-y-6">
          <div className="space-y-2 text-center">
            <div className="w-11 h-11 rounded-full bg-surface border border-rule flex items-center justify-center text-lapis mx-auto">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h1 className="font-editorial text-2xl font-bold text-ink">
              {lang === 'ar'
                ? authStatus.configured
                  ? 'بوابة المالك لمراجعة الكتب'
                  : 'إعداد رمز بوابة المالك لأول مرة'
                : authStatus.configured
                  ? 'Owner Book Review Portal'
                  : 'First-Run Owner Passcode Setup'}
            </h1>
            <p className="text-xs leading-relaxed text-ink-muted">
              {lang === 'ar'
                ? authStatus.configured
                  ? 'أدخل رمز الدخول الخاص بالمالك لاستيراد ملفات الطلبات ومراجعة وتصدير كتب العملاء (200 صفحة PDF).'
                  : authStatus.claimAllowed
                    ? 'لم يتم ضبط OWNER_REVIEW_PASSCODE بعد. أنشئ رمزاً مؤقتاً من 8 أحرف على الأقل للوصول الآن، وتذكّر ضبطه في إعدادات Secrets قبل النشر.'
                    : 'البوابة معطّلة أمنياً في بيئة الإنتاج حتى يتم ضبط متغيّر البيئة OWNER_REVIEW_PASSCODE من إعدادات الخادم.'
                : authStatus.configured
                  ? 'Enter your owner passcode to import customer orders, inspect completeness, and export verified 200-page PDFs.'
                  : authStatus.claimAllowed
                    ? 'OWNER_REVIEW_PASSCODE is not set yet. Choose an initial passcode (8+ chars) for this session and configure the secret before publishing.'
                    : 'This portal is locked in production until OWNER_REVIEW_PASSCODE is configured in server secrets.'}
            </p>
            {pendingLinkOrder && (
              <div className="rounded-lg bg-sage-soft border border-sage/30 px-3 py-2 text-xs text-sage">
                {lang === 'ar'
                  ? `تم اكتشاف طلب جاهز من رابط واتساب للعميل «${pendingLinkOrder.fullName}». أدخل رمز الدخول لفتح الكتاب وتصديره.`
                  : `Customer order from WhatsApp link detected for "${pendingLinkOrder.fullName}". Enter your passcode to open and export it.`}
              </div>
            )}
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="owner-passcode" className="block text-xs font-medium text-ink">
                {lang === 'ar' ? 'رمز الدخول' : 'Owner Passcode'}
              </label>
              <div className="relative">
                <input
                  id="owner-passcode"
                  type={showPasscode ? 'text' : 'password'}
                  dir="ltr"
                  autoComplete={authStatus.configured ? 'current-password' : 'new-password'}
                  required
                  minLength={authStatus.configured ? 1 : 8}
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  className="w-full rounded-md border border-rule bg-paper px-3.5 py-2.5 pe-10 text-sm text-ink focus:border-lapis focus:outline-none text-start"
                />
                <button
                  type="button"
                  onClick={() => setShowPasscode((v) => !v)}
                  aria-label={
                    lang === 'ar'
                      ? showPasscode
                        ? 'إخفاء رمز الدخول'
                        : 'إظهار رمز الدخول'
                      : showPasscode
                        ? 'Hide passcode'
                        : 'Show passcode'
                  }
                  className="absolute inset-y-0 end-0 flex items-center px-3 text-ink-muted hover:text-ink cursor-pointer"
                >
                  {showPasscode ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              <p className="text-[11px] leading-relaxed text-ink-subtle">
                {lang === 'ar'
                  ? 'حساس لحالة الأحرف (كبيرة/صغيرة). اضغط أيقونة العين للتأكد مما تكتبه قبل الدخول.'
                  : 'Case-sensitive. Click the eye icon to verify what you typed before signing in.'}
              </p>
            </div>

            {authError && (
              <p className="text-xs text-rose-ink">{authError}</p>
            )}

            <button
              type="submit"
              disabled={
                !authStatus.loaded ||
                submitting ||
                (!authStatus.configured && !authStatus.claimAllowed)
              }
              className="w-full py-2.5 px-4 text-sm font-medium text-white bg-lapis hover:bg-lapis-hover rounded-md disabled:opacity-50 cursor-pointer"
            >
              {lang === 'ar'
                ? authStatus.configured
                  ? 'دخول'
                  : 'حفظ الرمز والدخول'
                : authStatus.configured
                  ? 'Sign In'
                  : 'Set Passcode & Enter'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const clampedPage = Math.min(200, Math.max(1, pageNum));
  const currentPage = pages[clampedPage - 1] ?? pages[0];
  const PrevIcon = reviewLang === 'ar' ? ChevronRight : ChevronLeft;
  const NextIcon = reviewLang === 'ar' ? ChevronLeft : ChevronRight;

  const deliveryWaText = orderData
    ? reviewLang === 'ar'
      ? `مرحباً ${orderData.fullName}، تم تأكيد استلام وصل الدفع ($10) لكتابك الشخصي «اكتشف ذاتك» (${dynamicBookId}). تفضّل نسختك المرفقة بصيغة PDF — نتمنى لك قراءة مثمرة.`
      : `Hello ${orderData.fullName}, we received your $10 payment receipt for your Discover Yourself book (${dynamicBookId}). Here is your personalized copy — wishing you a meaningful read.`
    : '';
  const customerWaUrl =
    orderData?.deliveryMethod === 'whatsapp' && orderData.contactInfo
      ? buildSafeCustomerWhatsAppUrl(orderData.contactInfo, deliveryWaText)
      : null;
  const customerMailUrl =
    orderData?.deliveryMethod === 'email' && orderData.contactInfo
      ? buildSafeMailtoUrl(
          orderData.contactInfo,
          reviewLang === 'ar'
            ? `كتابك الشخصي: اكتشف ذاتك — ${orderData.fullName} (${dynamicBookId})`
            : `Your Discover Yourself Book — ${orderData.fullName} (${dynamicBookId})`,
        )
      : null;

  return (
    <div className="print-host max-w-6xl mx-auto px-5 md:px-8 py-10 space-y-8">
      <div className="no-print space-y-8">
        {/* Top Owner Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-5">
          <div className="space-y-1">
            <div className="text-xs font-medium text-sage">
              {lang === 'ar' ? 'جلسة مالك موثّقة' : 'Authenticated Owner Session'}
            </div>
            <h1 className="font-editorial text-3xl font-bold text-ink">
              {lang === 'ar'
                ? 'لوحة مراجعة وتصدير الكتب (200 صفحة)'
                : 'Owner Quality Review & 200-Page PDF Studio'}
            </h1>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-rule-strong rounded-md text-ink hover:border-rose-ink hover:text-rose-ink cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'تسجيل الخروج' : 'Sign Out'}</span>
          </button>
        </div>

        {/* Owner-Only Resend PDF Diagnostic Probe (never shown publicly; 60s cooldown on server) */}
        <div className="bg-card border border-rule rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1 max-w-xl">
            <div className="text-xs font-semibold text-lapis">
              {lang === 'ar'
                ? 'تشخيص إرسال البريد ومرفقات PDF (للمالك فقط)'
                : 'Owner-Only Resend PDF Diagnostic Probe'}
            </div>
            <p className="text-xs leading-relaxed text-ink-muted">
              {lang === 'ar'
                ? 'يرسل ملف PDF تجريبي مُتحقّق البنية عبر Resend باستخدام جلسة المالك الموثّقة فقط مع فترة تهدئة دقيقة واحدة بين المحاولات.'
                : 'Sends a validated minimal PDF via Resend using your authenticated owner session only, with a 60-second server cooldown.'}
            </p>
            {diagStatus && (
              <p
                role="status"
                className={`text-xs pt-1 ${
                  diagStatus.ok ? 'text-sage' : 'text-rose-ink'
                }`}
              >
                {diagStatus.message}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              setDiagStatus(null);
              setPreviewModalAction('resend');
            }}
            disabled={diagLoading}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium border border-lapis text-lapis bg-paper hover:bg-lapis-soft rounded-md disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>
              {diagLoading
                ? lang === 'ar'
                  ? 'جاري إرسال PDF التجريبي...'
                  : 'Sending test PDF...'
                : lang === 'ar'
                  ? 'معاينة وتشغيل تشخيص PDF للمالك'
                  : 'Preview & Run Resend Diagnostic'}
            </span>
          </button>
        </div>

        {linkOrderNotice && (
          <div
            role="status"
            className="rounded-xl bg-sage-soft border border-sage/35 px-4 py-3 text-xs text-sage flex items-center justify-between gap-3"
          >
            <span>{linkOrderNotice}</span>
            <button
              type="button"
              onClick={() => setLinkOrderNotice('')}
              className="text-xs underline cursor-pointer shrink-0"
            >
              {lang === 'ar' ? 'إغلاق' : 'Dismiss'}
            </button>
          </div>
        )}

        {/* Live Server Orders Inbox & Email Readiness */}
        <div className="bg-card border border-rule rounded-xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                <Inbox className="w-4 h-4 text-lapis" />
                <span>
                  {lang === 'ar'
                    ? `صندوق الطلبات الواردة على الخادم (${inboxOrders.length})`
                    : `Server Orders Inbox (${inboxOrders.length})`}
                </span>
              </div>
              {mailConfig && (
                <div className="text-xs text-ink-muted">
                  {mailConfig.emailConfigured ? (
                    <span className="text-sage">
                      {lang === 'ar'
                        ? `البريد التلقائي (Resend) مفعّل ← ${mailConfig.recipientEmail}`
                        : `Resend email enabled → ${mailConfig.recipientEmail}`}
                      {!mailConfig.fromConfigured &&
                        (lang === 'ar'
                          ? ' · تنبيه: باستخدام onboarding@resend.dev يصل البريد فقط لنفس البريد المسجّل في حساب Resend.'
                          : ' · Note: default onboarding@resend.dev only delivers to the Resend account owner email.')}
                    </span>
                  ) : (
                    <span className="text-bronze">
                      {lang === 'ar'
                        ? `مفتاح البريد RESEND_API_KEY غير مضاف في الخادم — الطلبات تصل هنا عبر الصندوق وداخل رابط واتساب المباشر حتى تضيف المفتاح.`
                        : 'RESEND_API_KEY is not configured yet — orders still arrive here and via direct WhatsApp links until you add the secret.'}
                    </span>
                  )}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => token && fetchServerInbox(token)}
              disabled={inboxLoading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-rule-strong rounded-md text-ink hover:border-lapis disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${inboxLoading ? 'animate-spin' : ''}`} />
              <span>{lang === 'ar' ? 'تحديث الطلبات' : 'Refresh'}</span>
            </button>
          </div>

          {inboxError && (
            <p className="text-xs text-rose-ink">{inboxError}</p>
          )}

          {inboxOrders.length === 0 ? (
            <p className="text-xs text-ink-muted leading-relaxed">
              {lang === 'ar'
                ? 'لا توجد طلبات محفوظة على نسخة الخادم الحالية بعد. عند إرسال أي عميل لطلبه سيظهر هنا فوراً، كما يحتوي كل طلب واتساب على رابط مباشر يفتح الكتاب هنا تلقائياً.'
                : 'No orders stored on this running server instance yet. New submissions appear here immediately, and every WhatsApp order also carries a direct link that opens the book here.'}
            </p>
          ) : (
            <div className="divide-y divide-rule">
              {inboxOrders.map((entry) => (
                <div
                  key={getInboxOrderKey(entry)}
                  className="py-3 flex flex-wrap items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 font-semibold text-ink">
                      <span>{entry.fullName}</span>
                      <span className="text-bronze font-normal tabular-nums" dir="ltr">
                        {entry.orderRef}
                      </span>
                      <span
                        className={`text-[11px] font-medium ${
                          entry.emailDelivered ? 'text-sage' : 'text-bronze'
                        }`}
                      >
                        {entry.emailDelivered
                          ? lang === 'ar'
                            ? 'أُرسل بالبريد'
                            : 'Emailed'
                          : lang === 'ar'
                            ? 'لم يُرسل بالبريد'
                            : 'Not emailed'}
                      </span>
                    </div>
                    <div className="text-ink-muted flex flex-wrap items-center gap-x-3 gap-y-0.5">
                      <span dir="ltr">{entry.contactInfo}</span>
                      <span>
                        {lang === 'ar'
                          ? `${entry.answeredCount} إجابة`
                          : `${entry.answeredCount} answers`}
                      </span>
                      {entry.emailStatusNote && !entry.emailDelivered && (
                        <span className="text-rose-ink truncate max-w-md">
                          {entry.emailStatusNote}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleOpenInboxOrder(entry)}
                      className="px-3 py-1.5 text-xs font-medium bg-lapis text-white hover:bg-lapis-hover rounded-md cursor-pointer"
                    >
                      {lang === 'ar' ? 'فتح الكتاب للمراجعة' : 'Open Book'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteInboxOrder(getInboxOrderKey(entry))}
                      aria-label={lang === 'ar' ? 'حذف من الصندوق' : 'Remove from inbox'}
                      className="p-1.5 text-ink-subtle hover:text-rose-ink rounded-md border border-rule cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Dedicated In-Memory Batch QA Queue & Notes Workspace */}
        <OwnerBatchWorkspace
          lang={lang}
          queue={queue}
          activeQueueId={activeQueueId}
          onSelectOrder={handleSelectQueuedOrder}
          onRemoveOrder={handleRemoveQueuedOrder}
          onUpdateStatus={handleUpdateQueuedStatus}
          onQuickPreviewOrder={(id) => {
            handleSelectQueuedOrder(id);
            setPreviewModalAction('compact6');
          }}
          onExportBatchReport={handleExportBatchReport}
          onImportFiles={handleImportJson}
          onLoadSample={handleLoadSampleOrder}
          importError={importError}
        />

        {/* Scientific Audit Matrix, Pre-Print Checklist & 64-Item Wisdom Bank */}
        <OwnerAuditPanel lang={lang} />

        {orderData && (
          <>
            {/* Customer Metadata & Quality Check */}
            <div className="bg-card border border-rule rounded-xl p-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-4">
                <h2 className="font-editorial text-xl font-bold text-ink">
                  {lang === 'ar'
                    ? '2. مراجعة الجودة واكتمال البيانات'
                    : '2. Accuracy & Completeness Checklist'}
                </h2>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setReviewLang(reviewLang === 'ar' ? 'en' : 'ar')}
                    className="px-3 py-1.5 text-xs border border-rule rounded-md text-ink-muted hover:text-ink cursor-pointer"
                  >
                    {reviewLang === 'ar' ? 'English Preview' : 'معاينة بالعربية'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewModalAction('compact6')}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-lapis bg-card border border-lapis hover:bg-lapis-soft rounded-md cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>
                      {lang === 'ar'
                        ? 'طباعة نسخة الفصول الستة (9 صفحات)'
                        : 'Print 6-Chapter PDF (9 pp.)'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewModalAction('full200')}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-lapis hover:bg-lapis-hover rounded-md cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>
                      {lang === 'ar'
                        ? 'طباعة / حفظ PDF كامل (200 صفحة)'
                        : 'Print / Save Full 200-Page PDF'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-ink">
                    {lang === 'ar' ? 'الاسم على الغلاف (قابل للتعديل)' : 'Cover Name (Editable)'}
                  </label>
                  <input
                    type="text"
                    value={orderData.fullName}
                    onChange={(e) =>
                      handleUpdateActiveOrderField({ ...orderData, fullName: e.target.value })
                    }
                    className="w-full rounded-md border border-rule bg-paper px-3 py-2 text-sm text-ink"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-ink">
                    {lang === 'ar' ? 'العبارة الافتتاحية (قابلة للتعديل)' : 'Epigraph (Editable)'}
                  </label>
                  <input
                    type="text"
                    value={orderData.customPhrase}
                    placeholder={suggestedPhrase[reviewLang]}
                    onChange={(e) =>
                      handleUpdateActiveOrderField({
                        ...orderData,
                        customPhrase: e.target.value,
                      })
                    }
                    className="w-full rounded-md border border-rule bg-paper px-3 py-2 text-sm text-ink"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-2 border-t border-rule">
                <div className="lg:col-span-5">
                  <ProfileRadarChart
                    size={260}
                    data={ALL_CHAPTERS.slice(0, 5).map((ch) => ({
                      label: ch.title[reviewLang].split(' ')[0],
                      value: scores[ch.id]?.overallScore ?? null,
                    }))}
                  />
                </div>
                <div className="lg:col-span-7 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    {ALL_CHAPTERS.map((ch) => {
                      const sc = scores[ch.id];
                      const done = sc.completionPercent >= 100;
                      return (
                        <div
                          key={ch.id}
                          className="flex items-center justify-between border-b border-rule pb-1.5"
                        >
                          <span className="truncate text-ink">
                            {ch.number}. {ch.title[reviewLang]}
                          </span>
                          <span
                            className={`tabular-nums shrink-0 inline-flex items-center gap-1 ${
                              done ? 'text-sage' : 'text-bronze'
                            }`}
                          >
                            {done && <Check className="w-3 h-3" />}
                            {sc.completionPercent}%
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Owner Quality Verification Checklist */}
                  <div className="pt-3 border-t border-rule grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    {(
                      [
                        {
                          key: 'paymentConfirmed',
                          label:
                            lang === 'ar'
                              ? 'تم تأكيد دفع $10'
                              : '$10 payment confirmed',
                        },
                        {
                          key: 'coverChecked',
                          label:
                            lang === 'ar'
                              ? 'تمت مراجعة الاسم والعبارة'
                              : 'Cover name & epigraph verified',
                        },
                        {
                          key: 'chaptersChecked',
                          label:
                            lang === 'ar'
                              ? 'تم التأكد من اكتمال الفصول'
                              : 'Chapter completeness verified',
                        },
                        {
                          key: 'pdfInspected',
                          label:
                            lang === 'ar'
                              ? 'تم فحص ملف PDF النهائي'
                              : 'Final PDF inspected',
                        },
                      ] as const
                    ).map((item) => (
                      <label
                        key={item.key}
                        className="flex items-center gap-2 text-ink cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={qaChecks[item.key]}
                          onChange={(e) =>
                            setQaChecks((prev) => {
                              const next = {
                                ...prev,
                                [item.key]: e.target.checked,
                              };
                              syncActiveQueuePatch({ qaChecks: next });
                              return next;
                            })
                          }
                          className="accent-sage"
                        />
                        <span>{item.label}</span>
                      </label>
                    ))}
                  </div>

                  {/* Owner-Only Internal QA Notes (never printed in customer PDF) */}
                  <div className="pt-3 border-t border-rule space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="owner-internal-notes"
                        className="text-xs font-medium text-ink"
                      >
                        {lang === 'ar'
                          ? 'ملاحظات المالك الداخلية (لا تظهر في كتاب العميل)'
                          : 'Owner-Only Review Notes (never printed in PDF)'}
                      </label>
                      <button
                        type="button"
                        onClick={async () => {
                          const payload = buildCompactAnswersTemplate(
                            orderData.answers,
                            orderData.fullName || 'usr_001',
                          );
                          try {
                            await navigator.clipboard.writeText(
                              JSON.stringify(payload, null, 2),
                            );
                            setCopiedMode('template');
                            setTimeout(() => setCopiedMode('none'), 2500);
                          } catch {
                            setCopiedMode('none');
                          }
                        }}
                        className="text-[11px] font-medium text-lapis hover:underline cursor-pointer"
                      >
                        {copiedMode === 'template'
                          ? lang === 'ar'
                            ? 'تم نسخ قالب الإجابات'
                            : 'Template Copied'
                          : lang === 'ar'
                            ? 'نسخ قالب الإجابات'
                            : 'Copy Answers Template'}
                      </button>
                    </div>
                    <textarea
                      id="owner-internal-notes"
                      rows={2}
                      maxLength={1000}
                      value={internalNotes}
                      onChange={(e) => {
                        const val = e.target.value;
                        setInternalNotes(val);
                        syncActiveQueuePatch({ internalNotes: val });
                      }}
                      placeholder={
                        lang === 'ar'
                          ? 'مثال: تأكد من تعديل نبرة الفصل 3 أو مراجعة إثبات دفع $10...'
                          : 'e.g., Soften Chapter 3 wording, verify $10 payment screenshot...'
                      }
                      className="w-full rounded-md border border-rule bg-paper px-3 py-2 text-xs text-ink placeholder:text-ink-subtle focus:border-lapis focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-surface border border-rule p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-ink">
                    {lang === 'ar'
                      ? 'إرسال الكتاب للعميل بعد استلام وصل الدفع ($10)'
                      : 'Send Finished Book After Payment Receipt ($10)'}
                  </span>
                  <span className="text-ink-muted">
                    {lang === 'ar' ? 'الطريقة التي اختارها العميل:' : 'Customer choice:'}{' '}
                    <strong className="text-lapis">
                      {orderData.deliveryMethod === 'email'
                        ? lang === 'ar'
                          ? 'البريد الإلكتروني'
                          : 'Email'
                        : lang === 'ar'
                          ? 'واتساب'
                          : 'WhatsApp'}
                    </strong>{' '}
                    (<span dir="ltr" className="tabular-nums">{orderData.contactInfo || '—'}</span>)
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {customerWaUrl && (
                    <a
                      href={customerWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        if (activeQueueId) handleUpdateQueuedStatus(activeQueueId, 'sent');
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-sage text-white rounded-md hover:opacity-95 whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>
                        {lang === 'ar'
                          ? 'إرسال تأكيد عبر واتساب (ثم أرفق PDF)'
                          : 'Open Customer WhatsApp (Attach PDF)'}
                      </span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={handleDownloadCompactHtml}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-card border border-rule-strong rounded-md text-ink hover:border-lapis whitespace-nowrap cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>
                      {lang === 'ar' ? 'تنزيل ملف الكتاب لإرفاقه' : 'Download Book File'}
                    </span>
                  </button>
                  {customerMailUrl && (
                    <a
                      href={customerMailUrl}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-card border border-rule-strong rounded-md text-ink hover:border-lapis whitespace-nowrap"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>
                        {lang === 'ar' ? 'فتح تطبيق البريد يدوياً' : 'Open Mail App'}
                      </span>
                    </a>
                  )}
                </div>

                <div className="pt-2 border-t border-rule flex flex-col sm:flex-row sm:items-center gap-2">
                  <input
                    type="email"
                    dir="ltr"
                    value={customerEmailTarget}
                    onChange={(e) => setCustomerEmailTarget(e.target.value)}
                    placeholder="customer@example.com"
                    className="flex-1 rounded-md border border-rule bg-card px-3 py-2 text-xs text-ink focus:border-lapis focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleSendBookToCustomerEmail}
                    disabled={sendingToCustomer}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium bg-lapis text-white hover:bg-lapis-hover rounded-md disabled:opacity-50 whitespace-nowrap cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>
                      {sendingToCustomer
                        ? lang === 'ar'
                          ? 'جاري إرسال الكتاب...'
                          : 'Sending...'
                        : lang === 'ar'
                          ? 'إرسال الكتاب تلقائياً بالبريد للعميل'
                          : 'Email Book via Server'}
                    </span>
                  </button>
                </div>

                {customerSendStatus && (
                  <p
                    role="status"
                    className={`text-xs ${
                      customerSendStatus.ok ? 'text-sage' : 'text-rose-ink'
                    }`}
                  >
                    {customerSendStatus.message}
                  </p>
                )}

                {mailConfig && !mailConfig.fromConfigured && (
                  <p className="text-[11px] text-ink-subtle leading-relaxed">
                    {lang === 'ar'
                      ? 'ملاحظة: للإرسال التلقائي إلى بريد أي عميل آخر غير one497303@gmail.com عبر Resend، يجب توثيق نطاق مرسل خاص وضبطه في RESEND_FROM_EMAIL (أما المرسل التجريبي onboarding@resend.dev فيرسل فقط لبريد حساب Resend).'
                      : 'Note: Emailing external customer addresses directly via Resend requires a verified domain in RESEND_FROM_EMAIL (default onboarding@resend.dev only delivers to the Resend account email).'}
                  </p>
                )}
              </div>
            </div>

            {/* Deterministic Extended Battery Scoring Report & Chapter 3 Prompt */}
            <div className="bg-card border border-rule rounded-xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-4">
                <div className="space-y-1">
                  <div className="text-xs font-medium text-bronze tabular-nums">
                    scoring_output.json · v{extendedScoring.meta.assessment_version} ·{' '}
                    {extendedScoring.completion.answeredCount}/{extendedScoring.completion.totalItems}
                  </div>
                  <h2 className="font-editorial text-xl font-bold text-ink">
                    {lang === 'ar'
                      ? 'تقرير البطارية الموسّعة، الصدق، وقواعد التناقض'
                      : 'Extended 6-Axis Scoring, Validity & Contradiction Flags'}
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyPayload('json')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-rule-strong rounded-md text-ink hover:border-lapis cursor-pointer"
                  >
                    {copiedMode === 'json' ? (
                      <Check className="w-3.5 h-3.5 text-sage" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {copiedMode === 'json'
                        ? lang === 'ar'
                          ? 'تم نسخ JSON'
                          : 'Copied JSON'
                        : lang === 'ar'
                          ? 'نسخ scoring_output.json'
                          : 'Copy scoring_output.json'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyPayload('prompt')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-lapis text-white hover:bg-lapis-hover rounded-md cursor-pointer"
                  >
                    {copiedMode === 'prompt' ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {copiedMode === 'prompt'
                        ? lang === 'ar'
                          ? 'تم نسخ البرومبت'
                          : 'Copied Prompt'
                        : lang === 'ar'
                          ? 'نسخ برومبت الفصل 3'
                          : 'Copy Ch.3 Prompt'}
                    </span>
                  </button>
                </div>
              </div>

              {extendedScoring.safety_gate.triggered && (
                <div className="bg-rose-soft border border-rose-ink/25 rounded-lg px-4 py-3 flex items-start gap-3 text-xs leading-relaxed text-rose-ink">
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                  <div>
                    <strong>
                      {lang === 'ar'
                        ? 'حارس الأمان مفعّل (Safety Gate): '
                        : 'Safety Gate Active: '}
                    </strong>
                    {extendedScoring.safety_gate.referralMessage[lang]}{' '}
                    <span className="tabular-nums opacity-85">
                      ({extendedScoring.safety_gate.reasons.join(', ')})
                    </span>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                {extendedScoring.priority_ranking.map((axisId) => {
                  const ax = extendedScoring.axes[axisId];
                  return (
                    <div key={axisId} className="border border-rule rounded-lg p-3 space-y-1">
                      <div className="flex items-center justify-between text-bronze tabular-nums">
                        <span className="font-semibold">{axisId} (w={ax.weight})</span>
                        <span>{ax.mean !== null ? ax.mean.toFixed(2) : '—'}</span>
                      </div>
                      <div className="font-medium text-ink">
                        {lang === 'ar' ? ax.label : ax.label_en}
                      </div>
                      <div className="text-ink-muted">
                        {getAxisBandLabel(ax.band, lang)}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-rule text-xs">
                <div className="space-y-1.5">
                  <div className="font-semibold text-ink">
                    {lang === 'ar' ? 'مقياس الصدق والاتساق' : 'Validity Layer'}
                  </div>
                  <div className="text-ink-muted tabular-nums">
                    idealization_index: <strong className="text-ink">{extendedScoring.validity.idealization_index ?? '—'}</strong> ·
                    inconsistency_count: <strong className="text-ink">{extendedScoring.validity.inconsistency_count}</strong> ·
                    status: <strong className="text-lapis">{extendedScoring.validity.status}</strong>
                  </div>
                  <div className="text-ink-subtle tabular-nums">
                    {lang === 'ar' ? 'أبرز الأدلة: ' : 'Top evidence: '}
                    {extendedScoring.top_evidence_items
                      .map((e) => `${e.id} (${e.score})`)
                      .join(' · ') || '—'}
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="font-semibold text-ink">
                    {lang === 'ar' ? 'قواعد التناقض (Flags)' : 'Contradiction Flags'}
                  </div>
                  {extendedScoring.contradiction_flags.map((flag) => (
                    <div key={flag.code} className="flex items-center justify-between gap-2">
                      <span className="text-ink-muted font-mono text-[11px]">{flag.code}</span>
                      <span
                        className={
                          flag.triggered
                            ? 'text-bronze font-semibold'
                            : 'text-ink-subtle'
                        }
                      >
                        {flag.triggered
                          ? lang === 'ar'
                            ? 'مفعّل'
                            : 'triggered'
                          : lang === 'ar'
                            ? 'غير مفعّل'
                            : 'false'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 3-Layer Merge Manifest, Blended Matrix & Pre-Publish Audit */}
            <div className="bg-card border border-rule rounded-xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-4">
                <div className="space-y-1">
                  <div className="text-xs font-medium text-bronze tabular-nums">
                    merge_manifest.json · Legacy 60% / Overlay 40% · tone: {mergedProfile.final_ledger.tone_state}
                  </div>
                  <h2 className="font-editorial text-xl font-bold text-ink">
                    {lang === 'ar'
                      ? 'خطة الدمج الثلاثي وفحص ما قبل النشر'
                      : '3-Layer Merge Manifest & Pre-Publish Audit'}
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={mergeTargetCh}
                    onChange={(e) => setMergeTargetCh(Number(e.target.value))}
                    aria-label="Chapter for merge prompt"
                    className="px-2.5 py-1.5 text-xs bg-paper border border-rule rounded-md text-ink"
                  >
                    {ALL_CHAPTERS.map((ch) => (
                      <option key={ch.id} value={ch.number}>
                        {lang === 'ar' ? `ف${ch.number}` : `Ch${ch.number}`}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => handleCopyPayload('schema')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-rule-strong rounded-md text-ink hover:border-lapis cursor-pointer"
                  >
                    {copiedMode === 'schema' ? (
                      <Check className="w-3.5 h-3.5 text-sage" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {copiedMode === 'schema' ? 'Copied' : 'assessment_schema.json'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyPayload('ledger')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-rule-strong rounded-md text-ink hover:border-lapis cursor-pointer"
                  >
                    {copiedMode === 'ledger' ? (
                      <Check className="w-3.5 h-3.5 text-sage" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {copiedMode === 'ledger' ? 'Copied' : 'chapter_ledger.json'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyPayload('manifest')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-rule-strong rounded-md text-ink hover:border-lapis cursor-pointer"
                  >
                    {copiedMode === 'manifest' ? (
                      <Check className="w-3.5 h-3.5 text-sage" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {copiedMode === 'manifest'
                        ? lang === 'ar'
                          ? 'تم النسخ'
                          : 'Copied'
                        : 'merge_manifest.json'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyPayload('mergePrompt')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-lapis text-white hover:bg-lapis-hover rounded-md cursor-pointer"
                  >
                    {copiedMode === 'mergePrompt' ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {copiedMode === 'mergePrompt'
                        ? lang === 'ar'
                          ? 'تم نسخ برومبت الدمج'
                          : 'Copied Merge Prompt'
                        : lang === 'ar'
                          ? `نسخ برومبت دمج ف${mergeTargetCh}`
                          : `Copy Ch.${mergeTargetCh} Merge Prompt`}
                    </span>
                  </button>
                </div>
              </div>

              {/* 5-Point Pre-Publish & Post-Generation QA Audit */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 text-xs">
                {[
                  {
                    ok: mergedProfile.pre_publish_audit.no_clinical_diagnosis,
                    label:
                      lang === 'ar' ? 'منع التشخيص القطعي' : 'No hard diagnoses',
                  },
                  {
                    ok: mergedProfile.pre_publish_audit.word_budget_ok,
                    label:
                      lang === 'ar'
                        ? `سقف الكلمات (${mergedProfile.pre_publish_audit.max_slot_words_found}/180)`
                        : `Word budget (${mergedProfile.pre_publish_audit.max_slot_words_found}/180)`,
                  },
                  {
                    ok: mergedProfile.pre_publish_audit.no_duplicate_exercises,
                    label:
                      lang === 'ar'
                        ? `تمارين فريدة (${mergedProfile.final_ledger.covered_exercises.length}/9)`
                        : `Unique exercises (${mergedProfile.final_ledger.covered_exercises.length}/9)`,
                  },
                  {
                    ok: mergedProfile.pre_publish_audit.no_duplicate_evidence,
                    label:
                      lang === 'ar' ? 'عدم تكرار الأدلة' : 'Unique evidence IDs',
                  },
                  {
                    ok: mergedProfile.pre_publish_audit.pagination_toc_synced,
                    label:
                      lang === 'ar'
                        ? `تزامن الترقيم (${mergedProfile.pre_publish_audit.total_pages})`
                        : `TOC synced (${mergedProfile.pre_publish_audit.total_pages} pp.)`,
                  },
                ].map((chk, idx) => (
                  <div
                    key={idx}
                    className={`border rounded-lg px-3.5 py-2.5 flex items-center gap-2 ${
                      chk.ok
                        ? 'border-sage/35 bg-sage/5 text-ink'
                        : 'border-rose-ink/35 bg-rose-soft text-rose-ink'
                    }`}
                  >
                    <Check className={`w-3.5 h-3.5 shrink-0 ${chk.ok ? 'text-sage' : 'opacity-40'}`} />
                    <span className="tabular-nums">{chk.label}</span>
                  </div>
                ))}
              </div>

              {/* Weighted Blended Legacy (60%) + Overlay (40%) Matrix */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs pt-2 border-t border-rule">
                {(['EC', 'EM', 'PR', 'TS', 'AB', 'DS'] as const).map((ax) => {
                  const row = mergedProfile.blended_axes[ax];
                  return (
                    <div key={ax} className="border border-rule rounded-md p-2.5 space-y-1">
                      <div className="font-semibold text-bronze">{ax}</div>
                      <div className="tabular-nums text-ink font-medium">
                        {row.blended_mean !== null ? `${row.blended_mean.toFixed(2)}/5` : '—'}
                      </div>
                      <div className="text-[11px] text-ink-subtle tabular-nums">
                        L:{row.legacy_mean !== null ? row.legacy_mean.toFixed(1) : '—'} · O:{row.overlay_mean !== null ? row.overlay_mean.toFixed(1) : '—'}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 6-Chapter Editorial Blueprint Pack & Prompts */}
            <div className="bg-card border border-rule rounded-xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-4">
                <div className="space-y-1">
                  <div className="text-xs font-medium text-bronze tabular-nums">
                    six_chapter_pack.json · Top 2 Axes: {sixChapterPack.top_two_axes.join(' + ')} · Ch1:{' '}
                    {sixChapterPack.qa.ch1_origin_words_active_lang ?? sixChapterPack.qa.ch1_origin_words_ar}w
                  </div>
                  <h2 className="font-editorial text-xl font-bold text-ink">
                    {lang === 'ar'
                      ? 'حزمة التحرير والدمج للفصول الستة (6-Chapter Spec)'
                      : 'Six-Chapter Editorial Merge Pack & Prompts'}
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={sixTargetCh}
                    onChange={(e) => setSixTargetCh(Number(e.target.value) as SixChapterNumber)}
                    aria-label="Chapter 1-6 editorial prompt selector"
                    className="px-2.5 py-1.5 text-xs bg-paper border border-rule rounded-md text-ink"
                  >
                    {([1, 2, 3, 4, 5, 6] as SixChapterNumber[]).map((num) => (
                      <option key={num} value={num}>
                        {lang === 'ar' ? `الفصل ${num}` : `Ch ${num}`}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => handleCopyPayload('sixPack')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-rule-strong rounded-md text-ink hover:border-lapis cursor-pointer"
                  >
                    {copiedMode === 'sixPack' ? (
                      <Check className="w-3.5 h-3.5 text-sage" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedMode === 'sixPack' ? 'Copied' : 'six_chapter_pack.json'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyPayload('sixPrompt')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-lapis text-white hover:bg-lapis-hover rounded-md cursor-pointer"
                  >
                    {copiedMode === 'sixPrompt' ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {copiedMode === 'sixPrompt'
                        ? lang === 'ar'
                          ? 'تم النسخ'
                          : 'Copied'
                        : lang === 'ar'
                          ? `نسخ برومبت الفصل ${sixTargetCh}`
                          : `Copy Ch.${sixTargetCh} Editorial Prompt`}
                    </span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                {([1, 2, 3, 4, 5, 6] as SixChapterNumber[]).map((num) => {
                  const ch = sixChapterPack.chapters[num];
                  return (
                    <div
                      key={num}
                      className={`border rounded-lg p-3.5 space-y-1.5 ${
                        ch.safety_gate_active
                          ? 'border-rose-ink/35 bg-rose-soft text-rose-ink'
                          : 'border-rule bg-paper/60 text-ink'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-bronze tabular-nums">
                          {lang === 'ar' ? `الفصل ${num}` : `Chapter ${num}`}
                        </span>
                        <span className="text-[11px] text-ink-subtle tabular-nums">
                          {ch.feeds.join(' · ')}
                        </span>
                      </div>
                      <div className="font-medium leading-snug">{ch.title[lang]}</div>
                      <div className="text-[11px] text-ink-muted">
                        {ch.action_7d.title[lang]}
                      </div>
                      {ch.evidence_callout.evidenceIds.length > 0 && (
                        <div className="text-[11px] text-lapis tabular-nums">
                          {lang === 'ar' ? 'الأدلة: ' : 'Evidence: '}
                          {ch.evidence_callout.evidenceIds.join(', ')}
                        </div>
                      )}
                      {ch.safety_gate_active && (
                        <div className="text-[11px] font-semibold">
                          {lang === 'ar' ? 'بوابة الأمان مفعّلة' : 'Safety Gate Active'}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-rule text-[11px] tabular-nums">
                <div className="flex flex-wrap items-center gap-3">
                  <span className={sixChapterPack.qa.no_duplicate_exercises ? 'text-sage' : 'text-rose-ink'}>
                    {sixChapterPack.qa.no_duplicate_exercises ? '✓' : '✗'}{' '}
                    {lang === 'ar' ? '6 تمارين فريدة' : '6 unique exercises'}
                  </span>
                  <span className={sixChapterPack.qa.no_duplicate_evidence ? 'text-sage' : 'text-rose-ink'}>
                    {sixChapterPack.qa.no_duplicate_evidence ? '✓' : '✗'}{' '}
                    {lang === 'ar' ? 'عدم تكرار الأدلة' : 'Unique evidence IDs'}
                  </span>
                  <span className={sixChapterPack.qa.no_clinical_diagnosis ? 'text-sage' : 'text-rose-ink'}>
                    {sixChapterPack.qa.no_clinical_diagnosis ? '✓' : '✗'}{' '}
                    {lang === 'ar' ? 'خلو من التشخيص القطعي' : 'No clinical diagnosis'}
                  </span>
                  <span className={sixChapterPack.qa.word_budget_ok ? 'text-sage' : 'text-rose-ink'}>
                    {sixChapterPack.qa.word_budget_ok ? '✓' : '✗'}{' '}
                    {lang === 'ar'
                      ? `سقف الكلمات (${sixChapterPack.qa.max_slot_words}/180)`
                      : `Word budget (${sixChapterPack.qa.max_slot_words}/180)`}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowCompactPreview((prev) => !prev)}
                    className="px-3 py-1.5 text-xs font-medium border border-rule-strong rounded-md text-ink hover:border-lapis cursor-pointer"
                  >
                    {showCompactPreview
                      ? lang === 'ar'
                        ? 'إخفاء معاينة الـ 9 صفحات'
                        : 'Hide 9-Page Preview'
                      : lang === 'ar'
                        ? 'معاينة النسخة المختصرة (9 صفحات)'
                        : 'Preview 9-Page Edition'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewModalAction('html')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-rule-strong rounded-md text-ink hover:border-lapis cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>
                      {lang === 'ar' ? 'تنزيل قالب HTML' : 'Download HTML'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewModalAction('compact6')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-lapis text-white hover:bg-lapis-hover rounded-md cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>
                      {lang === 'ar'
                        ? 'طباعة PDF (9 صفحات)'
                        : 'Print 9-Page PDF'}
                    </span>
                  </button>
                </div>
              </div>

              {showCompactPreview && (
                <div className="pt-4 border-t border-rule">
                  <CompactSixChapterBook
                    lang={reviewLang}
                    fullName={orderData.fullName}
                    bookPhrase={effectivePhrase}
                    bookStartDate={orderData.bookStartDate}
                    chapters={ALL_CHAPTERS}
                    pack={sixChapterPack}
                    mode="preview"
                    demographics={orderData.demographics}
                    answers={orderData.answers}
                  />
                </div>
              )}
            </div>

            {/* Full Unlocked 200-Page Preview Reader */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPageNum(1)}
                  className={`px-2.5 py-1 text-xs rounded border cursor-pointer ${
                    clampedPage === 1
                      ? 'bg-lapis text-white border-lapis'
                      : 'bg-card border-rule text-ink-muted hover:text-ink'
                  }`}
                >
                  {lang === 'ar' ? 'الغلاف' : 'Cover'}
                </button>
                <button
                  type="button"
                  onClick={() => setPageNum(5)}
                  className={`px-2.5 py-1 text-xs rounded border cursor-pointer ${
                    clampedPage === 5 || clampedPage === 6
                      ? 'bg-lapis text-white border-lapis'
                      : 'bg-card border-rule text-ink-muted hover:text-ink'
                  }`}
                >
                  {lang === 'ar' ? 'الفهرس' : 'TOC'}
                </button>
                {ALL_CHAPTERS.map((ch) => {
                  const start = 11 + (ch.number - 1) * 20;
                  const active = clampedPage >= start && clampedPage <= start + 19;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setPageNum(start)}
                      className={`px-2.5 py-1 text-xs rounded border tabular-nums cursor-pointer ${
                        active
                          ? 'bg-lapis text-white border-lapis'
                          : 'bg-card border-rule text-ink-muted hover:text-ink'
                      }`}
                    >
                      {lang === 'ar' ? `ف${ch.number}` : `Ch${ch.number}`}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setPageNum(191)}
                  className={`px-2.5 py-1 text-xs rounded border cursor-pointer ${
                    clampedPage >= 191
                      ? 'bg-lapis text-white border-lapis'
                      : 'bg-card border-rule text-ink-muted hover:text-ink'
                  }`}
                >
                  {lang === 'ar' ? 'الخاتمة' : 'Closing'}
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPageNum((p) => Math.max(1, p - 1))}
                    disabled={clampedPage <= 1}
                    className="inline-flex items-center gap-1 px-3 py-2 text-xs bg-card border border-rule rounded-md disabled:opacity-40 cursor-pointer"
                  >
                    <PrevIcon className="w-4 h-4" />
                    <span>{lang === 'ar' ? 'السابقة' : 'Prev'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPageNum((p) => Math.min(200, p + 1))}
                    disabled={clampedPage >= 200}
                    className="inline-flex items-center gap-1 px-3 py-2 text-xs bg-card border border-rule rounded-md disabled:opacity-40 cursor-pointer"
                  >
                    <span>{lang === 'ar' ? 'التالية' : 'Next'}</span>
                    <NextIcon className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-xs text-ink-muted tabular-nums">
                  {clampedPage} / 200
                </span>
              </div>

              <input
                type="range"
                min={1}
                max={200}
                value={clampedPage}
                onChange={(e) => setPageNum(Number(e.target.value))}
                className="w-full accent-lapis cursor-pointer"
              />

              <div className="border border-rule rounded-md overflow-hidden book-sheet">
                <BookPageRenderer
                  page={currentPage}
                  lang={reviewLang}
                  fullName={orderData.fullName}
                  bookPhrase={effectivePhrase}
                  bookStartDate={orderData.bookStartDate}
                  chapters={ALL_CHAPTERS}
                  scores={scores}
                  answers={orderData.answers}
                  notes={orderData.notes}
                  precomputedExtended={extendedScoring}
                  precomputedMerged={mergedProfile}
                  precomputedSixPack={sixChapterPack}
                  demographics={orderData.demographics}
                />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Authenticated-only print root: switches cleanly between full 200-page & compact 9-page 6-chapter editions */}
      {orderData && (
        <div
          className="print-book-root"
          dir={reviewLang === 'ar' ? 'rtl' : 'ltr'}
          aria-hidden="true"
        >
          {printMode === 'compact6' ? (
            <CompactSixChapterBook
              lang={reviewLang}
              fullName={orderData.fullName}
              bookPhrase={effectivePhrase}
              bookStartDate={orderData.bookStartDate}
              chapters={ALL_CHAPTERS}
              pack={sixChapterPack}
              mode="print"
              demographics={orderData.demographics}
              answers={orderData.answers}
            />
          ) : (
            pages.map((pg) => (
              <div key={pg.pageNumber} className="print-page">
                <BookPageRenderer
                  page={pg}
                  lang={reviewLang}
                  fullName={orderData.fullName}
                  bookPhrase={effectivePhrase}
                  bookStartDate={orderData.bookStartDate}
                  chapters={ALL_CHAPTERS}
                  scores={scores}
                  answers={orderData.answers}
                  notes={orderData.notes}
                  precomputedExtended={extendedScoring}
                  precomputedMerged={mergedProfile}
                  precomputedSixPack={sixChapterPack}
                  demographics={orderData.demographics}
                />
              </div>
            ))
          )}
        </div>
      )}

      {/* Real-time A4/Letter PDF Sheet Preview Modal (gates print, HTML export & Resend diagnostic) */}
      <PdfPreviewModal
        action={
          previewModalAction === 'resend'
            ? 'resend'
            : orderData
              ? previewModalAction
              : null
        }
        lang={lang}
        reviewLang={reviewLang}
        onChangeReviewLang={setReviewLang}
        onClose={() => {
          if (!diagLoading) setPreviewModalAction(null);
        }}
        onConfirmPrint={(mode) => {
          setPreviewModalAction(null);
          handleTriggerPrint(mode);
        }}
        onConfirmDownloadHtml={() => {
          handleDownloadCompactHtml();
          setPreviewModalAction(null);
        }}
        onConfirmResendDiagnostic={() => {
          void handleRunResendDiagnostic();
        }}
        diagLoading={diagLoading}
        diagStatus={diagStatus}
        fullName={orderData?.fullName ?? ''}
        customPhrase={orderData?.customPhrase ?? ''}
        onUpdateFullName={
          orderData
            ? (val) => handleUpdateActiveOrderField({ ...orderData, fullName: val })
            : undefined
        }
        onUpdateCustomPhrase={
          orderData
            ? (val) => handleUpdateActiveOrderField({ ...orderData, customPhrase: val })
            : undefined
        }
        slotOverrides={slotOverrides}
        onUpdateSlotOverride={orderData ? handleUpdateSlotOverride : undefined}
        onResetChapterOverrides={orderData ? handleResetChapterOverrides : undefined}
        bookPhrase={effectivePhrase}
        bookStartDate={orderData?.bookStartDate ?? new Date().toISOString().slice(0, 10)}
        chapters={ALL_CHAPTERS}
        pages={pages}
        scores={scores}
        answers={orderData?.answers ?? {}}
        notes={orderData?.notes ?? {}}
        extendedScoring={extendedScoring}
        mergedProfile={mergedProfile}
        sixChapterPack={sixChapterPack}
        demographics={orderData?.demographics}
        initialFullPage={clampedPage}
      />
    </div>
  );
}
