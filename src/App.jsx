import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import { CONTACT, PROJECTS, SKILLS } from './data/portfolioData';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

const NAV_ITEMS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

const CURRENT_YEAR = new Date().getFullYear();

export default function App() {
  const rootRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }
    return () => document.body.classList.remove('no-scroll');
  }, [menuOpen]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
      });

      gsap.utils.toArray('.work-item').forEach((item) => {
        gsap.from(item, {
          y: 34,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 84%',
            once: true,
          },
        });
      });

      gsap.from('.skill-row', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.skills-list',
          start: 'top 84%',
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <div ref={rootRef}>
      <header className="pf-header">
        <div className="pf-header__inner">
          <a href="#top" className="pf-brand">
            <span className="pf-brand__name">Akinruli Emmanuel</span>
            <span className="pf-brand__role">Frontend / React</span>
          </a>

          <nav className="pf-nav" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="pf-nav__link">
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="pf-menu-btn"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={20} strokeWidth={1.5} />
          </button>
        </div>
      </header>

      <div
        className={`pf-mobile-nav ${menuOpen ? 'pf-mobile-nav--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="pf-mobile-nav__top">
          <span className="mono-kicker mono-kicker--light">Akinruli Emmanuel</span>
          <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
            <X size={22} strokeWidth={1.5} />
          </button>
        </div>

        <div className="pf-mobile-nav__links">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="pf-mobile-nav__link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>

        <p className="mono-kicker mono-kicker--light">{CONTACT.email}</p>
      </div>

      <main id="top">
        {/* Hero */}
        <section className="pf-hero">
          <div className="container">
            <div className="pf-hero__top hero-anim">
              <span className="mono-kicker">Frontend Developer · React Developer</span>
              <span className="pf-status">
                <span className="pf-status__dot" aria-hidden="true" />
                Available for projects &amp; roles
              </span>
            </div>

            <h1 className="display-serif pf-hero__title hero-anim">
              Designing &amp; building <em>thoughtful</em> web interfaces.
            </h1>

            <div className="pf-hero__bottom hero-anim">
              <div className="pf-hero__meta-list">
                <div>
                  <p className="mono-kicker">Focus</p>
                  <p className="pf-hero__meta-val">Responsive Websites &amp; React Apps</p>
                </div>
                <div>
                  <p className="mono-kicker">Core Stack</p>
                  <p className="pf-hero__meta-val">React, JavaScript, Supabase</p>
                </div>
                <div>
                  <p className="mono-kicker">Selected Index</p>
                  <p className="pf-hero__meta-val">05 Live Projects</p>
                </div>
                <div>
                  <p className="mono-kicker">Direct Contact</p>
                  <p className="pf-hero__meta-val">{CONTACT.email}</p>
                </div>
              </div>

              <div>
                <p className="pf-hero__lead">
                  I build responsive websites and React applications with clear structure, reliable
                  functionality, and careful attention to visual craft—from luxury e-commerce
                  concepts to data dashboards and client websites.
                </p>
                <div className="pf-hero__actions">
                  <a href="#work" className="pf-btn">
                    Explore Selected Work <ArrowDown size={15} />
                  </a>
                  <a href="#contact" className="pf-btn pf-btn--ghost">
                    Contact Me <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Selected Work */}
        <section id="work" className="pf-section">
          <div className="container">
            <div className="pf-section-head">
              <div>
                <p className="mono-kicker">01 / Selected Work</p>
                <h2 className="display-serif pf-section-head__title">Projects</h2>
              </div>
              <p className="pf-section-head__sub">
                Five live web experiences spanning e-commerce concepts, SaaS workspaces, digital
                asset interfaces, and business websites.
              </p>
            </div>

            <div className="work-list">
              {PROJECTS.map((project, idx) => (
                <article
                  key={project.id}
                  className={`work-item ${idx % 2 === 1 ? 'work-item--reverse' : ''}`}
                >
                  <a
                    href={project.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`work-stage work-stage--${project.theme}`}
                    aria-label={`Open ${project.name} live website`}
                  >
                    <div className="work-frame">
                      <img
                        src={project.image}
                        alt={project.alt}
                        className="work-frame__img"
                        loading="eager"
                      />
                    </div>
                    <span className="work-stage__pill">
                      Visit Live Site <ArrowUpRight size={13} />
                    </span>
                  </a>

                  <div className="work-info">
                    <div className="work-info__top">
                      <span className="work-info__num">
                        {project.number} / {project.category}
                      </span>
                      <span className="work-info__status">{project.status}</span>
                    </div>

                    <h3 className="display-serif work-info__title">{project.name}</h3>
                    <p className="work-info__summary">{project.summary}</p>

                    <ul className="work-highlights">
                      {project.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>

                    <div className="work-stack">
                      {project.stack.map((tech) => (
                        <span key={tech} className="work-stack__chip">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="work-actions">
                      <a
                        href={project.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pf-btn"
                      >
                        Live Demo <ArrowUpRight size={15} />
                      </a>
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pf-btn pf-btn--ghost"
                        >
                          <Code2 size={15} /> Source Code
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="pf-section pf-section--alt">
          <div className="container">
            <div className="pf-section-head">
              <div>
                <p className="mono-kicker">02 / About</p>
                <h2 className="display-serif pf-section-head__title">Approach</h2>
              </div>
            </div>

            <div className="about-grid">
              <p className="about-quote">
                Good interfaces feel <em>calm</em>, legible, and purposeful on every screen size.
              </p>

              <div className="about-body">
                <p>
                  I am Akinruli Emmanuel, a Frontend and React Developer focused on building
                  thoughtful interfaces, responsive websites, and practical web applications.
                </p>
                <p>
                  I care about clean visual hierarchy, accessible semantic markup, and predictable
                  application state. Whether shaping a multi-page React storefront, structuring a
                  Supabase-backed workspace, or building a clear website for a local business, I aim
                  to make every interaction straightforward for the people using it.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="pf-section">
          <div className="container">
            <div className="pf-section-head">
              <div>
                <p className="mono-kicker">03 / Capabilities</p>
                <h2 className="display-serif pf-section-head__title">Core Technologies</h2>
              </div>
              <p className="pf-section-head__sub">
                The tools and languages I use to design, structure, and ship web projects.
              </p>
            </div>

            <div className="skills-list">
              {SKILLS.map((skill, idx) => (
                <div key={skill.name} className="skill-row">
                  <span className="skill-row__idx">0{idx + 1}</span>
                  <h3 className="skill-row__name">{skill.name}</h3>
                  <p className="skill-row__desc">{skill.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="pf-contact">
          <div className="container">
            <div className="contact-grid">
              <div>
                <p className="mono-kicker mono-kicker--light">04 / Contact</p>
                <h2 className="display-serif contact-title">
                  Let’s build something <em>clear</em> and useful.
                </h2>
                <p className="contact-copy">
                  If you are looking for a frontend developer for a website, React application, or
                  team role, feel free to send an email or connect on GitHub and LinkedIn.
                </p>

                <div className="contact-email-box">
                  <a href={`mailto:${CONTACT.email}`} className="contact-email-link">
                    {CONTACT.email}
                  </a>
                  <button type="button" className="contact-copy-btn" onClick={handleCopyEmail}>
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="contact-socials">
                  <a
                    href={CONTACT.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-link"
                  >
                    <Code2 size={16} /> GitHub <ArrowUpRight size={14} />
                  </a>
                  <a
                    href={CONTACT.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-link"
                  >
                    <ArrowUpRight size={16} /> LinkedIn
                  </a>
                  <a href={`mailto:${CONTACT.email}`} className="contact-social-link">
                    <Mail size={16} /> Email <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>

              <form className="contact-form" onSubmit={handleContactSubmit}>
                <p className="mono-kicker mono-kicker--light">Send a Direct Message</p>

                <div className="contact-field">
                  <label htmlFor="contact-name" className="mono-kicker mono-kicker--light">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    className="contact-input"
                    placeholder="Your name"
                    value={formState.name}
                    onChange={(e) => setFormState((p) => ({ ...p, name: e.target.value }))}
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email" className="mono-kicker mono-kicker--light">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    className="contact-input"
                    placeholder="you@company.com"
                    value={formState.email}
                    onChange={(e) => setFormState((p) => ({ ...p, email: e.target.value }))}
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-message" className="mono-kicker mono-kicker--light">
                    Project or Role Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    className="contact-textarea"
                    placeholder="Tell me about what you are building..."
                    value={formState.message}
                    onChange={(e) => setFormState((p) => ({ ...p, message: e.target.value }))}
                  />
                </div>

                <button type="submit" className="pf-btn pf-btn--light">
                  Compose Email <ArrowUpRight size={15} />
                </button>

                {sent && (
                  <p className="contact-sent">
                    Your email client has been opened with your message addressed to {CONTACT.email}.
                  </p>
                )}
              </form>
            </div>

            <footer className="pf-footer">
              <span>© {CURRENT_YEAR} Akinruli Emmanuel</span>
              <span>Frontend &amp; React Developer</span>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}
