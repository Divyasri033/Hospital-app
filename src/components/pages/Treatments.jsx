
import { useState } from "react";

const treatments = [
  {
    icon: "❤️",
    title: "Cardiology",
    desc: "Advanced diagnosis and treatment for heart diseases, heart failure, and cardiovascular conditions."
  },
  {
    icon: "🧠",
    title: "Neurology",
    desc: "Comprehensive care for neurological disorders including stroke, epilepsy, and brain injuries."
  },
  {
    icon: "🦴",
    title: "Orthopedics",
    desc: "Expert treatment for bone, joint, and muscle conditions including fractures and arthritis."
  },
  {
    icon: "👶",
    title: "Pediatrics",
    desc: "Dedicated healthcare services for infants, children, and adolescents."
  },
  {
    icon: "🫁",
    title: "Pulmonology",
    desc: "Specialized treatment for lung diseases, asthma, respiratory infections, and breathing disorders."
  },
  {
    icon: "🧬",
    title: "General Medicine",
    desc: "Primary healthcare services including diagnosis, preventive care, and chronic disease management."
  }
];

const Treatments = () => {
  const [hovered, setHovered] = useState(null);

  return (
    <div style={pageStyle}>

      {/* HERO */}

      <div style={heroSection}>
        <h1 style={heroTitle}>Our Medical Treatments</h1>
        <p style={heroSubtitle}>
          Specialized care across multiple medical fields with experienced doctors
        </p>
      </div>


      {/* TREATMENT CARDS */}

      <div style={container}>
        {treatments.map((treatment, index) => (
          <div
            key={index}
            style={{
              ...card,
              transform: hovered === index ? "translateY(-10px)" : "translateY(0px)",
              boxShadow:
                hovered === index
                  ? "0 20px 40px rgba(0,0,0,0.12)"
                  : "0 8px 20px rgba(0,0,0,0.08)"
            }}
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
          >
            <div style={icon}>{treatment.icon}</div>

            <h3 style={title}>{treatment.title}</h3>

            <p style={desc}>{treatment.desc}</p>

            <button style={btn}>Learn More</button>
          </div>
        ))}
      </div>


      {/* CTA */}

      <div style={ctaSection}>
        <h2 style={ctaTitle}>Need Medical Consultation?</h2>

        <p style={ctaText}>
          Book an appointment with our experienced doctors today.
        </p>

        <button style={ctaButton}>Book Appointment</button>
      </div>

    </div>
  );
};


/* STYLES */

const pageStyle = {
  fontFamily: "Arial, sans-serif",
  background: "linear-gradient(180deg,#ffffff,#f1f5f9)"
};

const heroSection = {
  background: "#0E7490",
  color: "white",
  textAlign: "center",
  padding: "80px 20px"
};

const heroTitle = {
  fontSize: "42px",
  marginBottom: "10px"
};

const heroSubtitle = {
  fontSize: "18px",
  opacity: 0.9
};

const container = {
  maxWidth: "1100px",
  margin: "60px auto",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "30px",
  padding: "0 20px"
};

const card = {
  background: "white",
  padding: "30px",
  borderRadius: "16px",
  textAlign: "center",
  transition: "all 0.3s ease",
  cursor: "pointer"
};

const icon = {
  fontSize: "45px",
  marginBottom: "15px"
};

const title = {
  fontSize: "20px",
  marginBottom: "10px"
};

const desc = {
  color: "#555",
  fontSize: "14px",
  lineHeight: "1.6"
};

const btn = {
  marginTop: "15px",
  background: "#0E7490",
  color: "white",
  border: "none",
  padding: "10px 18px",
  borderRadius: "8px",
  cursor: "pointer"
};

const ctaSection = {
  textAlign: "center",
  padding: "80px 20px",
  background: "#f8fafc"
};

const ctaTitle = {
  fontSize: "32px",
  marginBottom: "10px"
};

const ctaText = {
  marginBottom: "20px",
  color: "#555"
};

const ctaButton = {
  background: "#0E7490",
  color: "white",
  border: "none",
  padding: "12px 25px",
  fontSize: "16px",
  borderRadius: "8px",
  cursor: "pointer"
};

export default Treatments;
