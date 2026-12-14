import { expertise } from "../../data/portfolio";
import SectionHeading from "../SectionHeading";

export default function Expertise() {
  return (
    <section id="expertise" className="section section-muted">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Core engineering expertise"
          title="Capabilities shaped by production work."
        />
        <div className="capability-grid">
          {expertise.map(([title, description], index) => (
            <article key={title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
