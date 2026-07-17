const steps = [
  {
    title: "Discover",
    text: "We align on goals, audience, and the role this page needs to play in your funnel.",
  },
  {
    title: "Structure",
    text: "We map sections, priorities, and content hierarchy around clarity instead of clutter.",
  },
  {
    title: "Design",
    text: "We build the visual system with brighter dark surfaces, stronger contrast, and cleaner cards.",
  },
  {
    title: "Launch",
    text: "We polish responsiveness, tighten details, and prepare everything for a confident release.",
  },
];

export default function Process() {
  return (
    <section className="section" id="process">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Our process</p>
          <h2>A simple four-step workflow that mirrors the calm, organized feel of the reference.</h2>
        </div>
        <p>Each step keeps the interface clearer, lighter, and more purposeful without losing the dark theme.</p>
      </div>

      <div className="process-grid">
        {steps.map((step, index) => (
          <article key={step.title} className="about-card process-card">
            <div className="process-index">{String(index + 1).padStart(2, "0")}</div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
