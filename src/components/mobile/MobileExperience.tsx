"use client";

import { useState } from "react";
import { ROLES, SITE } from "@/data/portfolio";

export function MobileExperience() {
  const [active, setActive] = useState(0);
  const r = ROLES[active];

  const rows = [
    { label: "Role", html: r.role },
    {
      label: "Company · Location",
      html: r.co === "BSc in CSE" ? r.city : `${r.co} · ${r.city}`,
    },
    { label: "Duration", html: `${r.yr} · ${r.dur}` },
    { label: "About", html: r.about },
    { label: "Main project", html: r.mainProject },
  ];

  return (
    <div className="mob" id="mxp">
      <div className="sec">
        <div className="sh">
          <small>Experience · {ROLES.length} roles</small>
          <h2>
            Where I’ve worked,
            <br />
            <span>and what I shipped.</span>
          </h2>
        </div>

        <div className="e5t">
          {ROLES.map((role, i) => (
            <button
              key={role.co}
              type="button"
              className={`lg${i === active ? " on" : ""}`}
              aria-label={role.co}
              onClick={() => setActive(i)}
            >
              <img src={role.logoSrc} alt={role.co} />
            </button>
          ))}
        </div>

        <div className="e5p">
          <div className="e5n">
            <div className="av">
              <img src={SITE.portrait} alt={SITE.name} />
            </div>
            <div className="ln" />
            <div className="lg">
              <img src={r.logoSrc} alt={r.co} />
            </div>
          </div>

          <div className="e5r" key={r.co}>
            {rows.map((row, idx) => (
              <div
                key={row.label}
                style={{ animationDelay: `${idx * 60}ms` }}
              >
                <span className="k">{row.label}</span>
                <p
                  className="ab"
                  dangerouslySetInnerHTML={{ __html: row.html }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
