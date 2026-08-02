export const site = {
  name: "Kamal Hazriq",
  role: "Executive @ Tenaga Nasional Berhad",
  subRole: "Ex-Xsolla",
  location: "Gombak, Selangor, Malaysia",
  email: "kamalhazriq.work@gmail.com",
  github: "https://github.com/KamalHazriq",
  linkedin: "https://www.linkedin.com/in/kamalhazriq/",
  resumeUrl:
    "https://drive.google.com/file/d/1RlIUex7IlAybo3MszIg1whNdcOUQVlLL/view?usp=sharing",
};

export const about = {
  intro:
    "I'm a Computer Science (Software Technology) graduate from Universiti Kebangsaan Malaysia, where I studied on a TNB Prime Scholarship — which is also how I ended up back at TNB today, working on strategy and organisation design for the Digital & Information Division.",
  body: "Before that, I spent close to a year at Xsolla as a Junior Integration Specialist, shipping 28 production landing pages and closing out 453 support tickets for a global game-commerce platform. I like building things that hold up under real use — a landing page serving thousands of transactions, a Power BI dashboard people actually open, a parcel-tracking app for my own campus.",
  aside:
    "When I'm not building things, I'm probably reading about investing or personal finance — building a different kind of portfolio on the side.",
};

export type ExperienceEntry = {
  id: string;
  org: string;
  title: string;
  team?: string;
  period: string;
  location: string;
  summary: string;
  bullets?: string[];
  link?: { href: string; label: string };
};

export const experience: ExperienceEntry[] = [
  {
    id: "tnb",
    org: "Tenaga Nasional Berhad",
    title: "Executive, Strategy & Organisation Design",
    team: "Digital & Information Division — Strategy and Business Improvement (SPTX)",
    period: "April 2026 – Present",
    location: "Malaysia",
    summary:
      "I joined TNB in April 2026 as an Executive in Strategy & Organisation Design. My scope spans aligning the ICT business plan with TNB's broader direction, organisation and workforce design for the ICT function, tracking division performance, and supporting Bytesize Learning, our knowledge-management and capability-building programme, alongside a set of special initiatives under “SHAPE SUPPORT PUSH MONITOR.”",
    bullets: [
      "ICT business plan alignment with enterprise strategy and market intelligence",
      "Organisation design — ICT function structure, FX design, workforce strategy",
      "Enterprise performance management for the division",
      "Capability building via Bytesize Learning (knowledge management)",
    ],
  },
  {
    id: "xsolla",
    org: "Xsolla",
    title: "Junior Integration Specialist",
    team: "Partner Network Team",
    period: "May 2025 – April 2026",
    location: "Kuala Lumpur, Malaysia",
    summary:
      "For close to a year I worked on Xsolla's Partner Network team, integrating game publishers onto the Xsolla Mall storefront (x.la) — shipping new pages and keeping the platform compliant and fraud-free.",
    bullets: [
      "Shipped 28 production landing pages (Next.js, GitLab CI/CD, GKE) end-to-end — repo setup, build, proxy config, partner asset coordination",
      "Closed all 453 assigned tickets across 7 Jira projects — 100% closure rate, zero open items on departure",
      "Led a platform-wide cookie compliance audit across 20+ pages, escalating findings to Legal and Engineering",
      "Ran fraud monitoring twice weekly (~$33K+ revenue, 4,000+ payments per bi-weekly cycle)",
      "Delivered 11 of the team's 56 process-improvement tickets (20% of team output)",
    ],
    link: { href: "/work/xsolla", label: "Read the full case study" },
  },
  {
    id: "petronas",
    org: "PETRONAS",
    title: "Group Tax (Sustainability & Analytics) Intern",
    period: "September 2024 – January 2025",
    location: "Kuala Lumpur, Malaysia",
    summary:
      "My first real exposure to enterprise software: a 5-month internship building low-code tooling and data visualization.",
    bullets: [
      "Built and enhanced internal applications on OutSystems and Microsoft Power Platform",
      "Restructured system blueprints across 4 modules for logic and consistency",
      "Ran end-to-end and stress testing that surfaced 10+ reliability issues before production",
      "Built 2 interactive Power BI dashboards visualizing 12 months of tax-savings data with Key Influencer analysis",
    ],
  },
  {
    id: "teaching",
    org: 'Pusat Permata Pintar Negara — "F1 in Schools"',
    title: "Teaching Assistant",
    period: "February 2024 – March 2024",
    location: "Bandar Baru Bangi, Selangor, Malaysia",
    summary:
      "Two weeks teaching “F1 in Schools” to 13 gifted 11–12 year-olds — hands-on engineering activities, group projects, and daily coaching that helped the group post a 50% improvement in their marks.",
  },
];

export type Project = {
  id: string;
  title: string;
  tag: string;
  year: string;
  summary: string;
  detail: string;
  tech: string[];
  link?: { href: string; label: string };
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "xsolla-mall",
    title: "Xsolla Mall — Game & Influencer Landing Pages",
    tag: "Production · Xsolla",
    year: "2025–2026",
    summary:
      "28 production landing pages for game publishers and influencers, built end-to-end on a global commerce platform.",
    detail:
      "Built in Next.js and deployed via GitLab CI/CD to GKE — repo setup, frontend build, proxy routing, and partner asset coordination, for titles ranging from AAA (KRAFTON, Leenzee) to indie.",
    tech: ["Next.js", "GitLab CI/CD", "GKE"],
    link: { href: "/work/xsolla", label: "Full case study" },
    featured: true,
  },
  {
    id: "fire-tracker",
    title: "Personal Net Worth & FIRE Tracker",
    tag: "Personal project",
    year: "2026 – Present",
    summary:
      "A local-first net worth tracker and FIRE simulator, replacing my old spreadsheet.",
    detail:
      "Built to replace my own Net Worth.xlsx workbook: an Excel-like tracker, a visual dashboard, an investments/holdings breakdown, and a FIRE simulation engine, plus an optional AI finance assistant. Shariah-neutral by design — no interest-based products are ever suggested. No cloud, no login — everything lives in a local SQLite file on my own machine.",
    tech: ["React", "TypeScript", "Vite", "Express", "SQLite", "Recharts"],
    link: {
      href: "https://github.com/KamalHazriq/Personal-Net-Worth-FIRE-Tracker",
      label: "View on GitHub",
    },
  },
  {
    id: "eziparcel",
    title: "UKM EziParcel — Campus Parcel Management System",
    tag: "Final Year Project",
    year: "2024",
    summary:
      "Winner of UKM's Digital Innovation Award and Innovative Entrepreneurship Award, 2024.",
    detail:
      "A mobile app (Flutter/Dart) and web app (HTML/CSS/JS) sharing a Firebase backend, digitizing how campus parcels get logged, tracked, and collected.",
    tech: ["Flutter", "Dart", "HTML", "CSS", "JavaScript", "Firebase"],
    link: {
      href: "https://github.com/KamalHazriq/UKM-EziParcel-Web",
      label: "View on GitHub",
    },
  },
  {
    id: "collectibles-store",
    title: "Collectibles Store — Product Catalog",
    tag: "Solo project",
    year: "2023–2024",
    summary: "My first real CRUD project, built solo end to end.",
    detail:
      "A PHP + MySQL backend behind an HTML/CSS/JS storefront, built to learn the full loop of storing, retrieving, and displaying data.",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    link: {
      href: "http://lrgs.ftsm.ukm.my/users/a189646/enhancement/login.php",
      label: "View project",
    },
  },
  {
    id: "tickletea",
    title: "TickleTea — Mobile App",
    tag: "Group project",
    year: "2023",
    summary: "A tea-shop ordering app, from prototype to native build.",
    detail:
      "UI/UX prototyped in Figma, built natively with Java in Android Studio, with Firebase handling data.",
    tech: ["Java", "Android Studio", "Figma", "Firebase"],
    link: { href: "https://youtu.be/p4FTguCQiO8", label: "Watch demo" },
  },
  {
    id: "digi-world",
    title: "Digi World — HCI Project",
    tag: "Group project",
    year: "2022–2023",
    summary: "Applying core UI/UX guidelines to a game app concept.",
    detail:
      "A Human-Computer Interaction group project designed and prototyped entirely in Figma.",
    tech: ["Figma"],
    link: {
      href: "https://www.figma.com/design/wLeEGzksNTAz37oMrXwXnA/DIGI-WORLD?node-id=0-1&t=6R7BtZ6cAKlqRrLO-1",
      label: "View in Figma",
    },
  },
];

export type Award = {
  title: string;
  issuer: string;
  year: string;
  detail?: string;
};

export const awards: Award[] = [
  {
    title: "TNB Prime Scholarship",
    issuer: "Yayasan Tenaga Nasional",
    year: "2021",
    detail:
      "Full scholarship for the Bachelor of Computer Science at UKM — and the reason I'm back at TNB now.",
  },
  {
    title: "Digital Innovation Award 2024",
    issuer: "Faculty of Information Science & Technology, UKM",
    year: "2024",
    detail: "Top 3 final year projects in the course.",
  },
  {
    title: "Innovative Entrepreneurship Award 2024",
    issuer: "Faculty of Information Science & Technology, UKM",
    year: "2024",
    detail: "Most marketable and innovative final year project.",
  },
  {
    title: "Outstanding Academic Award",
    issuer: "Ibrahim Yaakub College, UKM",
    year: "2024",
    detail: "Best Student, Year 3, Faculty of Information Science & Technology.",
  },
  {
    title: "Honorable Mention, Computer Programming Competition",
    issuer: "UKM",
    year: "2023",
    detail: "A 3-stage coding and problem-solving competition.",
  },
  {
    title: "Dean's List, all 6 semesters",
    issuer: "Faculty of Information Science & Technology, UKM",
    year: "2022–2024",
    detail: "GPA 3.67+ every semester, plus a Special Dean's List for a 4.0 in the foundation year.",
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  period: string;
  detail?: string;
};

export const certificates: Certificate[] = [
  {
    title: "Red Hat Certified Specialist in Linux Diagnostics and Troubleshooting",
    issuer: "Red Hat",
    period: "May 2024",
  },
  {
    title: "Jira Service Management Fundamentals",
    issuer: "Atlassian",
    period: "June 2025",
  },
  {
    title: "CCNAv7: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    period: "August 2023",
  },
  {
    title: "Data Visualisation with Power BI",
    issuer: "Great Learning",
    period: "November 2024",
  },
  {
    title: "Software Testing Professional Certificate",
    issuer: "LambdaTest",
    period: "December 2024",
    detail: "Plus a short QA/Agile testing coursework track (5 courses).",
  },
  {
    title: "HackerRank skill certifications",
    issuer: "HackerRank",
    period: "2023–2025",
    detail: "JavaScript, CSS, Python, and Java (Basic).",
  },
  {
    title: "Generative AI & Microsoft Copilot fundamentals",
    issuer: "Microsoft / LinkedIn Learning",
    period: "Dec 2024 – Feb 2025",
    detail: "An 8-course track across Word, Outlook, Teams, and prompt writing.",
  },
];

export const skills = {
  primary: [
    "Next.js",
    "JavaScript / TypeScript",
    "Power BI",
    "Figma",
    "Jira / Confluence",
    "GitLab CI/CD",
  ],
  secondary: [
    "Python",
    "C",
    "Dart",
    "Java",
    "PHP",
    "HTML",
    "CSS",
    "MySQL",
    "Flutter",
    "Android Studio",
    "OutSystems",
    "Power Apps",
    "Power Automate",
    "Copilot Studio",
    "Canva",
    "VS Code",
  ],
};

export type EducationEntry = {
  school: string;
  program: string;
  period: string;
  detail?: string;
};

export const education: EducationEntry[] = [
  {
    school: "Universiti Kebangsaan Malaysia",
    program: "Bachelor of Computer Science (Honors), Software Technology",
    period: "Oct 2021 – Aug 2025",
    detail: "CGPA 3.91/4.00 · Dean's List, all 6 semesters",
  },
  {
    school: "Universiti Kebangsaan Malaysia",
    program: "Foundation in Pure Science",
    period: "Aug 2020 – Jul 2021",
    detail: "CGPA 3.94",
  },
  {
    school: "Pusat GENIUSpintar Negara",
    program: "Gifted-education pathway (pre-university)",
    period: "2015 – 2019",
  },
];

export type Stat = {
  value: number;
  suffix?: string;
  label: string;
  celebratory?: boolean;
};

export const stats: Stat[] = [
  { value: 453, label: "Jira tickets closed at Xsolla" },
  { value: 100, suffix: "%", label: "Ticket closure rate", celebratory: true },
  { value: 28, label: "Production landing pages shipped" },
  { value: 20, suffix: "+", label: "Pages compliance-audited" },
];

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/projects" },
  { label: "Awards", href: "/#awards" },
  { label: "Contact", href: "/#contact" },
];

export const contactCta =
  "Have a project, an idea, or just want to talk shop? I'd love to hear from you.";
