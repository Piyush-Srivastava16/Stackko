import { motion } from "framer-motion";

export default function Home() {
  return (
    <div style={{ fontFamily: "sans-serif" }}>

      {/* HERO SECTION */}
      <section style={styles.hero}>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={styles.title}
        >
          Build Modern SaaS Apps Faster 🚀
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={styles.subtitle}
        >
          Stackko helps startups build scalable, fast and beautiful web apps.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={styles.button}
        >
          Get Started
        </motion.button>
      </section>

      {/* FEATURES */}
      <section style={styles.features}>
        {[
          { title: "⚡ Fast Performance", desc: "Optimized React architecture" },
          { title: "🎨 Modern UI", desc: "Beautiful responsive design" },
          { title: "🔐 Secure", desc: "Built with best practices" }
        ].map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -8 }}
            style={styles.card}
          >
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </motion.div>
        ))}
      </section>

    </div>
  );
}

const styles = {
  hero: {
    textAlign: "center",
    padding: "100px 20px",
    background: "linear-gradient(135deg, #2563eb, #1e3a8a)",
    color: "white"
  },
  title: {
    fontSize: "3rem",
    fontWeight: "bold"
  },
  subtitle: {
    fontSize: "1.2rem",
    marginTop: "15px",
    opacity: 0.9
  },
  button: {
    marginTop: "25px",
    padding: "12px 25px",
    border: "none",
    borderRadius: "8px",
    background: "white",
    color: "#2563eb",
    fontWeight: "bold",
    cursor: "pointer"
  },
  features: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    padding: "60px 20px",
    maxWidth: "1000px",
    margin: "auto"
  },
  card: {
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    background: "white"
  }
};