import { Fragment } from "react";

const industries = [
  {
    period: "Current",
    name: "Oil & Gas",
    description:
      "Enterprise applications and workflow automation for engineering and construction operations.",
  },
  {
    period: "Previous",
    name: "Information Technology & SaaS",
    description:
      "Globally used software products, feature delivery, production support and application reliability.",
  },
];

export default function IndustryExperience() {
  return (
    <section
      className="industry-journey section-shell"
      aria-labelledby="industry-title"
    >
      <div>
        <p>Industry experience</p>
        <h2 id="industry-title">
          Engineering across operational and digital product environments.
        </h2>
      </div>
      <div className="industry-path">
        {industries.map((industry, index) => (
          <Fragment key={industry.period}>
            {index > 0 && <i aria-hidden="true">&rarr;</i>}
            <article>
              <span>{industry.period}</span>
              <h3>{industry.name}</h3>
              <p>{industry.description}</p>
            </article>
          </Fragment>
        ))}
      </div>
    </section>
  );
}

