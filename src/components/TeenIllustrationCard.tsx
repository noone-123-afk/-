import type { Language } from '../types/platform.ts';
import {
  TEEN_ILLUSTRATION_META,
  type TeenIllustrationKey,
} from '../utils/teenIllustrations.ts';

interface TeenIllustrationCardProps {
  illustrationKey: TeenIllustrationKey;
  lang: Language;
  compact?: boolean;
  className?: string;
}

function TeenSvgArt({
  illustrationKey,
  label,
  className,
}: {
  illustrationKey: TeenIllustrationKey;
  label: string;
  className?: string;
}) {
  const shared = {
    viewBox: '0 0 260 160',
    role: 'img' as const,
    'aria-label': label,
    className: className ?? 'w-full h-auto block [print-color-adjust:exact] [-webkit-print-color-adjust:exact]',
  };

  switch (illustrationKey) {
    case 'teen_identity_compass':
      return (
        <svg {...shared}>
          <rect width="260" height="160" rx="18" fill="#f3f1e9" />
          <circle cx="130" cy="80" r="56" fill="#e5e9e4" stroke="#1f3a3d" strokeWidth="2" />
          <circle cx="130" cy="80" r="42" fill="#fcfaf3" stroke="#c9a35f" strokeWidth="1.5" strokeDasharray="4 4" />
          <polygon points="130,30 140,80 130,130 120,80" fill="#1f3a3d" />
          <polygon points="130,30 140,80 130,78 120,80" fill="#c8643c" />
          <circle cx="130" cy="80" r="6" fill="#c9a35f" />
          <line x1="76" y1="80" x2="94" y2="80" stroke="#1f3a3d" strokeWidth="2" strokeLinecap="round" />
          <line x1="166" y1="80" x2="184" y2="80" stroke="#1f3a3d" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'teen_body_balance':
      return (
        <svg {...shared}>
          <rect width="260" height="160" rx="18" fill="#eef3f0" />
          <line x1="50" y1="126" x2="210" y2="126" stroke="#1f3a3d" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="130,96 114,126 146,126" fill="#c9a35f" />
          <line x1="66" y1="82" x2="194" y2="82" stroke="#1f3a3d" strokeWidth="3" strokeLinecap="round" />
          <circle cx="80" cy="60" r="20" fill="#1b6b52" fillOpacity="0.2" stroke="#1b6b52" strokeWidth="2" />
          <path d="M72 60c4-8 12-8 16 0-4 8-12 8-16 0z" fill="#1b6b52" />
          <circle cx="180" cy="60" r="20" fill="#c8643c" fillOpacity="0.18" stroke="#c8643c" strokeWidth="2" />
          <path d="M180 49c4 4 8 8 0 18-8-10-4-14 0-18z" fill="#c8643c" />
          <circle cx="130" cy="36" r="10" fill="#c9a35f" fillOpacity="0.5" />
        </svg>
      );
    case 'teen_movement_week':
      return (
        <svg {...shared}>
          <rect width="260" height="160" rx="18" fill="#f3f6f4" />
          <rect x="28" y="34" width="204" height="96" rx="12" fill="#fcfaf3" stroke="#1f3a3d" strokeWidth="1.8" />
          <rect x="28" y="34" width="204" height="22" rx="12" fill="#1f3a3d" />
          <rect x="28" y="46" width="204" height="10" fill="#1f3a3d" />
          <rect x="40" y="70" width="22" height="44" rx="5" fill="#1b6b52" fillOpacity="0.85" />
          <rect x="67" y="84" width="22" height="30" rx="5" fill="#c9a35f" fillOpacity="0.75" />
          <rect x="94" y="72" width="22" height="42" rx="5" fill="#1b6b52" fillOpacity="0.85" />
          <rect x="121" y="96" width="22" height="18" rx="5" fill="#d9dfd9" />
          <rect x="148" y="76" width="22" height="38" rx="5" fill="#1f3a3d" fillOpacity="0.85" />
          <rect x="175" y="82" width="22" height="32" rx="5" fill="#c9a35f" fillOpacity="0.75" />
          <rect x="202" y="96" width="18" height="18" rx="5" fill="#d9dfd9" />
        </svg>
      );
    case 'teen_digital_detox':
      return (
        <svg {...shared}>
          <rect width="260" height="160" rx="18" fill="#f6f1ea" />
          <rect x="96" y="24" width="68" height="112" rx="12" fill="#1f3a3d" />
          <rect x="103" y="36" width="54" height="82" rx="6" fill="#fcfaf3" />
          <circle cx="130" cy="127" r="4" fill="#c9a35f" />
          <path d="M116 66l28 28M144 66l-28 28" stroke="#c8643c" strokeWidth="3" strokeLinecap="round" opacity="0.25" />
          <path d="M130 56c12 0 20 8 20 20s-8 20-20 20-20-8-20-20 8-20 20-20z" fill="#1b6b52" fillOpacity="0.18" stroke="#1b6b52" strokeWidth="2" />
          <path d="M122 76l6 6 12-13" fill="none" stroke="#1b6b52" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="56" cy="56" r="16" fill="#c9a35f" fillOpacity="0.25" />
          <circle cx="204" cy="108" r="18" fill="#1b6b52" fillOpacity="0.15" />
        </svg>
      );
    case 'teen_acceptance_card':
      return (
        <svg {...shared}>
          <rect width="260" height="160" rx="18" fill="#f6f3ea" />
          <rect x="44" y="28" width="172" height="104" rx="14" fill="#fcfaf3" stroke="#c9a35f" strokeWidth="2" />
          <path d="M130 48c-8-10-22-4-22 8 0 11 14 20 22 28 8-8 22-17 22-28 0-12-14-18-22-8z" fill="#c8643c" fillOpacity="0.88" />
          <line x1="72" y1="94" x2="188" y2="94" stroke="#1f3a3d" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
          <line x1="88" y1="108" x2="172" y2="108" stroke="#1b6b52" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />
          <line x1="106" y1="120" x2="154" y2="120" stroke="#c9a35f" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    case 'teen_growth_path':
    default:
      return (
        <svg {...shared}>
          <rect width="260" height="160" rx="18" fill="#eff4f1" />
          <path d="M28 130 C 78 124, 96 90, 134 86 C 170 82, 192 50, 228 38" fill="none" stroke="#1f3a3d" strokeWidth="4" strokeLinecap="round" />
          <circle cx="52" cy="124" r="7" fill="#c9a35f" />
          <circle cx="134" cy="86" r="8" fill="#1b6b52" />
          <circle cx="222" cy="40" r="10" fill="#c8643c" />
          <path d="M222 18l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#c9a35f" />
        </svg>
      );
  }
}

export function TeenIllustrationCard({
  illustrationKey,
  lang,
  compact = false,
  className = '',
}: TeenIllustrationCardProps) {
  const meta = TEEN_ILLUSTRATION_META[illustrationKey];
  return (
    <figure
      className={`rounded-2xl border border-[#1f3a3d]/15 bg-[#fcfaf3] overflow-hidden break-inside-avoid print-avoid-break [print-color-adjust:exact] [-webkit-print-color-adjust:exact] ${
        compact ? 'p-2.5' : 'p-3.5'
      } ${className}`}
    >
      <div className={compact ? 'max-w-[200px] mx-auto' : 'max-w-[260px] mx-auto'}>
        <TeenSvgArt illustrationKey={illustrationKey} label={meta.title[lang]} />
      </div>
      <figcaption className="mt-2 text-center">
        <div className="text-[11px] font-bold text-[#1f3a3d]">{meta.title[lang]}</div>
        {!compact && (
          <div className="text-[10.5px] text-[#5c6564] leading-snug mt-0.5">
            {meta.caption[lang]}
          </div>
        )}
      </figcaption>
    </figure>
  );
}
