import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import resumeData from './data/resume.json';
import {
  Linkedin,
  Download,
  Mail,
  Menu,
  Terminal,
  Database,
  Cloud,
  Code,
  Award,
  GraduationCap
} from 'lucide-react';

const Title = ({ children }) => (
  <motion.h2
    className="section-title"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
  >
    {children}
  </motion.h2>
);


const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      const delta = y - lastY.current;
      if (Math.abs(delta) < 6) return;
      if (y < 80) {
        setHidden(false);
      } else if (delta > 0) {
        setHidden(true);
        setMenuOpen(false);
      } else {
        setHidden(false);
      }
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const addRipple = (e) => {
    const b = e.currentTarget;
    const r = b.getBoundingClientRect();
    const size = Math.max(r.width, r.height) / 2;
    const d = document.createElement('span');
    d.className = 'ripple';
    d.style.width = d.style.height = `${size}px`;
    d.style.left = `${e.clientX - r.left - size / 2}px`;
    d.style.top = `${e.clientY - r.top - size / 2}px`;
    b.appendChild(d);
    setTimeout(() => d.remove(), 600);
  };

  const getDynamicSummary = () => {
    const startDate = new Date('2021-06-01');
    const currentDate = new Date();
    const diffTime = currentDate - startDate;
    const yearsValue = Math.max(0, diffTime / (1000 * 60 * 60 * 24 * 365.25));
    const diffYears = parseFloat(yearsValue.toFixed(1)).toString();
    return resumeData.profile.summary.replace('{years}', diffYears);
  };

  const renderText = (text) => {
    if (!text) return null;
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index}>{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const stagger = {
    visible: { transition: { staggerChildren: 0.1 } }
  };

  const navItems = [
    ['#about', 'About'],
    ['#experience', 'Experience'],
    ['#skills', 'Skills'],
    ['#honors', 'Honors & Leadership'],
    ['#education', 'Education'],
    ['#contact', 'Contact'],
  ];

  const iconMap = { Code, Cloud, Database, Terminal };

  return (
    <>
      <header className={`site-header ${hidden ? 'site-header--hidden' : ''}`}>
        <div className="container header-bar">
          <a href="#" className="nav-logo">NV.</a>
          <ul className="nav-links">
            {navItems.map(([href, label]) => (
              <li key={href}><a className="nav-link" href={href}>{label}</a></li>
            ))}
          </ul>
          <button className="menu-btn" aria-label="Menu" onClick={() => setMenuOpen(o => !o)}>
            <Menu size={18} />
          </button>
        </div>
        <nav className={`mobile-nav ${menuOpen ? 'open' : ''}`}>
          {navItems.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section id="about" className="hero">
          <svg className="hero-rings" viewBox="0 0 760 760" fill="none" aria-hidden="true">
            {[370, 290, 210, 130, 50].map((r, i) => (
              <circle key={r} cx="380" cy="380" r={r} stroke="#fff0dc" strokeOpacity={[0.12, 0.16, 0.2, 0.26, 0.32][i]} strokeWidth="2" />
            ))}
          </svg>
          <motion.div
            className="container hero-inner"
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.div variants={fadeIn}>
              <span className="badge badge-solid">{resumeData.profile.title}</span>
            </motion.div>
            <motion.h1 variants={fadeIn}>
              Hi, I'm<br />{resumeData.profile.name}
            </motion.h1>
            <motion.p variants={fadeIn}>
              {getDynamicSummary()}
            </motion.p>
            <motion.div variants={fadeIn} className="btn-group">
              <a href="#contact" onClick={addRipple} className="btn btn-primary">
                <Mail size={18} /> Get In Touch
              </a>
              <a href={`${import.meta.env.BASE_URL}Nithesh_Velmurugan_Resume.pdf`} download="Nithesh_Velmurugan_Resume.pdf" onClick={addRipple} className="btn btn-secondary">
                <Download size={18} /> Download CV
              </a>
            </motion.div>
          </motion.div>
        </section>

        {/* Experience Section */}
        <section id="experience">
          <div className="container">
            <Title>Work Experience</Title>
            <div className="timeline">
              {resumeData.experience.map((exp, idx) => (
                <motion.div
                  key={idx}
                  className="timeline-item"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <div className="timeline-head">
                    <div>
                      <h3>{exp.role}</h3>
                      <p>{exp.company} {exp.client ? `| Client: ${exp.client}` : ''}</p>
                    </div>
                    <span className="date-pill">{exp.date}</span>
                  </div>
                  {Array.isArray(exp.desc) ? (
                    <ul className="bullets">
                      {exp.desc.map((point, i) => <li key={i}><span>{renderText(point)}</span></li>)}
                    </ul>
                  ) : (
                    <p className="card-text" style={{ margin: '2rem 0' }}>{renderText(exp.desc)}</p>
                  )}
                  <div className="pill-row">
                    {exp.tags.map(tag => <span key={tag} className="badge">{tag}</span>)}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills">
          <div className="container">
            <Title>Technical Arsenal</Title>
            <div className="grid-2">
              {resumeData.skills.map((category, idx) => {
                const Icon = iconMap[category.iconName] || Code;
                return (
                  <motion.div
                    key={idx}
                    className="card"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Icon size={24} className="card-icon" />
                    <h3>{category.title}</h3>
                    <div className="pill-row">
                      {category.skills.map(skill => <span key={skill} className="badge">{skill}</span>)}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Honors & Leadership Section */}
        <section id="honors">
          <div className="container">
            <Title>Honors & Leadership</Title>
            <div className="grid-2">
              {resumeData.honors_leadership.map((honor, idx) => (
                <motion.div
                  key={idx}
                  className="card card-row"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="icon-box"><Award size={24} /></div>
                  <p className="card-text">{renderText(honor)}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education">
          <div className="container">
            <Title>Education</Title>
            <div className="edu-wrap">
              {resumeData.education.map((edu, idx) => (
                <motion.div
                  key={idx}
                  className="card edu-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="icon-box"><GraduationCap size={40} /></div>
                  <div className="edu-body">
                    <div className="edu-head">
                      <h3>{edu.degree}</h3>
                      <span className="date-pill">{edu.date}</span>
                    </div>
                    <p>{edu.institution}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="contact">
          <div className="container">
            <motion.div
              className="contact-card"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <h2>Let's Build Something Great</h2>
              <p>
                Currently open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
              <div className="contact-mail">
                <Mail size={18} /> {resumeData.profile.email}
              </div>
              <div className="btn-group">
                <a href={`mailto:${resumeData.profile.email}`} onClick={addRipple} className="btn btn-primary">Say Hello</a>
                <a href={resumeData.profile.linkedin} onClick={addRipple} target="_blank" rel="noreferrer" className="btn btn-secondary">
                  <Linkedin size={18} /> Connect
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-bar">© {new Date().getFullYear()} {resumeData.profile.name}</div>
      </footer>
    </>
  );
};

export default App;
