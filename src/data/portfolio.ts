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
  liveUrl?: string;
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
  gpa?: string;
  description?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  credentialId?: string;
  url?: string;
  image?: string;
  displayMode?: 'certificate' | 'badge';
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
  email: "anmulll29@gmail.com",
  roleTitle: "Informatics Engineering Student",
  specialization: "Web & Mobile Development · UI/UX & Visual Design",
  primaryTagline: "Design-minded. Technology-driven.",
  heroHeadline: "Learning to Bridge Design and Code",
  heroSupportingText:
    "Informatics Engineering student at Hasanuddin University building fullstack web and mobile applications with Laravel, MySQL, Flutter, Firebase, React, and Next.js — backed by UI/UX and visual design.",
  location: "Makassar, Indonesia",
  biography: [
    "I'm an Informatics Engineering student at Hasanuddin University with a strong interest in web development and application development.",
    "I'm experienced in building fullstack web and mobile applications using Laravel, MySQL, Flutter, and Firebase, alongside project experience with JavaScript, React, and Next.js.",
    "Familiar with database management, user authentication, CRUD operations, MVC architecture, and version control using Git, I've completed end-to-end projects through academic coursework and structured training programs.",
    "Actively involved in student organizations and developer communities, I combine engineering principles with additional experience in UI/UX and visual design to craft intuitive digital products."
  ],
  designPhilosophy: "Simplicity, clarity, creativity, and meaningful digital experiences."
};

export const projects: Project[] = [
  {
    id: "courtmate-mobile",
    title: "CourtMate – Sports Court Booking App",
    category: "Mobile Fullstack",
    categoryKey: "web-dev",
    period: "Nov 2026 – Present",
    organization: "Mobile Programming Class – Hasanuddin University",
    type: "Final Project",
    tools: [
      "Flutter",
      "Dart",
      "Provider",
      "Firebase",
      "Cloud Functions",
      "Google Maps API",
      "DOKU Checkout"
    ],
    description:
      "Architected and developed an Android sports facility discovery and booking application with role-based flows for students and venue managers, backed by Firebase Cloud Functions and DOKU Checkout.",
    highlights: [
      "Integrated Google Maps SDK, Places API, and Geolocator for interactive sports venue discovery and role-based student/manager flows",
      "Engineered a trusted backend boundary using Firebase Cloud Functions (TypeScript) and Firestore transactions for atomic slot holds, server-side pricing, scheduled hold cleanup, and idempotent DOKU Checkout webhook verification",
      "Designed an 8-collection Cloud Firestore data model protected by default-deny Security Rules and composite indexes supporting booking management, policy-based cancellations, friend invitations, and in-app notifications"
    ]
  },
  {
    id: "istore-ecommerce",
    title: "iStore – Apple Device E-Commerce Platform",
    category: "Web Development",
    categoryKey: "web-dev",
    period: "Nov – Dec 2026",
    organization: "Website Programming Class – Hasanuddin University",
    type: "Final Project",
    tools: [
      "Laravel 12",
      "PHP 8.3",
      "MySQL 8.4",
      "Tailwind CSS v4",
      "Chart.js",
      "DOKU Checkout"
    ],
    description:
      "Engineered a fullstack e-commerce platform for new and inspected second-hand Apple devices using a Layered Laravel MVC + Domain Service architecture with atomic checkout and Seller analytics.",
    liveUrl: "https://istore.namss.my.id",
    highlights: [
      "Built a 9-table (114-column) MySQL 8.4 schema with Role-Based Access Control (Buyer/Seller via Middleware & Policies) and a persistent shopping cart",
      "Implemented atomic two-phase checkout with database row locking, idempotent stock restoration, and DOKU Checkout Sandbox featuring HMAC-SHA256 webhook verification, server-side status inquiry, and real-time polling",
      "Built a native dark-mode UI with modular Blade components, Seller analytics dashboard (Chart.js KPIs & DomPDF reports), S3/Cloudflare R2-ready storage abstraction, and 106 passing automated tests (742 assertions)"
    ]
  },
  {
    id: "constructhub-uiux",
    title: "ConstructHub – Construction Management App",
    category: "UI/UX Design",
    categoryKey: "ui-ux",
    period: "Jun 2024",
    organization: "Human-Computer Interaction – Hasanuddin University",
    type: "Final Project",
    tools: ["Figma"],
    description:
      "Designed a dark-themed mobile app UI/UX for managing home construction projects, covering onboarding, progress tracking, site documentation, and real-time expert consultation.",
    process: [
      "HCI Principles Analysis",
      "User Flow",
      "Wireframing",
      "Visual Hierarchy",
      "Dark-Themed Design System",
      "High-Fidelity Prototype"
    ],
    highlights: [
      "Designed onboarding, authentication, home dashboard, project overview, and profile management screens",
      "Created a project timeline and progress-tracking feature with milestone status (done/in progress), site photo upload, and project gallery",
      "Designed an expert consultation feature connecting users with structural engineers, architects, and project managers with built-in real-time chat"
    ]
  },
  {
    id: "ecommerce-webapp",
    title: "E-Commerce Web Application (Laravel)",
    category: "Web Development",
    categoryKey: "web-dev",
    period: "Nov – Dec 2024",
    organization: "PT. Rupa Raya Indonesia",
    type: "Training Project",
    tools: ["Laravel", "MySQL", "PHP", "Blade"],
    description:
      "Built a fullstack e-commerce web application following Laravel's MVC architecture with product database, CRUD management, user authentication, and role-based dashboards.",
    highlights: [
      "Implemented product database, CRUD functionality for product management, and user authentication (login/register)",
      "Developed separate customer and admin dashboards with role-based access control via middleware",
      "Structured application with Laravel MVC connecting front-end views with backend logic and database operations"
    ]
  },
  {
    id: "mobile-ecommerce",
    title: "Mobile E-Commerce App Design",
    category: "UI/UX Design",
    categoryKey: "ui-ux",
    period: "Oct – Nov 2024",
    organization: "PT. Rupa Raya Indonesia",
    type: "Training Project",
    tools: ["Figma"],
    description:
      "Designed a complete mobile e-commerce experience covering home, product detail, cart, checkout, payment method, and transaction success screens.",
    process: [
      "User Persona",
      "Information Architecture",
      "User Flow",
      "Low-Fidelity Wireframes",
      "Visual Design System",
      "High-Fidelity Interactive Prototype"
    ],
    highlights: [
      "Conducted end-to-end UX research: user persona, information architecture, user flow, and low-fidelity wireframes",
      "Delivered a cohesive visual design system with consistent UI components across all screens",
      "Built an interactive high-fidelity prototype in Figma covering the complete checkout flow"
    ]
  },
  {
    id: "visual-promotional-design",
    title: "Visual & Promotional Design Assets",
    category: "Visual Design",
    categoryKey: "design",
    period: "2023 – Present",
    organization: "Coder Institute HMIF FT-UH & OSISDA-PA",
    type: "Organizational & Creative Work",
    tools: ["Adobe Photoshop", "Adobe Illustrator", "Affinity Suite", "Canva"],
    description:
      "Produced visual communication, publication materials, and promotional design assets for student organizations, technical workshops, and institutional events.",
    highlights: [
      "Contributed to visual content creation and event documentation for community programs at Coder Institute HMIF FT-UH",
      "Led media division production and promotional collateral for organizational events at OSISDA-PA",
      "Applied structured typography, composition hierarchy, and cohesive branding across digital and print media"
    ]
  }
];

export const expertiseCategories: ExpertiseItem[] = [
  {
    title: "Web & App Development",
    categoryKey: "web-dev",
    description:
      "Building fullstack web and mobile applications with clean architecture, databases, and secure payment flows.",
    skills: [
      "Laravel",
      "MySQL",
      "PHP",
      "Flutter",
      "Firebase",
      "JavaScript",
      "React",
      "Next.js",
      "REST API",
      "Git"
    ]
  },
  {
    title: "UI/UX Design",
    categoryKey: "ui-ux-design",
    description:
      "Crafting intuitive digital experiences grounded in HCI principles, wireframing, and structured design systems.",
    skills: [
      "Figma",
      "UI/UX Design",
      "Wireframing & Prototyping",
      "User Flow",
      "Information Architecture",
      "Visual Hierarchy"
    ]
  },
  {
    title: "Visual Design",
    categoryKey: "visual-design",
    description:
      "Creating purposeful visual identities, editorial layouts, and digital branding assets for organizations and products.",
    skills: [
      "Graphic Design",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Affinity Suite",
      "Premiere Pro",
      "Canva"
    ]
  }
];

export const journeyTimeline: JourneyItem[] = [
  {
    period: "2026 – Present",
    role: "Internal Coordinator",
    organization: "Himpunan Mahasiswa Informatika (HMIF) Periode 2026 – Makassar",
    type: "Organization",
    description:
      "Coordinated internal communication and activities across divisions within the student association and supported organizational planning and cross-division collaboration."
  },
  {
    period: "2026 – Present",
    role: "Publication, Design & Documentation",
    organization: "Coder Institute HMIF FT-UH – Makassar",
    type: "Organization",
    description:
      "Contributed to visual content creation, creative publications, and documentation for community programs."
  },
  {
    period: "2024 – Present",
    role: "Member",
    organization: "Google Developer Group on Campus Hasanuddin University – Makassar",
    type: "Organization",
    description:
      "Participated in community programs and activities focused on technology and developer skill-building."
  },
  {
    period: "2023 – 2024",
    role: "Media Division Coordinator",
    organization: "OSISDA-PA 2023 – Makassar",
    type: "Organization",
    description:
      "Coordinated the organization's media division overseeing content publication and visual communication, and managed a small team producing promotional materials."
  }
];

export const educationHistory: EducationItem[] = [
  {
    degree: "Bachelor of Informatics Engineering",
    institution: "Hasanuddin University",
    period: "2024 – Present",
    gpa: "GPA: 3.17 / 4.00",
    description:
      "Undergraduate studies focusing on software engineering, web & mobile programming, algorithms, and human-computer interaction."
  },
  {
    degree: "Senior High School",
    institution: "Pondok Pesantren Darul Aman, Makassar",
    period: "2021 – 2024",
    gpa: "GPA: 89.34",
    description:
      "Natural Sciences stream with strong foundations in mathematics, logic, and self-directed study."
  }
];

export const certifications: CertificationItem[] = [
  {
    title: "Cyber Threat Management",
    issuer: "Cisco Networking Academy",
    year: "2026",
    url: "https://www.credly.com/earner/earned/badge/d75cc47f-467e-4286-a631-14f0be2ec2fa",
    image: "/images/certificates/cyber-threat-management.jpg",
    displayMode: "badge"
  },
  {
    title: "Digital Safety and Security Awareness",
    issuer: "Cisco Networking Academy",
    year: "2026",
    url: "https://www.credly.com/earner/earned/badge/fff73f5c-94c4-4acd-b94e-542df937667d",
    image: "/images/certificates/digital-safety-security.jpg",
    displayMode: "badge"
  },
  {
    title: "Belajar Dasar Pemrograman JavaScript",
    issuer: "Dicoding Indonesia",
    year: "2025",
    credentialId: "53XED0O39PRN",
    url: "https://www.dicoding.com/certificates/53XED0O39PRN",
    image: "/images/certificates/dicoding-javascript.jpg"
  },
  {
    title: "Belajar Dasar Pemrograman Web",
    issuer: "Dicoding Indonesia",
    year: "2025",
    credentialId: "KEXL73Q9WXG2",
    url: "https://www.dicoding.com/certificates/KEXL73Q9WXG2",
    image: "/images/certificates/dicoding-web.jpg"
  },
  {
    title: "Mastering Adobe Photoshop",
    issuer: "Rubrik Grafis",
    year: "2025",
    image: "/images/certificates/mastering-photoshop.jpg"
  },
  {
    title: "Digital Imaging with Adobe Photoshop",
    issuer: "Rubrik Grafis",
    year: "2025",
    image: "/images/certificates/digital-imaging-photoshop.jpg"
  },
  {
    title: "Fullstack Web Development Class",
    issuer: "PT. Rupa Raya Indonesia",
    year: "2025",
    image: "/images/certificates/fullstack-web-dev.jpg"
  },
  {
    title: "UI/UX Design Class",
    issuer: "PT. Rupa Raya Indonesia",
    year: "2024",
    image: "/images/certificates/ui-ux-design.jpg"
  }
];

export const contactLinks: ContactLink[] = [
  {
    label: "Email",
    href: "mailto:anmulll29@gmail.com",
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
    href: "https://github.com/anmulll",
    iconName: "Github",
    isExternal: true
  }
];
