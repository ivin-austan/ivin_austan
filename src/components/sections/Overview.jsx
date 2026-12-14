import { profile } from "../../data/portfolio";
import SectionHeading from "../SectionHeading";

const overviewParagraphs = [
  "I am a Full Stack Software Engineer based in Abu Dhabi, UAE, with approximately 6 years of professional experience, including 5.5 years in technology and software-related roles.",
  "Currently at Galfar Engineering & Contracting, I independently manage the complete software development lifecycle of enterprise applications, collaborating directly with business stakeholders to transform operational requirements into reliable digital solutions.",
  "My expertise includes React.js, Node.js, Express.js, PostgreSQL, REST APIs, enterprise workflow automation, database optimization and Azure deployments. I also work with LLM integrations, RAG, embeddings and semantic search to build practical AI-enabled product experiences.",
  "Previously at CapeStart Software, I contributed to globally used SaaS products, resolving production issues, enhancing application functionality and improving system reliability.",
  "I am particularly interested in building scalable enterprise platforms, solving complex engineering problems and developing products that create measurable business value.",
];

export default function Overview() {
  const info = [
    ["Current role", profile.role],
    ["Current company", profile.employer],
    ["Current location", profile.location],
    ["Professional experience", profile.professionalExperience],
    ["Technology experience", profile.technologyExperience],
    ["Visa status", profile.visaStatus],
    ["Notice period", profile.noticePeriod],
    ["Preferred roles", profile.preferredRoles],
    ["Relocation", profile.relocation],
    ["Work preference", profile.workPreference],
  ];

  return (
    <section id="overview" className="section section-shell">
      <SectionHeading
        eyebrow="Professional overview"
        title="Engineering with ownership and business context."
      />
      <div className="overview-grid">
        <div className="prose">
          {overviewParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <dl className="info-card">
          {info.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
