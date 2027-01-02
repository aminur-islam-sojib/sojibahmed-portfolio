import Link from "next/link";
import { PROJECTS } from "@/data/portfolio";

export function MobileWork() {
  return (
    <div className="mob" id="mwork">
      <div className="sec">
        <div className="sh">
          <small>Selected work · {PROJECTS.length} projects</small>
          <h2>
            Six products,
            <br />
            <span>sketch to live code.</span>
          </h2>
        </div>

        <div className="w3">
          {PROJECTS.map((p, i) => (
            <div
              key={p.id}
              className="cd"
              style={{ top: `${78 + i * 12}px` }}
            >
              <div className="im">
                <img
                  src={p.image}
                  alt={`${p.title} — ${p.category} ${p.platform} preview`}
                  width={1400}
                  height={1050}
                  loading="lazy"
                  decoding="async"
                />
                <div className="badge">
                  <b>{p.metric}</b>
                  <small>{p.metricLabel}</small>
                </div>
              </div>
              <div className="bd">
                <div>
                  <div className="mt">
                    {p.category} · {p.platform} · {p.year}
                  </div>
                  <h3>{p.title}</h3>
                </div>
                {p.href.startsWith("/") ? (
                  <Link
                    href={p.href}
                    className="go"
                    aria-label={`Read ${p.title} case study`}
                  >
                    →
                  </Link>
                ) : (
                  <span className="go">→</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
