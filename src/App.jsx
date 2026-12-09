import { useEffect, useRef, useState, useMemo } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Code2,
  ExternalLink,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import './App.css';

const navItems = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Contact', href: '#contact' },
];

const currentYear = new Date().getFullYear();

const projects = [
  {
    number: '01',
    name: 'LUMIÈRE',
    type: 'E-commerce Concept',
    tag: 'Demo',
    tagColor: 'gold',
    summary:
      'A luxury fragrance e-commerce concept featuring an elegant product catalog, detailed product pages with image galleries, a fragrance consultation wizard, and a complete checkout experience. Built as a polished frontend demonstration of modern e-commerce UX patterns.',
    longSummary: [
      'The project explores how to translate the sensory, intimate experience of fragrance shopping into a digital interface. Rather than a standard grid of products, LUMIÈRE uses an editorial approach: full-bleed imagery, generous whitespace, and typography that feels closer to a niche perfume magazine than a typical storefront.',
      'Key technical challenges included building a performant image zoom component for product detail pages, a multi-step consultation wizard that adapts recommendations based on user preferences, and a cart/checkout flow that maintains state across sessions without a backend.',
      'The codebase demonstrates component composition patterns, Context API for global state (cart, favorites, comparison), custom hooks for media queries and scroll position, and CSS Modules for scoped, maintainable styling.',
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
      'Multi-page catalog with real-time search and category filtering',
      'Product detail pages with 360° image gallery and variant selection',
      'Fragrance consultation wizard with personalized recommendations',
      'Persistent cart drawer and multi-step checkout flow',
      'Fully responsive across all breakpoints with touch-optimized interactions',
      'Zero-runtime CSS with CSS Modules and custom properties',
    ],
    website: 'https://euphonious-selkie-7b8212.netlify.app/',
    github: 'https://github.com/akinemma60-cpu/lumiere',
    image: '/projects/lumiere.jpg',
    alt: 'LUMIÈRE luxury fragrance homepage with editorial product presentation',
    theme: 'lumiere',
    featured: true,
    accent: '#c9a86c',
  },
  {
    number: '02',
    name: 'NEXA',
    type: 'Business Workspace',
    tag: 'Demo',
    tagColor: 'blue',
    summary:
      'A business management workspace with authentication, a dashboard for products, customers and orders, and sales analytics. Includes sign-in, account creation, password recovery, and a protected workspace area.',
    longSummary: [
      'NEXA was built to explore full-stack patterns using Supabase as a backend-as-a-service. The application implements a complete authentication flow: email/password sign-up, sign-in with session persistence, protected routes, and password recovery via email.',
      'The workspace area features a responsive sidebar navigation, a dashboard with key metrics cards, and CRUD interfaces for products, customers, and orders. Data is fetched and mutated through Supabase client with Row Level Security policies ensuring users only access their own data.',
      'Charts are rendered with a lightweight charting library, and the UI adapts to different screen sizes with a collapsible sidebar on mobile.',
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
      'Complete auth flow: sign-up, sign-in, password reset, session persistence',
      'Protected routes with automatic redirect on auth state change',
      'Dashboard with metrics cards, recent activity, and quick actions',
      'Full CRUD for products, customers, orders with optimistic updates',
      'Sales analytics with interactive charts (revenue, orders, top products)',
      'Responsive layout with collapsible sidebar navigation',
    ],
    website: 'https://spontaneous-hotteok-73c234.netlify.app/',
    github: 'https://github.com/akinemma60-cpu/nexa',
    image: '/projects/nexa.png',
    alt: 'NEXA business workspace sign-in and dashboard interface',
    theme: 'nexa',
    featured: false,
    accent: '#5a8fd9',
  },
  {
    number: '03',
    name: 'NOVA',
    type: 'Digital Asset Dashboard',
    tag: 'Demo',
    tagColor: 'emerald',
    summary:
      'A dark, information-dense dashboard for exploring digital assets. Combines market overview, price performance charts, asset details, and holder analytics in a single cohesive interface.',
    longSummary: [
      'NOVA tackles the challenge of presenting high-density financial data in a way that remains scannable and actionable. The interface uses a dark theme optimized for extended viewing sessions, with a carefully calibrated color system for positive/negative movements, warnings, and neutral states.',
      'The dashboard aggregates data from multiple API endpoints and presents it through interactive charts (candlestick, line, area), sortable/filterable data tables, and detail drawers. Performance optimizations include virtualized lists for large datasets, debounced search, and memoized chart components.',
    ],
    stack: [
      { name: 'React 19', category: 'core' },
      { name: 'Chart.js', category: 'visualization' },
      { name: 'CSS Grid', category: 'layout' },
      { name: 'TanStack Virtual', category: 'performance' },
      { name: 'Custom Hooks', category: 'architecture' },
    ],
    highlights: [
      'Real-time market overview with key metrics and sparklines',
      'Interactive price charts with multiple timeframes (1H, 24H, 7D, 30D, 1Y)',
      'Asset detail views with holder distribution and transaction history',
      'Virtualized data tables with sorting, filtering, and column resizing',
      'Dark theme with semantic color system for financial data',
      'Responsive layout that reflows from multi-column to stacked on mobile',
    ],
    website: 'https://kaleidoscopic-meringue-735664.netlify.app/',
    github: 'https://github.com/akinemma60-cpu/nova',
    image: '/projects/nova.png',
    alt: 'NOVA digital asset dashboard with Bitcoin market overview and charts',
    theme: 'nova',
    featured: false,
    accent: '#3aa87a',
  },
  {
    number: '04',
    name: "God's Grace Driving School",
    type: 'Business Website',
    tag: 'Live',
    tagColor: 'amber',
    summary:
      'A local driving school website presenting manual and automatic lesson packages, instructor information, and a contact enquiry flow. Clean, accessible design focused on conversion for a small business.',
    longSummary: [
      'This project was built for a real client — a driving school in Accra, Ghana. The goal was a simple, trustworthy website that converts visitors into enquiries. The design prioritizes clarity: lesson packages are presented with clear pricing, instructor credentials build trust, and the contact form is frictionless.',
      'The site uses Formspree for form handling without a backend, and is deployed on Netlify with automatic HTTPS. Performance is optimized through code splitting, image optimization, and minimal JavaScript.',
    ],
    stack: [
      { name: 'React 19', category: 'core' },
      { name: 'CSS Grid / Flexbox', category: 'layout' },
      { name: 'Formspree', category: 'backend' },
      { name: 'Netlify', category: 'hosting' },
    ],
    highlights: [
      'Lesson packages for manual and automatic transmission with clear pricing',
      'Instructor profiles with credentials and availability',
      'FAQ section addressing common learner questions',
      'Contact form with Formspree integration and honeypot spam protection',
      'Mobile-first responsive layout with touch-friendly targets',
      'SEO optimized with semantic HTML and meta tags',
    ],
    website: 'https://gods-grace-driving-academy.netlify.app/',
    github: 'https://github.com/akinemma60-cpu/driving-school',
    image: '/projects/driving-academy.png',
    alt: "God's Grace Driving School homepage with lesson packages and contact form",
    theme: 'driving',
    featured: false,
    accent: '#e8a838',
  },
  {
    number: '05',
    name: 'HGL Guest House',
    type: 'Hospitality Website',
    tag: 'Live',
    tagColor: 'rose',
    summary:
      'A guest house website for a property in East Legon, Accra. Presents room categories with indicative rates, facilities, location context, and a booking enquiry flow.',
    longSummary: [
      'HGL Guest House serves international and local travelers. The design balances aspiration (showcasing the property at its best) with utility (clear rates, easy enquiry). Room categories use a card layout with image galleries, and the booking enquiry form captures dates, guest count, and special requests.',
      'The site includes a location section with an embedded map and nearby attractions, helping visitors contextualize the stay. Images are optimized and served via Netlify\'s image CDN.',
    ],
    stack: [
      { name: 'React 19', category: 'core' },
      { name: 'CSS Grid / Flexbox', category: 'layout' },
      { name: 'Formspree', category: 'backend' },
      { name: 'Netlify Image CDN', category: 'performance' },
    ],
    highlights: [
      'Room categories with descriptions, amenities, and indicative pricing',
      'Facilities showcase with lightbox image gallery',
      'Location map with nearby landmarks and transport links',
      'Booking enquiry form with date picker and guest selection',
      'Responsive design optimized for international mobile visitors',
      'Fast loading with optimized images and minimal JS bundle',
    ],
    website: 'https://lucky-strudel-207a67.netlify.app/',
    github: 'https://github.com/akinemma60-cpu/hgl-guest-house',
    image: '/projects/hgl-guest-house.png',
    alt: 'HGL Guest House homepage with room options and booking enquiry',
    theme: 'hgl',
    featured: false,
    accent: '#d96a7a',
  },
];

const capabilities = [
  {
    category: 'Frontend Core',
    icon: Code2,
    accent: 'gold',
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
    accent: 'blue',
    skills: [
      { name: 'Component Architecture', level: 90, detail: 'Composition, compound components, render props, HOCs' },
      { name: 'State Management', level: 85, detail: 'Context, Redux Toolkit, Zustand, Jotai, server state' },
      { name: 'Data Fetching', level: 88, detail: 'TanStack Query, SWR, GraphQL, REST, caching strategies' },
      { name: 'Performance Optimization', level: 82, detail: 'Code splitting, memoization, virtualization, bundle analysis' },
      { name: 'Testing', level: 75, detail: 'Vitest, React Testing Library, Playwright, CI integration' },
      { name: 'Design Systems', level: 80, detail: 'Tokens, component libraries, Storybook, documentation' },
    ],
  },
  {
    category: 'Backend & Infrastructure',
    icon: GithubIcon,
    accent: 'emerald',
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
    icon: Code2,
    accent: 'rose',
    skills: [
      { name: 'UI/UX Sensibility', level: 88, detail: 'Visual hierarchy, motion, micro-interactions, accessibility' },
      { name: 'Design Tools', level: 82, detail: 'Figma, design tokens, handoff specs, prototyping' },
      { name: 'Product Thinking', level: 85, detail: 'User flows, edge cases, analytics, experimentation' },
      { name: 'Technical Writing', level: 80, detail: 'README, API docs, architecture decision records, RFCs' },
      { name: 'Code Review & Mentorship', level: 85, detail: 'Constructive feedback, pairing, knowledge sharing' },
      { name: 'Debugging & Observability', level: 82, detail: 'DevTools, logging, error boundaries, Sentry, profiling' },
    ],
  },
];

const processSteps = [
  {
    number: '01',
    title: 'Understand',
    text: 'Start with the people the product is for. Define the problem, the constraints, and what success looks like before writing code.',
    detail: 'Stakeholder interviews, user research, competitive audit, technical discovery, success metrics definition.',
  },
  {
    number: '02',
    title: 'Design',
    text: 'Shape the experience through wireframes and high-fidelity designs. Consider every screen size, interaction, and edge case.',
    detail: 'Information architecture, user flows, wireframes, design system, high-fidelity mockups, prototyping, design review.',
  },
  {
    number: '03',
    title: 'Build',
    text: 'Implement with clean, maintainable code. Component-driven architecture, thoughtful state management, performance from day one.',
    detail: 'Project setup, component library, feature development, API integration, testing, code review, CI/CD.',
  },
  {
    number: '04',
    title: 'Refine',
    text: 'Polish the details: animations, accessibility, loading states, error handling. Ship, measure, and iterate based on real usage.',
    detail: 'QA, accessibility audit, performance budget, analytics setup, launch, monitoring, iteration cycles.',
  },
];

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

function TwitterIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
    </svg>
  );
}

function Tag({ color, children }) {
  const colors = {
    gold: 'var(--tag-gold)',
    blue: 'var(--tag-blue)',
    emerald: 'var(--tag-emerald)',
    amber: 'var(--tag-amber)',
    rose: 'var(--tag-rose)',
  };
  return (
    <span className="project-tag" style={{ '--tag-color': colors[color] || colors.gold }}>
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
          setTimeout(() => setAnimated(true), delay);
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

function ProjectCard({ project, index, isSelected, onSelect }) {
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
              <span className="project-kicker" style={{ color: project.accent }}>{project.type}</span>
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
                  <span className="feature-dot" style={{ background: project.accent }} aria-hidden="true"></span>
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
          <span className="project-kicker" style={{ color: project.accent }}>{project.type}</span>
          <span className="project-number">{project.number}</span>
        </div>
        <h3>{project.name}</h3>
        <p className="project-summary">{project.summary}</p>

        <ul className="feature-list">
          {project.highlights.slice(0, 3).map((highlight, i) => (
            <li key={i} style={{ transitionDelay: `${i * 50}ms` }}>
              <span className="feature-dot" style={{ background: project.accent }} aria-hidden="true"></span>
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

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const menuButtonRef = useRef(null);
  const observerRef = useRef(null);
  const heroRef = useRef(null);

  useEffect(() => {
    document.title = 'Akinruli Emmanuel | Frontend Developer';

    const metaDescription = document.querySelector('meta[name="description"]');
    metaDescription?.setAttribute(
      'content',
      'Akinruli Emmanuel — Frontend Developer building responsive websites and React applications. Selected projects: LUMIÈRE, NEXA, NOVA, and more.'
    );

    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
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
      </header>

      <main id="main-content">
        <section id="top" className="hero section reveal" ref={heroRef}>
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true"></span>
                Frontend Developer
                <span className="eyebrow-divider" aria-hidden="true">/</span>
                React Specialist
              </p>
              <h1>
                I build interfaces<br />
                <span className="accent-word">that make sense.</span>
              </h1>
              <p className="hero-name">Akinruli Emmanuel</p>
              <p className="lede">
                Clean architecture, considered design, and interactions that feel effortless.
                Currently open to frontend roles and contract work.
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
                <span className="badge">Remote First</span>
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
                  <span className="stat-label">Years Experience</span>
                </div>
                <div className="stat">
                  <span className="stat-value" data-target="100">0</span>
                  <span className="stat-label">% Client Focus</span>
                </div>
              </div>

              <div className="hero-code-preview" aria-hidden="true">
                <div className="code-header">
                  <div className="code-dots">
                    <span style={{ background: '#c95a4a' }}></span>
                    <span style={{ background: '#c9a86c' }}></span>
                    <span style={{ background: '#3aa87a' }}></span>
                  </div>
                  <span className="code-filename">interface.ts</span>
                </div>
                <pre className="code-content"><code>{`interface Developer {
  name: string;
  focus: 'frontend' | 'fullstack';
  stack: Technology[];
  philosophy: {
    code: 'clean' | 'pragmatic';
    design: 'systematic' | 'intuitive';
    users: 'first';
  };
  currently: {
    openToWork: boolean;
    location: 'Ghana (remote)';
  };
}

const akinruli: Developer = {
  name: 'Akinruli Emmanuel',
  focus: 'frontend',
  stack: ['React', 'TypeScript', 'CSS', 'Node', 'PostgreSQL'],
  philosophy: { code: 'clean', design: 'systematic', users: 'first' },
  currently: { openToWork: true, location: 'Ghana (remote)' },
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
              <h2>Projects built<br /><span>for real use.</span></h2>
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

        <section id="about" className="section about-section reveal">
          <div className="container about-grid">
            <div className="about-heading">
              <p className="eyebrow">About <span className="eyebrow-line" aria-hidden="true"></span></p>
              <h2>Good web work starts<br />with <span className="accent-word">clear thinking.</span></h2>
            </div>
            <div className="about-content">
              <div className="about-copy">
                <p>
                  I'm Akinruli Emmanuel, a frontend developer interested in the details that make
                  a website feel easy to use: a clear layout, responsive behaviour, and interactions
                  that make sense.
                </p>
                <p>
                  I work with React, TypeScript, HTML and CSS, and have also built with Supabase,
                  PostgreSQL, and Node.js. My projects include e-commerce concepts, business workspaces,
                  data dashboards, and websites for local businesses.
                </p>
                <p>
                  Beyond the code, I care about the craft: semantic markup, accessible patterns,
                  performant bundles, and a developer experience that scales.
                </p>
              </div>
              <div className="about-stats">
                <div className="about-stat">
                  <span className="stat-value">5</span>
                  <span className="stat-label">Production Projects</span>
                </div>
                <div className="about-stat">
                  <span className="stat-value">3+</span>
                  <span className="stat-label">Years Writing Code</span>
                </div>
                <div className="about-stat">
                  <span className="stat-value">15+</span>
                  <span className="stat-label">Components Built</span>
                </div>
              </div>
              <div className="about-links">
                <a
                  href="https://github.com/akinemma60-cpu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  <GithubIcon size={16} /> GitHub
                </a>
                <a
                  href="https://linkedin.com/in/akinruliemmanuel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  <LinkedinIcon size={16} /> LinkedIn
                </a>
                <a
                  href="mailto:akinemma60@gmail.com"
                  className="text-link"
                >
                  <Mail size={16} /> Email
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="capabilities" className="section capabilities-section reveal">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Technical Capabilities <span className="eyebrow-line" aria-hidden="true"></span></p>
              <h2>What I<br /><span className="accent-word">work with.</span></h2>
            </div>

            <div className="capabilities-grid">
              {capabilities.map((group, groupIndex) => (
                <article key={group.category} className="capability-card reveal" style={{ transitionDelay: `${groupIndex * 100}ms` }}>
                  <div className="capability-header">
                    <div
                      className="capability-icon"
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

        <section className="section process-section reveal">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Process <span className="eyebrow-line" aria-hidden="true"></span></p>
              <h2>Clear steps.<br /><span className="accent-word">Careful details.</span></h2>
            </div>
            <div className="process-grid">
              {processSteps.map((step, index) => (
                <article key={step.number} className="process-card reveal" style={{ transitionDelay: `${index * 100}ms` }}>
                  <div className="process-header">
                    <span className="process-number">{step.number}</span>
                    <div className="process-line" aria-hidden="true"></div>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <p className="process-detail">{step.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section reveal">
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
              Frontend Developer building thoughtful experiences for the web.
            </p>
            <div className="footer-social">
              <a href="https://github.com/akinemma60-cpu" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <GithubIcon size={20} />
              </a>
              <a href="https://linkedin.com/in/akinruliemmanuel" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <LinkedinIcon size={20} />
              </a>
              <a href="https://twitter.com/akinemma60" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <TwitterIcon size={20} />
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
          <p>© {currentYear} Akinruli Emmanuel</p>
          <a href="#top">Back to top <ChevronUp size={14} /></a>
        </div>
      </footer>
    </div>
  );
}

export default App;