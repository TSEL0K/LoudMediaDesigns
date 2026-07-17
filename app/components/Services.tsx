"use client";
import { motion } from "framer-motion";

const services = [
  { key: 'branding', title: 'Branding', text: 'Ολοκληρωμένη ταυτότητα που δείχνει πολυτέλεια και συνέπεια.' },
  { key: 'smm', title: 'Social Media Management', text: 'Διαχείριση, στρατηγική και δημιουργία περιεχομένου για αποτελέσματα.' },
  { key: 'content', title: 'Content Creation', text: 'Φωτογραφία, βίντεο και copy που ξεχωρίζουν.' },
  { key: 'web', title: 'Website Design', text: 'Premium ιστοσελίδες με έμφαση στην ταχύτητα και την μετατροπή.' },
  { key: 'marketing', title: 'Digital Marketing', text: 'ROI-driven καμπάνιες και performance marketing.' },
  { key: 'strategy', title: 'Creative Strategy', text: 'Στρατηγική δημιουργίας που οδηγεί σε μετρήσιμα αποτελέσματα.' },
];

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="section-heading">
        <h2>Υπηρεσίες σχεδιασμένες για επιχειρήσεις που θέλουν να ξεχωρίσουν.</h2>
        <p>Από την ταυτότητα μέχρι τις ψηφιακές καμπάνιες — δημιουργούμε με σκοπό.</p>
      </div>

      <motion.div className="service-grid" initial="hidden" whileInView="visible" viewport={{ once: true }}>
        {services.map((s, i) => (
          <motion.article key={s.key} className="service-card" whileHover={{ y: -6 }} transition={{ duration: 0.35 }}>
            <div style={{width:48,height:48,borderRadius:12,background:'rgba(255,255,255,0.03)',display:'flex',alignItems:'center',justifyContent:'center'}}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z" stroke="white" strokeOpacity="0.9" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
