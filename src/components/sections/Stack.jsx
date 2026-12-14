import { technologyGroups } from "../../data/portfolio";
import SectionHeading from "../SectionHeading";

export default function Stack() {
  return (
    <section id="stack" className="section section-shell">
      <SectionHeading
        eyebrow="Technology stack"
        title="A practical toolkit for complete products."
      />
      <div className="stack-grid">
        {Object.entries(technologyGroups).map(([group, items]) => (
          <article key={group}>
            <h3>{group}</h3>
            <div className="chips">
              {items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
