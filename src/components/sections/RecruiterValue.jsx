import { profile } from "../../data/portfolio";

const values = [
  ["Independent ownership", "Comfortable moving from stakeholder discussions and solution design through development, deployment and ongoing support."],
  ["Production perspective", "Experience supporting business-critical enterprise systems and resolving issues across interface, service and database layers."],
  ["Business-aware engineering", "Translate operational requirements into practical software while balancing usability, maintainability and delivery priorities."],
  ["Adaptable domain experience", "Bring experience from both Oil & Gas operations and Information Technology and SaaS product environments."],
];

export default function RecruiterValue() {
  return (
    <section
      className="recruiter-value section-shell"
      aria-labelledby="recruiter-value-title"
    >
      <div className="recruiter-intro">
        <p>Why consider me</p>
        <h2 id="recruiter-value-title">
          A full-stack engineer who can own the complete delivery journey.
        </h2>
        <div className="recruiter-ready">
          <i /> {profile.availability}
        </div>
        <p className="recruiter-work-preference">{profile.workPreference}</p>
      </div>
      <div className="value-grid">
        {values.map(([title, description], index) => (
          <article key={title}>
            <strong>{String(index + 1).padStart(2, "0")}</strong>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
