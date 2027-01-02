import { ArrowLeft, ArrowRight, Clock, Mail, MessageCircle, Phone, RefreshCw, ShieldCheck, Users } from 'lucide-react';
import type { BilingualText, Language, ViewRoute } from '../types/platform';

const OWNER_EMAIL = 'one497303@gmail.com';
const OWNER_PHONE_DISPLAY = '+962 77 079 5947';
const OWNER_WHATSAPP_NUMBER = '962770795947';

export const PARENTAL_SUPERVISION_NOTICE: {
  title: BilingualText;
  body: BilingualText;
} = {
  title: {
    ar: 'تنبيه إشراف الأهل (للأطفال وما دون 18 عاماً)',
    en: 'Parental Supervision Notice (Children & Under 18)',
  },
  body: {
    ar: 'يجب أن يتم الاختبار بإشراف الأهل وموافقتهم، وأن تكون النتائج للتأمل والتربية والإرشاد وليست تشخيصاً طبياً ولا تقييماً نفسياً.',
    en: 'This assessment must be completed under parental supervision and with parental consent. Results are intended solely for reflection, parenting, and guidance — never as a medical diagnosis or psychological evaluation.',
  },
};

export const REFUND_POLICY_COPY: {
  title: BilingualText;
  shortNotice: BilingualText;
  paragraphs: BilingualText[];
  readLinkLabel: BilingualText;
} = {
  title: {
    ar: 'سياسة الاسترجاع وضمان وصول الكتاب',
    en: 'Refund Policy & Complete Delivery Guarantee',
  },
  shortNotice: {
    ar: 'لأن كتابك شخصي ويتم توليده خصيصاً لك بناءً على إجاباتك وعمرك وجنسك ولا يشبه كتاب أي شخص آخر، ولأنك ترى معاينة لجزء من كتابك قبل الشراء، فإن الكتاب لا يمكن استرجاعه بعد إتمام البيع وتسليمه. وإذا واجهتك مشكلة تقنية في التحميل أو توليد الكتاب أو وصلك ناقصاً أو غير واضح، تواصل معنا خلال 48 ساعة وسنعيد إرساله كاملاً أو نعيد المبلغ إذا لم تُحلّ المشكلة.',
    en: 'Because your book is uniquely personalized from your answers, age, and gender, and because you preview part of it before purchase, orders are non-refundable once delivered. If you encounter any technical issue with download, generation, missing pages, or clarity, contact us within 48 hours and we will resend the complete copy or issue a refund if unresolved.',
  },
  paragraphs: [
    {
      ar: 'لأن كتابك شخصي ويتم توليده آلياً خصيصاً لك بناءً على إجاباتك وعمرك وجنسك ولا يشبه كتاب أي شخص آخر، ولأنك ترى صورة ومعاينة من جزء من كتابك قبل الشراء، فإن الكتاب لا يمكن استرجاعه بعد إتمام البيع وتحميله.',
      en: 'Because your book is uniquely generated specifically for you based on your answers, age, and gender — unlike any other copy — and because you can preview sample pages before purchasing, the completed book cannot be refunded after sale completion and delivery.',
    },
    {
      ar: 'وإذا واجهتك مشكلة تقنية في التحميل أو في توليد الكتاب، أو وصل الكتاب لك ناقصاً أو غير واضح، يُرجى التواصل معنا وسنساعدك بإعادة توليد الكتاب من جديد وسنقوم بخدمتك لتحصل على الكتاب كما هو متفق عليه.',
      en: 'However, if you experience a technical problem downloading or generating your book, or if your copy arrives incomplete or unclear, please reach out and we will gladly regenerate and assist you until you receive the book exactly as agreed.',
    },
    {
      ar: 'يُرجى التواصل خلال 48 ساعة من الشراء عبر معلومات التواصل وسيتم الرد عليك سريعاً. نعدك بأن يتم مساعدتك بهدوء وسرعة، ونرسل الكتاب كاملاً وواضحاً مرة أخرى، أو نعيد المبلغ لك إذا لم يتم حل المشكلة.',
      en: 'Please contact us within 48 hours of purchase using our contact details below for a prompt reply. We promise calm, fast assistance — we will resend your complete, clear book again or refund your payment if the issue cannot be resolved.',
    },
    {
      ar: 'نحن في موقع «اكتشف ذاتك» نحرص على أن يصلك كتابك كاملاً وواضحاً.',
      en: 'At Discover Yourself, we are committed to ensuring your personalized book reaches you complete and crystal clear.',
    },
  ],
  readLinkLabel: {
    ar: 'اقرأ سياسة الاسترجاع',
    en: 'Read Refund Policy',
  },
};

export function ParentalSupervisionBanner({
  lang,
  className = '',
}: {
  lang: Language;
  className?: string;
}) {
  return (
    <div
      role="note"
      className={`rounded-xl border border-bronze/50 bg-bronze-soft/55 px-4 py-3.5 flex items-start gap-3 text-xs sm:text-[13px] leading-relaxed text-ink ${className}`}
    >
      <Users className="w-4 h-4 text-bronze shrink-0 mt-1" />
      <div className="space-y-0.5">
        <div className="font-bold text-ink">{PARENTAL_SUPERVISION_NOTICE.title[lang]}</div>
        <p className="text-ink-muted">{PARENTAL_SUPERVISION_NOTICE.body[lang]}</p>
      </div>
    </div>
  );
}

interface PolicyViewProps {
  lang: Language;
  onNavigate: (view: ViewRoute) => void;
}

export function PrivacyPolicyView({ lang, onNavigate }: PolicyViewProps) {
  const BackArrow = lang === 'ar' ? ArrowRight : ArrowLeft;
  return (
    <div className="max-w-4xl mx-auto px-5 md:px-8 py-12 space-y-8">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-2 text-xs font-medium text-lapis hover:underline cursor-pointer"
      >
        <BackArrow className="w-3.5 h-3.5" />
        <span>{lang === 'ar' ? 'العودة إلى الرئيسية' : 'Back to Home'}</span>
      </button>

      <header className="space-y-2 border-b border-rule pb-5">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-bronze">
          <ShieldCheck className="w-4 h-4" />
          <span>
            {lang === 'ar' ? 'آخر تحديث: يناير 2027 · trueselfid.shop/privacy' : 'Last Updated: January 2027 · trueselfid.shop/privacy'}
          </span>
        </div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-ink">
          {lang === 'ar' ? 'سياسة الخصوصية — اكتشف ذاتك' : 'Privacy Policy — Discover Yourself'}
        </h1>
        <p className="text-sm leading-relaxed text-ink-muted">
          {lang === 'ar'
            ? 'نلتزم في موقع «اكتشف ذاتك» بحماية خصوصية كل زائر وقارئ؛ صُمّمت المنصة لتعمل بالحد الأدنى من البيانات وبأعلى درجات الوضوح والأمان.'
            : 'Discover Yourself is committed to protecting every visitor’s privacy. Our platform runs with minimal data collection and full transparency.'}
        </p>
      </header>

      <div className="space-y-6 text-sm leading-relaxed text-ink">
        <section className="bg-card border border-rule rounded-xl p-6 space-y-2.5">
          <h2 className="font-editorial text-xl font-bold text-ink">
            {lang === 'ar' ? '1. التخزين المحلي داخل جهازك' : '1. Local Browser Storage'}
          </h2>
          <p className="text-ink-muted">
            {lang === 'ar'
              ? 'تُحفظ جميع إجابات الاختبارات وملاحظات التأمل الشخصية والاسم الاختياري محلياً داخل متصفحك (localStorage) فقط. لا يتم رفع إجاباتك تلقائياً إلى أي خادم أثناء التصفح، ويمكنك مسح جميع بياناتك بضغطة واحدة في أي وقت.'
              : 'All assessment answers, personal reflections, and optional cover names are stored strictly inside your own browser (localStorage). Nothing is automatically uploaded while browsing, and you can permanently clear all local data anytime.'}
          </p>
        </section>

        <section className="bg-card border border-rule rounded-xl p-6 space-y-2.5">
          <h2 className="font-editorial text-xl font-bold text-ink">
            {lang === 'ar' ? '2. البيانات المُرسلة عند طلب الكتاب فقط' : '2. Data Shared Only When Submitting an Order'}
          </h2>
          <p className="text-ink-muted">
            {lang === 'ar'
              ? 'عندما تختار طلب النسخة الكاملة (10 دولار) وتوافق صراحةً داخل بوابة الطلب، تُرسل البيانات اللازمة لإعداد كتابك فقط (الاسم أو اللقب الاختياري، العبارة، الفئة العمرية، الجنس، الإجابات، ووسيلة الاستلام التي اخترتها: واتساب أو بريد إلكتروني) إلى مالك المنصة وحده لغرض تأكيد الدفع ومراجعة جودة الكتاب وتسليمه إليك. لا نبيع بياناتك ولا نشاركها مع أي طرف إعلاني.'
              : 'Only when you explicitly submit a book order ($10 USD) and tick consent in the Order Gate are your chosen cover name/nickname, epigraph, age cohort, gender preference, responses, and delivery contact sent solely to the platform owner to confirm payment, review quality, and deliver your book. We never sell or share data with advertisers.'}
          </p>
        </section>

        <section className="bg-bronze-soft/55 border border-bronze/50 rounded-xl p-6 space-y-2.5">
          <h2 className="font-editorial text-xl font-bold text-ink">
            {lang === 'ar' ? '3. خصوصية الأطفال وما دون 18 عاماً' : '3. Children & Minors Under 18'}
          </h2>
          <p className="font-medium text-ink">
            {PARENTAL_SUPERVISION_NOTICE.body[lang]}
          </p>
          <p className="text-xs text-ink-muted">
            {lang === 'ar'
              ? 'لا نشجّع على إدخال الأسماء الكاملة الحقيقية أو أرقام الهوية للأطفال؛ يمكن استخدام اسم مستعار أو رمز قارئ، مع تقييد الفصول الحساسة تلقائياً للفئات العمرية الصغيرة.'
              : 'We discourage entering full legal names or ID numbers for minors; nicknames or reader codes are encouraged, and sensitive chapters are automatically restricted for younger cohorts.'}
          </p>
        </section>

        <section className="bg-card border border-rule rounded-xl p-6 space-y-2.5">
          <h2 className="font-editorial text-xl font-bold text-ink">
            {lang === 'ar' ? '4. عدم وجود تشخيص طبي أو نفسي' : '4. No Medical or Clinical Diagnosis'}
          </h2>
          <p className="text-ink-muted">
            {lang === 'ar'
              ? 'جميع المقاييس والمحتوى في منصة «اكتشف ذاتك» هي أدوات استكشافية وتثقيفية مبنية على أطر علم النفس المعترف بها؛ وليست تشخيصاً طبياً أو تقييماً سريرياً أو بديلاً عن مختص مرخّص.'
              : 'All scales and content on Discover Yourself are exploratory and psychoeducational tools informed by psychological research. They are not medical diagnoses, clinical evaluations, or substitutes for a licensed professional.'}
          </p>
        </section>

        <section className="bg-card border border-rule rounded-xl p-6 space-y-3">
          <h2 className="font-editorial text-xl font-bold text-ink">
            {lang === 'ar' ? '5. حقوقك وطلب حذف البيانات والتواصل' : '5. Your Rights, Data Deletion & Contact'}
          </h2>
          <p className="text-ink-muted">
            {lang === 'ar'
              ? 'يمكنك طلب حذف أي طلب محفوظ لدى المالك أو الاستفسار عن سياسة الخصوصية أو سياسة الاسترجاع عبر قنوات التواصل الرسمية:'
              : 'You may request deletion of any stored order or ask questions about privacy or refunds via our official contact channels:'}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs pt-1">
            <a href={`mailto:${OWNER_EMAIL}`} className="inline-flex items-center gap-1.5 text-lapis hover:underline" dir="ltr">
              <Mail className="w-3.5 h-3.5" />
              <span>{OWNER_EMAIL}</span>
            </a>
            <a
              href={`https://wa.me/${OWNER_WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-lapis hover:underline tabular-nums"
              dir="ltr"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{OWNER_PHONE_DISPLAY}</span>
            </a>
          </div>
          <div className="pt-2 border-t border-rule flex flex-wrap items-center gap-4 text-xs">
            <button
              type="button"
              onClick={() => onNavigate('refund')}
              className="inline-flex items-center gap-1.5 font-medium text-lapis hover:underline cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{REFUND_POLICY_COPY.readLinkLabel[lang]}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-1.5 font-medium text-ink-muted hover:text-lapis hover:underline cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'صفحة التواصل والدعم' : 'Contact & Support Page'}</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

export function RefundPolicyView({ lang, onNavigate }: PolicyViewProps) {
  const BackArrow = lang === 'ar' ? ArrowRight : ArrowLeft;
  return (
    <div className="max-w-4xl mx-auto px-5 md:px-8 py-12 space-y-8">
      <button
        type="button"
        onClick={() => onNavigate('book')}
        className="inline-flex items-center gap-2 text-xs font-medium text-lapis hover:underline cursor-pointer"
      >
        <BackArrow className="w-3.5 h-3.5" />
        <span>{lang === 'ar' ? 'العودة إلى بوابة الكتاب والطلب' : 'Back to Book & Order Gate'}</span>
      </button>

      <header className="space-y-2 border-b border-rule pb-5">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-bronze">
          <RefreshCw className="w-4 h-4" />
          <span>
            {lang === 'ar' ? 'آخر تحديث: يناير 2027 · trueselfid.shop/refund' : 'Last Updated: January 2027 · trueselfid.shop/refund'}
          </span>
        </div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-ink">
          {REFUND_POLICY_COPY.title[lang]}
        </h1>
      </header>

      <div className="bg-card border border-rule rounded-2xl p-6 sm:p-8 space-y-4 text-sm sm:text-base leading-8 text-ink">
        {REFUND_POLICY_COPY.paragraphs.map((p, idx) => (
          <p
            key={idx}
            className={
              idx === REFUND_POLICY_COPY.paragraphs.length - 1
                ? 'font-semibold text-lapis pt-2 border-t border-rule'
                : 'text-ink-muted'
            }
          >
            {p[lang]}
          </p>
        ))}
      </div>

      <section className="bg-surface border border-rule rounded-xl p-6 space-y-3 text-sm">
        <h2 className="font-editorial text-lg font-bold text-ink">
          {lang === 'ar' ? 'معلومات التواصل (خلال 48 ساعة من الشراء)' : 'Contact Details (Within 48 Hours of Purchase)'}
        </h2>
        <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm">
          <a href={`mailto:${OWNER_EMAIL}`} className="inline-flex items-center gap-2 text-lapis hover:underline" dir="ltr">
            <Mail className="w-4 h-4" />
            <span>{OWNER_EMAIL}</span>
          </a>
          <a
            href={`https://wa.me/${OWNER_WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-lapis hover:underline tabular-nums"
            dir="ltr"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{OWNER_PHONE_DISPLAY}</span>
          </a>
        </div>
        <div className="pt-2 border-t border-rule flex flex-wrap gap-4 text-xs">
          <button
            type="button"
            onClick={() => onNavigate('privacy')}
            className="text-lapis hover:underline cursor-pointer"
          >
            {lang === 'ar' ? 'قراءة سياسة الخصوصية' : 'Read Privacy Policy'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="text-lapis hover:underline cursor-pointer"
          >
            {lang === 'ar' ? 'صفحة معلومات التواصل' : 'Contact Information Page'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('book')}
            className="text-ink-muted hover:text-ink cursor-pointer"
          >
            {lang === 'ar' ? 'الانتقال إلى بوابة الطلب' : 'Go to Order Gate'}
          </button>
        </div>
      </section>
    </div>
  );
}

export function ContactView({ lang, onNavigate }: PolicyViewProps) {
  const BackArrow = lang === 'ar' ? ArrowRight : ArrowLeft;
  const whatsappSubject =
    lang === 'ar'
      ? 'مرحباً، أود التواصل بخصوص كتابي الشخصي في موقع اكتشف ذاتك.'
      : 'Hello, I would like to contact Discover Yourself regarding my personalized book.';
  const whatsappHref = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappSubject)}`;
  const emailSubject =
    lang === 'ar'
      ? 'تواصل مع موقع اكتشف ذاتك'
      : 'Discover Yourself Inquiry';
  const mailtoHref = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(emailSubject)}`;

  return (
    <div className="max-w-4xl mx-auto px-5 md:px-8 py-12 space-y-8">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-2 text-xs font-medium text-lapis hover:underline cursor-pointer"
      >
        <BackArrow className="w-3.5 h-3.5" />
        <span>{lang === 'ar' ? 'العودة إلى الرئيسية' : 'Back to Home'}</span>
      </button>

      <header className="space-y-2 border-b border-rule pb-5">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-bronze">
          <Mail className="w-4 h-4" />
          <span>trueselfid.shop/contact</span>
        </div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-ink">
          {lang === 'ar' ? 'معلومات التواصل والدعم — اكتشف ذاتك' : 'Contact & Support — Discover Yourself'}
        </h1>
        <p className="text-sm leading-relaxed text-ink-muted">
          {lang === 'ar'
            ? 'يسعدنا مساعدتك بهدوء وسرعة في كل ما يتعلق بطلب كتابك الشخصي، تأكيد الدفع، أو حل أي مشكلة تقنية في التحميل أو وضوح النسخة.'
            : 'We are glad to assist you calmly and promptly with your personalized book order, payment confirmation, or any technical issue with downloading or file clarity.'}
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-card border border-rule rounded-2xl p-6 space-y-3">
          <div className="inline-flex items-center gap-2 text-sm font-bold text-ink">
            <MessageCircle className="w-4 h-4 text-sage" />
            <span>{lang === 'ar' ? 'واتساب أو الاتصال الهاتفي' : 'WhatsApp or Phone'}</span>
          </div>
          <p className="text-xs leading-relaxed text-ink-muted">
            {lang === 'ar'
              ? 'الطريقة الأسرع لتأكيد دفع الكتاب (10 دولار) أو متابعة أي مشكلة تقنية في التسليم.'
              : 'The fastest way to confirm your book payment ($10 USD) or resolve any delivery or technical issue.'}
          </p>
          <div className="space-y-2 pt-1">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-sage text-white text-xs sm:text-sm font-medium hover:opacity-95 transition-opacity"
            >
              <MessageCircle className="w-4 h-4" />
              <span>
                {lang === 'ar' ? 'محادثة واتساب مباشرة' : 'Chat on WhatsApp'}
              </span>
            </a>
            <a
              href={`tel:${OWNER_PHONE_DISPLAY.replace(/\s+/g, '')}`}
              className="inline-flex items-center justify-center gap-2 w-full px-4 py-2 rounded-lg border border-rule-strong text-ink text-xs font-medium hover:border-lapis transition-colors tabular-nums"
              dir="ltr"
            >
              <Phone className="w-3.5 h-3.5 text-lapis" />
              <span>{OWNER_PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>

        <div className="bg-card border border-rule rounded-2xl p-6 space-y-3">
          <div className="inline-flex items-center gap-2 text-sm font-bold text-ink">
            <Mail className="w-4 h-4 text-lapis" />
            <span>{lang === 'ar' ? 'البريد الإلكتروني الرسمي' : 'Official Email'}</span>
          </div>
          <p className="text-xs leading-relaxed text-ink-muted">
            {lang === 'ar'
              ? 'لاستفسارات الخصوصية، طلبات حذف البيانات، استلام النسخة عبر البريد، أو مراجعة طلبات الاسترجاع.'
              : 'For privacy inquiries, data deletion requests, receiving your copy via email, or refund support requests.'}
          </p>
          <div className="space-y-2 pt-1">
            <a
              href={mailtoHref}
              className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-lapis text-white text-xs sm:text-sm font-medium hover:bg-lapis-hover transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>{lang === 'ar' ? 'إرسال بريد إلكتروني' : 'Send an Email'}</span>
            </a>
            <div
              className="text-center text-xs font-medium text-ink-muted py-2 rounded-lg border border-rule bg-surface/60"
              dir="ltr"
            >
              {OWNER_EMAIL}
            </div>
          </div>
        </div>
      </div>

      <section className="bg-bronze-soft/55 border border-bronze/50 rounded-xl p-6 space-y-2.5 text-xs sm:text-sm leading-relaxed">
        <div className="inline-flex items-center gap-2 font-bold text-ink">
          <Clock className="w-4 h-4 text-bronze" />
          <span>
            {lang === 'ar'
              ? 'دعم ما بعد الشراء وضمان 48 ساعة'
              : 'Post-Purchase Support & 48-Hour Guarantee'}
          </span>
        </div>
        <p className="text-ink-muted">
          {lang === 'ar'
            ? 'لا تُسلَّم النسخة الكاملة من الكتاب إلا بعد التواصل وتأكيد الدفع (10 دولار). وفي حال واجهتك مشكلة تقنية في التحميل أو التوليد أو وصلك الكتاب ناقصاً أو غير واضح، تواصل معنا خلال 48 ساعة من الشراء وسنعيد توليده وإرساله كاملاً أو نعيد المبلغ إذا لم تُحلّ المشكلة.'
            : 'Full copies of the book are delivered only after contacting us and confirming payment ($10 USD). If you encounter any technical problem downloading or generating your book, or if it arrives incomplete or unclear, contact us within 48 hours of purchase and we will regenerate and resend it completely or issue a refund if unresolved.'}
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-bronze/30 text-xs">
          <button
            type="button"
            onClick={() => onNavigate('refund')}
            className="font-semibold text-lapis hover:underline cursor-pointer"
          >
            {REFUND_POLICY_COPY.readLinkLabel[lang]}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('privacy')}
            className="font-semibold text-lapis hover:underline cursor-pointer"
          >
            {lang === 'ar' ? 'قراءة سياسة الخصوصية' : 'Read Privacy Policy'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('book')}
            className="text-ink-muted hover:text-ink cursor-pointer"
          >
            {lang === 'ar' ? 'الانتقال إلى بوابة الطلب' : 'Go to Order Gate'}
          </button>
        </div>
      </section>
    </div>
  );
}

