import type { BilingualText, Language, SexOption } from '../types/platform.ts';

export type GenderMode = 'female' | 'male' | 'neutral';

export function resolveGenderMode(sex?: SexOption): GenderMode {
  if (sex === 'female') return 'female';
  if (sex === 'male') return 'male';
  return 'neutral';
}

export function pickByGender<T>(
  sex: SexOption | undefined,
  forms: { female: T; male: T; neutral: T },
): T {
  const mode = resolveGenderMode(sex);
  return forms[mode];
}

export interface GenderTokenMap {
  you: string;
  dear: string;
  dearNamed: (name: string) => string;
  feel: string;
  think: string;
  notice: string;
  remember: string;
  choose: string;
  tryIt: string;
  write: string;
  pause: string;
  yourself: string;
  yourBody: string;
  yourMind: string;
  yourDignity: string;
  yourLife: string;
  yourStrength: string;
  yourPeace: string;
  yourPace: string;
  ready: string;
  calm: string;
  strong: string;
  proud: string;
  worthy: string;
  notAlone: string;
  targeted: string;
  friend: string;
  reader: string;
  forYou: string;
  withYou: string;
  aboutYou: string;
}

const AR_TOKENS: Record<GenderMode, GenderTokenMap> = {
  female: {
    you: 'أنتِ',
    dear: 'عزيزتي',
    dearNamed: (name) => `عزيزتي ${name}`,
    feel: 'تشعرين',
    think: 'تفكرين',
    notice: 'تلاحظين',
    remember: 'تذكّري',
    choose: 'اختاري',
    tryIt: 'جرّبي',
    write: 'اكتبي',
    pause: 'توقّفي قليلاً',
    yourself: 'نفسكِ',
    yourBody: 'جسدكِ',
    yourMind: 'عقلكِ',
    yourDignity: 'كرامتكِ',
    yourLife: 'حياتكِ',
    yourStrength: 'قوّتكِ',
    yourPeace: 'طمأنينتكِ',
    yourPace: 'إيقاعكِ',
    ready: 'مستعدة',
    calm: 'هادئة',
    strong: 'قوية',
    proud: 'فخورة',
    worthy: 'تستحقين',
    notAlone: 'لستِ وحدكِ',
    targeted: 'تعرّضكِ',
    friend: 'صديقة',
    reader: 'قارئة',
    forYou: 'لكِ',
    withYou: 'معكِ',
    aboutYou: 'عنكِ',
  },
  male: {
    you: 'أنتَ',
    dear: 'عزيزي',
    dearNamed: (name) => `عزيزي ${name}`,
    feel: 'تشعر',
    think: 'تفكّر',
    notice: 'تلاحظ',
    remember: 'تذكّر',
    choose: 'اختر',
    tryIt: 'جرّب',
    write: 'اكتب',
    pause: 'توقّف قليلاً',
    yourself: 'نفسكَ',
    yourBody: 'جسدكَ',
    yourMind: 'عقلكَ',
    yourDignity: 'كرامتكَ',
    yourLife: 'حياتكَ',
    yourStrength: 'قوّتكَ',
    yourPeace: 'طمأنينتكَ',
    yourPace: 'إيقاعكَ',
    ready: 'مستعد',
    calm: 'هادئ',
    strong: 'قوي',
    proud: 'فخور',
    worthy: 'تستحق',
    notAlone: 'لستَ وحدكَ',
    targeted: 'تعرّضكَ',
    friend: 'صديق',
    reader: 'قارئ',
    forYou: 'لكَ',
    withYou: 'معكَ',
    aboutYou: 'عنكَ',
  },
  neutral: {
    you: 'أنت',
    dear: 'عزيزي القارئ',
    dearNamed: (name) => `مرحباً ${name}`,
    feel: 'تشعر',
    think: 'تفكّر',
    notice: 'تلاحظ',
    remember: 'تذكّر',
    choose: 'اختر',
    tryIt: 'جرّب',
    write: 'اكتب',
    pause: 'توقّف قليلاً',
    yourself: 'نفسك',
    yourBody: 'جسدك',
    yourMind: 'عقلك',
    yourDignity: 'كرامتك',
    yourLife: 'حياتك',
    yourStrength: 'قوّتك',
    yourPeace: 'طمأنينتك',
    yourPace: 'إيقاعك',
    ready: 'مستعد',
    calm: 'هادئ',
    strong: 'قوي',
    proud: 'فخور',
    worthy: 'تستحق',
    notAlone: 'لست وحدك',
    targeted: 'التعرّض',
    friend: 'صديق',
    reader: 'قارئ',
    forYou: 'لك',
    withYou: 'معك',
    aboutYou: 'عنك',
  },
};

const EN_TOKENS: Record<GenderMode, GenderTokenMap> = {
  female: {
    you: 'you',
    dear: 'Dear young woman',
    dearNamed: (name) => `Dear ${name}`,
    feel: 'feel',
    think: 'think',
    notice: 'notice',
    remember: 'remember',
    choose: 'choose',
    tryIt: 'try',
    write: 'write',
    pause: 'pause gently',
    yourself: 'yourself',
    yourBody: 'your body',
    yourMind: 'your mind',
    yourDignity: 'your dignity',
    yourLife: 'your life',
    yourStrength: 'your strength',
    yourPeace: 'your peace',
    yourPace: 'your pace',
    ready: 'ready',
    calm: 'calm',
    strong: 'strong',
    proud: 'proud',
    worthy: 'deserve',
    notAlone: 'you are not alone',
    targeted: 'being targeted',
    friend: 'friend',
    reader: 'reader',
    forYou: 'for you',
    withYou: 'with you',
    aboutYou: 'about you',
  },
  male: {
    you: 'you',
    dear: 'Dear young man',
    dearNamed: (name) => `Dear ${name}`,
    feel: 'feel',
    think: 'think',
    notice: 'notice',
    remember: 'remember',
    choose: 'choose',
    tryIt: 'try',
    write: 'write',
    pause: 'pause gently',
    yourself: 'yourself',
    yourBody: 'your body',
    yourMind: 'your mind',
    yourDignity: 'your dignity',
    yourLife: 'your life',
    yourStrength: 'your strength',
    yourPeace: 'your peace',
    yourPace: 'your pace',
    ready: 'ready',
    calm: 'calm',
    strong: 'strong',
    proud: 'proud',
    worthy: 'deserve',
    notAlone: 'you are not alone',
    targeted: 'being targeted',
    friend: 'friend',
    reader: 'reader',
    forYou: 'for you',
    withYou: 'with you',
    aboutYou: 'about you',
  },
  neutral: {
    you: 'you',
    dear: 'Dear reader',
    dearNamed: (name) => `Dear ${name}`,
    feel: 'feel',
    think: 'think',
    notice: 'notice',
    remember: 'remember',
    choose: 'choose',
    tryIt: 'try',
    write: 'write',
    pause: 'pause gently',
    yourself: 'yourself',
    yourBody: 'your body',
    yourMind: 'your mind',
    yourDignity: 'your dignity',
    yourLife: 'your life',
    yourStrength: 'your strength',
    yourPeace: 'your peace',
    yourPace: 'your pace',
    ready: 'ready',
    calm: 'calm',
    strong: 'strong',
    proud: 'proud',
    worthy: 'deserve',
    notAlone: 'you are not alone',
    targeted: 'being targeted',
    friend: 'friend',
    reader: 'reader',
    forYou: 'for you',
    withYou: 'with you',
    aboutYou: 'about you',
  },
};

export function getGenderTokens(lang: Language, sex?: SexOption): GenderTokenMap {
  const mode = resolveGenderMode(sex);
  return lang === 'ar' ? AR_TOKENS[mode] : EN_TOKENS[mode];
}

/**
 * Replaces optional gender tokens inside a string for the target language and sex.
 * Supported tokens: {{you}}, {{dear}}, {{feel}}, {{think}}, {{notice}}, {{remember}},
 * {{choose}}, {{try}}, {{write}}, {{pause}}, {{yourself}}, {{yourBody}}, {{yourMind}},
 * {{yourDignity}}, {{yourLife}}, {{yourStrength}}, {{yourPeace}}, {{yourPace}},
 * {{ready}}, {{calm}}, {{strong}}, {{proud}}, {{worthy}}, {{notAlone}}, {{targeted}},
 * {{forYou}}, {{withYou}}, {{aboutYou}}, {{friend}}, {{reader}}.
 */
export function applyGenderTokens(
  text: string,
  lang: Language,
  sex?: SexOption,
): string {
  const t = getGenderTokens(lang, sex);
  return text
    .replace(/\{\{you\}\}/g, t.you)
    .replace(/\{\{dear\}\}/g, t.dear)
    .replace(/\{\{feel\}\}/g, t.feel)
    .replace(/\{\{think\}\}/g, t.think)
    .replace(/\{\{notice\}\}/g, t.notice)
    .replace(/\{\{remember\}\}/g, t.remember)
    .replace(/\{\{choose\}\}/g, t.choose)
    .replace(/\{\{try\}\}/g, t.tryIt)
    .replace(/\{\{write\}\}/g, t.write)
    .replace(/\{\{pause\}\}/g, t.pause)
    .replace(/\{\{yourself\}\}/g, t.yourself)
    .replace(/\{\{yourBody\}\}/g, t.yourBody)
    .replace(/\{\{yourMind\}\}/g, t.yourMind)
    .replace(/\{\{yourDignity\}\}/g, t.yourDignity)
    .replace(/\{\{yourLife\}\}/g, t.yourLife)
    .replace(/\{\{yourStrength\}\}/g, t.yourStrength)
    .replace(/\{\{yourPeace\}\}/g, t.yourPeace)
    .replace(/\{\{yourPace\}\}/g, t.yourPace)
    .replace(/\{\{ready\}\}/g, t.ready)
    .replace(/\{\{calm\}\}/g, t.calm)
    .replace(/\{\{strong\}\}/g, t.strong)
    .replace(/\{\{proud\}\}/g, t.proud)
    .replace(/\{\{worthy\}\}/g, t.worthy)
    .replace(/\{\{notAlone\}\}/g, t.notAlone)
    .replace(/\{\{targeted\}\}/g, t.targeted)
    .replace(/\{\{forYou\}\}/g, t.forYou)
    .replace(/\{\{withYou\}\}/g, t.withYou)
    .replace(/\{\{aboutYou\}\}/g, t.aboutYou)
    .replace(/\{\{friend\}\}/g, t.friend)
    .replace(/\{\{reader\}\}/g, t.reader);
}

export function formatGenderText(
  template: BilingualText,
  sex?: SexOption,
): BilingualText {
  return {
    ar: applyGenderTokens(template.ar, 'ar', sex),
    en: applyGenderTokens(template.en, 'en', sex),
  };
}

/**
 * Lightly adjusts common second-person Arabic phrasing in legacy/shared adolescent copy
 * without breaking neutral prose or altering clinical/scientific quotes.
 */
export function adaptAdolescentArabicPronouns(
  text: string,
  sex?: SexOption,
): string {
  const mode = resolveGenderMode(sex);
  if (mode === 'female') {
    return text
      .replace(/\bعزيزي\s+/g, 'عزيزتي ')
      .replace(/\bلستَ وحدكَ\b/g, 'لستِ وحدكِ')
      .replace(/\bلست وحدك\b/g, 'لستِ وحدكِ')
      .replace(/\bأنتَ\b/g, 'أنتِ')
      .replace(/\bلكَ\b/g, 'لكِ')
      .replace(/\bنفسكَ\b/g, 'نفسكِ')
      .replace(/\bكرامتكَ\b/g, 'كرامتكِ')
      .replace(/\bحياتكَ\b/g, 'حياتكِ')
      .replace(/\bجسدكَ\b/g, 'جسدكِ')
      .replace(/\bتذكّر أن\b/g, 'تذكّري أن')
      .replace(/\bتعرّضك للتنمر\b/g, 'تعرّضكِ للتنمر')
      .replace(/\bبصمت\s+لتجنّب\b/g, 'بصمت لتجنّب');
  }
  if (mode === 'male') {
    return text
      .replace(/\bعزيزتي\s+/g, 'عزيزي ')
      .replace(/\bلستِ وحدكِ\b/g, 'لستَ وحدكَ')
      .replace(/\bأنتِ\b/g, 'أنتَ')
      .replace(/\bلكِ\b/g, 'لكَ')
      .replace(/\bنفسكِ\b/g, 'نفسكَ')
      .replace(/\bكرامتكِ\b/g, 'كرامتكَ')
      .replace(/\bحياتكِ\b/g, 'حياتكَ')
      .replace(/\bجسدكِ\b/g, 'جسدكَ')
      .replace(/\bتذكّري أن\b/g, 'تذكّر أن');
  }
  return text;
}

/**
 * Adapts common second-person Arabic verbs, imperatives, and descriptors
 * to match the reader's selected gender (`female` -> feminine, `male` -> masculine,
 * `unspecified` -> untouched neutral form). Strictly for Arabic (`ar`) copy.
 */
export function adaptArabicForSelectedGender(
  text: string,
  sex?: SexOption,
): string {
  const mode = resolveGenderMode(sex);
  if (mode === 'female') {
    return text
      .replace(/تم تخطّي هذا البند/g, 'تخطّيتِ هذا البند')
      .replace(/عزيزي\s+/g, 'عزيزتي ')
      .replace(/سيدي الفاضل/g, 'سيدتي الفاضلة')
      .replace(/أنتَ(?=[\s،.؟!]|$)/g, 'أنتِ')
      .replace(/لكَ(?=[\s،.؟!]|$)/g, 'لكِ')
      .replace(/عليكَ(?=[\s،.؟!]|$)/g, 'عليكِ')
      .replace(/إن شعرتَ/g, 'إن شعرتِ')
      .replace(/إذا شعرتَ/g, 'إذا شعرتِ')
      .replace(/أغلِق الصفحة/g, 'أغلِقي الصفحة')
      .replace(/وأكمل بعد/g, 'وأكملي بعد')
      .replace(/لاحظ أي/g, 'لاحظي أي')
      .replace(/اخترتها/g, 'اخترتِها')
      .replace(/حوّل أعلى/g, 'حوّلي أعلى')
      .replace(/وضع قاعدة/g, 'وضعي قاعدة')
      .replace(/سمِّ هدفك/g, 'سمّي هدفكِ')
      .replace(/استبدل\s+«/g, 'استبدلي «')
      .replace(/جرّب ثالوث/g, 'جرّبي ثالوث')
      .replace(/احتفِ بما/g, 'احتفي بما')
      .replace(/ولا تنظر للاستقرار/g, 'ولا تنظري للاستقرار')
      .replace(/لا تدمج الأسرة/g, 'لا تدمجي الأسرة')
      .replace(/خذ استراحة/g, 'خذي استراحة')
      .replace(/ولا تتردد/g, 'ولا تترددي')
      .replace(/أنني الوحيد القادر/g, 'أنني الوحيدة القادرة')
      .replace(/في فريقك أو بيتك/g, 'في فريقكِ أو بيتكِ')
      .replace(/لديك إلى/g, 'لديكِ إلى')
      .replace(/قراراتك(?=[\s،.؟!]|$)/g, 'قراراتكِ')
      .replace(/طبعك(?=[\s،.؟!]|$)/g, 'طبعكِ')
      .replace(/طبيبك(?=[\s،.؟!]|$)/g, 'طبيبكِ')
      .replace(/يناسبك(?=[\s،.؟!]|$)/g, 'يناسبكِ')
      .replace(/إجاباتك(?=[\s،.؟!]|$)/g, 'إجاباتكِ');
  }
  if (mode === 'male') {
    return text
      .replace(/تم تخطّي هذا البند/g, 'تخطّيتَ هذا البند')
      .replace(/عزيزتي\s+/g, 'عزيزي ')
      .replace(/سيدتي الفاضلة/g, 'سيدي الفاضل')
      .replace(/أنتِ(?=[\s،.؟!]|$)/g, 'أنتَ')
      .replace(/لكِ(?=[\s،.؟!]|$)/g, 'لكَ')
      .replace(/عليكِ(?=[\s،.؟!]|$)/g, 'عليكَ')
      .replace(/إن شعرتِ/g, 'إن شعرتَ')
      .replace(/إذا شعرتِ/g, 'إذا شعرتَ')
      .replace(/تذكّري أن/g, 'تذكّر أن');
  }
  return text;
}

export interface TeenGenderExamples {
  mode: GenderMode;
  addressBadge: BilingualText;
  bodyChangesContext: BilingualText;
  bodyChangesExamples: BilingualText[];
  exerciseContext: BilingualText;
  exerciseExamples: BilingualText[];
  socialContext: BilingualText;
  socialExamples: BilingualText[];
}

/**
 * Respectful, non-stereotyped, non-diagnostic real-life examples tailored for
 * adolescent female, male, and neutral readers across body changes, movement
 * routines, and everyday peer/social moments.
 */
export function getTeenGenderExamples(sex?: SexOption): TeenGenderExamples {
  const mode = resolveGenderMode(sex);

  if (mode === 'female') {
    return {
      mode,
      addressBadge: { ar: 'خطاب مخصّص للمراهقات (أنتِ)', en: 'Personalized for Teen Girls' },
      bodyChangesContext: {
        ar: 'في هذه المرحلة يمرّ جسدكِ بتغيّرات طبيعية متدرّجة في الشكل والطول والبشرة والطاقة اليومية؛ وهي علامة نضج حيوي لا مقياساً لقيمتكِ أو قبولكِ بين الآخرين.',
        en: 'Your body moves through natural, gradual shifts in shape, height, skin, and daily energy. These shifts reflect healthy growth—never a measure of your worth or belonging.',
      },
      bodyChangesExamples: [
        {
          ar: 'تقلّب الطاقة أو المزاج قبل أيام معيّنة من الشهر أمر طبيعي يستدعي لطفاً وراحة إضافية لا نقداً قاسياً للذات.',
          en: 'Shifts in energy or mood across the month are natural signals to slow down gently—not reasons for harsh self-criticism.',
        },
        {
          ar: 'تغيّر ملامح البشرة أو ظهور حبوب مؤقتة أو تبدّل مقاسات الملابس جزء شائع من النمو، والمرشّحات الرقمية تخفي حقيقة التنوع الطبيعي.',
          en: 'Temporary skin changes, breakouts, or changing clothing sizes are common parts of growing up; social media filters hide natural variety.',
        },
      ],
      exerciseContext: {
        ar: 'الرياضة هنا ليست لإرضاء معايير خارجية أو قمع جسدكِ، بل لتقوية نشاطكِ ومزاجكِ ونومكِ بالطريقة التي تريحكِ وتناسب جدولكِ.',
        en: 'Movement is not about chasing outside appearance rules—it is about building steady energy, calmer mood, and better sleep in ways you genuinely enjoy.',
      },
      exerciseExamples: [
        {
          ar: 'مشي سريع لمدة ٢٠ دقيقة مع صديقة أو مع موسيقى هادئة، أو جلسات تمدّد ويوجا منزلية خفيفة.',
          en: 'A 20-minute brisk walk with a friend or calming playlist, or light home stretching and mobility.',
        },
        {
          ar: 'سباحة أو كرة طائرة أو تمارين مقاومة بسيطة بوزن الجسم لبناء قوّة ومرونة حقيقية.',
          en: 'Swimming, volleyball, or beginner bodyweight strength to feel capable and steady.',
        },
      ],
      socialContext: {
        ar: 'قد تكثر في محيط الأقران والمنصات المقارنات الصامتة حول المظهر والملابس؛ اختياركِ لحدود رقمية هادئة يحمي صفاءكِ.',
        en: 'Peer spaces and social feeds can spark quiet comparison around looks and style; mindful digital boundaries protect your peace.',
      },
      socialExamples: [
        {
          ar: 'كتم الحسابات التي تشعركِ بالتوتر حول شكلكِ ومتابعة محتوى يحتفي بالصحة والمهارات والإبداع.',
          en: 'Muting feeds that spark body stress and choosing pages centered on skills, curiosity, and real-life health.',
        },
        {
          ar: 'الرد الهادئ على تعليق عابر حول المظهر: «أفضّل أن نركز في حديثنا على شيء أهم من الشكل».',
          en: 'Calmly answering an appearance remark: “I prefer we talk about something more meaningful than looks.”',
        },
      ],
    };
  }

  if (mode === 'male') {
    return {
      mode,
      addressBadge: { ar: 'خطاب مخصّص للمراهقين (أنتَ)', en: 'Personalized for Teen Boys' },
      bodyChangesContext: {
        ar: 'في هذه المرحلة يمرّ جسدكَ بتغيّرات طبيعية في الطول والصوت والكتلة العضلية والبشرة؛ والسرعة تختلف من شاب لآخر دون أن تعكس قوّتكَ أو رجولتكَ.',
        en: 'Your body moves through natural shifts in height, voice, build, and skin. Everyone develops on a unique timeline—none of which defines your strength or worth.',
      },
      bodyChangesExamples: [
        {
          ar: 'اختلاف سرعة النمو أو تغيّر نبرة الصوت أو ظهور حبوب الشباب أمور طبيعية جداً لا تستحق الخجل أو المقارنة القاسية.',
          en: 'Different growth speeds, voice changes, or teen acne are completely normal—never reasons for embarrassment or harsh comparison.',
        },
        {
          ar: 'صور الأجسام المثالية على المنصات غالباً معدّلة أو منتقاة بإضاءة وزوايا خاصة ولا تمثّل واقع معظم الشباب.',
          en: 'Hyper-muscular photos online are often curated with lighting, edits, or angles and rarely reflect ordinary teen growth.',
        },
      ],
      exerciseContext: {
        ar: 'اجعل الرياضة عادة حياة ممتعة لتصفية ذهنكَ وتعزيز ثقتكَ ولياقتكَ، بعيداً عن المقارنات المرهقة أو التمرين المفرط المؤذي.',
        en: 'Build movement as an enjoyable life habit for clear thinking, mood, and fitness—far from exhausting comparison or overtraining.',
      },
      exerciseExamples: [
        {
          ar: 'كرة قدم أو كرة سلة أو جري خفيف في الهواء الطلق مع أصدقاء يشجّعون اللعب النظيف.',
          en: 'Pickup football, basketball, or easy outdoor jogging with friends who keep it supportive.',
        },
        {
          ar: 'تمارين وزن الجسم المتوازنة (مثل الضغط والعقلة والتمدّد) أو ركوب الدراجة مع احترام أيام الراحة.',
          en: 'Balanced bodyweight sets, cycling, or calisthenics with real rest days built in.',
        },
      ],
      socialContext: {
        ar: 'قد تتخفّى الضغوط بين الأقران أحياناً في صورة «مزاح» عن الطول أو البنية أو الصوت؛ حزمكَ الهادئ يوقف المقارنة دون شجار.',
        en: 'Peer pressure sometimes wears the disguise of “jokes” about height, build, or voice; calm firmness stops it without turning into a fight.',
      },
      socialExamples: [
        {
          ar: 'تجاهل التفاخر الرقمي بالأوزان أو المظهر ووضع هدف شخصي واقعي تتقدّم فيه على نفسكَ فقط.',
          en: 'Skipping online body-flexing comparisons and tracking small personal progress at your own pace.',
        },
        {
          ar: 'الرد بثبات دون تصعيد على مزحة عن الشكل: «هذا ليس مضحكاً، خلّنا نكمّل لعبتنا أو حديثنا باحترام».',
          en: 'Answering a mocking remark calmly: “Not funny—let’s keep it respectful and move on.”',
        },
      ],
    };
  }

  return {
    mode,
    addressBadge: { ar: 'خطاب عام متوازن للمراهقين', en: 'Balanced Teen Edition' },
    bodyChangesContext: {
      ar: 'يمرّ الجسد في سنوات المراهقة بتغيّرات طبيعية متتابعة في الطول والشكل والصوت والبشرة والطاقة، وكل وتيرة نمو سليمة وتستحق احتراماً وصبراً.',
      en: 'Adolescent bodies shift naturally in height, shape, voice, skin, and energy. Every healthy growth pace deserves patience and respect.',
    },
    bodyChangesExamples: [
      {
        ar: 'اختلاف سرعة النمو أو تغيّر البشرة والمقاسات جزء طبيعي تماماً من هذه المرحلة.',
        en: 'Different growth paces, skin changes, and shifting sizes are normal parts of growing up.',
      },
      {
        ar: 'تذكّر أن المنصات الرقمية تعرض لحظات منتقاة ومفلترة لا تمثّل الواقع اليومي الكامل.',
        en: 'Social feeds display curated, filtered highlights—not full everyday reality.',
      },
    ],
    exerciseContext: {
      ar: 'اختر حركة منتظمة وممتعة تُنعش طاقتك ومزاجك وتناسب جدول دراستك، دون مقارنة مرهقة أو ضغط قاسٍ.',
      en: 'Pick steady, enjoyable movement that boosts energy and mood around your school week—without exhausting pressure.',
    },
    exerciseExamples: [
      {
        ar: 'المشي السريع أو ركوب الدراجة أو جلسة تمدّد منزلية لمدّة ١٥–٣٠ دقيقة.',
        en: 'Brisk walking, cycling, or 15–30 minutes of home mobility and stretching.',
      },
      {
        ar: 'رياضة جماعية ممتعة أو تمارين خفيفة بوزن الجسم مع يوم راحة كامل أسبوعياً.',
        en: 'An enjoyable team sport or light bodyweight sets with at least one real rest day each week.',
      },
    ],
    socialContext: {
      ar: 'الانتماء الصحي يحترم تنوّع الأجسام والطباع ولا يربط مكانتك بتعليق عابر أو مقارنة رقمية.',
      en: 'Healthy belonging respects natural diversity and never ties your value to passing comments or online metrics.',
    },
    socialExamples: [
      {
        ar: 'تقليل متابعة الحسابات التي تزيد القلق تجاه المظهر، وإبقاء مساحاتك الرقمية مشجّعة.',
        en: 'Muting appearance-stress feeds and keeping digital spaces encouraging.',
      },
      {
        ar: 'حماية حدودك بهدوء عند أي تعليق ساخر عن الشكل أو اللياقة.',
        en: 'Holding calm boundaries whenever someone mocks appearance or fitness.',
      },
    ],
  };
}
