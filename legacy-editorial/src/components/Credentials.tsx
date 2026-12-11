import { site } from "@/content/site";
import Words from "./Words";

export default function Credentials() {
  return (
    <section className="creds" data-theme="light">
      <div className="wrap creds-grid">
        <div className="creds-side">
          <p className="label">( Training )</p>
          <Words as="h2" className="h2" text="Trained in depth, *practised* with care." />
        </div>
        <ol className="creds-list">
          {site.credentials.map((c, i) => (
            <li className="row" key={c.title} data-reveal style={{ ["--d" as string]: `${i * 0.06}s` }}>
              <span className="row-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
