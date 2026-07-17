"use client";
import { motion } from "framer-motion";

const highlights = [
  { value: "10+", label: "Years of experience" },
  { value: "600+", label: "Projects delivered" },
  { value: "800+", label: "Happy clients" },
];

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy-block">
        <motion.p
          className="hero-kicker"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Loud Media & Designs
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Project Management
          <br />
          Software for Business
          <br />
          Excellence
        </motion.h1>

        <motion.p
          className="hero-copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.7, ease: "easeOut" }}
        >
          We design premium digital experiences, campaigns, and brand systems that
          help ambitious businesses look sharper, launch faster, and grow with
          confidence.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          <a href="#contact" className="button primary">
            Get Started
          </a>
          <a href="#portfolio" className="button ghost">
            Try for Free
          </a>
        </motion.div>

        <motion.div
          className="hero-social-proof"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.28, duration: 0.7 }}
        >
          <div className="avatar-stack" aria-hidden>
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="rating-copy">
            <strong>★★★★★</strong>
            <span>Rated 4.8/5 by growth-focused teams</span>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="hero-dashboard"
        initial={{ opacity: 0, y: 36 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.85, ease: "easeOut" }}
      >
        <div className="dashboard-sidebar">
          <span className="sidebar-dot active" />
          <span className="sidebar-dot" />
          <span className="sidebar-dot" />
          <span className="sidebar-dot" />
          <span className="sidebar-dot" />
        </div>

        <div className="dashboard-main">
          <div className="dashboard-panel dashboard-trend">
            <div className="panel-header">
              <span>Overview</span>
              <span>Monthly</span>
            </div>
            <div className="bar-chart" aria-hidden>
              <span style={{ height: "42%" }} />
              <span style={{ height: "64%" }} />
              <span style={{ height: "36%" }} />
              <span style={{ height: "78%" }} />
              <span style={{ height: "52%" }} />
              <span style={{ height: "69%" }} />
              <span style={{ height: "48%" }} />
              <span style={{ height: "82%" }} />
            </div>
          </div>

          <div className="dashboard-sidepanels">
            <div className="dashboard-panel donut-card">
              <div className="donut-ring" />
              <p>Campaign balance</p>
            </div>
            <div className="dashboard-panel donut-card alt">
              <div className="donut-ring orange" />
              <p>Audience mix</p>
            </div>
          </div>

          <div className="dashboard-footer-row">
            <div className="dashboard-panel mini-panel">
              <span>Today</span>
              <strong>128 leads</strong>
            </div>
            <div className="dashboard-panel mini-panel">
              <span>Active team</span>
              <strong>24 members</strong>
            </div>
            <div className="dashboard-panel stat-panel">
              <strong>3,240</strong>
              <span>Monthly reach</span>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="hero-lower">
        <motion.div
          className="story-card"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="story-image">
            <div className="story-overlay">
              <span className="story-chip">Workflow Preview</span>
            </div>
          </div>
          <div className="story-meta">
            <span className="story-arrow">←</span>
            <p>Our working process</p>
            <button type="button" aria-label="Play preview">
              ▶
            </button>
          </div>
        </motion.div>

        <div className="hero-highlight-grid">
          {highlights.map((item) => (
            <motion.article
              key={item.label}
              className="highlight-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
            >
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
