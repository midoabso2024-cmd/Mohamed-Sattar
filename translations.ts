// AR Content
import chapter1AR from './data/ar/chapters/1';
import chapter2AR from './data/ar/chapters/2';
import chapter3AR from './data/ar/chapters/3';
import chapter4AR from './data/ar/chapters/4';
import chapter5AR from './data/ar/chapters/5';
import chapter6AR from './data/ar/chapters/6';
import chapter7AR from './data/ar/chapters/7';
import chapter8AR from './data/ar/chapters/8';

import article1AR from './data/ar/articles/1';
import article2AR from './data/ar/articles/2';
import article3AR from './data/ar/articles/3';
import article4AR from './data/ar/articles/4';
import article5AR from './data/ar/articles/5';
import article6AR from './data/ar/articles/6';
import article7AR from './data/ar/articles/7';
import article8AR from './data/ar/articles/8';

// EN Content
import chapter1EN from './data/en/chapters/1';
import chapter2EN from './data/en/chapters/2';
import chapter3EN from './data/en/chapters/3';
import chapter4EN from './data/en/chapters/4';
import chapter5EN from './data/en/chapters/5';
import chapter6EN from './data/en/chapters/6';
import chapter7EN from './data/en/chapters/7';
import chapter8EN from './data/en/chapters/8';

import article1EN from './data/en/articles/1';
import article2EN from './data/en/articles/2';
import article3EN from './data/en/articles/3';
import article4EN from './data/en/articles/4';
import article5EN from './data/en/articles/5';
import article6EN from './data/en/articles/6';
import article7EN from './data/en/articles/7';
import article8EN from './data/en/articles/8';


export const translations = {
  ar: {
    // General
    tagline: 'رحلتك نحو التوازن الرقمي',
    subTagline: 'حوّل صراعك مع الشاشة إلى رحلة للتعافي واكتشف أدوات عملية لتحقيق توازن أفضل.',
    mainQuote: 'قصة : فصلت عشان اعيش Offline-Me',
    subQuote: 'انضم إلى رحلة فريدة لاستعادة التوازن والاتصال بالواقع.',
    ctaReadStory: 'اقرأ القصة كاملة',
    quizSectionTitle: 'اختبر نفسك: هل أنت مدمن موبايل؟',
    quizSectionSubtitle: 'اكتشف مدى تعلقك بهاتفك من خلال هذا الاختبار القصير واحصل على رؤى حول عاداتك الرقمية.',
    quizSectionCTA: 'ابدأ الاختبار',
    readChapterButton: 'اقرأ الفصل',
    backToArchive: 'العودة إلى الأرشيف',
    watchIllustratedStory: 'شاهد القصة المصورة',
    byAuthor: 'بواسطة: {author}',
    readMore: 'اقرأ المزيد',
    backToLibrary: 'العودة إلى المكتبة',
    age: '{age} عاماً',
    prevChapter: 'الفصل السابق',
    nextChapter: 'الفصل التالي',
    allChapters: 'تصفح جميع الفصول',
    chapterLabel: 'فصل {id}',
    loadingContent: 'جاري التحميل...',

    // Page Titles
    pageTitle_home: 'الرئيسية',
    pageTitle_story: 'القصة',
    pageTitle_insights: 'بيانات ورؤى',
    pageTitle_interactive: 'اختبر نفسك',
    pageTitle_explore: 'المكتبة',
    pageTitle_about: 'عن المشروع',

    // Quick Access Toolbar
    quickAccessChatbot: 'المساعد الذكي',
    quickAccessStudio: 'الاستوديو',
    quickAccessExplore: 'استكشف',
    quickAccessAbout: 'عن المشروع',
    aboutSubtitle: 'معلومات أكثر عن المشروع وصانعيه',
    aboutFacultyLogoAlt: 'شعار كلية الإعلام - جامعة القاهرة',
    exploreTheStory: 'استكشف القصة',
    exploreProjectSections: 'أقسام المشروع',

    // Header Navigation
    navStory: 'القصة',
    navInsights: 'بيانات ورؤى',
    navInteractive: 'اختبر نفسك',
    navLibrary: 'المكتبة',
    navAbout: 'عن المشروع',
    
    // Story Archive & Characters
    storyArchiveTitle: 'أرشيف القصة',
    storyArchiveSubtitle: 'تصفح فصول قصة "Offline-Me" المصورة.',
    characterProfilesTitle: 'شخصيات القصة وأدوارها',
    characters: [
      { id: 'farida', name: 'فريدة', age: 17, role: 'البطلة في صراع مع الذات', description: 'شابة ذكية وموهوبة، لكنها وقعت في فخ العزلة الرقمية، وتبحث عن طريق للعودة إلى حياتها الحقيقية.' },
      { id: 'father', name: 'محمد (الأب)', age: 50, role: 'الحزن المكتوم والقرار الحاسم', description: 'يرمز إلى الندم على ترك الأمور تصل إلى هذا الحد، واتخاذ قرار صعب من أجل حب ابنته.' },
      { id: 'mother', name: 'ليلى (الأم)', age: 45, role: 'الدعم غير المشروط والاحتواء', description: 'تمثل القلب الحنون للعائلة، الذي يقدم الحب والدعم حتى في أصعب الظروف.' },
      { id: 'omar', name: 'عمر (الأخ)', age: 12, role: 'المحاولة البريئة والتواصل الصادق', description: 'يمثل البراءة ومحاولة فهم ما يحدث، ويقدم طرقًا بسيطة لإعادة التواصل مع أخته.' },
    ],
    storyChapters: [
        { id: 1, title: 'الفصل الأول: الغرفة المزدوجة والمائدة الصامتة', summary: 'في ظل صمت موحش، تجلس فريدة على مائدة العشاء منعزلة تمامًا عن عائلتها، غارقة في الضوء الأزرق لهاتفها، بينما يراقبها والدها بعجز وألم.', fullContent: chapter1AR },
        { id: 2, title: 'الفصل الثاني: الشرخ الأول.. صرخة الوردة السوداء', summary: 'يتعمق الانفصال عندما ترفض فريدة زيارة عائلية بسبب ضعف الإنترنت، وتكشف عن صرخة يائسة للمساعدة في منشور قديم لم يفهمه أحد.', fullContent: chapter2AR },
        { id: 3, title: 'الفصل الثالث: الانكشاف.. العالم في طنين', summary: 'تتصاعد حالة فريدة إلى غيبوبة نفسية، حيث تفشل في الاستجابة لمعلمها وتكتشف رسوبها، لكن الصدمة الحقيقية تأتي من خبر مأساوي عن طالبة أخرى.', fullContent: chapter3AR },
        { id: 4, title: 'الفصل الرابع: الانهيار الكبير.. ثمن الكذب', summary: 'يواجه الأب فريدة بكذبها، وفي ذروة الغضب، يحطم هاتفها. هذا الانهيار المادي يطلق العنان لانهيار عاطفي كامل، وتدرك فريدة الحقيقة المأساوية وراء نداءاتها الصامتة.', fullContent: chapter4AR },
        { id: 5, title: 'الفصل الخامس: الصمت قبل العاصفة (صفحة جديدة)', summary: 'تبدأ المصالحة بدعم صامت من الأم، تليها خطوات عملية نحو التعافي. حوار صادق مع الأب يعيد بناء الثقة، ويضع قواعد جديدة لمستقبل أفضل.', fullContent: chapter5AR },
        { id: 6, title: 'الفصل السادس: البذرة الجديدة (الفعل المشترك)', summary: 'تتحول المصالحة إلى فعل مشترك، حيث تزرع العائلة وردة بيضاء كرمز للأمل. تبدأ فريدة في تحقيق انتصارات صغيرة، وتعود الأجواء الدافئة إلى مائدة العشاء.', fullContent: chapter6AR },
        { id: 7, title: 'الفصل السابع: المواجهة (الإعلان عن الانتصار)', summary: 'تعلن فريدة انتصارها في عرض تقديمي مؤثر، محولةً قصتها الشخصية إلى مصدر إلهام للآخرين. لم تعد ضحية، بل أصبحت مرشدة تساعد الآخرين في رحلتهم.', fullContent: chapter7AR },
        { id: 8, title: 'الفصل الثامن: الهدوء (الإزهار الحقيقي)', summary: 'يعود الهدوء والتوازن إلى حياة العائلة. في مشهد ختامي رمزي، تقف فريدة على السطح، والوردة البيضاء قد أزهرت بالكامل، رمزًا لحياتها الجديدة المكتملة.', fullContent: chapter8AR },
    ],
    // Insights Zone
    insightsZoneTitle: 'بيانات ورؤى',
    insightsZoneSubtitle: 'حقائق وأرقام تساعدك على فهم أعمق لتأثير الشاشات على حياتنا.',
    infographic_emotional: {
      title: 'الأثر النفسي والعاطفي',
      points: [
        '<b>زيادة القلق والاكتئاب:</b> ربطت الدراسات الاستخدام المفرط للهواتف بزيادة معدلات القلق والاكتئاب، خاصة بين المراهقين.',
        '<b>اضطرابات النوم:</b> الضوء الأزرق المنبعث من الشاشات يعطل إنتاج الميلاتونين، مما يؤثر على جودة النوم.',
        '<b>ضعف التركيز:</b> التبديل المستمر بين المهام والإشعارات يقلل من قدرة الدماغ على التركيز العميق.',
        '<b>الشعور بالوحدة:</b> على الرغم من الاتصال الرقمي، قد يؤدي الاستخدام المفرط إلى العزلة الاجتماعية في العالم الحقيقي.'
      ],
      conclusion: 'صحتك النفسية هي الأولوية.'
    },
    infographic_nomophobia: {
      title: 'ما هي "النوموفوبيا"؟',
      points: [
        '<b>التعريف:</b> هي اختصار لـ "No-Mobile-Phobia"، وتعني الخوف من عدم وجود الهاتف المحمول أو عدم القدرة على استخدامه.',
        '<b>الأعراض:</b> تشمل القلق الشديد، والتوتر عند نفاد البطارية أو فقدان الإشارة، والتحقق القهري من الهاتف.',
        '<b>الانتشار:</b> يعاني ما يقرب من 66% من السكان من شكل من أشكال النوموفوبيا.',
        '<b>الحل:</b> يبدأ الحل بالاعتراف بالمشكلة وتطبيق فترات "ديتوكس رقمي" تدريجية.'
      ],
      conclusion: 'التحرر من الخوف يبدأ بالوعي.'
    },
    infographic_global: {
      title: 'إحصائيات عالمية',
      points: [
        '<b>متوسط الاستخدام:</b> يقضي الشخص العادي حوالي <b>3 ساعات و 15 دقيقة</b> على هاتفه يوميًا.',
        '<b>عدد مرات اللمس:</b> نلمس هواتفنا بمعدل <b>2,617 مرة</b> في اليوم.',
        '<b>التحقق من الهاتف:</b> 58% من مستخدمي الهواتف الذكية يتحققون من هواتفهم كل ساعة، حتى أثناء الليل.',
        '<b>الجيل Z:</b> يقضي أفراد هذا الجيل ما يصل إلى <b>9 ساعات</b> يوميًا أمام الشاشات.'
      ],
      conclusion: 'الأرقام لا تكذب، حان وقت المراجعة.'
    },
    infographic_recovery: {
      title: 'الطريق إلى التعافي',
      points: [
        '<b>الخطوات الصغيرة:</b> ابدأ بتحديد مناطق أو أوقات خالية من الهاتف (مثل غرفة النوم أو أثناء وجبات الطعام).',
        '<b>إيقاف الإشعارات:</b> قم بإيقاف جميع الإشعارات غير الضرورية لتقليل المقاطعات.',
        '<b>البدائل الصحية:</b> ابحث عن هوايات وأنشطة لا تتطلب شاشات لملء وقت فراغك.',
        '<b>اطلب الدعم:</b> تحدث مع الأصدقاء أو العائلة أو متخصص إذا كنت تشعر أنك فقدت السيطرة.'
      ],
      conclusion: 'التعافي رحلة، وكل خطوة تهم.'
    },
    infographic_tips: {
      title: '5 خطوات بسيطة لتقليل وقت الشاشة',
      points: [
        '<b>تتبع وقتك:</b> استخدم تطبيقات مدمجة لمعرفة أين يذهب وقتك الرقمي. الوعي هو الخطوة الأولى.',
        '<b>جدولة أوقات "بدون شاشة":</b> خصص ساعة واحدة على الأقل يوميًا بدون أي شاشات.',
        '<b>تنظيم شاشتك الرئيسية:</b> أزل التطبيقات المشتتة من شاشتك الرئيسية وضعها في مجلدات.',
        '<b>استخدم وضع "تدرج الرمادي":</b> يجعل الشاشة أقل جاذبية ويقلل من الرغبة في التمرير.',
        '<b>اشحن هاتفك خارج غرفة النوم:</b> استثمر في منبه تقليدي لتجنب استخدام الهاتف قبل النوم وبعد الاستيقاظ مباشرة.'
      ],
      conclusion: 'السيطرة على يومك تبدأ بالسيطرة على شاشتك.'
    },
    infographic_physical: {
        title: 'التأثير الجسدي لوقت الشاشة',
        points: [
            '<b>إجهاد العين الرقمي:</b> يسبب جفاف العين، الرؤية الضبابية، والصداع بسبب التحديق المستمر في الشاشات.',
            '<b>"رقبة النص":</b> يؤدي الانحناء فوق الهاتف إلى ضغط شديد على الرقبة والعمود الفقري، مما يسبب آلامًا مزمنة.',
            '<b>آلام اليد والمعصم:</b> يمكن أن يؤدي الاستخدام المتكرر إلى التهاب الأوتار ومتلازمة النفق الرسغي.',
            '<b>نمط الحياة الخامل:</b> يزيد الجلوس لفترات طويلة من خطر السمنة وأمراض القلب.'
        ],
        conclusion: 'جسدك يستحق استراحة من الشاشة.'
    },
    // Interactive Zone
    interactiveZoneTitle: 'اختبر نفسك',
    interactiveZoneSubtitle: 'أدوات تفاعلية لمساعدتك على تقييم وفهم عاداتك الرقمية.',
    quizTitle: 'اختبار الإدمان الرقمي',
    quizProgress: 'السؤال {current} من {total}',
    quizQuestions: [
      { question: 'هل أول شيء تفعله عند الاستيقاظ هو التحقق من هاتفك؟', options: [{ text: 'دائماً', score: 3 }, { text: 'أحياناً', score: 2 }, { text: 'نادراً', score: 1 }] },
      { question: 'هل تشعر بالقلق أو التوتر عندما تكون بطارية هاتفك منخفضة؟', options: [{ text: 'نعم، بشدة', score: 3 }, { text: 'قليلاً', score: 2 }, { text: 'لا أهتم', score: 1 }] },
      { question: 'هل تستخدم هاتفك أثناء تناول وجبات الطعام مع الآخرين؟', options: [{ text: 'في كثير من الأحيان', score: 3 }, { text: 'أحياناً', score: 2 }, { text: 'نادراً جداً', score: 1 }] },
      { question: 'هل تجد صعوبة في التركيز على مهمة واحدة دون التحقق من هاتفك؟', options: [{ text: 'نعم، باستمرار', score: 3 }, { text: 'إلى حد ما', score: 2 }, { text: 'لا، يمكنني التركيز', score: 1 }] },
      { question: 'هل تفضل قضاء وقت فراغك في تصفح الهاتف بدلاً من ممارسة هواية أخرى؟', options: [{ text: 'نعم، معظم الوقت', score: 3 }, { text: 'أحياناً', score: 2 }, { text: 'نادراً', score: 1 }] },
      { question: 'هل يؤثر استخدامك للهاتف على جودة نومك؟ (مثلاً، السهر لوقت متأخر)', options: [{ text: 'نعم، بشكل كبير', score: 3 }, { text: 'أحياناً', score: 2 }, { text: 'لا، لا يؤثر', score: 1 }] },
      { question: 'هل شعرت بالذنب أو الانزعاج من مقدار الوقت الذي تقضيه على هاتفك؟', options: [{ text: 'نعم، كثيراً', score: 3 }, { text: 'قليلاً', score: 2 }, { text: 'لم أشعر بذلك', score: 1 }] },
      { question: 'هل حاولت تقليل وقت استخدامك للهاتف وفشلت؟', options: [{ text: 'نعم، عدة مرات', score: 3 }, { text: 'حاولت مرة', score: 2 }, { text: 'لم أحاول', score: 1 }] },
      { question: 'هل أثر استخدامك للهاتف سلبًا على علاقاتك الشخصية أو عملك/دراستك؟', options: [{ text: 'نعم، بشكل ملحوظ', score: 3 }, { text: 'ربما قليلاً', score: 2 }, { text: 'لا، على الإطلاق', score: 1 }] },
      { question: 'هل تشعر بالحاجة إلى الرد الفوري على الرسائل والإشعارات بمجرد وصولها؟', options: [{ text: 'نعم، دائمًا', score: 3 }, { text: 'أحيانًا', score: 2 }, { text: 'لا، يمكنني الانتظار', score: 1 }] },
    ],
    quizResults: {
      good: { title: 'تحكم جيد!', description: 'لديك علاقة صحية ومتوازنة مع هاتفك. استمر في هذه العادات الرائعة!' },
      warning: { title: 'في منطقة الخطر', description: 'لديك بعض العادات التي قد تؤدي إلى التعلق المفرط. حان الوقت لمراقبة استخدامك بوعي.' },
      danger: { title: 'مستوى الإدمان مرتفع!', description: 'استخدامك للهاتف يؤثر بشكل كبير على حياتك. من الضروري اتخاذ خطوات جادة لاستعادة السيطرة.' },
    },
    retakeQuizButton: 'أعد الاختبار',
    quizSeeInsightsButton: 'بيانات ورؤى قد تفيدك في استعادة توازنك',
    quizExploreLibraryButton: 'تصفح المكتبة لإيجاد مقالات تساعدك',
    suggestionInsights: 'بيانات ورؤى',
    suggestionLibrary: 'تصفح المكتبة',
    suggestionTitle: 'لمعلومات ونصائح أكثر...',
    usageTrackerTitle: 'عداد ساعات الاستخدام',
    usageTrackerSubtitle: 'كم ساعة تقضيها على هاتفك يوميًا؟ اختر النطاق الأقرب لك.',
    usageTrackerHourRanges: [
        { text: '0-1 ساعة', value: 1, range: 'أقل من ساعة' },
        { text: '1-3 ساعات', value: 3, range: 'ساعة إلى 3 ساعات' },
        { text: '4-6 ساعات', value: 6, range: '4 إلى 6 ساعات' },
        { text: '7-9 ساعات', value: 9, range: '7 إلى 9 ساعات' },
        { text: '10-12 ساعة', value: 12, range: '10 إلى 12 ساعة' },
        { text: 'أكثر من 12 ساعة', value: 15, range: 'أكثر من 12 ساعة' },
    ],
    usageTrackerResults: {
        good: { title: 'استخدامك في النطاق الآمن', description: 'أنت تتحكم جيدًا في وقت شاشتك.' },
        warning: { title: 'استخدامك مرتفع ويتطلب الانتباه', description: 'حاول تخصيص وقت أطول للأنشطة غير الرقمية.' },
        danger: { title: 'استخدامك في منطقة الخطر', description: 'هذا المستوى من الاستخدام قد يؤثر سلبًا على صحتك وعلاقاتك.' },
    },
    usageResultText: 'أنت تقضي <b>{range}</b> من يومك.',
    usageResultPercentage: '{percentage}% من يومك قد ضاع!',
    // Explore Library
    libraryTitle: 'المكتبة',
    librarySubtitle: 'مقالات وقصص ملهمة لمساعدتك في رحلتك نحو التوازن الرقمي.',
    catAll: 'الكل',
    catArticles: 'مقالات',
    catStories: 'قصص ملهمة',
    articles: [
      { id: 1, category: 'articles', title: 'علم نفس إدمان الهواتف الذكية', author: 'فريق Offline-Me', content: article1AR },
      { id: 2, category: 'stories', title: 'رحلتي للتخلص من السموم الرقمية', author: 'قصة ملهمة', content: article2AR },
      { id: 3, category: 'articles', title: 'تأثير الضوء الأزرق على النوم والصحة', author: 'بحث علمي مبسط', content: article3AR },
      { id: 4, category: 'articles', title: 'البساطة الرقمية: دليل عملي لحياة أكثر تركيزًا', author: 'فريق Offline-Me', content: article4AR },
      { id: 5, category: 'articles', title: 'فهم الخوف من فوات الشيء (FOMO) في عصر السوشيال ميديا', author: 'تحليل نفسي', content: article5AR },
      { id: 6, category: 'stories', title: 'إعادة الاتصال بالطبيعة: كيف استبدلت التمرير بالمشي لمسافات طويلة', author: 'قصة ملهمة', content: article6AR },
      { id: 7, category: 'stories', title: 'متعة تجربة الهاتف \'الغبي\'', author: 'قصة ملهمة', content: article7AR },
      { id: 8, category: 'stories', title: 'من الإعجابات إلى الحروف: إعادة اكتشاف الهوايات القديمة', author: 'قصة ملهمة', content: article8AR },
    ],
    // Chatbot
    chatbotTitle: 'مساعد الذكاء الاصطناعي: Offline-Me AI',
    chatbotSubtitle: 'اطرح أي سؤال حول التوازن الرقمي',
    welcomeMessage: 'مرحباً! أنا هنا لمساعدتك في رحلتك نحو التوازن الرقمي. كيف يمكنني مساعدتك اليوم؟',
    inputPlaceholder: 'اكتب رسالتك هنا...',
    sendButton: 'أرسل',
    faqs: [
      'ما هو إدمان الهواتف؟',
      'كيف أقلل من وقت الشاشة؟',
      'ما هي أعراض النوموفوبيا؟',
      'أعطني نصيحة سريعة.',
      'ما هي البساطة الرقمية؟',
      'كيف أساعد صديقي؟',
      'ما هي التأثيرات الجسدية؟',
      'كيف أبدأ ديتوكس رقمي؟'
    ],
    // Landing Nav Grid
    exploreTitle: 'استكشف أقسام المشروع',
    navCardInsightsTitle: 'بيانات ورؤى',
    navCardInsightsDesc: 'اكتشف حقائق وأرقام مهمة حول تأثير الشاشات.',
    navCardCharactersTitle: 'ملفات الشخصيات',
    navCardCharactersDesc: 'تعرف على أبطال قصة Offline-Me ودوافعهم.',
    navCardLibraryTitle: 'المكتبة',
    navCardLibraryDesc: 'اقرأ مقالات وقصصًا ملهمة حول التوازن الرقمي.',
    navCardInteractiveTitle: 'اختبر نفسك',
    navCardInteractiveDesc: 'قم بتقييم عاداتك الرقمية من خلال أدوات تفاعلية.',

    // Testimonials
    testimonialsTitle: 'ماذا قالوا عن رحلتهم؟',
    testimonials: [
      { quote: 'قصة فريدة جعلتني أرى عاداتي الرقمية بشكل مختلف. شكراً لكم!', author: 'مستخدم سعيد' },
      { quote: 'الأدوات التفاعلية بسيطة ومفيدة جداً. ساعدتني على فهم أين يذهب وقتي.', author: 'قارئة' },
      { quote: 'لأول مرة أشعر بأنني أستطيع السيطرة على هاتفي، وليس العكس. مشروع ملهم!', author: 'طالب جامعي' },
    ],

    // Footer
    footerMission: 'مشروع يهدف إلى رفع الوعي حول التوازن الرقمي وتقديم أدوات عملية لحياة أكثر صحة واتصالاً بالواقع.',
    quickLinks: 'روابط سريعة',
    importantInfo: 'معلومات هامة',
    storyAndArt: 'قصة ورسوم:',
    authors: 'محمد عبد الستار - فاطمة فهمي - محمود فليفل',
    supervisedBy: 'تحت إشراف:',
    supervisors: 'د/ سحر مصطفي - د/ سماح الشهاوي',
    disclaimer: 'إخلاء مسؤولية',
    disclaimerText: 'المحتوى المقدم في هذا الموقع هو لأغراض توعوية فقط ولا يعتبر بديلاً عن الاستشارة الطبية أو النفسية المتخصصة.',
    contactUs: 'تواصل معنا',
    socialFacebook: 'فيسبوك',
    socialInstagram: 'انستغرام',
    socialTiktok: 'تيك توك',
    socialYoutube: 'يوتيوب',
    copyrightText: '© {year} Offline-Me. كل الحقوق محفوظة. | Sattar82x',
    
    // Image Studio
    studioTitle: "استوديو Offline-Me",
    studioSubtitle: "صمم صورة بأسلوب قصتنا المميز.",
    studioPlaceholder: "صف مشهدًا أو شخصية من عالم Offline-Me... وسأقوم برسمها لك بأسلوب القصة.",
    studioButton: "ارسم المشهد",
    studioLoadingMessages: [
        "جاري تحبير الظلال...",
        "فريدة تختار الألوان...",
        "اللمسات الأخيرة على المشهد...",
        "يتم مزج الألوان الآن...",
        "لحظات قليلة وتظهر اللوحة..."
    ],
    studioResultTitle: "تحفتك الفنية جاهزة!",
    studioError: "عذراً، حدث خطأ أثناء إنشاء الصورة. قد يكون هذا بسبب سياسات الأمان أو مشكلة في الاتصال. حاول وصفًا مختلفًا.",
    studioActionSave: "حفظ الصورة",
    studioActionRetry: "إعادة المحاولة",
    studioActionCopy: "نسخ الوصف",
    studioAspectRatio: "أبعاد الصورة:",
    aspect_1_1: "مربع",
    aspect_4_3: "أفقي",
    aspect_3_4: "عمودي",
    aspect_16_9: "عريض",
    aspect_9_16: "قصة",
    
    // About Project
    aboutProjectContent: `## I. الهوية والرسالة الأساسية
**"Offline-Me: فصلت عشان أعيش"** هو مشروع تخرج رقمي متكامل يهدف إلى معالجة ظاهرة الإدمان على الهواتف الذكية (Nomophobia) والعزلة الاجتماعية الناتجة عنها، وذلك من خلال منهجية فريدة تجمع بين **السرد القصصي البصري العميق** و **المحتوى التوعوي التفاعلي** المُعزَّز بالذكاء الاصطناعي.
*   **القصة المحورية:** تتبع المنصة الرحلة الدرامية للبطلة **فريدة (17 عامًا)** على مدى ثمانية فصول، حيث تتصاعد عزلتها الرقمية، وتؤدي إلى الانهيار، لتنتهي رحلتها بالتعافي واكتساب التوازن.
*   **الأسلوب الفني والإخراجي:** يعتمد المشروع على أسلوب بصري هجين (Hybrid Aesthetic) يمزج بين **الظلال الحادة والواقعية القوية (Marvel/Vertigo Style)** وبين **الرمزية اللونية المأخوذة من المانجا**. التناقض البصري هو جوهر القصة: **الضوء الأزرق البارد** (رمز الإدمان والعزلة) مقابل **الضوء الأصفر الدافئ** (رمز العائلة والتعافي).
## II. مخرجات المشروع الرقمية والوظيفية
تم تصميم الموقع ليكون امتدادًا حيويًا للقصة، حيث يجمع بين الفن والوظيفة والتفاعل:
1.  **القصة المصورة المتسلسلة (Webtoon):** العرض البصري لـ **49 لوحة** فنية عالية الدقة، مُنفَّذة بأسلوب التمرير العمودي (Vertical Scroll) لتعزيز الإيقاع الدرامي.
2.  **مركز القياس التفاعلي:** يضم الموقع اختبارين لتقييم سلوك المستخدم:
    *   **اختبار Nomophobia التفاعلي:** أداة لتقييم مستوى إدمان الموبايل (10 أسئلة).
    *   **اختبار ساعات الاستخدام:** أداة لقياس عدد الساعات التي يقضيها المستخدم على هاتفه، مع تقديم رؤى تحليلية فورية.
3.  **أقسام المحتوى التفاعلي:** يتضمن الموقع أقسامًا مُتخصصة مثل **"بيانات ورؤى"** (للمعلومات والنصائح المدعمة بالحقائق)، **"تصفح المكتبة"** (للمقالات والتجارب السابقة)، و**أداة المساعد الذكي** (AI Assistant) للإجابة على استفسارات المستخدمين حول الإدمان الرقمي.
4.  **أداة رسم الصور (AI Comic Generator):** تم تصميم أداة ذكاء اصطناعي لرسم الصور على طريقة قصتنا المصورة (الأسلوب الهجين) كأحد مخرجات المشروع.
5.  **الانتشار الرقمي:** إنشاء محتوى رقمي متكامل (إنفوجرافيك، فيديوجرافيك، فيديوهات قصصية) وربطه بصفحات السوشيال ميديا للمشروع.
## III. طاقم العمل والإشراف الأكاديمي
هذا المشروع هو نتاج جهود فريق من طلاب **ماجستير الإعلام الرقمي والأمن المعلوماتي** بكلية الإعلام، **جامعة القاهرة**، دفعة 2025/2026.
**الإشراف الأكاديمي:**
تم المشروع تحت إشراف الدكتورة **سحر مصطفي** والدكتورة **سماح الشهاوي**.
**فريق التنفيذ:**
تكون فريق المشروع من ثلاثة أعضاء، حيث تولى كل منهم محورًا تخصصيًا:
*   **محمد عبد الستار:** مهندس الحلول التكنولوجية والذكاء الاصطناعي (AI Solutions Architect)؛ مسؤول عن **التوليد البصري والتقني للقصة** (صور، محتوى، وبناء البنية التحتية للموقع).
*   **محمود فليفل:** صانع المحتوى السردي والدرامي (Narrative Content Developer)؛ مسؤول عن **الرؤية القصصية، وكتابة السيناريو الأدبي والإخراج الدرامي** (وكذلك سيناريوهات حلقات البودكاست).
*   **فاطمة فهمي:** قائد إدارة المشروع والتسويق الرقمي (Digital Marketing & Project Governance)؛ مسؤولة عن **تنظيم سير العمل، وإدارة الحملات الترويجية عبر السوشيال ميديا**.
**الهدف النهائي:** يهدف مشروع "Offline-Me" إلى تحويل السرد القصصي إلى أداة للتوعية والتحفيز، ليُثبت أن فهم الأزمة والاعتراف بها هو الخطوة الأولى نحو إيجاد التوازن واستعادة الحياة الحقيقية.`,
  },
  en: {
    // General
    tagline: 'Your Journey Towards Digital Balance',
    subTagline: 'Turn your screen struggle into a recovery journey and discover practical tools for a better balance.',
    mainQuote: 'Story: Offline-Me',
    subQuote: 'Join a unique journey to restore balance and connect with reality.',
    ctaReadStory: 'Read the Full Story',
    quizSectionTitle: 'Test Yourself: Are You a Phone Addict?',
    quizSectionSubtitle: 'Discover how attached you are to your phone with this short quiz and get insights into your digital habits.',
    quizSectionCTA: 'Start the Quiz',
    readChapterButton: 'Read Chapter',
    backToArchive: 'Back to Archive',
    watchIllustratedStory: 'Watch the Illustrated Story',
    byAuthor: 'By: {author}',
    readMore: 'Read More',
    backToLibrary: 'Back to Library',
    age: '{age} years old',
    prevChapter: 'Previous Chapter',
    nextChapter: 'Next Chapter',
    allChapters: 'Browse All Chapters',
    chapterLabel: 'Ch. {id}',
    loadingContent: 'Loading...',

    // Page Titles
    pageTitle_home: 'Home',
    pageTitle_story: 'The Story',
    pageTitle_insights: 'Data & Insights',
    pageTitle_interactive: 'Test Yourself',
    pageTitle_explore: 'Library',
    pageTitle_about: 'About the Project',
    
    // Quick Access Toolbar
    quickAccessChatbot: 'AI Assistant',
    quickAccessStudio: 'Studio',
    quickAccessExplore: 'Explore',
    quickAccessAbout: 'About Project',
    aboutSubtitle: 'More about the project and its creators',
    aboutFacultyLogoAlt: 'Faculty of Mass Communication - Cairo University Logo',
    exploreTheStory: 'Explore The Story',
    exploreProjectSections: 'Project Sections',

    // Header Navigation
    navStory: 'Story',
    navInsights: 'Insights',
    navInteractive: 'Interactive',
    navLibrary: 'Library',
    navAbout: 'About',

    // Story Archive & Characters
    storyArchiveTitle: 'Story Archive',
    storyArchiveSubtitle: 'Browse the chapters of the "Offline-Me" illustrated story.',
    characterProfilesTitle: 'Story Characters and Their Roles',
    characters: [
      { id: 'farida', name: 'Farida', age: 17, role: 'The protagonist in a struggle with herself', description: 'A smart and talented young woman who has fallen into the trap of digital isolation, searching for a way back to her real life.' },
      { id: 'father', name: 'Mohammed (Father)', age: 50, role: 'Suppressed sorrow and a firm decision', description: 'Symbolizes regret for letting things get this far, and making a tough decision for the love of his daughter.' },
      { id: 'mother', name: 'Laila (Mother)', age: 45, role: 'Unconditional support and containment', description: 'Represents the compassionate heart of the family, offering love and support even in the toughest times.' },
      { id: 'omar', name: 'Omar (Brother)', age: 12, role: 'Innocent attempts and sincere communication', description: 'Represents innocence and an attempt to understand what is happening, offering simple ways to reconnect with his sister.' },
    ],
    storyChapters: [
        { id: 1, title: 'Chapter 1: The Double Room and the Silent Table', summary: 'A silent family dinner highlights 17-year-old Farida\'s digital isolation, her father\'s pain, and her room\'s visual split between reality and social media.', fullContent: chapter1EN },
        { id: 2, title: 'Chapter 2: The First Crack.. Cry of the Black Rose', summary: 'Farida\'s disconnect deepens as she prioritizes internet over family, while an old, misunderstood social media post reveals her silent cry for help.', fullContent: chapter2EN },
        { id: 3, title: 'Chapter 3: The Unveiling.. The World in a Hum', summary: 'Farida\'s dissociation intensifies into a "psychological coma," leading to her failing a class, but a tragic news about another student serves as a shocking wake-up call.', fullContent: chapter3EN },
        { id: 4, title: 'Chapter 4: The Great Collapse.. The Price of a Lie', summary: 'The conflict peaks when Farida\'s father confronts her lies and smashes her phone, triggering a complete emotional breakdown and a painful realization for Farida.', fullContent: chapter4EN },
        { id: 5, title: 'Chapter 5: The Calm Before the Storm (A New Page)', summary: 'The family begins a slow reconciliation with a new "no-screen" rule, leading to an honest, trust-rebuilding conversation between Farida and her father.', fullContent: chapter5EN },
        { id: 6, title: 'Chapter 6: The New Seed (Shared Action)', summary: 'The family\'s healing becomes a shared activity as they plant a white rose symbolizing hope. Farida achieves small victories, and warmth returns to the dinner table.', fullContent: chapter6EN },
        { id: 7, title: 'Chapter 7: The Confrontation (Declaring Victory)', summary: 'Farida publicly shares her story in a powerful school presentation, transforming her personal struggle into a source of inspiration and guidance for others.', fullContent: chapter7EN },
        { id: 8, title: 'Chapter 8: The Calm (True Blooming)', summary: 'A new calm settles over the family. The story concludes with Farida on the rooftop at sunset, her white rose in full bloom, symbolizing her renewed life.', fullContent: chapter8EN },
    ],

    // Insights Zone
    insightsZoneTitle: 'Data & Insights',
    insightsZoneSubtitle: 'Facts and figures to help you better understand the impact of screens on our lives.',
    infographic_emotional: {
      title: 'Psychological and Emotional Impact',
      points: [
        '<b>Increased Anxiety and Depression:</b> Studies have linked excessive phone use to higher rates of anxiety and depression, especially among teenagers.',
        '<b>Sleep Disturbances:</b> The blue light emitted from screens disrupts melatonin production, affecting sleep quality.',
        '<b>Poor Concentration:</b> Constant task-switching and notifications reduce the brain\'s ability for deep focus.',
        '<b>Feelings of Loneliness:</b> Despite digital connection, excessive use can lead to social isolation in the real world.'
      ],
      conclusion: 'Your mental health is the priority.'
    },
    infographic_nomophobia: {
      title: 'What is "Nomophobia"?',
      points: [
        '<b>Definition:</b> It stands for "No-Mobile-Phobia," and it means the fear of being without a mobile phone or unable to use it.',
        '<b>Symptoms:</b> Include severe anxiety, stress when the battery runs low or signal is lost, and compulsive checking of the phone.',
        '<b>Prevalence:</b> Nearly 66% of the population suffers from some form of nomophobia.',
        '<b>The Solution:</b> It starts with acknowledging the problem and gradually implementing "digital detox" periods.'
      ],
      conclusion: 'Freedom from fear begins with awareness.'
    },
    infographic_global: {
      title: 'Global Statistics',
      points: [
        '<b>Average Usage:</b> The average person spends about <b>3 hours and 15 minutes</b> on their phone daily.',
        '<b>Number of Touches:</b> We touch our phones an average of <b>2,617 times</b> per day.',
        '<b>Phone Checking:</b> 58% of smartphone users check their phones every hour, even during the night.',
        '<b>Generation Z:</b> Members of this generation spend up to <b>9 hours</b> a day in front of screens.'
      ],
      conclusion: 'The numbers don\'t lie, it\'s time for a review.'
    },
    infographic_recovery: {
      title: 'The Path to Recovery',
      points: [
        '<b>Small Steps:</b> Start by setting phone-free zones or times (like the bedroom or during meals).',
        '<b>Turn Off Notifications:</b> Disable all non-essential notifications to reduce interruptions.',
        '<b>Healthy Alternatives:</b> Find hobbies and activities that don\'t require screens to fill your free time.',
        '<b>Seek Support:</b> Talk to friends, family, or a professional if you feel you\'ve lost control.'
      ],
      conclusion: 'Recovery is a journey, and every step matters.'
    },
    infographic_tips: {
      title: '5 Simple Steps to Reduce Screen Time',
      points: [
        '<b>Track Your Time:</b> Use built-in apps to see where your digital time goes. Awareness is the first step.',
        '<b>Schedule "Screen-Free" Times:</b> Dedicate at least one hour per day without any screens.',
        '<b>Organize Your Home Screen:</b> Remove distracting apps from your home screen and place them in folders.',
        '<b>Use "Grayscale" Mode:</b> It makes the screen less appealing and reduces the urge to scroll.',
        '<b>Charge Your Phone Outside the Bedroom:</b> Invest in a traditional alarm clock to avoid using your phone right before sleep and after waking up.'
      ],
      conclusion: 'Controlling your day starts with controlling your screen.'
    },
    infographic_physical: {
        title: 'The Physical Impact of Screen Time',
        points: [
            '<b>Digital Eye Strain:</b> Causes dry eyes, blurred vision, and headaches from constant staring at screens.',
            '<b>"Text Neck":</b> Bending over the phone puts severe pressure on the neck and spine, causing chronic pain.',
            '<b>Hand and Wrist Pain:</b> Repetitive use can lead to tendonitis and carpal tunnel syndrome.',
            '<b>Sedentary Lifestyle:</b> Prolonged sitting increases the risk of obesity and heart disease.'
        ],
        conclusion: 'Your body deserves a break from the screen.'
    },
    // Interactive Zone
    interactiveZoneTitle: 'Test Yourself',
    interactiveZoneSubtitle: 'Interactive tools to help you assess and understand your digital habits.',
    quizTitle: 'Digital Addiction Test',
    quizProgress: 'Question {current} of {total}',
    quizQuestions: [
      { question: 'Is the first thing you do when you wake up to check your phone?', options: [{ text: 'Always', score: 3 }, { text: 'Sometimes', score: 2 }, { text: 'Rarely', score: 1 }] },
      { question: 'Do you feel anxious or stressed when your phone battery is low?', options: [{ text: 'Yes, very much', score: 3 }, { text: 'A little', score: 2 }, { text: 'I don\'t care', score: 1 }] },
      { question: 'Do you use your phone while eating meals with others?', options: [{ text: 'Often', score: 3 }, { text: 'Sometimes', score: 2 }, { text: 'Very rarely', score: 1 }] },
      { question: 'Do you find it difficult to concentrate on one task without checking your phone?', options: [{ text: 'Yes, constantly', score: 3 }, { text: 'Somewhat', score: 2 }, { text: 'No, I can focus', score: 1 }] },
      { question: 'Do you prefer to spend your free time scrolling on your phone rather than doing another hobby?', options: [{ text: 'Yes, most of the time', score: 3 }, { text: 'Sometimes', score: 2 }, { text: 'Rarely', score: 1 }] },
      { question: 'Does your phone use affect your sleep quality (e.g., staying up late)?', options: [{ text: 'Yes, significantly', score: 3 }, { text: 'Sometimes', score: 2 }, { text: 'No, it doesn\'t affect it', score: 1 }] },
      { question: 'Have you felt guilty or annoyed about the amount of time you spend on your phone?', options: [{ text: 'Yes, a lot', score: 3 }, { text: 'A little', score: 2 }, { text: 'I haven\'t felt that', score: 1 }] },
      { question: 'Have you tried to reduce your phone use and failed?', options: [{ text: 'Yes, several times', score: 3 }, { text: 'I tried once', score: 2 }, { text: 'I haven\'t tried', score: 1 }] },
      { question: 'Has your phone use negatively affected your personal relationships or work/studies?', options: [{ text: 'Yes, noticeably', score: 3 }, { text: 'Maybe a little', score: 2 }, { text: 'No, not at all', score: 1 }] },
      { question: 'Do you feel the need to respond immediately to messages and notifications as soon as they arrive?', options: [{ text: 'Yes, always', score: 3 }, { text: 'Sometimes', score: 2 }, { text: 'No, I can wait', score: 1 }] },
    ],
    quizResults: {
      good: { title: 'Good Control!', description: 'You have a healthy and balanced relationship with your phone. Keep up these great habits!' },
      warning: { title: 'In the Danger Zone', description: 'You have some habits that could lead to excessive attachment. It\'s time to mindfully monitor your usage.' },
      danger: { title: 'High Addiction Level!', description: 'Your phone use is significantly impacting your life. It is crucial to take serious steps to regain control.' },
    },
    retakeQuizButton: 'Retake Quiz',
    quizSeeInsightsButton: 'Insights that may help you regain your balance',
    quizExploreLibraryButton: 'Browse the library to find helpful articles',
    suggestionInsights: 'Data & Insights',
    suggestionLibrary: 'Browse Library',
    suggestionTitle: 'For more information and tips...',
    usageTrackerTitle: 'Usage Hours Counter',
    usageTrackerSubtitle: 'How many hours do you spend on your phone daily? Choose the closest range.',
    usageTrackerHourRanges: [
        { text: '0-1 hours', value: 1, range: 'less than an hour' },
        { text: '1-3 hours', value: 3, range: '1 to 3 hours' },
        { text: '4-6 hours', value: 6, range: '4 to 6 hours' },
        { text: '7-9 hours', value: 9, range: '7 to 9 hours' },
        { text: '10-12 hours', value: 12, range: '10 to 12 hours' },
        { text: 'More than 12 hours', value: 15, range: 'more than 12 hours' },
    ],
    usageTrackerResults: {
        good: { title: 'Your usage is in the safe range', description: 'You control your screen time well.' },
        warning: { title: 'Your usage is high and requires attention', description: 'Try to allocate more time to non-digital activities.' },
        danger: { title: 'Your usage is in the danger zone', description: 'This level of use can negatively affect your health and relationships.' },
    },
    usageResultText: 'You spend <b>{range}</b> of your day.',
    usageResultPercentage: '{percentage}% of your day is lost!',
    // Explore Library
    libraryTitle: 'Library',
    librarySubtitle: 'Inspiring articles and stories to help you on your journey to digital balance.',
    catAll: 'All',
    catArticles: 'Articles',
    catStories: 'Inspiring Stories',
    articles: [
        { id: 1, category: 'articles', title: 'The Psychology of Smartphone Addiction', author: 'Offline-Me Team', content: article1EN },
        { id: 2, category: 'stories', title: 'My Digital Detox Journey', author: 'Inspiring Story', content: article2EN },
        { id: 3, category: 'articles', title: 'The Effect of Blue Light on Sleep and Health', author: 'Simplified Scientific Research', content: article3EN },
        { id: 4, category: 'articles', title: 'Digital Minimalism: A Practical Guide to a More Focused Life', author: 'Offline-Me Team', content: article4EN },
        { id: 5, category: 'articles', title: 'Understanding Fear of Missing Out (FOMO) in the Age of Social Media', author: 'Psychological Analysis', content: article5EN },
        { id: 6, category: 'stories', title: 'Reconnecting with Nature: How I Swapped Scrolling for Hiking', author: 'Inspiring Story', content: article6EN },
        { id: 7, category: 'stories', title: 'The Joy of a "Dumb" Phone Experiment', author: 'Inspiring Story', content: article7EN },
        { id: 8, category: 'stories', title: 'From Likes to Letters: Rediscovering Old Hobbies', author: 'Inspiring Story', content: article8EN },
    ],
    // Chatbot
    chatbotTitle: 'AI Assistant: Offline-Me AI',
    chatbotSubtitle: 'Ask anything about digital balance',
    welcomeMessage: 'Hello! I\'m here to help you on your journey towards digital balance. How can I assist you today?',
    inputPlaceholder: 'Type your message here...',
    sendButton: 'Send',
    faqs: [
      'What is phone addiction?',
      'How can I reduce screen time?',
      'What are the symptoms of nomophobia?',
      'Give me a quick tip.',
      'What is digital minimalism?',
      'How can I help a friend?',
      'What are the physical effects?',
      'How do I start a digital detox?'
    ],
    // Landing Nav Grid
    exploreTitle: 'Explore Project Sections',
    navCardInsightsTitle: 'Data & Insights',
    navCardInsightsDesc: 'Discover important facts and figures about the impact of screens.',
    navCardCharactersTitle: 'Character Profiles',
    navCardCharactersDesc: 'Get to know the heroes of the Offline-Me story and their motivations.',
    navCardLibraryTitle: 'Library',
    navCardLibraryDesc: 'Read inspiring articles and stories about digital balance.',
    navCardInteractiveTitle: 'Test Yourself',
    navCardInteractiveDesc: 'Evaluate your digital habits with interactive tools.',

    // Testimonials
    testimonialsTitle: 'What they said about their journey',
    testimonials: [
      { quote: 'Farida\'s story made me see my own digital habits differently. Thank you!', author: 'Happy User' },
      { quote: 'The interactive tools are simple and very helpful. They helped me understand where my time goes.', author: 'A Reader' },
      { quote: 'For the first time, I feel like I can control my phone, not the other way around. Inspiring project!', author: 'University Student' },
    ],
    
    // Footer
    footerMission: 'A project aimed at raising awareness about digital balance and providing practical tools for a healthier, more connected life.',
    quickLinks: 'Quick Links',
    importantInfo: 'Important Info',
    storyAndArt: 'Story and Art:',
    authors: 'Mohamed Abd El-Sattar - Fatma Fahmy - Mahmoud Fleifel',
    supervisedBy: 'Supervised by:',
    supervisors: 'Dr. Sahar Mostafa - Dr. Samah El-Shahawy',
    disclaimer: 'Disclaimer',
    disclaimerText: 'The content provided on this site is for awareness purposes only and is not a substitute for professional medical or psychological advice.',
    contactUs: 'Contact Us',
    socialFacebook: 'Facebook',
    socialInstagram: 'Instagram',
    socialTiktok: 'Tiktok',
    socialYoutube: 'YouTube',
    copyrightText: '© {year} Offline-Me. All rights reserved. | Sattar82x',

    // Image Studio
    studioTitle: "Offline-Me Studio",
    studioSubtitle: "Create an image in our distinctive story style.",
    studioPlaceholder: "Describe a scene or character from the world of Offline-Me... and I'll draw it for you in the story's style.",
    studioButton: "Draw the Scene",
    studioLoadingMessages: [
        "Inking the shadows...",
        "Farida is choosing the colors...",
        "Final touches on the scene...",
        "Mixing the colors now...",
        "The artwork will appear in just a moment..."
    ],
    studioResultTitle: "Your masterpiece is ready!",
    studioError: "Sorry, an error occurred while creating the image. This may be due to safety policies or a connection issue. Try a different description.",
    studioActionSave: "Save Image",
    studioActionRetry: "Try Again",
    studioActionCopy: "Copy Prompt",
    studioAspectRatio: "Aspect Ratio:",
    aspect_1_1: "Square",
    aspect_4_3: "Landscape",
    aspect_3_4: "Portrait",
    aspect_16_9: "Widescreen",
    aspect_9_16: "Story",

    // About Project
    aboutProjectContent: `## I. Core Identity and Mission
**"Offline-Me: I Disconnected to Live"** is an integrated digital graduation project aimed at addressing the phenomenon of smartphone addiction (Nomophobia) and the resulting social isolation. It employs a unique methodology that combines **deep visual storytelling** with **interactive, AI-enhanced educational content**.
*   **Central Story:** The platform follows the dramatic eight-chapter journey of the protagonist, **Farida (17 years old)**, as her digital isolation escalates, leading to a breakdown, and culminating in her recovery and the discovery of balance.
*   **Artistic Style and Direction:** The project utilizes a Hybrid Aesthetic, blending **sharp shadows and strong realism (Marvel/Vertigo Style)** with **color symbolism drawn from Manga**. Visual contrast is the story's core: **cold blue light** (symbolizing addiction and isolation) versus **warm yellow light** (symbolizing family and recovery).
## II. Digital and Functional Project Outputs
The website is designed as a dynamic extension of the story, combining art, functionality, and interaction:
1.  **Webtoon Series:** A visual presentation of **49 high-definition art panels**, executed in a vertical scroll format to enhance the dramatic pacing.
2.  **Interactive Assessment Center:** The site features two tests to evaluate user behavior:
    *   **Interactive Nomophobia Test:** A 10-question tool to assess the level of mobile phone addiction.
    *   **Usage Hours Test:** A tool to measure the number of hours a user spends on their phone, providing immediate analytical insights.
3.  **Interactive Content Sections:** The site includes specialized sections like **"Data & Insights"** (for fact-based information and tips), **"Browse Library"** (for articles and past experiences), and an **AI Assistant** to answer user queries about digital addiction.
4.  **AI Comic Generator:** An AI tool was designed to generate images in our comic's hybrid style as a project deliverable.
5.  **Digital Outreach:** Creation of integrated digital content (infographics, videographics, story videos) linked to the project's social media pages.
## III. Team and Academic Supervision
This project is the result of the efforts of a team of **Master of Digital Media and Information Security** students at the Faculty of Mass Communication, **Cairo University**, class of 2025/2026.
**Academic Supervision:**
The project was supervised by Dr. **Sahar Mostafa** and Dr. **Samah El-Shahawy**.
**Execution Team:**
The project team consisted of three members, each handling a specialized focus:
*   **Mohamed Abd El-Sattar:** AI Solutions Architect; responsible for the **visual and technical generation of the story** (images, content, and website infrastructure).
*   **Mahmoud Fleifel:** Narrative Content Developer; responsible for the **story vision, literary and dramatic scriptwriting** (as well as podcast episode scripts).
*   **Fatma Fahmy:** Digital Marketing & Project Governance Lead; responsible for **workflow organization and managing promotional campaigns across social media**.
**Ultimate Goal:** The "Offline-Me" project aims to transform storytelling into a tool for awareness and motivation, proving that understanding and acknowledging the crisis is the first step toward finding balance and reclaiming real life.`,
  }
};