export interface Project {
  id: string;
  title: string;
  category: string;
  categoryKey: 'all' | 'ui-ux' | 'web-dev' | 'design';
  period: string;
  organization: string;
  type: string;
  tools: string[];
  description: string;
  process?: string[];
  highlights: string[];
}

export interface ExpertiseItem {
  title: string;
  categoryKey: string;
  description: string;
  skills: string[];
}

export interface JourneyItem {
  period: string;
  role: string;
  organization: string;
  type: 'Organization' | 'Contract' | 'Work';
  description?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  description?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface ContactLink {
  label: string;
  href: string;
  iconName: string;
  isExternal?: boolean;
}

export const personalInfo = {
  displayName: "An'amullah",
  fullName: "Muhammad An'amullah Abdusshabuur",
  roleTitle: "Informatics Engineering Student",
  specialization: "UI/UX & Graphic Design · Web Development",
  primaryTagline: "Design-minded. Technology-driven.",
  heroHeadline: "Designing thoughtful digital experiences.",
  heroSupportingText:
    "I'm an Informatics Engineering student exploring the intersection of visual design, user experience, and web development.",
  location: "Makassar, Indonesia",
  biography: [
    "I'm an Informatics Engineering student at Hasanuddin University with a strong interest in visual design, UI/UX, and web development.",
    "I enjoy transforming ideas into thoughtful visual experiences and functional digital interfaces.",
    "Through academic projects, structured training, and organizational involvement, I've explored different aspects of the creative and technology process — from designing user experiences and creating visual assets to developing web applications.",
    "I'm continuously learning, experimenting, and building my skills to create digital experiences that are both meaningful and intuitive."
  ],
  designPhilosophy: "Simplicity, clarity, creativity, and meaningful digital experiences."
};

export const projects: Project[] = [
  {
    id: "mobile-ecommerce",
    title: "Mobile E-Commerce App Design",
    category: "UI/UX Design",
    categoryKey: "ui-ux",
    period: "October – November 2024",
    organization: "PT. Rupa Raya Indonesia",
    type: "Training Project",
    tools: ["Figma"],
    description:
      "Designed a complete mobile e-commerce experience, covering home, product details, cart, checkout, payment method, and transaction success screens.",
    process: [
      "User Persona",
      "Information Architecture",
      "User Flow",
      "Low-Fidelity Wireframes",
      "Visual Design System",
      "High-Fidelity Interactive Prototype"
    ],
    highlights: [
      "Designed end-to-end shopping journeys minimizing friction during checkout",
      "Created structured design system with consistent typography, components, and tokenized spacing",
      "Built interactive prototypes with micro-interactions simulating live transactions"
    ]
  },
  {
    id: "ecommerce-webapp",
    title: "E-Commerce Web Application",
    category: "Web Development",
    categoryKey: "web-dev",
    period: "November – December 2024",
    organization: "PT. Rupa Raya Indonesia",
    type: "Training Project",
    tools: ["Laravel", "MySQL", "PHP", "Blade", "Bootstrap"],
    description:
      "Built a fullstack e-commerce application with product management, CRUD functionality, user authentication, and separate customer and admin dashboards.",
    highlights: [
      "Role-based access control and custom authentication middleware",
      "Clean Laravel MVC architecture with robust data modeling and validations",
      "Relational database design using MySQL migrations and seeders",
      "Complete backend and frontend integration for product catalog, cart, and order tracking"
    ]
  },
  {
    id: "constructhub",
    title: "ConstructHub (Project Management)",
    category: "UI/UX Design",
    categoryKey: "ui-ux",
    period: "June 2024",
    organization: "Hasanuddin University",
    type: "Academic Final Project",
    tools: ["Figma"],
    description:
      "Designed a mobile application for managing residential construction projects, connecting clients with on-site progress updates.",
    highlights: [
      "Intuitive user onboarding and role-oriented dashboard layouts",
      "Milestone progress tracking and dynamic project timeline visualization",
      "Site documentation module with organized photo uploads and gallery views",
      "Direct consultation and messaging channel for streamlined stakeholder communication"
    ]
  },
  {
    id: "baronang-graphic-design",
    title: "Graphic Design — Baronang HMDP",
    category: "Visual Design",
    categoryKey: "design",
    period: "July – December 2025",
    organization: "Baronang HMDP FT-UH",
    type: "Contract Experience",
    tools: ["Adobe Photoshop", "Adobe Illustrator"],
    description:
      "Produced visual and promotional design assets to support organizational branding, marketing campaigns, and official publication needs.",
    highlights: [
      "Designed high-impact editorial layouts and promotional materials for institutional events",
      "Maintained strict brand consistency across social media and print deliverables",
      "Applied structured typography, composition hierarchy, and modern minimalist color palettes"
    ]
  }
];

export const expertiseCategories: ExpertiseItem[] = [
  {
    title: "Visual Design",
    categoryKey: "visual-design",
    description: "Creating purposeful visual identities, editorial layouts, and digital branding assets.",
    skills: ["Graphic Design", "Adobe Photoshop", "Adobe Illustrator", "Visual Communication", "Layout & Composition"]
  },
  {
    title: "UI/UX Design",
    categoryKey: "ui-ux-design",
    description: "Crafting intuitive digital experiences grounded in user research and structured design systems.",
    skills: ["Figma", "Wireframing", "Prototyping", "User Flow", "Information Architecture", "Visual Hierarchy"]
  },
  {
    title: "Web Development",
    categoryKey: "web-dev",
    description: "Building responsive, modern, and accessible web applications with clean architecture.",
    skills: ["HTML", "CSS", "JavaScript", "PHP", "Laravel", "React", "Next.js", "REST API", "Git"]
  }
];

export const journeyTimeline: JourneyItem[] = [
  {
    period: "2026 – Present",
    role: "Internal Coordinator",
    organization: "Himpunan Mahasiswa Informatika (HMIF FT-UH)",
    type: "Organization",
    description: "Coordinating internal student affairs, organizational cohesion, and program development."
  },
  {
    period: "2026 – Present",
    role: "Publication, Design & Documentation",
    organization: "Coder Institute HMIF FT-UH",
    type: "Organization",
    description: "Directing creative publications, visual documentation, and branding for technical workshops."
  },
  {
    period: "2025",
    role: "Graphic Designer",
    organization: "Baronang HMDP FT-UH",
    type: "Contract",
    description: "Contract designer producing official visual communication and promotional collateral."
  },
  {
    period: "2024 – Present",
    role: "Member",
    organization: "Google Developer Group on Campus Hasanuddin University",
    type: "Organization",
    description: "Actively engaging in technology seminars, study jams, and developer community activities."
  },
  {
    period: "2023 – 2024",
    role: "Media Division Coordinator",
    organization: "OSISDA",
    type: "Organization",
    description: "Led media production, event coverage, and creative design publications."
  }
];

export const educationHistory: EducationItem[] = [
  {
    degree: "Bachelor of Informatics Engineering",
    institution: "Hasanuddin University",
    period: "2024 – Present",
    description: "Undergraduate studies focusing on software engineering, algorithms, and human-computer interaction."
  },
  {
    degree: "Senior High School",
    institution: "Pondok Pesantren Darul Aman",
    period: "2021 – 2024",
    description: "Natural Sciences stream with strong foundations in mathematics, logic, and self-directed study."
  }
];

export const certifications: CertificationItem[] = [
  {
    title: "Belajar Dasar Pemrograman JavaScript",
    issuer: "Dicoding Academy"
  },
  {
    title: "Belajar Dasar Pemrograman Web",
    issuer: "Dicoding Academy"
  },
  {
    title: "Mastering Adobe Photoshop",
    issuer: "Rubrik Grafis"
  },
  {
    title: "Digital Imaging with Adobe Photoshop",
    issuer: "Rubrik Grafis"
  },
  {
    title: "Fullstack Web Development Class",
    issuer: "PT. Rupa Raya Indonesia"
  },
  {
    title: "UI/UX Design Class",
    issuer: "PT. Rupa Raya Indonesia"
  }
];

export const contactLinks: ContactLink[] = [
  {
    label: "Email",
    href: "mailto:anamullah.dev@gmail.com",
    iconName: "Mail"
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/anamullah",
    iconName: "Linkedin",
    isExternal: true
  },
  {
    label: "GitHub",
    href: "https://github.com/anamullah",
    iconName: "Github",
    isExternal: true
  }
];
