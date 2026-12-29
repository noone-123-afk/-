import type { Language } from '../types/platform.ts';

export type YouthAdultIllustrationKey =
  | 'youth_career_compass'
  | 'youth_boundaries_balance'
  | 'youth_resilience_steps'
  | 'youth_digital_safety';

/**
 * 100% offline-safe editorial inline `<svg>` illustrations matching the platform palette
 * (#1f3a3d petroleum teal, #b88b4a matte gold, #f7f5f0 ivory, #1b6b52 sage).
 * Zero external network references.
 */
export function renderYouthAdultIllustrationSvg(
  key: YouthAdultIllustrationKey,
  lang: Language,
  className = '',
): string {
  const safeClass = className.replace(/"/g, '&quot;');
  const titles: Record<YouthAdultIllustrationKey, { ar: string; en: string }> = {
    youth_career_compass: {
      ar: 'بوصلة المسار المهني والاستقلال التدريجي',
      en: 'Career Path & Gradual Autonomy Compass',
    },
    youth_boundaries_balance: {
      ar: 'توازن العلاقات والحدود الرقمية والمهنية',
      en: 'Healthy Boundaries & Digital Balance',
    },
    youth_resilience_steps: {
      ar: 'خطوات المرونة والقرار الهادئ',
      en: 'Resilience & Grounded Decision Steps',
    },
    youth_digital_safety: {
      ar: 'بطاقة الأمان ضد التنمر الجامعي أو المهني أو الرقمي',
      en: 'Campus, Workplace & Digital Safety Card',
    },
  };
  const label = titles[key][lang];
  const cls = safeClass ? ` class="${safeClass}"` : '';

  if (key === 'youth_career_compass') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 150" role="img" aria-label="${label}"${cls} style="width:100%;height:auto;display:block;border-radius:10px;background:#f7f5f0;border:1px solid #d8e0dc;">
  <rect x="8" y="8" width="244" height="134" rx="8" fill="#ffffff" stroke="#e2ddd2" stroke-width="1"/>
  <circle cx="130" cy="70" r="44" fill="#f4f7f5" stroke="#1f3a3d" stroke-width="2"/>
  <circle cx="130" cy="70" r="34" fill="none" stroke="#b88b4a" stroke-width="1.2" stroke-dasharray="4 3"/>
  <polygon points="130,32 138,70 130,64 122,70" fill="#1f3a3d"/>
  <polygon points="130,108 138,70 130,76 122,70" fill="#b88b4a"/>
  <circle cx="130" cy="70" r="5" fill="#1b6b52"/>
  <line x1="28" y1="126" x2="232" y2="126" stroke="#e2ddd2" stroke-width="1.5"/>
  <circle cx="65" cy="126" r="4" fill="#1b6b52"/>
  <circle cx="130" cy="126" r="4" fill="#b88b4a"/>
  <circle cx="195" cy="126" r="4" fill="#1f3a3d"/>
  <text x="130" y="21" text-anchor="middle" font-size="9" font-weight="700" fill="#1f3a3d">${lang === 'ar' ? 'مسارك المستقل' : 'YOUR PATH'}</text>
</svg>`;
  }

  if (key === 'youth_boundaries_balance') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 150" role="img" aria-label="${label}"${cls} style="width:100%;height:auto;display:block;border-radius:10px;background:#f7f5f0;border:1px solid #d8e0dc;">
  <rect x="8" y="8" width="244" height="134" rx="8" fill="#ffffff" stroke="#e2ddd2" stroke-width="1"/>
  <circle cx="98" cy="72" r="36" fill="#f4f7f5" stroke="#1f3a3d" stroke-width="2"/>
  <circle cx="162" cy="72" r="36" fill="#fbf4e6" stroke="#b88b4a" stroke-width="2" fill-opacity="0.78"/>
  <path d="M130 43 A36 36 0 0 1 130 101 A36 36 0 0 1 130 43 Z" fill="#1b6b52" fill-opacity="0.22" stroke="#1b6b52" stroke-width="1.5"/>
  <circle cx="130" cy="72" r="6" fill="#1b6b52"/>
  <text x="80" y="75" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1f3a3d">${lang === 'ar' ? 'الذات' : 'SELF'}</text>
  <text x="180" y="75" text-anchor="middle" font-size="8.5" font-weight="700" fill="#7a5211">${lang === 'ar' ? 'البيئة' : 'OTHERS'}</text>
  <text x="130" y="128" text-anchor="middle" font-size="9" font-weight="700" fill="#1b6b52">${lang === 'ar' ? 'حدود واضحة وتواصل متوازن' : 'CLEAR BOUNDARIES & RESPECT'}</text>
</svg>`;
  }

  if (key === 'youth_resilience_steps') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 150" role="img" aria-label="${label}"${cls} style="width:100%;height:auto;display:block;border-radius:10px;background:#f7f5f0;border:1px solid #d8e0dc;">
  <rect x="8" y="8" width="244" height="134" rx="8" fill="#ffffff" stroke="#e2ddd2" stroke-width="1"/>
  <rect x="34" y="96" width="44" height="24" rx="4" fill="#d8e0dc"/>
  <rect x="84" y="76" width="44" height="44" rx="4" fill="#b88b4a" fill-opacity="0.65"/>
  <rect x="134" y="56" width="44" height="64" rx="4" fill="#1b6b52" fill-opacity="0.78"/>
  <rect x="184" y="36" width="44" height="84" rx="4" fill="#1f3a3d"/>
  <path d="M56 88 Q106 58 156 44 T214 26" fill="none" stroke="#b88b4a" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="214" cy="26" r="4.5" fill="#b88b4a"/>
  <text x="130" y="134" text-anchor="middle" font-size="9" font-weight="700" fill="#1f3a3d">${lang === 'ar' ? 'المرونة والقرارات الأولى' : 'RESILIENCE & DECISIONS'}</text>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 150" role="img" aria-label="${label}"${cls} style="width:100%;height:auto;display:block;border-radius:10px;background:#fcf3f4;border:1px solid #d9b2b8;">
  <rect x="8" y="8" width="244" height="134" rx="8" fill="#ffffff" stroke="#e6c8cd" stroke-width="1"/>
  <path d="M130 24 L170 40 V74 C170 98 151 114 130 122 C109 114 90 98 90 74 V40 Z" fill="#fcf3f4" stroke="#8e3b46" stroke-width="2"/>
  <path d="M116 74 L126 84 L146 62" fill="none" stroke="#1b6b52" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="130" y="136" text-anchor="middle" font-size="8.8" font-weight="700" fill="#6e2731">${lang === 'ar' ? 'الأمان الجامعي والمهني والرقمي' : 'CAMPUS & WORKPLACE SAFETY'}</text>
</svg>`;
}
