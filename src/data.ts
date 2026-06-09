/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Project,
  Activity,
  Report,
  Equipment,
  Certificate,
  GalleryItem,
  ContactInfo,
  UserProfile,
  ProjectCategory,
} from "./types";

// الترجمات والعناوين العربية للتصنيفات
export const categoryTranslations: Record<string, string> = {
  "Computer Networks": "شبكات الحاسب المتقدمة",
  "Internet Infrastructure": "البنية التحتية للإنترنت والربط",
  "CCTV Systems": "أنظمة المراقبة الأمنية CCTV",
  "Wireless Communications": "الاتصالات اللاسلكية والـ Microwave",
  "Servers and Data Centers": "الخوادم ومراكز البيانات",
  "Access Control Systems": "أنظمة التحكم بالدخول والبيومتري",
  "Web Systems Development": "تطوير ويب والأنظمة البرمجية",
  "Technical Support": "الدعم الفني والتقني المتكامل",
};

export const equipmentCategoryTranslations: Record<string, string> = {
  network: "أجهزة الشبكات والربط",
  server: "الخوادم والأنظمة الافتراضية",
  radio: "أنظمة الراديو واللاسلكي",
  cctv: "كاميرات وأنظمة المراقبة",
  comm: "أنظمة الاتصالات وVoIP",
  infra: "البنية التحتية والكابلات",
};

export const statusTranslations: Record<string, string> = {
  completed: "مكتمل",
  ongoing: "قيد التنفيذ",
  planned: "مخطط له",
  active: "يعمل بكفاءة",
  maintenance: "تحت الصيانة",
  backup: "احتياطي نشط",
};

export const userProfile: UserProfile = {
  fullName: "المهندس محمد حسن مطرود",
  title: "مهندس اتصالات وشبكات متقدمة | أنظمة التحكم والإنترنت",
  bio: "مهندس متخصص ذو خبرة تزيد عن 8 سنوات في تصميم وتطوير شبكات الاتصالات، وصيانة البنى التحتية المتطورة للإنترنت، وإدارة أنظمة المراقبة والتحكم المتقدمة. متخصص في أنظمة الراوتينغ والـ Switching للشركات الكبرى، وحلول الألياف الضوئية، وتكامل بروتوكولات التحكم الصناعية والأجهزة الذكية.",
  photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400",
  joinedDate: "2018",
  stats: {
    projectsCount: 24,
    uptimeMetric: "99.98%",
    managedDevices: 342,
    activeSites: 12,
  },
};

export const contactInfo: ContactInfo = {
  phone: "+966 50 782 1199",
  email: "control.mogma@gmail.com",
  whatsapp: "https://wa.me/966507821199",
  linkedin: "https://linkedin.com/in/eng-mohammed-matroud",
  location: "الرياض، المملكة العربية السعودية",
};

export const initialProjects: Project[] = [
  {
    id: "proj-1",
    title: "ترقية البنية التحتية لشبكة الألياف الضوئية للشركة الرئيسية",
    description: "تصميم وتنفيذ شبكة ألياف ضوئية FTTH فائقة السرعة لدعم نقل البيانات بين الأقسام المختلفة وأقسام التحكم المركزية.",
    date: "2025-11-15",
    status: "completed",
    category: "Internet Infrastructure",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=600",
    client: "الشركة الوطنية للتقنية",
    details: "شمل المشروع تمديد كابلات ألياف ضوئية مدرعة لمسافة 4 كيلومترات، وتركيب أجهزة ربط عابرة للسرعة بمعدل 10Gbps، مع عمل اختبارات OTDR لضمان كفاءة الإشارة والسلامة التشغيلية.",
  },
  {
    id: "proj-2",
    title: "تأسيس النظام الأمني وكاميرات المراقبة للفرع الصناعي",
    description: "تركيب وتشغيل شبكة كاميرات مراقبة IP عالية الدقة (CCTV) مع نظام تغذية PoE وخوادم تخزين متطورة بموثوقية 24/7.",
    date: "2026-02-10",
    status: "completed",
    category: "CCTV Systems",
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=600",
    client: "مجموعة الصناع الحديثة",
    details: "تثبيت 120 كاميرا IP بدقة 4K خارجية وداخلية من ماركة Hanwha، مع ربطها بوحدات تحكم ومصفوفات تخزين NVR بقدرة تخزينية تدوم لـ 90 يوماً من الفيديو الدائم.",
  },
  {
    id: "proj-3",
    title: "تطوير لوحة التحكم والربط البرمجي لأنظمة المراقبة الصناعية",
    description: "برمجة وتطبيق نظام ويب لمراقبة حالة خوادم الشبكة وأجهزة ميكروتيك وحالة الـ Ring اللاسلكي بشكل فوري.",
    date: "2026-04-01",
    status: "ongoing",
    category: "Web Systems Development",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600",
    client: "إدارة التحكم بالأنظمة الرقمية",
    details: "تطبيق لوحة تحكم تفاعلية مبنية بلغة TypeScript ومثبتة على خادم محلي لربط بروتوكول SNMP وتنبيه فريق الصيانة عبر قنوات الاتصال الذكية فور حصول انقطاع.",
  },
  {
    id: "proj-4",
    title: "إعادة هيكلة مركز البيانات الافتراضي وشبكة الخوادم",
    description: "إعداد خوادم Dell PowerEdge ونظام بيئة العمل الافتراضية VMware ESXi لتوزيع الأحمال واستضافة التطبيقات الداخلية للشبكة.",
    date: "2025-08-25",
    status: "completed",
    category: "Servers and Data Centers",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=600",
    client: "الوزارة والمرافق الخدمية",
    details: "تركيب خواديم فئة Blade وتوزيع الشبكات الافتراضية vLAN وتطبيق بروتوكولات حماية وتجزيء الشبكات للسيطرة على الاختراقات وضمان سلامة البيانات.",
  },
  {
    id: "proj-5",
    title: "مشروع الربط اللاسلكي بعيد المدى للمواقع النائية (Microwave)",
    description: "تصميم شبكة اتصالات لاسلكية باستخدام أجهزة Ubiquiti AirFiber للربط بنبضات ميكروية بسرعة تداول تزيد عن 1Gbps.",
    date: "2026-05-12",
    status: "ongoing",
    category: "Wireless Communications",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=600",
    client: "موقع الآبار والإنشاءات الشمالي",
    details: "حل مشكلة انقطاع الإنترنت عن المواقع البعيدة بمقدار 18 كم، وتثبيت الأبراج وحسابات زاوية الاستقطاب وتخميد التداخل الراديوي لضمان استقرار الإرسال التام.",
  },
  {
    id: "proj-6",
    title: "تثبيت أنظمة التحكم بالدخول والأبواب الذكية (Biometric Access)",
    description: "تكامل أنظمة قراءة البصمة والبطاقات الذكية وبوابات الدخول ومزامنتها لحظياً مع خادم نظام الموارد البشرية المركزي.",
    date: "2025-03-05",
    status: "completed",
    category: "Access Control Systems",
    image: "https://images.unsplash.com/photo-1508873696983-2df519f0397e?auto=format&fit=crop&q=80&w=600",
    client: "المركز الإداري التقني",
    details: "تركيب بوابات دوارة ونقاط تحكم مدمجة من شركة Suprema مدعومة بنظام تغذية كهربائي للطوارئ للتأكيد على استمرارية العمل حتى في سيناريوهات انقطاع الطاقة.",
  }
];

export const initialActivities: Activity[] = [
  {
    id: "act-1",
    title: "صيانة طارئة وفحص اللحامات لخط الفايبر المغذي للموقع الرئيسي",
    date: "2026-06-05",
    department: "صيانة الألياف الضوئية",
    description: "بعد الإبلاغ عن انخفاض في سرعة الاستجابة وارتفاع الـ Latency بين خوادم المقر الفرعي والمركز، تم استخدام جهاز OTDR لتحديد موقع الخلل وتم العثور على انحناء حاد في الكابل الهوائي الخارجي. تم تصحيح مسار الكابل وإعادة اللحام بالاكتساب الضوئي والتحقق من كفاءة الربط بالكامل.",
    images: ["https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=600"],
    attachments: [
      { name: "تقرير_قراءات_OTDR_مجمع.pdf", size: "1.4 MB", url: "#" }
    ],
  },
  {
    id: "act-2",
    title: "برمجة وبدء تفعيل بروتوكول BGP وتوجيه المسارات المزدوجة",
    date: "2026-05-28",
    department: "إدارة وتخطيط الشبكات",
    description: "تم الانتهاء بنجاح من إعداد جلسة BGP ثنائية مع مزودي الخدمة (STC و Mobily) كآلية Failover متكاملة لضمان عدم انقطاع الإنترنت عن الأنظمة الحساسة بغرفة السيرفرات عند تعطل أحد الخطوط.",
    images: ["https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&q=80&w=600"],
    attachments: [
      { name: "خريطة_توجيه_المسارات_الرئيسية.png", size: "720 KB", url: "#" }
    ],
  },
  {
    id: "act-3",
    title: "توسعة نظام كاميرات المراقبة IP للمستودعات المركزية الجديدة",
    date: "2026-05-15",
    department: "الأنظمة الأمنية وCCTV",
    description: "إضافة 14 كاميرا مراقبة بدقة عالية لمحيط المستودع الجنوبي، مع تمديد قنوات الأنابيب البلاستيكية المقاومة للحرائق وتجهيز سويتشات PoE من شركة Cisco لإيصال البيانات والكهرباء بأمان تام.",
    images: ["https://images.unsplash.com/photo-1524484478789-34944d4c202d?auto=format&fit=crop&q=80&w=600"],
    attachments: []
  }
];

export const initialReports: Report[] = [
  {
    id: "rep-1",
    title: "التقرير الفني الشامل لسلامة واستقرار الشبكة اللاسلكية",
    type: "monthly",
    date: "2026-05-31",
    author: "محمد حسن مطرود",
    summary: "يلخص هذا التقرير جودة الإرسال الترددي ونسبة التشويش لروابط الميكروويف والوصلات اللاسلكية بين منشآت المبنى خلال شهر مايو 2026، مع تحديد نقاط الضعف وتوصيات تحسين معدلات الانعكاس.",
    metrics: [
      { label: "معدل استقرار الإشارة (SLA)", value: "99.98%" },
      { label: "حجم نقل البيانات الكلي", value: "48.2 TB" },
      { label: "متوسط الـ Ping لمبنى الإدارة", value: "4ms" }
    ],
    fileUrl: "#",
    fileSize: "2.8 MB"
  },
  {
    id: "rep-2",
    title: "تقرير استكمال مشروع إعداد الخوادم وتخزين البيانات SAN",
    type: "project",
    date: "2026-04-12",
    author: "محمد حسن مطرود",
    summary: "توثيق فني لكيفية إعداد وتهيئة مصفوفة التخزين SAN من شركة HP وتوزيع الأقسام المشتركة، مع كود النسخ الاحتياطي التلقائي ومؤشرات الأداء للغرفة المبردة.",
    metrics: [
      { label: "السعة التخزينية المفعلة", value: "120 TB" },
      { label: "معدل القراءة والكتابة العشوائي IOPS", value: "45,000" },
      { label: "نجاح اختبار التعافي من الكوارث", value: "100%" }
    ],
    fileUrl: "#",
    fileSize: "4.1 MB"
  },
  {
    id: "rep-3",
    title: "التقرير الدوري لصيانة أنظمة التحكم والحماية ومبردات السيرفرات",
    type: "maintenance",
    date: "2026-05-02",
    author: "محمد حسن مطرود",
    summary: "مراجعة دورية لدرجات الحرارة داخل القاعة الساخنة والباردة لمركز البيانات، والتأكد من صيانة مبردات الدقة الحجمية واختبار تشغيل تيار الطوارئ (UPS).",
    metrics: [
      { label: "درجة حرارة مركز البيانات", value: "19°C - 21°C" },
      { label: "جهد تيار الطوارئ الفعلي", value: "225V" },
      { label: "زمن استجابة الصيانة الوقائية", value: "15 دقيقة" }
    ],
    fileUrl: "#",
    fileSize: "1.9 MB"
  }
];

export const initialEquipment: Equipment[] = [
  {
    id: "eq-1",
    name: "Cisco Catalyst 9300L Series",
    category: "network",
    model: "C9300L-48UXG-4X",
    brand: "Cisco",
    status: "active",
    description: "موجه توصيل مخصص للشركات المتقدمة، يدعم طاقة الـ PoE+ على 48 منفذ بسرعة 10G وبميزات عالية في جدار الحماية اللامركزي.",
    ipAddress: "10.0.10.15",
    location: "مرجل مركز البيانات - الرف رقم 2",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: "eq-2",
    name: "MikroTik CCR2004 Core Router",
    category: "network",
    model: "CCR2004-1G-12S+2XS",
    brand: "MikroTik",
    status: "active",
    description: "وجهة التوجيه السحابية والتحكم في الإنترنت. يمتلك 12 منفذاً بسرعة 10G SFP+ لفلترة وتوزيع سرعات الإنترنت للعملاء والموظفين.",
    ipAddress: "192.168.88.1",
    location: "غرفة التحكم المغناطيسي - الرف الاستراتيجي",
    image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: "eq-3",
    name: "Dell PowerEdge R750 Server",
    category: "server",
    model: "R750-Dual-Xeon",
    brand: "Dell",
    status: "active",
    description: "خادم مجهز بمعالج Xeon ثنائي لتشغيل أكثر من 40 بيئة تشغيل افتراضية، يضم أنظمة التحكم الأمنية وقواعد البيانات والخدمات.",
    ipAddress: "10.0.10.22",
    location: "غرفة السيرفرات الحصينة 1",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: "eq-4",
    name: "Ubiquiti AirFiber 5X HD",
    category: "radio",
    model: "AF-5XHD",
    brand: "Ubiquiti",
    status: "active",
    description: "وصلة رادار لاسلكية مخصصة للربط الدقيق طويل المدى بتردد 5GHz لدعم أعلى قدرة طاقة نقل منخفضة التشوش للربط الفوري.",
    ipAddress: "192.168.100.55",
    location: "برج الإرسال الشمالي - الارتفاع 45م",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: "eq-5",
    name: "Hanwha Wisenet NVR 64-Channel",
    category: "cctv",
    model: "XRN-6410B4",
    brand: "Hanwha Techwin",
    status: "active",
    description: "جهاز تسجيل الفيديو الشبكي بسعة 64 قناة وكوديك ضغط مزدوج فائق الذكاء h.265 وواجهة تصفح متكاملة ونظام احتياطي مدمج.",
    ipAddress: "10.0.40.100",
    location: "غرفة أمن وسلامة المنشآت",
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=200"
  }
];

export const initialCertificates: Certificate[] = [
  {
    id: "cert-1",
    title: "Cisco Certified Network Professional (CCNP Enterprise)",
    organization: "Cisco Systems",
    date: "2024-03-12",
    credentialId: "CCNP-48192-A89",
    image: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&q=80&w=400",
    skills: ["Advanced Routing", "SD-WAN Switching", "IP SLA Security", "Automated DevOps Protocols"]
  },
  {
    id: "cert-2",
    title: "MikroTik Certified Network Associate (MTCNA)",
    organization: "MikroTik Latvia",
    date: "2023-01-22",
    credentialId: "MTCNA-9981-R54",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=400",
    skills: ["RouterOS Configuration", "Firewalling & Queues", "PPPoE Bridge Tunneling", "Wireless AP Networking"]
  },
  {
    id: "cert-3",
    title: "CompTIA Security+",
    organization: "CompTIA",
    date: "2025-06-18",
    credentialId: "SEC-9021-AA98",
    image: "https://images.unsplash.com/photo-1510519138101-570d1dca3d66?auto=format&fit=crop&q=80&w=400",
    skills: ["Cryptography Standards", "Risk Management & Mitigation", "Network Infrastructure Audits"]
  }
];

export const initialGallery: GalleryItem[] = [
  {
    id: "g-1",
    title: "الرفوف الرئيسية لمركز البيانات وأجهزة السويتشات",
    category: "installations",
    date: "2026-03-10",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=600",
    description: "أناقة تنظيم الكابلات وعمل تلوين المسارات لتسهيل الصيانة واستبدال الأجهزة المعطوبة."
  },
  {
    id: "g-2",
    title: "عملية لحام ألياف ضوئية دقيقة في الحقل الخارجي",
    category: "maintenance",
    date: "2026-04-05",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=600",
    description: "استخدام آلة اللحام المتطورة بالربط النواتي للحصول على جودة إشارة بخسائر صفرية dBs."
  },
  {
    id: "g-3",
    title: "تركيب عوازل الرطوبة فوق صواري الإرسال اللاسلكي",
    category: "maintenance",
    date: "2026-05-20",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=600",
    description: "حجب المؤثرات الجوية وصدمات الطقس لتدوم معدات Microwave لسنوات دون اهتزاز."
  },
  {
    id: "g-4",
    title: "المشاركة الفعالة في الملتقى السنوي للأمن السيبراني والمراقبة",
    category: "events",
    date: "2025-10-14",
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=600",
    description: "جلسة حوارية ناقشت دمج إنترنت الأشياء والتحكم في الشبكات الصناعية وإجراءات السلامة الرقمية."
  }
];
