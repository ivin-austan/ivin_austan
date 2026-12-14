import { FaCheck } from "react-icons/fa";
import { experience } from "../../data/portfolio";
import SectionHeading from "../SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="section section-shell">
      <SectionHeading
        eyebrow="Professional experience"
        title="A record of delivery and reliability."
      />
      <div className="timeline">
        {experience.map((job) => (
          <article key={job.dates}>
            <div className="timeline-date">{job.dates}</div>
            <div>
              <h3>{job.role}</h3>
              <h4>{job.company}</h4>
              <ul>
                {job.points.map((point) => (
                  <li key={point}>
                    <FaCheck /> {point}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
