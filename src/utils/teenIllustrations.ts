import type { BilingualText, Language } from '../types/platform.ts';

export type TeenIllustrationKey =
  | 'teen_identity_compass'
  | 'teen_body_balance'
  | 'teen_movement_week'
  | 'teen_digital_detox'
  | 'teen_acceptance_card'
  | 'teen_growth_path';

export interface TeenIllustrationMeta {
  title: BilingualText;
  caption: BilingualText;
}

export const TEEN_ILLUSTRATION_META: Record<TeenIllustrationKey, TeenIllustrationMeta> = {
  teen_identity_compass: {
    title: { ar: 'بوصلة الهوية والاستقلال', en: 'Identity & Autonomy Compass' },
    caption: { ar: 'قيمك الخاصة توجه خطوتك القادمة بهدوء', en: 'Your own values calmly guide your next step' },
  },
  teen_body_balance: {
    title: { ar: 'توازن الجسد والنمو', en: 'Body & Growth Balance' },
    caption: { ar: 'كل إيقاع نمو طبيعي ومشروع تماماً', en: 'Every healthy growth pace belongs naturally' },
  },
  teen_movement_week: {
    title: { ar: 'جدول الحركة الأسبوعي', en: 'Weekly Movement Rhythm' },
    caption: { ar: 'خطوات صغيرة ممتعة مع راحة حقيقية', en: 'Enjoyable steps balanced with real rest' },
  },
  teen_digital_detox: {
    title: { ar: 'الهدوء الرقمي والمقارنة', en: 'Calm Digital Boundaries' },
    caption: { ar: 'الواقع أوسع من أي مرشّح أو شاشة', en: 'Real life is wider than any filter or feed' },
  },
  teen_acceptance_card: {
    title: { ar: 'بطاقة التقبّل الكامل', en: 'Full Acceptance Card' },
    caption: { ar: 'قيمتك أعمق من الملامح العابرة', en: 'Your worth runs deeper than passing details' },
  },
  teen_growth_path: {
    title: { ar: 'مسار المستقبل الواعي', en: 'Conscious Growth Path' },
    caption: { ar: 'تعلّم وتجرّب وتقدّم على إيقاعك', en: 'Learn, practice, and progress at your pace' },
  },
};

function getInnerSvg(key: TeenIllustrationKey): string {
  switch (key) {
    case 'teen_identity_compass':
      return `<rect width="260" height="160" rx="18" fill="#f3f1e9"/>
        <circle cx="130" cy="80" r="56" fill="#e5e9e4" stroke="#1f3a3d" stroke-width="2"/>
        <circle cx="130" cy="80" r="42" fill="#fcfaf3" stroke="#c9a35f" stroke-width="1.5" stroke-dasharray="4 4"/>
        <polygon points="130,30 140,80 130,130 120,80" fill="#1f3a3d"/>
        <polygon points="130,30 140,80 130,78 120,80" fill="#c8643c"/>
        <circle cx="130" cy="80" r="6" fill="#c9a35f"/>
        <line x1="76" y1="80" x2="94" y2="80" stroke="#1f3a3d" stroke-width="2" stroke-linecap="round"/>
        <line x1="166" y1="80" x2="184" y2="80" stroke="#1f3a3d" stroke-width="2" stroke-linecap="round"/>`;
    case 'teen_body_balance':
      return `<rect width="260" height="160" rx="18" fill="#eef3f0"/>
        <line x1="50" y1="126" x2="210" y2="126" stroke="#1f3a3d" stroke-width="2.5" stroke-linecap="round"/>
        <polygon points="130,96 114,126 146,126" fill="#c9a35f"/>
        <line x1="66" y1="82" x2="194" y2="82" stroke="#1f3a3d" stroke-width="3" stroke-linecap="round"/>
        <circle cx="80" cy="60" r="20" fill="#1b6b52" fill-opacity="0.2" stroke="#1b6b52" stroke-width="2"/>
        <path d="M72 60c4-8 12-8 16 0-4 8-12 8-16 0z" fill="#1b6b52"/>
        <circle cx="180" cy="60" r="20" fill="#c8643c" fill-opacity="0.18" stroke="#c8643c" stroke-width="2"/>
        <path d="M180 49c4 4 8 8 0 18-8-10-4-14 0-18z" fill="#c8643c"/>
        <circle cx="130" cy="36" r="10" fill="#c9a35f" fill-opacity="0.5"/>`;
    case 'teen_movement_week':
      return `<rect width="260" height="160" rx="18" fill="#f3f6f4"/>
        <rect x="28" y="34" width="204" height="96" rx="12" fill="#fcfaf3" stroke="#1f3a3d" stroke-width="1.8"/>
        <rect x="28" y="34" width="204" height="22" rx="12" fill="#1f3a3d"/>
        <rect x="28" y="46" width="204" height="10" fill="#1f3a3d"/>
        <g>
          <rect x="40" y="70" width="22" height="44" rx="5" fill="#1b6b52" fill-opacity="0.85"/>
          <rect x="67" y="84" width="22" height="30" rx="5" fill="#c9a35f" fill-opacity="0.75"/>
          <rect x="94" y="72" width="22" height="42" rx="5" fill="#1b6b52" fill-opacity="0.85"/>
          <rect x="121" y="96" width="22" height="18" rx="5" fill="#d9dfd9"/>
          <rect x="148" y="76" width="22" height="38" rx="5" fill="#1f3a3d" fill-opacity="0.85"/>
          <rect x="175" y="82" width="22" height="32" rx="5" fill="#c9a35f" fill-opacity="0.75"/>
          <rect x="202" y="96" width="18" height="18" rx="5" fill="#d9dfd9"/>
        </g>`;
    case 'teen_digital_detox':
      return `<rect width="260" height="160" rx="18" fill="#f6f1ea"/>
        <rect x="96" y="24" width="68" height="112" rx="12" fill="#1f3a3d"/>
        <rect x="103" y="36" width="54" height="82" rx="6" fill="#fcfaf3"/>
        <circle cx="130" cy="127" r="4" fill="#c9a35f"/>
        <path d="M116 66l28 28M144 66l-28 28" stroke="#c8643c" stroke-width="3" stroke-linecap="round" opacity="0.25"/>
        <path d="M130 56c12 0 20 8 20 20s-8 20-20 20-20-8-20-20 8-20 20-20z" fill="#1b6b52" fill-opacity="0.18" stroke="#1b6b52" stroke-width="2"/>
        <path d="M122 76l6 6 12-13" fill="none" stroke="#1b6b52" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="56" cy="56" r="16" fill="#c9a35f" fill-opacity="0.25"/>
        <circle cx="204" cy="108" r="18" fill="#1b6b52" fill-opacity="0.15"/>`;
    case 'teen_acceptance_card':
      return `<rect width="260" height="160" rx="18" fill="#f6f3ea"/>
        <rect x="44" y="28" width="172" height="104" rx="14" fill="#fcfaf3" stroke="#c9a35f" stroke-width="2"/>
        <path d="M130 48c-8-10-22-4-22 8 0 11 14 20 22 28 8-8 22-17 22-28 0-12-14-18-22-8z" fill="#c8643c" fill-opacity="0.88"/>
        <line x1="72" y1="94" x2="188" y2="94" stroke="#1f3a3d" stroke-width="2.5" stroke-linecap="round" opacity="0.5"/>
        <line x1="88" y1="108" x2="172" y2="108" stroke="#1b6b52" stroke-width="2.5" stroke-linecap="round" opacity="0.45"/>
        <line x1="106" y1="120" x2="154" y2="120" stroke="#c9a35f" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>`;
    case 'teen_growth_path':
    default:
      return `<rect width="260" height="160" rx="18" fill="#eff4f1"/>
        <path d="M28 130 C 78 124, 96 90, 134 86 C 170 82, 192 50, 228 38" fill="none" stroke="#1f3a3d" stroke-width="4" stroke-linecap="round"/>
        <circle cx="52" cy="124" r="7" fill="#c9a35f"/>
        <circle cx="134" cy="86" r="8" fill="#1b6b52"/>
        <circle cx="222" cy="40" r="10" fill="#c8643c"/>
        <path d="M222 18l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#c9a35f"/>`;
  }
}

export function renderTeenIllustrationSvg(
  key: TeenIllustrationKey,
  lang: Language,
  className = 'w-full h-auto',
): string {
  const label = TEEN_ILLUSTRATION_META[key].title[lang].replace(/"/g, '&quot;');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 160" role="img" aria-label="${label}" class="${className}" style="display:block;max-width:100%;height:auto;print-color-adjust:exact;-webkit-print-color-adjust:exact;">${getInnerSvg(key)}</svg>`;
}
