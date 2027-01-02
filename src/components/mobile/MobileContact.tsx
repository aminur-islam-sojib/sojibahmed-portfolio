import { SITE } from "@/data/portfolio";

export function MobileContact() {
  return (
    <div className="mob" id="mct">
      <div className="ctx dk">
        <div className="ca">
          <img
            src={SITE.portrait}
            alt={SITE.name}
            width={1200}
            height={1200}
            loading="lazy"
            decoding="async"
          />
          <i />
        </div>
        <h2>
          Have something to build?
          <span>Let’s make it real.</span>
        </h2>
        <div className="bt">
          <a className="btn" href={`mailto:${SITE.email}`}>
            Email Sojib →
          </a>
        </div>
        <p>{SITE.contactNote}</p>
      </div>
    </div>
  );
}
