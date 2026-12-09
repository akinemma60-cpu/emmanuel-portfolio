import { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Code2,
  ExternalLink,
  Mail,
  Menu,
  Moon,
  Sun,
  X,
  MapPin,
  Waves,
  Anchor,
  Sparkles,
} from 'lucide-react';
import './App.css';

function GithubIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

function LinkedinIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const navItems = [
  { label: 'Work', href: '#work' },
  { label: 'Journey', href: '#journey' },
  { label: 'Craft', href: '#craft' },
  { label: 'Contact', href: '#contact' },
];

const currentYear = new Date().getFullYear();

const projects = [
  {
    number: '01',
    name: 'LUMIÈRE',
    type: 'E-commerce Concept',
    tag: 'Demo',
    tagColor: 'sunset',
    summary:
      'A luxury fragrance e-commerce concept exploring how to translate the sensory, intimate experience of perfume shopping into a digital interface. Editorial layouts, fragrance consultation wizard, and a complete checkout flow.',
    longSummary: [
      'The challenge: fragrance is inherently sensory — you smell, you feel, you remember. A screen can\'t transmit scent, but it can evoke the *feeling* of discovery. LUMIÈRE uses editorial design principles: generous whitespace, full-bleed imagery, typography that breathes like a niche perfume magazine.',
      'Technical highlights: a performant 360° image zoom component for product detail, a multi-step consultation wizard that adapts recommendations to user preferences (fresh vs warm, day vs evening, signature vs exploration), and a cart/checkout flow that persists across sessions via Context + localStorage — no backend required.',
      'Built as a frontend demonstration of modern e-commerce UX patterns: component composition, custom hooks for media queries and scroll position, CSS Modules for scoped styling, and IntersectionObserver for scroll-reveal animations.',
    ],
    stack: [
      { name: 'React 19', category: 'core' },
      { name: 'JavaScript (ES2024)', category: 'core' },
      { name: 'CSS Modules', category: 'styling' },
      { name: 'Context API', category: 'state' },
      { name: 'Custom Hooks', category: 'architecture' },
      { name: 'IntersectionObserver', category: 'performance' },
    ],
    highlights: [
      'Multi-page catalog with real-time search & category filtering',
      'Product detail pages with 360° image gallery & variant selection',
      'Fragrance consultation wizard with personalized recommendations',
      'Persistent cart drawer & multi-step checkout flow',
      'Fully responsive with touch-optimized interactions',
      'Zero-runtime CSS with CSS Modules & custom properties',
    ],
    website: 'https://euphonious-selkie-7b8212.netlify.app/',
    github: 'https://github.com/akinemma60-cpu/lumiere',
    image: '/projects/lumiere.jpg',
    alt: 'LUMIÈRE luxury fragrance homepage — editorial product presentation',
    theme: 'lumiere',
    featured: true,
    accent: 'sunset',
  },
  {
    number: '02',
    name: 'NEXA',
    type: 'Business Workspace',
    tag: 'Demo',
    tagColor: 'ocean',
    summary:
      'A full-stack business management workspace with Supabase authentication, protected dashboard, CRUD for products/customers/orders, and sales analytics. Complete auth flow with password recovery.',
    longSummary: [
      'NEXA was built to explore production-grade full-stack patterns using Supabase as BaaS. The auth flow is complete: email/password signup, sign-in with session persistence, protected routes with automatic redirect, and password recovery via email.',
      'The workspace features a responsive sidebar navigation, dashboard with metrics cards, and full CRUD interfaces for products, customers, and orders. Data flows through Supabase client with Row Level Security policies ensuring data isolation.',
      'Charts rendered with Recharts; UI adapts to screen sizes with collapsible sidebar on mobile. Demonstrates real-world patterns: optimistic updates, loading states, error boundaries, and type-safe database access.',
    ],
    stack: [
      { name: 'React 19', category: 'core' },
      { name: 'Supabase Auth', category: 'backend' },
      { name: 'PostgreSQL', category: 'backend' },
      { name: 'Row Level Security', category: 'backend' },
      { name: 'Recharts', category: 'visualization' },
      { name: 'React Router v6', category: 'routing' },
    ],
    highlights: [
      'Complete auth: signup, sign-in, password reset, session persistence',
      'Protected routes with automatic redirect on auth state change',
      'Dashboard with metrics, recent activity, quick actions',
      'Full CRUD for products, customers, orders with optimistic updates',
      'Sales analytics with interactive charts (revenue, orders, top products)',
      'Responsive layout with collapsible sidebar navigation',
    ],
    website: 'https://spontaneous-hotteok-73c234.netlify.app/',
    github: 'https://github.com/akinemma60-cpu/nexa',
    image: '/projects/nexa.png',
    alt: 'NEXA business workspace — sign-in and dashboard interface',
    theme: 'nexa',
    featured: false,
    accent: 'ocean',
  },
  {
    number: '03',
    name: 'NOVA',
    type: 'Digital Asset Dashboard',
    tag: 'Demo',
    tagColor: 'bronze',
    summary:
      'A dark, information-dense dashboard for exploring digital assets. Market overview, interactive price charts, asset details, and holder analytics in a cohesive interface optimized for data density.',
    longSummary: [
      'NOVA tackles the challenge of presenting high-density financial data in a way that remains scannable and actionable. A dark theme optimized for extended viewing, with a carefully calibrated semantic color system for positive/negative movements, warnings, and neutral states.',
      'Aggregates data from multiple API endpoints; presents through interactive charts (candlestick, line, area), sortable/filterable data tables, and detail drawers. Performance: virtualized lists for large datasets, debounced search, memoized chart components.',
    ],
    stack: [
      { name: 'React 19', category: 'core' },
      { name: 'Chart.js', category: 'visualization' },
      { name: 'CSS Grid', category: 'layout' },
      { name: 'TanStack Virtual', category: 'performance' },
      { name: 'Custom Hooks', category: 'architecture' },
    ],
    highlights: [
      'Real-time market overview with key metrics & sparklines',
      'Interactive price charts with multiple timeframes (1H–1Y)',
      'Asset detail views with holder distribution & transaction history',
      'Virtualized data tables with sorting, filtering, column resizing',
      'Dark theme with semantic color system for financial data',
      'Responsive layout reflowing from multi-column to stacked',
    ],
    website: 'https://kaleidoscopic-meringue-735664.netlify.app/',
    github: 'https://github.com/akinemma60-cpu/nova',
    image: '/projects/nova.png',
    alt: 'NOVA digital asset dashboard — Bitcoin market overview & charts',
    theme: 'nova',
    featured: false,
    accent: 'bronze',
  },
  {
    number: '04',
    name: "God's Grace Driving School",
    type: 'Business Website',
    tag: 'Live',
    tagColor: 'coconut',
    summary:
      'A real client project for a driving school in Accra, Ghana. Clean, conversion-focused design presenting manual/automatic lesson packages, instructor profiles, and a frictionless enquiry flow.',
    longSummary: [
      'Built for a real client — a driving school in Accra. Goal: a simple, trustworthy website that converts visitors into enquiries. Design prioritizes clarity: lesson packages with transparent pricing, instructor credentials build trust, contact form is frictionless.',
      'Uses Formspree for form handling without a backend; deployed on Netlify with automatic HTTPS. Performance optimized through code splitting, image optimization, and minimal JavaScript bundle.',
    ],
    stack: [
      { name: 'React 19', category: 'core' },
      { name: 'CSS Grid / Flexbox', category: 'layout' },
      { name: 'Formspree', category: 'backend' },
      { name: 'Netlify', category: 'hosting' },
    ],
    highlights: [
      'Lesson packages for manual & automatic transmission with clear pricing',
      'Instructor profiles with credentials & availability',
      'FAQ section addressing common learner questions',
      'Contact form with Formspree integration & honeypot spam protection',
      'Mobile-first responsive layout with touch-friendly targets',
      'SEO optimized with semantic HTML & meta tags',
    ],
    website: 'https://gods-grace-driving-academy.netlify.app/',
    github: 'https://github.com/akinemma60-cpu/driving-school',
    image: '/projects/driving-academy.png',
    alt: "God's Grace Driving School homepage — lesson packages & contact form",
    theme: 'driving',
    featured: false,
    accent: 'coconut',
  },
  {
    number: '05',
    name: 'HGL Guest House',
    type: 'Hospitality Website',
    tag: 'Live',
    tagColor: 'sand',
    summary:
      'A guest house website for a property in East Legon, Accra. Room categories with indicative rates, facilities showcase, location context, and a booking enquiry flow for international travelers.',
    longSummary: [
      'Serves international and local travelers. Balances aspiration (showcasing the property at its best) with utility (clear rates, easy enquiry). Room categories use card layouts with image galleries; booking enquiry captures dates, guest count, special requests.',
      'Includes location section with embedded map and nearby attractions. Images optimized and served via Netlify\'s image CDN. Fast loading with minimal JS bundle.',
    ],
    stack: [
      { name: 'React 19', category: 'core' },
      { name: 'CSS Grid / Flexbox', category: 'layout' },
      { name: 'Formspree', category: 'backend' },
      { name: 'Netlify Image CDN', category: 'performance' },
    ],
    highlights: [
      'Room categories with descriptions, amenities, indicative pricing',
      'Facilities showcase with lightbox image gallery',
      'Location map with nearby landmarks & transport links',
      'Booking enquiry form with date picker & guest selection',
      'Responsive design optimized for international mobile visitors',
      'Fast loading with optimized images & minimal JS bundle',
    ],
    website: 'https://lucky-strudel-207a67.netlify.app/',
    github: 'https://github.com/akinemma60-cpu/hgl-guest-house',
    image: '/projects/hgl-guest-house.png',
    alt: 'HGL Guest House homepage — room options & booking enquiry',
    theme: 'hgl',
    featured: false,
    accent: 'sand',
  },
];

const journey = [
  {
    year: '2024',
    title: 'Full-time Frontend',
    company: 'Freelance / Contract',
    location: 'Remote from Badagry, NG',
    description: 'Building production React applications for clients across e-commerce, SaaS, and local businesses. Deepened expertise in Supabase, performance optimization, and design system implementation.',
  },
  {
    year: '2023',
    title: 'Frontend Developer',
    company: 'Self-directed Learning',
    location: 'Badagry, Lagos State',
    description: 'Intensive year of building daily. Shipped 5+ production projects. Learned React, TypeScript, CSS architecture, Supabase, testing. Built the projects you see here.',
  },
  {
    year: '2022',
    title: 'Tech Transition',
    company: 'From Business Admin',
    location: 'Lagos, Nigeria',
    description: 'Decided to pivot from business administration to software development. Started with HTML/CSS/JS, then React. The coconut trees in Badagry watched me debug my first useEffect.',
  },
];

const craft = [
  {
    category: 'Frontend Core',
    icon: Code2,
    accent: 'sunset',
    skills: [
      { name: 'React / Next.js', level: 92, detail: 'Hooks, Suspense, Server Components, performance patterns' },
      { name: 'TypeScript', level: 85, detail: 'Strict mode, generics, utility types, inference' },
      { name: 'JavaScript (ES2024)', level: 95, detail: 'Modern syntax, modules, async patterns, V8 internals' },
      { name: 'HTML5 / Semantic Markup', level: 95, detail: 'Accessibility-first, SEO-aware, microdata' },
      { name: 'CSS3 / Custom Properties', level: 93, detail: 'Container queries, cascade layers, logical properties' },
      { name: 'Responsive / Adaptive Design', level: 90, detail: 'Mobile-first, fluid type, container-based layouts' },
    ],
  },
  {
    category: 'Architecture & State',
    icon: Code2,
    accent: 'ocean',
    skills: [
      { name: 'Component Architecture', level: 90, detail: 'Composition, compound components, render props, HOCs' },
      { name: 'State Management', level: 85, detail: 'Context, Zustand, Jotai, TanStack Query, server state' },
      { name: 'Data Fetching', level: 88, detail: 'REST, GraphQL, tRPC, caching strategies, optimistic updates' },
      { name: 'Performance Optimization', level: 82, detail: 'Code splitting, memoization, virtualization, bundle analysis' },
      { name: 'Testing', level: 75, detail: 'Vitest, React Testing Library, Playwright, CI integration' },
      { name: 'Design Systems', level: 80, detail: 'Tokens, component libraries, Storybook, documentation' },
    ],
  },
  {
    category: 'Backend & Infrastructure',
    icon: Anchor,
    accent: 'bronze',
    skills: [
      { name: 'Supabase / PostgreSQL', level: 85, detail: 'Auth, RLS, realtime, edge functions, migrations' },
      { name: 'Node.js / Edge Runtimes', level: 80, detail: 'API routes, middleware, streaming, serverless' },
      { name: 'Authentication & Authorization', level: 85, detail: 'OAuth, JWT, sessions, MFA, RBAC, passkeys' },
      { name: 'Database Design', level: 78, detail: 'Schema modeling, indexing, query optimization, migrations' },
      { name: 'API Design', level: 82, detail: 'REST, GraphQL, tRPC, versioning, rate limiting' },
      { name: 'DevOps / Deployment', level: 85, detail: 'Vercel, Netlify, Docker, GitHub Actions, preview deploys' },
    ],
  },
  {
    category: 'Product & Craft',
    icon: Sparkles,
    accent: 'coconut',
    skills: [
      { name: 'UI/UX Sensibility', level: 88, detail: 'Visual hierarchy, motion, micro-interactions, accessibility' },
      { name: 'Design Tools', level: 82, detail: 'Figma, design tokens, handoff specs, prototyping' },
      { name: 'Product Thinking', level: 85, detail: 'User flows, edge cases, analytics, experimentation' },
      { name: 'Technical Writing', level: 80, detail: 'README, API docs, ADRs, RFCs, blog posts' },
      { name: 'Code Review & Mentorship', level: 85, detail: 'Constructive feedback, pairing, knowledge sharing' },
      { name: 'Debugging & Observability', level: 82, detail: 'DevTools, logging, error boundaries, Sentry, profiling' },
    ],
  },
];

function Tag({ color, children }) {
  const colors = {
    sunset: 'var(--accent-sunset)',
    ocean: 'var(--accent-ocean)',
    bronze: 'var(--accent-bronze)',
    coconut: 'var(--accent-coconut)',
    sand: 'var(--accent-sand)',
  };
  return (
    <span className="project-tag" style={{ '--tag-color': colors[color] || colors.sunset }}>
      {children}
    </span>
  );
}

function SkillBar({ level, delay = 0 }) {
  const ref = useRef(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          requestAnimationFrame(() => {
            setTimeout(() => setAnimated(true), delay);
          });
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div className="skill-bar" ref={ref}>
      <div
        className="skill-fill"
        style={{
          width: animated ? `${level}%` : '0%',
          transitionDelay: `${delay}ms`,
        }}
        aria-hidden="true"
      ></div>
    </div>
  );
}

function ProjectCard({ project, index, isSelected, _onSelect }) {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef(null);

  if (project.featured) {
    return (
      <article
        ref={cardRef}
        className={`project-card featured ${project.theme} ${isSelected ? 'selected' : ''} ${hovered ? 'hovered' : ''}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{ transitionDelay: `${index * 80}ms` }}
      >
        <div className="project-visual-wrapper">
          <a
            className="project-visual"
            href={project.website}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${project.name} live website`}
          >
            <img src={project.image} alt={project.alt} loading="eager" />
            <div className="visual-overlay">
              <ExternalLink size={24} aria-hidden="true" />
              <span>View Live Project</span>
            </div>
            <Tag color={project.tagColor}>{project.tag}</Tag>
          </a>
        </div>

        <div className="project-content">
          <div className="project-header">
            <div className="project-meta">
              <span className="project-kicker" style={{ color: `var(--accent-${project.accent})` }}>{project.type}</span>
              <span className="project-number">{project.number}</span>
            </div>
            <h2>{project.name}</h2>
          </div>

          <p className="project-summary">{project.summary}</p>

          <div className="project-links">
            <a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link primary"
            >
              <ArrowUpRight size={16} /> Live Demo
            </a>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link secondary"
              >
                <GithubIcon size={16} /> Source
              </a>
            )}
          </div>

          <div className="project-divider" aria-hidden="true"></div>

          <div className="project-details">
            <h3>Highlights</h3>
            <ul className="feature-list">
              {project.highlights.map((highlight, i) => (
                <li key={i} style={{ transitionDelay: `${i * 50}ms` }}>
                  <span className="feature-dot" style={{ background: `var(--accent-${project.accent})` }} aria-hidden="true"></span>
                  {highlight}
                </li>
              ))}
            </ul>

            <h3 style={{ marginTop: '32px' }}>Technologies</h3>
            <div className="stack-row">
              {project.stack.map((item, i) => (
                <span
                  key={item.name}
                  className={`stack-tag ${item.category}`}
                  style={{ transitionDelay: `${i * 30}ms` }}
                >
                  {item.name}
                </span>
              ))}
            </div>

            <div className="long-summary">
              {project.longSummary.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      ref={cardRef}
      className={`project-card ${project.theme} ${hovered ? 'hovered' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="project-visual-wrapper">
        <a
          className="project-visual"
          href={project.website}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${project.name} live website`}
        >
          <img src={project.image} alt={project.alt} loading="lazy" />
          <div className="visual-overlay">
            <ExternalLink size={20} aria-hidden="true" />
            <span>View Project</span>
          </div>
          <Tag color={project.tagColor}>{project.tag}</Tag>
          <span className="project-image-index">
            {project.number} <span aria-hidden="true">/ {projects.length.toString().padStart(2, '0')}</span>
          </span>
        </a>
      </div>

      <div className="project-content">
        <div className="project-meta">
          <span className="project-kicker" style={{ color: `var(--accent-${project.accent})` }}>{project.type}</span>
          <span className="project-number">{project.number}</span>
        </div>
        <h3>{project.name}</h3>
        <p className="project-summary">{project.summary}</p>

        <ul className="feature-list">
          {project.highlights.slice(0, 3).map((highlight, i) => (
            <li key={i} style={{ transitionDelay: `${i * 50}ms` }}>
              <span className="feature-dot" style={{ background: `var(--accent-${project.accent})` }} aria-hidden="true"></span>
              {highlight}
            </li>
          ))}
          {project.highlights.length > 3 && (
            <li className="feature-more" style={{ transitionDelay: '150ms' }}>
              <span className="feature-dot" style={{ background: 'var(--ink-muted)' }} aria-hidden="true"></span>
              +{project.highlights.length - 3} more
            </li>
          )}
        </ul>

        <div className="stack-row">
          {project.stack.slice(0, 4).map((item, i) => (
            <span key={item.name} className={`stack-tag ${item.category}`} style={{ transitionDelay: `${i * 30}ms` }}>
              {item.name}
            </span>
          ))}
          {project.stack.length > 4 && (
            <span className="stack-tag more" style={{ transitionDelay: '120ms' }}>
              +{project.stack.length - 4}
            </span>
          )}
        </div>

        <div className="project-links">
          <a
            href={project.website}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link primary"
          >
            <ArrowUpRight size={14} /> Live Demo
          </a>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link secondary"
            >
              <GithubIcon size={14} /> Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function JourneyCard({ item, index }) {
  return (
    <article className="journey-card reveal" style={{ transitionDelay: `${index * 100}ms` }}>
      <div className="journey-marker" aria-hidden="true">
        <span className="journey-dot"></span>
        <span className="journey-line"></span>
      </div>
      <div className="journey-content">
        <div className="journey-header">
          <time className="journey-year">{item.year}</time>
          <h3>{item.title}</h3>
        </div>
        <p className="journey-company">{item.company}</p>
        <p className="journey-location"><MapPin size={14} /> {item.location}</p>
        <p className="journey-description">{item.description}</p>
      </div>
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [selectedProject, setSelectedProject] = useState(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false });
  const menuButtonRef = useRef(null);
  const observerRef = useRef(null);
  const heroRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  }, [theme]);

  useEffect(() => {
    document.title = 'Akinruli Emmanuel | Frontend Developer from Badagry';

    const metaDescription = document.querySelector('meta[name="description"]');
    metaDescription?.setAttribute(
      'content',
      'Akinruli Emmanuel — Frontend Developer building responsive websites and React applications from Badagry, Lagos. Selected projects: LUMIÈRE, NEXA, NOVA, and more.'
    );

    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });

    const handleMouseMove = (e) => {
      setCursor({ x: e.clientX, y: e.clientY, visible: true });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
      return;
    }

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observerRef.current?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => observerRef.current?.observe(el));
    return () => observerRef.current?.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') || 'Hello';
    const email = formData.get('email') || '';
    const message = formData.get('message') || '';
    const projectType = formData.get('project') || 'Project inquiry';
    const subject = encodeURIComponent(`${projectType} from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nProject type: ${projectType}\n\n${message}`);
    window.location.href = `mailto:akinemma60@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const featuredProject = useMemo(() => projects.find(p => p.featured), []);

  return (
    <div className="portfolio-shell">
      <a href="#main-content" className="skip-link">Skip to content</a>

      {cursor.visible && (
        <div
          className="custom-cursor"
          style={{ left: cursor.x, top: cursor.y }}
          aria-hidden="true"
        >
          <div className="cursor-dot"></div>
          <div className="cursor-ring"></div>
        </div>
      )}

      <header className={`site-header ${scrollY > 30 ? 'scrolled' : ''}`}>
        <div className="container nav-wrap">
          <a href="#top" className="brand" aria-label="Akinruli Emmanuel — Home">
            <span className="brand-mark" aria-hidden="true">AE</span>
            <span className="brand-text">Akinruli Emmanuel</span>
          </a>

          <nav id="main-navigation" className={`nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="theme-toggle"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              onClick={toggleTheme}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <a href="#contact" className="button primary-button header-button">
              Get in touch <ArrowUpRight size={16} />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              className="menu-button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content">
        <section id="top" className="hero section reveal" ref={heroRef}>
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="hero-origin">
                <Waves size={16} aria-hidden="true" />
                <span>Built from Badagry, Lagos</span>
                <Waves size={16} aria-hidden="true" />
              </div>

              <p className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true"></span>
                Frontend Developer
                <span className="eyebrow-divider" aria-hidden="true">/</span>
                React Specialist
              </p>

              <h1>
                I craft interfaces<br />
                <span className="accent-word">that make sense.</span>
              </h1>

              <p className="hero-name">Akinruli Emmanuel</p>

              <p className="lede">
                Clean architecture, considered design, and interactions that feel effortless.
                Currently open to frontend roles and contract work — remotely from the coast.
              </p>

              <div className="cta-row">
                <a href="#work" className="button primary-button">
                  View Work <ArrowRight size={17} />
                </a>
                <a href="#contact" className="button secondary-button">
                  Contact <ArrowUpRight size={16} />
                </a>
              </div>

              <div className="hero-badges">
                <span className="badge"><Code2 size={12} /> React & TypeScript</span>
                <span className="badge"><GithubIcon size={12} /> Open Source</span>
                <span className="badge"><Waves size={12} /> Badagry, NG</span>
              </div>
            </div>

            <div className="hero-visual reveal" style={{ transitionDelay: '200ms' }}>
              <div className="hero-stats">
                <div className="stat">
                  <span className="stat-value" data-target="5">0</span>
                  <span className="stat-label">Projects Shipped</span>
                </div>
                <div className="stat">
                  <span className="stat-value" data-target="3">0</span>
                  <span className="stat-label">Years Writing Code</span>
                </div>
                <div className="stat">
                  <span className="stat-value" data-target="100">0</span>
                  <span className="stat-label">% Client Focus</span>
                </div>
              </div>

              <div className="hero-code-preview" aria-hidden="true">
                <div className="code-header">
                  <div className="code-dots">
                    <span style={{ background: 'var(--accent-sunset)' }}></span>
                    <span style={{ background: 'var(--accent-ocean)' }}></span>
                    <span style={{ background: 'var(--accent-bronze)' }}></span>
                  </div>
                  <span className="code-filename">developer.ts</span>
                </div>
                <pre className="code-content"><code>{`interface Developer {
  name: string;
  origin: 'Badagry, Lagos, Nigeria';
  focus: 'frontend';
  stack: Technology[];
  philosophy: {
    code: 'clean' | 'pragmatic';
    design: 'systematic' | 'intuitive';
    users: 'first';
  };
  currently: {
    openToWork: true;
    location: 'Remote from the coast';
    timezone: 'WAT (UTC+1)';
  };
}

const akinruli: Developer = {
  name: 'Akinruli Emmanuel',
  origin: 'Badagry, Lagos, Nigeria',
  focus: 'frontend',
  stack: ['React', 'TypeScript', 'CSS', 'Node', 'PostgreSQL', 'Supabase'],
  philosophy: { code: 'clean', design: 'systematic', users: 'first' },
  currently: {
    openToWork: true,
    location: 'Remote from the coast',
    timezone: 'WAT (UTC+1)',
  },
};`}</code></pre>
              </div>
            </div>
          </div>
          <div className="hero-index" aria-hidden="true">
            PORTFOLIO <span aria-hidden="true">—</span> {currentYear}
          </div>
          <div className="hero-scroll-indicator" aria-hidden="true">
            <ChevronDown size={20} />
            <span>Scroll</span>
          </div>
        </section>

        <section id="work" className="section work-section">
          <div className="container">
            <div className="section-heading reveal">
              <p className="eyebrow">Selected Work <span className="eyebrow-line" aria-hidden="true"></span></p>
              <h2>Projects built<br /><span className="accent-word">for real use.</span></h2>
            </div>

            {featuredProject && (
              <ProjectCard
                project={featuredProject}
                index={0}
                isSelected={selectedProject === featuredProject.number}
                onSelect={() => setSelectedProject(featuredProject.number)}
              />
            )}

            <div className="project-grid">
              {projects.filter(p => !p.featured).map((project, index) => (
                <ProjectCard
                  key={project.name}
                  project={project}
                  index={index + 1}
                  isSelected={selectedProject === project.number}
                  onSelect={() => setSelectedProject(project.number)}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="journey" className="section journey-section">
          <div className="container">
            <div className="section-heading reveal">
              <p className="eyebrow">Journey <span className="eyebrow-line" aria-hidden="true"></span></p>
              <h2>Where I\'ve<br /><span className="accent-word">been.</span></h2>
            </div>

            <div className="journey-timeline">
              {journey.map((item, index) => (
                <JourneyCard key={item.year} item={item} index={index} />
              ))}
            </div>

            <div className="journey-origin reveal" style={{ transitionDelay: '300ms' }}>
              <div className="origin-badge">
                <Waves size={20} aria-hidden="true" />
                <span>Rooted in Badagry — where the lagoon meets the Atlantic</span>
              </div>
              <p className="origin-text">
                Badagry isn't just a location. It's the first storey building in Nigeria.
                It's the Point of No Return. It's coconut trees lining the beach,
                fishermen casting nets at dawn, and the smell of salt in the code I write.
                This place teaches you patience — tides don't rush, and neither does good craft.
              </p>
            </div>
          </div>
        </section>

        <section id="craft" className="section craft-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Craft <span className="eyebrow-line" aria-hidden="true"></span></p>
              <h2>What I<br /><span className="accent-word">work with.</span></h2>
            </div>

            <div className="craft-grid">
              {craft.map((group, groupIndex) => (
                <article key={group.category} className="craft-card reveal" style={{ transitionDelay: `${groupIndex * 100}ms` }}>
                  <div className="craft-header">
                    <div
                      className="craft-icon"
                      style={{
                        background: `var(--accent-${group.accent}-soft)`,
                        color: `var(--accent-${group.accent})`,
                      }}
                    >
                      <group.icon size={20} />
                    </div>
                    <h3>{group.category}</h3>
                  </div>
                  <ul>
                    {group.skills.map((skill, skillIndex) => (
                      <li key={skill.name} style={{ transitionDelay: `${skillIndex * 60}ms` }}>
                        <div className="skill-row">
                          <span className="skill-name">{skill.name}</span>
                          <span className="skill-level">{skill.level}%</span>
                        </div>
                        <SkillBar level={skill.level} delay={skillIndex * 60} />
                        <p className="skill-detail">{skill.detail}</p>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="container contact-grid">
            <div className="contact-copy">
              <p className="eyebrow">Contact <span className="eyebrow-line" aria-hidden="true"></span></p>
              <h2>Have something<br /><span className="accent-word">in mind?</span></h2>
              <p>
                I'm open to hearing about frontend and React development opportunities.
                Send a note and tell me what you're working on.
              </p>
              <div className="contact-links">
                <a className="contact-email" href="mailto:akinemma60@gmail.com">
                  <Mail size={18} /> akinemma60@gmail.com <ArrowUpRight size={16} />
                </a>
                <a className="contact-github" href="https://github.com/akinemma60-cpu" target="_blank" rel="noopener noreferrer">
                  <GithubIcon size={17} /> GitHub <ArrowUpRight size={15} />
                </a>
                <a className="contact-github" href="https://linkedin.com/in/akinruliemmanuel" target="_blank" rel="noopener noreferrer">
                  <LinkedinIcon size={17} /> LinkedIn <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <p className="form-intro">Send a message <span>All fields required</span></p>
              <div className="field-row">
                <label htmlFor="name">Your name</label>
                <input id="name" name="name" type="text" placeholder="Name" autoComplete="name" required />
              </div>
              <div className="field-row">
                <label htmlFor="email">Your email</label>
                <input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
              </div>
              <div className="field-row">
                <label htmlFor="project">What's it about?</label>
                <select id="project" name="project" defaultValue="Frontend opportunity">
                  <option value="Frontend opportunity">Frontend opportunity</option>
                  <option value="Business website">Business website</option>
                  <option value="React application">React application</option>
                  <option value="E-commerce">E-commerce</option>
                  <option value="Other project">Other project</option>
                </select>
              </div>
              <div className="field-row">
                <label htmlFor="message">A few details</label>
                <textarea id="message" name="message" rows="5" placeholder="Share a little about the project or role." required />
              </div>
              <button type="submit" className="button primary-button submit-button">
                Prepare email <ArrowUpRight size={17} />
              </button>
              {submitted && (
                <p className="form-success" role="status">
                  Your email app should open with the message ready to send.
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-main">
            <a href="#top" className="brand brand-footer" aria-label="Akinruli Emmanuel — Home">
              <span className="brand-mark" aria-hidden="true">AE</span>
              <span className="brand-text">Akinruli Emmanuel</span>
            </a>
            <p className="footer-copy">
              Frontend Developer building thoughtful experiences for the web — from Badagry, Lagos.
            </p>
            <div className="footer-origin">
              <Waves size={16} aria-hidden="true" />
              <span>Where the lagoon meets the Atlantic</span>
            </div>
            <div className="footer-social">
              <a href="https://github.com/akinemma60-cpu" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <GithubIcon size={20} />
              </a>
              <a href="https://linkedin.com/in/akinruliemmanuel" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <LinkedinIcon size={20} />
              </a>
              <a href="https://twitter.com/akinemma60" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <span style={{ fontSize: 20, fontWeight: 700 }}>✕</span>
              </a>
              <a href="mailto:akinemma60@gmail.com" aria-label="Email">
                <Mail size={20} />
              </a>
            </div>
          </div>
          <div className="footer-links">
            <h3>Explore</h3>
            <ul>
              {navItems.slice(1).map((item) => (
                <li key={item.href}><a href={item.href}>{item.label}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-links">
            <h3>Projects</h3>
            <ul>
              {projects.map((p) => (
                <li key={p.name}><a href={p.website} target="_blank" rel="noopener noreferrer">{p.name}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© {currentYear} Akinruli Emmanuel — Built with React, TypeScript, and coconut water</p>
          <a href="#top"><ChevronUp size={14} /> Back to top</a>
        </div>
      </footer>
    </div>
  );
}

export default App;