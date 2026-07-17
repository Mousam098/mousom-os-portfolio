"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BrainCircuit,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Code2,
  Database,
  Download,
  GitBranch,
  Layers3,
  BadgeInfo,
  Mail,
  MapPin,
  Menu,
  Phone,
  Radar,
  ServerCog,
  Sparkles,
  SquareTerminal,
  X,
} from "lucide-react";
import NeuralCanvas from "@/components/NeuralCanvas";
import CommandPalette from "@/components/CommandPalette";
import ProjectCard from "@/components/ProjectCard";
import RoleTicker from "@/components/RoleTicker";
import {
  capabilityClusters,
  credentials,
  profile,
  projects,
  skills,
  timeline,
  type PortfolioMode,
} from "@/data/portfolio";

const capabilityIcons = [BrainCircuit, Code2, Layers3, ServerCog];
const skillIcons = [SquareTerminal, BrainCircuit, Radar, Code2, Database, BriefcaseBusiness];

export default function Home() {
  const [mode, setMode] = useState<PortfolioMode>("recruiter");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const glow = document.querySelector<HTMLElement>(".cursor-glow");
    if (!glow) return;

    const move = (event: PointerEvent) => {
      glow.style.transform = `translate3d(${event.clientX - 190}px, ${event.clientY - 190}px, 0)`;
    };

    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((project) => project.category)))],
    [],
  );

  const filteredProjects = useMemo(
    () => (activeCategory === "All" ? projects : projects.filter((project) => project.category === activeCategory)),
    [activeCategory],
  );

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <NeuralCanvas />
      <div className="cursor-glow" aria-hidden="true" />
      <div className="noise-layer" aria-hidden="true" />
      <div className="aurora aurora-one" aria-hidden="true" />
      <div className="aurora aurora-two" aria-hidden="true" />

      <nav className="site-nav glass-panel" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Mousom OS home">
          <span className="brand-mark">M</span>
          <span className="brand-copy">
            <strong>Mousom.OS</strong>
            <small>Intelligence Portfolio</small>
          </span>
        </a>

        <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#credentials" onClick={closeMenu}>Credentials</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>

        <div className="nav-actions">
          <CommandPalette />
          <div className="mode-switch" aria-label="Portfolio presentation mode">
            <button
              type="button"
              className={mode === "recruiter" ? "active" : ""}
              onClick={() => setMode("recruiter")}
            >
              Recruiter
            </button>
            <button
              type="button"
              className={mode === "developer" ? "active" : ""}
              onClick={() => setMode("developer")}
            >
              Developer
            </button>
          </div>
          <button
            className="mobile-menu-button"
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <section className="hero section-shell" id="top">
        <div className="hero-copy">
          <motion.div
            className="availability-chip"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="pulse-dot" />
            {profile.availability}
          </motion.div>

          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            AI SYSTEMS · PYTHON · DATA INTELLIGENCE
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
          >
            I build <span>intelligent software</span> from data, models and real-world problems.
          </motion.h1>

          <motion.div
            className="hero-role-line"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.24 }}
          >
            <span>{profile.name}</span>
            <i />
            <RoleTicker />
          </motion.div>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
          >
            Final-year Information Technology engineer focused on Python development, machine learning,
            Generative AI integration and decision-ready analytics. I move from raw data and problem definition
            to a usable product, dashboard or intelligent workflow.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36 }}
          >
            <a className="primary-button magnetic" href="#projects">
              Explore engineering work <ArrowDown size={17} />
            </a>
            <a className="secondary-button" href={profile.resume} download>
              <Download size={17} /> Download resume
            </a>
          </motion.div>

          <motion.div
            className="hero-socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
          >
            <a href={profile.github} target="_blank" rel="noreferrer"><GitBranch size={17} /> GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><BadgeInfo size={17} /> LinkedIn</a>
            <a href={`mailto:${profile.email}`}><Mail size={17} /> Email</a>
          </motion.div>
        </div>

        <motion.div
          className="hero-core-wrap"
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.12 }}
          aria-label="Interactive visual representation of Mousom's AI and data skill network"
        >
          <div className="core-stage">
            <div className="core-halo halo-one" />
            <div className="core-halo halo-two" />
            <div className="core-ring ring-one" />
            <div className="core-ring ring-two" />
            <div className="core-ring ring-three" />
            <div className="intelligence-core">
              <div className="core-surface" />
              <div className="core-glint" />
              <BrainCircuit size={54} strokeWidth={1.1} />
              <span>AI CORE</span>
            </div>

            <div className="orbit-label label-python">Python</div>
            <div className="orbit-label label-ml">ML</div>
            <div className="orbit-label label-sql">SQL</div>
            <div className="orbit-label label-genai">GenAI</div>
            <div className="orbit-label label-bi">Power BI</div>
            <div className="orbit-label label-aws">AWS</div>
          </div>

          <div className="core-console glass-panel">
            <div className="console-header">
              <span><i /> system.profile</span>
              <small>LIVE</small>
            </div>
            <div className="console-row"><span>primary_language</span><strong>Python</strong></div>
            <div className="console-row"><span>focus</span><strong>AI/ML + Data</strong></div>
            <div className="console-row"><span>location</span><strong>Kolkata, India</strong></div>
            <div className="console-row"><span>mode</span><strong>{mode}</strong></div>
          </div>
        </motion.div>

        <div className="hero-metrics glass-panel">
          <div><strong>07</strong><span>Portfolio projects</span></div>
          <div><strong>04</strong><span>Core capability tracks</span></div>
          <div><strong>Python</strong><span>Primary engineering language</span></div>
          <div><strong>2026</strong><span>B.Tech graduation</span></div>
        </div>
      </section>

      <section className="section-shell about-section" id="about">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 · PROFESSIONAL PROFILE</p>
            <h2>Engineering range, organised around one clear direction.</h2>
          </div>
          <p>
            My target is not a generic “everything in technology” profile. The portfolio is structured around
            AI/ML software engineering, with Python development and data analytics as complementary strengths.
          </p>
        </div>

        <div className="capability-grid">
          {capabilityClusters.map((cluster, index) => {
            const Icon = capabilityIcons[index];
            return (
              <motion.article
                className="capability-card glass-panel"
                key={cluster.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.07 }}
              >
                <div className="capability-number">0{index + 1}</div>
                <div className="capability-icon"><Icon size={24} /></div>
                <h3>{cluster.title}</h3>
                <p>{cluster.description}</p>
                <div className="mini-tags">
                  {cluster.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="profile-strip glass-panel">
          <div>
            <span className="strip-label">Current position</span>
            <strong>Final-year B.Tech Information Technology student</strong>
          </div>
          <div>
            <span className="strip-label">Training</span>
            <strong>Data Analytics & Machine Learning with GenAI</strong>
          </div>
          <div>
            <span className="strip-label">Working preference</span>
            <strong>On-site · Hybrid · Remote · Relocation open</strong>
          </div>
        </div>
      </section>

      <section className="section-shell projects-section" id="projects">
        <div className="section-heading projects-heading">
          <div>
            <p className="eyebrow">02 · SELECTED WORK</p>
            <h2>Projects presented as engineering evidence, not decorative cards.</h2>
          </div>
          <p>
            {mode === "recruiter"
              ? "Recruiter mode prioritises business value, role relevance and the outcome of each project."
              : "Developer mode exposes implementation choices, technology stacks and technical workflow details."}
          </p>
        </div>

        <div className="project-toolbar glass-panel">
          <div className="filter-group" aria-label="Filter projects">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={activeCategory === category ? "active" : ""}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <span>{filteredProjects.length} projects visible</span>
        </div>

        <div className="project-grid">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} mode={mode} index={index} />
          ))}
        </div>
      </section>

      <section className="section-shell skills-section" id="skills">
        <div className="section-heading">
          <div>
            <p className="eyebrow">03 · TECHNICAL SYSTEM</p>
            <h2>A practical stack centred on Python, data and applied intelligence.</h2>
          </div>
          <p>
            Skills are grouped by working purpose rather than arbitrary percentage bars. Python is the primary
            language; Java is intentionally represented as foundational knowledge.
          </p>
        </div>

        <div className="skills-layout">
          <div className="skill-radar glass-panel">
            <div className="radar-grid" aria-hidden="true">
              <span /><span /><span /><span />
              <i className="axis-one" /><i className="axis-two" /><i className="axis-three" />
            </div>
            <div className="radar-core"><BrainCircuit size={34} /><span>Python-first</span></div>
            <div className="radar-point point-ai">AI / ML</div>
            <div className="radar-point point-data">Analytics</div>
            <div className="radar-point point-cloud">Cloud</div>
            <div className="radar-point point-dev">Development</div>
            <div className="radar-scan" />
          </div>

          <div className="skill-groups">
            {Object.entries(skills).map(([group, groupSkills], index) => {
              const Icon = skillIcons[index];
              return (
                <motion.article
                  className="skill-group glass-panel"
                  key={group}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <div className="skill-title"><Icon size={19} /><h3>{group}</h3></div>
                  <div className="skill-pills">
                    {groupSkills.map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-shell timeline-section" id="journey">
        <div className="section-heading">
          <div>
            <p className="eyebrow">04 · JOURNEY</p>
            <h2>Education, applied training and technical leadership.</h2>
          </div>
          <p>
            The experience section stays evidence-based: academic engineering, current industry-oriented training,
            hackathon delivery and community involvement.
          </p>
        </div>

        <div className="timeline-shell glass-panel">
          <div className="timeline-line" aria-hidden="true" />
          {timeline.map((item, index) => (
            <motion.article
              className="timeline-item"
              key={item.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -25 : 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
            >
              <div className="timeline-node"><span /></div>
              <div className="timeline-period">{item.period}</div>
              <div className="timeline-content">
                <h3>{item.title}</h3>
                <strong>{item.place}</strong>
                <p>{item.detail}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section-shell credentials-section" id="credentials">
        <div className="section-heading">
          <div>
            <p className="eyebrow">05 · CREDENTIALS & LEARNING</p>
            <h2>Completed learning and a focused AI/cloud credential roadmap.</h2>
          </div>
          <p>
            Credential IDs and external verification links are deliberately omitted from the public interface.
            They can be added later without redesigning this section.
          </p>
        </div>

        <div className="credential-columns">
          <div className="credential-column">
            <div className="credential-column-title">
              <Award size={20} />
              <div><span>Completed learning</span><small>Current résumé record</small></div>
            </div>
            <div className="credential-grid">
              {credentials.completed.map((credential, index) => (
                <motion.article
                  className="credential-card glass-panel"
                  key={`${credential.issuer}-${credential.name}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.04 }}
                >
                  <div className="credential-check"><Check size={15} /></div>
                  <span>{credential.issuer}</span>
                  <h3>{credential.name}</h3>
                  <p>Professional learning credential</p>
                </motion.article>
              ))}
            </div>
          </div>

          <div className="credential-column roadmap-column">
            <div className="credential-column-title">
              <Sparkles size={20} />
              <div><span>AI & cloud roadmap</span><small>Next credential targets</small></div>
            </div>
            <div className="roadmap-list glass-panel">
              {credentials.roadmap.map((credential, index) => (
                <div className="roadmap-item" key={`${credential.issuer}-${credential.name}`}>
                  <span className="roadmap-index">0{index + 1}</span>
                  <div><strong>{credential.name}</strong><small>{credential.issuer}</small></div>
                  <em>{credential.status}</em>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell contact-section" id="contact">
        <div className="contact-card glass-panel">
          <div className="contact-copy">
            <p className="eyebrow">06 · CONTACT</p>
            <h2>Looking for an early-career engineer who can connect AI, Python and data?</h2>
            <p>
              Open to AI/ML, Python development, Generative AI, data analytics and adjacent software roles.
              Preferred locations include Kolkata, Bengaluru, Gurugram and Noida, with flexibility for remote or hybrid work.
            </p>
            <div className="location-pills">
              {profile.preferredLocations.map((location) => <span key={location}><MapPin size={13} />{location}</span>)}
            </div>
          </div>

          <div className="contact-actions-panel">
            <a href={`mailto:${profile.email}`}>
              <span><Mail size={20} /></span>
              <div><small>Email</small><strong>{profile.email}</strong></div>
              <ArrowUpRight size={18} />
            </a>
            <a href={profile.phoneHref}>
              <span><Phone size={20} /></span>
              <div><small>Phone</small><strong>{profile.phoneDisplay}</strong></div>
              <ArrowUpRight size={18} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <span><BadgeInfo size={20} /></span>
              <div><small>LinkedIn</small><strong>mousom-koley</strong></div>
              <ArrowUpRight size={18} />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <span><GitBranch size={20} /></span>
              <div><small>GitHub</small><strong>Mousam098</strong></div>
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        <div className="final-cta">
          <span>Ready to review the technical work?</span>
          <a href={profile.github} target="_blank" rel="noreferrer">
            Open complete GitHub profile <ArrowRight size={17} />
          </a>
        </div>
      </section>

      <footer>
        <div className="footer-brand">
          <span className="brand-mark">M</span>
          <div><strong>Mousom Koley</strong><small>AI/ML & Python Software Engineer</small></div>
        </div>
        <p>Designed as an original cinematic, glass-interface portfolio. Built for clarity, speed and recruiter usability.</p>
        <a href="#top">Back to top <ChevronRight size={15} /></a>
      </footer>
    </main>
  );
}
