"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid">
        <div>
          <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
            Loud Media & Designs
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Δημιουργούμε ψηφιακές εμπειρίες που
            <br />
            κάνουν την επωνυμία σας αδύνατο να αγνοηθεί
          </motion.h1>

          <motion.p
            className="hero-copy"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.8, ease: "easeOut" }}
          >
            Σχεδιάζουμε premium branding, περιεχόμενο και ψηφιακές εμπειρίες για μικρές και μεσαίες επιχειρήσεις στην Ελλάδα.
          </motion.p>

          <motion.div className="hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.8 }}>
            <a href="#contact" className="button primary">Ξεκινήστε ένα έργο</a>
            <a href="#portfolio" className="button ghost">Δείτε το έργο μας</a>
          </motion.div>
        </div>

        <motion.aside className="hero-panel" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.9, ease: "easeOut" }}>
          <div className="panel-top">
            <span>Προτεραιότητα</span>
            <strong>2026</strong>
          </div>
          <div className="panel-grid">
            <div className="stat">
              <strong>Στρατηγική</strong>
              Σχεδιασμός που στοχεύει πραγματικά στο κοινό σας.
            </div>
            <div className="stat">
              <strong>Εκτέλεση</strong>
              Υλοποίηση με προσοχή στη λεπτομέρεια και την ποιότητα.
            </div>
            <div className="stat">
              <strong>Αποτέλεσμα</strong>
              Μετρήσιμοι στόχοι και συνεχής βελτίωση.
            </div>
          </div>
        </motion.aside>
      </div>

      <div className="hero-visual" aria-hidden>
        <div className="hero-orb" />
        <div className="hero-particles">
          <motion.div className="dot" style={{left: '20%', top: '22%'}} animate={{y:[0,-8,0],opacity:[0.6,1,0.6]}} transition={{duration:6,repeat:Infinity}} />
          <motion.div className="dot" style={{left: '72%', top: '44%'}} animate={{y:[0,6,0],opacity:[0.5,0.9,0.5]}} transition={{duration:7,repeat:Infinity}} />
          <motion.div className="dot" style={{left: '58%', top: '12%'}} animate={{x:[0,6,0],opacity:[0.5,0.9,0.5]}} transition={{duration:5,repeat:Infinity}} />
        </div>

        <motion.div className="glass-card" initial={{y:8}} animate={{y:[8,-6,8]}} transition={{duration:6,repeat:Infinity}}>
          <div className="chip">
            <div style={{width:10,height:10,borderRadius:4,background:'var(--accent)'}} />
            <strong>Branding · Social · Websites · Marketing</strong>
          </div>
          <p style={{marginTop:10,color:'var(--muted)'}}>Premium υπηρεσίες που ενισχύουν την αναγνωρισιμότητα και τις πωλήσεις.</p>
        </motion.div>
      </div>
    </section>
  );
}
