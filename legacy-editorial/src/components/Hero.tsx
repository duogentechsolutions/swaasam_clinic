import { site } from "@/content/site";
import { LungPlate } from "./Figures";

export default function Hero() {
  const { doctor } = site;
  return (
    <section className="hero" id="top" data-theme="light">
      <div className="wrap">
        <div className="hero-meta">
          <span className="mask"><span>{doctor.name}</span></span>
          <span className="mask"><span>MD · DNB (Pulmonology)</span></span>
          <span className="mask"><span>Reg. No. {doctor.registration}</span></span>
        </div>

        <h1 className="hero-title" aria-label="Every breath, considered.">
          <span className="line" aria-hidden="true"><span>Every breath,</span></span>
          <span className="line indent" aria-hidden="true"><span><em>considered.</em></span></span>
        </h1>

        <div className="hero-foot">
          <div className="hero-intro">
            <p className="hero-fade">
              {doctor.name} is an interventional pulmonologist with {doctor.years} years of practice, offering complete lung
              care, from the first consultation to advanced bronchoscopy, thoracoscopy, sleep and critical care.
            </p>
            <a href="#about" className="text-link hero-fade">
              <span>Scroll to discover</span>
              <i aria-hidden="true">↓</i>
            </a>
          </div>

          <figure className="plate">
            <div className="plate-frame">
              <span className="tick tl" /><span className="tick tr" /><span className="tick bl" /><span className="tick br" />
              <LungPlate />
            </div>
            <figcaption>
              <span className="fig-no">Fig. 1</span>
              <span>The bronchial tree</span>
              <span className="breath" aria-hidden="true">
                <span className="breath-bar"><i /></span>
                <span className="breath-words"><b>Inhale</b><b>Exhale</b></span>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
