"use client";
import { motion } from "framer-motion";

const quotes = [
  { name: 'Κατερίνα — Noir Coffee', text: 'Η συνεργασία ανέβασε την εικόνα του brand και την πελατεία μας.' },
  { name: 'Γιώργος — Élan Beauty', text: 'Απίστευτη αύξηση engagement και νέοι πελάτες.' },
];

export default function Testimonials(){
  return (
    <section className="section" id="testimonials">
      <div className="section-heading">
        <h2>Τι λένε οι πελάτες μας</h2>
        <p>Αληθινές φωνές, πραγματικά αποτελέσματα.</p>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:12}}>
        {quotes.map((q, i) => (
          <motion.div key={i} className="about-card" whileHover={{ y: -6 }}>
            <div style={{display:'flex',gap:12,alignItems:'center',marginBottom:8}}>
              <div style={{width:48,height:48,borderRadius:999,background:'var(--surface-2)'}} />
              <div>
                <strong>{q.name}</strong>
                <div style={{color:'var(--muted)'}}>Client</div>
              </div>
            </div>
            <p style={{margin:0,color:'var(--muted)'}}>{q.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
