import type { ChildIllustrationKey } from '../data/childEdition.ts';
import type { BilingualText, Language } from '../types/platform.ts';

function escapeAttr(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export const CHILD_ILLUSTRATION_LABELS: Record<ChildIllustrationKey, BilingualText> = {
  chapter0_mirror: {
    ar: 'رسم توضيحي لمرآة الصدق الصغيرة المحاطة بنجوم لطيفة',
    en: 'Illustration of a friendly little honesty mirror framed by gentle stars',
  },
  compass_star: {
    ar: 'رسم توضيحي لبوصلة المغامرة ذات الألوان الدافئة',
    en: 'Illustration of an adventure compass with warm calm colors',
  },
  feelings_weather: {
    ar: 'رسم توضيحي لشمس مشرقة وغيمة لطيفة وقوس قزح',
    en: 'Illustration of a bright sun, gentle cloud, and rainbow',
  },
  friendship_bridge: {
    ar: 'رسم توضيحي لجسر حجري دافئ يرمز للصداقة والأمان',
    en: 'Illustration of a warm stone bridge representing friendship and safety',
  },
  calm_lantern: {
    ar: 'رسم توضيحي لفانوس مضيء وخطوات صغيرة على طريق هادئ',
    en: 'Illustration of a glowing lantern lighting small steps on a calm path',
  },
  values_garden: {
    ar: 'رسم توضيحي لحديقة زهور طيبة تمثّل القيم الجميلة',
    en: 'Illustration of a blooming kindness garden representing core values',
  },
  safe_home: {
    ar: 'رسم توضيحي لبيت دافئ وتلال هادئة تحت سماء صافية',
    en: 'Illustration of a cozy home and calm hills under a gentle sky',
  },
  mission_badge: {
    ar: 'رسم توضيحي لوسام نجمة المهمة الممتعة',
    en: 'Illustration of a star badge celebrating a completed mini-mission',
  },
  safety_nest: {
    ar: 'رسم توضيحي لعشّ الأمان الدافئ مع بطة صغيرة وقلب مطمئن تحت قمر لطيف',
    en: 'Illustration of a cozy warm safety nest with a little duckling, heart, and gentle crescent moon',
  },
  safety_corner: {
    ar: 'رسم توضيحي لركن الأمان الدافئ بوسادة ناعمة وكتاب وقنديل وخطوات تنفّس البالون',
    en: 'Illustration of a cozy safety corner with a soft pillow, storybook, warm lamp, and calm balloon',
  },
  routine_board: {
    ar: 'رسم توضيحي للوحة روتين اليوم بشمس الصباح وكتاب المدرسة ولعبة العصر وهلال المساء',
    en: 'Illustration of a daily routine board showing morning sun, school book, playtime ball, and bedtime moon',
  },
  calm_plan: {
    ar: 'رسم توضيحي لخطة التغيير الهادئ مع مسار متدرّج ونجمة خطوة بخطوة وقلب مطمئن',
    en: 'Illustration of a calm change plan with stepping stones, a little star, and a steady heart',
  },
  color_mirror: {
    ar: 'رسم توضيحي لمرآة صغيرة لطيفة تعيد ألوان قوس قزح حول قلب سعيد',
    en: 'Illustration of a gentle little mirror reflecting rainbow colors around a happy heart',
  },
  feeling_cards: {
    ar: 'رسم توضيحي لأربع بطاقات مشاعر ملوّنة: فرح وحزن وخوف وحيرة',
    en: 'Illustration of four colorful feeling word cards representing joy, sadness, worry, and wonder',
  },
  little_star: {
    ar: 'رسم توضيحي لنجمة صغيرة مضيئة تبتسم بجوار هلال هادئ في سماء ليلية دافئة',
    en: 'Illustration of a smiling little star shining brightly in its own glow beside a calm crescent moon',
  },
  favorite_map: {
    ar: 'رسم توضيحي لخريطة أشيائي المفضّلة بثلاث دوائر ملوّنة ومسارات لطيفة',
    en: 'Illustration of a favorite things map with three colorful spots connected by playful dotted paths',
  },
  step_ladder: {
    ar: 'رسم توضيحي لسلّم الخطوات الثلاث نحو نجمة ذهبية صغيرة',
    en: 'Illustration of a three-step ladder rising gently toward a cheerful little golden star',
  },
  flying_bird: {
    ar: 'رسم توضيحي لعصفور صغير يتعلّم الطيران فوق تلال خضراء وغيوم بيضاء',
    en: 'Illustration of a little bird learning to fly above soft green hills and gentle clouds',
  },
  friend_circle: {
    ar: 'رسم توضيحي لدائرة الأصدقاء الثلاثة يجمعهم قلب دافئ ومبتسم',
    en: 'Illustration of a circle of three friends connected warmly around a smiling heart',
  },
  sharing_blocks: {
    ar: 'رسم توضيحي لمكعّبات ملوّنة متعاونة تبني قلعة صغيرة مشتركة',
    en: 'Illustration of colorful wooden blocks stacked together into a shared little castle',
  },
  hello_bridge: {
    ar: 'رسم توضيحي لجسر التحية المقوّس فوق نهر هادئ يصل بين قلبين ودودين',
    en: 'Illustration of a gentle arched hello bridge over a calm stream connecting two friendly hearts',
  },
  garden_flower: {
    ar: 'رسم توضيحي لزهرة بنفسجية فريدة تزهر بسعادة وسط حديقة متعاونة ملوّنة',
    en: 'Illustration of a bright unique purple flower blooming happily inside a caring colorful garden',
  },
  calm_volcano: {
    ar: 'رسم توضيحي لبركان صغير يطلق غيوم بخار بيضاء هادئة تحت سماء صافية',
    en: 'Illustration of a friendly little volcano puffing soft white calm steam into a bright sky',
  },
  weather_gauge: {
    ar: 'رسم توضيحي لمقياس الطقس الداخلي بثلاث درجات: شمس هادئة وغيوم لطيفة ومطر عابر',
    en: 'Illustration of an inner weather gauge showing sunny green, cloudy yellow, and stormy red pause levels',
  },
  star_jar: {
    ar: 'رسم توضيحي لجرة زجاجية دافئة تحفظ ثلاث نجوم ذهبية لامعة من يوم سعيد',
    en: 'Illustration of a warm glass jar holding three glowing golden gratitude stars',
  },
  river_pebble: {
    ar: 'رسم توضيحي لحصاة لامعة في قاع نهر هادئ تضيئها شمس الصباح',
    en: 'Illustration of a shimmering smooth pebble resting in a calm sunlit river',
  },
  listening_ears: {
    ar: 'رسم توضيحي لأذنين مصغيتين حول قلب دافئ وموجات حديث هادئة',
    en: 'Illustration of gentle listening waves welcoming a calm story around a caring heart',
  },
  shared_branch: {
    ar: 'رسم توضيحي لعصفورين صغيرين يتشاركان غصناً دافئاً بأمان وتعاون',
    en: 'Illustration of two little birds sharing a sturdy sunny branch in warm kindness',
  },
  bend_tree: {
    ar: 'رسم توضيحي لشجرة مرنة تنحني بلطف مع نسمة هواء وجذورها ثابتة وآمنة',
    en: 'Illustration of a flexible tree bending softly in the breeze with deep steady roots',
  },
  rain_sprout: {
    ar: 'رسم توضيحي لشتلة خضراء تنمو بفرح بعد قطرات مطر لطيفة تحت قوس شمس',
    en: 'Illustration of a little green sprout blooming stronger after gentle raindrops under warm sun',
  },
  treasure_map: {
    ar: 'رسم توضيحي لخريطة كنز أسبوعي بثلاث نقاط ذهبية وبوصلة صغيرة',
    en: 'Illustration of a weekly treasure map with three bright stops and a tiny compass',
  },
  memory_pebbles: {
    ar: 'رسم توضيحي لحصوات ذكريات ملوّنة مرتّبة على شكل بوصلة لطيفة للغد',
    en: 'Illustration of colorful smooth memory pebbles arranged into a gentle compass for tomorrow',
  },
  pocket_map: {
    ar: 'رسم توضيحي لخريطة صغيرة مطويّة بعناية مع نجمة ذهبية وقلب مطمئن',
    en: 'Illustration of a neat folded pocket map stamped with a golden star and calm heart',
  },
  safety_pact: {
    ar: 'رسم توضيحي لبطاقة ميثاق الأمان واللطف بوسام ذهبي وثلاث علامات صح',
    en: 'Illustration of a warm safety and kindness pact card with a golden badge and three checkmarks',
  },
  shield_heart: {
    ar: 'رسم توضيحي لدرع أمان لطيف يحتضن قلباً دافئاً ونجوماً مطمئنة',
    en: 'Illustration of a calm sturdy safety shield holding a warm heart and stars',
  },
  helping_hands: {
    ar: 'رسم توضيحي لشبكة أيادٍ دافئة ودائرة دعم متعاونة تحمي الجميع بأمان',
    en: 'Illustration of a caring support circle representing trusted adults and helpful allies',
  },
};

export function getChildIllustrationAlt(
  key: ChildIllustrationKey,
  lang: Language,
): string {
  return CHILD_ILLUSTRATION_LABELS[key][lang];
}

function getInnerSvgMarkup(key: ChildIllustrationKey): string {
  switch (key) {
    case 'chapter0_mirror':
      return `<rect width="260" height="150" rx="14" fill="#fbf9f5"/>
        <circle cx="48" cy="36" r="10" fill="#c9a35f" opacity="0.32"/>
        <circle cx="212" cy="116" r="14" fill="#1b6b52" opacity="0.16"/>
        <rect x="86" y="18" width="88" height="106" rx="44" fill="#e6f0ef" stroke="#c9a35f" stroke-width="6"/>
        <ellipse cx="130" cy="71" rx="34" ry="43" fill="#ffffff" stroke="#1f3a3d" stroke-width="2"/>
        <circle cx="117" cy="64" r="3.5" fill="#1f3a3d"/>
        <circle cx="143" cy="64" r="3.5" fill="#1f3a3d"/>
        <path d="M114 80 Q130 94 146 80" fill="none" stroke="#c8643c" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M108 124 L152 124 L144 136 L116 136 Z" fill="#1f3a3d"/>
        <polygon points="58,68 61,76 69,76 63,81 65,89 58,84 51,89 53,81 47,76 55,76" fill="#c9a35f"/>
        <polygon points="202,42 204,48 210,48 205,52 207,58 202,54 197,58 199,52 194,48 200,48" fill="#c8643c"/>`;
    case 'compass_star':
      return `<rect width="260" height="150" rx="14" fill="#fbf9f5"/>
        <circle cx="130" cy="75" r="56" fill="#eaf1f1" stroke="#1f3a3d" stroke-width="3"/>
        <circle cx="130" cy="75" r="46" fill="#ffffff" stroke="#c9a35f" stroke-width="2" stroke-dasharray="4 4"/>
        <polygon points="130,26 142,75 130,124 118,75" fill="#1f3a3d"/>
        <polygon points="81,75 130,63 179,75 130,87" fill="#c8643c"/>
        <polygon points="130,36 137,75 130,114 123,75" fill="#c9a35f"/>
        <circle cx="130" cy="75" r="8" fill="#fbf9f5" stroke="#1f3a3d" stroke-width="2.5"/>
        <circle cx="44" cy="40" r="6" fill="#c9a35f"/>
        <circle cx="218" cy="44" r="5" fill="#1b6b52"/>
        <circle cx="48" cy="112" r="5" fill="#c8643c" opacity="0.7"/>
        <circle cx="212" cy="108" r="7" fill="#c9a35f" opacity="0.65"/>`;
    case 'feelings_weather':
      return `<rect width="260" height="150" rx="14" fill="#fbf9f5"/>
        <path d="M56 122 A74 74 0 0 1 204 122" fill="none" stroke="#c8643c" stroke-width="10" stroke-linecap="round"/>
        <path d="M70 122 A60 60 0 0 1 190 122" fill="none" stroke="#c9a35f" stroke-width="10" stroke-linecap="round"/>
        <path d="M84 122 A46 46 0 0 1 176 122" fill="none" stroke="#1b6b52" stroke-width="10" stroke-linecap="round"/>
        <circle cx="182" cy="48" r="22" fill="#c9a35f"/>
        <circle cx="182" cy="48" r="29" fill="none" stroke="#c9a35f" stroke-width="2" stroke-dasharray="5 5"/>
        <path d="M54 96 C54 83 66 74 79 77 C84 65 98 59 112 64 C124 68 131 80 129 92 C136 94 140 100 139 107 C138 114 132 119 124 119 L68 119 C59 119 52 110 54 96 Z" fill="#ffffff" stroke="#1f3a3d" stroke-width="2.5"/>
        <circle cx="88" cy="96" r="2.8" fill="#1f3a3d"/>
        <circle cx="108" cy="96" r="2.8" fill="#1f3a3d"/>
        <path d="M92 104 Q98 110 104 104" fill="none" stroke="#1f3a3d" stroke-width="2.4" stroke-linecap="round"/>`;
    case 'friendship_bridge':
      return `<rect width="260" height="150" rx="14" fill="#fbf9f5"/>
        <path d="M0 112 Q70 100 130 114 T260 110 L260 150 L0 150 Z" fill="#6b9ca2" opacity="0.45"/>
        <path d="M0 126 Q75 116 130 128 T260 124 L260 150 L0 150 Z" fill="#1f3a3d" opacity="0.24"/>
        <path d="M36 112 Q130 42 224 112" fill="none" stroke="#c9a35f" stroke-width="14" stroke-linecap="round"/>
        <path d="M36 112 Q130 42 224 112" fill="none" stroke="#1f3a3d" stroke-width="2" stroke-dasharray="10 8"/>
        <circle cx="96" cy="56" r="10" fill="#c8643c"/>
        <rect x="88" y="67" width="16" height="16" rx="5" fill="#1f3a3d"/>
        <circle cx="164" cy="56" r="10" fill="#1b6b52"/>
        <rect x="156" y="67" width="16" height="16" rx="5" fill="#c9a35f"/>
        <path d="M124 44 C124 38 130 38 130 43 C130 38 136 38 136 44 C136 50 130 54 130 54 C130 54 124 50 124 44 Z" fill="#c8643c"/>`;
    case 'calm_lantern':
      return `<rect width="260" height="150" rx="14" fill="#1f3a3d"/>
        <circle cx="130" cy="72" r="52" fill="#c9a35f" opacity="0.16"/>
        <circle cx="130" cy="72" r="34" fill="#c9a35f" opacity="0.28"/>
        <path d="M114 34 L146 34 L142 42 L118 42 Z" fill="#c9a35f"/>
        <path d="M122 34 C122 21 138 21 138 34" fill="none" stroke="#c9a35f" stroke-width="3"/>
        <rect x="108" y="42" width="44" height="58" rx="12" fill="#fbf9f5" stroke="#c9a35f" stroke-width="3"/>
        <path d="M130 58 C136 66 136 78 130 82 C124 78 124 66 130 58 Z" fill="#c8643c"/>
        <path d="M110 100 L150 100 L146 108 L114 108 Z" fill="#c9a35f"/>
        <ellipse cx="90" cy="126" rx="14" ry="5" fill="#fbf9f5" opacity="0.45"/>
        <ellipse cx="130" cy="132" rx="16" ry="5" fill="#c9a35f" opacity="0.65"/>
        <ellipse cx="170" cy="126" rx="14" ry="5" fill="#fbf9f5" opacity="0.45"/>
        <circle cx="52" cy="36" r="3" fill="#fbf9f5"/>
        <circle cx="206" cy="48" r="2.8" fill="#c9a35f"/>
        <circle cx="196" cy="28" r="2" fill="#fbf9f5"/>`;
    case 'values_garden':
      return `<rect width="260" height="150" rx="14" fill="#fbf9f5"/>
        <path d="M0 116 Q130 98 260 116 L260 150 L0 150 Z" fill="#1b6b52" opacity="0.24"/>
        <line x1="76" y1="120" x2="76" y2="70" stroke="#1b6b52" stroke-width="4" stroke-linecap="round"/>
        <line x1="130" y1="120" x2="130" y2="54" stroke="#1b6b52" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="184" y1="120" x2="184" y2="72" stroke="#1b6b52" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="64" cy="100" rx="12" ry="6" transform="rotate(-25 64 100)" fill="#1b6b52"/>
        <ellipse cx="144" cy="96" rx="12" ry="6" transform="rotate(25 144 96)" fill="#1b6b52"/>
        <circle cx="76" cy="64" r="14" fill="#c9a35f"/>
        <circle cx="76" cy="64" r="6" fill="#fbf9f5"/>
        <circle cx="130" cy="48" r="18" fill="#c8643c"/>
        <circle cx="130" cy="48" r="7.5" fill="#c9a35f"/>
        <circle cx="184" cy="66" r="14" fill="#1f3a3d"/>
        <circle cx="184" cy="66" r="6" fill="#c9a35f"/>
        <circle cx="48" cy="36" r="8" fill="#c9a35f" opacity="0.4"/>
        <circle cx="218" cy="34" r="6" fill="#c8643c" opacity="0.35"/>`;
    case 'safe_home':
      return `<rect width="260" height="150" rx="14" fill="#eef4f3"/>
        <circle cx="204" cy="42" r="18" fill="#c9a35f"/>
        <path d="M0 112 Q80 86 156 108 T260 100 L260 150 L0 150 Z" fill="#1b6b52" opacity="0.3"/>
        <path d="M0 124 Q110 104 260 122 L260 150 L0 150 Z" fill="#1f3a3d" opacity="0.16"/>
        <rect x="86" y="72" width="88" height="58" rx="6" fill="#fbf9f5" stroke="#1f3a3d" stroke-width="2.5"/>
        <polygon points="74,76 130,30 186,76" fill="#c8643c" stroke="#1f3a3d" stroke-width="2.5" stroke-linejoin="round"/>
        <rect x="118" y="94" width="24" height="36" rx="12" fill="#1f3a3d"/>
        <rect x="96" y="84" width="14" height="14" rx="3" fill="#c9a35f"/>
        <rect x="150" y="84" width="14" height="14" rx="3" fill="#c9a35f"/>
        <path d="M130 62 C130 57 135 57 135 61 C135 57 140 57 140 62 C140 66 135 69 135 69 C135 69 130 66 130 62 Z" fill="#fbf9f5"/>`;
    case 'safety_nest':
      return `<rect width="260" height="150" rx="14" fill="#fbf9f5"/>
        <circle cx="212" cy="36" r="14" fill="#c9a35f" opacity="0.35"/>
        <path d="M214 23 A13 13 0 1 0 226 43 A10 10 0 1 1 214 23 Z" fill="#c9a35f"/>
        <path d="M0 112 Q70 96 130 112 T260 108 L260 150 L0 150 Z" fill="#e5efe9"/>
        <ellipse cx="130" cy="112" rx="76" ry="20" fill="#c9a35f" opacity="0.85"/>
        <path d="M56 108 Q130 144 204 108 Q186 128 130 130 Q74 128 56 108 Z" fill="#9c7338"/>
        <ellipse cx="114" cy="94" rx="22" ry="18" fill="#1f3a3d"/>
        <circle cx="102" cy="76" r="12" fill="#1f3a3d"/>
        <path d="M90 77 L82 80 L90 83 Z" fill="#c8643c"/>
        <circle cx="99" cy="74" r="2.2" fill="#fbf9f5"/>
        <ellipse cx="148" cy="99" rx="15" ry="12" fill="#f7e5b7" stroke="#c9a35f" stroke-width="2"/>
        <circle cx="142" cy="85" r="8.5" fill="#f7e5b7" stroke="#c9a35f" stroke-width="2"/>
        <path d="M134 86 L128 88 L134 90 Z" fill="#c8643c"/>
        <circle cx="141" cy="84" r="1.6" fill="#1f3a3d"/>
        <path d="M124 44 C124 37 131 37 131 43 C131 37 138 37 138 44 C138 52 131 57 131 57 C131 57 124 52 124 44 Z" fill="#c8643c"/>
        <circle cx="54" cy="40" r="3" fill="#1b6b52" opacity="0.5"/>
        <circle cx="72" cy="28" r="2.5" fill="#c9a35f"/>
        <circle cx="186" cy="54" r="2.5" fill="#c8643c" opacity="0.55"/>`;
    case 'safety_corner':
      return `<rect width="260" height="150" rx="14" fill="#eef5f2"/>
        <path d="M18 118 L242 118 L242 150 L18 150 Z" fill="#d9e7e1"/>
        <rect x="40" y="72" width="76" height="46" rx="18" fill="#c9a35f"/>
        <rect x="52" y="80" width="52" height="30" rx="12" fill="#fbf9f5"/>
        <path d="M124 98 L168 98 L164 118 L128 118 Z" fill="#1f3a3d"/>
        <path d="M130 98 L146 86 L162 98 Z" fill="#c8643c"/>
        <rect x="192" y="72" width="8" height="46" rx="3" fill="#1f3a3d"/>
        <ellipse cx="196" cy="118" rx="16" ry="5" fill="#1f3a3d"/>
        <path d="M174 72 L218 72 L208 46 L184 46 Z" fill="#c9a35f"/>
        <circle cx="196" cy="76" r="6" fill="#fff7dc"/>
        <ellipse cx="82" cy="40" rx="16" ry="20" fill="#c8643c" opacity="0.88"/>
        <path d="M82 60 Q78 72 84 82" fill="none" stroke="#1f3a3d" stroke-width="1.8"/>
        <circle cx="76" cy="33" r="3" fill="#fbf9f5" opacity="0.65"/>
        <ellipse cx="122" cy="34" rx="12" ry="15" fill="#1b6b52" opacity="0.8"/>
        <path d="M122 49 Q124 62 119 72" fill="none" stroke="#1f3a3d" stroke-width="1.6"/>
        <path d="M150 28 Q160 22 170 28" fill="none" stroke="#1b6b52" stroke-width="2" stroke-linecap="round"/>
        <path d="M148 38 Q160 32 172 38" fill="none" stroke="#c9a35f" stroke-width="2" stroke-linecap="round"/>`;
    case 'routine_board':
      return `<rect width="260" height="150" rx="14" fill="#fbf9f5"/>
        <rect x="24" y="20" width="212" height="110" rx="14" fill="#ffffff" stroke="#1f3a3d" stroke-width="2.5"/>
        <rect x="38" y="34" width="40" height="62" rx="8" fill="#fdf1dc" stroke="#c9a35f" stroke-width="2"/>
        <circle cx="58" cy="57" r="10" fill="#c9a35f"/>
        <rect x="48" y="76" width="20" height="5" rx="2.5" fill="#1b6b52"/>
        <rect x="86" y="34" width="40" height="62" rx="8" fill="#e9f2f0" stroke="#1b6b52" stroke-width="2"/>
        <rect x="96" y="48" width="20" height="18" rx="3" fill="#1f3a3d"/>
        <line x1="106" y1="48" x2="106" y2="66" stroke="#fbf9f5" stroke-width="1.8"/>
        <rect x="96" y="76" width="20" height="5" rx="2.5" fill="#c9a35f"/>
        <rect x="134" y="34" width="40" height="62" rx="8" fill="#faeae4" stroke="#c8643c" stroke-width="2"/>
        <circle cx="154" cy="57" r="10" fill="#c8643c"/>
        <path d="M146 57 Q154 50 162 57" fill="none" stroke="#fbf9f5" stroke-width="1.8"/>
        <rect x="144" y="76" width="20" height="5" rx="2.5" fill="#1f3a3d"/>
        <rect x="182" y="34" width="40" height="62" rx="8" fill="#1f3a3d"/>
        <path d="M204 45 A10 10 0 1 0 212 63 A8 8 0 1 1 204 45 Z" fill="#c9a35f"/>
        <rect x="192" y="76" width="20" height="5" rx="2.5" fill="#fbf9f5"/>
        <circle cx="58" cy="112" r="5" fill="#1b6b52"/>
        <circle cx="106" cy="112" r="5" fill="#1b6b52"/>
        <circle cx="154" cy="112" r="5" fill="#c9a35f"/>
        <circle cx="202" cy="112" r="5" fill="#c8643c"/>`;
    case 'calm_plan':
      return `<rect width="260" height="150" rx="14" fill="#eef4f3"/>
        <path d="M28 112 Q92 48 156 88 T232 46" fill="none" stroke="#c9a35f" stroke-width="6" stroke-linecap="round" stroke-dasharray="10 8"/>
        <circle cx="44" cy="98" r="18" fill="#1f3a3d"/>
        <circle cx="44" cy="98" r="9" fill="#fbf9f5"/>
        <circle cx="110" cy="70" r="18" fill="#1b6b52"/>
        <circle cx="110" cy="70" r="8" fill="#c9a35f"/>
        <circle cx="174" cy="84" r="18" fill="#c8643c"/>
        <path d="M167 84 L172 89 L182 78" fill="none" stroke="#fbf9f5" stroke-width="3" stroke-linecap="round"/>
        <polygon points="224,28 228,39 240,40 231,47 234,58 224,52 214,58 217,47 208,40 220,39" fill="#c9a35f"/>
        <rect x="64" y="122" width="132" height="12" rx="6" fill="#1f3a3d" opacity="0.16"/>`;
    case 'color_mirror':
      return `<rect width="260" height="150" rx="14" fill="#fbf9f5"/>
        <path d="M40 120 A90 90 0 0 1 220 120" fill="none" stroke="#c8643c" stroke-width="6" stroke-linecap="round" opacity="0.45"/>
        <path d="M56 120 A74 74 0 0 1 204 120" fill="none" stroke="#c9a35f" stroke-width="6" stroke-linecap="round" opacity="0.55"/>
        <path d="M72 120 A58 58 0 0 1 188 120" fill="none" stroke="#1b6b52" stroke-width="6" stroke-linecap="round" opacity="0.45"/>
        <rect x="90" y="18" width="80" height="106" rx="40" fill="#e6f0ef" stroke="#c9a35f" stroke-width="6"/>
        <ellipse cx="130" cy="71" rx="31" ry="42" fill="#ffffff" stroke="#1f3a3d" stroke-width="2"/>
        <path d="M122 65 C122 57 130 57 130 63 C130 57 138 57 138 65 C138 74 130 80 130 80 C130 80 122 74 122 65 Z" fill="#c8643c"/>
        <path d="M114 91 Q130 101 146 91" fill="none" stroke="#1b6b52" stroke-width="3" stroke-linecap="round"/>
        <rect x="114" y="124" width="32" height="12" rx="4" fill="#1f3a3d"/>`;
    case 'feeling_cards':
      return `<rect width="260" height="150" rx="14" fill="#f7f5f0"/>
        <rect x="16" y="28" width="52" height="94" rx="10" fill="#fdf1dc" stroke="#c9a35f" stroke-width="2.5"/>
        <circle cx="42" cy="60" r="14" fill="#c9a35f"/>
        <circle cx="37" cy="57" r="2" fill="#1f3a3d"/>
        <circle cx="47" cy="57" r="2" fill="#1f3a3d"/>
        <path d="M35 63 Q42 70 49 63" fill="none" stroke="#1f3a3d" stroke-width="2" stroke-linecap="round"/>
        <rect x="28" y="96" width="28" height="6" rx="3" fill="#c9a35f"/>
        <rect x="74" y="20" width="52" height="94" rx="10" fill="#e9f2f0" stroke="#1f3a3d" stroke-width="2.5"/>
        <circle cx="100" cy="52" r="14" fill="#6b9ca2"/>
        <circle cx="95" cy="49" r="2" fill="#fbf9f5"/>
        <circle cx="105" cy="49" r="2" fill="#fbf9f5"/>
        <path d="M93 60 Q100 54 107 60" fill="none" stroke="#fbf9f5" stroke-width="2" stroke-linecap="round"/>
        <rect x="86" y="88" width="28" height="6" rx="3" fill="#1f3a3d"/>
        <rect x="132" y="28" width="52" height="94" rx="10" fill="#faeae4" stroke="#c8643c" stroke-width="2.5"/>
        <circle cx="158" cy="60" r="14" fill="#c8643c"/>
        <circle cx="153" cy="57" r="2" fill="#fbf9f5"/>
        <circle cx="163" cy="57" r="2" fill="#fbf9f5"/>
        <circle cx="158" cy="66" r="3" fill="#fbf9f5"/>
        <rect x="144" y="96" width="28" height="6" rx="3" fill="#c8643c"/>
        <rect x="190" y="20" width="52" height="94" rx="10" fill="#eef5f2" stroke="#1b6b52" stroke-width="2.5"/>
        <circle cx="216" cy="52" r="14" fill="#1b6b52"/>
        <circle cx="211" cy="49" r="2" fill="#fbf9f5"/>
        <circle cx="221" cy="49" r="2" fill="#fbf9f5"/>
        <path d="M210 60 Q216 56 222 61" fill="none" stroke="#fbf9f5" stroke-width="2" stroke-linecap="round"/>
        <rect x="202" y="88" width="28" height="6" rx="3" fill="#1b6b52"/>`;
    case 'little_star':
      return `<rect width="260" height="150" rx="14" fill="#183238"/>
        <circle cx="64" cy="40" r="18" fill="#c9a35f" opacity="0.22"/>
        <path d="M68 25 A15 15 0 1 0 80 48 A12 12 0 1 1 68 25 Z" fill="#e9d8a6"/>
        <circle cx="154" cy="78" r="44" fill="#c9a35f" opacity="0.16"/>
        <polygon points="154,32 167,62 199,65 174,86 182,118 154,101 126,118 134,86 109,65 141,62" fill="#f2c96c" stroke="#fbf9f5" stroke-width="2"/>
        <circle cx="145" cy="74" r="3" fill="#1f3a3d"/>
        <circle cx="163" cy="74" r="3" fill="#1f3a3d"/>
        <path d="M146 84 Q154 91 162 84" fill="none" stroke="#1f3a3d" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="44" cy="108" r="3" fill="#fbf9f5" opacity="0.65"/>
        <circle cx="222" cy="36" r="3.5" fill="#c8643c"/>
        <circle cx="218" cy="112" r="2.8" fill="#fbf9f5" opacity="0.7"/>`;
    case 'favorite_map':
      return `<rect width="260" height="150" rx="14" fill="#fbf9f5"/>
        <rect x="20" y="18" width="220" height="114" rx="14" fill="#ffffff" stroke="#1f3a3d" stroke-width="2.4"/>
        <path d="M64 88 Q112 36 140 76 T204 58" fill="none" stroke="#c9a35f" stroke-width="4" stroke-dasharray="6 6" stroke-linecap="round"/>
        <circle cx="64" cy="88" r="22" fill="#faeae4" stroke="#c8643c" stroke-width="2.5"/>
        <path d="M56 88 C56 81 64 81 64 86 C64 81 72 81 72 88 C72 95 64 100 64 100 C64 100 56 95 56 88 Z" fill="#c8643c"/>
        <circle cx="136" cy="78" r="22" fill="#fdf1dc" stroke="#c9a35f" stroke-width="2.5"/>
        <polygon points="136,63 140,73 151,74 143,81 145,91 136,85 127,91 129,81 121,74 132,73" fill="#c9a35f"/>
        <circle cx="200" cy="60" r="20" fill="#e9f2f0" stroke="#1b6b52" stroke-width="2.5"/>
        <rect x="191" y="51" width="18" height="16" rx="3" fill="#1b6b52"/>
        <line x1="200" y1="51" x2="200" y2="67" stroke="#fbf9f5" stroke-width="1.8"/>`;
    case 'step_ladder':
      return `<rect width="260" height="150" rx="14" fill="#eef5f2"/>
        <path d="M0 124 L260 124 L260 150 L0 150 Z" fill="#d3e3dc"/>
        <rect x="34" y="96" width="58" height="28" rx="6" fill="#1f3a3d"/>
        <rect x="92" y="72" width="58" height="52" rx="6" fill="#1b6b52"/>
        <rect x="150" y="48" width="66" height="76" rx="6" fill="#c9a35f"/>
        <circle cx="63" cy="110" r="7" fill="#fbf9f5"/>
        <circle cx="121" cy="96" r="7" fill="#fbf9f5"/>
        <circle cx="183" cy="80" r="7" fill="#fbf9f5"/>
        <polygon points="183,16 188,27 200,28 191,35 194,46 183,40 172,46 175,35 166,28 178,27" fill="#c8643c"/>
        <path d="M52 84 Q88 52 122 60" fill="none" stroke="#c8643c" stroke-width="2.5" stroke-dasharray="4 4" stroke-linecap="round"/>`;
    case 'flying_bird':
      return `<rect width="260" height="150" rx="14" fill="#eaf3f6"/>
        <circle cx="206" cy="36" r="16" fill="#f2c96c"/>
        <path d="M0 118 Q68 88 136 112 T260 104 L260 150 L0 150 Z" fill="#1b6b52" opacity="0.28"/>
        <path d="M28 54 C28 46 36 42 44 45 C49 38 61 38 66 46 C73 46 78 52 76 59 L32 59 Z" fill="#ffffff"/>
        <path d="M90 88 Q128 58 170 76" fill="none" stroke="#c9a35f" stroke-width="2.5" stroke-dasharray="5 5"/>
        <ellipse cx="136" cy="70" rx="22" ry="15" fill="#1f3a3d"/>
        <circle cx="152" cy="60" r="11" fill="#1f3a3d"/>
        <path d="M162 59 L174 62 L162 66 Z" fill="#c8643c"/>
        <circle cx="155" cy="58" r="2.2" fill="#fbf9f5"/>
        <path d="M128 66 Q112 36 138 46 Q142 58 134 68 Z" fill="#c9a35f"/>
        <path d="M116 74 L98 66 L104 80 Z" fill="#c8643c"/>`;
    case 'friend_circle':
      return `<rect width="260" height="150" rx="14" fill="#fbf9f5"/>
        <circle cx="130" cy="76" r="50" fill="none" stroke="#c9a35f" stroke-width="3" stroke-dasharray="6 5"/>
        <path d="M121 71 C121 63 130 63 130 70 C130 63 139 63 139 71 C139 80 130 86 130 86 C130 86 121 80 121 71 Z" fill="#c8643c"/>
        <circle cx="130" cy="28" r="15" fill="#1b6b52"/>
        <circle cx="125" cy="26" r="2" fill="#fbf9f5"/>
        <circle cx="135" cy="26" r="2" fill="#fbf9f5"/>
        <path d="M124 33 Q130 37 136 33" fill="none" stroke="#fbf9f5" stroke-width="2" stroke-linecap="round"/>
        <circle cx="80" cy="100" r="15" fill="#1f3a3d"/>
        <circle cx="75" cy="98" r="2" fill="#fbf9f5"/>
        <circle cx="85" cy="98" r="2" fill="#fbf9f5"/>
        <path d="M74 105 Q80 109 86 105" fill="none" stroke="#fbf9f5" stroke-width="2" stroke-linecap="round"/>
        <circle cx="180" cy="100" r="15" fill="#c9a35f"/>
        <circle cx="175" cy="98" r="2" fill="#1f3a3d"/>
        <circle cx="185" cy="98" r="2" fill="#1f3a3d"/>
        <path d="M174 105 Q180 109 186 105" fill="none" stroke="#1f3a3d" stroke-width="2" stroke-linecap="round"/>`;
    case 'sharing_blocks':
      return `<rect width="260" height="150" rx="14" fill="#f7f5f0"/>
        <rect x="26" y="120" width="208" height="10" rx="5" fill="#1f3a3d" opacity="0.2"/>
        <rect x="64" y="84" width="44" height="36" rx="5" fill="#1f3a3d"/>
        <rect x="112" y="84" width="44" height="36" rx="5" fill="#c9a35f"/>
        <rect x="160" y="84" width="44" height="36" rx="5" fill="#1b6b52"/>
        <rect x="86" y="48" width="44" height="36" rx="5" fill="#c8643c"/>
        <rect x="134" y="48" width="44" height="36" rx="5" fill="#6b9ca2"/>
        <polygon points="108,48 132,20 156,48" fill="#f2c96c" stroke="#1f3a3d" stroke-width="2"/>
        <circle cx="132" cy="66" r="6" fill="#fbf9f5"/>`;
    case 'hello_bridge':
      return `<rect width="260" height="150" rx="14" fill="#eef4f3"/>
        <path d="M0 112 Q65 98 130 114 T260 108 L260 150 L0 150 Z" fill="#6b9ca2" opacity="0.48"/>
        <path d="M30 114 Q130 34 230 114" fill="none" stroke="#c9a35f" stroke-width="14" stroke-linecap="round"/>
        <path d="M30 114 Q130 34 230 114" fill="none" stroke="#1f3a3d" stroke-width="2.2" stroke-dasharray="8 7"/>
        <circle cx="72" cy="68" r="11" fill="#1f3a3d"/>
        <circle cx="188" cy="68" r="11" fill="#c8643c"/>
        <rect x="102" y="24" width="56" height="24" rx="12" fill="#ffffff" stroke="#1b6b52" stroke-width="2"/>
        <circle cx="118" cy="36" r="3" fill="#1b6b52"/>
        <circle cx="130" cy="36" r="3" fill="#c9a35f"/>
        <circle cx="142" cy="36" r="3" fill="#c8643c"/>`;
    case 'garden_flower':
      return `<rect width="260" height="150" rx="14" fill="#fbf9f5"/>
        <path d="M0 116 Q130 98 260 116 L260 150 L0 150 Z" fill="#1b6b52" opacity="0.24"/>
        <line x1="68" y1="120" x2="68" y2="76" stroke="#1b6b52" stroke-width="4" stroke-linecap="round"/>
        <circle cx="68" cy="68" r="14" fill="#f2c96c"/>
        <circle cx="68" cy="68" r="6" fill="#fbf9f5"/>
        <line x1="192" y1="120" x2="192" y2="76" stroke="#1b6b52" stroke-width="4" stroke-linecap="round"/>
        <circle cx="192" cy="68" r="14" fill="#f2c96c"/>
        <circle cx="192" cy="68" r="6" fill="#fbf9f5"/>
        <line x1="130" y1="122" x2="130" y2="62" stroke="#1b6b52" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="114" cy="98" rx="14" ry="7" transform="rotate(-24 114 98)" fill="#1b6b52"/>
        <ellipse cx="146" cy="98" rx="14" ry="7" transform="rotate(24 146 98)" fill="#1b6b52"/>
        <circle cx="130" cy="40" r="10" fill="#7c5fa3"/>
        <circle cx="148" cy="52" r="10" fill="#7c5fa3"/>
        <circle cx="142" cy="70" r="10" fill="#7c5fa3"/>
        <circle cx="118" cy="70" r="10" fill="#7c5fa3"/>
        <circle cx="112" cy="52" r="10" fill="#7c5fa3"/>
        <circle cx="130" cy="57" r="9" fill="#f2c96c"/>
        <circle cx="182" cy="30" r="5" fill="#c8643c" opacity="0.6"/>
        <circle cx="78" cy="34" r="4" fill="#6b9ca2" opacity="0.7"/>`;
    case 'calm_volcano':
      return `<rect width="260" height="150" rx="14" fill="#eef4f3"/>
        <circle cx="130" cy="36" r="18" fill="#ffffff" stroke="#c9a35f" stroke-width="2"/>
        <circle cx="110" cy="46" r="13" fill="#ffffff" stroke="#c9a35f" stroke-width="1.8"/>
        <circle cx="152" cy="44" r="14" fill="#ffffff" stroke="#c9a35f" stroke-width="1.8"/>
        <path d="M56 130 L108 66 L152 66 L204 130 Z" fill="#1f3a3d"/>
        <path d="M108 66 Q130 78 152 66 L142 82 Q130 74 118 82 Z" fill="#c8643c"/>
        <circle cx="118" cy="100" r="3" fill="#fbf9f5"/>
        <circle cx="142" cy="100" r="3" fill="#fbf9f5"/>
        <path d="M120 112 Q130 120 140 112" fill="none" stroke="#fbf9f5" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="20" y="128" width="220" height="10" rx="5" fill="#1b6b52" opacity="0.35"/>`;
    case 'weather_gauge':
      return `<rect width="260" height="150" rx="14" fill="#fbf9f5"/>
        <rect x="28" y="34" width="60" height="86" rx="12" fill="#e9f4ee" stroke="#1b6b52" stroke-width="2.5"/>
        <circle cx="58" cy="68" r="15" fill="#f2c96c"/>
        <rect x="44" y="98" width="28" height="7" rx="3.5" fill="#1b6b52"/>
        <rect x="100" y="24" width="60" height="96" rx="12" fill="#fdf1dc" stroke="#c9a35f" stroke-width="2.5"/>
        <path d="M112 72 C112 63 120 59 128 62 C133 56 144 57 148 65 C154 66 155 75 148 78 L116 78 Z" fill="#ffffff" stroke="#c9a35f" stroke-width="2"/>
        <rect x="116" y="98" width="28" height="7" rx="3.5" fill="#c9a35f"/>
        <rect x="172" y="34" width="60" height="86" rx="12" fill="#faeae4" stroke="#c8643c" stroke-width="2.5"/>
        <circle cx="202" cy="68" r="14" fill="#c8643c"/>
        <line x1="202" y1="59" x2="202" y2="70" stroke="#fbf9f5" stroke-width="3" stroke-linecap="round"/>
        <circle cx="202" cy="76" r="2.2" fill="#fbf9f5"/>
        <rect x="188" y="98" width="28" height="7" rx="3.5" fill="#c8643c"/>`;
    case 'star_jar':
      return `<rect width="260" height="150" rx="14" fill="#183238"/>
        <rect x="104" y="24" width="52" height="14" rx="5" fill="#c9a35f"/>
        <rect x="86" y="38" width="88" height="90" rx="22" fill="#234952" stroke="#e9d8a6" stroke-width="3"/>
        <polygon points="116,58 120,68 131,69 123,76 125,86 116,80 107,86 109,76 101,69 112,68" fill="#f2c96c"/>
        <polygon points="146,72 149,80 158,81 151,86 153,94 146,89 139,94 141,86 134,81 143,80" fill="#c8643c"/>
        <polygon points="122,94 125,102 134,103 127,108 129,116 122,111 115,116 117,108 110,103 119,102" fill="#fbf9f5"/>
        <circle cx="52" cy="48" r="3" fill="#f2c96c"/>
        <circle cx="212" cy="64" r="3.5" fill="#fbf9f5" opacity="0.7"/>`;
    case 'river_pebble':
      return `<rect width="260" height="150" rx="14" fill="#eaf4f7"/>
        <path d="M0 90 Q80 74 160 92 T260 88 L260 150 L0 150 Z" fill="#6b9ca2" opacity="0.4"/>
        <path d="M0 108 Q90 94 180 110 T260 104 L260 150 L0 150 Z" fill="#1f3a3d" opacity="0.22"/>
        <ellipse cx="130" cy="96" rx="44" ry="26" fill="#7c5fa3"/>
        <ellipse cx="122" cy="88" rx="22" ry="9" fill="#d7cbe8" opacity="0.75"/>
        <ellipse cx="70" cy="116" rx="16" ry="8" fill="#c9a35f" opacity="0.8"/>
        <ellipse cx="192" cy="114" rx="18" ry="9" fill="#1b6b52" opacity="0.5"/>
        <circle cx="198" cy="34" r="16" fill="#f2c96c"/>`;
    case 'listening_ears':
      return `<rect width="260" height="150" rx="14" fill="#fbf9f5"/>
        <circle cx="130" cy="75" r="56" fill="none" stroke="#1b6b52" stroke-width="2.5" opacity="0.3"/>
        <circle cx="130" cy="75" r="42" fill="none" stroke="#c9a35f" stroke-width="3" opacity="0.5"/>
        <path d="M116 68 C116 54 130 54 130 66 C130 54 144 54 144 68 C144 82 130 92 130 92 C130 92 116 82 116 68 Z" fill="#c8643c"/>
        <path d="M62 52 Q46 75 62 98" fill="none" stroke="#1f3a3d" stroke-width="4" stroke-linecap="round"/>
        <path d="M198 52 Q214 75 198 98" fill="none" stroke="#1f3a3d" stroke-width="4" stroke-linecap="round"/>`;
    case 'shared_branch':
      return `<rect width="260" height="150" rx="14" fill="#eef5f2"/>
        <path d="M16 106 Q130 92 244 102" fill="none" stroke="#7d5a34" stroke-width="11" stroke-linecap="round"/>
        <ellipse cx="96" cy="82" rx="20" ry="15" fill="#1f3a3d"/>
        <circle cx="109" cy="68" r="10" fill="#1f3a3d"/>
        <path d="M118 68 L127 71 L118 74 Z" fill="#c8643c"/>
        <circle cx="111" cy="66" r="2" fill="#fbf9f5"/>
        <ellipse cx="164" cy="84" rx="18" ry="14" fill="#c9a35f"/>
        <circle cx="151" cy="70" r="10" fill="#c9a35f"/>
        <path d="M142 70 L133 73 L142 76 Z" fill="#c8643c"/>
        <circle cx="149" cy="68" r="2" fill="#1f3a3d"/>
        <path d="M124 40 C124 34 130 34 130 39 C130 34 136 34 136 40 C136 46 130 50 130 50 C130 50 124 46 124 40 Z" fill="#c8643c"/>`;
    case 'bend_tree':
      return `<rect width="260" height="150" rx="14" fill="#eef4f3"/>
        <path d="M0 124 L260 124 L260 150 L0 150 Z" fill="#c8d9d2"/>
        <path d="M122 128 Q128 84 156 50" fill="none" stroke="#7d5a34" stroke-width="10" stroke-linecap="round"/>
        <path d="M122 128 L98 136 M122 128 L148 136" stroke="#7d5a34" stroke-width="5" stroke-linecap="round"/>
        <circle cx="162" cy="46" r="26" fill="#1b6b52"/>
        <circle cx="184" cy="62" r="18" fill="#4f8f79"/>
        <circle cx="142" cy="62" r="16" fill="#1b6b52"/>
        <path d="M36 52 Q66 44 92 54" fill="none" stroke="#6b9ca2" stroke-width="3" stroke-linecap="round"/>
        <path d="M26 70 Q58 64 82 72" fill="none" stroke="#c9a35f" stroke-width="2.5" stroke-linecap="round"/>`;
    case 'rain_sprout':
      return `<rect width="260" height="150" rx="14" fill="#eaf3f6"/>
        <circle cx="204" cy="36" r="18" fill="#f2c96c"/>
        <path d="M40 42 C40 31 52 24 64 28 C71 20 88 21 94 31 C104 32 110 40 108 49 L44 49 Z" fill="#ffffff" stroke="#6b9ca2" stroke-width="2"/>
        <line x1="60" y1="58" x2="54" y2="74" stroke="#6b9ca2" stroke-width="3" stroke-linecap="round"/>
        <line x1="84" y1="58" x2="78" y2="74" stroke="#6b9ca2" stroke-width="3" stroke-linecap="round"/>
        <path d="M0 120 Q130 106 260 120 L260 150 L0 150 Z" fill="#8b6b46" opacity="0.5"/>
        <path d="M130 124 L130 82" stroke="#1b6b52" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="114" cy="92" rx="18" ry="10" transform="rotate(-28 114 92)" fill="#1b6b52"/>
        <ellipse cx="146" cy="90" rx="18" ry="10" transform="rotate(28 146 90)" fill="#4f8f79"/>
        <circle cx="130" cy="76" r="7" fill="#c9a35f"/>`;
    case 'treasure_map':
      return `<rect width="260" height="150" rx="14" fill="#fdf6e7"/>
        <rect x="26" y="20" width="208" height="110" rx="10" fill="#fffaf0" stroke="#c9a35f" stroke-width="3"/>
        <path d="M58 96 Q104 36 144 84 T206 48" fill="none" stroke="#c8643c" stroke-width="3.5" stroke-dasharray="6 5" stroke-linecap="round"/>
        <circle cx="58" cy="96" r="9" fill="#1f3a3d"/>
        <circle cx="136" cy="78" r="9" fill="#1b6b52"/>
        <polygon points="206,30 210,41 222,42 213,49 216,60 206,54 196,60 199,49 190,42 202,41" fill="#c9a35f"/>
        <circle cx="62" cy="46" r="14" fill="#eaf1f1" stroke="#1f3a3d" stroke-width="2"/>
        <polygon points="62,36 66,46 62,56 58,46" fill="#c8643c"/>`;
    case 'memory_pebbles':
      return `<rect width="260" height="150" rx="14" fill="#fbf9f5"/>
        <circle cx="130" cy="75" r="46" fill="none" stroke="#c9a35f" stroke-width="2" stroke-dasharray="5 5"/>
        <ellipse cx="130" cy="30" rx="16" ry="11" fill="#c8643c"/>
        <ellipse cx="130" cy="120" rx="16" ry="11" fill="#1f3a3d"/>
        <ellipse cx="80" cy="75" rx="16" ry="11" fill="#1b6b52"/>
        <ellipse cx="180" cy="75" rx="16" ry="11" fill="#7c5fa3"/>
        <ellipse cx="130" cy="75" rx="22" ry="15" fill="#f2c96c" stroke="#1f3a3d" stroke-width="2"/>`;
    case 'pocket_map':
      return `<rect width="260" height="150" rx="14" fill="#eef4f3"/>
        <rect x="46" y="28" width="56" height="94" rx="4" fill="#fffaf0" stroke="#c9a35f" stroke-width="2.5"/>
        <rect x="102" y="28" width="56" height="94" rx="4" fill="#f4efe2" stroke="#c9a35f" stroke-width="2.5"/>
        <rect x="158" y="28" width="56" height="94" rx="4" fill="#fffaf0" stroke="#c9a35f" stroke-width="2.5"/>
        <path d="M64 88 Q106 46 130 78 T194 56" fill="none" stroke="#1b6b52" stroke-width="3.5" stroke-dasharray="5 4"/>
        <polygon points="130,54 134,64 145,65 137,72 139,82 130,76 121,82 123,72 115,65 126,64" fill="#c8643c"/>`;
    case 'safety_pact':
      return `<rect width="260" height="150" rx="14" fill="#fbf9f5"/>
        <rect x="50" y="18" width="160" height="114" rx="12" fill="#ffffff" stroke="#1f3a3d" stroke-width="2.5"/>
        <circle cx="130" cy="44" r="16" fill="#c9a35f"/>
        <polygon points="130,33 133,41 141,42 135,47 137,55 130,50 123,55 125,47 119,42 127,41" fill="#fbf9f5"/>
        <path d="M74 74 L80 80 L90 70" fill="none" stroke="#1b6b52" stroke-width="3" stroke-linecap="round"/>
        <rect x="100" y="72" width="84" height="7" rx="3.5" fill="#1f3a3d" opacity="0.22"/>
        <path d="M74 96 L80 102 L90 92" fill="none" stroke="#1b6b52" stroke-width="3" stroke-linecap="round"/>
        <rect x="100" y="94" width="76" height="7" rx="3.5" fill="#c8643c" opacity="0.35"/>`;
    case 'shield_heart':
      return `<rect width="260" height="150" rx="14" fill="#eef4f3"/>
        <path d="M130 18 L184 38 L178 86 Q168 118 130 134 Q92 118 82 86 L76 38 Z" fill="#1f3a3d" stroke="#c9a35f" stroke-width="4"/>
        <path d="M130 30 L172 46 L167 84 Q159 108 130 122 Q101 108 93 84 L88 46 Z" fill="#2a4f54"/>
        <path d="M114 70 C114 56 130 56 130 68 C130 56 146 56 146 70 C146 84 130 96 130 96 C130 96 114 84 114 70 Z" fill="#c8643c"/>
        <circle cx="52" cy="48" r="5" fill="#c9a35f"/>
        <circle cx="208" cy="48" r="5" fill="#1b6b52"/>`;
    case 'helping_hands':
      return `<rect width="260" height="150" rx="14" fill="#fbf9f5"/>
        <circle cx="130" cy="75" r="52" fill="#e9f2f0" stroke="#1b6b52" stroke-width="2.5"/>
        <circle cx="130" cy="75" r="18" fill="#c9a35f"/>
        <circle cx="130" cy="36" r="11" fill="#1f3a3d"/>
        <circle cx="130" cy="114" r="11" fill="#1b6b52"/>
        <circle cx="91" cy="75" r="11" fill="#c8643c"/>
        <circle cx="169" cy="75" r="11" fill="#7c5fa3"/>
        <line x1="130" y1="47" x2="130" y2="57" stroke="#1f3a3d" stroke-width="3"/>
        <line x1="130" y1="93" x2="130" y2="103" stroke="#1b6b52" stroke-width="3"/>
        <line x1="102" y1="75" x2="112" y2="75" stroke="#c8643c" stroke-width="3"/>
        <line x1="148" y1="75" x2="158" y2="75" stroke="#7c5fa3" stroke-width="3"/>`;
    case 'mission_badge':
      return `<rect width="260" height="150" rx="14" fill="#fbf9f5"/>
        <path d="M108 92 L92 136 L116 124 L130 138 L144 124 L168 136 L152 92 Z" fill="#1f3a3d"/>
        <circle cx="130" cy="66" r="40" fill="#c9a35f" stroke="#1f3a3d" stroke-width="3"/>
        <circle cx="130" cy="66" r="30" fill="#fbf9f5" stroke="#c8643c" stroke-width="2" stroke-dasharray="4 3"/>
        <polygon points="130,42 137,58 154,59 141,70 145,86 130,77 115,86 119,70 106,59 123,58" fill="#c8643c"/>
        <circle cx="58" cy="48" r="5" fill="#1b6b52"/>
        <circle cx="204" cy="44" r="6" fill="#c9a35f"/>
        <circle cx="202" cy="94" r="4" fill="#c8643c"/>`;
  }
}

/**
 * Produces a 100% offline-safe inline SVG string with fixed hex colors,
 * explicit dimensions/viewBox, and a localized accessible label.
 * Zero external URLs or network fetches.
 */
export function renderChildIllustrationSvgString(
  key: ChildIllustrationKey,
  lang: Language,
  options?: { width?: number; height?: number; className?: string },
): string {
  const width = options?.width ?? 260;
  const height = options?.height ?? 150;
  const alt = escapeAttr(getChildIllustrationAlt(key, lang));
  const cls = options?.className ? ` class="${escapeAttr(options.className)}"` : '';
  return `<svg${cls} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 150" width="${width}" height="${height}" role="img" aria-label="${alt}" style="display:block;max-width:100%;height:auto;-webkit-print-color-adjust:exact;print-color-adjust:exact;">${getInnerSvgMarkup(key)}</svg>`;
}
