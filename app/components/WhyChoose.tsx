const pillars = [
  {
    title: "Strategy-first delivery",
    text: "Every visual decision is tied back to your positioning, funnel, and growth goals.",
  },
  {
    title: "Premium presentation",
    text: "Sharper layouts, cleaner hierarchy, and polished brand moments that feel modern.",
  },
  {
    title: "Fast collaboration",
    text: "We work like an embedded partner, not a slow external handoff team.",
  },
  {
    title: "Clear reporting",
    text: "Milestones, approvals, and measurable outcomes stay visible from kickoff to launch.",
  },
];

export default function WhyChoose() {
  return (
    <section className="section" id="why">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Why teams choose us</p>
          <h2>A brighter dark interface, backed by a process that feels structured and calm.</h2>
        </div>
        <p>
          The reference design works because it is spacious, centered, and easy to read. We
          applied that same logic while keeping your site in a more refined dark mode.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-card feature-intro">
          <span className="feature-badge">Built for growth</span>
          <h3>Less heavy, more premium.</h3>
          <p>
            We replaced the flat black surfaces with layered charcoal panels, soft violet glow,
            and cleaner spacing so the page keeps its dark personality without feeling buried.
          </p>
        </div>

        <div className="metric-grid">
          {pillars.map((pillar) => (
            <article key={pillar.title} className="metric-card">
              <span>01</span>
              <strong>{pillar.title}</strong>
              <p>{pillar.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
