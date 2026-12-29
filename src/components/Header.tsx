import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Language, ViewRoute } from '../types/platform';
import { t } from '../data/uiStrings';

interface HeaderProps {
  lang: Language;
  activeView: ViewRoute;
  onNavigate: (view: ViewRoute) => void;
  onToggleLang: () => void;
}

const BRAND_LOGO_URL =
  '/assets/aistudio/c2f72a4f-8d8a-4dc1-b065-694116b8c717_6a89e507.webp';

export function Header({ lang, activeView, onNavigate, onToggleLang }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const s = t(lang);

  const navItems: { id: ViewRoute; label: string }[] = [
    { id: 'home', label: s.navHome },
    { id: 'assessments', label: s.navAssessments },
    { id: 'journey', label: s.navJourney },
    { id: 'book', label: s.navBook },
  ];

  const handleSelect = (view: ViewRoute) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header className="no-print sticky top-0 z-40 bg-paper/95 backdrop-blur-sm border-b border-rule">
      <div className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand logo emblem + wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer group"
        >
          <span className="w-10 h-10 rounded-lg bg-[#122a31] border border-[#c9a35f]/35 p-1 flex items-center justify-center shrink-0 shadow-xs">
            <img
              src={BRAND_LOGO_URL}
              alt={s.brand}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </span>
          <span className="font-editorial text-2xl font-bold text-ink group-hover:text-lapis transition-colors">
            {s.brand}
          </span>
        </button>

        {/* Zone 2: 4 concise single-line nav links + language switch */}
        <nav className="hidden md:flex items-center gap-7 text-sm">
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`whitespace-nowrap shrink-0 py-1 cursor-pointer transition-colors border-b ${
                  isActive
                    ? 'text-lapis font-semibold border-lapis'
                    : 'text-ink-muted hover:text-ink border-transparent hover:border-rule-strong'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={s.langSwitchLabel}
            className="whitespace-nowrap shrink-0 py-1 text-ink-muted hover:text-lapis cursor-pointer transition-colors font-medium"
          >
            {s.langSwitch}
          </button>
        </nav>

        {/* Zone 3: 1 primary CTA (plus mobile menu button) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('demographics')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-lapis hover:bg-lapis-hover rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {s.primaryCta}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-ink hover:bg-surface transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-rule bg-paper px-5 py-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`block w-full text-start py-2.5 px-2 rounded-md text-sm transition-colors cursor-pointer ${
                activeView === item.id
                  ? 'bg-lapis-soft text-lapis font-semibold'
                  : 'text-ink hover:bg-surface'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 mt-2 border-t border-rule flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onToggleLang}
              className="py-2 px-3 text-sm text-ink-muted hover:text-lapis border border-rule rounded-md cursor-pointer"
            >
              {s.langSwitch}
            </button>
            <button
              type="button"
              onClick={() => handleSelect('demographics')}
              className="flex-1 py-2.5 px-4 text-sm font-medium text-white bg-lapis rounded-md cursor-pointer"
            >
              {s.primaryCta}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
