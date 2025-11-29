import React from "react";

const AqeelAssociatesLanding = () => {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* INLINE STYLES FOR QUICK USE */}
      <style>{`
        :root {
          --primary: #0b5ed7;
          --primary-dark: #084298;
          --accent: #ffb200;
          --bg-dark: #050b16;
          --bg-light: #f5f6fa;
          --text-main: #1f2933;
          --text-muted: #6b7280;
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          background: #ffffff;
          color: var(--text-main);
        }

        .aa-page {
          min-height: 100vh;
          background: radial-gradient(circle at top left, #0b5ed717, #050b160d 50%, #ffffff 100%);
          color: var(--text-main);
        }

        /* HEADER */
        .aa-header {
          position: sticky;
          top: 0;
          z-index: 50;
          backdrop-filter: blur(18px);
          background: linear-gradient(to bottom, rgba(5,11,22,0.9), rgba(5,11,22,0.85), rgba(5,11,22,0.75));
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }

        .aa-header-inner {
          max-width: 1120px;
          margin: 0 auto;
          padding: 0.75rem 1.25rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .aa-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .aa-logo-mark {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: radial-gradient(circle at 30% 20%, #ffecb3, #ffb200 45%, #f97316 80%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #0b1120;
          font-weight: 800;
          font-size: 1.15rem;
          box-shadow: 0 12px 25px rgba(15, 23, 42, 0.55);
        }

        .aa-logo-text-main {
          color: #f9fafb;
          font-weight: 700;
          letter-spacing: 0.05em;
          font-size: 0.95rem;
          text-transform: uppercase;
        }

        .aa-logo-text-sub {
          color: #9ca3af;
          font-size: 0.78rem;
        }

        .aa-nav {
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }

        .aa-nav button {
          background: none;
          border: none;
          color: #d1d5db;
          font-size: 0.9rem;
          cursor: pointer;
          padding: 0.25rem 0;
          position: relative;
        }

        .aa-nav button::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -0.15rem;
          width: 0;
          height: 2px;
          background: linear-gradient(to right, #ffb200, #f97316);
          border-radius: 999px;
          transition: width 0.2s ease-in-out;
        }

        .aa-nav button:hover {
          color: #f9fafb;
        }

        .aa-nav button:hover::after {
          width: 100%;
        }

        .aa-header-cta {
          display: none;
        }

        @media (min-width: 900px) {
          .aa-header-cta {
            display: inline-flex;
          }
        }

        .aa-btn {
          border-radius: 999px;
          padding: 0.5rem 1.35rem;
          font-size: 0.85rem;
          border: none;
          cursor: pointer;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        .aa-btn-primary {
          background: linear-gradient(135deg, #0b5ed7, #2563eb, #1d4ed8);
          color: #f9fafb;
          box-shadow: 0 14px 30px rgba(37, 99, 235, 0.45);
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
        }

        .aa-btn-primary span.flare {
          display: inline-block;
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: #fffbeb;
          box-shadow: 0 0 16px rgba(255, 251, 235, 0.9);
        }

        .aa-btn-primary:hover {
          filter: brightness(1.06);
          transform: translateY(-1px);
        }

        .aa-btn-outline {
          background: transparent;
          color: #e5e7eb;
          border: 1px solid rgba(229,231,235,0.4);
        }

        .aa-btn-outline:hover {
          border-color: #facc15;
          color: #facc15;
        }

        /* HERO */
        .aa-hero {
          max-width: 1120px;
          margin: 0 auto;
          padding: 3.5rem 1.25rem 4rem;
          display: grid;
          grid-template-columns: 1.3fr 1fr;
          gap: 2.5rem;
          align-items: center;
        }

        @media (max-width: 900px) {
          .aa-hero {
            grid-template-columns: 1fr;
            padding-top: 2.5rem;
          }
        }

        .aa-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.25rem 0.7rem;
          border-radius: 999px;
          background: rgba(15,23,42,0.9);
          border: 1px solid rgba(209,213,219,0.18);
          color: #e5e7eb;
          font-size: 0.75rem;
          margin-bottom: 0.9rem;
        }

        .aa-badge-dot {
          width: 7px;
          height: 7px;
          border-radius: 999px;
          background: radial-gradient(circle, #bbf7d0, #22c55e);
          box-shadow: 0 0 10px rgba(34, 197, 94, 0.7);
        }

        .aa-badge-divider {
          width: 1px;
          height: 16px;
          background: linear-gradient(to bottom, transparent, rgba(148,163,184,0.7), transparent);
        }

        .aa-hero-title {
          font-size: clamp(2.25rem, 4vw, 3rem);
          line-height: 1.1;
          color: #020617;
          margin-bottom: 0.75rem;
        }

        .aa-title-highlight {
          color: #0b5ed7;
        }

        .aa-hero-subtitle {
          font-size: 0.95rem;
          color: #4b5563;
          max-width: 530px;
          margin-bottom: 1.5rem;
        }

        .aa-hero-subtitle span {
          color: #111827;
          font-weight: 500;
        }

        .aa-hero-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 1.25rem;
          align-items: center;
          margin-bottom: 1.75rem;
        }

        .aa-meta-chip {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.78rem;
          color: #4b5563;
        }

        .aa-meta-chip strong {
          color: #111827;
          font-weight: 600;
        }

        .aa-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.9rem;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .aa-hero-note {
          font-size: 0.8rem;
          color: #6b7280;
        }

        .aa-hero-note span {
          color: #16a34a;
          font-weight: 600;
        }

        /* HERO RIGHT CARD */
        .aa-hero-card {
          background: radial-gradient(circle at top, #0b5ed7, #020617 54%, #020617 100%);
          border-radius: 24px;
          padding: 1.5rem 1.35rem;
          color: #e5e7eb;
          box-shadow: 0 20px 60px rgba(15,23,42,0.9);
          position: relative;
          overflow: hidden;
        }

        .aa-hero-card::before {
          content: "";
          position: absolute;
          inset: -40%;
          background:
            radial-gradient(circle at 10% 10%, rgba(248, 250, 252, 0.1), transparent 40%),
            radial-gradient(circle at 80% 0%, rgba(248, 250, 252, 0.05), transparent 40%),
            radial-gradient(circle at 50% 120%, rgba(14, 165, 233, 0.3), transparent 55%);
          opacity: 0.7;
          pointer-events: none;
        }

        .aa-hero-card-inner {
          position: relative;
          z-index: 1;
        }

        .aa-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1.25rem;
        }

        .aa-card-title {
          font-size: 0.9rem;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          color: #e5e7eb;
        }

        .aa-card-subtitle {
          font-size: 0.78rem;
          color: #9ca3af;
        }

        .aa-chip-soft {
          padding: 0.3rem 0.7rem;
          border-radius: 999px;
          border: 1px solid rgba(209,213,219,0.35);
          font-size: 0.7rem;
          color: #f9fafb;
          backdrop-filter: blur(10px);
        }

        .aa-chip-soft span {
          color: #a7f3d0;
        }

        .aa-card-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0,1fr));
          gap: 0.65rem;
          margin-bottom: 1.2rem;
        }

        .aa-card-item {
          padding: 0.55rem 0.65rem;
          border-radius: 14px;
          background: radial-gradient(circle at top left, rgba(15,23,42,0.2), rgba(15,23,42,0.75));
          border: 1px solid rgba(148,163,184,0.35);
        }

        .aa-card-item-label {
          font-size: 0.72rem;
          color: #9ca3af;
          margin-bottom: 0.1rem;
        }

        .aa-card-item-value {
          font-size: 0.82rem;
          color: #f9fafb;
          font-weight: 600;
        }

        .aa-card-tagline {
          font-size: 0.78rem;
          color: #cbd5f5;
          margin-bottom: 0.85rem;
        }

        .aa-card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid rgba(148,163,184,0.4);
          padding-top: 0.65rem;
        }

        .aa-card-footer-left {
          font-size: 0.72rem;
          color: #9ca3af;
        }

        .aa-card-footer-left span {
          color: #e5e7eb;
          font-weight: 500;
        }

        .aa-card-footer-right {
          font-size: 0.8rem;
          color: #bbf7d0;
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .aa-indicator-dot {
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: radial-gradient(circle, #bbf7d0, #22c55e);
        }

        /* SECTION WRAPPER */
        .aa-section {
          max-width: 1120px;
          margin: 0 auto;
          padding: 2.25rem 1.25rem;
        }

        .aa-section-header {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .aa-section-title {
          font-size: 1.35rem;
          font-weight: 600;
          color: #020617;
        }

        .aa-section-kicker {
          font-size: 0.75rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #9ca3af;
          margin-bottom: 0.15rem;
        }

        .aa-section-desc {
          font-size: 0.85rem;
          color: #6b7280;
          max-width: 520px;
        }

        /* ABOUT */
        .aa-about {
          display: grid;
          grid-template-columns: 1.3fr 1fr;
          gap: 2rem;
          align-items: flex-start;
        }

        @media (max-width: 900px) {
          .aa-about {
            grid-template-columns: 1fr;
          }
        }

        .aa-about-block {
          background: #ffffff;
          border-radius: 20px;
          padding: 1.35rem;
          border: 1px solid #e5e7eb;
          box-shadow: 0 10px 40px rgba(15,23,42,0.05);
        }

        .aa-about-text {
          font-size: 0.9rem;
          color: #4b5563;
          line-height: 1.6;
          margin-bottom: 0.9rem;
        }

        .aa-about-keyline {
          font-size: 0.82rem;
          color: #111827;
          font-weight: 500;
          padding-left: 0.65rem;
          border-left: 2px solid #0b5ed7;
          margin-bottom: 0.9rem;
        }

        .aa-about-highlights {
          display: grid;
          grid-template-columns: repeat(3, minmax(0,1fr));
          gap: 0.9rem;
          margin-top: 0.7rem;
        }

        .aa-about-stat {
          font-size: 0.78rem;
          color: #6b7280;
        }

        .aa-about-stat strong {
          display: block;
          font-size: 1.05rem;
          color: #0b5ed7;
        }

        @media (max-width: 600px) {
          .aa-about-highlights {
            grid-template-columns: repeat(2, minmax(0,1fr));
          }
        }

        .aa-about-cert-card {
          background: linear-gradient(135deg, #020617, #0f172a 45%, #111827 100%);
          border-radius: 20px;
          padding: 1.25rem 1.1rem;
          color: #e5e7eb;
          position: relative;
          overflow: hidden;
          box-shadow: 0 16px 40px rgba(15,23,42,0.7);
        }

        .aa-about-cert-card::before {
          content: "";
          position: absolute;
          inset: -30%;
          background:
            radial-gradient(circle at 10% 0%, rgba(251,191,36,0.7), transparent 55%),
            radial-gradient(circle at 90% 30%, rgba(56,189,248,0.3), transparent 55%);
          opacity: 0.5;
          pointer-events: none;
        }

        .aa-about-cert-inner {
          position: relative;
          z-index: 1;
        }

        .aa-badge-soft {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.28rem 0.7rem;
          border-radius: 999px;
          border: 1px solid rgba(254,249,195,0.6);
          background: rgba(15,23,42,0.65);
          color: #fef9c3;
          font-size: 0.72rem;
          margin-bottom: 0.8rem;
        }

        .aa-badge-soft small {
          font-size: 0.68rem;
          color: #facc15;
        }

        .aa-cert-title {
          font-size: 0.9rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #e5e7eb;
          margin-bottom: 0.35rem;
        }

        .aa-cert-name {
          font-size: 1.05rem;
          font-weight: 600;
          color: #f9fafb;
          margin-bottom: 0.4rem;
        }

        .aa-cert-meta {
          font-size: 0.78rem;
          color: #e5e7eb;
          margin-bottom: 0.85rem;
        }

        .aa-cert-meta span {
          color: #facc15;
        }

        .aa-cert-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.75rem;
          color: #e5e7eb;
        }

        .aa-cert-footer small {
          display: block;
          color: #cbd5f5;
        }

        /* SERVICES */
        .aa-services-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0,1fr));
          gap: 1.1rem;
        }

        @media (max-width: 900px) {
          .aa-services-grid {
            grid-template-columns: repeat(2, minmax(0,1fr));
          }
        }

        @media (max-width: 600px) {
          .aa-services-grid {
            grid-template-columns: 1fr;
          }
        }

        .aa-service-card {
          background: #ffffff;
          border-radius: 18px;
          padding: 1.05rem;
          border: 1px solid #e5e7eb;
          box-shadow: 0 10px 30px rgba(15,23,42,0.04);
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .aa-service-tag {
          font-size: 0.72rem;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: #9ca3af;
        }

        .aa-service-title {
          font-size: 0.98rem;
          font-weight: 600;
          color: #111827;
        }

        .aa-service-body {
          font-size: 0.83rem;
          color: #6b7280;
        }

        .aa-service-meta {
          font-size: 0.75rem;
          color: #4b5563;
          margin-top: 0.35rem;
        }

        .aa-service-meta span {
          color: #0b5ed7;
          font-weight: 500;
        }

        /* PROJECTS */
        .aa-projects-wrap {
          display: grid;
          grid-template-columns: 1.3fr 1fr;
          gap: 1.5rem;
        }

        @media (max-width: 900px) {
          .aa-projects-wrap {
            grid-template-columns: 1fr;
          }
        }

        .aa-projects-list {
          background: #f9fafb;
          border-radius: 18px;
          padding: 1.15rem;
          border: 1px solid #e5e7eb;
        }

        .aa-project-item {
          padding: 0.7rem 0.6rem;
          border-radius: 14px;
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 0.6rem;
          align-items: baseline;
        }

        .aa-project-item + .aa-project-item {
          margin-top: 0.4rem;
          border-top: 1px dashed #e5e7eb;
        }

        .aa-project-name {
          font-size: 0.86rem;
          color: #111827;
          font-weight: 500;
        }

        .aa-project-meta {
          font-size: 0.78rem;
          color: #6b7280;
        }

        .aa-project-status {
          font-size: 0.75rem;
          color: #16a34a;
        }

        .aa-project-status span {
          color: #6b7280;
        }

        .aa-clients-panel {
          background: #020617;
          border-radius: 18px;
          padding: 1.1rem 1rem;
          color: #e5e7eb;
          position: relative;
          overflow: hidden;
        }

        .aa-clients-panel::before {
          content: "";
          position: absolute;
          inset: -22%;
          background: radial-gradient(circle at 15% 0%, rgba(56,189,248,0.5), transparent 55%);
          opacity: 0.6;
        }

        .aa-clients-inner {
          position: relative;
          z-index: 1;
        }

        .aa-clients-title {
          font-size: 0.86rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #cbd5f5;
          margin-bottom: 0.35rem;
        }

        .aa-clients-list {
          font-size: 0.8rem;
          color: #e5e7eb;
          margin-bottom: 0.6rem;
        }

        .aa-clients-list li {
          margin-bottom: 0.16rem;
        }

        .aa-clients-footnote {
          font-size: 0.72rem;
          color: #9ca3af;
        }

        /* PROCESS */
        .aa-process-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0,1fr));
          gap: 0.8rem;
        }

        @media (max-width: 900px) {
          .aa-process-grid {
            grid-template-columns: repeat(2, minmax(0,1fr));
          }
        }

        @media (max-width: 600px) {
          .aa-process-grid {
            grid-template-columns: 1fr;
          }
        }

        .aa-process-step {
          background: #ffffff;
          border-radius: 18px;
          padding: 0.9rem 0.9rem;
          border: 1px solid #e5e7eb;
          font-size: 0.8rem;
        }

        .aa-process-step-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 0.25rem;
        }

        .aa-step-label {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: #9ca3af;
        }

        .aa-step-num {
          font-size: 0.78rem;
          color: #6b7280;
        }

        .aa-step-title {
          font-size: 0.9rem;
          font-weight: 600;
          color: #111827;
          margin-bottom: 0.25rem;
        }

        .aa-step-body {
          font-size: 0.78rem;
          color: #6b7280;
        }

        /* CONTACT */
        .aa-contact {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 1.6rem;
        }

        @media (max-width: 900px) {
          .aa-contact {
            grid-template-columns: 1fr;
          }
        }

        .aa-contact-form {
          background: #ffffff;
          border-radius: 18px;
          padding: 1.2rem 1.1rem;
          border: 1px solid #e5e7eb;
          box-shadow: 0 12px 35px rgba(15,23,42,0.06);
        }

        .aa-form-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0,1fr));
          gap: 0.75rem;
        }

        @media (max-width: 600px) {
          .aa-form-grid {
            grid-template-columns: 1fr;
          }
        }

        .aa-form-field {
          display: flex;
          flex-direction: column;
          gap: 0.28rem;
          font-size: 0.8rem;
        }

        .aa-form-label {
          color: #4b5563;
          font-weight: 500;
        }

        .aa-form-label span {
          color: #ef4444;
        }

        .aa-input,
        .aa-textarea {
          border-radius: 12px;
          border: 1px solid #d1d5db;
          padding: 0.55rem 0.6rem;
          font-size: 0.85rem;
          outline: none;
          transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
        }

        .aa-input:focus,
        .aa-textarea:focus {
          border-color: #0b5ed7;
          box-shadow: 0 0 0 1px rgba(37,99,235,0.15);
          background: #f9fafb;
        }

        .aa-textarea {
          min-height: 90px;
          resize: vertical;
        }

        .aa-contact-footnote {
          font-size: 0.75rem;
          color: #6b7280;
          margin-top: 0.5rem;
        }

        .aa-contact-info {
          background: #020617;
          border-radius: 18px;
          padding: 1.1rem 1rem;
          color: #e5e7eb;
        }

        .aa-contact-line {
          font-size: 0.82rem;
          margin-bottom: 0.4rem;
        }

        .aa-contact-label {
          color: #9ca3af;
          font-size: 0.75rem;
        }

        .aa-contact-value {
          color: #f9fafb;
          font-weight: 500;
        }

        .aa-contact-tagline {
          font-size: 0.78rem;
          color: #cbd5f5;
          margin-top: 0.6rem;
        }

        .aa-contact-badge {
          display: inline-flex;
          margin-top: 0.8rem;
          padding: 0.28rem 0.6rem;
          border-radius: 999px;
          border: 1px solid rgba(248,250,252,0.16);
          font-size: 0.7rem;
          color: #9ca3af;
        }

        /* FOOTER */
        .aa-footer {
          border-top: 1px solid #e5e7eb;
          margin-top: 1.5rem;
          padding: 0.9rem 1.25rem 1.2rem;
          text-align: center;
          font-size: 0.75rem;
          color: #9ca3af;
        }

        .aa-footer span {
          color: #0b5ed7;
          font-weight: 500;
        }
      `}</style>

      <div className="aa-page">
        {/* HEADER */}
        <header className="aa-header">
          <div className="aa-header-inner">
            <div className="aa-logo">
              <div className="aa-logo-mark">AA</div>
              <div>
                <div className="aa-logo-text-main">Aqeel Associates</div>
                <div className="aa-logo-text-sub">SSGC approved gas contractor</div>
              </div>
            </div>

            <nav className="aa-nav">
              <button onClick={() => scrollToSection("services")}>Services</button>
              <button onClick={() => scrollToSection("projects")}>Projects</button>
              <button onClick={() => scrollToSection("process")}>Process</button>
              <button onClick={() => scrollToSection("contact")}>Contact</button>
              <button
                className="aa-btn aa-btn-outline aa-header-cta"
                onClick={() => scrollToSection("contact")}
              >
                Request site visit
              </button>
            </nav>
          </div>
        </header>

        {/* HERO SECTION */}
        <section className="aa-hero">
          <div>
            <div className="aa-badge">
              <span className="aa-badge-dot" />
              <span>Gas infrastructure – designed for SSGC standards</span>
              <span className="aa-badge-divider" />
              <span>Commercial • Industrial • Residential Clusters</span>
            </div>

            <h1 className="aa-hero-title">
              Turnkey{" "}
              <span className="aa-title-highlight">SSGC contractor</span>{" "}
              for safe gas connections.
            </h1>

            <p className="aa-hero-subtitle">
              Aqeel Associates delivers{" "}
              <span>end‑to‑end gas pipeline, metering and connection works</span>{" "}
              with full compliance to SSGC specifications – from design drawings to commissioning and documentation.
            </p>

            <div className="aa-hero-meta">
              <div className="aa-meta-chip">
                <strong>15+ years</strong>
                SSGC‑related project experience
              </div>
              <div className="aa-meta-chip">
                <strong>On‑ground teams</strong>
                Karachi • Sindh region
              </div>
              <div className="aa-meta-chip">
                <strong>HSE focused</strong>
                Leak tests • Pressure trials • QA
              </div>
            </div>

            <div className="aa-hero-actions">
              <button
                className="aa-btn aa-btn-primary"
                onClick={() => scrollToSection("contact")}
              >
                <span className="flare" />
                Book a technical discussion
              </button>
              <button
                className="aa-btn aa-btn-outline"
                onClick={() => scrollToSection("services")}
              >
                View capabilities
              </button>
            </div>

            <div className="aa-hero-note">
              <span>Fast-track:</span> Share your SSGC reference / consumer number and we align our proposal accordingly.
            </div>
          </div>

          <aside className="aa-hero-card" aria-label="Key stats">
            <div className="aa-hero-card-inner">
              <div className="aa-card-header">
                <div>
                  <div className="aa-card-title">SSGC focused delivery</div>
                  <div className="aa-card-subtitle">
                    From pipeline routing to as‑built drawings.
                  </div>
                </div>
                <div className="aa-chip-soft">
                  Priority for <span>&nbsp;live gas networks</span>
                </div>
              </div>

              <div className="aa-card-grid">
                <div className="aa-card-item">
                  <div className="aa-card-item-label">Executed</div>
                  <div className="aa-card-item-value">+120 connections</div>
                </div>
                <div className="aa-card-item">
                  <div className="aa-card-item-label">Typical scope</div>
                  <div className="aa-card-item-value">Design → Laying → Testing → Handover</div>
                </div>
                <div className="aa-card-item">
                  <div className="aa-card-item-label">Compliance</div>
                  <div className="aa-card-item-value">SSGC / NFPA aligned</div>
                </div>
                <div className="aa-card-item">
                  <div className="aa-card-item-label">Response</div>
                  <div className="aa-card-item-value">24–48 hrs for site visit</div>
                </div>
              </div>

              <div className="aa-card-tagline">
                We speak the same language as your SSGC engineers – drawings, BOQs, submissions and inspection requirements are fully aligned.
              </div>

              <div className="aa-card-footer">
                <div className="aa-card-footer-left">
                  Last quarter:
                  <br />
                  <span>0 safety incidents • 100% inspections cleared</span>
                </div>
                <div className="aa-card-footer-right">
                  <span className="aa-indicator-dot" />
                  Ready for your next gas project
                </div>
              </div>
            </div>
          </aside>
        </section>

        {/* ABOUT SECTION */}
        <section className="aa-section" id="about">
          <div className="aa-section-header">
            <div>
              <div className="aa-section-kicker">Who we are</div>
              <h2 className="aa-section-title">Aqeel Associates at a glance</h2>
            </div>
            <p className="aa-section-desc">
              A contracting firm dedicated to gas distribution, internal piping and metering solutions – built on on‑ground experience with SSGC inspections, drawing approvals and safety protocols.
            </p>
          </div>

          <div className="aa-about">
            <div className="aa-about-block">
              <p className="aa-about-text">
                We specialise in delivering gas infrastructure that simply passes inspection – no shortcuts, no surprises on site, and no rework at the last minute. From mixed‑use buildings to industrial units, our teams manage every layer: drawings, excavation, pipeline laying, pressure testing and documentation.
              </p>
              <p className="aa-about-keyline">
                Our focus is simple – design and execute gas systems that are <strong>safe, documented and ready for SSGC connection</strong>.
              </p>

              <div className="aa-about-highlights">
                <div className="aa-about-stat">
                  <strong>120+</strong>
                  Gas connection projects delivered
                </div>
                <div className="aa-about-stat">
                  <strong>15+</strong>
                  Years of contracting experience
                </div>
                <div className="aa-about-stat">
                  <strong>0</strong>
                  Major HSE incidents recorded
                </div>
              </div>
            </div>

            <div className="aa-about-cert-card" aria-label="Certification">
              <div className="aa-about-cert-inner">
                <div className="aa-badge-soft">
                  Verified contractor
                  <small>SSGC-aligned portfolio</small>
                </div>
                <div className="aa-cert-title">Contractor profile</div>
                <div className="aa-cert-name">Aqeel Associates – Gas Networks</div>
                <div className="aa-cert-meta">
                  Serving <span>builders, industries and housing schemes</span> for new connections, capacity enhancements and pipeline re‑routing.
                </div>
                <div className="aa-cert-footer">
                  <div>
                    Primary scope
                    <small>Gas pipeline, metering, conversion, maintenance</small>
                  </div>
                  <div>
                    Region
                    <small>Karachi & selected Sindh areas</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section className="aa-section" id="services">
          <div className="aa-section-header">
            <div>
              <div className="aa-section-kicker">Services</div>
              <h2 className="aa-section-title">End‑to‑end gas contracting</h2>
            </div>
            <p className="aa-section-desc">
              We handle the full lifecycle: from routes on paper to pressure tests on site – keeping SSGC compliance at the center.
            </p>
          </div>

          <div className="aa-services-grid">
            <article className="aa-service-card">
              <div className="aa-service-tag">Design & documentation</div>
              <h3 className="aa-service-title">Gas layout design & BOQs</h3>
              <p className="aa-service-body">
                Preparation of pipeline routings, sizing, schematic drawings and bills of quantities tailored to SSGC submission requirements.
              </p>
              <p className="aa-service-meta">
                Includes: <span>as‑built drawings & revisions</span>
              </p>
            </article>

            <article className="aa-service-card">
              <div className="aa-service-tag">Pipeline works</div>
              <h3 className="aa-service-title">Pipeline laying & welding</h3>
              <p className="aa-service-body">
                Trenching, pipe laying, welding, supports and protection with a clear focus on safety distances and route practicality.
              </p>
              <p className="aa-service-meta">
                Materials: <span>M.S., G.I., PE, as per spec</span>
              </p>
            </article>

            <article className="aa-service-card">
              <div className="aa-service-tag">Metering & equipment</div>
              <h3 className="aa-service-title">Meter & regulator installations</h3>
              <p className="aa-service-body">
                Installation, alignment and testing of meters, regulators and associated assemblies in coordination with SSGC teams.
              </p>
              <p className="aa-service-meta">
                Use cases: <span>Commercial, industrial, multi‑unit buildings</span>
              </p>
            </article>

            <article className="aa-service-card">
              <div className="aa-service-tag">Testing & commissioning</div>
              <h3 className="aa-service-title">Leak tests & pressure trials</h3>
              <p className="aa-service-body">
                Pre‑commissioning tests, leak detection and documentation to de‑risk inspections and speed up approval.
              </p>
              <p className="aa-service-meta">
                Protocols: <span>SSGC/NFPA aligned testing</span>
              </p>
            </article>

            <article className="aa-service-card">
              <div className="aa-service-tag">Modification & upgrades</div>
              <h3 className="aa-service-title">Capacity enhancement & re‑routing</h3>
              <p className="aa-service-body">
                Re‑routing of existing lines, system upgrades and load enhancement for expansions, new processes or additional tenants.
              </p>
              <p className="aa-service-meta">
                Ideal for: <span>Industries, housing, retrofits</span>
              </p>
            </article>

            <article className="aa-service-card">
              <div className="aa-service-tag">Support</div>
              <h3 className="aa-service-title">On‑call maintenance & fault response</h3>
              <p className="aa-service-body">
                Troubleshooting, emergency repairs and regular maintenance support to keep systems safe and operational.
              </p>
              <p className="aa-service-meta">
                Coverage: <span>Karachi & nearby Sindh</span>
              </p>
            </article>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="aa-section" id="projects">
          <div className="aa-section-header">
            <div>
              <div className="aa-section-kicker">Selected work</div>
              <h2 className="aa-section-title">Representative gas projects</h2>
            </div>
            <p className="aa-section-desc">
              A mix of commercial, industrial and residential cluster jobs where we handled pipelines, metering and connection readiness.
            </p>
          </div>

          <div className="aa-projects-wrap">
            <div className="aa-projects-list">
              <div className="aa-project-item">
                <div>
                  <div className="aa-project-name">
                    Multi‑storey commercial building – Karachi
                  </div>
                  <div className="aa-project-meta">
                    Internal gas piping, riser design, floor‑wise distribution and metering points for mixed‑use tenants.
                  </div>
                </div>
                <div>
                  <div className="aa-project-status">
                    Status: Live
                    <br />
                    <span>All inspections cleared</span>
                  </div>
                </div>
              </div>

              <div className="aa-project-item">
                <div>
                  <div className="aa-project-name">
                    Industrial process line – Sindh
                  </div>
                  <div className="aa-project-meta">
                    New pipeline, capacity enhancement, regulator setup and testing for manufacturing process gas requirements.
                  </div>
                </div>
                <div>
                  <div className="aa-project-status">
                    Status: Commissioned
                    <br />
                    <span>Full documentation submitted</span>
                  </div>
                </div>
              </div>

              <div className="aa-project-item">
                <div>
                  <div className="aa-project-name">
                    Residential cluster connections – housing scheme
                  </div>
                  <div className="aa-project-meta">
                    Routing, trenching, internal piping and meter locations for multi‑block housing, prepared for phased SSGC connections.
                  </div>
                </div>
                <div>
                  <div className="aa-project-status">
                    Status: Ongoing
                    <br />
                    <span>Phased commissioning in progress</span>
                  </div>
                </div>
              </div>
            </div>

            <aside className="aa-clients-panel">
              <div className="aa-clients-inner">
                <div className="aa-clients-title">Typical clients</div>
                <ul className="aa-clients-list">
                  <li>• Builders & developers planning gas connections</li>
                  <li>• Industrial units needing new or enhanced gas supply</li>
                  <li>• Housing schemes with cluster gas infrastructure</li>
                  <li>• Existing consumers requiring re‑routing or upgrades</li>
                </ul>
                <div className="aa-clients-footnote">
                  Share your layout, anticipated load and SSGC reference – we’ll revert with a practical route, BOQ and execution plan.
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* PROCESS SECTION */}
        <section className="aa-section" id="process">
          <div className="aa-section-header">
            <div>
              <div className="aa-section-kicker">How we work</div>
              <h2 className="aa-section-title">Aligned with SSGC from day one</h2>
            </div>
            <p className="aa-section-desc">
              A simple, transparent process – so your gas project moves from idea to connection without repeated objections or redesigns.
            </p>
          </div>

          <div className="aa-process-grid">
            <div className="aa-process-step">
              <div className="aa-process-step-header">
                <div className="aa-step-label">Step 01</div>
                <div className="aa-step-num">Site & load details</div>
              </div>
              <div className="aa-step-title">Understanding your requirement</div>
              <div className="aa-step-body">
                You share site info, drawings and expected gas load. We review typical SSGC conditions and constraints for your case.
              </div>
            </div>

            <div className="aa-process-step">
              <div className="aa-process-step-header">
                <div className="aa-step-label">Step 02</div>
                <div className="aa-step-num">Planning</div>
              </div>
              <div className="aa-step-title">Route & design proposal</div>
              <div className="aa-step-body">
                We propose routing, pipe sizing and metering strategy, along with estimated BOQ and timelines for execution.
              </div>
            </div>

            <div className="aa-process-step">
              <div className="aa-process-step-header">
                <div className="aa-step-label">Step 03</div>
                <div className="aa-step-num">Execution</div>
              </div>
              <div className="aa-step-title">On‑site works & testing</div>
              <div className="aa-step-body">
                Our teams execute excavation, piping, installation and testing with clear coordination for inspection‑ready milestones.
              </div>
            </div>

            <div className="aa-process-step">
              <div className="aa-process-step-header">
                <div className="aa-step-label">Step 04</div>
                <div className="aa-step-num">Handover</div>
              </div>
              <div className="aa-step-title">As‑built & inspection support</div>
              <div className="aa-step-body">
                You receive as‑built drawings, test records and we support SSGC site inspections until project handover.
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="aa-section" id="contact">
          <div className="aa-section-header">
            <div>
              <div className="aa-section-kicker">Contact</div>
              <h2 className="aa-section-title">Plan your gas project with us</h2>
            </div>
            <p className="aa-section-desc">
              Share basic details today – we’ll respond with a clear, practical way to move your SSGC‑related work forward.
            </p>
          </div>

          <div className="aa-contact">
            <form
              className="aa-contact-form"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Form submitted. Integrate with your backend / email service.");
              }}
            >
              <div className="aa-form-grid">
                <div className="aa-form-field">
                  <label className="aa-form-label">
                    Name <span>*</span>
                  </label>
                  <input
                    className="aa-input"
                    type="text"
                    name="name"
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div className="aa-form-field">
                  <label className="aa-form-label">
                    Company / Project name
                  </label>
                  <input
                    className="aa-input"
                    type="text"
                    name="company"
                    placeholder="Builder, industry, housing scheme, etc."
                  />
                </div>

                <div className="aa-form-field">
                  <label className="aa-form-label">
                    Phone / WhatsApp <span>*</span>
                  </label>
                  <input
                    className="aa-input"
                    type="tel"
                    name="phone"
                    placeholder="+92..."
                    required
                  />
                </div>

                <div className="aa-form-field">
                  <label className="aa-form-label">Email</label>
                  <input
                    className="aa-input"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="aa-form-field" style={{ marginTop: "0.75rem" }}>
                <label className="aa-form-label">
                  Location / city <span>*</span>
                </label>
                <input
                  className="aa-input"
                  type="text"
                  name="location"
                  placeholder="Karachi, Hyderabad, etc."
                  required
                />
              </div>

              <div className="aa-form-field" style={{ marginTop: "0.75rem" }}>
                <label className="aa-form-label">
                  Brief of your requirement <span>*</span>
                </label>
                <textarea
                  className="aa-textarea"
                  name="message"
                  placeholder="New gas connection, enhancement, internal piping, re‑routing, etc."
                  required
                />
              </div>

              <button
                type="submit"
                className="aa-btn aa-btn-primary"
                style={{ marginTop: "0.9rem" }}
              >
                <span className="flare" />
                Submit details
              </button>

              <div className="aa-contact-footnote">
                You can also share existing drawings, SSGC reference number or site photos later via email / WhatsApp after initial contact.
              </div>
            </form>

            <aside className="aa-contact-info">
              <div className="aa-contact-line">
                <div className="aa-contact-label">Contractor</div>
                <div className="aa-contact-value">Aqeel Associates – Gas Works</div>
              </div>
              <div className="aa-contact-line">
                <div className="aa-contact-label">Region</div>
                <div className="aa-contact-value">Karachi & selected Sindh areas</div>
              </div>
              <div className="aa-contact-line">
                <div className="aa-contact-label">Focus</div>
                <div className="aa-contact-value">
                  SSGC‑aligned gas pipelines, metering, testing & commissioning
                </div>
              </div>
              <p className="aa-contact-tagline">
                Once we understand your load, layout and timeline, we can propose the most practical and safe route to gas connection.
              </p>
              <div className="aa-contact-badge">
                Site visits can be scheduled for larger or complex projects.
              </div>
            </aside>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="aa-footer">
          © {new Date().getFullYear()} <span>Aqeel Associates</span>. Gas contracting and SSGC‑aligned project execution.
        </footer>
      </div>
    </>
  );
};

export default AqeelAssociatesLanding;
