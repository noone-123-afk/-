import type { YouthChapterModule } from '../types/platform.ts';
import { makeYouthGenderLetter } from './youthCohortModels.ts';

/**
 * Dedicated Youth Cohort (`ageCohort === 'youth'`) Chapters 5–9.
 * Every chapter contains 2 subscales × 3 items = 6 bilingual 0–4 Likert items
 * (balanced direct + reverse phrasing for pairwise consistency checking).
 */
export const YOUTH_CHAPTERS_5_TO_9: YouthChapterModule[] = [
  // ── Chapter 5: Values, Meaning & First Financial Choices ──────────────────
  {
    chapterNumber: 5,
    chapterId: 'values',
    schemaKey: 'youth_ch_5',
    badge: { ar: 'الفصل 5 · القيم والقرارات', en: 'Chapter 5 · Values & Money' },
    title: {
      ar: 'القيم الأساسية، المعنى، والقرارات المالية الأولى',
      en: 'Core Values, Meaning & First Financial Choices',
    },
    subtitle: {
      ar: 'توضيح البوصلة الشخصية وربطها بخيارات الإنفاق والادخار والمسؤولية اليومية.',
      en: 'Clarifying your personal compass and connecting it to spending, saving, and everyday choices.',
    },
    heroIllustration: 'youth_career_compass',
    exerciseIllustration: 'youth_resilience_steps',
    subscaleOrder: ['value_clarity', 'financial_priorities'],
    subscales: {
      value_clarity: {
        id: 'value_clarity',
        label: { ar: 'وضوح القيم والمعنى', en: 'Value Clarity & Meaning' },
        description: { ar: 'اتساق القرارات اليومية مع المبادئ الشخصية لا ضغوط المظاهر.', en: 'Aligning daily choices with personal values rather than external pressure.' },
        highNote: { ar: 'بوصلتك واضحة وتمنح قراراتك ثباتاً وهدوءاً.', en: 'Clear inner values give your decisions calm steadiness.' },
        moderateNote: { ar: 'وضوح متنامٍ؛ تحديد 3 قيم عليا يسهّل المفاضلة بين الخيارات.', en: 'Growing clarity—picking 3 core values simplifies tough trade-offs.' },
        lowNote: { ar: 'ابدأ بسؤال بسيط: ما الذي يشبهني حقاً حين يغيب الضغط؟', en: 'Start gently: what feels authentic when pressure steps aside?' },
      },
      financial_priorities: {
        id: 'financial_priorities',
        label: { ar: 'الوعي المالي وترتيب الأولويات', en: 'Financial Awareness & Priorities' },
        description: { ar: 'تنظيم الدخل والمصروف والحد من الشراء الاندفاعي.', en: 'Stewarding income and trimming impulsive spending calmly.' },
        highNote: { ar: 'انضباط مالي مبكر يحمي حريتك وراحة بالك.', en: 'Early financial calm protects freedom and peace of mind.' },
        moderateNote: { ar: 'أساس جيد؛ مراجعة شهرية مدتها 15 دقيقة تكشف التسربات الصغيرة.', en: 'Solid base—a 15-minute monthly check spots silent leaks.' },
        lowNote: { ar: 'لا تقلق؛ ابدأ بتتبع مصروف أسبوع واحد وادخار مبلغ رمزي ثابت.', en: 'Start small: track one week and save one modest fixed amount.' },
      },
    },
    questions: [
      { id: 'Y5-01', subscaleId: 'value_clarity', reverse: false, situationTag: { ar: 'اتساق القرار', en: 'Value Alignment' }, text: { ar: 'أختار أهدافي الكبرى بما يناسب قيمي الحقيقية لا لمجرّد إبهار الآخرين.', en: 'I choose major goals based on my real values rather than impressing others.' }, eduComment: { high: { ar: 'اتساق داخلي يصنع رضا عميقاً ومستداماً.', en: 'Inner alignment fosters lasting satisfaction.' }, moderate: { ar: 'توازن جيد؛ راجع الدافع قبل القرارات الكبيرة.', en: 'Good balance—check your motive before big commitments.' }, low: { ar: 'الأهداف المستعارة ترهق سريعاً؛ استمع لصوتك الشخصي.', en: 'Borrowed goals drain fast—listen to your own compass.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y5-02', subscaleId: 'value_clarity', reverse: true, situationTag: { ar: 'قرارات تحت الضغط', en: 'Pressure-Driven Choices' }, text: { ar: 'أشعر غالباً بأنني أسير وراء مسار رسمه الآخرون دون أن أسأل نفسي إن كان يناسبني.', en: 'I often follow a path others scripted without checking if it fits me.' }, eduComment: { high: { ar: 'استقلالية واعية تحترم ذاتك ومحيطك معاً.', en: 'Grounded autonomy honoring both self and context.' }, moderate: { ar: 'تمهل أحياناً لفحص ما يمثّلك فعلاً.', en: 'Pause occasionally to check what genuinely fits.' }, low: { ar: 'ابدأ بخيار واحد أسبوعياً يعكس اهتمامك الحقيقي.', en: 'Choose one weekly action reflecting your authentic interest.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y5-03', subscaleId: 'value_clarity', reverse: false, situationTag: { ar: 'الأثر الإيجابي', en: 'Meaningful Contribution' }, text: { ar: 'يمنحني شعوري بأن جهدي يفيد شخصاً أو مجتمعاً دافعاً صحياً للاستمرار.', en: 'Knowing my effort contributes something useful gives me healthy motivation.' }, eduComment: { high: { ar: 'إحساس المعنى يحميك من الملل والفتور.', en: 'Purpose shields you against apathy and drift.' }, moderate: { ar: 'اربط مهامك الروتينية بأثرها الحقيقي.', en: 'Connect routine tasks to their human impact.' }, low: { ar: 'فعل نافع صغير أسبوعياً يوقظ الإحساس بالمعنى.', en: 'One small helpful act weekly sparks fresh meaning.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y5-04', subscaleId: 'financial_priorities', reverse: false, situationTag: { ar: 'الميزانية البسيطة', en: 'Simple Budgeting' }, text: { ar: 'أعرف تقريباً أين يذهب معظم مصروفي الشهري وأخصص جزءاً للاحتياط.', en: 'I roughly know where my monthly spending goes and set aside a buffer.' }, eduComment: { high: { ar: 'عادة ذهبية تمنحك أماناً واستقلالاً مبكراً.', en: 'Golden habit building early independence and safety.' }, moderate: { ar: 'خطوة ممتازة؛ قسّم مصروفك لثلاث فئات بسيطة فقط.', en: 'Great—keep just three simple budget buckets.' }, low: { ar: 'الوعي يبدأ برصد الأرقام بهدوء بلا لوم.', en: 'Clarity starts with calmly noticing numbers.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y5-05', subscaleId: 'financial_priorities', reverse: true, situationTag: { ar: 'الشراء الاندفاعي', en: 'Impulse Spending' }, text: { ar: 'أشتري أشياء لا أحتاجها غالباً لتخفيف الملل أو لمجاراة العروض والموضة الرقمية.', en: 'I often buy non-essentials to ease boredom or chase online trends.' }, eduComment: { high: { ar: 'وعي شرائي ممتاز يحمي ميزانيتك.', en: 'Sharp spending discipline protecting your budget.' }, moderate: { ar: 'قاعدة انتظار 48 ساعة تقلّل المشتريات العابرة.', en: 'A 48-hour wait cuts fleeting impulse buys.' }, low: { ar: 'اربط الشراء بسؤال: هل سأستعمله فعلاً بعد شهر؟', en: 'Ask: will I genuinely use this a month from now?' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y5-06', subscaleId: 'financial_priorities', reverse: false, situationTag: { ar: 'الالتزامات المستقبلية', en: 'Long-Term Choices' }, text: { ar: 'أفكر في الأثر البعيد قبل الدخول في التزامات مالية أو أقساط متكررة.', en: 'I weigh long-term impact before taking on recurring financial commitments.' }, eduComment: { high: { ar: 'حكمة مالية واقعية تقي من الضغوط.', en: 'Practical foresight preventing avoidable financial strain.' }, moderate: { ar: 'راجع ميزانيتك قبل كل التزام شهري جديد.', en: 'Check your monthly cushion before any new subscription.' }, low: { ar: 'جرّب تأجيل القرارات المالية غير العاجلة أسبوعاً كاملاً.', en: 'Sleep on non-urgent money commitments for a week.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
    ],
    evaluation: {
      high: { headline: { ar: 'بوصلة قيمية ومالية متزنة', en: 'Steady Value & Financial Compass' }, body: { ar: 'تتخذ قرارات واعية تشبهك وتحمي مستقبلك بهدوء.', en: 'You make grounded choices aligned with your values and stability.' } },
      moderate: { headline: { ar: 'وعي جيد ينضج بالمراجعة الشهرية', en: 'Good Clarity Sharpened Monthly' }, body: { ar: 'اتجاهك واضح؛ جلسة مراجعة شهرية قصيرة تزيد ثباتك.', en: 'Clear trajectory; one short monthly check-in anchors it.' } },
      low: { headline: { ar: 'فرصة لتبسيط الأولويات والإنفاق', en: 'Space to Simplify Priorities' }, body: { ar: 'اكتب 3 قيم عليا وتتبع مصروفك لأسبوع واحد كنقطة بداية.', en: 'Write 3 top values and track one week of spending to start.' } },
      unanswered: { headline: { ar: 'الفصل 5 بانتظار إجاباتك', en: 'Chapter 5 Pending' }, body: { ar: 'أجب عن الأسئلة الستة لتقييم قيمك وأولوياتك المالية.', en: 'Answer the 6 items to review values and money priorities.' } },
    },
    openingThought: { ar: 'ميزانيتك وتقويمك يكشفان قيمك الحقيقية بوضوح.', en: 'Your calendar and budget quietly reveal what you truly value.' },
    openingLetter: (displayName, sex) => makeYouthGenderLetter({
      female: { ar: 'عزيزتي{name}، يساعدكِ هذا الفصل على ربط قيمكِ الداخلية بقراراتكِ اليومية والمالية الأولى بثبات.', en: 'Dear{name}, this chapter connects inner values to everyday and early financial decisions.' },
      male: { ar: 'عزيزي{name}، يساعدكَ هذا الفصل على ربط قيمكَ الداخلية بقراراتكَ اليومية والمالية الأولى بثبات.', en: 'Dear{name}, this chapter connects inner values to everyday and early financial decisions.' },
      neutral: { ar: 'مرحباً{name}، يساعد هذا الفصل على ربط القيم الداخلية بالقرارات اليومية والمالية الأولى.', en: 'Hello{name}, this chapter links inner values to daily and early financial choices.' },
    }, displayName, sex),
    guidanceTalk: { ar: 'القرار المالي الهادف يمنحك طمأنينة طويلة الأمد تفوق متعة اللحظة.', en: 'Thoughtful financial choices deliver peace that outlasts impulse.' },
    companionLetter: (displayName, sex) => makeYouthGenderLetter({
      female: { ar: 'مرافقة{name}: اختياركِ الواعي اليوم يصنع حريتكِ غداً.', en: 'Note{name}: steady choices today build tomorrow’s freedom.' },
      male: { ar: 'مرافقة{name}: اختياركَ الواعي اليوم يصنع حريتكَ غداً.', en: 'Note{name}: steady choices today build tomorrow’s freedom.' },
      neutral: { ar: 'مرافقة{name}: الاختيار الواعي اليوم يصنع حرية الغد.', en: 'Note{name}: steady choices today build tomorrow’s freedom.' },
    }, displayName, sex),
    gentleDialogue: [
      { speaker: { ar: 'الاندفاع', en: 'Impulse' }, line: { ar: 'الجميع يشتري هذا العرض الآن.', en: 'Everyone is buying this deal right now.' } },
      { speaker: { ar: 'الحكمة', en: 'Clarity' }, line: { ar: 'الادخار الصغير يشتري لي راحة بال لا عرض مؤقت.', en: 'Small savings buy peace of mind, not fleeting hype.' } },
    ],
    exercises: [
      { id: 'y5-ex-1', illustrationKey: 'youth_career_compass', title: { ar: 'مصفوفة القيم الثلاث', en: 'Top-3 Values Check' }, duration: { ar: '6 دقائق', en: '6 mins' }, goal: { ar: 'تثبيت معيار واضح للقرارات.', en: 'Anchor a clear decision filter.' }, steps: [{ ar: 'اختر 3 قيم لا تقبل المساومة.', en: 'Pick 3 non-negotiable values.' }, { ar: 'قارن قرارك الحالي بها.', en: 'Check your current decision against them.' }], writePrompt: { ar: 'ما القيم الثلاث التي توجه اختياراتي؟', en: 'Which 3 values guide my choices?' } },
      { id: 'y5-ex-2', illustrationKey: 'youth_resilience_steps', title: { ar: 'قاعدة 48 ساعة للإنفاق', en: '48-Hour Money Pause' }, duration: { ar: '48 ساعة', en: '48 hrs' }, goal: { ar: 'تقليل الإنفاق العاطفي.', en: 'Reduce emotional impulse spending.' }, steps: [{ ar: 'أضف أي شراء غير أساسي لقائمة انتظار.', en: 'Place non-essentials on a wait list.' }, { ar: 'راجعه بعد يومين بذهن هادئ.', en: 'Revisit two days later calmly.' }], writePrompt: { ar: 'كم وفّر لي التمهّل هذا الشهر؟', en: 'How much did pausing save me this month?' } },
    ],
    tips: [{ ar: 'ابدأ بادخار نسبة صغيرة ثابتة فور استلام الدخل لا مما يتبقى.', en: 'Set aside a small fixed buffer first, not just leftovers.' }],
    story: { title: { ar: 'البذور والموسم', en: 'Seeds and Seasons' }, body: { ar: 'الحفاظ على جزء من البذور بعد الحصاد هو ما يضمن موسم الخير القادم.', en: 'Saving a portion of seeds ensures next season’s harvest.' }, moral: { ar: 'الأمان المالي يُبنى بالعادات الصغيرة.', en: 'Financial safety grows from tiny habits.' } },
    motivationalThoughts: [{ ar: 'وضوح القيم يختصر الحيرة في القرارات الصعبة.', en: 'Clear values shorten hesitation on hard calls.' }],
  },

  // ── Chapter 6: Childhood Origins Through Youth Eyes ───────────────────────
  {
    chapterNumber: 6,
    chapterId: 'childhood',
    schemaKey: 'youth_ch_6',
    badge: { ar: 'الفصل 6 · جذور الأمان', en: 'Chapter 6 · Early Origins' },
    title: { ar: 'جذور الأمان الأولى بوعي الشاب', en: 'Early Safety Roots Through Youth Eyes' },
    subtitle: { ar: 'تأمل متوازن للبيئة الأولى وتفريق مسؤولية الماضي عن اختيارات الحاضر.', en: 'Balanced reflection on early roots, separating past patterns from present choices.' },
    heroIllustration: 'youth_boundaries_balance',
    exerciseIllustration: 'youth_boundaries_balance',
    subscaleOrder: ['early_safety_reflection', 'family_differentiation'],
    subscales: {
      early_safety_reflection: { id: 'early_safety_reflection', label: { ar: 'تأمل الأمان المبكر', en: 'Early Safety Reflection' }, description: { ar: 'رؤية سنوات النشأة بتوازن دون جلد الذات أو التعميم.', en: 'Seeing early years with nuance rather than blame or rigid labels.' }, highNote: { ar: 'تقرأ جذورك بوعي ناضج يتيح الاحتفاظ بما ينفعك وتطوير الباقي.', en: 'Mature perspective lets you keep what nourishes and reshape the rest.' }, moderateNote: { ar: 'قراءة متزنة تتضّح أكثر مع التأمل الهادئ.', en: 'Balanced reading deepening through calm reflection.' }, lowNote: { ar: 'مهما كانت البداية، يمكنك اليوم بناء بيئة أمان جديدة لنفسك.', en: 'Regardless of early roots, you can cultivate steady safety today.' } },
      family_differentiation: { id: 'family_differentiation', label: { ar: 'الاستقلال العاطفي عن الأسرة', en: 'Healthy Family Differentiation' }, description: { ar: 'الموازنة بين احترام الأسرة وامتلاك صوت مستقل.', en: 'Balancing family respect with owning your adult voice.' }, highNote: { ar: 'تجمع ببراعة بين البر والاحترام واستقلالية قرارك.', en: 'Warm respect alongside calm personal autonomy.' }, moderateNote: { ar: 'يتضح توازنك تدريجياً؛ الحوار الهادئ يقلّل الصدام.', en: 'Balance evolving steadily; calm talks soften friction.' }, lowNote: { ar: 'الاختلاف في الرأي مع الأسرة لا يعني العقوق أو القطيعة.', en: 'Differing calmly from family does not mean disrespect.' } },
    },
    questions: [
      { id: 'Y6-01', subscaleId: 'early_safety_reflection', reverse: false, situationTag: { ar: 'نظرة متوازنة', en: 'Nuanced View' }, text: { ar: 'أستطيع أن أرى في سنوات نشأتي نقاط قوة ودروساً معاً دون أبيض أو أسود.', en: 'I can see both strengths and lessons in my upbringing without all-or-nothing labels.' }, eduComment: { high: { ar: 'نضج وجداني عالٍ يحرّرك من الاستياء المزمن.', en: 'High emotional maturity freeing you from chronic resentment.' }, moderate: { ar: 'قراءة واقعية متزنة.', en: 'Grounded, realistic view.' }, low: { ar: 'تذكّر: أغلب البيوت مزيج من الدعم والنقص البشري.', en: 'Most homes hold a mix of care and human limits.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y6-02', subscaleId: 'early_safety_reflection', reverse: true, situationTag: { ar: 'الارتهان للماضي', en: 'Past Determinism' }, text: { ar: 'أشعر أن ما مررت به صغيراً يحدد قدراتي بشكل نهائي لا يمكن تغييره.', en: 'I feel my early experiences permanently limit what I can become.' }, eduComment: { high: { ar: 'إيمان واقعي بقدرتك على النمو والتعديل.', en: 'Realistic belief in your capacity to grow.' }, moderate: { ar: 'الماضي يشرح البدايات لكنه لا يكتب النهايات.', en: 'The past explains beginnings, not endings.' }, low: { ar: 'الوعي الحالي يمنحك فرصة حقيقية لإعادة بناء عاداتك.', en: 'Today’s awareness gives you real freedom to rebuild habits.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y6-03', subscaleId: 'early_safety_reflection', reverse: false, situationTag: { ar: 'الوعي بالأنماط', en: 'Spotting Patterns' }, text: { ar: 'ألاحظ أحياناً كيف تنعكس عادات أسرتي على ردود فعلي الحالية وأتعامل معها بوعي.', en: 'I notice when family habits echo in my reactions and respond thoughtfully.' }, eduComment: { high: { ar: 'رؤية عميقة تحمي علاقاتك الجديدة.', en: 'Deep awareness protects your future bonds.' }, moderate: { ar: 'مجرد الملاحظة يفتح باب الاختيار المختلف.', en: 'Simply noticing opens room to choose differently.' }, low: { ar: 'خذ دقيقة عند أي رد فعل مبالغ فيه واسأل: لمن يشبه هذا الأسلوب؟', en: 'Pause on strong reactions and notice familiar patterns.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y6-04', subscaleId: 'family_differentiation', reverse: false, situationTag: { ar: 'الاحترام مع الاستقلال', en: 'Respect & Autonomy' }, text: { ar: 'يمكنني احترام رأي أسرتي حتى عندما أختار مساراً دراسياً أو عملياً مختلفاً.', en: 'I can respect my family’s view even while choosing a different path.' }, eduComment: { high: { ar: 'استقلالية راقية تصون الودّ وتبني الهوية.', en: 'Graceful autonomy preserving warmth and identity.' }, moderate: { ar: 'التدرج في توضيح خياراتك يطمئن الأسرة.', en: 'Sharing your plan gradually builds family reassurance.' }, low: { ar: 'الوضوح الهادئ أفضل من الصدام أو الكتمان.', en: 'Calm honesty beats conflict or silent compliance.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y6-05', subscaleId: 'family_differentiation', reverse: true, situationTag: { ar: 'ذنب الاستقلال', en: 'Autonomy Guilt' }, text: { ar: 'أشعر بذنب مفرط إذا خالفت توقعات أسرتي في قرار يخص مستقبلي.', en: 'I feel overwhelming guilt whenever a life choice differs from family expectations.' }, eduComment: { high: { ar: 'توازن صحي بين المودة والمسؤولية عن حياتك.', en: 'Healthy balance between care and self-ownership.' }, moderate: { ar: 'خفف التوتر بطمأنة أسرتك دون إلغاء رأيك.', en: 'Reassure loved ones without erasing your voice.' }, low: { ar: 'تقدير الأسرة لا يلغي حقك في بناء تجربة حياتك الخاصة.', en: 'Respecting family does not erase your right to build your path.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y6-06', subscaleId: 'family_differentiation', reverse: false, situationTag: { ar: 'حوار هادئ مع الأسرة', en: 'Calm Family Dialogue' }, text: { ar: 'أستطيع مشاركة مشاعري مع أحد أفراد أسرتي بهدوء عند حدوث سوء فهم.', en: 'I can talk calmly with a family member when a misunderstanding arises.' }, eduComment: { high: { ar: 'مهارة تواصل تحفظ متانة الجسور الأسرية.', en: 'Communication strength keeping family bridges steady.' }, moderate: { ar: 'جيد؛ اختيار وقت هادئ ينجح نصف الحوار.', en: 'Picking a calm time wins half the conversation.' }, low: { ar: 'رسالة قصيرة مهذبة قد تفتح باباً يغلق أمام النقاش الساخن.', en: 'A brief kind note opens doors that heated talks close.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
    ],
    evaluation: {
      high: { headline: { ar: 'وعي ناضج بالجذور واستقلال راقٍ', en: 'Mature Roots & Graceful Autonomy' }, body: { ar: 'تستفيد من خبرة النشأة دون أن تبقى سجين توقعاتها.', en: 'You honor your roots while owning your present path.' } },
      moderate: { headline: { ar: 'توازن متنامٍ بين الود والاستقلال', en: 'Growing Balance of Warmth & Autonomy' }, body: { ar: 'تقدّمك واضح؛ الحوار الهادئ يقلّص سوء الفهم تدريجياً.', en: 'Steady growth—calm dialogue eases misunderstandings.' } },
      low: { headline: { ar: 'بداية لطيفة لبناء صوتك المستقل', en: 'Gentle Start Toward Your Own Voice' }, body: { ar: 'تذكّر أن التفهّم والاحترام لا يعنيان التنازل التام عن خياراتك.', en: 'Respect never requires surrendering your whole direction.' } },
      unanswered: { headline: { ar: 'الفصل 6 بانتظار إجاباتك', en: 'Chapter 6 Pending' }, body: { ar: 'أكمل الأسئلة الستة لتأمل جذور الأمان والاستقلال الأسري.', en: 'Complete the 6 items to reflect on roots and differentiation.' } },
    },
    openingThought: { ar: 'الماضي يشرح بداياتك؛ لكن اختياراتك اليوم ترسم اتجاهك.', en: 'Your past explains your starting line; today’s choices chart your direction.' },
    openingLetter: (displayName, sex) => makeYouthGenderLetter({
      female: { ar: 'عزيزتي{name}، يدعوكِ هذا الفصل لإعادة قراءة سنوات البداية باحترام وهدوء دون لوم الأسرة أو النفس.', en: 'Dear{name}, this chapter invites a calm, respectful look at your early years without blame.' },
      male: { ar: 'عزيزي{name}، يدعوكَ هذا الفصل لإعادة قراءة سنوات البداية باحترام وهدوء دون لوم الأسرة أو النفس.', en: 'Dear{name}, this chapter invites a calm, respectful look at your early years without blame.' },
      neutral: { ar: 'مرحباً{name}، يدعو هذا الفصل لإعادة قراءة سنوات البداية باحترام وهدوء دون لوم.', en: 'Hello{name}, this chapter invites a calm, respectful look at early years without blame.' },
    }, displayName, sex),
    guidanceTalk: { ar: 'يمكنك حمل الامتنان لما أعطوك إياه، واختيار تعديل ما لم يعد يناسبك.', en: 'You can carry gratitude for what helped while gently updating what no longer fits.' },
    companionLetter: (displayName, sex) => makeYouthGenderLetter({
      female: { ar: 'مرافقة{name}: جذوركِ تمنحكِ فهماً لا قيداً.', en: 'Note{name}: your roots offer insight, never chains.' },
      male: { ar: 'مرافقة{name}: جذوركَ تمنحكَ فهماً لا قيداً.', en: 'Note{name}: your roots offer insight, never chains.' },
      neutral: { ar: 'مرافقة{name}: الجذور تمنح فهماً لا قيداً.', en: 'Note{name}: roots offer insight, never chains.' },
    }, displayName, sex),
    gentleDialogue: [
      { speaker: { ar: 'التوقّع الخارجي', en: 'Expectation' }, line: { ar: 'لا بد أن تختار كما اعتدنا دائماً.', en: 'Choose the exact path we always expected.' } },
      { speaker: { ar: 'البر الواعي', en: 'Respectful Voice' }, line: { ar: 'أقدّر خوفكم عليّ، وسأختار ما يناسب قدراتي.', en: 'I value your care, and I will choose what fits my strengths.' } },
    ],
    exercises: [
      { id: 'y6-ex-1', illustrationKey: 'youth_boundaries_balance', title: { ar: 'ما أحتفظ به وما أطوّره', en: 'Keep & Update List' }, duration: { ar: '6 دقائق', en: '6 mins' }, goal: { ar: 'تمييز الإرث النافع عن العادات المرهقة.', en: 'Sort helpful traditions from limiting habits.' }, steps: [{ ar: 'اكتب قيمتين جميلتين اكتسبتهما من أسرتك.', en: 'Write two strengths learned from family.' }, { ar: 'اكتب عادة واحدة تريد تحديثها بهدوء.', en: 'Write one habit to update calmly.' }], writePrompt: { ar: 'ما العادة الجديدة التي تمنحني طمأنينة أكبر؟', en: 'Which new habit gives me steadier peace?' } },
      { id: 'y6-ex-2', illustrationKey: 'youth_career_compass', title: { ar: 'رسالة طمأنة مهذّبة', en: 'Calm Reassurance Note' }, duration: { ar: '5 دقائق', en: '5 mins' }, goal: { ar: 'خفض التوتر عند اختلاف الرأي.', en: 'Lower friction around differing plans.' }, steps: [{ ar: 'صغ جملة تقدير قصيرة.', en: 'Open with one brief line of gratitude.' }, { ar: 'اعرض خطوتك القادمة بوضوح وهدوء.', en: 'State your next step plainly and calmly.' }], writePrompt: { ar: 'كيف أشارك خياري بثقة وهدوء؟', en: 'How can I share my choice with calm confidence?' } },
    ],
    tips: [{ ar: 'أشرك أسرتك بالنتائج العملية الصغيرة تدريجياً بدلاً من الجدالات الطويلة.', en: 'Share steady small results rather than endless debates.' }],
    story: { title: { ar: 'حقيبة السفر', en: 'The Travel Bag' }, body: { ar: 'قبل الرحلة الجديدة تفرز حقيبتك؛ تحتفظ بما ينفعك وتترك ما أثقل كتفيك.', en: 'Before a new journey, you sort your bag—keeping what serves you and setting down extra weight.' }, moral: { ar: 'الوعي يختار ما يُكمل به الطريق.', en: 'Awareness chooses what travels forward.' } },
    motivationalThoughts: [{ ar: 'النضج أن تبقى محباً ومستقلاً معاً.', en: 'Maturity is staying both loving and independent.' }],
  },

  // ── Chapter 7: Identity & Digital Comparison ──────────────────────────────
  {
    chapterNumber: 7,
    chapterId: 'adolescence',
    schemaKey: 'youth_ch_7',
    badge: { ar: 'الفصل 7 · الهوية والبيئة الرقمية', en: 'Chapter 7 · Identity & Digital Life' },
    title: { ar: 'تشكّل الهوية والمقارنة الرقمية', en: 'Identity Clarity & Digital Balance' },
    subtitle: { ar: 'بناء صورة ذاتية متماسكة بعيداً عن ضجيج المنصات ومقارنة المسارات.', en: 'Shaping steady self-worth beyond curated feeds and timeline comparisons.' },
    heroIllustration: 'youth_digital_safety',
    exerciseIllustration: 'youth_boundaries_balance',
    subscaleOrder: ['identity_stability', 'digital_balance'],
    subscales: {
      identity_stability: { id: 'identity_stability', label: { ar: 'ثبات الهوية والقيمة الذاتية', en: 'Identity & Self-Worth Stability' }, description: { ar: 'القدرة على قبول الذات بإيقاعها الخاص دون تبعية لمدح الآخرين.', en: 'Accepting your own pace without depending on constant external approval.' }, highNote: { ar: 'ثباتك الداخلي يقلّل اضطراب المقارنة ويزيد ثقتك الهادئة.', en: 'Steady worth lowers comparison noise and boosts calm confidence.' }, moderateNote: { ar: 'وعي متوازن؛ ذكّر نفسك بأن لكل إنسان توقيته.', en: 'Balanced—remember every life unfolds on its own timeline.' }, lowNote: { ar: 'قيمتك أعمق من إنجاز عابر أو صورة رقمية مثالية.', en: 'Your worth runs far deeper than snapshots or milestones.' } },
      digital_balance: { id: 'digital_balance', label: { ar: 'الوعي والاتزان الرقمي', en: 'Digital Balance & Boundaries' }, description: { ar: 'إدارة وقت الشاشة والحسابات التي تغذي القلق أو المقارنة.', en: 'Curating screen time and feeds that trigger anxiety or comparison.' }, highNote: { ar: 'علاقة واعية بالتقنية تحافظ على تركيزك ومزاجك.', en: 'Mindful tech habits protect focus and mood.' }, moderateNote: { ar: 'كتم بعض الحسابات المرهقة يحدث فرقاً فورياً.', en: 'Muting draining accounts helps right away.' }, lowNote: { ar: 'جرّب يوماً واحداً بتقليص التصفح العشوائي إلى النصف.', en: 'Try cutting aimless scrolling in half for one day.' } },
    },
    questions: [
      { id: 'Y7-01', subscaleId: 'identity_stability', reverse: false, situationTag: { ar: 'إيقاعي الخاص', en: 'Own Timeline' }, text: { ar: 'أقبل أن مسار نجاحي له توقيت مختلف عن أقراني ولا يعني ذلك أنني متأخر.', en: 'I accept my growth has its own timeline without treating difference as being behind.' }, eduComment: { high: { ar: 'نضج مريح يخفض سباق المقارنة المرهق.', en: 'Freeing perspective that silences the comparison race.' }, moderate: { ar: 'تذكير أسبوعي بهذه الحقيقة يعيد التوازن.', en: 'A weekly reminder keeps perspective steady.' }, low: { ar: 'السباق الحقيقي مع نسختك بالأمس لا مع منشورات الغير.', en: 'Your real benchmark is yesterday’s self, not someone’s highlight reel.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y7-02', subscaleId: 'identity_stability', reverse: true, situationTag: { ar: 'تبعية التقييم', en: 'Approval Dependence' }, text: { ar: 'يتأثر مزاجي بقوة بعدد الإعجابات أو تعليقات الآخرين حولي.', en: 'My mood swings heavily based on likes, validation, or external remarks.' }, eduComment: { high: { ar: 'ثبات داخلي لا تهزه المؤشرات العابرة.', en: 'Grounded worth unshaken by fleeting metrics.' }, moderate: { ar: 'حاول استعادة التقييم من واقعك اليومي لا من الشاشات.', en: 'Re-anchor self-view in offline reality.' }, low: { ar: 'القيمة الحقيقية لا تقيسها الخوارزميات.', en: 'Algorithms never measure human worth.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y7-03', subscaleId: 'identity_stability', reverse: false, situationTag: { ar: 'الانتماء دون ذوبان', en: 'Belonging Safely' }, text: { ar: 'يمكنني الاندماج في مجموعات الأصدقاء مع الاحتفاظ بمبادئي الخاصة.', en: 'I can belong in peer circles without losing my own principles.' }, eduComment: { high: { ar: 'توازن رائع بين الانتماء والفرادة.', en: 'Healthy balance between belonging and individuality.' }, moderate: { ar: 'مستوى طيب يتعزز كلما اخترت بيئة تشبهك.', en: 'Strengthens naturally in spaces aligned with you.' }, low: { ar: 'الصداقة الحقيقية لا تشترط أن تتخلى عن نفسك.', en: 'Real friendship never asks you to erase yourself.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y7-04', subscaleId: 'digital_balance', reverse: false, situationTag: { ar: 'تنقية المحتوى', en: 'Curating Feeds' }, text: { ar: 'ألغي متابعة أو أكتم الحسابات التي تثير القلق والمقارنة السلبية في نفسي.', en: 'I mute or unfollow accounts that trigger anxiety or negative comparison.' }, eduComment: { high: { ar: 'حماية ذكية لبيئتك الذهنية اليومية.', en: 'Smart hygiene safeguarding daily headspace.' }, moderate: { ar: 'مراجعة 5 حسابات اليوم تحسّن مزاجك فوراً.', en: 'Pruning 5 accounts today lifts your mood fast.' }, low: { ar: 'ما تتابعه يومياً يشكّل نظرتك لنفسك؛ اختره بعناية.', en: 'Daily feeds shape self-talk—curate them intentionally.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y7-05', subscaleId: 'digital_balance', reverse: true, situationTag: { ar: 'المقارنة المسائية', en: 'Late-Night Scrolling' }, text: { ar: 'أقارن نفسي بحياة الآخرين على المنصات قبل النوم ثم أشعر بالتقصير أو الحزن.', en: 'I compare my life to online feeds before bed and feel discouraged or behind.' }, eduComment: { high: { ar: 'وعي ممتاز يحمي هدوء مسائك ونومك.', en: 'Protective awareness guarding sleep and peace.' }, moderate: { ar: 'إبعاد الهاتف 30 دقيقة قبل النوم يخفف المقارنة.', en: 'Parking your phone 30 minutes before bed helps.' }, low: { ar: 'الصورة الرقمية لقطة منتقاة من عشرين؛ لا تقارن كواليسك بلقطات غيرك.', en: 'Never compare your full behind-the-scenes to edited snapshots.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y7-06', subscaleId: 'digital_balance', reverse: false, situationTag: { ar: 'تركيز بلا تشتّت', en: 'Focused Time' }, text: { ar: 'أضع هاتفي بعيداً عندما أحتاج لتركيز حقيقي أو جلسة إنسانية حقيقية.', en: 'I put my phone away during deep focus or real-life conversations.' }, eduComment: { high: { ar: 'حضور ذهني نادر في زمن التشتت.', en: 'Rare presence in an age of constant alerts.' }, moderate: { ar: 'وضع «عدم الإزعاج» ساعة يومياً مفيد جداً.', en: 'One Do-Not-Disturb hour daily works wonders.' }, low: { ar: 'ابدأ بوضع الهاتف في غرفة أخرى أثناء مهمة واحدة.', en: 'Leave your phone in another room for one task.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
    ],
    evaluation: {
      high: { headline: { ar: 'هوية متزنة وبيئة رقمية صحية', en: 'Grounded Identity & Digital Balance' }, body: { ar: 'تمتلك حصانة جيدة ضد المقارنة وضجيج المنصات.', en: 'Strong resilience against comparison and digital noise.' } },
      moderate: { headline: { ar: 'اتزان قيد التعزيز البسيط', en: 'Balance Growing with Simple Hygiene' }, body: { ar: 'خطوات تنقية المحتوى وتحجيم الشاشة ليلاً ستمنحك صفاءً أكبر.', en: 'Feed cleanup and bedtime phone breaks bring instant clarity.' } },
      low: { headline: { ar: 'حان وقت تنقية الشاشة وحماية الهوية', en: 'Time to Clear Noise & Protect Worth' }, body: { ar: 'اكتم 5 حسابات مثيرة للقلق وركّز على واقعك المباشر أسبوعاً.', en: 'Mute 5 draining accounts and re-anchor offline for a week.' } },
      unanswered: { headline: { ar: 'الفصل 7 بانتظار إجاباتك', en: 'Chapter 7 Pending' }, body: { ar: 'أكمل الأسئلة الستة لتقييم هويتك وتوازنك الرقمي.', en: 'Complete the 6 items to review identity and digital balance.' } },
    },
    openingThought: { ar: 'لا تقارن بدايتك الحقيقية بلقطة منتقاة من وسط طريق غيرك.', en: 'Never compare your honest beginning to someone’s edited highlight.' },
    openingLetter: (displayName, sex) => makeYouthGenderLetter({
      female: { ar: 'عزيزتي{name}، يرشدكِ هذا الفصل لحماية هويتكِ ومزاجكِ من ضغوط المقارنة الرقمية المتسارعة.', en: 'Dear{name}, this chapter helps protect your identity and calm from rapid online comparison.' },
      male: { ar: 'عزيزي{name}، يرشدكَ هذا الفصل لحماية هويتكَ ومزاجكَ من ضغوط المقارنة الرقمية المتسارعة.', en: 'Dear{name}, this chapter helps protect your identity and calm from rapid online comparison.' },
      neutral: { ar: 'مرحباً{name}، يرشد هذا الفصل لحماية الهوية والمزاج من ضغوط المقارنة الرقمية.', en: 'Hello{name}, this chapter protects identity and calm from digital comparison.' },
    }, displayName, sex),
    guidanceTalk: { ar: 'الهوية الصلبة تنمو في التجربة الواقعية أكثر مما تنمو أمام الشاشة.', en: 'Real identity grows far more offline than inside a glowing feed.' },
    companionLetter: (displayName, sex) => makeYouthGenderLetter({
      female: { ar: 'مرافقة{name}: حضوركِ الحقيقي أكبر بكثير من أي رقم على الشاشة.', en: 'Note{name}: your real presence outweighs any screen metric.' },
      male: { ar: 'مرافقة{name}: حضوركَ الحقيقي أكبر بكثير من أي رقم على الشاشة.', en: 'Note{name}: your real presence outweighs any screen metric.' },
      neutral: { ar: 'مرافقة{name}: الحضور الحقيقي أكبر من أي رقم على الشاشة.', en: 'Note{name}: real presence outweighs any screen metric.' },
    }, displayName, sex),
    gentleDialogue: [
      { speaker: { ar: 'المقارنة', en: 'Comparison' }, line: { ar: 'انظر كم سبقني الآخرون!', en: 'Look how far ahead everyone else is!' } },
      { speaker: { ar: 'الاتزان', en: 'Balance' }, line: { ar: 'أمامي مساري وتوقيتي، وأنا أتقدّم بثبات.', en: 'I have my own lane and timeline—and I am moving.' } },
    ],
    exercises: [
      { id: 'y7-ex-1', illustrationKey: 'youth_digital_safety', title: { ar: 'تنظيف رقمي لمدة 5 دقائق', en: '5-Minute Feed Reset' }, duration: { ar: '5 دقائق', en: '5 mins' }, goal: { ar: 'تقليل محفزات المقارنة السلبية.', en: 'Cut negative comparison triggers.' }, steps: [{ ar: 'افتح قائمة المتابعة.', en: 'Open your following list.' }, { ar: 'اكتم 5 حسابات تسبب لك قلقاً أو ضغطاً.', en: 'Mute 5 accounts that spark tension.' }], writePrompt: { ar: 'ما الشعور الذي تغيّر بعد التنقية؟', en: 'What shifted in my mood after clearing noise?' } },
      { id: 'y7-ex-2', illustrationKey: 'youth_boundaries_balance', title: { ar: 'ساعة المساء الهادئة', en: 'Screen-Free Wind-Down' }, duration: { ar: '30 دقيقة قبل النوم', en: '30 mins pre-sleep' }, goal: { ar: 'حماية النوم وصفاء الذهن.', en: 'Protect rest and clear thinking.' }, steps: [{ ar: 'أوقف التصفح قبل النوم بنصف ساعة.', en: 'Pause scrolling 30 minutes before bed.' }, { ar: 'استبدله بقراءة أو هدوء خفيف.', en: 'Swap for light reading or quiet reflection.' }], writePrompt: { ar: 'كيف أثر ذلك على طاقتي صباحاً؟', en: 'How did that change my morning energy?' } },
    ],
    tips: [{ ar: 'فعّل إيقاف الإشعارات غير الأساسية في أوقات التركيز.', en: 'Silence non-essential alerts during deep work blocks.' }],
    story: { title: { ar: 'النافذة والمشاهد', en: 'The Window and the Stage' }, body: { ar: 'لا يمكنك تقييم بيتك بأكمله من إضاءة مسرح خارجي مُعدّ للتصوير.', en: 'You cannot judge an entire home by the lights of an outdoor stage.' }, moral: { ar: 'احمِ تركيزك فيما تصنعه لا فيما تشاهده.', en: 'Invest attention in what you build, not just what you watch.' } },
    motivationalThoughts: [{ ar: 'وقتك الحقيقي هو أثمن رأس مال في شبابك.', en: 'Real offline presence is your sharpest asset.' }],
  },

  // ── Chapter 8: Career Direction & Autonomy ────────────────────────────────
  {
    chapterNumber: 8,
    chapterId: 'adulthood',
    schemaKey: 'youth_ch_8',
    badge: { ar: 'الفصل 8 · المسار والاستقلال', en: 'Chapter 8 · Career & Autonomy' },
    title: { ar: 'بناء المسار الجامعي والمهني والاستقلال', en: 'Early Career Direction & Practical Autonomy' },
    subtitle: { ar: 'تحويل الحيرة المهنية إلى تجارب صغيرة واقعية وبناء خطوات استقلال متدرجة.', en: 'Turning career uncertainty into small practical experiments and steady autonomy.' },
    heroIllustration: 'youth_career_compass',
    exerciseIllustration: 'youth_career_compass',
    subscaleOrder: ['career_direction', 'autonomy_execution'],
    subscales: {
      career_direction: { id: 'career_direction', label: { ar: 'وضوح البوصلة المهنية', en: 'Career Direction Clarity' }, description: { ar: 'تقدير المهارات الفعلية واختبار المسارات بتجارب قصيرة.', en: 'Mapping real skills and testing directions via small trials.' }, highNote: { ar: 'بوصلتك المهنية واقعية ومرنة وقابلة للتطوّر.', en: 'Practical, flexible career compass ready to evolve.' }, moderateNote: { ar: 'اتجاهك يتشكّل جيداً؛ تجربة عملية واحدة توضح الصورة أكثر.', en: 'Direction emerging—one short hands-on trial sharpens clarity.' }, lowNote: { ar: 'ليس مطلوباً اختيار مسارك لـ 40 عاماً اليوم؛ اختبر خطوة واحدة فقط.', en: 'You do not need a 40-year answer today—just test one step.' } },
      autonomy_execution: { id: 'autonomy_execution', label: { ar: 'التنفيذ والاستقلال المتدرج', en: 'Gradual Autonomy & Execution' }, description: { ar: 'اتخاذ المبادرة في إدارة المهام والمشاريع والمواعيد.', en: 'Taking initiative managing tasks, commitments, and self-led steps.' }, highNote: { ar: 'مبادرة ناضجة تدفعك للأمام بثقة وهدوء.', en: 'Mature initiative moving you forward steadily.' }, moderateNote: { ar: 'مستوى طيب؛ ثبّت مراجعة أسبوعية مدتها 10 دقائق.', en: 'Solid base—lock a 10-minute weekly review.' }, lowNote: { ar: 'ابدأ بمسؤولية واحدة تديرها كاملة هذا الأسبوع.', en: 'Pick one small area to own completely this week.' } },
    },
    questions: [
      { id: 'Y8-01', subscaleId: 'career_direction', reverse: false, situationTag: { ar: 'اختبار المسار', en: 'Testing Paths' }, text: { ar: 'أستكشف خياراتي المهنية عبر تجارب وتدريبات صغيرة بدلاً من الانتظار النظري.', en: 'I test career options through small trials and projects rather than waiting purely in theory.' }, eduComment: { high: { ar: 'أذكى طريقة لاكتشاف شغفك هي التجربة العملية.', en: 'Small hands-on experiments are the fastest way to clarity.' }, moderate: { ar: 'جيد؛ جرّب حديثاً قصيراً مع شخص يعمل في المجال.', en: 'Great—have one quick chat with someone in the field.' }, low: { ar: 'الانتظار للوضوح التام يطيل الحيرة؛ ابدأ بمشروع مصغّر.', en: 'Waiting for total certainty stalls you; start tiny.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y8-02', subscaleId: 'career_direction', reverse: true, situationTag: { ar: 'شلل الاختيار', en: 'Decision Paralysis' }, text: { ar: 'أخاف من اختيار تخصص أو عمل غير مثالي فأظل عالقاً دون حركة.', en: 'I fear choosing an imperfect path so much that I stay stuck.' }, eduComment: { high: { ar: 'مرونة شجاعة تحرّرك من شلل التردد.', en: 'Healthy courage freeing you from analysis paralysis.' }, moderate: { ar: 'أغلب القرارات الأولى قابلة للتعديل والتطوير.', en: 'Most early choices remain adjustable.' }, low: { ar: 'تذكّر: القرار المتوسط المنفَّذ أفضل من القرار المثالي المؤجَّل.', en: 'A good choice executed beats a perfect choice postponed.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y8-03', subscaleId: 'career_direction', reverse: false, situationTag: { ar: 'تطوير المهارات', en: 'Skill Building' }, text: { ar: 'أعرف مهارتين رئيسيتين أحتاج لتقويتهما لدعم خطوتي القادمة.', en: 'I can name two key skills worth strengthening for my next step.' }, eduComment: { high: { ar: 'رؤية عملية مركّزة تسرّع تقدّمك.', en: 'Focused clarity accelerating your growth.' }, moderate: { ar: 'اختر مهارة واحدة فقط وركّز عليها لشهر.', en: 'Focus on just one skill for the next 30 days.' }, low: { ar: 'راجع 3 إعلانات فرص تهمك واستخرج المهارات المتكررة.', en: 'Scan 3 listings of interest and list repeating skills.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y8-04', subscaleId: 'autonomy_execution', reverse: false, situationTag: { ar: 'المراجعة الأسبوعية', en: 'Weekly Review' }, text: { ar: 'أخصّص وقتاً قصيراً أسبوعياً لمراجعة تقدمي وتعديل خطتي بهدوء.', en: 'I spend a short weekly window reviewing progress and tweaking my plan.' }, eduComment: { high: { ar: 'عادة تنفيذية راسخة تحفظ استمراريتك.', en: 'Anchor habit sustaining long-term momentum.' }, moderate: { ar: 'جرّب تثبيتها مساء كل جمعة أو أحد.', en: 'Try anchoring it on one fixed weekend evening.' }, low: { ar: '10 دقائق أسبوعياً كافية لتمنحك إحساس الاتجاه.', en: '10 minutes weekly restores real clarity.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y8-05', subscaleId: 'autonomy_execution', reverse: true, situationTag: { ar: 'انتظار التوجيه', en: 'Waiting for Prompts' }, text: { ar: 'أنتظر غالباً أن يخبرني أحد بما يجب فعله قبل أن أتحرك بمبادرة شخصية.', en: 'I often wait for someone else to tell me what to do before taking initiative.' }, eduComment: { high: { ar: 'روح مبادرة واضحة تميّزك في العمل والحياة.', en: 'Clear initiative that shines in study and work.' }, moderate: { ar: 'جيد؛ بادر باقتراح واحد صغير في مشروعك القادم.', en: 'Offer one small suggestion in your next project.' }, low: { ar: 'الاستقلال يُبنى باقتراح خطوة صغيرة وتنفيذها.', en: 'Autonomy builds through small self-initiated actions.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y8-06', subscaleId: 'autonomy_execution', reverse: false, situationTag: { ar: 'تحمّل المسؤولية', en: 'Ownership' }, text: { ar: 'أتحمّل مسؤولية قراراتي وأتعلم من نتائجها دون إلقاء اللوم الدائم على الظروف.', en: 'I take ownership of my choices and learn from outcomes without constant blame.' }, eduComment: { high: { ar: 'نضج عالٍ يضع مقود حياتك في يديك.', en: 'High maturity placing the steering wheel in your hands.' }, moderate: { ar: 'تقدّم ملموس في الاستقلال.', en: 'Real progress in self-ownership.' }, low: { ar: 'فرّق بين ما لا تملكه وما يمكنك تحسينه اليوم.', en: 'Separate what you cannot control from what you can tweak today.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
    ],
    evaluation: {
      high: { headline: { ar: 'استقلالية عملية وبوصلة مهنية مرنة', en: 'Practical Autonomy & Flexible Path' }, body: { ar: 'تتقدم بثبات ومرونة عبر التجربة والتنفيذ الواقعي.', en: 'You advance steadily through hands-on trials and ownership.' } },
      moderate: { headline: { ar: 'مسار ناشئ يتضّح بالتجربة', en: 'Emerging Path Clarified by Action' }, body: { ar: 'اختر مشروعاً مصغراً لمدة أسبوعين لتثبيت اتجاهك.', en: 'Run one two-week mini-project to sharpen direction.' } },
      low: { headline: { ar: 'وقت مناسب لخطوة استقلال صغيرة', en: 'Good Time for One Small Step' }, body: { ar: 'توقف عن البحث عن الخطة الكاملة واختبر مهارة واحدة اليوم.', en: 'Step out of over-planning and test one tiny skill today.' } },
      unanswered: { headline: { ar: 'الفصل 8 بانتظار إجاباتك', en: 'Chapter 8 Pending' }, body: { ar: 'أجب عن الأسئلة الستة لتقييم مسارك واستقلالك.', en: 'Answer the 6 items to review career direction and autonomy.' } },
    },
    openingThought: { ar: 'الوضوح المهني لا يسبق الحركة؛ إنه يولد منها.', en: 'Career clarity rarely precedes action—it grows out of it.' },
    openingLetter: (displayName, sex) => makeYouthGenderLetter({
      female: { ar: 'عزيزتي{name}، يساعدكِ هذا الفصل على تحويل أسئلة المستقبل المهني إلى تجارب قصيرة واضحة وواقعية.', en: 'Dear{name}, this chapter turns future questions into short, realistic experiments.' },
      male: { ar: 'عزيزي{name}، يساعدكَ هذا الفصل على تحويل أسئلة المستقبل المهني إلى تجارب قصيرة واضحة وواقعية.', en: 'Dear{name}, this chapter turns future questions into short, realistic experiments.' },
      neutral: { ar: 'مرحباً{name}، يساعد هذا الفصل على تحويل أسئلة المستقبل إلى تجارب قصيرة وواقعية.', en: 'Hello{name}, this chapter turns future questions into short, realistic trials.' },
    }, displayName, sex),
    guidanceTalk: { ar: 'اسأل دائماً: ما التجربة الصغيرة التي تختبر هذا الخيار في أسبوعين فقط؟', en: 'Always ask: what two-week trial tests this direction safely?' },
    companionLetter: (displayName, sex) => makeYouthGenderLetter({
      female: { ar: 'مرافقة{name}: خطوتكِ الأولى لا تحبسكِ؛ هي تفتح لكِ الرؤية.', en: 'Note{name}: your first step never traps you—it widens the view.' },
      male: { ar: 'مرافقة{name}: خطوتكَ الأولى لا تحبسكَ؛ هي تفتح لكَ الرؤية.', en: 'Note{name}: your first step never traps you—it widens the view.' },
      neutral: { ar: 'مرافقة{name}: الخطوة الأولى لا تحبسك؛ إنها تفتح الرؤية.', en: 'Note{name}: the first step opens visibility rather than trapping you.' },
    }, displayName, sex),
    gentleDialogue: [
      { speaker: { ar: 'التردد', en: 'Doubt' }, line: { ar: 'ماذا لو لم يكن هذا التخصص مثالياً؟', en: 'What if this choice is not perfect?' } },
      { speaker: { ar: 'المبادرة', en: 'Action' }, line: { ar: 'سأتعلّم منه ما يقودني للخيار الأفضل.', en: 'It will teach me exactly what points closer.' } },
    ],
    exercises: [
      { id: 'y8-ex-1', illustrationKey: 'youth_career_compass', title: { ar: 'تجربة أسبوعين مهنية', en: 'Two-Week Path Trial' }, duration: { ar: '10 دقائق تخطيط', en: '10 mins plan' }, goal: { ar: 'كسر شلل الاختيار بتجربة صغيرة.', en: 'Break hesitation with one small test.' }, steps: [{ ar: 'اختر مجالاً أو مهارة تثير فضولك.', en: 'Pick one field or skill of interest.' }, { ar: 'خصّص 20 دقيقة يومياً للتطبيق لمدة 14 يوماً.', en: 'Apply it 20 minutes daily for 14 days.' }], writePrompt: { ar: 'ماذا اكتشفتُ بعد أول أسبوع؟', en: 'What did I discover after week one?' } },
      { id: 'y8-ex-2', illustrationKey: 'youth_resilience_steps', title: { ar: 'مراجعة الأحد (10 دقائق)', en: '10-Minute Weekly Review' }, duration: { ar: '10 دقائق أسبوعياً', en: '10 mins weekly' }, goal: { ar: 'تحويل الأهداف لتقدّم مرئي.', en: 'Turn goals into visible momentum.' }, steps: [{ ar: 'سجّل إنجازاً صغيراً واحداً.', en: 'Log one small win.' }, { ar: 'حدد أولوية الأسبوع القادم.', en: 'Pick next week’s single top priority.' }], writePrompt: { ar: 'ما الأولوية الأهم للأسبوع القادم؟', en: 'What is my top priority for next week?' } },
    ],
    tips: [{ ar: 'ابحث عن محادثة قصيرة مع شخص سبقك في المجال بسنتين أو ثلاث.', en: 'Talk briefly with someone just 2–3 years ahead in the field.' }],
    story: { title: { ar: 'ضوء السيارة ليلاً', en: 'Headlights at Night' }, body: { ar: 'مصابيح السيارة تكشف خمسين متراً فقط، لكنها تكفي للوصول إلى المدينة كاملة.', en: 'Headlights only reveal fifty meters, yet they take you the entire journey.' }, moral: { ar: 'وضوح الخطوة القادمة يكفي للتحرّك.', en: 'Clarity on the next step is enough to move.' } },
    motivationalThoughts: [{ ar: 'المسار يُكتشف بالسير الهادئ لا بالتفكير وحده.', en: 'A path reveals itself through steady walking.' }],
  },

  // ── Chapter 9: Difficult Experiences & Support Seeking ────────────────────
  {
    chapterNumber: 9,
    chapterId: 'trauma-reflection',
    schemaKey: 'youth_ch_9',
    badge: { ar: 'الفصل 9 · استعادة الأمان والدعم', en: 'Chapter 9 · Safety & Support' },
    title: { ar: 'الخبرات الصعبة واستعادة الأمان والدعم', en: 'Difficult Experiences, Grounding & Support' },
    subtitle: { ar: 'مساحة اختيارية لطيفة لفهم استجابات الضغط واستعادة الأمان وتفعيل شبكة الدعم.', en: 'An optional, gentle reflection on stress responses, grounding, and reaching safe support.' },
    heroIllustration: 'youth_digital_safety',
    exerciseIllustration: 'youth_boundaries_balance',
    sensitiveNotice: {
      ar: 'محتوى تأملي غير تشخيصي: يمكنك تخطي أي سؤال يشعرك بعدم ارتياح. في حال استمرار الضيق الشديد أو الشعور بعدم الأمان، يُنصح بالتواصل مع مختص نفسي مرخّص أو جهة دعم موثوقة.',
      en: 'Non-diagnostic reflection: skip any item that feels heavy. If intense distress or unsafety persists, please reach out to a licensed mental-health professional or trusted support line.',
    },
    subscaleOrder: ['stress_grounding', 'support_seeking'],
    subscales: {
      stress_grounding: { id: 'stress_grounding', label: { ar: 'التأريض واستعادة الأمان', en: 'Grounding & Safety' }, description: { ar: 'استخدام أدوات هادئة للعودة إلى اللحظة الحالية عند التوتر.', en: 'Gentle tools returning attention to present safety during stress.' }, highNote: { ar: 'تمتلك أدوات تأريض عملية تعيدك إلى الهدوء بسرعة.', en: 'Strong grounding habits restore calm quickly.' }, moderateNote: { ar: 'إشارات جيدة؛ التمرين الحسي البسيط يعزّز ثباتك.', en: 'Good signals—simple sensory resets steady you further.' }, lowNote: { ar: 'الاستجابات القوية للضغط ليست ضعفاً؛ ابدأ بالعودة لمكان آمن وتنفس بطيء.', en: 'Strong stress reactions are not weakness—start with breath and safety.' } },
      support_seeking: { id: 'support_seeking', label: { ar: 'طلب الدعم وشبكة الأمان', en: 'Support Seeking & Safety Net' }, description: { ar: 'معرفة متى ومع من تتواصل عند مرور أزمة أو ضغط ممتد.', en: 'Knowing when and with whom to connect during heavy moments.' }, highNote: { ar: 'تعرف كيف تطلب العون المناسب دون عزلة أو حرج.', en: 'You reach safe help without needless isolation.' }, moderateNote: { ar: 'احتفظ برقمين أو اسمين موثوقين في خطة الأمان الخاصة بك.', en: 'Keep two trusted contacts handy in your safety plan.' }, lowNote: { ar: 'لست مضطراً لحمل العبء وحدك؛ خطوة مشاركة صغيرة تخفّفه كثيراً.', en: 'You do not have to carry heavy weight alone—one small share helps.' } },
    },
    questions: [
      { id: 'Y9-01', subscaleId: 'stress_grounding', reverse: false, sensitive: true, situationTag: { ar: 'العودة للحاضر', en: 'Grounding' }, text: { ar: 'عندما يرتفع التوتر أو تعود ذكرى مزعجة، أستطيع استخدام التنفس أو الحركة للعودة للحاضر.', en: 'When tension rises or an upsetting memory surfaces, I can use breath or movement to ground myself.' }, eduComment: { high: { ar: 'قدرة ممتازة على استعادة الأمان اللحظي.', en: 'Strong toolset for restoring present safety.' }, moderate: { ar: 'أضف تمرين 5-4-3-2-1 الحسي لتثبيت الهدوء.', en: 'Add the 5-4-3-2-1 sensory reset for steadiness.' }, low: { ar: 'ابدأ بملامسة قدميك للأرض وملاحظة 3 أشياء تراها الآن.', en: 'Feel both feet on the floor and name 3 objects you see.' }, skipped: { ar: 'يمكنك تخطي هذا البند بحرية تامة.', en: 'Safe to skip anytime.' } } },
      { id: 'Y9-02', subscaleId: 'stress_grounding', reverse: true, sensitive: true, situationTag: { ar: 'تراكم التوتر', en: 'Overload' }, text: { ar: 'أشعر أحياناً أن التوتر يبقى عالقاً في جسدي أو تفكيري لعدة أيام متتالية.', en: 'Sometimes stress feels stuck in my body or thoughts for days in a row.' }, eduComment: { high: { ar: 'تعافٍ مطمئن يعود بتوازنك سريعاً.', en: 'Reassuring recovery back to baseline.' }, moderate: { ar: 'الراحة والمشي الخفيف والتعبير الآمن تساعد كثيراً.', en: 'Rest, gentle walks, and safe expression help ease it.' }, low: { ar: 'إن تكرر ذلك طويلاً، فمشاركة الأمر مع مختص قد تمنحك راحة ملموسة.', en: 'If this lingers, talking with a qualified professional brings real relief.' }, skipped: { ar: 'تم التخطي بحرية.', en: 'Skipped safely.' } } },
      { id: 'Y9-03', subscaleId: 'stress_grounding', reverse: false, sensitive: true, situationTag: { ar: 'اللطف مع الذات', en: 'Self-Compassion' }, text: { ar: 'أتعامل مع ردود فعلي وقت الأزمات بتفهّم بدلاً من لوم نفسي القاسي.', en: 'I meet my stress responses with understanding rather than harsh self-blame.' }, eduComment: { high: { ar: 'رحمة ذاتية صحية تسرّع التعافي.', en: 'Healthy self-compassion accelerates recovery.' }, moderate: { ar: 'خفّف النقد الداخلي كما تفعل مع صديق مقرّب.', en: 'Speak to yourself as kindly as to a close friend.' }, low: { ar: 'جهازك العصبي يحاول حمايتك لا معاقبتك.', en: 'Your nervous system is trying to protect you, not punish you.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y9-04', subscaleId: 'support_seeking', reverse: false, sensitive: true, situationTag: { ar: 'الاستعانة بموثوق', en: 'Trusted Support' }, text: { ar: 'لدي شخص واحد على الأقل أثق به وأتواصل معه عند مرور يوم صعب جداً.', en: 'I have at least one trusted person I can reach on a very heavy day.' }, eduComment: { high: { ar: 'شبكة أمان ثمينة تدعمك وقت الحاجة.', en: 'A precious safety net supporting you when needed.' }, moderate: { ar: 'حافظ على التواصل مع هذه المساحة الآمنة.', en: 'Keep tending that safe connection.' }, low: { ar: 'يمكنك البدء بتحديد شخص أو مرشد أو خط دعم موثوق.', en: 'Start by noting one trusted person, mentor, or support line.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y9-05', subscaleId: 'support_seeking', reverse: true, sensitive: true, situationTag: { ar: 'الانعزال وقت الأزمة', en: 'Withdrawal' }, text: { ar: 'عندما أواجه ضغطاً قاسياً أميل إلى إغلاق بابي وعدم الحديث مع أي أحد.', en: 'When pressure gets intense, I tend to withdraw and talk to no one.' }, eduComment: { high: { ar: 'وعي يقي من العزلة المرهقة.', en: 'Awareness guarding against heavy isolation.' }, moderate: { ar: 'الهدوء المؤقت مفيد بشرط ألا يتحول لعزلة طويلة.', en: 'Short quiet time helps as long as it stays brief.' }, low: { ar: 'رسالة قصيرة مثل «لست بأفضل حال وأحتاج استماعاً» تكسر العزلة بلطف.', en: 'One short text—“having a rough day, could use a listen”—breaks isolation.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y9-06', subscaleId: 'support_seeking', reverse: false, sensitive: true, situationTag: { ar: 'قبول الدعم المختص', en: 'Professional Help' }, text: { ar: 'أرى أن طلب مساعدة مختص نفسي عند الحاجة قرار واعٍ وشجاع.', en: 'I view reaching out to a qualified professional when needed as a smart, courageous step.' }, eduComment: { high: { ar: 'رؤية ناضجة تزيل الوصمة وتدعم العافية.', en: 'Mature perspective replacing stigma with care.' }, moderate: { ar: 'الدعم المتخصّص أداة متاحة متى احتجت.', en: 'Professional support is always a valid tool.' }, low: { ar: 'استشارة مختص لا تقلّل من قوّتك بل تختصر طريق التعافي.', en: 'Guidance does not diminish strength—it shortens recovery.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
    ],
    evaluation: {
      high: { headline: { ar: 'أدوات تأريض ودعم مطمئنة', en: 'Steady Grounding & Support Net' }, body: { ar: 'تعرف كيف تهدئ نفسك وتتواصل مع دوائر الدعم عند الحاجة.', en: 'You ground yourself well and reach safe support when needed.' } },
      moderate: { headline: { ar: 'وعي جيد يستحق تدعيم شبكة الأمان', en: 'Solid Awareness Ready for a Stronger Net' }, body: { ar: 'احتفظ بأسماء دعم جاهزة وبأداة تهدئة واحدة مفضلة.', en: 'Keep trusted names and one favorite reset tool ready.' } },
      low: { headline: { ar: 'تذكير لطيف: لست مضطراً لتحمّل كل شيء وحدك', en: 'Gentle Reminder: You Need Not Carry It Alone' }, body: { ar: 'في حال ثقل الضغوط، فالمشاركة مع شخص موثوق أو مختص خطوة أمان حكيمة.', en: 'When stress feels heavy, reaching a trusted person or licensed specialist is wise care.' } },
      unanswered: { headline: { ar: 'الفصل 9 اختياري وبانتظار راحتك', en: 'Chapter 9 Optional & Pending' }, body: { ar: 'يمكنك الإجابة عنه أو تخطّيه بحرية تامة في أي وقت.', en: 'Answer or skip freely at any time.' } },
    },
    openingThought: { ar: 'طلب العون شجاعة هادئة تحفظ طريق التعافي.', en: 'Asking for help is quiet courage protecting recovery.' },
    openingLetter: (displayName, sex) => makeYouthGenderLetter({
      female: { ar: 'عزيزتي{name}، هذه مساحة اختيارية لطيفة تساعدكِ على فهم استجابات الضغط واستعادة الأمان بإيقاعكِ.', en: 'Dear{name}, this optional gentle space supports grounding and calm safety at your own pace.' },
      male: { ar: 'عزيزي{name}، هذه مساحة اختيارية لطيفة تساعدكَ على فهم استجابات الضغط واستعادة الأمان بإيقاعكَ.', en: 'Dear{name}, this optional gentle space supports grounding and calm safety at your own pace.' },
      neutral: { ar: 'مرحباً{name}، هذه مساحة اختيارية لطيفة لفهم استجابات الضغط واستعادة الأمان.', en: 'Hello{name}, this optional gentle space supports understanding stress and restoring calm.' },
    }, displayName, sex),
    guidanceTalk: { ar: 'هذا الفصل للتأمل والإرشاد الذاتي فقط، ولا يُعدّ تشخيصاً أو علاجاً طبياً.', en: 'This chapter is purely reflective and educational—not a clinical diagnosis or treatment.' },
    companionLetter: (displayName, sex) => makeYouthGenderLetter({
      female: { ar: 'مرافقة{name}: تذكّري أنكِ تستحقين الأمان والدعم واللطف في كل الأوقات.', en: 'Note{name}: you deserve safety, support, and kindness through every season.' },
      male: { ar: 'مرافقة{name}: تذكّر أنكَ تستحق الأمان والدعم واللطف في كل الأوقات.', en: 'Note{name}: you deserve safety, support, and kindness through every season.' },
      neutral: { ar: 'مرافقة{name}: الأمان والدعم واللطف حقوق إنسانية في كل الأوقات.', en: 'Note{name}: safety, support, and kindness matter through every season.' },
    }, displayName, sex),
    gentleDialogue: [
      { speaker: { ar: 'العزلة', en: 'Isolation' }, line: { ar: 'سأتحمل كل هذا بمفردي.', en: 'I will carry all of this alone.' } },
      { speaker: { ar: 'الأمان', en: 'Support' }, line: { ar: 'مشاركة الثقل مع إنسان أمين تجعل حمله ممكناً.', en: 'Sharing weight with a safe person makes it lighter.' } },
    ],
    exercises: [
      { id: 'y9-ex-1', illustrationKey: 'youth_digital_safety', title: { ar: 'تمرين التأريض 5-4-3-2-1', en: '5-4-3-2-1 Grounding Reset' }, duration: { ar: '3 دقائق', en: '3 mins' }, goal: { ar: 'العودة الهادئة للحظة الحالية.', en: 'Return gently to present safety.' }, steps: [{ ar: 'سمّ 5 أشياء تراها، و4 تلمسها، و3 تسمعها.', en: 'Name 5 things you see, 4 touch, 3 hear.' }, { ar: 'خذ نفسين بطيئين بزفير طويل.', en: 'Take two slow breaths with long exhales.' }], writePrompt: { ar: 'ماذا لاحظت في هدوء جسدي بعد التمرين؟', en: 'What shifted in my body calm after resetting?' } },
      { id: 'y9-ex-2', illustrationKey: 'youth_boundaries_balance', title: { ar: 'بطاقة الأمان الشخصية', en: 'Personal Safety Card' }, duration: { ar: '5 دقائق', en: '5 mins' }, goal: { ar: 'تجهيز خطة دعم سريعة قبل الأزمات.', en: 'Keep a simple support plan ready.' }, steps: [{ ar: 'اكتب اسم شخصين موثوقين.', en: 'Note two trusted people.' }, { ar: 'أضف نشاطاً واحداً يهدّئك سريعاً.', en: 'Add one activity that calms you fast.' }], writePrompt: { ar: 'من أوّل من سأراسله عند ثقل اليوم؟', en: 'Who is the first safe contact on a heavy day?' } },
    ],
    tips: [{ ar: 'لا تتردد في تخطي هذا الفصل مؤقتاً والعودة إليه مع مختص إذا لزم الأمر.', en: 'Pause or skip this chapter anytime, or revisit alongside a specialist.' }],
    story: { title: { ar: 'مرفأ الأمان', en: 'The Quiet Harbor' }, body: { ar: 'حتى السفن القوية تلجأ للمرفأ وقت العاصفة لتهدأ ثم تبحر مجدداً بأمان.', en: 'Even strong ships pull into harbor during storms before sailing calmly again.' }, moral: { ar: 'اللجوء لمساحة آمنة علامة حكمة.', en: 'Seeking a safe harbor is quiet wisdom.' } },
    motivationalThoughts: [{ ar: 'خطوة واحدة نحو الدعم تغيّر كثيراً.', en: 'One small step toward support changes everything.' }],
  },
];
