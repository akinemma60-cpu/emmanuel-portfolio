import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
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
    summary:
      'A luxury fragrance e-commerce concept featuring an elegant product catalog, detailed product pages with image galleries, a fragrance consultation flow, and a complete checkout experience. Built as a polished frontend demonstration of modern e-commerce UX patterns.',
    stack: ['React', 'JavaScript', 'CSS Modules', 'Context API'],
    highlights: [
      'Multi-page catalog with filtering and search',
      'Product detail pages with image zoom and variant selection',
      'Fragrance consultation wizard with personalized recommendations',
      'Cart drawer and multi-step checkout flow',
      'Responsive design across all breakpoints',
    ],
    website: 'https://euphonious-selkie-7b8212.netlify.app/',
    image: '/projects/lumiere.jpg',
    alt: 'LUMIÈRE luxury fragrance homepage with editorial product presentation',
    theme: 'lumiere',
    featured: true,
  },
  {
    number: '02',
    name: 'NEXA',
    type: 'Business Workspace',
    tag: 'Demo',
    summary:
      'A business management workspace with authentication, a dashboard for products, customers and orders, and sales analytics. Includes sign-in, account creation, password recovery, and a protected workspace area.',
    stack: ['React', 'JavaScript', 'Supabase', 'PostgreSQL', 'Row Level Security'],
    highlights: [
      'Email/password authentication with Supabase Auth',
      'Protected routes and session persistence',
      'Password recovery flow with email reset',
      'Dashboard with products, customers, orders management',
      'Sales analytics with charts and metrics',
    ],
    website: 'https://spontaneous-hotteok-73c234.netlify.app/',
    image: '/projects/nexa.png',
    alt: 'NEXA business workspace sign-in and dashboard interface',
    theme: 'nexa',
    featured: false,
  },
  {
    number: '03',
    name: 'NOVA',
    type: 'Digital Asset Dashboard',
    tag: 'Demo',
    summary:
      'A dark, information-dense dashboard for exploring digital assets. Combines market overview, price performance charts, asset details, and holder analytics in a single cohesive interface.',
    stack: ['React', 'JavaScript', 'Chart.js', 'CSS Grid'],
    highlights: [
      'Real-time market overview with key metrics',
      'Interactive price performance charts (multiple timeframes)',
      'Asset detail views with holder distribution',
      'Responsive data tables with sorting and filtering',
      'Dark theme optimized for data density',
    ],
    website: 'https://kaleidoscopic-meringue-735664.netlify.app/',
    image: '/projects/nova.png',
    alt: 'NOVA digital asset dashboard with Bitcoin market overview and charts',
    theme: 'nova',
    featured: false,
  },
  {
    number: '04',
    name: "God's Grace Driving School",
    type: 'Business Website',
    tag: 'Live',
    summary:
      'A local driving school website presenting manual and automatic lesson packages, instructor information, and a contact enquiry flow. Clean, accessible design focused on conversion for a small business.',
    stack: ['React', 'JavaScript', 'CSS Grid', 'Formspree'],
    highlights: [
      'Lesson packages for manual and automatic transmission',
      'Instructor profiles and credentials',
      'FAQ section addressing common learner questions',
      'Contact form with Formspree integration',
      'Mobile-first responsive layout',
    ],
    website: 'https://gods-grace-driving-academy.netlify.app/',
    image: '/projects/driving-academy.png',
    alt: "God's Grace Driving School homepage with lesson packages and contact form",
    theme: 'driving',
    featured: false,
  },
  {
    number: '05',
    name: 'HGL Guest House',
    type: 'Hospitality Website',
    tag: 'Live',
    summary:
      'A guest house website for a property in East Legon, Accra. Presents room categories with indicative rates, facilities, location context, and a booking enquiry flow.',
    stack: ['React', 'JavaScript', 'CSS Grid', 'Formspree'],
    highlights: [
      'Room categories with descriptions and indicative pricing',
      'Facilities showcase with image gallery',
      'Location map and area highlights',
      'Booking enquiry form with date selection',
      'Responsive design for international visitors',
    ],
    website: 'https://lucky-strudel-207a67.netlify.app/',
    image: '/projects/hgl-guest-house.png',
    alt: 'HGL Guest House homepage with room options and booking enquiry',
    theme: 'hgl',
    featured: false,
  },
];

const capabilities = [
  {
    category: 'Frontend',
    items: [
      { name: 'React', level: 90 },
      { name: 'TypeScript', level: 75 },
      { name: 'JavaScript (ES6+)', level: 95 },
      { name: 'HTML5 / CSS3', level: 95 },
      { name: 'Responsive Design', level: 90 },
      { name: 'Animation / Motion', level: 75 },
    ],
  },
  {
    category: 'Architecture & State',
    items: [
      { name: 'Component Architecture', level: 85 },
      { name: 'Context API / Hooks', level: 85 },
      { name: 'State Management', level: 75 },
      { name: 'Performance Optimization', level: 70 },
      { name: 'Code Splitting / Lazy Loading', level: 75 },
    ],
  },
  {
    category: 'Backend & Data',
    items: [
      { name: 'Supabase / PostgreSQL', level: 80 },
      { name: 'REST APIs', level: 80 },
      { name: 'Authentication / Auth Flows', level: 80 },
      { name: 'Row Level Security', level: 75 },
      { name: 'Database Design', level: 70 },
    ],
  },
  {
    category: 'Tools & Workflow',
    items: [
      { name: 'Git / GitHub', level: 90 },
      { name: 'Vite / Build Tools', level: 85 },
      { name: 'Netlify / Vercel', level: 85 },
      { name: 'VS Code', level: 90 },
      { name: 'Figma / Design Handoff', level: 75 },
    ],
  },
];

const processSteps = [
  {
    number: '01',
    title: 'Understand',
    text: 'Start with the people the product is for. Define the problem, the constraints, and what success looks like before writing code.',
  },
  {
    number: '02',
    title: 'Design',
    text: 'Shape the experience through wireframes and high-fidelity designs. Consider every screen size, interaction, and edge case.',
  },
  {
    number: '03',
    title: 'Build',
    text: 'Implement with clean, maintainable code. Component-driven architecture, thoughtful state management, and performance from day one.',
  },
  {
    number: '04',
    title: 'Refine',
    text: 'Polish the details: animations, accessibility, loading states, error handling. Ship, measure, and iterate based on real usage.',
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const menuButtonRef = useRef(null);
  const observerRef = useRef(null);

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
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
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

  return (
    <div className="portfolio-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <header className={`site-header ${scrollY > 20 ? 'scrolled' : ''}`}>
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
        <section id="top" className="hero section reveal">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true"></span>
                Frontend Developer
                <span className="eyebrow-divider" aria-hidden="true">/</span>
                React Specialist
              </p>
              <h1>
                Interfaces that<br />
                <span>make sense.</span>
              </h1>
              <p className="hero-name">I'm Akinruli Emmanuel.</p>
              <p className="lede">
                I build responsive websites and React applications with a focus on clean architecture,
                considered design, and interfaces that feel effortless to use.
              </p>

              <div className="cta-row">
                <a href="#work" className="button primary-button">
                  View Work <ArrowRight size={17} />
                </a>
                <a href="#contact" className="button secondary-button">
                  Contact <ArrowUpRight size={16} />
                </a>
              </div>

              <div className="hero-footnote">
                <span className="availability-dot" aria-hidden="true"></span>
                Available for frontend roles & contract work
                <span className="hero-footnote-divider" aria-hidden="true">·</span>
                Based in Ghana, remote-first
              </div>
            </div>

            <div className="hero-visual reveal" style={{ transitionDelay: '200ms' }}>
              <div className="hero-stats">
                <div className="stat">
                  <span className="stat-value">5</span>
                  <span className="stat-label">Projects</span>
                </div>
                <div className="stat">
                  <span className="stat-value">3+</span>
                  <span className="stat-label">Years Exp.</span>
                </div>
                <div className="stat">
                  <span className="stat-value">100%</span>
                  <span className="stat-label">Client Focus</span>
                </div>
              </div>
              <div className="hero-code-preview" aria-hidden="true">
                <div className="code-header">
                  <div className="code-dots">
                    <span></span><span></span><span></span>
                  </div>
                </div>
                <pre className="code-content"><code>{`function createInterface({ purpose, users }) {
  const structure = designForClarity(users);
  const interactions = buildForDelight(purpose);
  const code = writeWithCare(structure, interactions);
  return ship(code);
}`}</code></pre>
              </div>
            </div>
          </div>
          <div className="hero-index" aria-hidden="true">
            PORTFOLIO <span aria-hidden="true">—</span> {currentYear}
          </div>
        </section>

        <section id="work" className="section work-section">
          <div className="container">
            <div className="section-heading reveal">
              <p className="eyebrow">Selected Work <span className="eyebrow-line" aria-hidden="true"></span></p>
              <h2>Built for<br /><span>real use.</span></h2>
            </div>

            <div className="project-list">
              {projects.map((project, index) => (
                <article
                  key={project.name}
                  className={`project-card reveal ${project.featured ? 'featured' : ''} ${project.theme}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="project-visual-wrapper">
                    <a
                      className="project-visual"
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.name} live website`}
                    >
                      <img src={project.image} alt={project.alt} loading={index < 2 ? 'eager' : 'lazy'} />
                      <span className="image-open" aria-hidden="true">
                        <ExternalLink size={20} />
                      </span>
                      <span className="project-image-index">
                        {project.number} <span aria-hidden="true">/ {projects.length.toString().padStart(2, '0')}</span>
                      </span>
                      {project.tag && <span className="project-tag">{project.tag}</span>}
                    </a>
                  </div>

                  <div className="project-content">
                    <div className="project-meta">
                      <span className="project-kicker">{project.type}</span>
                      <span className="project-number">{project.number}</span>
                    </div>
                    <h3>{project.name}</h3>
                    <p className="project-summary">{project.summary}</p>

                    <ul className="feature-list">
                      {project.highlights.map((highlight) => (
                        <li key={highlight}>
                          <span className="feature-dot" aria-hidden="true"></span>
                          {highlight}
                        </li>
                      ))}
                    </ul>

                    <div className="stack-row" aria-label="Project technologies">
                      {project.stack.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>

                    <a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      View live project <ArrowUpRight size={17} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section about-section reveal">
          <div className="container about-grid">
            <div className="about-heading">
              <p className="eyebrow">About <span className="eyebrow-line" aria-hidden="true"></span></p>
              <h2>Good web work starts<br />with <span>clear thinking.</span></h2>
            </div>
            <div className="about-content">
              <div className="about-copy">
                <p>
                  I'm Akinruli Emmanuel, a frontend developer interested in the details that make
                  a website feel easy to use: a clear layout, responsive behaviour, and interactions
                  that make sense.
                </p>
                <p>
                  I work with React, JavaScript, HTML and CSS, and have also built with Supabase
                  and PostgreSQL. My projects include e-commerce concepts, business workspaces,
                  data dashboards, and websites for local businesses.
                </p>
                <p>
                  Beyond the code, I care about the craft: semantic markup, accessible patterns,
                  performant bundles, and a developer experience that scales.
                </p>
              </div>
              <div className="about-links">
                <a
                  href="https://github.com/akinemma60-cpu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  GitHub <ArrowUpRight size={16} />
                </a>
                <a
                  href="mailto:akinemma60@gmail.com"
                  className="text-link"
                >
                  Email <ArrowUpRight size={16} />
                </a>
                <a
                  href="#work"
                  className="text-link"
                >
                  Back to Work <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="capabilities" className="section capabilities-section reveal">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Technical Capabilities <span className="eyebrow-line" aria-hidden="true"></span></p>
              <h2>What I<br /><span>work with.</span></h2>
            </div>

            <div className="capabilities-grid">
              {capabilities.map((group) => (
                <article key={group.category} className="capability-card reveal">
                  <h3>{group.category}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item.name}>
                        <div className="skill-row">
                          <span className="skill-name">{item.name}</span>
                          <span className="skill-level">{item.level}%</span>
                        </div>
                        <div className="skill-bar">
                          <div
                            className="skill-fill"
                            style={{ width: `${item.level}%` }}
                            aria-hidden="true"
                          ></div>
                        </div>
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
              <h2>Clear steps.<br /><span>Careful details.</span></h2>
            </div>
            <div className="process-grid">
              {processSteps.map((step) => (
                <article key={step.number} className="process-card reveal">
                  <span className="process-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section reveal">
          <div className="container contact-grid">
            <div className="contact-copy">
              <p className="eyebrow">Contact <span className="eyebrow-line" aria-hidden="true"></span></p>
              <h2>Have something<br /><span>in mind?</span></h2>
              <p>
                I'm open to hearing about frontend and React development opportunities.
                Send a note and tell me what you're working on.
              </p>
              <div className="contact-links">
                <a className="contact-email" href="mailto:akinemma60@gmail.com">
                  <Mail size={18} /> akinemma60@gmail.com <ArrowUpRight size={16} />
                </a>
                <a className="contact-github" href="https://github.com/akinemma60-cpu" target="_blank" rel="noopener noreferrer">
                  <Code2 size={17} /> GitHub <ArrowUpRight size={15} />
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
                <textarea id="message" name="message" rows="4" placeholder="Share a little about the project or role." required />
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
            <h3>Connect</h3>
            <ul>
              <li><a href="mailto:akinemma60@gmail.com">Email</a></li>
              <li><a href="https://github.com/akinemma60-cpu" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={13} /></a></li>
            </ul>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© {currentYear} Akinruli Emmanuel</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default App;