import type {
  BilingualText,
  Language,
  LikertValue,
  SexOption,
} from '../types/platform.ts';
import { pickByGender } from '../utils/genderPhrasing.ts';
import type { ChildIllustrationKey } from './childEdition.ts';
import type {
  ChildChapterBookPack,
  ChildChapterScoreResult,
  ChildQuestionDef,
  ChildSubscaleDef,
} from './childChapterTypes.ts';
import { computeChildPositiveChapterScore } from './childChapterTypes.ts';

export const STANDALONE_BULLYING_ID = 'standalone_bullying';
export const STANDALONE_BULLYING_SCHEMA_KEY = 'standalone_bullying';

export type BullyingAudience = 'child' | 'adolescent';

export type BullyingSubscaleId =
  | 'bullying_awareness_refusal'
  | 'safe_boundaries'
  | 'self_acceptance_contentment'
  | 'respect_flaw_understanding'
  | 'bystander_support';

export const BULLYING_SUBSCALE_ORDER: BullyingSubscaleId[] = [
  'bullying_awareness_refusal',
  'safe_boundaries',
  'self_acceptance_contentment',
  'respect_flaw_understanding',
  'bystander_support',
];

export interface BullyingValidityCheck {
  consistencyScore100: number | null;
  contradictionCount: number;
  extremeUniformAlert: boolean;
  note: BilingualText;
}

export interface BullyingSafetyReferralCard {
  title: BilingualText;
  nonDiagnosticBadge: BilingualText;
  body: BilingualText;
  steps: BilingualText[];
  disclaimer: BilingualText;
}

export interface BullyingScoreSummary extends ChildChapterScoreResult<BullyingSubscaleId> {
  audience: BullyingAudience;
  validity: BullyingValidityCheck;
}

export interface BullyingModulePack {
  id: 'standalone_bullying';
  audience: BullyingAudience;
  book: ChildChapterBookPack;
  subscales: Record<BullyingSubscaleId, ChildSubscaleDef<BullyingSubscaleId>>;
  questions: ChildQuestionDef<BullyingSubscaleId>[];
  safetyCard: BullyingSafetyReferralCard;
  heroIllustration: ChildIllustrationKey;
  exerciseIllustration: ChildIllustrationKey;
}

const SHARED_SUBSCALES_CHILD: Record<BullyingSubscaleId, ChildSubscaleDef<BullyingSubscaleId>> = {
  bullying_awareness_refusal: {
    id: 'bullying_awareness_refusal',
    label: { ar: 'الوعي ورفض التنمر', en: 'Spotting & Refusing Bullying' },
    description: { ar: 'تمييز المزاح المؤذي أو التكرار غير اللطيف ورفضه بأمان.', en: 'Spotting repeated mean teasing and refusing it safely.' },
    highNote: { ar: 'تميّز بوضوح بين المزاح اللطيف والأذى، وترفض التنمر بشجاعة هادئة.', en: 'You spot the difference between fun jokes and harm and refuse bullying calmly.' },
    moderateNote: { ar: 'تعرف أن الأذى خطأ؛ تدريب العبارات القصيرة يسهّل عليك الرفض بأمان.', en: 'You know meanness is wrong; short calm lines make saying stop easier.' },
    lowNote: { ar: 'التنمر ليس مزاحاً أبداً وليس خطأك أبداً؛ أخبر كبيراً تثق به فوراً.', en: 'Bullying is never a joke and never your fault—tell a safe grown-up right away.' },
  },
  safe_boundaries: {
    id: 'safe_boundaries',
    label: { ar: 'الحدود الآمنة', en: 'Safe Personal Boundaries' },
    description: { ar: 'حماية نفسك بالابتعاد الآمن أو قول «توقّف» والاستعانة بالكبار.', en: 'Protecting yourself by saying “stop,” stepping away, and calling safe adults.' },
    highNote: { ar: 'تحمي مساحتك بذكاء وهدوء وتستعين بكبار موثوقين عند الحاجة.', en: 'You protect your space calmly and reach out to trusted adults when needed.' },
    moderateNote: { ar: 'تدافع عن راحتك أحياناً؛ حفظ بطاقة الحدود سيجعلها أوضح وأقوى.', en: 'You hold your limits often—your boundary card makes them even clearer.' },
    lowNote: { ar: 'لك كامل الحق في الأمان؛ انسحب لمكان قريب من معلمتك أو والديك.', en: 'You always deserve safety—move near a teacher or parent right away.' },
  },
  self_acceptance_contentment: {
    id: 'self_acceptance_contentment',
    label: { ar: 'تقبّل الذات والرضا بالحياة', en: 'Self-Acceptance & Worth' },
    description: { ar: 'تذكّر أن قيمتك ثابتة ولا تنقص بسبب كلمة قاسية من طفل آخر.', en: 'Knowing your worth stays bright even after someone else’s unkind words.' },
    highNote: { ar: 'ثقة جميلة بنفسك! الكلمات القاسية لا تمسّ قيمتك الحقيقية.', en: 'Strong warm self-worth! Mean words never shrink who you are.' },
    moderateNote: { ar: 'قد تؤلمك الكلمة لحظة ثم تتذكّر جمالك؛ لست وحدك أبداً.', en: 'Mean words may sting briefly before you remember your real sparkle.' },
    lowNote: { ar: 'أنت رائع ومحبوب كما أنت — التعرّض للتنمر ليس خطأك الشخصي أبداً.', en: 'You are deeply lovable—being bullied is NEVER your fault.' },
  },
  respect_flaw_understanding: {
    id: 'respect_flaw_understanding',
    label: { ar: 'احترام الآخرين وفهم عيوبهم', en: 'Respect & Understanding Others' },
    description: { ar: 'احترام اختلاف الناس وفهم أن كل إنسان لديه نقاط ضعف دون السخرية منه.', en: 'Respecting differences and knowing everyone has flaws—without teasing or shaming.' },
    highNote: { ar: 'روح راقية ومحترمة! تحترم الجميع ولا تجعل عيوب غيرك موضع سخرية.', en: 'Kind and respectful—you never turn others’ mistakes into jokes.' },
    moderateNote: { ar: 'تحترم غيرك غالباً؛ تذكّر أن الكلمات اللطيفة تحفظ القلوب.', en: 'You respect others often—gentle words protect every heart.' },
    lowNote: { ar: 'الاختلاف والخطأ جزء من البشرية؛ لنعامل غيرنا كما نحب أن نُعامل.', en: 'Everyone has quirks and slips—treat others the gentle way you want.' },
  },
  bystander_support: {
    id: 'bystander_support',
    label: { ar: 'دعم المتضررين', en: 'Being a Safe Helper' },
    description: { ar: 'الوقوف بلطف وأمان بجانب زميل يتعرّض للأذى واستدعاء الكبار.', en: 'Standing kindly with a hurt classmate and getting a trusted grown-up.' },
    highNote: { ar: 'شاهد داعم وشجاع! تنشر الأمان وتستدعي الكبار لحماية غيرك.', en: 'A brave safe helper! You spread warmth and call adults when needed.' },
    moderateNote: { ar: 'تريد المساعدة كثيراً؛ خطوة بسيطة مثل «تعال نجلس معاً» تصنع فرقاً كبيراً.', en: 'You care deeply—one tiny invite like “come sit with me” helps hugely.' },
    lowNote: { ar: 'إذا رأيت أذى لا تشترك في الضحك؛ ابتعد وأخبر معلّمتك بهدوء.', en: 'If you see meanness, never laugh along—step back and tell a teacher.' },
  },
};

const CHILD_QUESTIONS: ChildQuestionDef<BullyingSubscaleId>[] = [
  {
    id: 'BLC-01',
    subscaleId: 'bullying_awareness_refusal',
    reverse: false,
    text: { ar: 'أعرف أن السخرية المتكررة أو الدفع المتعمّد ليس مزاحاً ممتعاً بل تنمّر غير مقبول.', en: 'I know repeated teasing or pushing on purpose is bullying, not a fun joke.' },
    situationTag: { ar: 'المزاح مقابل الأذى', en: 'Jokes vs. Harm' },
    eduComment: {
      high: { ar: 'فهم ذكي جداً! المزاح يضحك الجميع، أما التنمر فيؤذي.', en: 'Super smart! Real jokes make everyone smile; bullying hurts.' },
      moderate: { ar: 'القاعدة سهلة: إذا حزن شخص واحد لم يعد مزاحاً.', en: 'Easy rule: if one kid stops smiling, it is no longer a joke.' },
      low: { ar: 'المزاح الحقيقي لطيف دائماً؛ أي أذى متكرر يستحق الإيقاف وإخبار الكبار.', en: 'Kind jokes never hurt; repeated meanness should stop with adult help.' },
      skipped: { ar: 'من حقك دائماً التوقّف عن أي لعبة تجرحك.', en: 'You always have the right to pause hurtful games.' },
    },
  },
  {
    id: 'BLC-02',
    subscaleId: 'bullying_awareness_refusal',
    reverse: true,
    text: { ar: 'أحياناً أسكت أو أضحك عندما أرى طفلاً يُضايَق حتى لا أبدو مختلفاً.', en: 'Sometimes I stay quiet or laugh when someone is picked on so I fit in.' },
    situationTag: { ar: 'رفض المشاركة بالأذى', en: 'Refusing to Join In' },
    eduComment: {
      high: { ar: 'موقف شجاع ونبيل! رفض الضحك على الأذى يحمي الجميع.', en: 'Brave and kind! Refusing to laugh along keeps everyone safer.' },
      moderate: { ar: 'لست مضطراً لمواجهة المتنمّر؛ يكفي أن لا تضحك وتخبر معلمتك.', en: 'You do not have to fight—just do not laugh, and tell a teacher.' },
      low: { ar: 'أحياناً يخاف الطفل فيسكت؛ الأمان أن تبتعد بهدوء وتستعين بكبير.', en: 'Freezing happens when scared—stepping away and telling an adult keeps you safe.' },
      skipped: { ar: 'أمانك يأتي أولاً في كل موقف.', en: 'Your safety comes first every time.' },
    },
  },
  {
    id: 'BLC-03',
    subscaleId: 'safe_boundaries',
    reverse: false,
    text: { ar: 'إذا ضايقني أحد، أستطيع أن أقول بحزم هادئ «توقّف!» وأبتعد نحو مكان آمن.', en: 'If someone bothers me, I can say a calm firm “Stop!” and walk to a safe spot.' },
    situationTag: { ar: 'حزم هادئ', en: 'Calm Firm Stop' },
    eduComment: {
      high: { ar: 'حماية رائعة! الحزم الهادئ والابتعاد يحفظان كرامتك وأمانك.', en: 'Awesome! A calm “stop” and walking away protect you smartly.' },
      moderate: { ar: 'تدرّب في البيت على صوت واضح وثابت: «توقّف، لا أحب ذلك».', en: 'Practice a steady line at home: “Stop, I don’t like that.”' },
      low: { ar: 'لا تبقَ قريباً ممن يؤذيك؛ تحرّك فوراً باتجاه معلمتك أو والديك.', en: 'Walk straight toward a safe grown-up whenever someone keeps bothering you.' },
      skipped: { ar: 'خطتك الآمنة جاهزة داخل التدريب.', en: 'Your immediate safety plan waits inside the chapter.' },
    },
  },
  {
    id: 'BLC-04',
    subscaleId: 'safe_boundaries',
    reverse: true,
    text: { ar: 'أخفي الأمر عن أهلي ومعلمتي إذا تعرّضت لأذى متكرر في المدرسة أو اللعب.', en: 'I hide it from parents and teachers if someone repeatedly hurts or teases me.' },
    situationTag: { ar: 'إخبار الكبار', en: 'Telling Safe Adults' },
    eduComment: {
      high: { ar: 'شجاعة كبيرة! إخبار فريق الأمان هو الحل الصحيح والأسرع.', en: 'Huge bravery! Telling safe adults is the smartest step.' },
      moderate: { ar: 'إن صعب الكلام، اكتب جملة قصيرة على ورقة وأعطها لمعلمتك.', en: 'If talking feels hard, hand a short note to a trusted teacher.' },
      low: { ar: 'التعرّض للأذى ليس سراً يجب إخفاؤه أبداً؛ الكبار موجودون لحمايتك!', en: 'Repeated harm is never a secret to keep—safe adults are here to protect you!' },
      skipped: { ar: 'إخبار الكبير لحمايتك شجاعة لا وشاية.', en: 'Asking for protection is brave, never tattling.' },
    },
  },
  {
    id: 'BLC-05',
    subscaleId: 'self_acceptance_contentment',
    reverse: false,
    text: { ar: 'أعرف أن الكلمة القاسية التي يقولها لي غيري لا تعني أنني طفل سيّئ أو أقل قيمة.', en: 'I know someone else’s mean words do not make me a bad kid or worth less.' },
    situationTag: { ar: 'قيمتي الثابتة', en: 'My Worth Stays Bright' },
    eduComment: {
      high: { ar: 'ثبات قلبي رائع! قيمتك محميّة بجمالك الداخلي.', en: 'Strong steady heart! Mean words bounce off your real worth.' },
      moderate: { ar: 'تذكّر: الكلمة القاسية تحكي عن غضب قائلها، لا عن حقيقتك أنت.', en: 'Mean words reveal the speaker’s frustration—never your true value.' },
      low: { ar: 'أنت محبوب وذو قيمة كبيرة؛ لا تصدّق الألقاب المؤذية أبداً!', en: 'You are precious and loved—never believe unkind nicknames!' },
      skipped: { ar: 'التنمر ليس خطأك الشخصي أبداً.', en: 'Bullying is never, ever your fault.' },
    },
  },
  {
    id: 'BLC-06',
    subscaleId: 'self_acceptance_contentment',
    reverse: true,
    text: { ar: 'ألوم نفسي وأظن أنني السبب إذا سخر منّي أحد الأطفال.', en: 'I blame myself and think it is my fault if another kid teases me.' },
    situationTag: { ar: 'رفع اللوم عن نفسي', en: 'Not My Fault' },
    eduComment: {
      high: { ar: 'وعي سليم ودافئ! تعرف أن الأذى اختيار خاطئ من صاحبه لا ذنبك.', en: 'Wise warmth! Hurting is the other person’s choice, never your fault.' },
      moderate: { ar: 'تذكّر دائماً: لا أحد يستحق السخرية مهما كان شكله أو خطؤه.', en: 'Nobody deserves teasing—no matter how they look or learn.' },
      low: { ar: 'يا بطلي، لا تلم نفسك أبداً! وجودك لطيف، والخطأ فقط في التصرف المؤذي.', en: 'Sweetheart, never blame yourself—the only problem is mean behavior.' },
      skipped: { ar: 'قلبك الطيب بريء من أي أذى يصيبك.', en: 'You deserve warmth and zero blame.' },
    },
  },
  {
    id: 'BLC-07',
    subscaleId: 'respect_flaw_understanding',
    reverse: false,
    text: { ar: 'أحترم الأطفال المختلفين عنّي وأفهم أن لكل شخص عيوباً صغيرة ومواهب جميلة.', en: 'I respect kids who are different and know everyone has small flaws and great gifts.' },
    situationTag: { ar: 'احترام الاختلاف', en: 'Respecting Differences' },
    eduComment: {
      high: { ar: 'روح متسامحة ورائعة! تجعل مدرستك مكاناً آمناً للجميع.', en: 'Lovely respectful spirit! You help school feel safe for everyone.' },
      moderate: { ar: 'حين نلاحظ اختلافاً نختار الفضول اللطيف بدلاً من الضحك.', en: 'Meet differences with kind curiosity instead of jokes.' },
      low: { ar: 'لا يوجد إنسان كامل؛ الاحترام يجعلنا جميعاً نشعر بالأمان.', en: 'Nobody is perfect—respect keeps every kid safe.' },
      skipped: { ar: 'الاحترام المتبادل أساس الصداقة الحقيقية.', en: 'Mutual respect builds warm friendships.' },
    },
  },
  {
    id: 'BLC-08',
    subscaleId: 'respect_flaw_understanding',
    reverse: true,
    text: { ar: 'أحياناً أسخر من خطأ أو شكل زميلي لأضحك بقية الأطفال.', en: 'Sometimes I joke about a classmate’s looks or mistakes to make others laugh.' },
    situationTag: { ar: 'إيقاف السخرية', en: 'Kind Humor Only' },
    eduComment: {
      high: { ar: 'تهذيب جميل! لا تبني ضحكتك على ألم غيرك.', en: 'Wonderful kindness! Your laughs never rest on someone’s hurt.' },
      moderate: { ar: 'المزاح الجميل يجعل صاحبك يضحك معك وليس يبكي وحده.', en: 'Good humor makes your friend laugh WITH you, never feel alone.' },
      low: { ar: 'جرّب أن تعتذر بلطف إذا جرحت كلمةٌ منك أحداً؛ الشجاعة في الإصلاح!', en: 'If a joke ever stung, a kind sorry repairs hearts bravely.' },
      skipped: { ar: 'اختر كلمات ترفع القلوب لا تجرحها.', en: 'Choose words that lift hearts up.' },
    },
  },
  {
    id: 'BLC-09',
    subscaleId: 'bystander_support',
    reverse: false,
    text: { ar: 'إذا رأيت زميلاً يُترك وحيداً أو يُؤذى، أحاول أن أدعوه للعب معي أو أستدعي معلّمتي.', en: 'If I see a classmate left out or picked on, I invite them over or tell a teacher.' },
    situationTag: { ar: 'الشاهد الداعم', en: 'Safe Bystander' },
    eduComment: {
      high: { ar: 'بطل حقيقي للأمان! وجودك بجانب المتضرر يغيّر يومه كله.', en: 'A true safety hero! Your warmth changes someone’s whole day.' },
      moderate: { ar: 'دعوة صغيرة للّعب أو إخبار معلمتك ينهي الشعور بالوحدة.', en: 'One invite to play or alerting a teacher breaks loneliness fast.' },
      low: { ar: 'لا تقف في مواجهة خطر وحدك؛ أخبر معلّمتك بهدوء وابتسم للزميل المتعب.', en: 'Stay safe first—tell a teacher quietly and offer a warm smile.' },
      skipped: { ar: 'دعم المتضررين يبدأ بقلب لطيف وكبير موثوق.', en: 'Safe support blends warmth with adult help.' },
    },
  },
  {
    id: 'BLC-10',
    subscaleId: 'bystander_support',
    reverse: false,
    text: { ar: 'أعرف أن مساعدة المتضرر لا تكون بالضرب، بل بالكلمة الطيبة وإخبار الكبار الموثوقين.', en: 'I know helping someone hurt means kind words and calling safe adults—not fighting back.' },
    situationTag: { ar: 'الحماية دون عدوان', en: 'Help Without Fighting' },
    eduComment: {
      high: { ar: 'تمييز راقٍ بين الحزم والعدوان!', en: 'Smart difference between calm firmness and fighting!' },
      moderate: { ar: 'العنف يزيد المشكلة؛ الكبار والحزم الهادئ يحلّانها بأمان.', en: 'Fighting grows harm; calm adults keep everyone safe.' },
      low: { ar: 'استدعاء معلمتك أو والديك هو أذكى وأشجع طريقة للمساعدة.', en: 'Calling a safe adult is the smartest, bravest way to help.' },
      skipped: { ar: 'نحن نختار الأمان والحزم الهادئ دائماً.', en: 'We always pick calm firmness and safety.' },
    },
  },
];

const SHARED_SUBSCALES_TEEN: Record<BullyingSubscaleId, ChildSubscaleDef<BullyingSubscaleId>> = {
  bullying_awareness_refusal: {
    id: 'bullying_awareness_refusal',
    label: { ar: 'الوعي ورفض التنمر (حضورياً ورقمياً)', en: 'Awareness & Refusal (In-Person & Online)' },
    description: { ar: 'رصد الاستبعاد أو السخرية أو الضغط الرقمي المتكرر ورفض الانجرار إليه.', en: 'Recognizing repeated exclusion, mocking, or cyberbullying and refusing to join in.' },
    highNote: { ar: 'وعي ناضج يميّز بين الخلاف الطبيعي والتنمر الرقمي أو المدرسي ويرفضه بحزم.', en: 'Sharp awareness separating normal conflict from harmful bullying online or at school.' },
    moderateNote: { ar: 'ترى التنمر غالباً بوضوح، وقد يساعدك التدرّب على ردود قصيرة هادئة أمام ضغط الأقران.', en: 'You spot most bullying clearly; short calm responses help counter peer pressure.' },
    lowNote: { ar: 'الضغط الجماعي والسخرية الإلكترونية ليسا «مجرد مزاح»؛ تذكّر أن لك الحق في الانسحاب والإبلاغ.', en: 'Group pressure and cyber-teasing are never “just jokes”—stepping back and reporting is strength.' },
  },
  safe_boundaries: {
    id: 'safe_boundaries',
    label: { ar: 'الحدود الآمنة والرقمية', en: 'Safe Real-World & Digital Boundaries' },
    description: { ar: 'استخدام الحزم الهادئ والحظر والتوثيق وإشراك بالغ موثوق عند التكرار.', en: 'Holding calm firmness, muting/blocking/saving proof, and involving safe adults when repeated.' },
    highNote: { ar: 'تضع حدوداً واضحة وتحمي خصوصيتك وراحتك النفسية بوعي عالٍ.', en: 'You hold clear personal and digital boundaries to protect your peace.' },
    moderateNote: { ar: 'تعرف كثيراً من الحدود الآمنة؛ خطة التوثيق والإبلاغ ستمنحك قوة أكبر.', en: 'Strong start—keeping a calm document-and-report plan adds real protection.' },
    lowNote: { ar: 'لا تتحمّل الإيذاء وحدك حفاظاً على الصورة أو خوفاً من الضغوط؛ أمانك أولاً.', en: 'Never endure repeated harm quietly—your safety always outranks social pressure.' },
  },
  self_acceptance_contentment: {
    id: 'self_acceptance_contentment',
    label: { ar: 'تقبّل الذات والرضا بالحياة', en: 'Self-Acceptance & Grounded Worth' },
    description: { ar: 'حماية صورتك الذاتية من الاستفزاز أو المقارنات القاسية أو التنمر على المظهر.', en: 'Shielding your self-worth from teasing, harsh comparison, or appearance shaming.' },
    highNote: { ar: 'تستند إلى قيمة داخلية ثابتة لا تحدّدها تعليقات عابرة أو أرقام المنصات.', en: 'Steady inner worth that refuses to be shrunk by cruel comments or likes.' },
    moderateNote: { ar: 'قد تهتز ثقتك أحياناً بعد تعليق قاسٍ ثم تستعيد توازنك؛ رفقك بنفسك مهم.', en: 'Cruel remarks may sting briefly before balance returns—keep self-compassion close.' },
    lowNote: { ar: 'التنمر يعكس سلوكاً غير سوي لدى صاحبه ولا يقلّل من قيمتك أو مكانتك أبداً.', en: 'Bullying reflects harmful behavior—never a flaw in your worth or dignity.' },
  },
  respect_flaw_understanding: {
    id: 'respect_flaw_understanding',
    label: { ar: 'احترام الآخرين وفهم عيوبهم', en: 'Respect & Human Imperfection' },
    description: { ar: 'تجنّب التنمّر العكسي أو نشر الشائعات وفهم أن كل إنسان يخطئ ويتطوّر.', en: 'Rejecting rumors or shaming, recognizing everyone has imperfections and room to grow.' },
    highNote: { ar: 'نضج علائقي واضح! ترفض الإقصاء والفضائح وتبني مناخ احترام.', en: 'Mature relational respect—rejecting rumors and shaming.' },
    moderateNote: { ar: 'تميل للاحترام؛ تذكّر أن إعادة نشر مزحة مؤذية تشارك في الأذى.', en: 'Mostly respectful—remember reposting mean jokes keeps harm alive.' },
    lowNote: { ar: 'الخلاف أو الاختلاف طبيعي، لكن السخرية من عيوب الناس تترك أثراً لا يُنسى.', en: 'Disagreement is human; mocking someone’s flaws leaves real scars.' },
  },
  bystander_support: {
    id: 'bystander_support',
    label: { ar: 'دعم المتضررين', en: 'Active Safe Bystander Support' },
    description: { ar: 'عدم التصفيق للتنمر، مواساة المتضرر خاصاً، وإبلاغ المرشد أو بالغ موثوق بأمان.', en: 'Refusing to amplify harm, checking in privately, and safely alerting a counselor or trusted adult.' },
    highNote: { ar: 'قيادة هادئة وشجاعة! تحمي نفسك وتساند المتضرر دون تصعيد عدواني.', en: 'Calm courageous leadership—supporting targets safely without escalating.' },
    moderateNote: { ar: 'نية طيبة لدعم غيرك؛ رسالة خاصة صادقة قد تنقذ يوم زميلك.', en: 'Caring intent—even one private supportive message lifts a heavy day.' },
    lowNote: { ar: 'لست مطالباً بالمواجهة الفردية الخطرة؛ سحب التفاعل ودعم المتضرر سراً وإبلاغ مرشد خطوات آمنة.', en: 'You need not confront alone—refuse to amplify, check in kindly, and alert a safe adult.' },
  },
};

const TEEN_QUESTIONS: ChildQuestionDef<BullyingSubscaleId>[] = [
  {
    id: 'BLT-01',
    subscaleId: 'bullying_awareness_refusal',
    reverse: false,
    text: { ar: 'أميّز بوضوح بين الخلاف العابر والتنمر المتكرر أو السخرية الإلكترونية المستمرة.', en: 'I can clearly tell a passing disagreement apart from repeated bullying or cyber-harassment.' },
    situationTag: { ar: 'وعي رقمي واجتماعي', en: 'Social & Digital Clarity' },
    eduComment: {
      high: { ar: 'وعي ناضج يحميك من تبرير الإيذاء تحت غطاء «مجرد مزاح».', en: 'Sharp clarity protects you from excusing harm as “just joking.”' },
      moderate: { ar: 'انتبه لتكرار السلوك واختلال القوة — هما علامتا التنمر الواضحتان.', en: 'Watch for repetition and imbalance—two clear markers of bullying.' },
      low: { ar: 'الضغط المتكرر أو نشر تعليقات مؤذية عبر الإنترنت تنمر حقيقي لا مزاح.', en: 'Repeated targeting or cruel posts are genuine bullying, not humor.' },
      skipped: { ar: 'التمييز الهادئ يساعدك على التصرف بثقة.', en: 'Clear definitions make steady responses easier.' },
    },
  },
  {
    id: 'BLT-02',
    subscaleId: 'bullying_awareness_refusal',
    reverse: true,
    text: { ar: 'أحياناً أوافق على السخرية من زميل في مجموعة الدردشة حتى لا أُستبعَد.', en: 'I sometimes go along with mocking someone in a group chat so I won’t be left out.' },
    situationTag: { ar: 'ضغط الأقران', en: 'Peer Pressure' },
    eduComment: {
      high: { ar: 'استقلالية قوية! تحفظ قيمك حتى تحت ضغط المجموعة.', en: 'Strong integrity—holding your values even under group pressure.' },
      moderate: { ar: 'الصمت أو مغادرة المحادثة موقف محترم وأكثر أماناً من المجاملة المؤذية.', en: 'Staying out or leaving the chat is safer and kinder than joining in.' },
      low: { ar: 'الانتماء القائم على إيذاء آخرين ليس أماناً حقيقياً؛ اختر دوائر تحترمك كما أنت.', en: 'Belonging built on mocking others is never real safety.' },
      skipped: { ar: 'المجموعات الصحية لا تطلب منك إيذاء أحد.', en: 'Healthy circles never require hurting anyone.' },
    },
  },
  {
    id: 'BLT-03',
    subscaleId: 'safe_boundaries',
    reverse: false,
    text: { ar: 'عند التعرّض لتعليقات أو رسائل مؤذية، أستخدم الحزم الهادئ أو الحظر وأحتفظ بدليل إن تكرّر.', en: 'When facing repeated mean comments or messages, I respond firmly or block/mute and save proof.' },
    situationTag: { ar: 'الحزم والحدود الرقمية', en: 'Digital Boundaries' },
    eduComment: {
      high: { ar: 'تصرف احترافي وهادئ يحمي خصوصيتك وراحتك النفسية.', en: 'Smart, calm steps that protect your peace and safety.' },
      moderate: { ar: 'عدم الانجرار للجدال الغاضب مع الحظر والتوثيق يقطع دورة الأذى.', en: 'Refusing rage-bait while blocking and saving proof breaks the cycle.' },
      low: { ar: 'لست مجبراً على استقبال أذى في هاتفك أو محيطك؛ احظر وبلّغ واستشر بالغاً موثوقاً.', en: 'You owe nobody access to hurt you—mute, save proof, and tell a safe adult.' },
      skipped: { ar: 'بطاقة الحدود الرقمية متاحة داخل الفصل.', en: 'Digital boundary steps appear right inside this chapter.' },
    },
  },
  {
    id: 'BLT-04',
    subscaleId: 'safe_boundaries',
    reverse: true,
    text: { ar: 'أُفضّل تحمّل التنمر بصمت لأنني أخاف أن يضاعف الإبلاغ المشكلة أو يشوّه صورتي.', en: 'I endure bullying silently because I fear telling someone will make things worse.' },
    situationTag: { ar: 'كسر الصمت بأمان', en: 'Breaking Silence Safely' },
    eduComment: {
      high: { ar: 'حكمة شجاعة! إشراك مرشد أو بالغ موثوق يحميك فعلياً.', en: 'Wise courage! Involving a counselor or safe adult builds real safety.' },
      moderate: { ar: 'اختر شخصاً واحداً موثوقاً ومهادئاً يفكر معك بهدوء قبل أي خطوة.', en: 'Pick one calm trusted adult to plan safe next steps with you.' },
      low: { ar: 'الصمت يطيل الأذى؛ الإبلاغ الآمن ليس ضعفاً بل استرداد هادئ لحقك.', en: 'Silence stretches harm out; safe reporting calmly restores protection.' },
      skipped: { ar: 'بطاقة الأمان والإحالة تقدّم خطوات غير صدامية.', en: 'See the Safety & Referral card for calm non-confrontational steps.' },
    },
  },
  {
    id: 'BLT-05',
    subscaleId: 'self_acceptance_contentment',
    reverse: false,
    text: { ar: 'تظلّ ثقتي بقيمي وكرامتي ثابتة حتى لو تلقّيتُ انتقاداً ساخراً من مجموعة.', en: 'My sense of dignity and worth stays steady even if a group makes a mocking remark.' },
    situationTag: { ar: 'ثبات تقدير الذات', en: 'Steady Dignity' },
    eduComment: {
      high: { ar: 'مناعة نفسية رائعة تحمي هويتك من ضجيج الآخرين.', en: 'Strong emotional grounding protecting your identity from noise.' },
      moderate: { ar: 'قد يستفزّك التعليق مؤقتاً؛ خذ وقتاً ثم ارجع لمن يعرفون حقيقتك.', en: 'Remarks sting briefly—return to people who genuinely know you.' },
      low: { ar: 'قيمتك أعمق بكثير من تقييم عابر أو مزحة سطحية على شاشة.', en: 'Your worth runs way deeper than passing jokes or screen comments.' },
      skipped: { ar: 'لا تمنح تعليقاً قاسياً سلطة تعريفك.', en: 'Cruel remarks never get to define who you are.' },
    },
  },
  {
    id: 'BLT-06',
    subscaleId: 'self_acceptance_contentment',
    reverse: true,
    text: { ar: 'أشعر أحياناً بأنني أستحق الإقصاء أو السخرية بسبب شكلي أو اختلاف اهتماماتي.', en: 'I sometimes feel I deserve to be left out or teased because of how I look or my interests.' },
    situationTag: { ar: 'رفع وصمة اللوم', en: 'Rejecting Self-Blame' },
    eduComment: {
      high: { ar: 'رفض واعٍ للوم الذات! لا شيء يبرّر الإقصاء أو الإهانة.', en: 'Healthy clarity! Nothing ever justifies exclusion or shaming.' },
      moderate: { ar: 'تذكّر: الاختلاف في الشكل أو الاهتمام ليس دعوةً للسخرية أبداً.', en: 'Different looks or interests are never permission for teasing.' },
      low: { ar: 'لا أحد يستحق الإيذاء أبداً؛ التعرّض للتنمر ليس خطأك الشخصي مطلقاً.', en: 'Nobody deserves bullying—being targeted is NEVER your fault.' },
      skipped: { ar: 'قيمتك ثابتة وكرامتك محفوظة دائماً.', en: 'Your dignity stands untouched.' },
    },
  },
  {
    id: 'BLT-07',
    subscaleId: 'respect_flaw_understanding',
    reverse: false,
    text: { ar: 'أتعامل مع اختلافات زملائي باحترام وأرفض تحويل أخطائهم إلى مادة للضحك أو التداول.', en: 'I treat classmates’ differences respectfully and refuse to turn their mistakes into gossip.' },
    situationTag: { ar: 'احترام الكرامة', en: 'Protecting Dignity' },
    eduComment: {
      high: { ar: 'نضج أخلاقي يبني بيئة مدرسية ورقمية صحية.', en: 'Strong maturity that builds healthier school and online spaces.' },
      moderate: { ar: 'اسأل نفسك قبل نشر أي لقطة: «هل أرضى ذلك لنفسي؟».', en: 'Ask before sharing any screenshot: “Would I want this done to me?”' },
      low: { ar: 'تحويل عثرات الناس إلى ضحك جماعي يترك أثراً ثقيلاً؛ الاحترام خيار أقوى.', en: 'Mocking mistakes leaves lasting harm; respect is stronger.' },
      skipped: { ar: 'الاحترام المتبادل أساس النضج.', en: 'Respect strengthens every circle.' },
    },
  },
  {
    id: 'BLT-08',
    subscaleId: 'respect_flaw_understanding',
    reverse: true,
    text: { ar: 'أحياناً أردّ على السخرية بإهانة مضاعفة أو نشر شائعة للدفاع عن نفسي.', en: 'Sometimes I respond to mocking with harsher insults or spreading rumors back.' },
    situationTag: { ar: 'الحزم لا العدوان', en: 'Firmness Not Aggression' },
    eduComment: {
      high: { ar: 'تمييز ناضج بين الدفاع الحازم والانتقام المؤذي.', en: 'Mature balance between firm self-defense and revenge.' },
      moderate: { ar: 'الردّ بالمثل يغذي الصراع ويفقدك موقع الأمان؛ اختر الحزم الهادئ.', en: 'Insulting back fuels drama; calm boundaries protect your dignity.' },
      low: { ar: 'الحزم يحمي حقك بكرامة، أما العدوان المضاد فيدور بك في نفس الدائرة المؤذية.', en: 'Firmness protects calmly; retaliation keeps the harmful loop spinning.' },
      skipped: { ar: 'نراجع الفرق بين الحزم والعدوان داخل الفصل.', en: 'We compare firmness vs. aggression inside the chapter.' },
    },
  },
  {
    id: 'BLT-09',
    subscaleId: 'bystander_support',
    reverse: false,
    text: { ar: 'إذا رأيت زميلاً يُستهدف، لا أساهم في النشر أو التصفيق، وأحاول طمأنته برسالة خاصة أو حضور داعم.', en: 'If I see someone targeted, I refuse to amplify it and check in kindly in private.' },
    situationTag: { ar: 'دعم آمن', en: 'Safe Support' },
    eduComment: {
      high: { ar: 'موقف شجاع ومؤثر! كلمة دعم واحدة تخفّف عزلة المتضرر.', en: 'Impactful courage! One kind check-in breaks real isolation.' },
      moderate: { ar: 'عدم المشاركة في الضحك أو النشر خطوة قوية ومهمة بحد ذاتها.', en: 'Refusing to amplify is already a meaningful protective act.' },
      low: { ar: 'لا حاجة للمواجهة الصاخبة؛ تواصل خاص ولطيف مع المتضرر يصنع فرقاً كبيراً.', en: 'Skip loud confrontation—one quiet supportive message means the world.' },
      skipped: { ar: 'كلنا قادرون على تقليل الأذى بهدوء.', en: 'Everyone can lower harm calmly.' },
    },
  },
  {
    id: 'BLT-10',
    subscaleId: 'bystander_support',
    reverse: false,
    text: { ar: 'أعرف متى يكون الموقف أكبر من قدرتي الفردية فأستعين بمرشد مدرسي أو بالغ موثوق لحماية المتضرر.', en: 'I recognize when harm exceeds my capacity and alert a counselor or trusted adult.' },
    situationTag: { ar: 'الإحالة الآمنة', en: 'Safe Referral' },
    eduComment: {
      high: { ar: 'مسؤولية ناضجة تحمي المتضرر وتحميك أنت أيضاً.', en: 'Mature responsibility protecting both your peer and yourself.' },
      moderate: { ar: 'الإبلاغ الهادئ عند التهديد أو الأذى الجسدي أو الرقمي خطوة ضرورية.', en: 'Alerting safe adults matters most for threats, repeated harm, or blackmail.' },
      low: { ar: 'ليس مطلوباً أن تصلح المواقف الخطيرة وحدك؛ المرشدون والوالدان هم شبكة الحماية.', en: 'Serious harm belongs with safe adults and counselors—not your shoulders alone.' },
      skipped: { ar: 'راجع بطاقة الأمان والإحالة أسفل الفصل.', en: 'See the Safety & Referral card below.' },
    },
  },
];

const SAFETY_CARD_CHILD: BullyingSafetyReferralCard = {
  title: { ar: 'بطاقة الأمان والإحالة (لستَ وحدك أبداً)', en: 'Safety & Referral Card (You Are Never Alone)' },
  nonDiagnosticBadge: { ar: 'إرشاد تربوي غير تشخيصي', en: 'Non-Diagnostic Educational Guidance' },
  body: {
    ar: 'هذه البطاقة ليست تشخيصاً طبياً ولا لومًا لأي أسرة. إذا تكرّرت مضايقة أو سخرية أو دفع جعلك تشعر بالخوف أو الحزن، فأخبر فوراً أحد الكبار الذين تثق بهم في بيتك أو مدرستك.',
    en: 'This card is educational guidance—never a medical diagnosis or blame toward any family. If teasing, pushing, or mean words keep happening and make you feel scared or sad, tell a safe grown-up right away.',
  },
  steps: [
    { ar: 'ابتعد بهدوء نحو مكان قريب من الكبار (مثل معلمتك أو ساحة الفصل).', en: 'Step calmly toward a safe adult (like a teacher or playground monitor).' },
    { ar: 'احكِ لأحد والديك أو المرشد المدرسي ما حدث بوضوح دون خوف.', en: 'Tell a parent or school counselor clearly what happened.' },
    { ar: 'يمكن لأسرتك الاستعانة بخط دعم الطفل أو الإرشاد المدرسي المحلي عند وجود أذى متكرر.', en: 'Your family may also reach a local school counselor or child helpline for ongoing support.' },
  ],
  disclaimer: {
    ar: 'ملاحظة: هذه الوحدة تثقيفية داعمة ولا تحلّ محل الحماية المدرسية أو الرعاية المتخصّصة عند الخطر.',
    en: 'Note: This educational module supports awareness and does not replace school protection or specialized care in unsafe situations.',
  },
};

const SAFETY_CARD_TEEN: BullyingSafetyReferralCard = {
  title: { ar: 'بطاقة الأمان والإحالة (الدعم المهني والمجتمعي)', en: 'Safety & Referral Card (Trusted Support Pathways)' },
  nonDiagnosticBadge: { ar: 'أداة تثقيفية غير تشخيصية', en: 'Non-Diagnostic Educational Resource' },
  body: {
    ar: 'هذا الفصل لا يقدّم تشخيصاً سريرياً ولا يوجّه لوماً للأسرة. عند تكرار التنمر المدرسي أو الرقمي أو التهديد أو الشعور بضغط نفسي متواصل، من حقّك طلب دعم هادئ ومنظّم.',
    en: 'This module provides non-diagnostic educational support without blaming any family. If in-person or online bullying, threats, or ongoing distress persist, reaching out for structured support is your right.',
  },
  steps: [
    { ar: 'احتفظ بأدلة هادئة (تواريخ، لقطات شاشة عند الأذى الرقمي) ولا تدخل في جدال تصعيدي.', en: 'Save calm records (dates, screenshots for online harm) and avoid escalating arguments.' },
    { ar: 'تواصل مع المرشد المدرسي أو ولي أمر موثوق أو معلم قريب لوضع خطة حماية عملية.', en: 'Connect with a school counselor, trusted guardian, or caring teacher for a real safety plan.' },
    { ar: 'عند وجود تهديد أو إيذاء متكرر، استعن بخطوط مساندة الأطفال والشباب المحلية المعتمدة في بلدك.', en: 'For repeated threats or harm, contact your local accredited youth/child helpline or protection service.' },
  ],
  disclaimer: {
    ar: 'ملاحظة: تظل هذه البطاقة إرشادية وقائية ولا تغني عن الإجراءات المدرسية أو الدعم المتخصّص عند الحاجة.',
    en: 'Note: This preventive resource complements—and never replaces—school safeguarding or licensed care when needed.',
  },
};

export const STANDALONE_BULLYING_PACKS: Record<BullyingAudience, BullyingModulePack> = {
  child: {
    id: STANDALONE_BULLYING_ID,
    audience: 'child',
    heroIllustration: 'shield_heart',
    exerciseIllustration: 'helping_hands',
    subscales: SHARED_SUBSCALES_CHILD,
    questions: CHILD_QUESTIONS,
    safetyCard: SAFETY_CARD_CHILD,
    book: {
      chapterNumber: 0,
      chapterId: STANDALONE_BULLYING_ID,
      schemaKey: STANDALONE_BULLYING_SCHEMA_KEY,
      badge: { ar: 'ملحق مستقل · نسخة الأطفال', en: 'Standalone Supplement · Child Edition' },
      title: { ar: 'درع الأمان اللطيف: معاً ضدّ التنمر', en: 'The Kind Safety Shield: Together Against Bullying' },
      subtitle: { ar: 'ملحق مستقل خارج ترقيم الفصول 0–14 لحماية قلبك وصداقاتك بأمان', en: 'An independent supplement outside Chapters 0–14 for safe kindness & boundaries' },
      heroIllustration: 'shield_heart',
      exerciseIllustration: 'helping_hands',
      openingThought: { ar: 'الأذى المتكرر ليس مزاحاً أبداً، والتعرّض له ليس خطأك الشخصي أبداً!', en: 'Repeated meanness is never a joke, and being targeted is NEVER your fault!' },
      openingLetter: (name) => ({
        ar: `يا صديقي العزيز ${name}، إذا قال لك أحد كلاماً قاسياً أو تركك خارج اللعبة أو دفعك، فأهم جملة في هذه الصفحة هي: «هذا ليس خطأك!». أنت تستحق أن تلعب وتضحك في مدرسة آمنة. هذا الملحق المستقل يعلّمك درعاً لطيفاً يحميك ويحمي أصدقاءك.`,
        en: `Dear friend ${name}, if someone ever teases you, leaves you out on purpose, or pushes you, hear this clearly: “It is NOT your fault!” You deserve safe smiles and fair play. This standalone guide gives you a calm, strong shield for yourself and friends.`,
      }),
      dialogueTitle: { ar: 'الفرق بين الحزم والعدوان، وكيف أتصرف كشاهد داعم؟', en: 'Firmness vs. Fighting & How to Be a Safe Helper' },
      guidanceTalk: {
        ar: 'الحزم هو أن أقول بصوت واضح وهادئ: «توقّف، هذا لا يعجبني»، ثم أبتعد نحو كبار موثوقين. أما العدوان فهو الضرب أو الشتم الذي يزيد المشكلة. وكشاهد داعم، لا أضحك على الأذى، بل أبتسم للمتضرر وأستدعي معلمتي بهدوء.',
        en: 'Firmness means saying clearly and calmly “Stop, I don’t like that!” and stepping toward a safe grown-up. Fighting back only grows the problem. As a safe helper, I never laugh along—I offer a kind smile and calmly tell a teacher.',
      },
      companionLetter: (name) => ({
        ar: `يا ${name}، تذكّر أن إخبار والديك أو معلمتك حين يؤذيك أحد ليس وشاية أبداً؛ بل هو طريقة شجاعة لتحمي نفسك وغيرك.`,
        en: `${name}, telling a parent or teacher when someone keeps hurting you is never tattling—it is brave self-care.`,
      }),
      gentleDialogue: [
        { speaker: { ar: 'صوتي الخائف', en: 'My Worried Voice' }, line: { ar: 'سخر منّي زميلي أمام الصف... ربما السبب أنني مختلف.', en: 'Someone teased me in front of class… maybe it’s my fault.' } },
        { speaker: { ar: 'درعي الآمن', en: 'My Safe Shield Voice' }, line: { ar: 'لا أبداً! اختلافك جميل؛ سأقول بهدوء «توقّف» ثم أخبر معلمتي لأبقى آمناً.', en: 'Never! Being you is wonderful. I’ll say a calm “stop” and tell my teacher to stay safe.' } },
        { speaker: { ar: 'صوتي الخائف', en: 'My Worried Voice' }, line: { ar: 'وماذا أفعل إذا رأيت طفلاً آخر يُضايَق؟', en: 'What if I see another kid being picked on?' } },
        { speaker: { ar: 'درعي الآمن', en: 'My Safe Shield Voice' }, line: { ar: 'لن أضحك أو أنضمّ؛ سأدعوه للعب معي أو أستدعي كبيراً موثوقاً فوراً.', en: 'I won’t laugh along—I’ll invite them to play or call a safe adult right away.' } },
      ],
      exercises: [
        {
          id: 'blc-safety-plan',
          illustrationKey: 'shield_heart',
          title: { ar: 'خطة الأمان الفورية وبطاقة الحدود', en: 'My Quick Safety Plan & Boundary Card' },
          duration: { ar: '4 دقائق سهلة', en: '4 easy minutes' },
          goal: { ar: 'حفظ ٣ خطوات فورية عند المضايقة.', en: 'Practice 3 quick steps whenever teasing starts.' },
          steps: [
            { ar: '١) أقول بثبات وهدوء: «توقّف، لا أحب هذا».', en: '1) Say firmly and calmly: “Stop, I don’t like that.”' },
            { ar: '٢) أبتعد فوراً نحو مكان فيه معلم أو أصدقاء طيبون.', en: '2) Walk calmly toward a teacher or kind buddies.' },
            { ar: '٣) أخبر أحد الكبار الموثوقين في بيتي أو مدرستي.', en: '3) Tell a trusted grown-up at home or school.' },
          ],
          writePrompt: { ar: 'جملة الحدود التي سأستخدمها هي...', en: 'My calm boundary phrase is…' },
        },
        {
          id: 'blc-trusted-adults',
          illustrationKey: 'helping_hands',
          title: { ar: 'شبكة البالغين الموثوقين', en: 'My Trusted Grown-Ups Network' },
          duration: { ar: '4 دقائق دافئة', en: '4 warm minutes' },
          goal: { ar: 'تسمية ٣ أشخاص كبار يحمونك ويستمعون إليك.', en: 'List 3 safe adults who listen and protect you.' },
          steps: [
            { ar: 'شخص في البيت أثق به وأحكي له.', en: 'One trusted person at home.' },
            { ar: 'شخص في المدرسة (معلم أو مرشد).', en: 'One safe helper at school (teacher or counselor).' },
            { ar: 'شخص ثالث من العائلة أو النادي أرتاح له.', en: 'One more warm adult I trust.' },
          ],
          writePrompt: { ar: 'شبكة أماني تضم...', en: 'My trusted safety team includes…' },
        },
      ],
      tipsTitle: { ar: 'نصائح لطيفة للأمان والوقوف بجانب الأصدقاء', en: 'Kind Tips for Safety & Helping Friends' },
      tips: [
        { ar: 'المزاح الجميل يُضحك الجميع؛ الأذى المتكرر ليس مزاحاً.', en: 'Real jokes make everyone smile; repeated hurt is not a joke.' },
        { ar: 'لا تردّ على الضرب بالضرب؛ ابتعد وأخبر الكبار.', en: 'Skip fighting back—step away and tell a safe grown-up.' },
        { ar: 'ابقَ مع صديق أو مجموعة طيبة في الفسحة والممرات.', en: 'Stick near kind friends or teachers during recess.' },
        { ar: 'ابتسامة للمتضرر تقلّل حزنه وتجعله يشعر أنه ليس وحيداً.', en: 'A kind smile shows a lonely classmate they belong.' },
      ],
      miniDialogues: [
        { situation: { ar: 'إذا نعتني أحد بلقب مؤذٍ', en: 'If someone calls me a mean name' }, insteadOf: { ar: 'أبكي وحدي وأخفي الأمر.', en: 'Cry alone and hide it.' }, trySaying: { ar: '«توقّف، اسمي (اسمي الحقيقي) ولا أقبل هذا» ثم أذهب لمعلمتي.', en: '“Stop, call me by my real name”—then walk to a teacher.' } },
        { situation: { ar: 'إذا رأيت طفلاً يُدفع في الفسحة', en: 'If I see a kid being pushed' }, insteadOf: { ar: 'أقف وأشاهد أو أضحك.', en: 'Watch or laugh along.' }, trySaying: { ar: 'أذهب للمعلمة وأقول: «فلان يحتاج مساعدة في الساحة».', en: 'Tell a teacher calmly: “Someone needs help on the playground.”' } },
      ],
      story: {
        title: { ar: 'حدوتة: درع السلحفاة الحكيمة والأرنب المساند', en: 'Story: The Wise Turtle Shield & Kind Rabbit' },
        body: {
          ar: 'كان قردٌ صغير يرمي كلمات ساخرة كل صباح نحو السلحفاة الهادئة «سلمى». حزنت سلمى أول يوم وظنت أن بطأها خطأ، ثم تذكّرت أن قشرتها ليس فيها عيب! في اليوم التالي وقفت بثبات وقالت بصوت واضح: «توقّف! السخرية لا تعجبني»، ومشت بهدوء نحو الغزالة الحارسة في الحديقة. شاهد الأرنب الشجاع ما حدث، فلم يضحك للقرد، بل مشى بجانب سلمى وقال مبتسماً: «لنلعب معاً يا صديقتي!». وتعلّمت الحديقة كلها أن الحزم الهادئ والرفقة الطيبة أقوى من أي سخرية.',
          en: 'A cheeky monkey tossed mean jokes every morning at gentle turtle Salma. On day one Salma felt sad and wondered if being slow was wrong—then remembered her shell was wonderful! Next morning she stood tall, said clearly “Stop! Mocking is not okay,” and walked calmly to Deer the park helper. Brave Rabbit saw everything, refused to laugh, and walked beside Salma smiling: “Want to play together?” The whole meadow learned calm firmness and kind buddies always shine stronger than teasing.',
        },
        moral: { ar: 'الرسالة اللطيفة: لا تضرب ولا تخبئ الأذى؛ قل «توقّف»، ابتعد بأمان، ورافق من يدعمك.', en: 'Gentle lesson: Never fight or hide harm—say “stop,” walk safe, and lean on kind allies.' },
      },
      motivationalThoughts: [
        { ar: 'التعرّض للأذى ليس خطئي أبداً.', en: 'Being teased is never my fault.' },
        { ar: 'حزمي الهادئ يحميني دون أن أؤذي أحداً.', en: 'My calm firmness protects me safely.' },
        { ar: 'شخص واحد داعم يصنع فرقاً كبيراً.', en: 'One kind helper changes the whole day.' },
      ],
    },
  },
  adolescent: {
    id: STANDALONE_BULLYING_ID,
    audience: 'adolescent',
    heroIllustration: 'shield_heart',
    exerciseIllustration: 'helping_hands',
    subscales: SHARED_SUBSCALES_TEEN,
    questions: TEEN_QUESTIONS,
    safetyCard: SAFETY_CARD_TEEN,
    book: {
      chapterNumber: 0,
      chapterId: STANDALONE_BULLYING_ID,
      schemaKey: STANDALONE_BULLYING_SCHEMA_KEY,
      badge: { ar: 'ملحق مستقل · نسخة المراهقين', en: 'Standalone Supplement · Teen Edition' },
      title: { ar: 'الحدود الواعية ومناهضة التنمر (المدرسي والرقمي)', en: 'Conscious Boundaries & Standing Against Bullying' },
      subtitle: { ar: 'ملحق مستقل خارج الفصول 0–14 يراعي ضغط الأقران والهوية الرقمية والكرامة الشخصية', en: 'An independent supplement outside Chapters 0–14 for peer pressure, digital life, and dignity' },
      heroIllustration: 'shield_heart',
      exerciseIllustration: 'helping_hands',
      openingThought: { ar: 'القوة ليست في رفع الصوت أو تصيّد عيوب الآخرين؛ بل في حماية كرامتك ورفض إهانتك أو إهانة غيرك بهدوء.', en: 'Real strength is never tearing others down—it is calmly guarding your dignity and refusing harm.' },
      openingLetter: (name) => ({
        ar: `عزيزي ${name}، في سنوات المراهقة يشتدّ حسّ الانتماء وضغط الأقران وحضور المنصات الرقمية، وقد يلبس التنمر أحياناً قناع «المزاح» أو الإقصاء الصامت أو التعليقات الساخرة. اعلم بوضوح تام أن تعرّضك للتنمر لا يعبّر عن نقص فيك ولا خطأً شخصياً؛ إنه خلل في السلوك نفسه ويستحق حدوداً واضحة ودعماً آمناً.`,
        en: `Dear ${name}, teen years amplify belonging, peer pressure, and digital spaces—where bullying often disguises itself as “jokes,” silent exclusion, or harsh online posts. Know clearly: being targeted is never your fault or a flaw in you. It is harmful behavior that deserves calm boundaries and real support.`,
      }),
      dialogueTitle: { ar: 'الفرق بين الحزم والعدوان، وكيف أتصرف كشاهد داعم؟', en: 'Firmness vs. Aggression & Safe Active Bystanding' },
      guidanceTalk: {
        ar: 'الحزم الواعي يحمي حدودك بلغة مباشرة غير مهينة، مع استخدام أدوات التوثيق والحظر عند الإيذاء الرقمي. أما العدوان المضاد فيدخلك في حلقة تصعيد تؤذيك. وكشاهد داعم، لا تشارك المحتوى المؤذي ولا تعزّز سطوة المتنمّر بالتفاعل؛ بل ساند المتضرر برسالة خاصة وبلّغ المرشد أو بالغاً موثوقاً عند الاستمرار أو التهديد.',
        en: 'Conscious firmness holds boundaries cleanly without insults—paired with muting, blocking, and saving proof online. Retaliation traps you inside the escalation loop. As a safe bystander, refuse to amplify mean posts, send the target a private supportive check-in, and involve a counselor or trusted adult for ongoing harm or threats.',
      },
      companionLetter: (name) => ({
        ar: `يا ${name}، إشراك المرشد المدرسي أو شخص بالغ حكيم عند التكرار ليس استسلاماً؛ بل قرار ناضج يحفظ سلامتك النفسية ووقتك ومستقبلك.`,
        en: `${name}, bringing a counselor or trusted adult in when harm persists is not giving up—it is smart stewardship of your peace and future.`,
      }),
      gentleDialogue: [
        { speaker: { ar: 'ضغط المجموعة الداخلي', en: 'Inner Peer Pressure' }, line: { ar: 'إن لم أسكت أو أبلّغ قد يصفونني بالضعيف أو يخرجونني من المجموعة.', en: 'If I speak up or report, maybe they’ll call me weak or push me out.' } },
        { speaker: { ar: 'صوتي الواعي', en: 'My Grounded Voice' }, line: { ar: 'الكرامة لا تُشترى بالمجاملة المؤذية. أضع حداً واضحاً، أوثّق ما يحدث، وأقترب من دوائر صحية.', en: 'Dignity is never bought with cruel silence. I set clear limits, keep records, and lean into healthy circles.' } },
        { speaker: { ar: 'ضغط المجموعة الداخلي', en: 'Inner Peer Pressure' }, line: { ar: 'هل أردّ بإهانة أقوى عبر الرسائل؟', en: 'Should I fire back a harsher comeback online?' } },
        { speaker: { ar: 'صوتي الواعي', en: 'My Grounded Voice' }, line: { ar: 'لا؛ الحظر وحفظ الدليل ومواصلة يومي يسحب الوقود من التنمر تماماً.', en: 'No—blocking, saving evidence, and walking on starves bullying of all fuel.' } },
      ],
      exercises: [
        {
          id: 'blt-safety-plan',
          illustrationKey: 'shield_heart',
          title: { ar: 'خطة الأمان الفورية وبطاقة الحدود الرقمية', en: 'Immediate Safety & Digital Boundary Card' },
          duration: { ar: '6 دقائق مركّزة', en: '6 focused minutes' },
          goal: { ar: 'ترتيب خطوات عملية غير تصعيدية للتعامل مع التنمر الحضوري والرقمي.', en: 'Map non-escalating responses for both school and digital bullying.' },
          steps: [
            { ar: 'حضورياً: جملة حاسمة قصيرة («هذا غير مقبول») ثم مغادرة المكان.', en: 'In person: one short firm line (“Not okay.”) and exit calmly.' },
            { ar: 'رقمياً: لا تردّ بانفعال — التقط لقطة شاشة للتاريخ، احظر، وأبلغ المنصة عند الحاجة.', en: 'Online: skip rage replies—screenshot with date, block/mute, and report.' },
            { ar: 'أطلع شخصاً موثوقاً (مرشداً أو ولي أمر) إذا تكرر الموقف أكثر من مرة.', en: 'Loop in a safe adult or school counselor if it repeats.' },
          ],
          writePrompt: { ar: 'الحدّ الأول الذي سأحافظ عليه في محيطي وهاتفي هو...', en: 'The first boundary I am holding in real life and online is…' },
        },
        {
          id: 'blt-trusted-adults',
          illustrationKey: 'helping_hands',
          title: { ar: 'شبكة الدعم والبالغين الموثوقين', en: 'My Support & Trusted Adults Network' },
          duration: { ar: '5 دقائق هادئة', en: '5 calm minutes' },
          goal: { ar: 'تحديد ٣ نقاط دعم آمنة يمكنك اللجوء إليها بثقة.', en: 'Identify 3 reliable support anchors you can contact confidently.' },
          steps: [
            { ar: 'بالغ موثوق في الأسرة يستمع دون لوم متسرّع.', en: 'One calm family adult who listens without blame.' },
            { ar: 'مرشد مدرسي أو معلّم متوازن في البيئة الدراسية.', en: 'One school counselor or fair teacher.' },
            { ar: 'صديق حقيقي يحترمك ويصون خصوصيتك (أو جهة إرشاد معتمدة محلياً).', en: 'One loyal respectful peer (plus a local helpline note).' },
          ],
          writePrompt: { ar: 'دائرتي الآمنة تتكوّن من...', en: 'My grounded support circle includes…' },
        },
      ],
      tipsTitle: { ar: 'مبادئ عملية لمناهضة التنمر وحماية الكرامة', en: 'Practical Principles Against Bullying' },
      tips: [
        { ar: 'حرم التنمر من الوقود: لا تمنحه تفاعلاً غاضباً أو جدالاً علنياً.', en: 'Starve bullying of fuel—skip public outrage loops.' },
        { ar: 'احتفظ بأدلة موضوعية قبل الحذف أو الحظر عند الإيذاء الرقمي.', en: 'Save calm screenshots before blocking online harassment.' },
        { ar: 'إزالة التفاعل مع المنشورات الساخرة خطوة قيادية صامتة وفعّالة.', en: 'Refusing to laugh, share, or like cruel posts stops spread immediately.' },
        { ar: 'كرامتك أرفع من أن تتعلّق برأي مجموعة عابرة أو منصة اجتماعية.', en: 'Your dignity stands far above passing comments or metrics.' },
      ],
      miniDialogues: [
        { situation: { ar: 'سخرية متكررة في مجموعة دردشة', en: 'Repeated mocking in a group chat' }, insteadOf: { ar: 'الرد بسبّ أو تبرير مطوّل.', en: 'Trading insults or long defenses.' }, trySaying: { ar: '«لا أشارك في السخرية» — ثم كتم/مغادرة وإشعار بالغ موثوق عند التكرار.', en: '“Not cool, I’m out.” — mute, screenshot, leave, and alert if repeated.' } },
        { situation: { ar: 'زميل يتعرّض للإقصاء', en: 'A classmate being excluded' }, insteadOf: { ar: 'المشاركة بالصمت لتجنّب الضغوط.', en: 'Staying silent out of fear.' }, trySaying: { ar: 'رسالة خاصة: «رأيت ما حدث، كان غير عادل — أنا متاح للحديث إن أردت».', en: 'Private DM: “Saw that—wasn’t fair. I’m here if you want to talk.”' } },
      ],
      story: {
        title: { ar: 'موقف واقعي: حين انطفأ الضجيج بكلمة هادئة', en: 'Real-World Moment: Turning Off the Noise Calmly' },
        body: {
          ar: 'تعرّض «طارق» لحملة سخرية قصيرة في مجموعة دراسية بعد أن أخطأ في عرض تقديمي. شعر بالرغبة في الردّ بغضب، لكنه تريّث لعشر دقائق، التقط لقطة شاشة هادئة للرسائل المتكررة، وكتب رسالة قصيرة منضبطة: «التعليق على العرض مقبول، لكن السخرية الشخصية ليست كذلك» ثم غادر المجموعة مؤقتاً وشارك الأمر مع المرشد المدرسي. في المقابل أرسل له زميله «عمر» رسالة خاصة صادقة: «أخطأتُ قليلاً لكن عرضك كان ممتازاً، لا تكترث». خلال أيام خفّ الضجيج وتغيّر الجوّ العام تماماً لأن أحداً لم يمنح الأذى وقوداً.',
          en: 'After stumbling in a class presentation, Tariq faced a wave of mocking memes in a study chat. Wanting to fire back angrily, he paused ten minutes instead, saved calm screenshots, typed one clear line—“Feedback is fine; mocking me isn’t”—muted the chat, and looped in his school counselor. Meanwhile a quiet classmate Omar texted privately: “Your talk actually had great points—don’t let that noise win.” Within days the drama vanished completely because calm boundaries cut off its oxygen.',
        },
        moral: { ar: 'الخلاصة العملية: الحزم الهادئ والتوثيق والدعم الخاص تطفئ التنمر دون خسارة كرامتك.', en: 'Takeaway: Calm boundaries, records, and quiet allyship defuse bullying without losing dignity.' },
      },
      motivationalThoughts: [
        { ar: 'حزمي هادئ، وكرامتي لا تحتاج انتقاماً.', en: 'My boundaries stay calm; dignity never needs revenge.' },
        { ar: 'الاختلاف يثري مجتمعنا، والسخرية تفقره.', en: 'Differences enrich us; shaming shrinks everyone.' },
        { ar: 'كسر الصمت أمام الأذى قرار ناضج يحمي المستقبل.', en: 'Breaking silence safely protects your peace and future.' },
      ],
    },
  },
};

function computeConsistencyForBullying(
  audience: BullyingAudience,
  answers: Record<string, LikertValue>,
): BullyingValidityCheck {
  const prefix = audience === 'child' ? 'BLC' : 'BLT';
  const pairs: Array<[string, boolean, string, boolean]> = [
    [`${prefix}-01`, false, `${prefix}-02`, true],
    [`${prefix}-03`, false, `${prefix}-04`, true],
    [`${prefix}-05`, false, `${prefix}-06`, true],
    [`${prefix}-07`, false, `${prefix}-08`, true],
  ];
  let sumPair = 0;
  let checked = 0;
  let contradictions = 0;
  for (const [a, revA, b, revB] of pairs) {
    const va = answers[a];
    const vb = answers[b];
    if (typeof va !== 'number' || typeof vb !== 'number') continue;
    const ra = Math.max(0, Math.min(4, Math.round(va) - 1));
    const rb = Math.max(0, Math.min(4, Math.round(vb) - 1));
    const aa = revA ? 4 - ra : ra;
    const ab = revB ? 4 - rb : rb;
    const diff = Math.abs(aa - ab);
    if (diff >= 3) contradictions += 1;
    sumPair += Math.round(((4 - diff) / 4) * 100);
    checked += 1;
  }
  const nums = STANDALONE_BULLYING_PACKS[audience].questions
    .map((q) => answers[q.id])
    .filter((v): v is 1 | 2 | 3 | 4 | 5 => typeof v === 'number' && v >= 1 && v <= 5);
  const extremeUniformAlert =
    nums.length >= 6 && new Set(nums).size === 1 && (nums[0] === 1 || nums[0] === 5);
  const consistencyScore100 = checked > 0 ? Math.round(sumPair / checked) : null;

  const hasAlert = extremeUniformAlert || contradictions >= 2;
  return {
    consistencyScore100,
    contradictionCount: contradictions,
    extremeUniformAlert,
    note: hasAlert
      ? {
          ar: 'ملاحظة هادئة غير اتهامية: لاحظنا بعض التباين أو اختيار نفس الدرجة في أغلب الأسئلة؛ يمكنك مراجعتها على مهلك دون تسرّع.',
          en: 'Gentle non-blaming check: we noticed slight contrast or uniform picks across items—feel free to review calmly at your pace.',
        }
      : {
          ar: checked > 0
            ? 'اتساق جيد وهادئ بين الإجابات المتقابلة دون مؤشرات تسرّع.'
            : 'أجب عن الأسئلة لتفعيل مؤشر الاتساق اللطيف تلقائياً.',
          en: checked > 0
            ? 'Steady consistency across opposing-phrased items with no signs of rushing.'
            : 'Answer the items to activate the gentle consistency check.',
        },
  };
}

export function computeStandaloneBullyingScore(
  audience: BullyingAudience,
  answers: Record<string, LikertValue>,
): BullyingScoreSummary {
  const pack = STANDALONE_BULLYING_PACKS[audience];
  const base = computeChildPositiveChapterScore({
    chapterId: STANDALONE_BULLYING_ID,
    schemaKey: STANDALONE_BULLYING_SCHEMA_KEY,
    subscales: pack.subscales,
    subscaleOrder: BULLYING_SUBSCALE_ORDER,
    questions: pack.questions,
    answers,
    evaluation: {
      high: {
        headline:
          audience === 'child'
            ? { ar: 'درع أمان لطيف وشجاع يحميك ويحمي أصدقاءك!', en: 'A Kind, Brave Safety Shield Protecting You & Friends!' }
            : { ar: 'وعي ناضج وحدود آمنة ضدّ التنمر الحضوري والرقمي', en: 'Mature Awareness & Strong Boundaries Against Bullying' },
        body:
          audience === 'child'
            ? { ar: 'تميز بوضوح أن الأذى خطأ، وتستخدم خطوات الحزم الهادئ واستدعاء الكبار بذكاء.', en: 'You recognize meanness clearly and use calm firmness plus trusted adults smartly.' }
            : { ar: 'تظهر فهماً متوازناً لرفض التنمر وحماية الكرامة ودعم المتضررين بحدود آمنة.', en: 'You show steady refusal of bullying, self-dignity, and safe allyship.' },
      },
      moderate: {
        headline:
          audience === 'child'
            ? { ar: 'درع جميل يقوى بالتدريب على قول «توقّف»', en: 'A Good Shield Growing Stronger With Practice' }
            : { ar: 'أساس واعي جيّد مع مساحة لتقوية خطوات الإبلاغ والدعم الآمن', en: 'Solid Awareness With Room to Strengthen Safe Reporting' },
        body:
          audience === 'child'
            ? { ar: 'أنت تعرف الكثير عن اللطف! تدرّب على بطاقة الحدود واحفظ أسماء كبارك الموثوقين.', en: 'You know lots about kindness—keep your boundary line and safe adults handy.' }
            : { ar: 'تدرك الأذى جيداً؛ احتفظ بخطة التوثيق والحظر وشبكة البالغين الموثوقين جاهزة.', en: 'Keep your calm screenshot-and-support plan ready whenever needed.' },
      },
      low: {
        headline:
          audience === 'child'
            ? { ar: 'أمانك حقك الدائم — لست وحدك أبداً', en: 'Safety Is Always Your Right — You Are Never Alone' }
            : { ar: 'كرامتك محفوظة — كسر الصمت خطوة حماية شجاعة', en: 'Your Dignity Matters — Breaking Silence Builds Safety' },
        body:
          audience === 'child'
            ? { ar: 'التعرّض للسخرية أو الضيق ليس خطأك أبداً. استخدم بطاقة الأمان وأخبر كبيراً تحبه.', en: 'Being teased is NEVER your fault. Check the Safety Card and talk to a trusted adult.' }
            : { ar: 'لا تتحمّل الاستهداف وحدك ولا تلم نفسك؛ راجع بطاقة الأمان والإحالة لطلب دعم عملي.', en: 'Never carry targeting alone or blame yourself—see the Safety & Referral Card below.' },
      },
      unanswered: {
        headline: { ar: 'الملحق المستقل لمناهضة التنمر بانتظارك', en: 'Standalone Bullying Module Ready' },
        body: { ar: 'أجب عن الأسئلة القصيرة لتفعيل نتائج الأبعاد الخمسة وبطاقة الأمان.', en: 'Answer the short questions to unlock the 5 subscale bars and Safety Card.' },
      },
    },
  });

  return {
    ...base,
    audience,
    validity: computeConsistencyForBullying(audience, answers),
  };
}

export function isBullyingModuleEligible(ageCohort?: string): ageCohort is BullyingAudience {
  return ageCohort === 'child' || ageCohort === 'adolescent';
}

export function getStandaloneBullyingQuestionComment(
  audience: BullyingAudience,
  questionId: string,
  value: LikertValue | undefined,
  lang: Language,
): string | null {
  if (value === undefined) return null;
  const q = STANDALONE_BULLYING_PACKS[audience].questions.find((item) => item.id === questionId);
  if (!q) return null;
  if (value === 'skip') return q.eduComment.skipped[lang];
  if (typeof value !== 'number' || value < 1 || value > 5) return null;
  const raw = Math.max(0, Math.min(4, Math.round(value) - 1));
  const adj = q.reverse ? 4 - raw : raw;
  const band: 'high' | 'moderate' | 'low' = adj >= 3 ? 'high' : adj === 2 ? 'moderate' : 'low';
  return q.eduComment[band][lang];
}

/**
 * Gender-aware letters for the standalone bullying supplement.
 * Keeps `child` gentle and neutral while adapting `adolescent` pronouns
 * cleanly for `female` (أنتِ/عزيزتي), `male` (أنتَ/عزيزي), and neutral fallback.
 */
export function getStandaloneBullyingLetters(
  audience: BullyingAudience,
  displayName: string,
  sex?: SexOption,
): { openingLetter: BilingualText; companionLetter: BilingualText; openingThought: BilingualText } {
  const pack = STANDALONE_BULLYING_PACKS[audience].book;
  if (audience !== 'adolescent') {
    return {
      openingLetter: pack.openingLetter(displayName),
      companionLetter: pack.companionLetter(displayName),
      openingThought: pack.openingThought,
    };
  }
  return {
    openingThought: pickByGender(sex, {
      female: {
        ar: 'القوة ليست في رفع الصوت أو تصيّد عيوب الآخرين؛ بل في حماية كرامتكِ ورفض إهانتكِ أو إهانة غيركِ بهدوء.',
        en: 'Real strength is never tearing others down—it is calmly guarding your dignity and refusing harm.',
      },
      male: {
        ar: 'القوة ليست في رفع الصوت أو تصيّد عيوب الآخرين؛ بل في حماية كرامتكَ ورفض إهانتكَ أو إهانة غيركَ بهدوء.',
        en: 'Real strength is never tearing others down—it is calmly guarding your dignity and refusing harm.',
      },
      neutral: pack.openingThought,
    }),
    openingLetter: pickByGender(sex, {
      female: {
        ar: `عزيزتي ${displayName}، في سنوات المراهقة يشتدّ حسّ الانتماء وضغط الأقران وحضور المنصات الرقمية، وقد يلبس التنمر أحياناً قناع «المزاح» أو الإقصاء الصامت أو التعليقات الساخرة. اعلمي بوضوح تام أن تعرّضكِ للتنمر لا يعبّر عن نقص فيكِ ولا خطأً شخصياً؛ إنه خلل في السلوك نفسه ويستحق حدوداً واضحة ودعماً آمناً.`,
        en: `Dear ${displayName}, teen years amplify belonging, peer pressure, and digital spaces—where bullying often disguises itself as “jokes,” silent exclusion, or harsh online posts. Know clearly: being targeted is never your fault or a flaw in you. It is harmful behavior that deserves calm boundaries and real support.`,
      },
      male: {
        ar: `عزيزي ${displayName}، في سنوات المراهقة يشتدّ حسّ الانتماء وضغط الأقران وحضور المنصات الرقمية، وقد يلبس التنمر أحياناً قناع «المزاح» أو الإقصاء الصامت أو التعليقات الساخرة. اعلم بوضوح تام أن تعرّضكَ للتنمر لا يعبّر عن نقص فيكَ ولا خطأً شخصياً؛ إنه خلل في السلوك نفسه ويستحق حدوداً واضحة ودعماً آمناً.`,
        en: `Dear ${displayName}, teen years amplify belonging, peer pressure, and digital spaces—where bullying often disguises itself as “jokes,” silent exclusion, or harsh online posts. Know clearly: being targeted is never your fault or a flaw in you. It is harmful behavior that deserves calm boundaries and real support.`,
      },
      neutral: {
        ar: `مرحباً ${displayName}، في سنوات المراهقة يشتدّ حسّ الانتماء وضغط الأقران وحضور المنصات الرقمية، وقد يلبس التنمر أحياناً قناع «المزاح» أو الإقصاء الصامت أو التعليقات الساخرة. تذكّر بوضوح أن التعرّض للتنمر لا يعبّر عن نقص أو خطأ شخصي؛ إنه خلل في السلوك نفسه ويستحق حدوداً واضحة ودعماً آمناً.`,
        en: `Dear ${displayName}, teen years amplify belonging, peer pressure, and digital spaces—where bullying often disguises itself as “jokes,” silent exclusion, or harsh online posts. Know clearly: being targeted is never your fault or a flaw in you. It is harmful behavior that deserves calm boundaries and real support.`,
      },
    }),
    companionLetter: pickByGender(sex, {
      female: {
        ar: `يا ${displayName}، إشراك المرشد المدرسي أو شخص بالغ حكيم عند التكرار ليس استسلاماً؛ بل قرار ناضج يحفظ سلامتكِ النفسية ووقتكِ ومستقبلكِ.`,
        en: `${displayName}, bringing a counselor or trusted adult in when harm persists is not giving up—it is smart stewardship of your peace and future.`,
      },
      male: {
        ar: `يا ${displayName}، إشراك المرشد المدرسي أو شخص بالغ حكيم عند التكرار ليس استسلاماً؛ بل قرار ناضج يحفظ سلامتك النفسية ووقتك ومستقبلك.`,
        en: `${displayName}, bringing a counselor or trusted adult in when harm persists is not giving up—it is smart stewardship of your peace and future.`,
      },
      neutral: {
        ar: `يا ${displayName}، إشراك المرشد المدرسي أو شخص بالغ حكيم عند التكرار ليس استسلاماً؛ بل قرار ناضج يحفظ السلامة النفسية والوقت والمستقبل.`,
        en: `${displayName}, bringing a counselor or trusted adult in when harm persists is not giving up—it is smart stewardship of your peace and future.`,
      },
    }),
  };
}

/**
 * Gender-aware Safety & Referral Card for the standalone bullying supplement.
 * Keeps child version untouched while adjusting adolescent pronouns cleanly.
 */
export function getStandaloneBullyingSafetyCard(
  audience: BullyingAudience,
  sex?: SexOption,
): BullyingSafetyReferralCard {
  const base = STANDALONE_BULLYING_PACKS[audience].safetyCard;
  if (audience !== 'adolescent') return base;
  return pickByGender(sex, {
    female: {
      title: {
        ar: 'بطاقة الأمان والإحالة (حقّكِ في الحماية والدعم)',
        en: 'Safety & Referral Card (Your Right to Calm Support)',
      },
      nonDiagnosticBadge: base.nonDiagnosticBadge,
      body: {
        ar: 'هذه البطاقة تثقيفية غير طبية ولا توجّه لوماً للأسرة. عند تكرار التنمر المدرسي أو الرقمي أو التهديد أو الشعور بضغط نفسي متواصل، من حقّكِ طلب دعم هادئ ومنظّم فوراً.',
        en: 'This card provides non-diagnostic educational guidance without blaming any family. If school or online bullying, threats, or ongoing distress persist, asking for structured support is your right.',
      },
      steps: [
        {
          ar: 'احتفظي بأدلة هادئة (تواريخ، لقطات شاشة عند الأذى الرقمي) ولا تدخلي في جدال تصعيدي.',
          en: 'Save calm records (dates, screenshots for online harm) and avoid escalating arguments.',
        },
        {
          ar: 'تواصلي مع المرشدة أو المرشد المدرسي أو ولي أمر موثوق لوضع خطة حماية عملية.',
          en: 'Connect with a school counselor, trusted guardian, or caring teacher for a real safety plan.',
        },
        {
          ar: 'عند وجود تهديد أو إيذاء متكرر، استعيني بخطوط مساندة الأطفال والشباب المحلية المعتمدة في بلدكِ.',
          en: 'For repeated threats or harm, contact your local accredited youth/child helpline or protection service.',
        },
      ],
      disclaimer: base.disclaimer,
    },
    male: {
      title: {
        ar: 'بطاقة الأمان والإحالة (حقّكَ في الحماية والدعم)',
        en: 'Safety & Referral Card (Your Right to Calm Support)',
      },
      nonDiagnosticBadge: base.nonDiagnosticBadge,
      body: {
        ar: 'هذه البطاقة تثقيفية غير طبية ولا توجّه لوماً للأسرة. عند تكرار التنمر المدرسي أو الرقمي أو التهديد أو الشعور بضغط نفسي متواصل، من حقّكَ طلب دعم هادئ ومنظّم فوراً.',
        en: 'This card provides non-diagnostic educational guidance without blaming any family. If school or online bullying, threats, or ongoing distress persist, asking for structured support is your right.',
      },
      steps: [
        {
          ar: 'احتفظ بأدلة هادئة (تواريخ، لقطات شاشة عند الأذى الرقمي) ولا تدخل في جدال تصعيدي.',
          en: 'Save calm records (dates, screenshots for online harm) and avoid escalating arguments.',
        },
        {
          ar: 'تواصل مع المرشد المدرسي أو ولي أمر موثوق أو معلّم قريب لوضع خطة حماية عملية.',
          en: 'Connect with a school counselor, trusted guardian, or caring teacher for a real safety plan.',
        },
        {
          ar: 'عند وجود تهديد أو إيذاء متكرر، استعن بخطوط مساندة الأطفال والشباب المحلية المعتمدة في بلدكَ.',
          en: 'For repeated threats or harm, contact your local accredited youth/child helpline or protection service.',
        },
      ],
      disclaimer: base.disclaimer,
    },
    neutral: base,
  });
}


