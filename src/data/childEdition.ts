import type {
  AssessmentQuestion,
  BilingualText,
  Language,
} from '../types/platform.ts';
import type { SixChapterNumber } from '../utils/sixChapterBlueprint.ts';

export type ChildIllustrationKey =
  | 'chapter0_mirror'
  | 'compass_star'
  | 'feelings_weather'
  | 'friendship_bridge'
  | 'calm_lantern'
  | 'values_garden'
  | 'safe_home'
  | 'mission_badge'
  | 'safety_nest'
  | 'safety_corner'
  | 'routine_board'
  | 'calm_plan'
  | 'color_mirror'
  | 'feeling_cards'
  | 'little_star'
  | 'favorite_map'
  | 'step_ladder'
  | 'flying_bird'
  | 'friend_circle'
  | 'sharing_blocks'
  | 'hello_bridge'
  | 'garden_flower'
  | 'calm_volcano'
  | 'weather_gauge'
  | 'star_jar'
  | 'river_pebble'
  | 'listening_ears'
  | 'shared_branch'
  | 'bend_tree'
  | 'rain_sprout'
  | 'treasure_map'
  | 'memory_pebbles'
  | 'pocket_map'
  | 'safety_pact'
  | 'shield_heart'
  | 'helping_hands';

export interface ChildChapterStoryPack {
  chapterId: string;
  illustrationKey: ChildIllustrationKey;
  badge: BilingualText;
  friendlyTitle: BilingualText;
  storyTitle: BilingualText;
  storyBody: BilingualText;
  storyMoral: BilingualText;
  missionTitle: BilingualText;
  missionSteps: BilingualText[];
  cheerNote: BilingualText;
  journalPrompt: BilingualText;
}

export const CHILD_ENABLED_CHAPTER_IDS = [
  'ext-validity',
  'personality',
  'emotional-intelligence',
  'attachment',
  'coping',
  'values',
  'childhood',
  'ext-ec',
  'ext-em',
  'adolescence',
  'adulthood',
  'ext-ab',
] as const;

export const CHILD_LIKERT_LABELS: Record<Language, [string, string, string, string, string]> = {
  ar: ['أبداً', 'قليلاً', 'أحياناً', 'كثيراً', 'دائماً'],
  en: ['Never', 'A little', 'Sometimes', 'A lot', 'Always'],
};

export const CHILD_GUARDIAN_NOTE = {
  title: {
    ar: 'ركن الأهل والمرافق اللطيف (أطفال 8–12 سنة)',
    en: 'Parent & Guardian Companion Corner (Ages 8–12)',
  },
  body: {
    ar: 'صيغت هذه النسخة بلغة بسيطة وممتعة تناسب عالم البيت والمدرسة واللعب، وهي أداة تربوية للتعرّف على المشاعر والطباع وليست تشخيصاً طبياً. يُفضَّل أن يجلس أحد الوالدين أو مربي موثوق بجانب الطفل لقراءة الأسئلة وشرحها بهدوء دون استعجال أو تصحيح لإجاباته.',
    en: 'This edition uses warm, simple wording from home, school, and play. It is an educational tool for exploring feelings and habits—not a medical diagnosis. A parent or trusted caregiver may sit beside the child to read questions gently without rushing or correcting answers.',
  },
  reassurance: {
    ar: 'لا توجد إجابة «صحيحة» أو «خاطئة» هنا؛ كل إجابة صادقة تساعدنا على رسم كتاب يشبهك حقاً.',
    en: 'There are no “right” or “wrong” answers here—every honest answer helps shape a book that truly reflects you.',
  },
  chapter0Title: {
    ar: 'مرآة الصدق الصغيرة (الفصل 0)',
    en: 'The Friendly Honesty Mirror (Chapter 0)',
  },
  chapter0Body: {
    ar: 'هذه الأسئلة القصيرة تشبه مرآة لطيفة تتأكد أننا لم نتسرّع أثناء اللعب والاختيار. كلنا نخطئ أو نزعل أحياناً، وهذا أمر طبيعي جداً!',
    en: 'These short questions are like a gentle mirror checking that we did not rush. Everyone feels upset or makes mistakes sometimes—and that is totally normal!',
  },
} as const;

/**
 * Kid-friendly bilingual wording for every question across child-enabled and
 * adapted chapters. Preserves exact question IDs and reverse/0–4 scoring logic
 * with zero clinical or theoretical jargon.
 */
export const CHILD_QUESTION_TEXT: Record<string, BilingualText> = {
  // Chapter 0: ext-validity (VL-1..VL-10 + legacy V-1..V-4)
  'VL-1': {
    ar: 'طوال وقتي في البيت والمدرسة، لم أشعر بالزعل أو الغضب أبداً.',
    en: 'At home and at school, I never feel upset or angry at all.',
  },
  'VL-2': {
    ar: 'عندما يزعجني كلام أحد أو أخطئ، أبتسم دائماً ولا أتضايق حتى قليلاً.',
    en: 'When someone says something unkind or I make a mistake, I always smile and never mind even a little.',
  },
  'VL-3': {
    ar: 'عندما أحتاج إلى مساعدة في واجب أو لعبة، أقول ذلك لشخص قريب مني دون خجل.',
    en: 'When I need help with homework or a game, I can ask someone close to me.',
  },
  'VL-4': {
    ar: 'لم أقل أبداً كلمة سريعة عن صديق أو أخ حين كنت غاضباً.',
    en: 'I have never said something hasty about a friend or sibling when I felt mad.',
  },
  'VL-5': {
    ar: 'أحياناً ألاحظ أنني أتصرف بسرعة أو أتغيّر من يوم إلى آخر، وهذا عادي.',
    en: 'Sometimes I notice I rush or feel different from one day to the next, and that is okay.',
  },
  'VL-6': {
    ar: 'أُخفي أخطائي الصغيرة عن الكبار حتى لا يتغيّر رأيهم فيّ.',
    en: 'I hide my small mistakes from adults so they do not think differently about me.',
  },
  'VL-7': {
    ar: 'إذا عرفتُ أنني تسرّعتُ في الحكم على صديق، أراجع رأيي بهدوء.',
    en: 'When I realize I judged a friend too fast, I can calmly change my mind.',
  },
  'VL-8': {
    ar: 'حتى لو ظهر أنني كنت مخطئاً في اللعب، أُصرّ على رأيي الأول.',
    en: 'Even when it turns out I made a mistake in a game, I stick to my first answer.',
  },
  'VL-9': {
    ar: 'إجاباتي هنا تحكي كيف أشعر فعلاً، وليس فقط ما أظن أنه يبدو مثالياً.',
    en: 'My answers here tell how I really feel, not just what sounds perfect.',
  },
  'VL-10': {
    ar: 'لا يحدث أبداً أي سوء فهم بيني وبين أصدقائي أو عائلتي.',
    en: 'I never have any misunderstanding with my friends or family.',
  },
  'V-1': {
    ar: 'طوال وقتي في البيت والمدرسة، لم أشعر بالزعل أو الغضب أبداً.',
    en: 'At home and at school, I never feel upset or angry at all.',
  },
  'V-2': {
    ar: 'عندما يزعجني كلام أحد أو أخطئ، أبتسم دائماً ولا أتضايق حتى قليلاً.',
    en: 'When someone says something unkind or I make a mistake, I always smile and never mind even a little.',
  },
  'V-3': {
    ar: 'عندما أحتاج إلى مساعدة في واجب أو لعبة، أقول ذلك لشخص قريب مني دون خجل.',
    en: 'When I need help with homework or a game, I can ask someone close to me.',
  },
  'V-4': {
    ar: 'لم أقل أبداً كلمة سريعة عن صديق أو أخ حين كنت غاضباً.',
    en: 'I have never said something hasty about a friend or sibling when I felt mad.',
  },

  // Chapter 1: personality (P1-01..P1-10)
  'P1-01': {
    ar: 'أحب تجربة ألعاب وأفكار وقصص جديدة لم أجرّبها من قبل.',
    en: 'I enjoy trying new games, ideas, and stories I have never tried before.',
  },
  'P1-02': {
    ar: 'أفضّل البقاء على ما أعرفه وأتردّد حين يتغيّر برنامجي اليومي.',
    en: 'I prefer sticking to what I know and hesitate when my daily routine changes.',
  },
  'P1-03': {
    ar: 'أكمل واجبي أو ترتيب أغراضي حتى لو قلّ حماسي قليلاً.',
    en: 'I finish my homework or tidy my things even when I feel a little tired of it.',
  },
  'P1-04': {
    ar: 'أؤجّل واجباتي أو مهامي الصغيرة حتى آخر وقت.',
    en: 'I put off my homework or small chores until the very last minute.',
  },
  'P1-05': {
    ar: 'أشعر بالسعادة والنشاط بعد اللعب والحديث مع أصدقائي.',
    en: 'I feel happy and energized after playing and talking with my friends.',
  },
  'P1-06': {
    ar: 'بعد اللعب مع عدد كبير من الناس، أحتاج إلى وقت هادئ وحدي لأرتاح.',
    en: 'After playing around lots of people, I need quiet time alone to recharge.',
  },
  'P1-07': {
    ar: 'أحاول أن أفهم كيف يشعر صديقي وأساعده إذا احتاج إليّ.',
    en: 'I try to understand how my friend feels and help out when they need a hand.',
  },
  'P1-08': {
    ar: 'أظن بسرعة أن الآخرين يقصدون إزعاجي ولا أتحمّس لمشاركتهم اللعب.',
    en: 'I quickly think others want to bother me and hesitate to share games with them.',
  },
  'P1-09': {
    ar: 'أستطيع البقاء هادئاً عندما يصبح السؤال أو الموقف صعباً قليلاً.',
    en: 'I can stay fairly calm when a question or game gets a bit tricky.',
  },
  'P1-10': {
    ar: 'يبدأ قلقي بسرعة وأتخيل أن شيئاً سيئاً سيحدث.',
    en: 'I start worrying quickly and imagine the worst thing might happen.',
  },

  // Chapter 2: emotional-intelligence (E2-01..E2-11)
  'E2-01': {
    ar: 'أستطيع أن أقول بدقة إن كنت غاضباً أو خائفاً أو حزيناً أو متحمّساً.',
    en: 'I can tell clearly if I feel mad, scared, sad, or excited.',
  },
  'E2-02': {
    ar: 'لا ألاحظ أنني تعبان أو منزعج إلا بعد أن ينفد صبري تماماً.',
    en: 'I only notice I am tired or bothered after I run out of patience.',
  },
  'E2-03': {
    ar: 'آخذ نفساً صغيراً وأتوقّف لحظة قبل أن أردّ عندما أغضب.',
    en: 'I take a quick breath and pause before answering when something upsets me.',
  },
  'E2-04': {
    ar: 'أحياناً أقول كلاماً سريعاً حين أزعل ثم أتمنّى لو لم أقله.',
    en: 'Sometimes I say quick words when I am mad and later wish I had not.',
  },
  'E2-05': {
    ar: 'ألاحظ وجه صديقي أو صوته عندما يكون حزيناً أو فرحاً.',
    en: 'I notice my friend’s face or voice when they are feeling sad or happy.',
  },
  'E2-06': {
    ar: 'أتعجّب عندما يزعل أصدقائي من أشياء أراها بسيطة.',
    en: 'I feel surprised when friends get upset by things that seem small to me.',
  },
  'E2-07': {
    ar: 'عندما أختلف مع أخي أو صديقي، أعبّر عن رأيي بلطف واحترام.',
    en: 'When I disagree with a sibling or friend, I speak kindly and respectfully.',
  },
  'E2-08': {
    ar: 'أبتعد أو أسكت تماماً كلما حصل خلاف بسيط.',
    en: 'I walk away or stay completely silent whenever a small disagreement happens.',
  },
  'E2-09': {
    ar: 'أعرف أن مزاجي (إن كنت فرحاً أو زعلاناً) يغيّر طريقة رؤيتي للمواقف.',
    en: 'I notice that my mood changes how I look at things around me.',
  },
  'E2-10': {
    ar: 'أعرف طرقاً بسيطة تهدئني مثل التنفّس أو الرسم أو التحدّث مع شخص أحبه.',
    en: 'I have simple ways to calm down, like breathing, drawing, or talking to someone I love.',
  },
  'E2-11': {
    ar: 'أميّز بين «ما أشعر به الآن» و«ما حدث فعلاً في الموقف».',
    en: 'I can tell the difference between “what I feel right now” and “what really happened.”',
  },

  // Chapter 3: attachment (A3-01..A3-10) — adapted to family & friendships
  'A3-01': {
    ar: 'أرتاح مع الأصدقاء والعائلة الذين يتعاملون معي بوضوح واحترام.',
    en: 'I feel happy with friends and family who are kind, clear, and respectful.',
  },
  'A3-02': {
    ar: 'إذا اختلفتُ مع صديق أحبّه، أفضّل أن نحكي بهدوء لنحلّ المشكلة.',
    en: 'If I disagree with a close friend, I like to talk calmly and fix things.',
  },
  'A3-03': {
    ar: 'إذا سكت صديقي أو تغيّر صوته، أقلق بسرعة وأظن أنني أخطأت.',
    en: 'If my friend goes quiet or changes tone, I worry fast that I did something wrong.',
  },
  'A3-04': {
    ar: 'أسأل صديقي بلطف: «هل أنت بخير؟» بدلاً من التخمين وحدي.',
    en: 'I gently ask my friend, “Are you okay?” instead of guessing all alone.',
  },
  'A3-05': {
    ar: 'أستطيع أن أخبر أمي أو أبي أو معلمي حين أشعر بالتعب أو الخوف.',
    en: 'I can tell my parent or trusted teacher when I feel tired or scared.',
  },
  'A3-06': {
    ar: 'عندما يقترب مني الآخرون كثيراً بالاهتمام، أميل للابتعاد لأجلس وحدي.',
    en: 'When people try to be very close, I feel like pulling back to sit alone.',
  },
  'A3-07': {
    ar: 'أخاف أن يتركني أصدقائي إذا أخطأت في لعبة أو موقف.',
    en: 'I worry my friends might leave me if I make a mistake while playing.',
  },
  'A3-08': {
    ar: 'أفضّل أن أحلّ مشاكلي وحدي دائماً حتى لا أحتاج لأحد.',
    en: 'I prefer fixing all my problems by myself so I never need to ask anyone.',
  },
  'A3-09': {
    ar: 'أستطيع أن أقول «أحتاج استراحة قصيرة الآن» مع بقاء محبتي لأصدقائي.',
    en: 'I can say “I need a short break right now” while still caring about my friends.',
  },
  'A3-10': {
    ar: 'أبقى لطيفاً مع صديقي حتى لو لعبنا ألعاباً مختلفة في بعض الأيام.',
    en: 'I stay friendly with my friend even when we like different games on some days.',
  },

  // Chapter 4: coping (C4-01..C4-10)
  'C4-01': {
    ar: 'عندما تصبح لديّ مشكلة أو واجب صعب، أبدأ بخطوة واحدة صغيرة.',
    en: 'When I face a tricky problem or homework, I start with one small step.',
  },
  'C4-02': {
    ar: 'أتوقّف بسرعة عن المحاولة إذا شعرت أن اللعبة أو الدرس صعب.',
    en: 'I stop trying quickly if a game or lesson feels too hard.',
  },
  'C4-03': {
    ar: 'بعد أن يمرّ موقف مزعج، أبحث عمّا تعلّمته منه للمرة القادمة.',
    en: 'After an upsetting moment passes, I look for something I learned for next time.',
  },
  'C4-04': {
    ar: 'أظلّ ألوم نفسي طويلاً عندما يحدث خطأ صغير.',
    en: 'I keep blaming myself for a long time after a small mistake.',
  },
  'C4-05': {
    ar: 'أطلب مساعدة شخص أثق به حين يكون الموقف أكبر من قدرتي وحدي.',
    en: 'I ask someone I trust for help when a problem feels too big to carry alone.',
  },
  'C4-06': {
    ar: 'أُخفي ضيقي حتى عن عائلتي وأحاول التحمّل وحدي.',
    en: 'I hide my upset feelings even from my family and carry them alone.',
  },
  'C4-07': {
    ar: 'أقسّم الواجب الصعب إلى أجزاء صغيرة سهلة خطوة بخطوة.',
    en: 'I break a big task into small, easy steps one by one.',
  },
  'C4-08': {
    ar: 'أشغل نفسي بالشاشة أو اللعب السريع حتى أهرب من القلق.',
    en: 'I distract myself with screens or rushing around to avoid feeling worried.',
  },
  'C4-09': {
    ar: 'أستطيع أن أهدأ وأتقبّل إذا لم تسر الخطة كما أريد تماماً.',
    en: 'I can stay steady if a plan does not go exactly the way I hoped.',
  },
  'C4-10': {
    ar: 'أتذكّر كيف نجحت في موقف صعب من قبل لأشجّع نفسي اليوم.',
    en: 'I remember how I handled a hard moment before to cheer myself on today.',
  },

  // Chapter 5: values (V5-01..V5-10)
  'V5-01': {
    ar: 'أحاول أن أختار التصرف الصحيح حتى لو لم يصفّق لي أحد.',
    en: 'I try to choose what is kind and right even when nobody claps for me.',
  },
  'V5-02': {
    ar: 'أفعل أشياء لا أحبها فقط لأرضي أصدقائي أو أتجنّب زعلهم.',
    en: 'I do things I do not feel right about just so my friends will not be upset.',
  },
  'V5-03': {
    ar: 'أفرح حين أتعلّم مهارة جديدة خطوة بعد خطوة مثل الرسم أو الرياضة.',
    en: 'I enjoy learning a new skill step by step, like drawing, reading, or a sport.',
  },
  'V5-04': {
    ar: 'أفقد حماسي بسرعة إذا لم أنجح من المحاولة الأولى.',
    en: 'I lose my excitement quickly if I do not get something right on the first try.',
  },
  'V5-05': {
    ar: 'أحب قضاء وقت جميل وحقيقي مع عائلتي وأصدقائي.',
    en: 'I love spending real, fun time with my family and close friends.',
  },
  'V5-06': {
    ar: 'تمرّ أيام كثيرة لا أتحدث فيها بصراحة عمّا في قلبي مع أحد.',
    en: 'Many days go by without me talking honestly about how I feel with anyone.',
  },
  'V5-07': {
    ar: 'أشعر بالسعادة عندما أساعد شخصاً في البيت أو المدرسة ولو بشيء صغير.',
    en: 'I feel proud and happy when I help someone at home or school, even in a tiny way.',
  },
  'V5-08': {
    ar: 'أشعر بالملل أو الفتور حين يمرّ يومي بلا هدف ممتع أو شيء مفيد.',
    en: 'I feel bored or flat when my day passes with nothing fun or meaningful to try.',
  },
  'V5-09': {
    ar: 'أفكّر من وقت لآخر فيما يهمّني فعلاً مثل اللطف أو الصدق أو التعلّم.',
    en: 'I think from time to time about what matters to me, like kindness, honesty, or learning.',
  },
  'V5-10': {
    ar: 'أحترم أن أصدقائي يحبّون أشياء مختلفة عني طالما لا تؤذي أحداً.',
    en: 'I respect that my friends like different things than me as long as nobody gets hurt.',
  },

  // Chapter 6: childhood (C6-01..C6-10) — adapted present-tense home climate
  'C6-01': {
    ar: 'في البيت، أشعر غالباً بوجود شخص كبير أثق به يطمئنني عندما أخاف.',
    en: 'At home, I usually feel a trusted adult will comfort me when I feel scared.',
  },
  'C6-02': {
    ar: 'يتغيّر جو البيت فجأة أحياناً مما يجعلني حذراً ومنتبهاً طوال الوقت.',
    en: 'The mood at home sometimes changes suddenly, making me feel super alert.',
  },
  'C6-03': {
    ar: 'أستطيع أن أبكي أو أقول إنني حزين دون أن يسخر مني أحد.',
    en: 'I am allowed to cry or say I feel sad without anyone making fun of me.',
  },
  'C6-04': {
    ar: 'أشعر أن الكبار يفرحون بي فقط عندما أكون هادئاً جداً أو أحصل على أفضل علامة.',
    en: 'I feel adults are happiest with me only when I am super quiet or get the top score.',
  },
  'C6-05': {
    ar: 'لديّ وقت ومكان آمن للّعب والتجربة والتعلّم من أخطائي الصغيرة.',
    en: 'I have safe time and space to play, explore, and learn from small mistakes.',
  },
  'C6-06': {
    ar: 'أشعر أحياناً أنني أحمل هموماً أكبر من عمري أو أحاول إرضاء مشاعر الكبار.',
    en: 'Sometimes I feel asked to carry big worries that really belong to grown-ups.',
  },
  'C6-07': {
    ar: 'عندما أخطئ في البيت، يعلّمني الكبار كيف أصلح الخطأ بلطف.',
    en: 'When I make a mistake at home, grown-ups kindly show me how to fix it.',
  },
  'C6-08': {
    ar: 'لديّ أوقات بسيطة في البيت تملؤني بالدفء مثل القراءة أو الأكل معاً.',
    en: 'I have simple cozy moments at home—like reading or eating together—that feel warm.',
  },
  'C6-09': {
    ar: 'أجد صعوبة في أن أحكي للكبار في البيت عن الأشياء التي تخيفني.',
    en: 'It feels hard to talk with grown-ups at home about the things that scare me.',
  },
  'C6-10': {
    ar: 'يشجّعني أهلي على تجربة أشياء بسيطة بنفسي تناسب عمري.',
    en: 'My family encourages me to try simple things on my own that fit my age.',
  },

  // Axis EC: ext-ec (EC-1..EC-10)
  'EC-1': {
    ar: 'أعرف غالباً كيف سيردّ الكبار في البيت قبل أن أتكلّم معهم.',
    en: 'I usually know how grown-ups at home will react before I speak to them.',
  },
  'EC-2': {
    ar: 'عندما يحدث خطأ صغير، أعرف ماذا سيحدث بعده عادةً.',
    en: 'When a small mistake happens at home, I usually know what happens next.',
  },
  'EC-3': {
    ar: 'أشعر أنني يجب أن أراقب مزاج البيت قبل أن أطلب شيئاً.',
    en: 'I feel like I need to check the mood in the room before asking for anything.',
  },
  'EC-4': {
    ar: 'حين يحدث خلاف بين الكبار، أشعر بأن جو البيت يصبح ثقيلاً لبعض الوقت.',
    en: 'When grown-ups disagree, the room feels heavy instead of calm and clear.',
  },
  'EC-5': {
    ar: 'أشعر أن البيت مكان آمن لأقول ما في رأيي دون سخرية.',
    en: 'Home feels like a safe place to speak my mind without being teased.',
  },
  'EC-6': {
    ar: 'قواعد البيت واضحة ومفهومة ولا تتغيّر فجأة بلا سبب.',
    en: 'The rules at home are clear and steady, not suddenly changed without a reason.',
  },
  'EC-7': {
    ar: 'أشعر في البيت بالراحة واللعب أكثر من القلق والتوتّر.',
    en: 'Home feels more like a place to rest and play than a place to feel worried.',
  },
  'EC-8': {
    ar: 'أنتبه بسرعة لصوت الباب والخطوات لأعرف هل اليوم هادئ أم متوتّر.',
    en: 'I listen closely to footsteps or the door to guess if the day is calm or tense.',
  },
  'EC-9': {
    ar: 'يُسمح لي أن أقول رأيي المختلف بأدب داخل الأسرة.',
    en: 'I am allowed to share a different opinion politely with my family.',
  },
  'EC-10': {
    ar: 'أخاف أو أفزع بسرعة من الأصوات العالية في الغرفة.',
    en: 'Loud voices inside a room startle or upset me very quickly.',
  },

  // Axis EM: ext-em (EM-1..EM-10)
  'EM-1': {
    ar: 'عندما أكون حزيناً، يسألني الكبار: «ماذا يزعجك؟» بدلاً من «توقّف عن البكاء».',
    en: 'When I am sad, adults ask “What hurts?” more often than “Stop crying.”',
  },
  'EM-2': {
    ar: 'أُخفي أحياناً أنني أحتاج لحضن أو مساعدة حتى لا أُتعب أحداً.',
    en: 'I sometimes hide that I need comfort or help so I will not bother anyone.',
  },
  'EM-3': {
    ar: 'يصعب عليّ أحياناً أن أجد كلمات تصف مشاعري، ولم يساعدني أحد كثيراً في ذلك.',
    en: 'It is hard for me to find words for big feelings, and I rarely get help naming them.',
  },
  'EM-4': {
    ar: 'أشعر أن الكبار يهتمّون بدرجاتي أو هدوئي أكثر مما يسألونني كيف أشعر.',
    en: 'I feel adults care more about my grades or being quiet than how I feel inside.',
  },
  'EM-5': {
    ar: 'حين أخاف، أحاول أن أتصرف وحدي بدلاً من الذهاب إلى شخص كبير.',
    en: 'When I feel scared, I try to handle it alone instead of going to a trusted adult.',
  },
  'EM-6': {
    ar: 'أتعب بسرعة عندما أرى شخصاً أمامي غاضباً أو منزعجاً جداً.',
    en: 'I feel tired quickly when someone near me is very angry or upset.',
  },
  'EM-7': {
    ar: 'حين يسألني أحد «ماذا تريد؟»، أحتار في معرفة رغبتي الحقيقية.',
    en: 'When someone asks “What do you want?”, it feels hard to tell what I truly want.',
  },
  'EM-8': {
    ar: 'أستطيع أن أقول «أحتاج أن يطمئنني أحد الآن» دون خجل.',
    en: 'I can say “I need a little comfort right now” without feeling shy or weak.',
  },
  'EM-9': {
    ar: 'أقول إنني «بخير» حتى عندما أتألم أو أزعل من شيء صغير.',
    en: 'I say “I am fine” even when my feelings were really hurt.',
  },
  'EM-10': {
    ar: 'يوجد حولي من يسمعني باهتمام واحترام عندما أحكي عن مشاعري.',
    en: 'I have someone around me who listens kindly when I talk about my feelings.',
  },
};

export function getChildQuestionText(
  question: Pick<AssessmentQuestion, 'id' | 'text'>,
  lang: Language,
): string {
  const adapted = CHILD_QUESTION_TEXT[question.id];
  if (adapted) return adapted[lang];
  return question.text[lang];
}

export const CHILD_CHAPTER_PACKS: Record<string, ChildChapterStoryPack> = {
  'ext-validity': {
    chapterId: 'ext-validity',
    illustrationKey: 'chapter0_mirror',
    badge: { ar: 'مرآة البداية اللطيفة', en: 'Friendly Starting Mirror' },
    friendlyTitle: {
      ar: 'مرآة الصدق الصغيرة',
      en: 'The Little Honesty Mirror',
    },
    storyTitle: {
      ar: 'حكاية المرآة المبتسمة',
      en: 'The Tale of the Smiling Mirror',
    },
    storyBody: {
      ar: 'في يوم مشمس، نظر الأرنب الصغير إلى مرآة الغابة فلاحظ على أنفه بقعة طين صغيرة من اللعب. بدل أن يختبئ، ضحك وغسل وجهه بهدوء. المرآة لا تلومنا أبداً؛ هي فقط تساعدنا أن نرى أنفسنا بصدق ونبتسم.',
      en: 'One sunny morning, a little rabbit looked in the forest mirror and saw a speck of mud from playing. Instead of hiding, he laughed and washed it gently. A mirror never scolds us—it simply helps us see ourselves honestly and smile.',
    },
    storyMoral: {
      ar: 'العبرة: لا أحد مثالياً طوال الوقت، والصدق مع أنفسنا يجعل رحلتنا أسهل وأجمل.',
      en: 'Moral: Nobody is perfect all the time, and being honest makes our adventure brighter.',
    },
    missionTitle: {
      ar: 'مهمة المرآة الصغيرة',
      en: 'Mini Mirror Mission',
    },
    missionSteps: [
      {
        ar: 'قف أمام المرآة وابتسم لنفسك ابتسامة كبيرة.',
        en: 'Look in a mirror and give yourself a big friendly smile.',
      },
      {
        ar: 'اذكر شيئاً جميلاً فعلته اليوم وشيئاً صغيراً تريد أن تتعلّمه غداً.',
        en: 'Name one kind thing you did today and one tiny thing you want to try tomorrow.',
      },
    ],
    cheerNote: {
      ar: 'أنت رائع كما أنت، وكل يوم تتعلّم شيئاً جديداً!',
      en: 'You are wonderful just as you are, learning something new every day!',
    },
    journalPrompt: {
      ar: 'ارسم وجهاً يعبر عن شعورك الآن واكتب كلمة واحدة بجانبه.',
      en: 'Draw a face showing how you feel right now and write one word beside it.',
    },
  },
  personality: {
    chapterId: 'personality',
    illustrationKey: 'compass_star',
    badge: { ar: 'مغامرة الطباع', en: 'Traits Adventure' },
    friendlyTitle: {
      ar: 'بوصلتي العجيبة ومميزات طباعي',
      en: 'My Wonder Compass & Super Habits',
    },
    storyTitle: {
      ar: 'قصة البوصلة ذات الألوان الخمسة',
      en: 'The Five-Color Compass',
    },
    storyBody: {
      ar: 'كان عند سارة وكريم بوصلتان مختلفتان: سارة تحب تجربة ألوان رسم جديدة، وكريم يحب ترتيب المكعبات بدقة قبل اللعب. عندما اجتمعا، بنيا أجمل قلعة ملوّنة في الحديقة! كل واحد فينا يملك طريقة خاصة تضيء العالم.',
      en: 'Sara and Karim had different compasses: Sara loved mixing bright new paints, while Karim loved stacking blocks neatly before building. Together they created the happiest castle in the garden! Everyone shines in their own special way.',
    },
    storyMoral: {
      ar: 'العبرة: لا توجد طريقة واحدة لكي تكون رائعاً؛ طباعك هي ألوانك الخاصة.',
      en: 'Moral: There is no single way to be awesome—your habits are your very own colors.',
    },
    missionTitle: {
      ar: 'مهمة البوصلة الممتعة (5 دقائق)',
      en: 'Fun Compass Mini-Mission (5 min)',
    },
    missionSteps: [
      {
        ar: 'اختر أكثر صفة تحبها في نفسك (مثل الفضول، أو الترتيب، أو مساعدة الآخرين).',
        en: 'Pick one superpower you like about yourself (curiosity, tidiness, or kindness).',
      },
      {
        ar: 'استخدم هذه الصفة اليوم في موقف واحد بالبيت أو المدرسة.',
        en: 'Use that superpower once today at home or at school.',
      },
    ],
    cheerNote: {
      ar: 'أنت نجم فريد لا يشبه أحداً، وطريقتك في رؤية العالم كنز جميل!',
      en: 'You are a one-of-a-kind star, and the way you see the world is a real treasure!',
    },
    journalPrompt: {
      ar: 'ما اللعبة أو الفكرة التي تجعلك تشعر بالنشاط والفرح؟',
      en: 'Which game or idea makes you feel super energized and happy?',
    },
  },
  'emotional-intelligence': {
    chapterId: 'emotional-intelligence',
    illustrationKey: 'feelings_weather',
    badge: { ar: 'طقس المشاعر', en: 'Feelings Weather' },
    friendlyTitle: {
      ar: 'خريطة طقس مشاعري اليومية',
      en: 'My Daily Feelings Weather Map',
    },
    storyTitle: {
      ar: 'الغيمة الصغيرة التي أصبحت قوس قزح',
      en: 'The Little Cloud That Found a Rainbow',
    },
    storyBody: {
      ar: 'مرت غيمة رمادية صغيرة فوق بستان الزهور فشعرت بالحزن لأنها ليست صفراء مثل الشمس. همست لها الريح: «أنتِ تسقين الزهور فتكبر!». كل شعور—سواء كان فرحاً كالشمس أو حزناً كالغيمة—يأتينا ليروي لنا رسالة مهمة ثم يمرّ.',
      en: 'A small gray cloud drifted over a flower garden and felt sad it was not bright like the sun. The breeze whispered, “You water the flowers so they can bloom!” Every feeling—sunny joy or rainy sadness—brings a helpful message and then gently moves on.',
    },
    storyMoral: {
      ar: 'العبرة: عندما أسمّي شعوري («أنا أشعر بـ...»)، يصبح أصغر وأسهل أن أتعامل معه.',
      en: 'Moral: Naming a feeling (“I feel…”) makes big clouds feel gentler and easier to carry.',
    },
    missionTitle: {
      ar: 'مهمة راصد الطقس الصغير',
      en: 'Little Weather-Watcher Mission',
    },
    missionSteps: [
      {
        ar: 'توقّف لثلاث ثوانٍ وقل: «طقس قلبي الآن مشمس / غائم / ممطر».',
        en: 'Pause for three seconds and say: “My heart weather is sunny / cloudy / rainy.”',
      },
      {
        ar: 'جرّب أنفاس البالون: شهيق بطيء (1-2-3)، ثم زفير هادئ (1-2-3-4).',
        en: 'Try Balloon Breaths: breathe in slowly (1-2-3), then blow out gently (1-2-3-4).',
      },
    ],
    cheerNote: {
      ar: 'كل مشاعرك مرحّب بها؛ أنت بطل لأنك تتعلّم فهم قلبك بلطف!',
      en: 'All your feelings are welcome; you are brave for learning to understand your heart!',
    },
    journalPrompt: {
      ar: 'لو كان شعورك اليوم لوناً أو حالة طقس، ماذا سيكون؟',
      en: 'If today’s feeling were a color or weather report, what would it be?',
    },
  },
  attachment: {
    chapterId: 'attachment',
    illustrationKey: 'friendship_bridge',
    badge: { ar: 'الأمان والصداقة', en: 'Safety & Friendship' },
    friendlyTitle: {
      ar: 'جسر الأمان الأسري والصداقات القريبة',
      en: 'Bridge of Family Safety & Friendships',
    },
    storyTitle: {
      ar: 'جسر الحجارة الدافئة',
      en: 'The Bridge of Warm Stones',
    },
    storyBody: {
      ar: 'بنى صديقان جسراً صغيراً فوق الساقية ليصل أحدهما إلى بيت الآخر. في كل مرة كانا يستمعان فيه لبعضهما ويعتذران عند الخطأ، كان الجسر يصبح أقوى وأجمل. الأمان مع العائلة والأصدقاء يُبنى بكلمات دافئة صغيرة كل يوم.',
      en: 'Two friends built a little stone bridge across a stream. Every time they listened kindly and said sorry after a bump, the bridge grew steadier. Safety with family and friends grows from small warm words every single day.',
    },
    storyMoral: {
      ar: 'العبرة: الصديق الحقيقي يسمعني، ويسمح لي أيضاً بأخذ استراحة حين أتعب.',
      en: 'Moral: True friends listen with care—and let me take a quiet break when I feel tired.',
    },
    missionTitle: {
      ar: 'مهمة بنّاء الجسور',
      en: 'Bridge-Builder Mini-Mission',
    },
    missionSteps: [
      {
        ar: 'قل جملة شكر صادقة لشخص في بيتك أو لزميل في الصف.',
        en: 'Share one sincere “thank you” with someone in your family or class.',
      },
      {
        ar: 'إذا احترت من تصرّف صديق، اسأله بلطف: «هل أنت بخير؟».',
        en: 'If a friend goes quiet, ask gently: “Are you doing okay today?”',
      },
    ],
    cheerNote: {
      ar: 'قلبك الدافئ يصنع جسوراً جميلة تجعل من حولك يشعرون بالأمان!',
      en: 'Your kind heart builds lovely bridges that help people around you feel safe!',
    },
    journalPrompt: {
      ar: 'اكتب اسم شخصين تشعر معهما بالراحة واللطف، وما أكثر شيء تحبه في اللعب معهما.',
      en: 'Write two names of people who feel safe and kind, and what you love doing together.',
    },
  },
  coping: {
    chapterId: 'coping',
    illustrationKey: 'calm_lantern',
    badge: { ar: 'فانوس الهدوء', en: 'Calm Lantern' },
    friendlyTitle: {
      ar: 'فانوس الشجاعة والتهدئة في اللحظات الصعبة',
      en: 'My Calm & Brave Lantern',
    },
    storyTitle: {
      ar: 'فانوس النجمة الصغيرة',
      en: 'The Little Star Lantern',
    },
    storyBody: {
      ar: 'عندما أصبحت الغابة مظلمة قليلاً، لم تستطع السلحفاة رؤية الطريق كله دفعة واحدة. أضاءت فانوساً صغيراً فرأت الخطوة التالية فقط! ومشت خطوة فخطوة حتى وصلت للبيت سعيدة. عند الصعوبة، لا نحتاج لحل كل شيء فوراً—تكفي خطوة واحدة صغيرة.',
      en: 'When the path grew dim, a little turtle could not see the whole forest at once. She lit a small lantern and saw just one step ahead! Step by step, she reached home smiling. When things feel tough, one small step is always enough.',
    },
    storyMoral: {
      ar: 'العبرة: الخطوات الصغيرة وطلب المساعدة يحوّلان الجبال الكبيرة إلى سلالم سهلة.',
      en: 'Moral: Tiny steps and asking for help turn big mountains into gentle stairs.',
    },
    missionTitle: {
      ar: 'مهمة الفانوس السحري (3 خطوات)',
      en: 'Magic Lantern Mini-Mission',
    },
    missionSteps: [
      {
        ar: 'اختر شيئاً صغيراً صعباً عليك اليوم (مثل واجب طويل).',
        en: 'Pick one tricky job today (like a long homework page).',
      },
      {
        ar: 'اعمل فيه لخمس دقائق فقط، ثم اطلب مساعدة لطيفة إذا احتجت.',
        en: 'Work on it for just 5 minutes, then ask a trusted grown-up if you need a hand.',
      },
    ],
    cheerNote: {
      ar: 'أنت أشجع مما تظن؛ كل خطوة صغيرة تحاول فيها تستحق تصفيقة كبيرة!',
      en: 'You are braver than you think—every small try deserves a big cheer!',
    },
    journalPrompt: {
      ar: 'ما الشيء البسيط الذي يساعدني على الهدوء عندما أغضب أو أقلق؟',
      en: 'What simple activity helps me feel calm when I feel worried or frustrated?',
    },
  },
  values: {
    chapterId: 'values',
    illustrationKey: 'values_garden',
    badge: { ar: 'حديقة القيم', en: 'Values Garden' },
    friendlyTitle: {
      ar: 'حديقة البذور الطيبة والأشياء المهمة لي',
      en: 'My Garden of Kind Seeds & What Matters',
    },
    storyTitle: {
      ar: 'بذور الحديقة الملونة',
      en: 'Seeds of the Colorful Garden',
    },
    storyBody: {
      ar: 'زرع طفل في حديقته أربع بذور: بذرة الصدق، وبذرة اللطف، وبذرة التعلّم، وبذرة المشاركة. سقاها كل يوم بأفعال صغيرة فكبرت وأصبحت حديقة يفرح بها الجميع! قِيَمنا هي البذور الطيبة التي نسقيها بتصرفاتنا.',
      en: 'A child planted four tiny seeds: Honesty, Kindness, Learning, and Sharing. By watering them with small daily actions, the garden bloomed brightly for everyone! Our values are the bright seeds we water with our choices.',
    },
    storyMoral: {
      ar: 'العبرة: حتى أصغر فعل لطيف اليوم يصنع زهرة جميلة في الغد.',
      en: 'Moral: Even the smallest kind choice today grows into a bright flower tomorrow.',
    },
    missionTitle: {
      ar: 'مهمة البذرة الطيبة',
      en: 'Kind-Seed Mini-Mission',
    },
    missionSteps: [
      {
        ar: 'اختر بذرة واحدة تحبها (اللطف، الصدق، المساعدة، أو الفضول).',
        en: 'Choose one favorite seed (Kindness, Honesty, Helping, or Curiosity).',
      },
      {
        ar: 'اسقِها اليوم بفعل صغير واحد لم يطلبه منك أحد.',
        en: 'Water it today with one small surprise action nobody asked you to do.',
      },
    ],
    cheerNote: {
      ar: 'أفعالك الطيبة الصغيرة تضيء البيت والمدرسة أكثر مما تتخيل!',
      en: 'Your small kind actions brighten your home and school more than you know!',
    },
    journalPrompt: {
      ar: 'ما أكثر ثلاث قيم تحب أن تكبر في حديقتك الخاصة؟',
      en: 'Which three values would you love to plant in your very own garden?',
    },
  },
  childhood: {
    chapterId: 'childhood',
    illustrationKey: 'safe_home',
    badge: { ar: 'مناخ البيت', en: 'Home Climate' },
    friendlyTitle: {
      ar: 'مناخ بيتي الدافئ والأمان اليومي',
      en: 'My Cozy Home & Everyday Safety',
    },
    storyTitle: {
      ar: 'العش الدافئ تحت الشجرة',
      en: 'The Cozy Nest Beneath the Tree',
    },
    storyBody: {
      ar: 'في أعلى الشجرة الخضراء كان هناك عشّ صغير يأوي العصافير حين تهبّ الريح. كلما سمعت العصافير صوت أمها وأبيها الهادئ، نامت مطمئنّة لتحلم بيوم لعب جديد. الأمان اليومي هو أن نجد من يسمعنا ويشجّعنا حين نحاول.',
      en: 'High in a green tree sat a cozy nest where little birds rested when the wind blew. Hearing gentle, steady voices helped them sleep calmly and dream of new adventures. Everyday safety means having someone who listens and cheers as we grow.',
    },
    storyMoral: {
      ar: 'العبرة: يستحق كل طفل أن يشعر بالأمان وأن يعبّر عن مشاعره بصوت مسموع.',
      en: 'Moral: Every child deserves to feel safe and have their feelings heard with warmth.',
    },
    missionTitle: {
      ar: 'مهمة زاوية الأمان في البيت',
      en: 'Cozy Corner Mini-Mission',
    },
    missionSteps: [
      {
        ar: 'اذكر عادة واحدة جميلة تحبها في بيتك (مثل حكاية قبل النوم أو الضحك معاً).',
        en: 'Name one cozy routine you love at home (like bedtime stories or laughing together).',
      },
      {
        ar: 'شاركها مع أحد والديك وقل له لماذا تفرحك.',
        en: 'Tell a parent or caregiver why that small moment makes you feel happy.',
      },
    ],
    cheerNote: {
      ar: 'صوتك مهمّ ومحبوب، ولك دائماً الحق في اللعب والراحة والطمأنينة!',
      en: 'Your voice matters and is loved—you always deserve safe play, rest, and kindness!',
    },
    journalPrompt: {
      ar: 'صف مكانك المفضّل الذي تشعر فيه بالهدوء والابتسامة.',
      en: 'Describe your favorite cozy place where you feel calm and smiley.',
    },
  },
  'ext-ec': {
    chapterId: 'ext-ec',
    illustrationKey: 'safe_home',
    badge: { ar: 'هدوء البيت', en: 'Calm Home' },
    friendlyTitle: {
      ar: 'قواعد البيت الواضحة والأيام الهادئة',
      en: 'Clear Rules & Calm Days at Home',
    },
    storyTitle: {
      ar: 'الجدول الواضح للعبة الحديقة',
      en: 'The Clear Map for the Park Game',
    },
    storyBody: {
      ar: 'عندما يعرف الجميع متى يبدأ اللعب ومتى يبدأ العشاء، يصبح اليوم أهدأ وأجمل للجميع. القواعد الواضحة واللطيفة تجعل القلب مرتاحاً ولا يحتاج للخوف من المفاجآت.',
      en: 'When everyone knows when playtime starts and when dinner is ready, the day feels calmer and happier. Kind, clear rules let our hearts rest without worrying about sudden surprises.',
    },
    storyMoral: {
      ar: 'العبرة: الوضوح واللطف يصنعان يوماً مطمئنّاً.',
      en: 'Moral: Clarity and kindness build peaceful days.',
    },
    missionTitle: {
      ar: 'مهمة إشارة الأمان',
      en: 'Safety-Signal Mini-Mission',
    },
    missionSteps: [
      {
        ar: 'لاحظ شيئاً واحداً واضحاً ومريحاً في روتينك اليومي.',
        en: 'Notice one steady, comforting part of your daily routine.',
      },
    ],
    cheerNote: {
      ar: 'أنت تستحق أياماً واضحة وهادئة مليئة بالابتسامات.',
      en: 'You deserve calm, clear days filled with smiles.',
    },
    journalPrompt: {
      ar: 'ما الروتين اليومي الذي يجعلك تشعر بالطمأنينة؟',
      en: 'Which daily routine makes you feel most calm and ready?',
    },
  },
  'ext-em': {
    chapterId: 'ext-em',
    illustrationKey: 'feelings_weather',
    badge: { ar: 'صوت قلبي', en: 'My Heart Voice' },
    friendlyTitle: {
      ar: 'التعبير عن حاجتي بلطف ووضوح',
      en: 'Sharing My Needs Kindly',
    },
    storyTitle: {
      ar: 'الرسالة المخبّأة في الجيب',
      en: 'The Note Inside the Pocket',
    },
    storyBody: {
      ar: 'خبّأت القطة الصغيرة رغبتها في الحضن طوال اليوم، فظنّ أصدقاؤها أنها لا تريد اللعب. وعندما قالت بصوت واضح: «أحتاج أن ألعب معكم قليلاً»، ركضوا إليها بفرح! إخبار من نحبّ بما نحتاج يقرّب القلوب.',
      en: 'A little kitten kept her wish for a hug tucked in her pocket, so friends thought she wanted to be alone. When she finally said, “I would love to play with you,” everyone cheered! Sharing what we need brings hearts closer.',
    },
    storyMoral: {
      ar: 'العبرة: من حقّي أن أقول «أحتاج مساعدة» أو «أحتاج حضناً» دون خجل.',
      en: 'Moral: It is always okay to say “I need help” or “I need a hug.”',
    },
    missionTitle: {
      ar: 'مهمة الجملة الواضحة',
      en: 'Clear-Wish Mini-Mission',
    },
    missionSteps: [
      {
        ar: 'أكمل هذه الجملة مع شخص قريب: «اليوم أشعر بـ... وأفرح لو...».',
        en: 'Finish this line with someone close: “Today I feel… and I would love…”',
      },
    ],
    cheerNote: {
      ar: 'الكلام الصادق عن مشاعرك علامة قوة وذكاء كبير!',
      en: 'Talking honestly about your feelings is a super smart strength!',
    },
    journalPrompt: {
      ar: 'ما الحاجة الصغيرة التي تفرحني حين يسمعها من حولي؟',
      en: 'What small need makes me smile when someone listens to it?',
    },
  },
};

export const CHILD_SIX_CHAPTER_MAP: Record<SixChapterNumber, string> = {
  1: 'personality',
  2: 'childhood',
  3: 'emotional-intelligence',
  4: 'attachment',
  5: 'coping',
  6: 'values',
};

export function getChildChapterPack(chapterId: string): ChildChapterStoryPack | null {
  return CHILD_CHAPTER_PACKS[chapterId] ?? null;
}

export function getChildSixChapterPack(num: SixChapterNumber): ChildChapterStoryPack {
  const id = CHILD_SIX_CHAPTER_MAP[num];
  return CHILD_CHAPTER_PACKS[id] ?? CHILD_CHAPTER_PACKS.personality;
}

export const CHILD_SEVEN_DAY_ROWS = [
  {
    day: { ar: 'اليوم 1', en: 'Day 1' },
    focus: { ar: 'الملاحظة', en: 'Notice' },
    action: {
      ar: 'لاحظ لحظة واحدة أضحكتك اليوم وقل شكراً عليها.',
      en: 'Notice one moment that made you smile today and say thanks.',
    },
  },
  {
    day: { ar: 'اليوم 2', en: 'Day 2' },
    focus: { ar: 'الاسم', en: 'Name' },
    action: {
      ar: 'قل طقس مشاعرك: «أنا أشعر بـ... الآن».',
      en: 'Say your feelings weather: “Right now I feel…”',
    },
  },
  {
    day: { ar: 'اليوم 3', en: 'Day 3' },
    focus: { ar: 'النَّفَس', en: 'Breath' },
    action: {
      ar: 'جرّب 3 أنفاس بالون هادئة قبل اللعب أو النوم.',
      en: 'Try 3 slow balloon breaths before play or bedtime.',
    },
  },
  {
    day: { ar: 'اليوم 4', en: 'Day 4' },
    focus: { ar: 'اللطف', en: 'Kindness' },
    action: {
      ar: 'قل كلمة لطيفة أو ساعد شخصاً في البيت أو المدرسة.',
      en: 'Say one kind word or help someone at home or school.',
    },
  },
  {
    day: { ar: 'اليوم 5', en: 'Day 5' },
    focus: { ar: 'الطلب', en: 'Ask' },
    action: {
      ar: 'اطلب مساعدة صغيرة دون خجل في واجب أو مهمة.',
      en: 'Ask for a small helping hand on homework or a chore.',
    },
  },
  {
    day: { ar: 'اليوم 6', en: 'Day 6' },
    focus: { ar: 'الشجاعة', en: 'Brave Step' },
    action: {
      ar: 'جرّب خطوة صغيرة مدتها 5 دقائق في شيء جديد.',
      en: 'Try a fun 5-minute step on something new.',
    },
  },
  {
    day: { ar: 'اليوم 7', en: 'Day 7' },
    focus: { ar: 'الاحتفال', en: 'Celebrate' },
    action: {
      ar: 'ابتسم لنفسك واحكِ لعائلتك عن أجمل إنجاز لك هذا الأسبوع!',
      en: 'Smile at yourself and share your favorite win from this week!',
    },
  },
] as const;
