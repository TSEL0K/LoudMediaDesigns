"use client";
import { motion } from "framer-motion";

const services = [
  {
    key: "branding",
    title: "Brand Systems",
    text: "Identity design, visual direction, and templates that make your brand feel consistent everywhere.",
  },
  {
    key: "web",
    title: "Website Design",
    text: "High-conversion landing pages and marketing sites with stronger hierarchy and clearer flows.",
  },
  {
    key: "content",
    title: "Content Production",
    text: "Campaign visuals, motion assets, and content packs designed to scale across channels.",
  },
  {
    key: "social",
    title: "Social Management",
    text: "Content calendars, publishing systems, and creative direction that stay on brand.",
  },
  {
    key: "ads",
    title: "Performance Creative",
    text: "Sharper ad concepts and creative testing built to improve click-through and conversion.",
  },
  {
    key: "launch",
    title: "Launch Support",
    text: "Offer positioning, rollout planning, and asset coordination that keep releases organized.",
  },
];

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Core services</p>
          <h2>Everything needed to turn a strong idea into a polished public launch.</h2>
        </div>
        <p>
          The new layout leans on softer cards, brighter contrast, and more modular content blocks
          so each service feels distinct without making the page visually heavier.
        </p>
      </div>

      <motion.div className="service-grid" initial="hidden" whileInView="visible" viewport={{ once: true }}>
        {services.map((service, index) => (
          <motion.article key={service.key} className="service-card" whileHover={{ y: -6 }}>
            <div className="service-icon">{String(index + 1).padStart(2, "0")}</div>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
