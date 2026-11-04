import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Code2,
  Database,
  Globe,
  Mail,
  Menu,
  MessageCircle,
  MonitorSmartphone,
  Phone,
  Sparkles,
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

const skillGroups = [
  {
    title: 'Frontend',
    accent: 'teal',
    items: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    title: 'Backend',
    accent: 'purple',
    items: ['Supabase', 'PostgreSQL', 'Authentication', 'Database management', 'CRUD operations', 'Row Level Security'],
  },
  {
    title: 'Tools',
    accent: 'amber',
    items: ['Git', 'GitHub', 'VS Code', 'Netlify'],
  },
];

const services = [
  {
    title: 'Full-stack web development',
    description: 'End-to-end development for products and business tools that need both a polished interface and reliable backend logic.',
    icon: Code2,
  },
  {
    title: 'Business website development',
    description: 'Professional websites that help businesses present their services clearly and communicate value with confidence.',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Responsive website development',
    description: 'Mobile-friendly web experiences designed to feel natural and easy to use across devices.',
    icon: MonitorSmartphone,
  },
  {
    title: 'Landing page development',
    description: 'Focused, conversion-driven pages for campaigns, offers and business announcements.',
    icon: Sparkles,
  },
  {
    title: 'React application development',
    description: 'Interactive frontend experiences built with a strong structure and user-focused design decisions.',
    icon: Globe,
  },
  {
    title: 'Supabase backend integration',
    description: 'Authentication, database handling and business data flows implemented in a clean and maintainable way.',
    icon: Database,
  },
];

const processSteps = [
  {
    number: '01',
    title: 'Understand the goal',
    text: 'I start by learning what the project needs to achieve, who it serves and what action it should encourage.',
  },
  {
    number: '02',
    title: 'Design the experience',
    text: 'I shape a clean structure, intuitive flow and a polished interface that matches the business and audience.',
  },
  {
    number: '03',
    title: 'Build and refine',
    text: 'I implement the frontend and necessary backend logic, then refine details for responsiveness, clarity and usability.',
  },
];

const projects = [
  {
    name: 'NEXA Business Platform',
    type: 'Business operations platform',
    summary:
      'A business management platform built with React, Supabase and PostgreSQL, featuring authentication, inventory, customers, orders and dashboard analytics.',
    stack: ['React', 'JavaScript', 'Supabase', 'PostgreSQL'],
    features: [
      'User authentication',
      'Inventory management',
      'Customer management',
      'Order management',
      'Dashboard analytics',
      'Database operations',
      'Row Level Security',
      'Stock management',
    ],
    website: 'https://spontaneous-hotteok-73c234.netlify.app/',
    github: 'https://github.com/akinemma60-cpu/nexa-business-platform',
  },
  {
    name: "God's Grace Mega Driving School Academy",
    type: 'Driving school website',
    summary:
      'A responsive business website for a driving school, featuring services, course information and contact options.',
    stack: ['React', 'JavaScript', 'Responsive UI', 'Business website'],
    features: [
      'Business information',
      'Driving school services',
      'Course information',
      'Contact options',
      'Responsive design',
    ],
    website: 'https://gods-grace-driving-academy.netlify.app/',
    github: 'https://github.com/akinemma60-cpu/gods-grace-driving-academy',
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = 'Akinruli Emmanuel | Full-Stack Developer';

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        'Akinruli Emmanuel is a Full-Stack Developer working with React and Supabase to build modern, responsive web applications.'
      );
    }

    const revealItems = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.15 }
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = formData.get('name') || 'Client';
    const email = formData.get('email') || '';
    const message = formData.get('message') || '';
    const projectType = formData.get('project') || 'Project inquiry';
    const subject = encodeURIComponent(`Project inquiry from ${name} (${projectType})`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nProject type: ${projectType}\n\nProject details:\n${message}`
    );

    window.location.href = `mailto:akinemma60@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="portfolio-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container nav-wrap">
          <a href="#home" className="brand" aria-label="Akinruli Emmanuel home">
            <span className="brand-mark">AE</span>
            <span className="brand-text">Akinruli Emmanuel</span>
          </a>

          <nav className={`nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>

          <a href="#contact" className="button primary-button header-button">
            Contact me
          </a>

          <button
            type="button"
            className="menu-button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      <main id="main-content">
        <section id="home" className="hero section">
          <div className="container hero-grid">
            <div className="hero-copy reveal">
              <p className="eyebrow">Full-Stack Developer</p>
              <h1>
                Akinruli Emmanuel<span>.</span>
              </h1>
              <p className="hero-subtitle">React &amp; Supabase</p>
              <p className="lede">
                I build modern, responsive web applications that help businesses and organisations work more clearly,
                efficiently and confidently online.
              </p>

              <div className="cta-row">
                <a href="#projects" className="button primary-button">
                  Explore projects
                  <ArrowRight size={18} />
                </a>
                <a href="#contact" className="button secondary-button">
                  Contact me
                </a>
              </div>

              <ul className="status-list" aria-label="Key strengths">
                <li>React &amp; Supabase</li>
                <li>Frontend + backend</li>
                <li>Modern web apps</li>
              </ul>
            </div>

            <div className="hero-visual reveal" aria-label="Portfolio preview panel">
              <div className="showcase-card">
                <div className="showcase-topbar">
                  <span className="window-dot red"></span>
                  <span className="window-dot yellow"></span>
                  <span className="window-dot green"></span>
                </div>

                <div className="showcase-body">
                  <div className="mini-badge">Portfolio</div>
                  <h2>Building useful digital products.</h2>

                  <div className="dashboard-panel">
                    <div className="panel-block">
                      <span className="panel-label">Stack</span>
                      <strong>React + Supabase</strong>
                    </div>
                    <div className="panel-block accent-block">
                      <span className="panel-label">Focus</span>
                      <strong>Business tools</strong>
                    </div>
                  </div>

                  <div className="console-lines" aria-hidden="true">
                    <span></span>
                    <span className="short"></span>
                    <span></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section about-section">
          <div className="container">
            <div className="section-heading reveal">
              <p className="eyebrow">About me</p>
              <h2>Web applications built with clarity, structure and purpose.</h2>
            </div>

            <div className="about-grid">
              <div className="about-copy reveal">
                <p>
                  I am a Full-Stack Developer focused on creating useful, modern web applications with an emphasis on
                  thoughtful design and practical problem-solving.
                </p>
                <p>
                  I enjoy working across the frontend and backend, turning ideas into responsive, functional products that
                  people can actually use. My work combines React, JavaScript, HTML, CSS and Supabase to build experiences
                  that are both visually polished and dependable behind the scenes.
                </p>
              </div>

              <div className="about-card reveal">
                <h3>What I work with</h3>
                <div className="tag-row">
                  {['React', 'Supabase', 'PostgreSQL', 'Authentication', 'CRUD', 'RLS', 'Git', 'Netlify'].map((tag) => (
                    <span key={tag} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section process-section">
          <div className="container">
            <div className="section-heading reveal">
              <p className="eyebrow">How I work</p>
              <h2>Clear process. Thoughtful execution. Real business focus.</h2>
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

        <section id="skills" className="section skill-section">
          <div className="container">
            <div className="section-heading reveal">
              <p className="eyebrow">Technical skills</p>
              <h2>Frontend and backend capabilities built for real product work.</h2>
            </div>

            <div className="skill-grid">
              {skillGroups.map((group) => (
                <article key={group.title} className={`skill-card reveal ${group.accent}`}>
                  <div className="skill-card-header">
                    <span className="skill-dot"></span>
                    <h3>{group.title}</h3>
                  </div>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>
                        <Check size={16} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section project-section">
          <div className="container">
            <div className="section-heading reveal">
              <p className="eyebrow">Projects</p>
              <h2>Selected work that reflects both design and product thinking.</h2>
            </div>

            <div className="project-list">
              {projects.map((project) => (
                <article key={project.name} className="project-card reveal">
                  <div className="project-visual" aria-label={`${project.name} preview`}>
                    <div className="project-window">
                      <div className="window-topbar">
                        <span className="window-dot red"></span>
                        <span className="window-dot yellow"></span>
                        <span className="window-dot green"></span>
                      </div>

                      <div className="project-window-body">
                        <span className="project-type">{project.type}</span>
                        <h3>{project.name}</h3>
                        <div className="window-lines">
                          <span></span>
                          <span></span>
                          <span></span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="project-content">
                    <span className="project-kicker">{project.type}</span>
                    <h3>{project.name}</h3>
                    <p>{project.summary}</p>

                    <div className="stack-row">
                      {project.stack.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>

                    <ul className="feature-list">
                      {project.features.map((feature) => (
                        <li key={feature}>
                          <Check size={16} />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="project-actions">
                      <a href={project.website} target="_blank" rel="noreferrer" className="button secondary-button">
                        Live Demo
                        <ArrowUpRight size={16} />
                      </a>
                      <a href={project.github} target="_blank" rel="noreferrer" className="button ghost-button">
                        GitHub
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="section services-section">
          <div className="container">
            <div className="section-heading reveal">
              <p className="eyebrow">Services</p>
              <h2>Practical digital services for businesses and growing ideas.</h2>
            </div>

            <div className="service-grid">
              {services.map(({ title, description, icon: Icon }) => (
                <article key={title} className="service-card reveal">
                  <div className="service-icon">
                    <Icon size={22} />
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="container contact-grid">
            <div className="contact-copy reveal">
              <p className="eyebrow">Contact</p>
              <h2>Let’s build something useful.</h2>
              <p>
                If you need a modern web application, business website or frontend-backend solution, I would be glad to
                hear about your project.
              </p>

              <div className="contact-list">
                <a href="mailto:akinemma60@gmail.com">
                  <Mail size={18} />
                  akinemma60@gmail.com
                </a>
                <a href="tel:+2347033170489">
                  <Phone size={18} />
                  07033170489
                </a>
                <a href="https://wa.me/2347033170489?text=Hello%20Akinruli%2C%20I%20want%20to%20discuss%20a%20project." target="_blank" rel="noreferrer">
                  <MessageCircle size={18} />
                  WhatsApp
                </a>
              </div>
            </div>

            <form className="contact-form reveal" onSubmit={handleSubmit}>
              <div className="field-row">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" type="text" placeholder="Your name" required />
              </div>

              <div className="field-row">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" placeholder="your@email.com" required />
              </div>

              <div className="field-row">
                <label htmlFor="project">Project type</label>
                <select id="project" name="project" defaultValue="Business website">
                  <option value="Business website">Business website</option>
                  <option value="Full-stack application">Full-stack application</option>
                  <option value="Landing page">Landing page</option>
                  <option value="React application">React application</option>
                  <option value="Supabase integration">Supabase integration</option>
                  <option value="Existing website improvement">Existing website improvement</option>
                </select>
              </div>

              <div className="field-row">
                <label htmlFor="message">Project details</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Tell me about your project, goals, and timeline."
                  required
                ></textarea>
              </div>

              <button type="submit" className="button primary-button submit-button">
                Send inquiry
              </button>

              {submitted && <p className="form-success">Your email app should open with the message ready to send.</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <a href="#home" className="brand brand-footer" aria-label="Akinruli Emmanuel home">
              <span className="brand-mark">AE</span>
              <span className="brand-text">Akinruli Emmanuel</span>
            </a>
            <p className="footer-copy">Full-Stack Developer working with React and Supabase.</p>
          </div>

          <div className="footer-links">
            <h3>Navigation</h3>
            <ul>
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-links">
            <h3>Connect</h3>
            <ul>
              <li>
                <a href="mailto:akinemma60@gmail.com">Email</a>
              </li>
              <li>
                <a href="tel:+2347033170489">Phone</a>
              </li>
              <li>
                <a href="https://wa.me/2347033170489?text=Hello%20Akinruli%2C%20I%20want%20to%20discuss%20a%20project." target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href="https://github.com/akinemma60-cpu" target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Akinruli Emmanuel. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
