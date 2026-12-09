import { withBase } from "@/lib/base-path";
export interface BilingualText {
  en: string;
  fa: string;
}

export interface ExperienceItem {
  role: BilingualText;
  company: BilingualText;
  period: BilingualText;
  type: BilingualText;
  summary: BilingualText;
}

export interface SkillGroup {
  title: BilingualText;
  tone: "lavender" | "blush" | "periwinkle" | "mint";
  items: BilingualText[];
}

export interface CertificateItem {
  title: BilingualText;
  issuer: BilingualText;
  period: BilingualText;
  links?: { label: BilingualText; url: string }[];
}

export const PROFILE = {
  firstName: { en: "GHAZALEH", fa: "غزاله" },
  fullName: { en: "Ghazaleh Mousavi", fa: "غزاله موسوی" },
  role: { en: "Junior UI/UX Designer", fa: "طراح UI/UX (جونیور)" },
  tagline: {
    en: "+5 years in Graphic Design, now crafting human centered UI/UX experiences. Open to both Remote & Onsite opportunities.",
    fa: "با بیش از ۵ سال تجربه در طراحی گرافیک و اکنون طراح جونیور UI/UX؛ آماده همکاری به صورت ریموت و حضوری.",
  },
  location: { en: "Tehran, Iran · Remote & Onsite", fa: "تهران، ایران · ریموت و حضوری" },
  email: "qzlehms@gmail.com",
  phone: "+98 919 578 9658",
  linkedin: "https://www.linkedin.com/in/ghazaleh-mousavi-644812236",
  behance: "https://behance.net/qzlehms",
  github: "https://github.com/qazalehms",
  cv: {
    en: {
      href: withBase("/cv/Ghazaleh-Mousavi-CV-EN.pdf"),
      filename: "Ghazaleh-Mousavi-CV-EN.pdf",
      label: "Download English CV",
    },
    fa: {
      href: withBase("/cv/Ghazaleh-Mousavi-CV-FA.pdf"),
      filename: "Ghazaleh-Mousavi-CV-FA.pdf",
      label: "دانلود رزومه فارسی",
    },
  },
};

export const HERO_ROLES: BilingualText[] = [
  { en: "Junior UI/UX Designer", fa: "طراح جونیور UI/UX" },
  { en: "Graphic Designer", fa: "طراح گرافیک" },
];

export const MARQUEE_ITEMS: BilingualText[] = [
  { en: "Junior UI/UX Designer", fa: "طراح UI/UX (جونیور)" },
  { en: "+5 Years Graphic Design", fa: "بیش از ۵ سال طراحی گرافیک" },
  { en: "Open to Remote & Onsite", fa: "آماده همکاری ریموت و حضوری" },
  { en: "Figma & Prototyping", fa: "فیگما و پروتوتایپ‌سازی" },
  { en: "User Research & Empathy", fa: "تحقیق کاربر و تفکر همدلانه" },
  { en: "English · IELTS 7.0", fa: "زبان انگلیسی · آیلتس ۷.۰" },
];

export const ABOUT = {
  greeting: { en: "Hello!", fa: "سلام!" },
  intro: {
    en: "I'm Ghazaleh, a Junior UI/UX Designer with +5 years of hands on experience in Graphic Design and visual communication. My Bachelor's degree in Sociology fuels my curiosity about human behavior, helping me design accessible, calm, and intuitive digital products.",
    fa: "من غزاله هستم؛ طراح جونیور UI/UX با بیش از ۵ سال سابقه در طراحی گرافیک و ارتباطات بصری. پیشینه تحصیلی‌ام در جامعه‌شناسی باعث شده شناخت رفتار کاربران و روش‌های تحقیق را با زیبایی‌شناسی بصری ترکیب کنم تا تجربه‌های دیجیتال ساده، کاربردپذیر و دسترس‌پذیر بسازم.",
  },
  availabilityNote: {
    en: "I transitioned from visual & graphic design into UI/UX to solve deeper user problems, and I'm actively open to both remote and onsite roles with product and design teams.",
    fa: "از دنیای طراحی گرافیک وارد UI/UX شدم تا چالش‌های واقعی کاربران را حل کنم و برای همکاری در تیم‌های طراحی و محصول، هم به صورت ریموت و هم حضوری آماده هستم.",
  },
  pillars: [
    {
      title: { en: "Research Driven Empathy", fa: "طراحی مبتنی بر تحقیق و همدلی" },
      body: {
        en: "Grounded in Sociology: user interviews, personas, journey mapping, and iterative usability testing.",
        fa: "برگرفته از پیشینه جامعه‌شناسی: مصاحبه با کاربران، تدوین پرسونا، نقشه سفر کاربر و تست کاربردپذیری.",
      },
    },
    {
      title: { en: "+5 Years of Visual Craft", fa: "بیش از ۵ سال تجربه طراحی گرافیک" },
      body: {
        en: "Strong foundations in branding, typography, layout composition, and structured UI design systems in Figma.",
        fa: "پایه قوی در هویت بصری، تایپوگرافی، ترکیب‌بندی و ساخت دیزاین سیستم‌های منسجم در Figma.",
      },
    },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: { en: "Graphic Designer & Content Creator", fa: "طراح گرافیک و تولیدکننده‌ی محتوا" },
    company: { en: "Roshan Darya Pars Shipping Company, Tehran", fa: "شرکت کشتیرانی روشن دریا پارس، تهران" },
    period: { en: "Jul 2023 to Aug 2025", fa: "تیر ۱۴۰۲ تا شهریور ۱۴۰۴" },
    type: { en: "Full Time", fa: "تمام‌وقت" },
    summary: {
      en: "Designed marketing materials, social media content, and internal visuals. Collaborated across teams to create user friendly digital assets and a consistent visual identity across digital and print platforms.",
      fa: "طراحی مواد بازاریابی، محتوای شبکه‌های اجتماعی و تصاویر داخلی. همکاری با تیم‌ها برای ساخت محتوای دیجیتال کاربرپسند و هویت بصری یکپارچه در فضای دیجیتال و چاپ.",
    },
  },
  {
    role: { en: "Online Shop Owner & Visual Designer", fa: "صاحب فروشگاه آنلاین و طراح بصری" },
    company: { en: "Sora Handmade", fa: "فروشگاه آنلاین Sora Handmade" },
    period: { en: "Sep 2023 to Jan 2024", fa: "شهریور ۱۴۰۲ تا بهمن ۱۴۰۲" },
    type: { en: "Founder & Designer", fa: "بنیان‌گذار و طراح" },
    summary: {
      en: "Built the brand identity, product visuals, custom packaging, and social media visual content for an independent handmade online store.",
      fa: "طراحی هویت بصری، تصاویر محصول، بسته‌بندی و محتوای شبکه‌های اجتماعی برای فروشگاه آنلاین محصولات دست‌ساز.",
    },
  },
  {
    role: { en: "Graphic Designer", fa: "طراح گرافیک" },
    company: { en: "Top Pack Printing Company, Tehran", fa: "شرکت چاپ تاپ پک، تهران" },
    period: { en: "Sep 2020 to Jul 2021", fa: "شهریور ۱۳۹۹ تا تیر ۱۴۰۰" },
    type: { en: "Design Role", fa: "طراحی چاپ و بسته‌بندی" },
    summary: {
      en: "Created packaging and promotional designs while managing client feedback loops, sharpening iteration skills directly applicable to UX design.",
      fa: "طراحی بسته‌بندی و مواد تبلیغاتی، مدیریت بازخورد مشتری و چرخه‌ی بازبینی طرح‌ها با تمرکز بر بهبود مداوم.",
    },
  },
  {
    role: { en: "Junior Graphic Designer", fa: "طراح گرافیک جونیور" },
    company: { en: "Jahad Daneshgahi, Tehran", fa: "جهاد دانشگاهی، تهران" },
    period: { en: "Apr 2020 to Nov 2020", fa: "فروردین ۱۳۹۹ تا آبان ۱۳۹۹" },
    type: { en: "Junior Role", fa: "آغاز مسیر حرفه‌ای" },
    summary: {
      en: "Assisted in visual design and digital content creation, building strong foundations in Adobe Photoshop and visual composition.",
      fa: "همکاری در طراحی بصری و تولید محتوا و ساخت پایه‌ای قوی در نرم‌افزار Photoshop و اصول ترکیب‌بندی.",
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: { en: "UX / UI Design", fa: "طراحی UI/UX" },
    tone: "lavender",
    items: [
      { en: "User Research & Interviews", fa: "تحقیق کاربر و مصاحبه" },
      { en: "Personas & Journey Mapping", fa: "پرسونا و نقشه سفر کاربر" },
      { en: "Wireframing & Prototyping", fa: "وایرفریم و پروتوتایپ‌سازی" },
      { en: "Usability Testing (Basic)", fa: "تست کاربردپذیری (مقدماتی)" },
      { en: "Accessibility & Interaction Design", fa: "دسترس‌پذیری و طراحی تعامل" },
    ],
  },
  {
    title: { en: "Design Tools", fa: "ابزارهای طراحی" },
    tone: "blush",
    items: [
      { en: "Figma (Advanced)", fa: "Figma (پیشرفته)" },
      { en: "Adobe Photoshop", fa: "Adobe Photoshop" },
      { en: "Adobe Illustrator", fa: "Adobe Illustrator" },
      { en: "Canva", fa: "Canva" },
      { en: "CorelDraw", fa: "CorelDraw" },
    ],
  },
  {
    title: { en: "Front End & Programming", fa: "فرانت‌اند و برنامه‌نویسی" },
    tone: "periwinkle",
    items: [
      { en: "HTML & CSS (Intermediate)", fa: "HTML و CSS (متوسط)" },
      { en: "JavaScript (Basic, in progress)", fa: "JavaScript (در حال یادگیری)" },
      { en: "Python (Basic)", fa: "Python (مقدماتی)" },
      { en: "Git & GitHub", fa: "Git و GitHub" },
    ],
  },
  {
    title: { en: "Soft Skills", fa: "مهارت‌های فردی" },
    tone: "mint",
    items: [
      { en: "Empathy & User Centered Thinking", fa: "همدلی و تفکر کاربرمحور" },
      { en: "Problem Solving", fa: "حل مسئله" },
      { en: "Teamwork & Collaboration", fa: "کار تیمی و همکاری" },
      { en: "Self Learning & Time Management", fa: "خودآموزی و مدیریت زمان" },
    ],
  },
];

export const LANGUAGES = [
  {
    name: { en: "English", fa: "زبان انگلیسی" },
    level: { en: "IELTS 7.0", fa: "آیلتس ۷.۰ (IELTS 7.0)" },
    highlight: true,
  },
  {
    name: { en: "Persian (Farsi)", fa: "زبان فارسی" },
    level: { en: "Native", fa: "زبان مادری" },
    highlight: false,
  },
];

export const EDUCATION = {
  degree: { en: "Bachelor of Sociology", fa: "کارشناسی جامعه‌شناسی" },
  school: { en: "Allameh Tabataba'i University", fa: "دانشگاه علامه طباطبائی، تهران" },
  period: { en: "2019 to 2023", fa: "۱۳۹۸ تا ۱۴۰۲" },
  note: {
    en: "Research methods, qualitative interviewing, and human behavior analysis applied directly to UX research.",
    fa: "تسلط بر روش‌های تحقیق، مصاحبه کیفی و تحلیل رفتار انسانی با کاربرد مستقیم در پژوهش تجربه کاربری.",
  },
};

export const CERTIFICATES: CertificateItem[] = [
  {
    title: { en: "Google UX Design Professional Certificate", fa: "گواهینامه حرفه‌ای طراحی UX گوگل" },
    issuer: { en: "Coursera · 4 Certificates Earned", fa: "Coursera · ۴ گواهینامه دریافت‌شده" },
    period: { en: "2025 to Present", fa: "۲۰۲۵ – در حال ادامه" },
    links: [
      { label: { en: "Cert 1", fa: "گواهینامه ۱" }, url: "https://drive.google.com/file/d/1HVi-AKtqP60Zl-IKNpCBdYMW3QLEg8Tm/view?usp=sharing" },
      { label: { en: "Cert 2", fa: "گواهینامه ۲" }, url: "https://drive.google.com/file/d/1KnSSvwLXB9bVwz7-49AuuG4iLW8YM0vB/view?usp=sharing" },
      { label: { en: "Cert 3", fa: "گواهینامه ۳" }, url: "https://drive.google.com/file/d/1MpFbQfgiMF-5dEr-CYgO4IP2VmLtGLxs/view?usp=sharing" },
      { label: { en: "Cert 4", fa: "گواهینامه ۴" }, url: "https://drive.google.com/file/d/1diTF-KNxxcuXC7tb8FeylsTw5G2EJpHa/view?usp=sharing" },
    ],
  },
  {
    title: { en: "Meta Front End Developer Professional Certificate", fa: "گواهینامه حرفه‌ای فرانت‌اند متا" },
    issuer: { en: "Coursera · 1 Certificate Earned", fa: "Coursera · ۱ گواهینامه دریافت‌شده" },
    period: { en: "2025 to Present", fa: "۲۰۲۵ – در حال ادامه" },
    links: [
      { label: { en: "Certificate", fa: "مشاهده گواهینامه" }, url: "https://coursera.org/share/7d0c4024ee7f5f269b6bf52bcfd5b5f9" },
    ],
  },
  {
    title: { en: "CS50: Introduction to Computer Science", fa: "دوره CS50: مقدمه‌ای بر علوم کامپیوتر" },
    issuer: { en: "Harvard / University of Tehran", fa: "هاروارد / دانشگاه تهران" },
    period: { en: "2025 to Present", fa: "۲۰۲۵ – در حال ادامه" },
  },
  {
    title: { en: "Python Programming", fa: "برنامه‌نویسی پایتون" },
    issuer: { en: "Sharif University of Technology", fa: "دانشگاه صنعتی شریف" },
    period: { en: "Completed Fall 2025", fa: "تکمیل‌شده پاییز ۱۴۰۴" },
    links: [
      { label: { en: "Certificate", fa: "مشاهده گواهینامه" }, url: "https://drive.google.com/file/d/1dMZ8otYvJz50-EV7Utw2IRZJiKnMChiW/view?usp=sharing" },
    ],
  },
  {
    title: { en: "Adobe Photoshop, Beginner & Advanced Certificate", fa: "گواهینامه فتوشاپ مقدماتی و پیشرفته" },
    issuer: { en: "Jahad Daneshgahi", fa: "جهاد دانشگاهی" },
    period: { en: "Completed 2020", fa: "تکمیل‌شده ۱۳۹۹" },
    links: [
      { label: { en: "Beginner", fa: "مقدماتی" }, url: "https://drive.google.com/file/d/1xKfd572ABckKWuzlSABjAPs8RwTTXg2u/view?usp=sharing" },
      { label: { en: "Advanced", fa: "پیشرفته" }, url: "https://drive.google.com/file/d/1na2TblyFh3m-RLK8kXnPkrrfBRNohqnn/view?usp=sharing" },
    ],
  },
];

export const OPEN_FOR: BilingualText[] = [
  { en: "Junior UI/UX Roles", fa: "همکاری جونیور UI/UX" },
  { en: "Remote Opportunities", fa: "همکاری ریموت (دورکاری)" },
  { en: "Onsite Roles (Tehran)", fa: "همکاری حضوری (تهران)" },
  { en: "Design Collaborations", fa: "پروژه‌های تیمی و محصولی" },
];
