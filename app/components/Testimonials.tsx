"use client";
import { motion } from "framer-motion";

const quotes = [
  {
    name: "Noir Coffee House",
    role: "Brand identity client",
    text: "The redesign finally made the site feel premium instead of heavy. It reads faster and converts better.",
  },
  {
    name: "Atelier One",
    role: "Creative direction client",
    text: "The new structure gave us the same polished energy as the reference while still feeling like our own brand.",
  },
];

export default function Testimonials() {
  return (
    <section className="section" id="testimonials">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Testimonials</p>
          <h2>Clients notice when the experience becomes clearer, lighter, and easier to trust.</h2>
        </div>
        <p>These layouts are designed to feel premium before a visitor even reads the second paragraph.</p>
      </div>

      <div className="testimonial-grid">
        {quotes.map((quote, index) => (
          <motion.article key={quote.name} className="about-card testimonial-card" whileHover={{ y: -6 }}>
            <div className="testimonial-top">
              <div className="testimonial-avatar">{index + 1}</div>
              <div>
                <strong>{quote.name}</strong>
                <div>{quote.role}</div>
              </div>
            </div>
            <p>{quote.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
