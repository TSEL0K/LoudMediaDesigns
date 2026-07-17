"use client";
import { useState } from "react";

const faqs = [
  { q: 'Πόσος είναι ο χρόνος παράδοσης;', a: 'Εξαρτάται από το έργο — συνήθως 4–8 εβδομάδες για ολοκληρωμένα projects.' },
  { q: 'Ποια είναι η διαδικασία τιμολόγησης;', a: 'Παρέχουμε σαφή προσφορά μετά από ένα σύντομο discovery meeting.' },
  { q: 'Μπορείτε να αναλάβετε ongoing διαχείριση social;', a: 'Ναι — προσφέρουμε πακέτα μηνιαίας διαχείρισης και reporting.' },
];

export default function FAQ(){
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="section" id="faq">
      <div className="section-heading"><h2>Συχνές Ερωτήσεις</h2></div>
      <div style={{display:'grid',gap:8}}>
        {faqs.map((f, i) => (
          <div key={i} className="about-card" style={{padding:12}}>
            <button onClick={() => setOpen(open===i?null:i)} style={{width:'100%',textAlign:'left',background:'transparent',border:'none',padding:0,color:'white'}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <strong>{f.q}</strong>
                <span style={{color:'var(--muted)'}}>{open===i?'-':'+'}</span>
              </div>
            </button>
            {open===i && <div style={{marginTop:8,color:'var(--muted)'}}>{f.a}</div>}
          </div>
        ))}
      </div>
    </section>
  );
}
