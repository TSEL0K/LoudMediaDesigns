export default function Process() {
  const steps = ["Ανακάλυψη", "Στρατηγική", "Δημιουργία", "Launch"];
  return (
    <section className="section" id="process">
      <div className="section-heading">
        <h2>Η διαδικασία μας</h2>
        <p>Μια απλή, σαφής ροή που οδηγεί από την ιδέα στην εκτέλεση.</p>
      </div>
      <div style={{display:'flex',gap:16,flexWrap:'wrap'}}>
        {steps.map((s, i) => (
          <div key={s} style={{minWidth:160,flex:'1 1 200px'}} className="about-card">
            <div style={{fontWeight:800,color:'var(--accent)',marginBottom:8}}>0{i+1}</div>
            <h3 style={{margin:'0 0 8px'}}>{s}</h3>
            <p style={{margin:0,color:'var(--muted)'}}>{s === 'Ανακάλυψη' ? 'Κατανόηση της επιχείρησης και στόχων.' : s === 'Στρατηγική' ? 'Χαρτογράφηση της προσέγγισης.' : s === 'Δημιουργία' ? 'Περιεχόμενο και assets υψηλής ποιότητας.' : 'Παράδοση, ανάλυση και βελτιστοποίηση.'}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
