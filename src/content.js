import {basePath} from './routes.js';
import {seoServices} from './seo-services.js';

const texts = {
  en: {
    skip: 'Skip to content',
    preview: 'Website preview · business verification pending',
    menu: 'Menu',
    services: 'Services',
    projects: 'Projects',
    about: 'About',
    process: 'Process',
    quote: 'Get a quote',
    heroEyebrow: 'UAE INTERIOR FIT-OUT',
    headline: 'Built finishes\nwith purpose.',
    heroText: 'Gypsum, ceilings, painting and interior fit-out support for villas, offices, retail spaces and commercial interiors across the UAE.',
    request: 'Request a quotation',
    explore: 'Explore services',
    concept: 'Company project reference image',
    cap1: 'Interior finishing',
    cap2: 'Residential & commercial',
    cap3: 'Quotation enquiries',
    expertise: 'OUR EXPERTISE',
    servicesTitle: 'Specialist finishing for practical, polished spaces.',
    servicesText: 'From gypsum and false ceilings to paint, wallpaper and finishing coordination, every service is presented with a clear scope and straightforward enquiry path.',
    portfolio: 'SELECTED WORK',
    projectsTitle: 'Recent company reference work.',
    projectNote: 'Client-supplied reference photographs; project attribution and scope await approval.',
    aboutKicker: 'WHO WE ARE',
    aboutTitle: 'Practical execution with a premium finish.',
    aboutText: 'Abdul Halim Mohammed Technical Services Est. supports interior finishing requirements with a hands-on approach to planning, coordination and execution.',
    talk: 'Discuss your project',
    processKicker: 'FROM ENQUIRY TO HANDOVER',
    processTitle: 'A clear, client-friendly process.',
    start: 'LET’S GET STARTED',
    quoteTitle: 'Tell us about your project.',
    quoteText: 'Share your location, required work and timeline so the team can review your brief and respond through WhatsApp or email.',
    demoNotice: 'Prepare a draft for review. No enquiry is automatically sent; use the listed phone or email to contact the company.',
    name: 'Your name',
    phone: 'Phone / WhatsApp',
    location: 'Project location',
    service: 'Service required',
    details: 'Project details',
    consent: 'I agree to use these details for this quotation request.',
    prepare: 'Prepare enquiry',
    footText: 'Gypsum, false ceilings, painting, partitions and finishing support for UAE interior projects.',
    links: 'Explore',
    connect: 'Connect',
    previewFoot: 'Website concept',
    all: 'All',
    choose: 'Select a service',
    more: 'Discuss this service',
    demo: 'Company reference image',
    contactPending: 'Contact details unavailable',
    followPending: 'Official social links pending',
    resultTitle: 'Enquiry preview:',
    copy: 'Copy enquiry',
    copied: 'Copied',
    send: 'Open WhatsApp to send',
    emailSend: 'Open email draft',
    invalid: 'Please complete the form correctly.',
    projectReal: 'Client-supplied reference gallery',
    liveNotice: 'Review your details and send your enquiry through WhatsApp or email. No customer database is stored on this website.',
    empty: 'No projects in this category yet.',
    enquiry: 'Quotation enquiry',
    area: 'Service areas'
  },
  ar: {
    skip: 'انتقل إلى المحتوى',
    preview: 'معاينة الموقع · التحقق من بيانات الشركة قيد الاستكمال',
    menu: 'القائمة',
    services: 'الخدمات',
    projects: 'المشاريع',
    about: 'عن الشركة',
    process: 'آلية العمل',
    quote: 'اطلب عرض سعر',
    heroEyebrow: 'تشطيبات داخلية في الإمارات',
    headline: 'تشطيبات متقنة\nبهدف واضح.',
    heroText: 'أعمال الجبس والأسقف المستعارة والدهانات ودعم التشطيبات الداخلية للفلل والمكاتب والمحلات والمساحات التجارية في دولة الإمارات.',
    request: 'اطلب عرض سعر',
    explore: 'استكشف الخدمات',
    concept: 'صورة مرجعية من أعمال الشركة',
    cap1: 'تشطيبات داخلية',
    cap2: 'سكني وتجاري',
    cap3: 'استفسارات عروض الأسعار',
    expertise: 'خبراتنا',
    servicesTitle: 'تشطيبات متخصصة لمساحات عملية وأنيقة.',
    servicesText: 'من الجبس والأسقف المستعارة إلى الدهان وورق الجدران وتنسيق التشطيبات، تقدم كل خدمة بنطاق واضح ومسار تواصل مباشر.',
    portfolio: 'نماذج من الأعمال',
    projectsTitle: 'أعمال مرجعية للشركة.',
    projectNote: 'صور مرجعية مقدمة من العميل؛ نطاق المشاريع بانتظار الاعتماد.',
    aboutKicker: 'من نحن',
    aboutTitle: 'تنفيذ عملي وتشطيب راقٍ.',
    aboutText: 'تقدم مؤسسة عبدالحليم محمد للخدمات الفنية أعمال التشطيبات الداخلية من خلال نهج عملي في التخطيط والتنسيق والتنفيذ.',
    talk: 'ناقش مشروعك',
    processKicker: 'من الاستفسار إلى التسليم',
    processTitle: 'خطوات واضحة وسهلة للعميل.',
    start: 'لنبدأ',
    quoteTitle: 'أخبرنا عن مشروعك.',
    quoteText: 'شارك موقع المشروع والخدمات المطلوبة والجدول الزمني ليتمكن الفريق من مراجعة الطلب والرد عبر واتساب أو البريد.',
    demoNotice: 'جهّز مسودة للمراجعة. لا يرسل الموقع أي طلب تلقائياً؛ استخدم الهاتف أو البريد المدرج للتواصل.',
    name: 'اسمك',
    phone: 'الهاتف / واتساب',
    location: 'موقع المشروع',
    service: 'الخدمة المطلوبة',
    details: 'تفاصيل المشروع',
    consent: 'أوافق على استخدام هذه البيانات لطلب عرض السعر.',
    prepare: 'جهّز الاستفسار',
    footText: 'الجبس والأسقف المستعارة والدهانات والقواطع وخدمات التشطيبات للمشاريع داخل الإمارات.',
    links: 'استكشف',
    connect: 'تواصل',
    previewFoot: 'مفهوم الموقع',
    all: 'الكل',
    choose: 'اختر خدمة',
    more: 'ناقش هذه الخدمة',
    demo: 'صورة مرجعية للشركة',
    contactPending: 'بيانات التواصل غير متاحة',
    followPending: 'روابط التواصل الرسمية غير متاحة حالياً',
    resultTitle: 'معاينة الاستفسار:',
    copy: 'نسخ الاستفسار',
    copied: 'تم النسخ',
    send: 'افتح واتساب للإرسال',
    emailSend: 'افتح مسودة البريد',
    invalid: 'يرجى استكمال النموذج بشكل صحيح.',
    projectReal: 'معرض الصور المرجعية المقدمة',
    liveNotice: 'راجع بياناتك ثم أرسل الاستفسار عبر واتساب أو البريد. لا يحتفظ هذا الموقع بقاعدة بيانات للعملاء.',
    empty: 'لا توجد مشاريع في هذه الفئة حالياً.',
    enquiry: 'طلب عرض سعر',
    area: 'مناطق الخدمة'
  }
};

const services = [
  {
    id: 'gypsum',
    en: ['Gypsum, partitions & decorative works', 'Gypsum partitions, wall systems, decorative bulkheads and practical space-shaping solutions.'],
    ar: ['الجبس والقواطع والأعمال الديكورية', 'قواطع جبسية وأنظمة جدران وتفاصيل ديكورية وحلول عملية لتشكيل المساحات.']
  },
  {
    id: 'ceilings',
    en: ['False ceilings & light partitions', 'Suspended ceilings, feature details and coordinated ceiling solutions for homes and commercial interiors.'],
    ar: ['الأسقف المستعارة والقواطع الخفيفة', 'أسقف معلقة وتفاصيل مميزة وحلول سقف منسقة للمنازل والمساحات التجارية.']
  },
  {
    id: 'painting',
    en: ['Painting, wallpaper & finishing', 'Interior painting, decorative finishes, wallpaper fixing and finish coordination for a cleaner final result.'],
    ar: ['الدهانات وورق الجدران والتشطيبات', 'دهانات داخلية وتشطيبات ديكورية وتركيب ورق جدران وتنسيق نهائي للمظهر الأفضل.']
  }
];

const examples = [
  { category: 'ceilings', title: 'Auditorium interior fit-out', titleAr: 'تشطيب قاعة داخلية', image: '/firstProject/assets/hero-1672.webp', description: '', descriptionAr: '' },
  { category: 'gypsum', title: 'Gypsum corridor ceiling', titleAr: 'سقف جبسي لممر داخلي', image: '/firstProject/assets/partition-867.webp', description: '', descriptionAr: '' },
  { category: 'painting', title: 'Reception finishing concept', titleAr: 'تشطيب استقبال', image: '/firstProject/assets/finish-1672.webp', description: '', descriptionAr: '' }
];

const steps = {
  en: [
    ['Share the brief', 'Tell the team what work you need, where the site is and what type of property you have.'],
    ['Review the scope', 'Discuss drawings, photos, measurements, service access and finish expectations.'],
    ['Receive the quote', 'The team reviews the requirements and responds with the next step for quotation or inspection.'],
    ['Coordinate delivery', 'Once agreed, execution and finishing are coordinated around the approved scope.']
  ],
  ar: [
    ['أرسل المتطلبات', 'أخبر الفريق بنوع العمل المطلوب وموقع المشروع ونوع العقار.'],
    ['راجع النطاق', 'ناقش الرسومات والصور والقياسات والوصول للخدمات وتوقعات التشطيب.'],
    ['استلم عرض السعر', 'يراجع الفريق المتطلبات ثم يرد بالخطوة التالية لعرض السعر أو المعاينة.'],
    ['نسّق التنفيذ', 'بعد الاتفاق يتم تنسيق التنفيذ والتشطيبات وفق النطاق المعتمد.']
  ]
};

const about = {
  en: [
    'Quotation-first communication through WhatsApp and email',
    'Suitable for villas, offices, retail units and light commercial interiors',
    'Support for gypsum, ceilings, paint, wallpaper and finishing coordination'
  ],
  ar: [
    'تواصل مباشر لطلبات الأسعار عبر واتساب والبريد',
    'مناسب للفلل والمكاتب والمحلات والمساحات التجارية الخفيفة',
    'دعم لأعمال الجبس والأسقف والدهانات وورق الجدران وتنسيق التشطيبات'
  ]
};

const W = {
  en: {
    headings: ['What work do you need?', 'Tell us about the property.', 'Choose your project preferences.', 'Review and send your enquiry.'],
    help: ['Select one or more services to get started.', 'Pick the closest match; estimates are fine.', 'Select your approximate area, timescale and budget.', 'Enter your contact details, review your answers, then prepare the enquiry.'],
    groups: ['Service', 'Property type', 'Emirate', 'Approximate area', 'Timeline', 'Budget (AED, optional)'],
    previous: 'Back', next: 'Continue', review: 'Prepare enquiry', step: 'Step', name: 'Full name', phone: 'Mobile / WhatsApp', notes: 'Optional notes',
    agree: 'I agree to share these details with the contractor when I send this enquiry', summary: 'Your project brief', error: 'Choose the required options before continuing.',
    preview: 'Prepared – not sent', copy: 'Copy enquiry', sent: 'Copied', email: 'Open email draft', whatsapp: 'Open WhatsApp', noSend: 'Use the available contact methods to send your request.',
    after: 'Next: discuss the project, receive a tailored quote, then confirm the agreed scope.', supportTitle: 'Support enquiry', category: 'Issue category', ref: 'Project / quote reference (optional)',
    message: 'Describe the issue', emailLabel: 'Email address (optional)', prepSupport: 'Prepare complaint email', noTicket: 'No ticket has been created automatically. Use the generated message to contact the business.', choose: 'Choose an issue', supportEmail: 'Open support email draft', supportInfo: 'Tell us the issue and the best way to contact you.'
  },
  ar: {
    headings: ['ما العمل المطلوب؟', 'أخبرنا عن العقار.', 'اختر تفاصيل المشروع.', 'راجع استفسارك وأرسله.'],
    help: ['اختر خدمة واحدة أو أكثر للبدء.', 'اختر أقرب خيار؛ التقدير مقبول.', 'اختر المساحة التقريبية والمدة والميزانية.', 'أدخل بيانات الاتصال وراجع الإجابات ثم جهّز الاستفسار.'],
    groups: ['الخدمة', 'نوع العقار', 'الإمارة', 'المساحة التقريبية', 'الجدول الزمني', 'الميزانية (درهم، اختياري)'],
    previous: 'السابق', next: 'متابعة', review: 'جهّز الاستفسار', step: 'الخطوة', name: 'الاسم الكامل', phone: 'رقم الهاتف / واتساب', notes: 'ملاحظات اختيارية',
    agree: 'أوافق على مشاركة هذه البيانات مع المقاول عند إرسال الاستفسار', summary: 'ملخص المشروع', error: 'اختر الخيارات المطلوبة قبل المتابعة.',
    preview: 'تم التجهيز – لم يُرسل', copy: 'نسخ الاستفسار', sent: 'تم النسخ', email: 'افتح مسودة البريد', whatsapp: 'افتح واتساب', noSend: 'استخدم وسائل التواصل المتاحة لإرسال الطلب.',
    after: 'الخطوة التالية: مناقشة المشروع واستلام عرض السعر ثم اعتماد النطاق.', supportTitle: 'استفسار دعم', category: 'نوع المشكلة', ref: 'مرجع المشروع أو عرض السعر (اختياري)',
    message: 'اشرح المشكلة', emailLabel: 'البريد الإلكتروني (اختياري)', prepSupport: 'جهّز بريد الشكوى', noTicket: 'لم تُنشأ تذكرة تلقائياً. استخدم الرسالة الجاهزة للتواصل مع الشركة.', choose: 'اختر المشكلة', supportEmail: 'افتح مسودة الدعم', supportInfo: 'أخبرنا بالمشكلة وطريقة التواصل المناسبة.'
  }
};

const opt = [
  [...services.map(s => [s.id, s.en[0], s.ar[0]]),...seoServices.map(s=>[s.id,s.en.title,s.ar.title])],
  [['villa','Villa / home','فيلا / منزل'],['flat','Apartment','شقة'],['office','Office','مكتب'],['retail','Retail / commercial','متجر / تجاري'],['other','Other / not sure','أخرى / غير متأكد']],
  [['dubai','Dubai','دبي'],['abudhabi','Abu Dhabi','أبوظبي'],['sharjah','Sharjah','الشارقة'],['ajman','Ajman','عجمان'],['rak','Ras Al Khaimah','رأس الخيمة'],['fujairah','Fujairah','الفجيرة'],['uaq','Umm Al Quwain','أم القيوين'],['unsure','Not sure','غير متأكد']],
  [['small','Under 50 m²','أقل من 50 م²'],['medium','50–150 m²','50–150 م²'],['large','150–500 m²','150–500 م²'],['xl','500+ m²','500+ م²'],['unknown','Not sure','غير متأكد']],
  [['urgent','As soon as possible','في أقرب وقت'],['month','Within a month','خلال شهر'],['quarter','Within 3 months','خلال 3 أشهر'],['flexible','Flexible / planning','مرن / تخطيط']],
  [['under5','Below 5,000','أقل من 5,000'],['5to15','5,000–15,000','5,000–15,000'],['15to50','15,000–50,000','15,000–50,000'],['50plus','50,000+','50,000+'],['unsure','Not decided / prefer not to say','غير محدد / أفضل عدم الإفصاح']]
];

export { texts, services, examples, steps, about, W, opt };
