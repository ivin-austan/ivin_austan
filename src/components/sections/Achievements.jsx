import { achievements } from "../../data/portfolio";

export default function Achievements() {
  return (
    <section className="stats section-shell" aria-label="Key achievements">
      {achievements.map(([value, label]) => (
        <div key={label}>
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </section>
  );
}
