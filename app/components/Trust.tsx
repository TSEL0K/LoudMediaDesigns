const partners = ["Nova Labs", "Urban Shift", "Northstar", "Atelier One", "BrightPath"];

export default function Trust() {
  return (
    <section className="section trust-section" aria-label="Trusted by">
      <div className="section-heading centered">
        <p className="eyebrow">Trusted by ambitious teams</p>
        <h2>Design systems, campaigns, and launch support that keep growing brands moving.</h2>
      </div>

      <div className="logo-strip">
        {partners.map((partner) => (
          <span key={partner}>{partner}</span>
        ))}
      </div>
    </section>
  );
}
