import { SITE } from "@/data/portfolio";

export function MobileContact() {
  return (
    <div className="mob" id="mct">
      <div className="ctx dk">
        <div className="ca">
          <img src={SITE.portrait} alt={SITE.name} />
          <i />
        </div>
        <h2>
          Have something to build?
          <span>Let’s make it real.</span>
        </h2>
        <div className="bt">
          <a className="btn" href={`mailto:${SITE.email}`}>
            Email Kabir →
          </a>
          <a className="btn o" href="#">
            Book a call
          </a>
        </div>
        <p>{SITE.contactNote}</p>
      </div>
    </div>
  );
}
