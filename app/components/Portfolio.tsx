"use client";
import { motion } from "framer-motion";

const projects = [
  { title: 'Noir Coffee House', category: 'Brand Identity', text: 'Ολοκληρωμένη ταυτότητα για specialty coffee.', tag: '' },
  { title: 'Élan Beauty Studio', category: 'Social Media', text: 'Ανάδειξη παρουσίας και engagement.', tag: '' },
  { title: 'The Address', category: 'Website', text: 'Luxury real estate showcase με premium εικόνες.', tag: '' },
];

export default function Portfolio() {
  return (
    <section className="section" id="portfolio">
      <div className="section-heading">
        <h2>Επιλεγμένα έργα με μετρήσιμα αποτελέσματα</h2>
        <a className="text-link" href="#contact">Ξεκινήστε το έργο σας</a>
      </div>

      <motion.div className="project-grid" initial="hidden" whileInView="visible" viewport={{ once: true }}>
        {projects.map((p) => (
          <motion.article className="project-card" key={p.title} whileHover={{ y: -5 }}>
            <div>
              <div className="meta"><span>{p.category}</span><span className="tag">{p.tag}</span></div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
            <div className="text-link">Δείτε τη μελέτη</div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
