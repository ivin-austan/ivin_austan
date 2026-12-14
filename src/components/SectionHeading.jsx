export default function SectionHeading({ eyebrow, title, copy }) {
  return (
    <div className="section-heading">
      <p>{eyebrow}</p>
      <h2>{title}</h2>
      {copy && <div>{copy}</div>}
    </div>
  );
}
