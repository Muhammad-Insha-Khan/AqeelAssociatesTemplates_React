// EXTRA-ORDINARY CLEAN REACT — PURE, MINIMAL, PROFESSIONAL
// No CSS, No animations, No Tailwind — Only React + Hooks + Perfect File.
// Just paste into App.js and RUN.

import { useState } from "react";

export default function App() {
  const [open, setOpen] = useState(false);

  const navItems = ["home", "about", "services", "projects", "contact"];

  return (
    <div>
      {/* NAVBAR */}
      <header style={styles.header}>
        <div style={styles.logo}>Aqeel Associates</div>

        <nav style={styles.navDesktop}>
          {navItems.map((item) => (
            <a key={item} href={`#${item}`} style={styles.link}>
              {capitalize(item)}
            </a>
          ))}
        </nav>

        <button style={styles.menuBtn} onClick={() => setOpen(!open)}>☰</button>
      </header>

      {open && (
        <div style={styles.mobileMenu}>
          {navItems.map((item) => (
            <a key={item} href={`#${item}`} onClick={() => setOpen(false)} style={styles.mobileLink}>
              {capitalize(item)}
            </a>
          ))}
        </div>
      )}

      {/* SECTIONS */}
      <Section id="home" title="Aqeel Associates" text="Reliable SSGC Contractor for all pipeline & civil works." />
      <Section id="about" title="About Us" text="We perform SSGC pipeline projects, leak repairs, civil work, hydro testing and emergency response." />

      <Section
        id="services"
        title="Services"
        list={["Pipeline Maintenance", "Civil Works", "Hydro & NDT Testing"]}
      />

      <Section
        id="projects"
        title="Projects"
        text="• Karachi Pipeline – 2024\n• Hyderabad Metering – 2023\n• Emergency Response – 2024"
      />

      <Section id="contact" title="Contact" text="Email: info@aqeel.com | Phone: +92 300 0000000" />

      <footer style={styles.footer}>© {new Date().getFullYear()} Aqeel Associates</footer>
    </div>
  );
}

/* ----------- COMPONENT ----------- */
function Section({ id, title, text, list }) {
  return (
    <section id={id} style={styles.section}>
      <h2 style={styles.heading}>{title}</h2>
      {text && <p style={styles.text}>{text}</p>}
      {list && (
        <ul>
          {list.map((item) => (
            <li key={item} style={styles.text}>{item}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

/* ----------- STYLES (INLINE) ----------- */
const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px",
    borderBottom: "1px solid #ccc",
    position: "sticky",
    top: 0,
    background: "white",
  },
  logo: { fontWeight: "bold" },
  navDesktop: {
    display: "flex",
    gap: "20px",
  },
  link: {
    textDecoration: "none",
    color: "black",
  },
  menuBtn: {
    fontSize: "20px",
    border: "none",
    background: "none",
    cursor: "pointer",
    display: "none",
  },
  mobileMenu: {
    display: "flex",
    flexDirection: "column",
    borderBottom: "1px solid #ccc",
  },
  mobileLink: {
    padding: "10px",
    textDecoration: "none",
    color: "black",
  },
  section: {
    padding: "40px 20px",
    borderBottom: "1px solid #eee",
  },
  heading: {
    fontSize: "24px",
    fontWeight: "bold",
  },
  text: {
    whiteSpace: "pre-line",
    marginTop: "10px",
  },
  footer: {
    textAlign: "center",
    padding: "20px",
    borderTop: "1px solid #ccc",
    marginTop: "20px",
  },
};

/* ----------- HELPERS ----------- */
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}