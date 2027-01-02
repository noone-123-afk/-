import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { t } from '../data/uiStrings';
import type { Language, ViewRoute } from '../types/platform';

const HERO_IMG = '/src/assets/images/hero_self_discovery_editorial_1797748896741.jpg';

interface HomeViewProps {
  lang: Language;
  onNavigate: (view: ViewRoute) => void;
}

export function HomeView({ lang, onNavigate }: HomeViewProps) {
  const s = t(lang);
  const DirArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center">
      <section className="w-full max-w-6xl mx-auto px-5 md:px-8 py-6 md:py-8">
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
                onClick={() => onNavigate('demographics')}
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
            <div className="space-y-2 pt-2 border-t border-rule max-w-lg">
              <p className="text-xs leading-relaxed text-ink-subtle">
                {s.disclaimerShort}
              </p>
              <div className="flex flex-wrap items-center gap-3 text-[11px] text-ink-muted">
                <a
                  href="/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('privacy');
                  }}
                  className="hover:text-lapis hover:underline transition-colors cursor-pointer"
                >
                  {lang === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}
                </a>
                <span aria-hidden="true" className="text-rule-strong">·</span>
                <a
                  href="/refund"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('refund');
                  }}
                  className="hover:text-lapis hover:underline transition-colors cursor-pointer"
                >
                  {lang === 'ar' ? 'سياسة الاسترجاع' : 'Refund Policy'}
                </a>
                <span aria-hidden="true" className="text-rule-strong">·</span>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="hover:text-lapis hover:underline transition-colors cursor-pointer"
                >
                  {lang === 'ar' ? 'تواصل معنا' : 'Contact'}
                </a>
              </div>
            </div>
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
      </section>
    </div>
  );
}
