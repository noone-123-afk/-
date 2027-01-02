import type { Language, ViewRoute } from '../types/platform';
import { t } from '../data/uiStrings';

interface FooterProps {
  lang: Language;
  onNavigate: (view: ViewRoute) => void;
}

const BRAND_LOGO_URL =
  '/assets/aistudio/c2f72a4f-8d8a-4dc1-b065-694116b8c717_6a89e507.webp';

export function Footer({ lang, onNavigate }: FooterProps) {
  const s = t(lang);
  return (
    <footer className="no-print relative z-10 border-t border-rule bg-surface/85 backdrop-blur-[1px] mt-20">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-12 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3.5">
            <span className="w-12 h-12 rounded-xl bg-[#122a31] border border-[#c9a35f]/35 p-1.5 flex items-center justify-center shrink-0">
              <img
                src={BRAND_LOGO_URL}
                alt={s.brand}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </span>
            <div className="space-y-0.5">
              <div className="font-editorial text-xl font-bold text-ink">{s.brand}</div>
              <p className="text-xs text-ink-muted">
                {lang === 'ar'
                  ? 'منصة استكشافية وتثقيفية ثنائية اللغة · 9 فصول · كتاب شخصي من 200 صفحة'
                  : 'Bilingual exploratory & psychoeducational platform · 9 chapters · 200-page book'}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-sm text-ink-muted">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-ink transition-colors whitespace-nowrap cursor-pointer"
            >
              {s.navHome}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('assessments')}
              className="hover:text-ink transition-colors whitespace-nowrap cursor-pointer"
            >
              {s.navAssessments}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('journey')}
              className="hover:text-ink transition-colors whitespace-nowrap cursor-pointer"
            >
              {s.navJourney}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('book')}
              className="hover:text-ink transition-colors whitespace-nowrap cursor-pointer"
            >
              {s.navBook}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="hover:text-ink transition-colors whitespace-nowrap cursor-pointer"
            >
              {lang === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('refund')}
              className="hover:text-ink transition-colors whitespace-nowrap cursor-pointer"
            >
              {lang === 'ar' ? 'سياسة الاسترجاع' : 'Refund Policy'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hover:text-ink transition-colors whitespace-nowrap cursor-pointer"
            >
              {lang === 'ar' ? 'تواصل معنا' : 'Contact'}
            </button>
          </div>
        </div>
        <div className="pt-5 border-t border-rule text-xs leading-relaxed text-ink-muted max-w-4xl">
          {s.footerDisclaimer}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-ink-subtle">
          <span>
            {lang === 'ar'
              ? '© اكتشف ذاتك — بياناتك محفوظة محلياً في متصفحك فقط · الكتاب الكامل (200 صفحة): 10 دولار.'
              : '© Discover Yourself — Reflections stay local in your browser · Full 200-page book: $10 USD.'}
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://wa.me/962770795947"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lapis hover:underline tabular-nums inline-flex items-center gap-1"
            >
              <span>{lang === 'ar' ? 'واتساب:' : 'WhatsApp:'}</span>
              <span dir="ltr">+962 77 079 5947</span>
            </a>
            <span aria-hidden="true" className="text-rule-strong">·</span>
            <a
              href="mailto:one497303@gmail.com"
              className="text-lapis hover:underline"
              dir="ltr"
            >
              one497303@gmail.com
            </a>
            <span aria-hidden="true" className="text-rule-strong">·</span>
            <button
              type="button"
              onClick={() => onNavigate('owner')}
              className="text-ink-muted hover:text-ink transition-colors cursor-pointer"
            >
              {lang === 'ar' ? 'بوابة المالك' : 'Owner Portal'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
