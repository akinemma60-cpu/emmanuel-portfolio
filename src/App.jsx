import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Code2,
  Database,
  Globe2,
  Mail,
  Menu,
  MonitorSmartphone,
  PanelsTopLeft,
  X,
} from 'lucide-react';
import './App.css';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];
const currentYear = new Date().getFullYear();

const skillGroups = [
  { title: 'Frontend', accent: 'teal', icon: Code2, items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  {
    title: 'Backend',
    accent: 'blue',
    icon: Database,
    items: ['Supabase', 'PostgreSQL', 'Authentication', 'CRUD operations', 'Row Level Security'],
  },
  { title: 'Tools', accent: 'gold', icon: PanelsTopLeft, items: ['Git', 'GitHub', 'VS Code', 'Netlify'] },
];

const services = [
  {
    title: 'Business websites',
    description: 'Clear, responsive websites that help businesses share their services and connect with customers.',
    icon: Globe2,
  },
  {
    title: 'React applications',
    description: 'Interactive frontend experiences, built with reusable components and a focus on usability.',
    icon: Code2,
  },
  {
    title: 'Responsive interfaces',
    description: 'Layouts that adapt thoughtfully to smaller screens, laptops and larger displays.',
    icon: MonitorSmartphone,
  },
  {
    title: 'Landing pages',
    description: 'Focused pages that make an offer, product or service easy to understand.',
    icon: ArrowUpRight,
  },
  {
    title: 'Web application UI',
    description: 'Structured screens and workflows for dashboards and browser based tools.',
    icon: PanelsTopLeft,
  },
  {
    title: 'Supabase integration',
    description: 'Authentication and data workflows using Supabase and PostgreSQL.',
    icon: Database,
  },
];

const projects = [
  {
    number: '01',
    name: 'NOVA',
    type: 'Digital asset dashboard',
    summary:
      'A dark, information-rich dashboard for exploring digital assets. The interface brings market stats, price performance, asset activity and holder information together in one view.',
    stack: ['React', 'JavaScript', 'Dashboard UI'],
    highlights: ['Market overview', 'Price performance charts', 'Asset and holder views'],
    website: 'https://kaleidoscopic-meringue-735664.netlify.app/',
    image: '/projects/nova.png',
    alt: 'NOVA digital asset dashboard showing a Bitcoin market overview and price chart',
    theme: 'nova',
  },
  {
    number: '02',
    name: 'NEXA',
    type: 'Business workspace',
    summary:
      'A business management workspace with a sign-in screen and account recovery links. The product presents tools for managing products, customers and orders alongside sales analytics.',
    stack: ['React', 'JavaScript', 'Supabase', 'PostgreSQL'],
    highlights: ['Sign-in and account creation entry points', 'Password recovery', 'Business management workspace'],
    website: 'https://spontaneous-hotteok-73c234.netlify.app/',
    image: '/projects/nexa.png',
    alt: 'NEXA business workspace sign-in page with account access and recovery options',
    theme: 'nexa',
  },
  {
    number: '03',
    name: "God's Grace Mega Driving School Academy",
    type: 'Driving school website',
    summary:
      'A local academy website introducing its manual and automatic driving lessons, course information and ways for prospective learners to get in touch.',
    stack: ['React', 'JavaScript', 'Responsive UI'],
    highlights: ['Manual and automatic lesson information', 'Course details', 'Contact and enquiry links'],
    website: 'https://gods-grace-driving-academy.netlify.app/',
    image: '/projects/driving-academy.png',
    alt: "God's Grace Mega Driving School Academy homepage with driving lesson information",
    theme: 'driving',
  },
  {
    number: '04',
    name: 'HGL Guest House',
    type: 'Hospitality website',
    summary:
      'A guest house website introducing its room options and facilities, with indicative rates and a booking enquiry flow for stays in East Legon, Accra.',
    stack: ['React', 'JavaScript', 'Responsive UI'],
    highlights: ['Room categories and indicative rates', 'Guest facilities', 'Booking enquiry flow'],
    website: 'https://lucky-strudel-207a67.netlify.app/',
    image: '/projects/hgl-guest-house.png',
    alt: 'HGL Guest House homepage presenting room options and a booking enquiry form',
    theme: 'hgl',
  },
  {
    number: '05',
    name: 'LUMIÈRE',
    type: 'E-commerce Website Concept',
    summary:
      'A luxury fragrance e-commerce website concept featuring elegant product presentation, premium visual design and a modern shopping experience.',
    stack: ['React', 'JavaScript', 'E-commerce UI'],
    highlights: ['Elegant product showcase', 'Premium visual design', 'Modern shopping experience', 'Product detail pages'],
    website: 'https://euphonious-selkie-7b8212.netlify.app/',
    image: '/projects/lumiere.jpg',
    alt: 'LUMIÈRE luxury fragrance emporium homepage with premium product presentation',
    theme: 'lumiere',
  },
];

const processSteps = [
  {
    number: '01',
    title: 'Understand the goal',
    text: 'Start with the people the site is for, what they need to know and what should be easy to do.',
  },
  {
    number: '02',
    title: 'Shape the experience',
    text: 'Plan a clear structure and responsive interface around the purpose of the project.',
  },
  {
    number: '03',
    title: 'Build and refine',
    text: 'Implement the experience, then refine the details across screen sizes and interactions.',
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    document.title = 'Akinruli Emmanuel | Frontend Developer';

    const metaDescription = document.querySelector('meta[name="description"]');
    metaDescription?.setAttribute(
      'content',
      'Akinruli Emmanuel is a frontend developer building responsive websites and React applications. Explore selected projects and get in touch.'
    );

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.reveal').forEach((item) => item.classList.add('is-visible'));
      return undefined;
    }

    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach((item) => item.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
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
      <a href="#main-content" className="skip-link">Skip to content</a>

      <header className="site-header">
        <div className="container nav-wrap">
          <a href="#home" className="brand" aria-label="Akinruli Emmanuel home">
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

          <a href="#contact" className="button primary-button header-button">Let’s talk <ArrowUpRight size={16} /></a>

          <button
            ref={menuButtonRef}
            type="button"
            className="menu-button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </header>

      <main id="main-content">
        <section id="home" className="hero section">
          <div className="container hero-grid">
            <div className="hero-copy reveal">
              <p className="eyebrow"><span className="eyebrow-line" /> Frontend developer <span className="eyebrow-divider">/</span> React developer</p>
              <h1>Interfaces that<br /><span>make sense.</span></h1>
              <p className="hero-name">I’m Akinruli Emmanuel.</p>
              <p className="lede">
                I build responsive websites and web applications with React, bringing clear ideas to life through considered design and code.
              </p>

              <div className="cta-row">
                <a href="#projects" className="button primary-button">Explore my work <ArrowDownRight size={17} /></a>
                <a href="#contact" className="text-link">Get in touch <ArrowUpRight size={16} /></a>
              </div>

              <div className="hero-footnote"><span className="availability-dot" /> Frontend development <span className="hero-footnote-divider">·</span> Responsive web experiences</div>
            </div>

            <a className="hero-feature reveal" href="#projects" aria-label="Explore featured project, NOVA digital asset dashboard">
              <div className="hero-feature-image">
                <img src="/projects/nova.png" alt="" fetchPriority="high" />
                <span className="feature-image-label"><span className="availability-dot" /> Selected project <span>01 / 05</span></span>
              </div>
              <div className="hero-feature-caption">
                <div><span className="project-kicker">Featured work</span><strong>NOVA <span>— Digital asset dashboard</span></strong></div>
                <span className="round-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
              </div>
            </a>
          </div>
          <div className="hero-index" aria-hidden="true">PORTFOLIO <span>—</span> 2026</div>
        </section>

        <section id="projects" className="section project-section">
          <div className="container">
            <div className="section-heading project-heading reveal">
              <div>
                <p className="eyebrow">A selection of my work <span className="eyebrow-line" /></p>
                <h2>Built to be useful.<br /><span>Made to feel right.</span></h2>
              </div>
              <p className="section-aside">A collection of interfaces and websites shaped around real needs, from a market dashboard to local business experiences and a luxury e-commerce concept.</p>
            </div>

            <div className="project-list">
              {projects.map((project) => (
                <article key={project.name} className={`project-card reveal ${project.theme}`}>
                  <a className="project-visual" href={project.website} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name} live website`}>
                    <img src={project.image} alt={project.alt} loading="lazy" />
                    <span className="image-open" aria-hidden="true"><ArrowUpRight size={20} /></span>
                    <span className="project-image-index">{project.number} <span>/ 05</span></span>
                  </a>

                  <div className="project-content">
                    <div className="project-heading-line"><span className="project-kicker">{project.type}</span><span className="project-number">{project.number}</span></div>
                    <h3>{project.name}</h3>
                    <p className="project-summary">{project.summary}</p>

                    <ul className="feature-list">
                      {project.highlights.map((highlight) => <li key={highlight}><Check size={15} />{highlight}</li>)}
                    </ul>

                    <div className="stack-row" aria-label="Project technologies and focus">
                      {project.stack.map((item) => <span key={item}>{item}</span>)}
                    </div>

                    <a href={project.website} target="_blank" rel="noreferrer" className="project-link">
                      View live project <ArrowUpRight size={17} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section about-section">
          <div className="container about-grid">
            <div className="about-heading reveal">
              <p className="eyebrow">A little about me <span className="eyebrow-line" /></p>
              <h2>Good web work starts with <span>clear thinking.</span></h2>
            </div>
            <div className="about-copy reveal">
              <p>
                I’m Akinruli Emmanuel, a frontend developer interested in the details that make a website feel easy to use: a clear layout, responsive behaviour and interactions that make sense.
              </p>
              <p>
                I work with React, JavaScript, HTML and CSS, and have also built with Supabase and PostgreSQL. My projects include business websites and web application interfaces.
              </p>
              <a href="https://github.com/akinemma60-cpu" target="_blank" rel="noreferrer" className="text-link about-link">More on GitHub <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>

        <section id="skills" className="section skill-section">
          <div className="container">
            <div className="section-heading reveal">
              <p className="eyebrow">Tools of the trade <span className="eyebrow-line" /></p>
              <h2>What I work with.</h2>
            </div>

            <div className="skill-grid">
              {skillGroups.map((group) => {
                const Icon = group.icon;
                return (
                  <article key={group.title} className={`skill-card reveal ${group.accent}`}>
                    <div className="skill-card-header"><span className="skill-icon"><Icon size={19} /></span><h3>{group.title}</h3></div>
                    <ul>{group.items.map((item) => <li key={item}><Check size={15} />{item}</li>)}</ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section process-section">
          <div className="container">
            <div className="section-heading reveal">
              <p className="eyebrow">How I approach a project <span className="eyebrow-line" /></p>
              <h2>Clear steps. Careful details.</h2>
            </div>
            <div className="process-grid">
              {processSteps.map((step) => (
                <article key={step.number} className="process-card reveal">
                  <span className="process-number">{step.number}</span><h3>{step.title}</h3><p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="section services-section">
          <div className="container">
            <div className="section-heading reveal">
              <p className="eyebrow">What I can help build <span className="eyebrow-line" /></p>
              <h2>Useful experiences for the web.</h2>
            </div>
            <div className="service-grid">
              {services.map(({ title, description, icon: Icon }) => (
                <article key={title} className="service-card reveal">
                  <div className="service-icon"><Icon size={19} /></div><h3>{title}</h3><p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="container contact-grid">
            <div className="contact-copy reveal">
              <p className="eyebrow">Contact <span className="eyebrow-line" /></p>
              <h2>Have something in mind?</h2>
              <p>I’m open to hearing about frontend and web development opportunities. Send a note and tell me what you’re working on.</p>
              <a className="contact-email" href="mailto:akinemma60@gmail.com"><Mail size={18} />akinemma60@gmail.com<ArrowUpRight size={16} /></a>
              <a className="contact-github" href="https://github.com/akinemma60-cpu" target="_blank" rel="noreferrer"><Code2 size={17} />Find me on GitHub <ArrowUpRight size={15} /></a>
            </div>

            <form className="contact-form reveal" onSubmit={handleSubmit}>
              <p className="form-intro">Send a message <span>All fields are required</span></p>
              <div className="field-row"><label htmlFor="name">Your name</label><input id="name" name="name" type="text" placeholder="Name" autoComplete="name" required /></div>
              <div className="field-row"><label htmlFor="email">Your email</label><input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></div>
              <div className="field-row"><label htmlFor="project">What’s it about?</label>
                <select id="project" name="project" defaultValue="Frontend opportunity">
                  <option value="Frontend opportunity">Frontend opportunity</option><option value="Business website">Business website</option><option value="React application">React application</option><option value="Landing page">Landing page</option><option value="Other project">Other project</option>
                </select>
              </div>
              <div className="field-row"><label htmlFor="message">A few details</label><textarea id="message" name="message" rows="4" placeholder="Share a little about the project or role." required /></div>
              <button type="submit" className="button primary-button submit-button">Prepare email <ArrowUpRight size={17} /></button>
              {submitted && <p className="form-success" role="status">Your email app should open with the message ready to send.</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-main">
            <a href="#home" className="brand brand-footer" aria-label="Akinruli Emmanuel home"><span className="brand-mark" aria-hidden="true">AE</span><span className="brand-text">Akinruli Emmanuel</span></a>
            <p className="footer-copy">Frontend Developer building thoughtful experiences for the web.</p>
          </div>
          <div className="footer-links"><h3>Explore</h3><ul>{navItems.slice(1).map((item) => <li key={item.href}><a href={item.href}>{item.label}</a></li>)}</ul></div>
          <div className="footer-links"><h3>Connect</h3><ul><li><a href="mailto:akinemma60@gmail.com">Email</a></li><li><a href="https://github.com/akinemma60-cpu" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a></li></ul></div>
        </div>
        <div className="container footer-bottom"><p>© {currentYear} Akinruli Emmanuel</p><a href="#home">Back to top ↑</a></div>
      </footer>
    </div>
  );
}

export default App;
