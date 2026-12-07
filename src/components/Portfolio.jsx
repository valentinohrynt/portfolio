import React, { useEffect, useState } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  ArrowUpRight,
  Pause,
  Play,
} from 'lucide-react';
import Capabilities from './Capabilities';
import Projects from './Projects';
import Experience from './Experience';
import Skills from './Skills';
import Highlights from './Highlights';
import MotionLab from './MotionLab';
import profileImage from '../assets/images/profile.png';

const copy = {
  id: {
    nav: [
      { label: 'Tentang', href: '#about' },
      { label: 'Fokus', href: '#capabilities' },
      { label: 'Proyek', href: '#work' },
      { label: 'Pengalaman', href: '#experience' },
      { label: 'Teknologi', href: '#skills' },
      { label: 'Sertifikasi', href: '#credentials' },
      { label: 'Kontak', href: '#contact' },
    ],
    role: 'Software Engineer · Backend & Mobile',
    heroGreeting: 'Halo, saya Valentino.',
    heroDesc:
      'Saya mahasiswa Sistem Informasi Universitas Jember yang terbiasa membangun backend web, REST API, dan aplikasi mobile. Sehari-hari saya banyak berkutat dengan Laravel (PHP), Node.js, MySQL/PostgreSQL, serta Android (Kotlin & Flutter).',
    viewProjects: 'Lihat proyek saya',
    contactMe: 'Hubungi via email',
    aboutTitle: 'Sedikit cerita tentang saya',
    aboutP1:
      'Saya suka ngulik bagaimana sistem di balik layar bekerja, mulai dari perancangan struktur tabel database, validasi input pengguna, sampai alur data yang aman antara backend dan aplikasi klien.',
    aboutP2:
      'Waktu magang sebagai Software Engineer di PT Telkom Indonesia, saya dipercaya membangun dua aplikasi internal operasional (TRACER & VANTAGE). Di sana saya banyak memegang rancangan database MySQL, pembuatan REST API Laravel 12, hingga integrasi tampilan web React dan model Python/Flask.',
    aboutP3:
      'Bagi saya, kode yang baik itu yang rapi, mudah dibaca orang lain di tim, dan menyelesaikan masalah tanpa dibuat-buat rumitnya.',
    contactTitle: 'Tertarik ngobrol atau kerja bareng?',
    contactDesc:
      'Saya terbuka untuk diskusi peluang kerja, proyek freelance, atau sekadar bertukar pikiran seputar software engineering. Silakan kontak saya langsung via email atau LinkedIn.',
    emailBtn: 'Kirim Email',
    location: 'Jember, Jawa Timur',
  },
  en: {
    nav: [
      { label: 'About', href: '#about' },
      { label: 'Capabilities', href: '#capabilities' },
      { label: 'Projects', href: '#work' },
      { label: 'Experience', href: '#experience' },
      { label: 'Skills', href: '#skills' },
      { label: 'Credentials', href: '#credentials' },
      { label: 'Contact', href: '#contact' },
    ],
    role: 'Software Engineer · Backend & Mobile',
    heroGreeting: "Hi, I'm Valentino.",
    heroDesc:
      "I'm an Information Systems student at the University of Jember focused on web backends, REST APIs, and mobile applications. My day-to-day work revolves around Laravel (PHP), Node.js, MySQL/PostgreSQL, and mobile development with Kotlin & Flutter.",
    viewProjects: 'Check out my projects',
    contactMe: 'Send an email',
    aboutTitle: 'A little about myself',
    aboutP1:
      'I enjoy figuring out how things work behind the scenes — from designing database tables and handling validation to making sure data moves reliably between APIs and client apps.',
    aboutP2:
      'During my Software Engineer internship at PT Telkom Indonesia, I worked on two internal systems (TRACER & VANTAGE). My main responsibilities were designing MySQL schemas, building Laravel 12 REST APIs, and integrating React web interfaces along with Python/Flask predictive services.',
    aboutP3:
      "I value straightforward, readable code that solves the actual problem without over-complicating things.",
    contactTitle: 'Want to connect or collaborate?',
    contactDesc:
      "I'm always open to discussing job opportunities, freelance work, or just chatting about software engineering. Feel free to reach out via email or LinkedIn.",
    emailBtn: 'Send Email',
    location: 'Jember, East Java, Indonesia',
  },
};

const Portfolio = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroPaused, setHeroPaused] = useState(false);
  const [language, setLanguage] = useState(() => {
    if (typeof window === 'undefined') return 'id';
    return window.localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'id';
  });

  const text = copy[language];

  useEffect(() => {
    const stage = document.getElementById('top');
    if (!stage) return undefined;
    let visible = true;
    const sync = () => stage.classList.toggle('hero-offscreen', !visible || document.hidden);
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }) : null;
    if (observer) observer.observe(stage);
    document.addEventListener('visibilitychange', sync);
    sync();
    return () => {
      if (observer) observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      stage.classList.remove('hero-offscreen');
    };
  }, []);

  const changeLanguage = (nextLang) => {
    setLanguage(nextLang);
    window.localStorage.setItem('portfolio-language', nextLang);
  };

  useEffect(() => {
    document.documentElement.lang = language === 'id' ? 'id' : 'en';
  }, [language]);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const targets = document.querySelectorAll('.editorial-heading, .editorial-copy, .motion-copy, .voxel-panel, .portfolio-section h2, .portfolio-section .craft-card, .contact-panel');
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('motion-reveal');
        observer.unobserve(entry.target);
      }
    }, { threshold: .12 });
    targets.forEach(target => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const root = document.querySelector('.portfolio-shell');
    if (!root) return undefined;
    const reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    let active = null, frame = 0, point = null;
    const reset = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      if (active) {
        active.classList.remove('pointer-active');
        ['--mx','--my','--rx','--ry'].forEach(prop => active.style.removeProperty(prop));
      }
      active = null;
      point = null;
    };
    const move = event => {
      if (event.pointerType !== 'mouse' || (reduce && reduce.matches)) return;
      const card = event.target.closest('.craft-card');
      if (!card || !root.contains(card)) { reset(); return; }
      if (active !== card) { reset(); active = card; }
      point = [event.clientX,event.clientY];
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!active || !point) return;
        const rect = active.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = Math.min(1, Math.max(0,(point[0]-rect.left)/rect.width));
        const y = Math.min(1, Math.max(0,(point[1]-rect.top)/rect.height));
        active.style.setProperty('--mx',(x*100)+'%');
        active.style.setProperty('--my',(y*100)+'%');
        active.style.setProperty('--rx',((.5-y)*8)+'deg');
        active.style.setProperty('--ry',((x-.5)*9)+'deg');
        active.classList.add('pointer-active');
      });
    };
    const out = event => {
      if (active && (!event.relatedTarget || !active.contains(event.relatedTarget))) reset();
    };
    root.addEventListener('pointermove', move, { passive:true });
    root.addEventListener('pointerout', out, { passive:true });
    root.addEventListener('pointercancel', reset);
    window.addEventListener('blur', reset);
    if (reduce && reduce.addEventListener) reduce.addEventListener('change', reset);
    return () => {
      reset();
      root.removeEventListener('pointermove',move);
      root.removeEventListener('pointerout',out);
      root.removeEventListener('pointercancel',reset);
      window.removeEventListener('blur',reset);
      if (reduce && reduce.removeEventListener) reduce.removeEventListener('change',reset);
    };
  }, []);

  return (
    <div className="portfolio-shell min-h-screen bg-dark-950 text-slate-100 selection:bg-sky-500/20 selection:text-sky-300">
      {/* Top Navbar */}
      <header className="site-nav sticky top-0 z-40">
        <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between px-6">
          <a href="#top" className="brand-mark font-semibold text-sm tracking-tight text-slate-100 hover:text-sky-400 transition">
            <span aria-hidden="true" className="brand-symbol">V</span> valentino.
          </a>

          <div className="hidden xl:flex items-center gap-5">
            <nav className="flex items-center gap-5 text-sm text-slate-300">
              {text.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="hover:text-slate-100 transition"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center rounded-md border border-dark-800 bg-dark-900 p-0.5 font-mono text-xs">
              {['id', 'en'].map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => changeLanguage(l)}
                  aria-pressed={language === l}
                  className={`px-2 py-0.5 rounded uppercase font-semibold transition ${
                    language === l ? 'bg-slate-800 text-slate-100' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 xl:hidden">
            <div className="flex items-center rounded-md border border-dark-800 bg-dark-900 p-0.5 font-mono text-[11px]">
              {['id', 'en'].map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => changeLanguage(l)}
                  aria-pressed={language === l}
                  className={`px-1.5 py-0.5 rounded uppercase font-semibold transition ${
                    language === l ? 'bg-slate-800 text-slate-100' : 'text-slate-500'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="p-1.5 rounded-md border border-dark-800 bg-dark-900 text-slate-400 hover:text-slate-200"
              aria-label={language === "id" ? "Buka atau tutup menu" : "Toggle menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav id="mobile-navigation" className="border-t border-dark-800 bg-dark-950 px-6 py-4 xl:hidden text-sm space-y-2">
            {text.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block text-slate-300 hover:text-slate-100 py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        {/* Luminous opening and editorial profile */}
        <div className="opening">
          <section id="top" className={'hero-stage' + (heroPaused ? ' hero-paused' : '')}>
            <div className="hero-atmosphere" aria-hidden="true">
              <div className="hero-ribbon hero-ribbon-one" />
              <div className="hero-ribbon hero-ribbon-two" />
              <div className="hero-ambient-light" />
              <div className="hero-stars" />
              <div className="hero-star-drift" />
            </div>
            <button type="button" className="hero-motion-toggle" onClick={() => setHeroPaused(v => !v)} aria-label={heroPaused ? (language === 'id' ? 'Lanjutkan animasi latar' : 'Resume background animation') : (language === 'id' ? 'Jeda animasi latar' : 'Pause background animation')} title={heroPaused ? (language === 'id' ? 'Lanjutkan animasi' : 'Resume animation') : (language === 'id' ? 'Jeda animasi' : 'Pause animation')}>{heroPaused ? <Play size={17} /> : <Pause size={17} />}</button>
            <div className="hero-content">
              <div className="hero-eyebrow"><span className="status-light" /> {text.role}</div>
              <h1>{text.heroGreeting}<br /><em>{language === 'id' ? 'Membangun untuk masa depan.' : 'Building for what’s next.'}</em></h1>
              <p className="hero-description">{text.heroDesc}</p>
              <div className="hero-actions">
                <a href="#work" className="button-primary">{text.viewProjects}<ArrowUpRight size={17} /></a>
                <a href="mailto:hariyantovalentino@gmail.com" className="button-glass"><Mail size={16} />{text.contactMe}</a>
              </div>
              <div className="hero-socials">
                <span>{text.location}</span>
                <a href="https://github.com/valentinohrynt" target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a>
                <a href="https://www.linkedin.com/in/valentinohariyanto" target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a>
              </div>
            </div>
            <div className="technology-strip" aria-label={language === 'id' ? 'Teknologi utama' : 'Core technologies'}>
              {['Laravel', 'Node.js', 'React', 'PostgreSQL', 'Kotlin', 'Flutter'].map((name) => <span key={name}>{name}</span>)}
            </div>
          </section>
          <section id="about" className="editorial-about">
            <div className="editorial-inner">
              <div className="editorial-heading">
                <span className="section-kicker">{language === 'id' ? '01 / Tentang saya' : '01 / About me'}</span>
                <h2>{language === 'id' ? 'Software yang' : 'Software with'} <em>{language === 'id' ? 'bermakna.' : 'purpose.'}</em></h2>
                <div className="profile-identity">
                  <img src={profileImage} alt="Valentino Hariyanto" loading="lazy" />
                  <div><strong>Valentino Hariyanto</strong><span>{language === 'id' ? 'Sistem Informasi, UNEJ' : 'Information Systems, UNEJ'}</span></div>
                </div>
              </div>
              <div className="editorial-copy">
                <h3>{text.aboutTitle}</h3>
                <p>{text.aboutP1}</p><p>{text.aboutP2}</p><p>{text.aboutP3}</p>
                <div className="editorial-stats">
                  {[
                    ['3.94 / 4.00', language === 'id' ? 'IPK' : 'GPA'],
                    ['34', language === 'id' ? 'Sertifikat tercatat' : 'Listed certifications'],
                    ['02', language === 'id' ? 'Sistem internal Telkom' : 'Internal Telkom systems'],
                    ['2022–2026', language === 'id' ? 'Pendidikan S1' : 'Bachelor’s studies'],
                  ].map(([value, label]) => <div key={label}><span className="metric-dot" /><strong>{value}</strong><span>{label}</span></div>)}
                </div>
              </div>
            </div>
          </section>
          <div className="opening-transition" aria-hidden="true" />
        </div>

        <MotionLab language={language} />

        {/* Sub-components */}
        <div id="capabilities">
          <Capabilities language={language} />
        </div>
        <Projects language={language} />
        <Experience language={language} />
        <Skills language={language} />
        <Highlights language={language} />

        {/* Contact Section */}
        <section id="contact" className="contact-section py-24">
          <div className="mx-auto max-w-5xl px-6">
            <div className="contact-panel craft-card p-8 sm:p-16 text-center max-w-3xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-100 mb-3">{text.contactTitle}</h2>
              <p className="text-sm text-slate-400 max-w-lg mx-auto mb-8 leading-relaxed">
                {text.contactDesc}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-xs">
                <a
                  href="mailto:hariyantovalentino@gmail.com"
                  className="inline-flex items-center gap-1.5 rounded-md bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold px-4 py-2.5 transition"
                >
                  <Mail size={14} /> {text.emailBtn}
                </a>
                <a
                  href="https://www.linkedin.com/in/valentinohariyanto"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-dark-850 hover:bg-slate-800 text-slate-200 px-4 py-2.5 transition"
                >
                  <Linkedin size={14} /> LinkedIn
                </a>
                <a
                  href="https://github.com/valentinohrynt"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-dark-850 hover:bg-slate-800 text-slate-200 px-4 py-2.5 transition"
                >
                  <Github size={14} /> GitHub
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean minimal footer */}
      <footer className="site-footer border-t border-dark-800 py-8 px-6 text-xs text-slate-400 font-mono">
        <div className="mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>© {new Date().getFullYear()} Valentino Hariyanto</div>
          <div>{text.location}</div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
