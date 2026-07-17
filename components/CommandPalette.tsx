"use client";

import { useEffect, useMemo, useState } from "react";
import { BriefcaseBusiness, Code2, FileText, GitBranch, BadgeInfo, Mail, Search, X } from "lucide-react";
import { profile } from "@/data/portfolio";

const commands = [
  { label: "Go to Projects", detail: "Featured engineering case studies", href: "#projects", icon: BriefcaseBusiness },
  { label: "Go to Skills", detail: "AI, Python, data and cloud stack", href: "#skills", icon: Code2 },
  { label: "Download Resume", detail: "Open the current PDF resume", href: profile.resume, icon: FileText, download: true },
  { label: "Open GitHub", detail: "Mousam098", href: profile.github, icon: GitBranch, external: true },
  { label: "Open LinkedIn", detail: "Professional profile", href: profile.linkedin, icon: BadgeInfo, external: true },
  { label: "Send Email", detail: profile.email, href: `mailto:${profile.email}`, icon: Mail },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredCommands = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return commands;
    return commands.filter((command) =>
      `${command.label} ${command.detail}`.toLowerCase().includes(normalized),
    );
  }, [query]);

  const activate = (command: (typeof commands)[number]) => {
    if (command.href.startsWith("#")) {
      document.querySelector(command.href)?.scrollIntoView({ behavior: "smooth" });
    } else if (command.external) {
      window.open(command.href, "_blank", "noopener,noreferrer");
    } else {
      window.location.assign(command.href);
    }
    setOpen(false);
    setQuery("");
  };

  return (
    <>
      <button className="command-trigger" type="button" onClick={() => setOpen(true)} aria-label="Open command palette">
        <Search size={15} />
        <span>Quick access</span>
        <kbd>Ctrl K</kbd>
      </button>

      {open && (
        <div className="command-backdrop" role="presentation" onMouseDown={() => setOpen(false)}>
          <div className="command-panel" role="dialog" aria-modal="true" aria-label="Portfolio quick access" onMouseDown={(event) => event.stopPropagation()}>
            <div className="command-search">
              <Search size={18} />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search sections and actions…"
              />
              <button type="button" onClick={() => setOpen(false)} aria-label="Close command palette">
                <X size={18} />
              </button>
            </div>

            <div className="command-results">
              {filteredCommands.map((command) => {
                const Icon = command.icon;
                return (
                  <button key={command.label} type="button" onClick={() => activate(command)}>
                    <span className="command-icon"><Icon size={18} /></span>
                    <span>
                      <strong>{command.label}</strong>
                      <small>{command.detail}</small>
                    </span>
                  </button>
                );
              })}
              {filteredCommands.length === 0 && <p className="command-empty">No matching action.</p>}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
