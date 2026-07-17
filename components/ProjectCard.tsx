"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Braces, Database, LineChart, Sparkles } from "lucide-react";
import type { PortfolioMode, Project } from "@/data/portfolio";

const categoryIcons = {
  "AI / GenAI": Sparkles,
  "Machine Learning": Braces,
  "Data Analytics": LineChart,
  "Data Engineering": Database,
};

type Props = {
  project: Project;
  mode: PortfolioMode;
  index: number;
};

export default function ProjectCard({ project, mode, index }: Props) {
  const Icon = categoryIcons[project.category];

  const handleTilt = (event: React.PointerEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 5;
    const rotateX = ((y / rect.height) - 0.5) * -5;
    card.style.setProperty("--rotate-x", `${rotateX}deg`);
    card.style.setProperty("--rotate-y", `${rotateY}deg`);
    card.style.setProperty("--glow-x", `${x}px`);
    card.style.setProperty("--glow-y", `${y}px`);
  };

  const resetTilt = (event: React.PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--rotate-x", "0deg");
    event.currentTarget.style.setProperty("--rotate-y", "0deg");
  };

  return (
    <motion.article
      className={`project-card accent-${project.accent}`}
      onPointerMove={handleTilt}
      onPointerLeave={resetTilt}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.05, 0.25) }}
    >
      <div className="project-card-glow" aria-hidden="true" />
      <div className="project-visual" aria-hidden="true">
        <div className="project-visual-grid" />
        <div className="project-orbit orbit-one" />
        <div className="project-orbit orbit-two" />
        <div className="project-symbol">
          <Icon size={32} strokeWidth={1.4} />
        </div>
        <span className="project-code">0{index + 1}</span>
      </div>

      <div className="project-content">
        <div className="project-meta">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>

        <h3>{project.title}</h3>
        <p className="project-status">{project.status}</p>
        <p className="project-summary">
          {mode === "recruiter" ? project.recruiterSummary : project.developerSummary}
        </p>

        <div className="impact-block">
          <span>{mode === "recruiter" ? "Business value" : "Engineering outcome"}</span>
          <p>{project.impact}</p>
        </div>

        <div className="tech-list" aria-label={`${project.title} technologies`}>
          {project.stack.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        <ul className="project-highlights">
          {project.highlights.slice(0, mode === "recruiter" ? 3 : 5).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <a className="project-link" href={project.repo} target="_blank" rel="noreferrer">
          View GitHub repository <ArrowUpRight size={16} />
        </a>
      </div>
    </motion.article>
  );
}
