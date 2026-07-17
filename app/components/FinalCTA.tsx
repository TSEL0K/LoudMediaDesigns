export default function FinalCTA(){
  return (
    <section className="section" id="final-cta">
      <div className="about-card" style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:12}}>
        <div>
          <h2 style={{margin:0}}>Έτοιμοι να ανεβάσουμε το brand σας;</h2>
          <p style={{margin:0,color:'var(--muted)'}}>Μιλήστε με την ομάδα μας για να συζητήσουμε στόχους και επόμενα βήματα.</p>
        </div>
        <div>
          <a className="button primary" href="#contact">Ζητήστε προσφορά</a>
        </div>
      </div>
    </section>
  );
}
