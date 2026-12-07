import { withBase } from "@/lib/base-path";
import type { BilingualText } from "./portfolio";

export interface ProjectSlide {
  src: string;
  caption: BilingualText;
}

export interface ProjectMilestone {
  label: BilingualText;
  status: "done" | "active" | "upcoming";
}

export interface ProjectVersion {
  title: BilingualText;
  description: BilingualText;
  coverImage: string;
  slides: ProjectSlide[];
  externalLink: { label: BilingualText; url: string };
}

export interface ProjectItem {
  slug: string;
  number: string;
  title: BilingualText;
  category: BilingualText;
  year: BilingualText;
  shortDesc: BilingualText;
  overview: BilingualText;
  challenge: BilingualText;
  solution: BilingualText;
  outcome: BilingualText;
  role: BilingualText;
  tools: string[];
  tags: BilingualText[];
  coverImage?: string;
  slides: ProjectSlide[];
  versions?: ProjectVersion[];
  externalLink?: { label: BilingualText; url: string };
  figmaLink?: { label: BilingualText; url: string };
  isLoadingProject?: boolean;
  loadingProgress?: number;
  milestones?: ProjectMilestone[];
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "houseplants",
    number: "01",
    title: { en: "Houseplants", fa: "اپلیکیشن مراقبت از گیاهان (Houseplants)" },
    category: { en: "UI/UX Case Study", fa: "مطالعه موردی UI/UX" },
    year: { en: "2025", fa: "۱۴۰۴" },
    shortDesc: {
      en: "A calm plant care mobile app helping beginners make confident watering decisions through a guided 'Before You Water' check.",
      fa: "اپلیکیشن موبایل مراقبت از گیاهان آپارتمانی با تمرکز بر تصمیم‌گیری آگاهانه برای آبیاری و کاهش استرس کاربران مبتدی و پرمشغله.",
    },
    overview: {
      en: "Houseplants is an independent UX/UI conceptual app built for beginner and busy plant owners. Through 4 real user interviews, I discovered that the biggest threat to houseplants isn't neglect, it's overwatering caused by uncertainty about whether the soil is actually dry.",
      fa: "Houseplants یک پروژه مفهومی مستقل UI/UX است که با هدف بهبود تصمیم‌گیری برای آبیاری گیاهان طراحی شده. از طریق مصاحبه با ۴ کاربر واقعی متوجه شدم تهدید اصلی گیاهان بی‌توجهی نیست، بلکه آبیاری بیش از حد به دلیل نداشتن سرنخ روشن از وضعیت خاک است.",
    },
    challenge: {
      en: "Users relied on rigid reminders, guesswork, or late visible stress signals, leading to anxiety and overwatering.",
      fa: "کاربران به برنامه‌های ثابت، حدس‌زدن یا علائم دیرهنگام تکیه می‌کردند که اغلب منجر به آبیاری اشتباه و نگرانی می‌شد.",
    },
    solution: {
      en: "Designed a simple 'Before You Water' soil & leaf check that explains why to water or wait, paired with photo diagnostics, gentle reminders, a growth diary, and a clean Figma UI design system.",
      fa: "طراحی یک بررسی ساده «قبل از آبیاری» که وضعیت خاک و گیاه را می‌سنجد و دلیل پیشنهاد را توضیح می‌دهد؛ در کنار تشخیص با عکس، یادآورهای بخشنده، دفترچه رشد و یک دیزاین سیستم پایه در Figma.",
    },
    outcome: {
      en: "Iterated flows from usability testing, simplifying confusing soil moisture phrasing, resulting in a calmer, trust building plant care experience.",
      fa: "بر اساس تست کاربردپذیری، عبارات مبهم رطوبت خاک ساده‌سازی شد و نتیجه تجربه‌ای آرام‌تر و مطمئن‌تر برای اعتماد کاربر به قضاوت خودش بود.",
    },
    role: {
      en: "UX Research, Flows, Wireframes & Mobile UI",
      fa: "تحقیق کاربر، جریان کاربر، وایرفریم و طراحی UI موبایل",
    },
    tools: ["Figma", "User Interviews", "Personas", "Journey Map", "Design System"],
    tags: [
      { en: "Mobile App", fa: "اپلیکیشن موبایل" },
      { en: "UX Research", fa: "تحقیق کاربر" },
      { en: "Design System", fa: "دیزاین سیستم" },
    ],
    coverImage: withBase("/portfolio/houseplants/cover.jpg"),
    slides: [
      {
        src: withBase("/portfolio/houseplants/slide-1.jpg"),
        caption: {
          en: "Context aware 'Before You Water' checks with clear, actionable watering guidance",
          fa: "بررسی هوشمند «قبل از آبیاری» با راهنمای شفاف برای تصمیم‌گیری درست",
        },
      },
      {
        src: withBase("/portfolio/houseplants/slide-2.jpg"),
        caption: {
          en: "Holistic plant care: upcoming tasks, growth milestones, health status & personal notes",
          fa: "مراقبت جامع از گیاه: کارهای پیش‌رو، نقاط عطف رشد، وضعیت سلامت و یادداشت شخصی",
        },
      },
    ],
    externalLink: {
      label: { en: "View Case Study on Behance", fa: "مشاهده کیس‌استادی کامل در Behance" },
      url: "https://www.behance.net/gallery/241570805/Houseplants-App-UX-Case-Study",
    },
    figmaLink: {
      label: { en: "View Design in Figma", fa: "مشاهده طرح در Figma" },
      url: "https://www.figma.com/design/xyW4YPIZ3ZJM69cmaY58c7/Houseplants?node-id=0-1&t=IugstdiHgtijXgC8-1",
    },
  },
  {
    slug: "snappfood",
    number: "02",
    title: { en: "Snappfood", fa: "بازطراحی اسنپ‌فود برای کاربران +40" },
    category: { en: "Accessibility UX Redesign Case Study", fa: "مطالعه موردی بازطراحی UX و دسترس‌پذیری" },
    year: { en: "2025", fa: "۱۴۰۴" },
    shortDesc: {
      en: "Self initiated UX redesign of Iran's leading food delivery app to improve readability, confidence, and checkout clarity for +40 users.",
      fa: "بازطراحی مفهومی اپلیکیشن اسنپ‌فود با هدف بهبود دسترس‌پذیری، خوانایی و ساده‌سازی فرایند سفارش برای کاربران +40.",
    },
    overview: {
      en: "Snappfood Redesign is a self initiated UX case study focused on accessibility for users aged +40. Through 4 user interviews and competitive analysis, I pinpointed key friction points that caused order abandonment.",
      fa: "بازطراحی اسنپ‌فود یک مطالعه موردی UX با تمرکز بر بهبود تجربه کاربران +40 در پیشروترین اپلیکیشن سفارش غذای ایران است که بر پایه ۴ مصاحبه کاربری و تحلیل رقبا شکل گرفت.",
    },
    challenge: {
      en: "Tiny icons, confusing address input, cluttered search results, and unclear discount code application caused stress and abandoned carts.",
      fa: "آیکون‌های کوچک، ثبت گیج‌کننده آدرس، نتایج جستجوی شلوغ و عدم شفافیت در اعمال کد تخفیف باعث استرس و رها کردن سفارش می‌شد.",
    },
    solution: {
      en: "Simplified address selection with combined map + text input, larger accessible UI controls, optional voice search, cleaner restaurant browsing, and step by step checkout clarity.",
      fa: "ساده‌سازی انتخاب آدرس با ورودی ترکیبی متن و نقشه، عناصر رابط کاربری بزرگ‌تر و خواناتر، جستجوی صوتی اختیاری و راهنمایی شفاف در مرحله نهایی‌سازی سفارش.",
    },
    outcome: {
      en: "Refined low  and high fidelity Figma prototypes across multiple usability rounds, creating a calmer, more inclusive ordering flow.",
      fa: "وایرفریم‌ها و پروتوتایپ فیگما طی چند مرحله تست کاربردپذیری بهبود یافت و به تجربه‌ای فراگیرتر و اعتمادساز برای تکمیل موفق سفارش رسید.",
    },
    role: {
      en: "UX Research, Accessibility Audit, Wireframes & Prototyping",
      fa: "تحقیق کاربر، بررسی دسترس‌پذیری، وایرفریم و پروتوتایپ",
    },
    tools: ["Figma", "Competitive Analysis", "Usability Testing", "Accessibility"],
    tags: [
      { en: "Accessibility", fa: "دسترس‌پذیری" },
      { en: "UX Redesign", fa: "بازطراحی UX" },
      { en: "Prototyping", fa: "پروتوتایپ" },
    ],
    coverImage: withBase("/portfolio/snappfood/cover-plus40.jpg"),
    slides: [
      {
        src: withBase("/portfolio/snappfood/design-1.jpg"),
        caption: {
          en: "Voice search across food, restaurant and address searches, with map based address selection",
          fa: "جستجوی صوتی غذا، رستوران و آدرس، همراه با انتخاب موقعیت روی نقشه",
        },
      },
      {
        src: withBase("/portfolio/snappfood/design-2.jpg"),
        caption: {
          en: "Larger category tiles, clearer restaurant browsing and key ordering details at a glance",
          fa: "دسته‌بندی‌های بزرگ‌تر، مرور خواناتر رستوران‌ها و نمایش شفاف اطلاعات سفارش",
        },
      },
    ],
    externalLink: {
      label: { en: "View Case Study on Behance", fa: "مشاهده کیس‌استادی کامل در Behance" },
      url: "https://www.behance.net/gallery/241599745/Snappfood-Redesign-UX-Case-Study",
    },
    figmaLink: {
      label: { en: "View Design in Figma", fa: "مشاهده طرح در Figma" },
      url: "https://www.figma.com/design/bfTY7NRdeYrD20cCzbkPWT/Snappfood?node-id=0-1&t=810K4hVPy74NFHdN-1",
    },
  },
  {
    slug: "ode-and-vow",
    number: "03",
    title: {
      en: "Ode & Vow: Burgundy & Ivory Wedding Invitations",
      fa: "Ode & Vow: دعوت‌نامه‌های عروسی بورگاندی و آیوری",
    },
    category: { en: "Interactive Web Experience", fa: "تجربه تعاملی وب (Mobile-First)" },
    year: { en: "2025", fa: "۱۴۰۴" },
    shortDesc: {
      en: "Digital wedding invitations in Burgundy and Ivory, with an animated envelope opening, live countdown, and online RSVP, designed in Canva.",
      fa: "دعوت‌نامه‌های دیجیتال عروسی در دو طرح بورگاندی و آیوری؛ شامل باز شدن پاکت، شمارش معکوس و فرم RSVP آنلاین، طراحی‌شده در Canva.",
    },
    overview: {
      en: "Ode & Vow is an interactive digital wedding invitation designed to replace traditional printed cards with a graceful, mobile first experience that keeps every event detail one smooth scroll away.",
      fa: "پروژه Ode & Vow یک وب‌سایت تعاملی برای دعوت مراسم عروسی است که با هدف جایگزینی کارت‌های سنتی با یک تجربه روان و موبایل‌محور (Mobile-First) طراحی شده است.",
    },
    challenge: {
      en: "Guests often lose paper invitations or struggle to find venue timing, dress code, and gift details, while couples have to manually track attendance.",
      fa: "ساده‌سازی اطلاع‌رسانی مراسم برای دسترسی سریع مهمانان به زمان‌بندی، لوکیشن و جزئیات و هم‌زمان ثبت منظم و لحظه‌ای حضور مهمانان (RSVP) برای زوج‌ها.",
    },
    solution: {
      en: "Built a single flow vertical scroll layout to eliminate nested mobile menus, featuring an interactive envelope reveal, clear event timeline, FAQ, and an RSVP form connected directly to a live spreadsheet.",
      fa: "پیاده‌سازی ساختار اسکرول عمودی پیوسته برای حذف سردرگمی منوهای تو در تو در موبایل، همراه با انیمیشن باز شدن پاکت، تایم‌لاین شفاف، بخش پرسش‌ها و فرم RSVP آنلاین.",
    },
    outcome: {
      en: "A responsive desktop & mobile digital invitation that feels tactile, editorial, and effortless for guests of all ages.",
      fa: "طراحی کاملاً سازگار با موبایل و دسکتاپ که حس صمیمی دعوتنامه کلاسیک را با سرعت و نظم دیجیتال ترکیب می‌کند.",
    },
    role: {
      en: "Concept, UX Structure, Visual & Responsive Web Design",
      fa: "ایده‌پردازی، ساختار UX و طراحی رابط کاربری واکنش‌گرا",
    },
    tools: ["Canva Web", "Mobile First UX", "Interactive Flow", "Responsive Layout"],
    tags: [
      { en: "Mobile First", fa: "موبایل‌محور" },
      { en: "Interactive Web", fa: "وب تعاملی" },
      { en: "RSVP Flow", fa: "فرم RSVP آنلاین" },
    ],
    coverImage: withBase("/portfolio/ode-and-vow/cover.jpg"),
    slides: [
      {
        src: withBase("/portfolio/ode-and-vow/slide-1.jpg"),
        caption: {
          en: "One invitation, adapted beautifully for mobile, tablet and desktop screens",
          fa: "نمایش هماهنگ دعوت‌نامه در موبایل، تبلت و دسکتاپ",
        },
      },
      {
        src: withBase("/portfolio/ode-and-vow/slide-2.jpg"),
        caption: {
          en: "Live countdown with an editable wedding date and time",
          fa: "شمارش معکوس زنده با قابلیت ویرایش تاریخ و ساعت مراسم",
        },
      },
      {
        src: withBase("/portfolio/ode-and-vow/slide-3.jpg"),
        caption: {
          en: "Names, photos, fonts and sections can all be edited in Canva without code",
          fa: "ویرایش نام‌ها، عکس‌ها، فونت‌ها و بخش‌ها در Canva بدون نیاز به کدنویسی",
        },
      },
      {
        src: withBase("/portfolio/ode-and-vow/slide-4.jpg"),
        caption: {
          en: "Guest names, attendance, plus ones and allergies collected in one organized RSVP sheet",
          fa: "ثبت نام مهمانان، وضعیت حضور، همراهان و حساسیت غذایی در یک جدول منظم RSVP",
        },
      },
    ],
    externalLink: {
      label: { en: "View Burgundy Live", fa: "مشاهده زنده طرح بورگاندی" },
      url: "https://odeandvow.my.canva.site/",
    },
    versions: [
      {
        title: { en: "Ivory Wedding Invitation", fa: "دعوت‌نامه عروسی آیوری" },
        description: {
          en: "An ivory invitation designed in Canva, with lace details, a custom monogram, an unfolding envelope, a live countdown and an online RSVP form.",
          fa: "دعوت‌نامه آیوری طراحی‌شده در Canva با جزئیات توری، مونوگرام اختصاصی، پاکت بازشونده، شمارش معکوس زنده و فرم RSVP آنلاین.",
        },
        coverImage: withBase("/portfolio/ode-and-vow/ivory/cover.jpg"),
        slides: [
          {
            src: withBase("/portfolio/ode-and-vow/ivory/slide-1.jpg"),
            caption: {
              en: "Elegant desktop and mobile layouts with a personalized embossed monogram",
              fa: "نمایش هماهنگ در موبایل و دسکتاپ با مونوگرام برجسته و اختصاصی",
            },
          },
          {
            src: withBase("/portfolio/ode-and-vow/ivory/slide-2.jpg"),
            caption: {
              en: "Live wedding countdown and a clear timeline for the full celebration",
              fa: "شمارش معکوس زنده تا مراسم و برنامه زمانی کامل روز عروسی",
            },
          },
          {
            src: withBase("/portfolio/ode-and-vow/ivory/slide-3.jpg"),
            caption: {
              en: "Customizable online RSVP with attendance, guests and allergy details",
              fa: "فرم RSVP آنلاین و قابل‌ویرایش برای ثبت حضور، همراهان و حساسیت‌های غذایی",
            },
          },
        ],
        externalLink: {
          label: { en: "View Ivory Live", fa: "مشاهده زنده طرح آیوری" },
          url: "https://odeandvow.my.canva.site/ivory-wedding-website",
        },
      },
    ],
  },
  {
    slug: "graphic-design",
    number: "04",
    title: { en: "Graphic Design", fa: "طراحی گرافیک (تجاری و سازمانی)" },
    category: { en: "Commercial & Brand Design", fa: "طراحی تجاری، تبلیغاتی و بسته‌بندی" },
    year: { en: "2020 to 2025", fa: "۱۳۹۹ تا ۱۴۰۴" },
    shortDesc: {
      en: "A curated archive from +5 years of corporate communication, logistics campaigns, packaging design, and social media visuals.",
      fa: "مجموعه‌ای منتخب از بیش از ۵ سال تجربه در طراحی ارتباطات سازمانی، کمپین‌های تبلیغاتی، بسته‌بندی و محتوای شبکه‌های اجتماعی.",
    },
    overview: {
      en: "Before transitioning into UI/UX, I spent over 5 years designing real world marketing visuals, print packaging, and digital campaigns for companies including Roshan Darya Pars Shipping Company and Top Pack Printing.",
      fa: "مجموعه‌ای از پروژه‌های واقعی طراحی گرافیک در حوزه ارتباطات سازمانی، بازاریابی، بسته‌بندی و شبکه‌های اجتماعی، از جمله همکاری با شرکت کشتیرانی روشن دریا پارس و شرکت چاپ تاپ پک.",
    },
    challenge: {
      en: "Communicating complex services (international freight, logistics routes, workshops, retail products) clearly while maintaining strong visual identity across print and digital.",
      fa: "انتقال مؤثر پیام‌های تخصصی (حمل‌ونقل بین‌المللی، رویدادهای آموزشی و محصولات چاپی) با حفظ یکپارچگی هویت بصری در فضای چاپ و دیجیتال.",
    },
    solution: {
      en: "Built structured campaign templates, typography hierarchy, custom product dielines/packaging, and AI assisted photomontage promotional posters.",
      fa: "طراحی قالب‌های منظم شبکه‌های اجتماعی، بسته‌بندی‌های چاپی، پوسترهای سازمانی و ترکیب تصاویر هوش مصنوعی با فتومونتاژ برای کمپین‌های تبلیغاتی.",
    },
    outcome: {
      en: "This 5 year foundation in hierarchy, color, grid alignment, and stakeholder feedback now directly elevates my UI design craft.",
      fa: "این ۵ سال تجربه در سلسله‌مراتب بصری، رنگ‌شناسی، ترکیب‌بندی و تعامل با کارفرما، امروز پشتوانه قدرتمند من در طراحی رابط کاربری است.",
    },
    role: {
      en: "Graphic Designer & Visual Content Creator",
      fa: "طراح گرافیک و تولیدکننده محتوای بصری",
    },
    tools: ["Adobe Photoshop", "Adobe Illustrator", "CorelDraw", "Canva"],
    tags: [
      { en: "Campaigns", fa: "کمپین تبلیغاتی" },
      { en: "Packaging", fa: "بسته‌بندی" },
      { en: "Social Media", fa: "شبکه‌های اجتماعی" },
    ],
    coverImage: withBase("/portfolio/graphic-design/cover-selected.jpg"),
    slides: [
      {
        src: withBase("/portfolio/graphic-design/work-1.jpg"),
        caption: {
          en: "Shipping campaign posters for import, export and container loading",
          fa: "پوسترهای کمپین کشتیرانی برای واردات، صادرات و بارگیری کانتینر",
        },
      },
      {
        src: withBase("/portfolio/graphic-design/work-2.jpg"),
        caption: {
          en: "Shipping route visuals for China, India, Europe and the UAE",
          fa: "طراحی گرافیک مسیرهای کشتیرانی چین، هند، اروپا و امارات",
        },
      },
      {
        src: withBase("/portfolio/graphic-design/work-3.jpg"),
        caption: {
          en: "RDP LINE catalogue cover, contents and company introduction",
          fa: "جلد، فهرست و معرفی شرکت در کاتالوگ روشن دریا پارس",
        },
      },
      {
        src: withBase("/portfolio/graphic-design/work-4.jpg"),
        caption: {
          en: "Catalogue spreads presenting sea, road and air freight services",
          fa: "صفحات کاتالوگ برای معرفی خدمات حمل دریایی، زمینی و هوایی",
        },
      },
      {
        src: withBase("/portfolio/graphic-design/work-5.jpg"),
        caption: {
          en: "Catalogue spreads for trading, clearance, consulting and cross stuffing",
          fa: "صفحات کاتالوگ برای تجارت، ترخیص، مشاوره و کراس استافینگ",
        },
      },
      {
        src: withBase("/portfolio/graphic-design/work-6.jpg"),
        caption: {
          en: "English company brochure introducing shipping services",
          fa: "بروشور انگلیسی معرفی شرکت و خدمات کشتیرانی",
        },
      },
      {
        src: withBase("/portfolio/graphic-design/work-7.jpg"),
        caption: {
          en: "Promotional posters for a gym, a quantum mechanics course and shipping services",
          fa: "پوسترهای تبلیغاتی باشگاه ورزشی، دوره مکانیک کوانتومی و خدمات کشتیرانی",
        },
      },
      {
        src: withBase("/portfolio/graphic-design/work-8.jpg"),
        caption: {
          en: "Company brochure for a cabinet manufacturing business",
          fa: "بروشور معرفی شرکت کابینت‌سازی",
        },
      },
      {
        src: withBase("/portfolio/graphic-design/work-9.jpg"),
        caption: {
          en: "Pollux LED bulb packaging, from print dieline to box mockup",
          fa: "بسته‌بندی لامپ LED پولوکس، از قالب چاپ تا موکاپ جعبه",
        },
      },
    ],
  },
  {
    slug: "visual-experiments",
    number: "05",
    title: { en: "Visual Experiments", fa: "آزمایش‌های بصری و فتومونتاژ" },
    category: { en: "Creative Direction & Branding", fa: "آثار خلاقانه، فتومونتاژ و برندینگ" },
    year: { en: "2023 to 2025", fa: "۱۴۰۲ تا ۱۴۰۴" },
    shortDesc: {
      en: "Personal photomontage storytelling, event posters, and the dreamy visual identity & handmade product line for Sora Handmade.",
      fa: "مجموعه آثار شخصی و تجربی در فتومونتاژ، پوسترهای خلاقانه و هویت بصری و محصولات فروشگاه آنلاین Sora Handmade.",
    },
    overview: {
      en: "A playful creative playground exploring mood, color grading, surreal photomontage, poster design, and end to end visual branding for my own online shop, Sora Handmade.",
      fa: "فضایی برای تجربه‌گری بصری، روایتگری با رنگ و نور، فتومونتاژهای خلاقانه و طراحی کامل هویت بصری، بسته‌بندی و محصولات برند Sora Handmade.",
    },
    challenge: {
      en: "Pushing beyond rigid corporate rules to experiment with lighting, surreal storytelling, and cohesive handmade lifestyle branding.",
      fa: "فراتر رفتن از قالب‌های رسمی برای تمرین روایت بصری، نورپردازی، ترکیب‌بندی آزاد و ساخت هویتی متمایز برای یک برند دست‌ساز.",
    },
    solution: {
      en: "Created surreal nature photomontages, bold music/dance workshop posters, dreamy sky inspired thank you cards, sticker sheets, and illustrated phone case collections.",
      fa: "خلق فتومونتاژهای داستانی، پوستر کارگاه جاز فانک، کارت‌های تشکر با حال‌وهوای آسمان، استیکرهای اختصاصی و طراحی قاب‌های گوشی دست‌ساز.",
    },
    outcome: {
      en: "Sharpened visual intuition, color harmony, and storytelling craft, bringing warmth and personality into every digital interface I design.",
      fa: "تقویت حس زیبایی‌شناسی، هارمونی رنگ و روایت‌گری که به هر رابط کاربری طراحی‌شده هویت و صمیمیت می‌بخشد.",
    },
    role: {
      en: "Art Direction, Photomontage & Brand Designer",
      fa: "کارگردانی هنری، فتومونتاژ و طراحی برند",
    },
    tools: ["Adobe Photoshop", "Adobe Illustrator", "Photomontage", "Brand Identity"],
    tags: [
      { en: "Photomontage", fa: "فتومونتاژ" },
      { en: "Sora Handmade", fa: "برندینگ Sora" },
      { en: "Personal Art", fa: "آثار تجربی" },
    ],
    coverImage: withBase("/portfolio/visual-experiments/cover.jpg"),
    slides: [
      {
        src: withBase("/portfolio/visual-experiments/slide-1.jpg"),
        caption: {
          en: "Trading and financial markets poster with a dramatic cinematic treatment",
          fa: "پوستر آموزش ترید و بازارهای مالی با فضاسازی سینمایی",
        },
      },
      {
        src: withBase("/portfolio/visual-experiments/slide-2.jpg"),
        caption: {
          en: "Golden stag photomontage exploring light, mood and visual storytelling",
          fa: "فتومونتاژ گوزن با شاخ‌های نورانی برای بررسی نور، حال‌وهوا و روایت بصری",
        },
      },
      {
        src: withBase("/portfolio/visual-experiments/slide-3.jpg"),
        caption: {
          en: "Neutrogena product visual with floating forms and reflections",
          fa: "فتومونتاژ محصول نوتروژینا با فرم‌های معلق و بازتاب نور",
        },
      },
      {
        src: withBase("/portfolio/visual-experiments/slide-4.jpg"),
        caption: {
          en: "Jazz Funk workshop poster, cosmic illustration and surreal moonscape",
          fa: "پوستر کارگاه Jazz Funk، تصویرسازی فضایی و فتومونتاژ سورئال",
        },
      },
      {
        src: withBase("/portfolio/visual-experiments/slide-5.jpg"),
        caption: {
          en: "Cars inspired custom phone case designs for Sora Handmade",
          fa: "طراحی قاب گوشی سفارشی با الهام از Cars برای Sora Handmade",
        },
      },
      {
        src: withBase("/portfolio/visual-experiments/slide-6.jpg"),
        caption: {
          en: "Custom phone case artwork from template and stickers to final mockup",
          fa: "طراحی قاب گوشی سفارشی از قالب و استیکرها تا موکاپ نهایی",
        },
      },
      {
        src: withBase("/portfolio/visual-experiments/slide-7.jpg"),
        caption: {
          en: "Illustrated collage phone case collection for Sora Handmade",
          fa: "مجموعه قاب‌های گوشی کلاژ و تصویرسازی‌شده برای Sora Handmade",
        },
      },
      {
        src: withBase("/portfolio/visual-experiments/slide-8.jpg"),
        caption: {
          en: "Sora Handmade thank you cards and dreamy sky brand artwork",
          fa: "کارت‌های تشکر و طراحی برند سورا با فضای رویایی آسمان",
        },
      },
    ],
  },
  {
    slug: "new-project-loading",
    number: "06",
    title: { en: "The New Project Is Loading...", fa: "پروژه جدید در حال بارگذاری..." },
    category: { en: "E Commerce UI/UX · In Progress", fa: "طراحی سایت فروشگاهی · در حال انجام" },
    year: { en: "2026 · WIP", fa: "۱۴۰۵ · در حال طراحی" },
    shortDesc: {
      en: "Currently crafting a modern women's clothing boutique e commerce website, focused on effortless browsing, styling inspiration, and smooth mobile checkout.",
      fa: "در حال طراحی یک وب‌سایت فروش لباس زنانه برای فروشگاه؛ با تمرکز بر تجربه خرید راحت، راهنمای سایز شفاف و پرداخت روان در موبایل.",
    },
    overview: {
      en: "This project is actively in the oven! I'm currently designing an e commerce website for a women's clothing boutique, combining warm editorial fashion photography with intuitive filtering, clear sizing guidance, and a frictionless checkout flow.",
      fa: "این پروژه همین الان در حال طراحی و تکمیل است! دارم روی وب‌سایت فروشگاهی یک مغازه لباس زنانه کار می‌کنم تا تجربه خرید آنلاین پوشاک زنانه را با فیلترهای هوشمند، راهنمای سایز دقیق و سبد خرید ساده، لذت‌بخش و بدون سردرگمی کنم.",
    },
    challenge: {
      en: "Online fashion shoppers often hesitate over sizing uncertainty, cluttered product grids, and slow mobile filtering.",
      fa: "خریداران آنلاین پوشاک اغلب به خاطر ابهام در سایزبندی، صفحات شلوغ محصولات و فیلترهای ناکارآمد در موبایل در خرید تردید می‌کنند.",
    },
    solution: {
      en: "Designing a clean boutique storefront with visual size & fit cues, curated lookbook collections, quick wishlist saves, and a streamlined mobile checkout.",
      fa: "طراحی ویترین تمیز و مدرن با راهنمای سایز و فیت دقیق، نمایش لوک‌بوک و ست‌های پیشنهادی، و فرایند پرداخت کوتاه و شفاف در موبایل.",
    },
    outcome: {
      en: "Full case study, high fidelity screens, and interactive Figma prototype will be published right here as soon as the final design wraps!",
      fa: "به‌محض اتمام طراحی نهایی، تصاویر کامل، جزئیات مطالعه موردی و پروتوتایپ تعاملی در همین صفحه منتشر خواهد شد!",
    },
    role: {
      en: "UI/UX Designer (End to End Storefront)",
      fa: "طراح UI/UX (طراحی کامل فروشگاه آنلاین)",
    },
    tools: ["Figma", "Ecommerce UX", "Information Architecture", "Design System"],
    tags: [
      { en: "Women's Boutique", fa: "پوشاک زنانه" },
      { en: "E Commerce", fa: "فروشگاه آنلاین" },
      { en: "Loading...", fa: "در حال طراحی..." },
    ],
    slides: [],
    isLoadingProject: true,
    loadingProgress: 64,
    milestones: [
      {
        label: {
          en: "Boutique discovery, user flow & fashion moodboard",
          fa: "شناخت نیاز فروشگاه، جریان کاربر و مودبورد بصری",
        },
        status: "done",
      },
      {
        label: {
          en: "Information architecture & mobile wireframes",
          fa: "معماری اطلاعات و وایرفریم‌های نسخه موبایل",
        },
        status: "done",
      },
      {
        label: {
          en: "High fidelity UI, product cards & size guide system",
          fa: "طراحی رابط کاربری نهایی، کارت محصول و راهنمای سایز",
        },
        status: "active",
      },
      {
        label: {
          en: "Interactive prototype & final case study publish",
          fa: "پروتوتایپ تعاملی و انتشار کامل کیس‌استادی",
        },
        status: "upcoming",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
