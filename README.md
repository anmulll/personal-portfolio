# An'amullah — Premium Creative Portfolio

Personal creative portfolio for **Muhammad An'amullah Abdusshabuur**.  
Informatics Engineering Student · UI/UX & Visual Design · Web Development.

Inspired by Apple's minimalist design philosophy: simplicity, clarity, typography hierarchy, and meaningful digital experiences.

---

## 🚀 Tech Stack

- **Framework:** React 19 + TypeScript
- **Bundler:** Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Motion (`motion/react`) with full `prefers-reduced-motion` compliance
- **Typography:** Inter Variable (`@fontsource-variable/inter`)
- **Icons:** Lucide React (`lucide-react`) + Custom SVG
- **Package Manager:** pnpm

---

## 📁 Project Structure

```
D:\Projects\personal-portfolio/
├── public/
│   └── images/
│       └── profile.png             # Owner's portrait (4:5 ratio recommended)
├── src/
│   ├── components/                 # 13 Reusable UI components
│   │   ├── AnimatedSection.tsx     # Motion scroll-reveal wrapper
│   │   ├── BackToTop.tsx           # Floating scroll-to-top button
│   │   ├── CertBadge.tsx           # Certification item badge
│   │   ├── ExpertiseCard.tsx       # Domain competency card with skill tags
│   │   ├── FilterBar.tsx           # Interactive project category filter
│   │   ├── MobileMenu.tsx          # Responsive slide-over navigation
│   │   ├── Navbar.tsx              # Sticky nav with progress bar
│   │   ├── ProjectCard.tsx         # Interactive project card with hover lift
│   │   ├── ProjectModal.tsx        # Accessible detail modal with process steps
│   │   ├── ScrollProgress.tsx      # Top reading progress indicator
│   │   ├── SectionHeader.tsx       # Standardized section headings
│   │   ├── ThemeToggle.tsx         # Dark / Light mode toggle
│   │   └── TimelineItem.tsx        # Professional journey node
│   ├── data/
│   │   └── portfolio.ts            # ALL content data (projects, bio, timeline, links)
│   ├── hooks/
│   │   ├── useActiveSection.ts     # Active section detector for nav
│   │   ├── useScrollProgress.ts    # Scroll progress calculator
│   │   └── useTheme.ts             # Theme management (localStorage + HTML class)
│   ├── sections/                   # 8 Distinct page sections
│   │   ├── HeroSection.tsx         # 01 — Hero with portrait & CTAs
│   │   ├── AboutSection.tsx        # 02 — Editorial biography & philosophy
│   │   ├── WorksSection.tsx        # 03 — Filterable selected works
│   │   ├── ExpertiseSection.tsx    # 04 — Core capabilities (Visual, UI/UX, Dev)
│   │   ├── JourneySection.tsx      # 05 — Timeline of leadership & contract roles
│   │   ├── EducationSection.tsx    # 06 — Academic degrees & certifications
│   │   ├── ContactSection.tsx      # 07 — Meaningful collaboration invite
│   │   └── FooterSection.tsx       # Brand statement & section anchors
│   ├── styles/
│   │   └── globals.css             # Apple design tokens, dark mode vars, base rules
│   ├── App.tsx                     # Main layout orchestration
│   └── main.tsx                    # React DOM entrypoint
├── index.html                      # SEO metadata & page title
├── package.json
└── tsconfig.json
```

---

## 🛠️ Development & Build Commands

Inside `D:\Projects\personal-portfolio`:

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build locally
pnpm preview
```

---

## 📝 Updating Portfolio Content

All copy, project case studies, credentials, and links are decoupled from UI components.  
To update any content, edit `src/data/portfolio.ts`:

- `personalInfo`: Name, headlines, bio paragraphs, location, tagline.
- `projects`: Add, edit, or categorize case studies.
- `expertiseCategories`: Update skill tags and descriptions.
- `journeyTimeline`: Add new leadership or contract experiences.
- `educationHistory` & `certifications`: Update degrees and training milestones.
- `contactLinks`: Update email, LinkedIn, or GitHub URLs.

---

## 🖼️ Supplying the Profile Photo

Place your portrait photo at:
```
D:\Projects\personal-portfolio\public\images\profile.png
```
- **Recommended format:** PNG or JPG
- **Aspect ratio:** 4:5 (e.g. 800×1000px or 1200×1500px)
- The Hero section applies Apple-style monochrome treatment that gracefully shifts to full color on hover. If no file is placed, a clean fallback avatar is displayed automatically.
