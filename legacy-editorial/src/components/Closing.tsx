import { site } from "@/content/site";
import Words from "./Words";

export function Quote() {
  return (
    <section className="quote" data-theme="forest">
      <div className="wrap">
        <Words as="p" className="quote-text" text="3,000 bronchoscopies, *and still counting.*" />
      </div>
    </section>
  );
}

export function Visit() {
  const { contact, doctor } = site;
  return (
    <section className="visit" id="visit" data-theme="light">
      <div className="wrap visit-grid">
        <Words as="h2" className="h2-xl" text="Visit the *clinic.*" />
        <dl className="visit-list">
          <div data-reveal>
            <dt>Clinic</dt>
            <dd>{site.clinic}</dd>
          </div>
          <div data-reveal>
            <dt>Doctor</dt>
            <dd>
              {doctor.name}
              <small>{doctor.qualifications} · Reg. No. {doctor.registration}</small>
            </dd>
          </div>
          {contact.address && (
            <div data-reveal>
              <dt>Address</dt>
              <dd>{contact.address}</dd>
            </div>
          )}
          {contact.hours.length > 0 && (
            <div data-reveal>
              <dt>Hours</dt>
              <dd>
                {contact.hours.map((h) => (
                  <span className="hours" key={h.days}>
                    <span>{h.days}</span>
                    <span>{h.time}</span>
                  </span>
                ))}
              </dd>
            </div>
          )}
          {contact.phone && (
            <div data-reveal>
              <dt>Phone</dt>
              <dd><a className="u-link" href={`tel:+${contact.phone}`}>{contact.phoneDisplay || `+${contact.phone}`}</a></dd>
            </div>
          )}
          <div data-reveal>
            <dt>Location</dt>
            <dd><a className="u-link" href={contact.mapsUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps ↗</a></dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export function Footer() {
  const letters = [...site.short];
  return (
    <footer className="footer" data-theme="dark">
      <div className="wrap">
        <p className="footer-word" aria-hidden="true" data-reveal>
          <span className="footer-word-clip">
            {letters.map((c, i) => (
              <span className="ch" key={i} style={{ ["--i" as string]: i }}>{c}</span>
            ))}
            <em className="ch" style={{ ["--i" as string]: letters.length }}>.</em>
          </span>
        </p>
        <div className="footer-row">
          <p>© {new Date().getFullYear()} {site.clinic}</p>
          <p>This website is for information only and does not replace a medical consultation. In an emergency, go to your nearest hospital.</p>
          <a href="#top" className="u-link">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
