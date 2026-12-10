export default function Section({ id, index, eyebrow, title, lead, children, className = '' }) {
  return (
    <section id={id} className={`section ${className}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <div className="section__head" data-reveal>
          <p className="eyebrow mono"><span>{index}</span> {eyebrow}</p>
          <h2 id={`${id}-title`}>{title}</h2>
          {lead && <p className="section__lead">{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
