export const PROJECT_CATEGORIES = [
  "Website",
  "Application",
  "UI/UX Design",
  "Graphic Design",
] as const;

// ديناميكي: أي كاتالوج جديد تضيفيه من الداشبورد يطلع بروحه فلتر
export type ProjectCategory = string;

export interface ProjectDetails {
  en?: string;
  ar?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  gradient: string;
  category: ProjectCategory;
  tools?: string[];
  prototypeLink?: string;
  designFileLink?: string;
  imageSrc?: string;
  imageAlt?: string;
  websiteLink?: string;
  videoLink?: string;
  facebookLink?: string;
  instagramLink?: string;
  tiktokLink?: string;
  snapchatLink?: string;
  createdAt?: string;
  appLink?: string;
  apkLink?: string;
  details?: ProjectDetails;
  gallery?: string[];
}

const DEFAULT_PROJECT_GRADIENT = "from-purple-400 to-pink-400";

/**
 * Use this helper when adding a new project below.
 * It keeps optional fields consistent and lets you focus on the project content.
 */
export function createProject(project: Omit<Project, "gradient"> & { gradient?: string }): Project {
  return {
    gradient: DEFAULT_PROJECT_GRADIENT,
    ...project,
  };
}

/*
  Copy this example, paste it at the end of projectsData, then replace the values:

  createProject({
    id: "unique-project-id",
    title: "Project name",
    description: "A short description shown on the project card.",
    category: "فيديو", // أو Snap Filter / دعوات / أي اسم — يطلع فلتر جديد تلقائيا
    tools: ["Photoshop", "Illustrator"],
    imageSrc: "/images/project-cover.png",
    imageAlt: "Project preview",
    details: {
      en: "The full project description in English.",
      ar: "وصف المشروع الكامل بالعربية.",
    },
    gallery: [
      "/images/project-screen-1.png",
      "/images/project-screen-2.png",
    ],
  }),

  Notes:
  - Add the image files to public/images first.
  - Keep id unique and use lowercase letters with hyphens.
  - category حر: أي صنف جديد يظهر كفلتر وحده.
*/

export const projectsData: Project[] = [
  createProject({
    id: "lmapi-libya.netlify",
    title: "LMAPI",
    description: "A live website project built for showcase.",
    category: "Website",
    tools: ["Html", "Css", "JavaScript"],
    websiteLink: "https://lmapi-libya.netlify.app/",
    gradient: "from-sky-400 to-indigo-500",
    details: {
      en: "Discover the rich heritage of Libyan traditional medicine. Explore a comprehensive digital database of medicinal and aromatic plants found in Libya, their uses, properties, and cultural significance.",
      ar: "اكتشف التراث الغني للطب التقليدي الليبي. استعرض قاعدة بيانات رقمية شاملة للنباتات الطبية والعطرية الموجودة في ليبيا، مع معلومات عن استخداماتها وخصائصها وأهميتها الثقافية.",
    },
  }),


  //*********************************************************************/
  // {
  //   id: "my-flutter-app",
  //   title: "My Flutter App",
  //   description: "A Flutter application demo with APK download.",
  //   category: "Application",
  //   tools: ["Flutter"],
  //   appLink: "https://example.com/app-page",
  //   apkLink: "https://example.com/my-app.apk",
  //   gradient: "from-teal-400 to-cyan-500",
  //   details: {
  //     en: "A demo app listed as a project with a download link.",
  //     ar: "تطبيق تجريبي مع رابط تنزيل APK.",
  //   },
  // },


  //*********************************************************************/

  {
  id: "daily-spark",
  title: "Daily Spark",
  description: "A modern habit-tracking mobile application designed to make daily consistency simple and motivating.",
  category: "UI/UX Design",
  tools: ["Figma", "Google Stitch"],
  //prototypeLink: "YOUR_DAILY_SPARK_FIGMA_PROTOTYPE_LINK",
  designFileLink: "https://www.figma.com/design/higaPZ7cAvQk6YyJyByfGy/DailySpark?node-id=0-1&t=fwPELDNh8HbA4OYQ-1",
  imageSrc: "/images/section one.png",
  imageAlt: "Daily Spark habit tracking app interface preview",
  gradient: "from-orange-400 to-amber-400",
  details: {
    en: "Daily Spark is a habit-tracking mobile application designed to help users build consistent routines without overwhelming them with complex productivity systems. The app focuses on simple daily actions, visible progress, streaks, and a calm user experience, with features for managing habits, tracking progress, viewing habit details, and managing personal settings.",
    ar: "Daily Spark هو تطبيق محمول لتتبع العادات، صُمم لمساعدة المستخدمين على بناء روتين يومي مستمر بطريقة بسيطة ومحفزة دون تعقيد أو إغراقهم بإحصائيات وأنظمة إنتاجية معقدة. يركز التطبيق على العادات اليومية، ومتابعة التقدم، والسلاسل اليومية، مع تجربة هادئة وسهلة لإدارة العادات، واستعراض تفاصيلها، ومتابعة التقدم، وإدارة الإعدادات الشخصية."
  },
  gallery: [
    "/images/daily screens 1.png",
    "/images/daily screens 2.png",
    ],
  },

  
  {
    id: "GeoVision-app",
    title: "GeoVision",
    description: "An AI-powered mineral and rock identification mobile application.",
    category: "UI/UX Design",
    tools: ["Figma"],
    //prototypeLink: "https://www.figma.com/proto/UtAcTkUZRAB04y6hOU134e/GeoVision?node-id=134-2&t=sTJwIb5yZyo1eDYi-1",
    designFileLink: "https://www.figma.com/design/UtAcTkUZRAB04y6hOU134e/GeoVision?node-id=134-2&t=sTJwIb5yZyo1eDYi-1",
    imageSrc: "/images/GeoVision.png",
    imageAlt: "GeoVision AI app interface preview",
    gradient: "from-purple-400 to-pink-400",
    details: {
      en: "GeoVision is an AI-powered mobile application designed to identify minerals and rocks using computer vision. It provides users with intelligent scan results, confidence scores, mineral information, and an organized library and history for exploring and managing their discoveries.",
      ar: "GeoVision هو تطبيق محمول مدعوم بالذكاء الاصطناعي وتقنيات الرؤية الحاسوبية، يهدف إلى التعرف على المعادن والصخور من خلال الصور والفحص الذكي. يوفر التطبيق نتائج تحليلية مع نسبة الثقة، ومعلومات تفصيلية عن المعادن، بالإضافة إلى مكتبة وسجل منظم لاستكشاف الاكتشافات وإدارتها."
    },
    gallery: [
      "/images/UI Screen 1.png",
      "/images/UI screen 2.png"
    ],
  },
  
  
  {
    id: "masgi-app",
    title: "Masgi App",
    description: "A beautifully crafted traditional recipe digital library.",
    category: "UI/UX Design",
    tools: ["Figma"],
    //prototypeLink: "https://www.figma.com/proto/tsDL4qx1sMHKzXpL9ZX0oM/msagy?node-id=1-1531&t=dfpjWvrMF0Bz6BPP-1",
    designFileLink: "https://www.figma.com/design/tsDL4qx1sMHKzXpL9ZX0oM/msagy?node-id=0-1&t=jGM3UXtncCWrc3ft-1",
    imageSrc: "/images/cover.png",
    imageAlt: "Masgi app interface preview",
    gradient: "from-purple-400 to-pink-400",
    details: {
      en: "A unified digital hub for Libyan and international recipes. Masgi eliminates the hassle of scattered sources, offering a seamless experience that blends authentic heritage with global culinary diversity.",
      ar: "مرجع رقمي موحد يجمع وصفات المطبخ الليبي والعالمي. يهدف 'مسقي' إلى إنهاء تشتت الوصفات، ليقدم رحلة طهي سهلة وممتعة تجمع بين أصالة التراث وتنوع النكهات."
    },
    gallery: [
      "/images/UX screens.png",
      "/images/UX screens 2.png"
    ],
  },
  
  
  {
    id: "neo-wallet",
    title: "Neo Wallet",
    description: "A sleek and modern financial/crypto wallet interface.",
    category: "UI/UX Design",
    tools: ["Figma"],
    //prototypeLink: "https://www.figma.com/proto/0eoeGyge1eSqp7nxq598cM/neo-wallet?node-id=115-3&t=jAtuUf15moMerlEd-1",
    designFileLink: "https://www.figma.com/design/0eoeGyge1eSqp7nxq598cM/neo-wallet?node-id=115-3&t=IL32i1KSR6b2INFL-1",
    imageSrc: "/images/neoWallet cover.png",
    imageAlt: "Neo Wallet app interface preview",
    gradient: "from-lavender-400 to-purple-500",
    details: {
       en: "A smart finance wallet that merges an intuitive user interface with robust security, transforming complex daily financial management into a clear, reliable, and effortless experience.A stylized UI/UX concept focused on digital wellness and premium content organization.",
      ar: "محفظة مالية ذكية تدمج بين واجهة مستخدم بديهية ومعايير أمان عالية، لتبسيط عملياتك المالية اليومية وجعلها أكثر وضوحاً وموثوقية.",
       },
       gallery: [
      "/images/neowallet screens.png",
      "/images/neowallet screens 2.png"
    ],
  },
  

  {
    id: "aura",
    title: "AURA",
    description: "An elegant UI/UX design case study.",
    category: "UI/UX Design",
    tools: ["Figma"],
    //prototypeLink: "https://www.figma.com/proto/SnMw6CKtZ6NYpwCZrxou1b/Aura?node-id=0-1&t=1FejJllJKoeB2G2R-1",
    designFileLink: "https://www.figma.com/design/SnMw6CKtZ6NYpwCZrxou1b/Aura?node-id=167-2&t=Smqf0X9Vn1yeNJWY-1",
    imageSrc: "/images/aura cover.png",
    imageAlt: "Aura app interface preview",
    gradient: "from-purple-500 to-indigo-500",
    details: {
       en: "A premium fragrance shopping application that combines an extensive scent library with an AI-powered matching engine, analyzing your preferences to curate the perfect fragrance for your unique personality.",
      ar: "تطبيق تسوق للعطور الفاخرة يدمج بين تصفح المكتبة الغنية وميزة 'أوجد راحتك'؛  حيث يحلل الذكاء الاصطناعي تفضيلاتك ليقترح عليك العطور التي تتناغم مع شخصيتك بدقة ",
        },
    gallery: [
      "/images/aura UI screens.png",
      "/images/aura UI screens 2.png"
    ],
  },


  // {
  //   id: "roboleg-app",
  //   title: "Roboleg App",
  //   description: "An innovative mobile application interface integrated with assistive voice-controlled tech.",
  //   category: "UI/UX Design",
  //   tools: ["Figma"],
  //   prototypeLink: "https://www.example.com/roboleg-prototype",
  //   designFileLink: "https://www.figma.com/file/roboleg-app",
  //   gradient: "from-pink-400 to-purple-400"
  // },


   //*********************************************************************/
  
  
 {
    id: "brand-logo-set",
    title: "Lipstick Design",
    description: "A beautifully crafted lipstick product design artwork.",
    category: "Graphic Design",
    tools: ["Photoshop"],
    gradient: "from-emerald-400 to-cyan-500",
    imageSrc: "/images/lipstick add.jpg",
    imageAlt: "Lipstick design artwork",
    details: {
      en: "A refined product design composition focused on color, material, and premium brand presentation.",
      ar: "تصميم منتج راقي يركز على الألوان والمواد والعرض المتميز للعلامة التجارية.",
    },
  },


  {
    id: "event-poster",
    title: "Perfume Design",
    description: "An elegant perfume bottle design artwork.",
    category: "Graphic Design",
    tools: ["Photoshop"],
    gradient: "from-orange-400 to-rose-500",
    imageSrc: "/images/perfume add.jpg",
    imageAlt: "Perfume design artwork",
    details: {
      en: "A luxurious perfume concept that highlights fragrance bottle styling and rich typography.",
      ar: "تصميم عبوة عطر فاخر يبرز شكل الزجاجة والطباعة الغنية.",
    },
  }
];
