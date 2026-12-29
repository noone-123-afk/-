import type { LikertValue } from '../types/platform.ts';
import {
  computeChildPositiveChapterScore,
  type ChildChapterBookPack,
  type ChildChapterScoreResult,
  type ChildQuestionDef,
  type ChildSubscaleDef,
} from './childChapterTypes.ts';

export const CHILD_CHAPTER10_ID = 'values';
export const CHILD_CHAPTER10_SCHEMA_KEY = 'chapter_10';

export type ChildChapter10SubscaleId =
  | 'daily_gratitude'
  | 'self_worth_effort'
  | 'non_comparative_contentment';

export const CHILD_CHAPTER10_SUBSCALE_ORDER: ChildChapter10SubscaleId[] = [
  'daily_gratitude',
  'self_worth_effort',
  'non_comparative_contentment',
];

export const CHILD_CHAPTER10_SUBSCALES: Record<
  ChildChapter10SubscaleId,
  ChildSubscaleDef<ChildChapter10SubscaleId>
> = {
  daily_gratitude: {
    id: 'daily_gratitude',
    label: {
      ar: 'الامتنان اليومي البسيط',
      en: 'Simple Daily Gratitude',
    },
    description: {
      ar: 'ملاحظة النعم الصغيرة اليومية مثل ضحكة، طعام دافئ، أو مساعدة لطيفة وشكرها.',
      en: 'Noticing small daily blessings—a smile, a warm meal, a kind helper—and saying thanks.',
    },
    highNote: {
      ar: 'عيناك تريان الجمال الصغير في كل يوم! وهذا يملأ قلبك بالنور والهدوء.',
      en: 'Your eyes spot lovely tiny blessings every day, filling your heart with light.',
    },
    moderateNote: {
      ar: 'تلاحظ أشياء جميلة كثيراً، وتمرين «جرة النجوم الثلاث» سيجعلك ترى أكثر كل مساء.',
      en: 'You notice good things nicely—the Three-Star Jar makes gratitude shine brighter.',
    },
    lowNote: {
      ar: 'في الأيام الصعبة تختبئ النعم الصغيرة قليلاً؛ ابدأ بشكر شيء واحد فقط مثل «كوب ماء» أو «بطانية دافئة».',
      en: 'On hard days good things hide gently—start with just one tiny thank-you today.',
    },
  },
  self_worth_effort: {
    id: 'self_worth_effort',
    label: {
      ar: 'تقدير الذات والجهد',
      en: 'Appreciating My Effort',
    },
    description: {
      ar: 'الفرح بالجهد الذي تبذله وبيديك وعقلك حتى لو لم تحصل على النتيجة الكاملة فوراً.',
      en: 'Feeling proud of your honest effort, hands, and mind even without perfection.',
    },
    highNote: {
      ar: 'تقدّر تعبك الحقيقي وتعرف أن جهدك الصادق هو أثمن ما تملك.',
      en: 'You honor your real effort and know trying honestly matters most.',
    },
    moderateNote: {
      ar: 'تشكر نفسك أحياناً وتنسى أحياناً؛ بطاقة «شكراً ليديّ ولعقلي» ستذكّرك بفخرك.',
      en: 'You cheer yourself on sometimes—our thank-you card will remind you even more.',
    },
    lowNote: {
      ar: 'تستحق كلمة «شكراً لأنني حاولت» كل يوم؛ قيمتك أكبر من أي درجة أو سباق.',
      en: 'You deserve a warm “thanks for trying” every day—your worth is bigger than grades.',
    },
  },
  non_comparative_contentment: {
    id: 'non_comparative_contentment',
    label: {
      ar: 'الرضا بعيداً عن المقارنة',
      en: 'Content Without Comparing',
    },
    description: {
      ar: 'الاطمئنان بأن لكل طفل طريقه الجميل ولا داعي لسباق قاسٍ أو حسد مع الآخرين.',
      en: 'Resting in the joy that every kid grows at their own pace without harsh racing.',
    },
    highNote: {
      ar: 'قلب هادئ وراضٍ! تفرح لنفسك وتفرح لغيرك في الوقت نفسه.',
      en: 'A peaceful, joyful heart! You cheer for yourself and cheer for others too.',
    },
    moderateNote: {
      ar: 'تقع أحياناً في المقارنة السريعة ثم تتذكّر جمالك الخاص — خطوة حكيمة جداً.',
      en: 'You catch yourself comparing occasionally, then remember your own sparkle.',
    },
    lowNote: {
      ar: 'تذكّر يا بطل: الحياة ليست سباقاً! أنت حصاة لامعة تضيء مكانها الجميل في النهر.',
      en: 'Life is not a race, friend—you are a shiny pebble lighting your own spot in the river.',
    },
  },
};

export const CHILD_CHAPTER10_QUESTIONS: ChildQuestionDef<ChildChapter10SubscaleId>[] = [
  {
    id: 'V5-01',
    subscaleId: 'daily_gratitude',
    reverse: false,
    text: {
      ar: 'ألاحظ في يومي أشياء صغيرة جميلة مثل ضحكة لطيفة أو أكلة أحبها وأقول: «الحمد لله / شكراً».',
      en: 'I notice small good things in my day—like a smile or yummy meal—and feel thankful.',
    },
    situationTag: { ar: 'نعم اليوم الصغيرة', en: 'Tiny Daily Blessings' },
    eduComment: {
      high: { ar: 'قلب ممتن ومشرق! النعم الصغيرة تصنع فرحة كبيرة.', en: 'Such a grateful bright heart! Tiny blessings build big joy.' },
      moderate: { ar: 'رائع؛ جرّب أن تذكر نعمة واحدة جديدة كل ليلة قبل النوم.', en: 'Lovely—try naming one fresh blessing every night before bed.' },
      low: { ar: 'ابدأ بشيء واحد بسيط جداً تشعر بالدفء تجاهه اليوم.', en: 'Start with just one tiny cozy thing you enjoyed today.' },
      skipped: { ar: 'يمكنك تذكّر نجومك الصغيرة في تمرين «جرة النجوم الثلاث».', en: 'You can collect your tiny stars in the Three-Star Jar exercise.' },
    },
  },
  {
    id: 'V5-02',
    subscaleId: 'non_comparative_contentment',
    reverse: true,
    text: {
      ar: 'أشعر بالحزن عندما يملك صديقي لعبة أجمل أو يحصل على علامة أعلى منّي.',
      en: 'I feel sad about myself whenever a friend has a nicer toy or a higher score than me.',
    },
    situationTag: { ar: 'فرحي مقابل المقارنة', en: 'Joy vs. Comparing' },
    eduComment: {
      high: { ar: 'قلب واسع وراضٍ! تفرح بنجاح صديقك دون أن تنسى قيمتك.', en: 'A generous happy heart! You celebrate friends without forgetting your worth.' },
      moderate: { ar: 'من الطبيعي أن نتمنى شيئاً جميلاً أحياناً، ثم نتذكّر أشياءنا المميّزة.', en: 'Wishing is normal—then remember the lovely things already in your hands.' },
      low: { ar: 'فوز صديقك لا ينقص من جمالك أبداً؛ لكل واحدٍ منكم نجمته الخاصة.', en: 'A friend’s win never shrinks your shine—you both get to sparkle!' },
      skipped: { ar: 'المقارنة تتعب القلب؛ سنرسم طريقك الخاص بكل هدوء.', en: 'Comparing tires little hearts; we will focus on your own gentle path.' },
    },
  },
  {
    id: 'V5-03',
    subscaleId: 'self_worth_effort',
    reverse: false,
    text: {
      ar: 'أفخر بنفسي عندما أبذل جهدي في واجب أو لعبة حتى لو لم أكن الأسرع.',
      en: 'I feel proud when I try my best on a task or game, even if I am not the fastest.',
    },
    situationTag: { ar: 'الفخر بالجهد', en: 'Proud of Effort' },
    eduComment: {
      high: { ar: 'أحسنت! الجهد الصادق هو البطولة الحقيقية.', en: 'Bravo! Honest effort is the truest trophy.' },
      moderate: { ar: 'قوّي هذه العادة بكلمة لطيفة لنفسك: «لقد حاولت بصدق!».', en: 'Grow this habit with one kind line: “I gave an honest try!”' },
      low: { ar: 'أنت رائع لأنك حاولت، وليس لأنك سبقت الجميع.', en: 'You shine because you tried—not because you beat everyone.' },
      skipped: { ar: 'كل محاولة صادقة تستحق نجمة تقدير.', en: 'Every honest effort deserves a bright star.' },
    },
  },
  {
    id: 'V5-04',
    subscaleId: 'daily_gratitude',
    reverse: false,
    text: {
      ar: 'أحب أن أقول «شكراً» لأهلي أو معلمتي أو صديقي عندما يساعدونني بشيء بسيط.',
      en: 'I like saying “thank you” to family, teachers, or friends when they help me.',
    },
    situationTag: { ar: 'كلمة شكراً', en: 'Saying Thanks' },
    eduComment: {
      high: { ar: 'كلمة شكراً منك تشبه هديةً دافئة تبهج قلب الآخرين وقلبك!', en: 'Your thank-you feels like a warm gift for both hearts!' },
      moderate: { ar: 'استمرّ في شكر الأشياء الصغيرة؛ فهي تنشر الودّ بسرعة.', en: 'Keep thanking small kindnesses—they spread warmth fast.' },
      low: { ar: 'جرّب اليوم أن تقول «شكراً» واحدة بابتسامة لشخص ساعدك.', en: 'Try giving one smiling “thank you” today to someone who helped.' },
      skipped: { ar: 'الكلمة الطيبة تقرّب القلوب بسهولة.', en: 'A kind thank-you brings hearts closer easily.' },
    },
  },
  {
    id: 'V5-05',
    subscaleId: 'non_comparative_contentment',
    reverse: false,
    text: {
      ar: 'أعرف أن لكل طفل مواهب وأشياء مختلفة يجيدها، وأن طريقتي جميلة أيضاً.',
      en: 'I know every kid has different strengths, and my own way is wonderful too.',
    },
    situationTag: { ar: 'تقدير تنوّعنا', en: 'Every Talent Counts' },
    eduComment: {
      high: { ar: 'وعي جميل ومطمئن! اختلاف المواهب يصنع عالماً مدهشاً.', en: 'Wise and steady! Different gifts make the world shine.' },
      moderate: { ar: 'تذكّر: أحدهم ماهر بالرسم وآخر بالجري وآخر باللطف والاستماع.', en: 'One kid paints, one runs fast, one listens warmly—all are treasures.' },
      low: { ar: 'أنت لا تحتاج لتقليد موهبة غيرك؛ اكتشف ما يُضيء يديك وقلبك.', en: 'You never need to copy someone else’s talent—notice what lights you up.' },
      skipped: { ar: 'حدوتة الحصاة اللامعة ستذكّرك بجمالك الفريد.', en: 'The shiny pebble story will remind you how unique you are.' },
    },
  },
  {
    id: 'V5-06',
    subscaleId: 'self_worth_effort',
    reverse: true,
    text: {
      ar: 'أقسو على نفسي إذا لم أكن الأول أو لم أحصل على العلامة الكاملة.',
      en: 'I am very hard on myself if I am not first or do not get a perfect score.',
    },
    situationTag: { ar: 'اللطف مع نفسي', en: 'Being Kind to Me' },
    eduComment: {
      high: { ar: 'لطف جميل مع ذاتك! الكمال ليس مطلوباً لتكون سعيداً ومحبوباً.', en: 'Lovely self-kindness! Perfection is never needed to be loved.' },
      moderate: { ar: 'بدّل «لست جيّداً» بـ «تدرّبتُ اليوم وأستحق الراحة».', en: 'Trade “not good enough” for “I practiced today and deserve rest.”' },
      low: { ar: 'كن صديقاً لطيفاً لنفسك يا بطل؛ الدرجات لا تقيس أبداً قيمة قلبك.', en: 'Be your own kind friend—scores never measure the worth of your heart.' },
      skipped: { ar: 'أنت محبوب وكافٍ تماماً حتى في أيام التعب.', en: 'You are enough and deeply loved even on bumpy days.' },
    },
  },
  {
    id: 'V5-07',
    subscaleId: 'daily_gratitude',
    reverse: true,
    text: {
      ar: 'حتى في اليوم الجميل، أركّز أكثر على الشيء الذي ينقصني وأنسى ما عندي.',
      en: 'Even on a good day, I focus mostly on what is missing and forget what I have.',
    },
    situationTag: { ar: 'نظارة الامتنان', en: 'Gratitude Glasses' },
    eduComment: {
      high: { ar: 'نظارة ممتنة وواضحة! ترى النور وسط التفاصيل البسيطة.', en: 'Bright gratitude glasses! You spot light in simple moments.' },
      moderate: { ar: 'أحياناً نشتهي المزيد، ثم نبتسم حين نتذكّر ما بين أيدينا الآن.', en: 'Sometimes we wish for more—then smiling at what we have brings peace.' },
      low: { ar: 'جرّب لعبة: عدّ ٣ أشياء حولك الآن تسعدك (لون، لعبة، صوت، شخص).', en: 'Try a quick game: spot 3 cozy things around you right now!' },
      skipped: { ar: 'التركيز على ما نملك يدخل الهدوء إلى القلب.', en: 'Noticing what we already have brings calm right inside.' },
    },
  },
  {
    id: 'V5-08',
    subscaleId: 'self_worth_effort',
    reverse: false,
    text: {
      ar: 'أتذكّر أن أشكر يديّ وعقلي وقلبي على كل الأشياء التي يساعدونني في فعلها يومياً.',
      en: 'I appreciate my hands, mind, and heart for all the things they help me do every day.',
    },
    situationTag: { ar: 'شكر نفسي وجسمي', en: 'Thanking My Body & Mind' },
    eduComment: {
      high: { ar: 'شعور رائع بالدفء والتصالح مع نفسك!', en: 'Such a warm, loving friendship with yourself!' },
      moderate: { ar: 'فكرة ممتعة: ضع يدك على قلبك قبل النوم وقل «شكراً ليومنا».', en: 'Cozy idea: hand on heart at bedtime, whisper “thanks for today.”' },
      low: { ar: 'يداك وعقلك يعملان بجد لأجلك كل يوم — يستحقّان كلمة شكر لطيفة!', en: 'Your hands and mind work hard for you daily—they deserve a thank-you!' },
      skipped: { ar: 'ستملأ «بطاقة شكراً ليديّ ولعقلي» في تدريبات الفصل.', en: 'You can fill the “Thanks to My Hands & Mind” card inside the chapter.' },
    },
  },
  {
    id: 'V5-09',
    subscaleId: 'non_comparative_contentment',
    reverse: true,
    text: {
      ar: 'أشعر أنني أقل قيمة إذا لم أكن مشهوراً أو أسرع من غيري في السباق.',
      en: 'I feel worth less if I am not the most popular or fastest in the race.',
    },
    situationTag: { ar: 'قيمتي الثابتة', en: 'My Steady Worth' },
    eduComment: {
      high: { ar: 'ثبات رائع! قيمتك تنبع من داخلك ولا تهتز بالسباق.', en: 'Strong and steady! Your worth shines from inside, not from racing.' },
      moderate: { ar: 'السباقات ممتعة كلعبة، لكن قيمتك ثابتة سواء ربحت أم خسرت.', en: 'Races are fun games, yet your worth stays steady win or lose.' },
      low: { ar: 'أنت ثمين ومحبوب كما أنت تماماً — قيمتك لا تُقاس بالسباق مع أحد.', en: 'You are deeply precious as you are—worth is never a race.' },
      skipped: { ar: 'تذكّر دائماً أن قيمتك لا تنقص أبداً.', en: 'Always remember your value never shrinks.' },
    },
  },
  {
    id: 'V5-10',
    subscaleId: 'daily_gratitude',
    reverse: false,
    text: {
      ar: 'حتى في يومٍ صعب أو ممل، أستطيع أن أجد شيئاً واحداً صغيراً أبتسم له أو أشكره.',
      en: 'Even on a hard or boring day, I can find one tiny thing to smile at or thank.',
    },
    situationTag: { ar: 'نجمة في اليوم الصعب', en: 'One Star on Hard Days' },
    eduComment: {
      high: { ar: 'قوة قلب نادرة! تجد شمعة صغيرة حتى وسط السحب.', en: 'What gentle strength! You spot a tiny lantern even through clouds.' },
      moderate: { ar: 'الشيء الجميل قد يكون صغيراً جداً مثل نسمة هواء أو قصة قبل النوم.', en: 'It can be super tiny—a cool breeze or a bedtime page.' },
      low: { ar: 'في الأيام الصعبة يكفي أن نشكر نهاية اليوم ووجود من يحبنا.', en: 'On hard days, just resting under a cozy blanket counts as enough.' },
      skipped: { ar: 'لا بأس؛ حتى نجمة واحدة صغيرة تكفي لإضاءة الليل.', en: 'Even one tiny star is enough to soften the night.' },
    },
  },
];

export function computeChildChapter10Score(
  answers: Record<string, LikertValue>,
): ChildChapterScoreResult<ChildChapter10SubscaleId> {
  return computeChildPositiveChapterScore({
    chapterId: CHILD_CHAPTER10_ID,
    schemaKey: CHILD_CHAPTER10_SCHEMA_KEY,
    subscales: CHILD_CHAPTER10_SUBSCALES,
    subscaleOrder: CHILD_CHAPTER10_SUBSCALE_ORDER,
    questions: CHILD_CHAPTER10_QUESTIONS,
    answers,
    evaluation: {
      high: {
        headline: {
          ar: 'قلب ممتن يرى النجوم الصغيرة كل يوم!',
          en: 'A Grateful Heart Spotting Tiny Stars Every Day!',
        },
        body: {
          ar: 'تلاحظ النعم البسيطة بسهولة، وتفرح بجهدك الصادق دون قسوة على نفسك، وتعيش برضا جميل بعيداً عن المقارنة.',
          en: 'You notice daily blessings warmly, honor your effort without harshness, and rest happily without comparing.',
        },
      },
      moderate: {
        headline: {
          ar: 'خطوات لطيفة نحو الرضا والفرح البسيط',
          en: 'Gentle Steps Toward Joy & Simple Contentment',
        },
        body: {
          ar: 'تحمل كثيراً من الامتنان واللطف! ومع «جرة النجوم الثلاث» ستصبح رؤية الأشياء الجميلة عادةً دافئة قبل النوم.',
          en: 'You already carry lovely gratitude! The Three-Star Jar will make spotting daily warmth a cozy bedtime habit.',
        },
      },
      low: {
        headline: {
          ar: 'قيمتك ليست في السباق... بل في قلبك وخطواتك',
          en: 'Your Worth Is Never a Race… It Shines Inside You',
        },
        body: {
          ar: 'المقارنة والضغط يتعبان القلب الصغير. هذا الفصل يذكّرك أنك حصاة لامعة مميزة، وأن شكر نعمة واحدة يومياً يضيء يومك.',
          en: 'Comparing and rushing tire little hearts. This chapter reminds you that you shine right where you are.',
        },
      },
      unanswered: {
        headline: {
          ar: 'جرة النجوم الثلاث بانتظارك',
          en: 'Your Three-Star Jar Is Ready',
        },
        body: {
          ar: 'أجب عن الأسئلة القصيرة عندما تستعد لنجمع معاً أجمل ثلاث نعم في يومك.',
          en: 'Answer the short questions whenever ready to collect three cozy blessings from your day.',
        },
      },
    },
  });
}

export const CHILD_CHAPTER10_BOOK: ChildChapterBookPack = {
  chapterNumber: 10,
  chapterId: CHILD_CHAPTER10_ID,
  schemaKey: CHILD_CHAPTER10_SCHEMA_KEY,
  badge: {
    ar: 'الفصل 10 · نسخة الأطفال',
    en: 'Chapter 10 · Child Edition',
  },
  title: {
    ar: 'الامتنان البسيط والرضا بعيداً عن المقارنة',
    en: 'Simple Gratitude & Contentment Without Comparing',
  },
  subtitle: {
    ar: 'ملاحظة النعم الصغيرة، تقدير تعبي وجهدي، والفرح بقيمتي الثابتة',
    en: 'Noticing small blessings, thanking my effort, and resting beyond the race',
  },
  heroIllustration: 'star_jar',
  exerciseIllustration: 'river_pebble',
  openingThought: {
    ar: 'السعادة لا تأتي عندما نربح كل سباق؛ بل حين نبتسم للنور الصغير الذي بين أيدينا.',
    en: 'Happiness grows not from winning every race, but from smiling at the little light already in our hands.',
  },
  openingLetter: (name) => ({
    ar: `يا صديقي الثمين ${name}، أريد أن أهمس لك بحقيقة دافئة: قيمتك لا تُقاس أبداً بالسباق مع الآخرين! ليس عليك أن تكون الأسرع أو الأعلى صوتاً أو الأكثر حصولاً على العلامات لتكون محبوباً ومميّزاً. قلبك وجهدك الصادق ونعمك الصغيرة هي الكنز الحقيقي.`,
    en: `Dear precious friend ${name}, here is a warm truth to keep close: your worth is never measured in a race against anyone else! You never need to be fastest or highest-scoring to be loved and special. Your kind heart, honest effort, and tiny daily blessings are the real treasure.`,
  }),
  dialogueTitle: {
    ar: 'كيف أجد شيئاً جميلاً أشكره في يومي حتى لو كان صعباً؟',
    en: 'How Can I Find One Good Thing to Thank Even on a Hard Day?',
  },
  guidanceTalk: {
    ar: 'حتى في الأيام الممطرة التي لا تسير كما نريد، يظل هناك على الأقل ٣ أشياء صغيرة جميلة: كوب ماء منعش، لحظة لعب أو ضحكة، ويداي وعقلي اللذان حاولا بصدق. الامتنان لا ينكر الحزن؛ بل يضع بجواره نجمة صغيرة دافئة.',
    en: 'Even on rainy days that do not go our way, tiny good things still sit quietly nearby—a sip of cool water, one soft laugh, and our own hands and mind that tried honestly. Gratitude never ignores sadness; it simply sets a warm tiny star right beside it.',
  },
  companionLetter: (name) => ({
    ar: `تذكّر دائماً يا ${name} أنك لست في سباق! افرح لصديقك حين ينجح، وافرح لنفسك حين تتقدّم خطوةً واحدةً مهما بدت صغيرة.`,
    en: `Always remember, ${name}, you are not in a race! Cheer for your friend’s bright moments, and cheer for your own small steps too.`,
  }),
  gentleDialogue: [
    {
      speaker: { ar: 'صوتي المقارِن', en: 'My Comparing Voice' },
      line: {
        ar: 'صديقي رسم أجمل من رسمتي وحصل على نجمة أكبر مني.',
        en: 'My friend’s drawing looked neater and got a bigger star than mine.',
      },
    },
    {
      speaker: { ar: 'صوتي الممتنّ', en: 'My Grateful Voice' },
      line: {
        ar: 'أفرح لرسمة صديقي! وأنا فخور بيديّ لأنني بذلت جهدي ورسمت فكرة من خيالي.',
        en: 'I’m happy for my friend’s art! And I’m proud of my hands for trying my own idea.',
      },
    },
    {
      speaker: { ar: 'صوتي المقارِن', en: 'My Comparing Voice' },
      line: {
        ar: 'اليوم كان متعباً؛ هل فيه شيء يستحق الشكر أصلاً؟',
        en: 'Today felt tiring—is there even anything to thank?',
      },
    },
    {
      speaker: { ar: 'صوتي الممتنّ', en: 'My Grateful Voice' },
      line: {
        ar: 'نعم! سأشكر كوب الماء، ومقعدي الدافئ، لأنني عبرت يوماً صعباً بشجاعة.',
        en: 'Yes! I can thank cool water, my cozy bed, and myself for making it through.',
      },
    },
  ],
  exercises: [
    {
      id: 'ch10-star-jar',
      illustrationKey: 'star_jar',
      title: {
        ar: 'جرة النجوم الثلاث',
        en: 'My Three-Star Jar',
      },
      duration: { ar: '3 دقائق قبل النوم', en: '3 bedtime minutes' },
      goal: {
        ar: 'تدريب العين على رؤية ٣ أشياء بسيطة جميلة كل يوم.',
        en: 'Train your eyes to spot 3 tiny good things every day.',
      },
      steps: [
        { ar: 'نجمة ١: شيء أضحكني أو أسعدني اليوم.', en: 'Star 1: Something that made me smile today.' },
        { ar: 'نجمة ٢: شخص قال لي كلمة طيبة أو ساعدني.', en: 'Star 2: Someone who spoke kindly or helped me.' },
        { ar: 'نجمة ٣: جهد جميل بذلته أنا بصدق.', en: 'Star 3: One honest effort I am proud of.' },
      ],
      writePrompt: {
        ar: 'نجومي الثلاث التي أضعها في الجرة اليوم هي...',
        en: 'My three stars for the jar today are…',
      },
    },
    {
      id: 'ch10-thanks-card',
      illustrationKey: 'river_pebble',
      title: {
        ar: 'بطاقة «شكراً ليديّ ولعقلي»',
        en: '“Thank You, Hands & Mind” Card',
      },
      duration: { ar: '4 دقائق دافئة', en: '4 warm minutes' },
      goal: {
        ar: 'تقدير النفس والجهد بعيداً عن النتيجة الكاملة.',
        en: 'Appreciate your effort and body beyond perfection.',
      },
      steps: [
        { ar: 'اكتب: «شكراً ليديّ لأنهما ساعدتاني اليوم في...».', en: 'Write: “Thank you, hands, for helping me…”' },
        { ar: 'اكتب: «شكراً لعقلي لأنه فكّر أو تعلّم...».', en: 'Write: “Thank you, mind, for thinking or learning…”' },
        { ar: 'ابتسم وقل لنفسك: «لقد بذلتُ جهدي، وهذا يكفي».', en: 'Smile and whisper: “I tried honestly, and that is enough.”' },
      ],
      writePrompt: {
        ar: 'شكراً ليديّ ولعقلي اليوم لأنهما...',
        en: 'Thank you, hands and mind, today for…',
      },
    },
  ],
  tipsTitle: {
    ar: 'نصائح لنشر الرضا والامتنان كل يوم',
    en: 'Tips for Growing Daily Gratitude & Peace',
  },
  tips: [
    { ar: 'كلما بدأت تقارن نفسك بغيرك، اسأل: «ما الشيء الذي أحبه فيّ الآن؟».', en: 'When comparing starts, ask: “What do I like about my own path?”' },
    { ar: 'قل «شكراً» بصوت دافئ لشخص واحد كل يوم.', en: 'Share one warm “thank you” out loud every day.' },
    { ar: 'احتفل بتحسّنك الصغير مقارنةً بنفسك بالأمس، لا بغيرك.', en: 'Cheer how you grew from yesterday—not against anyone else.' },
    { ar: 'تذكّر أن الأشياء البسيطة مثل النوم الهادئ واللعب كنز كبير.', en: 'Cozy sleep, water, and play are giant quiet treasures.' },
  ],
  miniDialogues: [
    {
      situation: { ar: 'حين يفوز صديقي باللعبة', en: 'When my friend wins the game' },
      insteadOf: { ar: 'أنا فاشل، لن ألعب مجدداً.', en: 'I’m bad at this, I quit.' },
      trySaying: { ar: 'مبارك يا صديقي! وأنا استمتعتُ بمحاولتي اليوم.', en: 'Congrats, friend! I had fun trying my best too.' },
    },
    {
      situation: { ar: 'في مساء يوم متعب', en: 'On a tired evening' },
      insteadOf: { ar: 'كان يوماً سيئاً تماماً.', en: 'Today was totally awful.' },
      trySaying: { ar: 'كان متعباً، لكنني ممتنّ لهذه اللحظة الهادئة الآن.', en: 'It was tiring, and I’m thankful for this cozy quiet moment now.' },
    },
  ],
  story: {
    title: {
      ar: 'حدوتة: الحصاة اللامعة في قاع النهر الهادئ',
      en: 'Story: The Shiny Pebble in the Calm River',
    },
    body: {
      ar: 'في قاع نهرٍ صافٍ عاشت حصاة صغيرة رمادية اللون اسمها «صفاء». كانت تنظر إلى الأعلى وتقول: «يا ليتني كبيرة مثل الجبل، أو لامعة مثل النجمة، أو سريعة مثل السمكة!». سمعتها موجةٌ دافئة وقالت: «انظري حولك عندما تمرّ شمس الصباح!». في الصباح، غسلت المياه النقية وجه صفاء فتلألأت بألوانٍ ذهبية وبنفسجية جميلة، وتوقّف طفل على ضفة النهر وهتف: «انظروا إلى هذه الحصاة الرائعة في قاع الماء!». ابتسمت صفاء وفهمت أنها لم تكن بحاجة لتصير جبلاً أو نجمة؛ بل كان جمالها يسكن هنا في مكانها الهادئ.',
      en: 'On the bed of a clear river rested a tiny grey pebble named Pebble. She looked up and sighed, “I wish I were tall like a mountain, bright like a star, or fast like a fish!” A gentle ripple whispered, “Just wait for the morning sun.” When dawn kissed the clean water, Pebble shimmered with soft gold and lavender bands. A passing child gasped, “Look at the prettiest shiny stone right there!” Pebble smiled quietly and learned she never needed to be a mountain—her beauty was already shining right where she belonged.',
    },
    moral: {
      ar: 'الرسالة اللطيفة: لا تقارن نفسك بالجبل ولا بالنجمة؛ فأنت حصاة لامعة تزيّن مكانك بنورك الخاص.',
      en: 'Gentle lesson: Never compare yourself to mountains or stars—your own quiet sparkle shines right where you are.',
    },
  },
  motivationalThoughts: [
    { ar: 'قيمتي ثابتة وجميلة، وليست سباقاً مع أحد.', en: 'My worth is steady and bright—never a race.' },
    { ar: 'في كل يوم ثلاث نجوم صغيرة تستحق الشكر.', en: 'Every day hides three tiny stars worth thanking.' },
    { ar: 'جهدي الصادق يكفي ويفرح قلبي.', en: 'My honest effort is plenty and makes me proud.' },
  ],
};
