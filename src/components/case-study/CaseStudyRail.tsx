interface CaseStudyRailProps {
  label: string;
  title: string;
  sections: { id: string; label: string }[];
  activeSection: string;
  stack?: string[];
}

export function CaseStudyRail({
  label,
  title,
  sections,
  activeSection,
  stack,
}: CaseStudyRailProps) {
  return (
    <aside className="cs-rail" aria-label={`${title} sections`}>
      <div className="cs-rail-brand">
        <small>{label}</small>
        <strong>{title}</strong>
      </div>

      <nav className="cs-rail-nav">
        {sections.map((sec) => (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className={`cs-rail-link${
              activeSection === sec.id ? " is-active" : ""
            }`}
          >
            {sec.label}
          </a>
        ))}
      </nav>

      {stack && stack.length > 0 && (
        <div className="cs-rail-meta">
          <div className="cs-rail-stack">
            {stack.slice(0, 6).map((tech) => (
              <span key={tech} className="cs-rail-chip">
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}
