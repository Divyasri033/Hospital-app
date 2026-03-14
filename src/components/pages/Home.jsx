
import { Link } from "react-router-dom";
import slide1 from "../../assets/bg.jpg";

const Home = () => {
  return (
    <div style={pageStyle}>

      {/* HERO */}

      <div
        style={{
          height: "600px",
          backgroundImage: `url(${slide1})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >

        <div style={heroOverlay}></div>

        <div style={heroContent}>
          <h1 style={heroTitle}>CityCare Hospital</h1>
          <p style={heroSubtitle}>
            Smart Healthcare Appointment Platform
          </p>

          <div style={{ marginTop: "30px" }}>
            <Link to="/signup">
              <button style={btnPrimary}>Create Account</button>
            </Link>

            <Link to="/login">
              <button style={btnSecondary}>Login</button>
            </Link>
          </div>
        </div>

      </div>


      {/* SERVICES */}

      <div style={section}>
        <h2 style={sectionTitle}>Our Medical Services</h2>
        <p style={sectionSubtitle}>
          Expert doctors across multiple specialties providing world-class care
        </p>

        <div style={serviceContainer}>

          <ServiceCard
            icon="❤️"
            title="Cardiology"
            text="Advanced heart care and cardiovascular treatments."
          />

          <ServiceCard
            icon="🧠"
            title="Neurology"
            text="Diagnosis and treatment of neurological disorders."
          />

          <ServiceCard
            icon="🦴"
            title="Orthopedics"
            text="Bone and joint care with modern technology."
          />

          <ServiceCard
            icon="👶"
            title="Pediatrics"
            text="Healthcare for infants, children and adolescents."
          />

        </div>
      </div>


      {/* STATS */}

      <div style={statsSection}>
        <StatCard number="50+" label="Expert Doctors" />
        <StatCard number="10K+" label="Patients Treated" />
        <StatCard number="24/7" label="Emergency Care" />
        <StatCard number="15+" label="Medical Specialties" />
      </div>


      {/* DOCTORS */}

      <div style={doctorSection}>
        <h2 style={sectionTitle}>Meet Our Specialists</h2>

        <div style={doctorContainer}>

          <DoctorCard
            img="https://images.unsplash.com/photo-1537368910025-700350fe46c7"
            name="Dr Sarah Williams"
            spec="Cardiologist"
          />

          <DoctorCard
            img="https://images.unsplash.com/photo-1559839734-2b71ea197ec2"
            name="Dr James Brown"
            spec="Neurologist"
          />

          <DoctorCard
            img="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d"
            name="Dr Emily Davis"
            spec="Orthopedic"
          />

        </div>
      </div>


      {/* CTA */}

      <div style={ctaSection}>
        <h2 style={{ fontSize: "32px" }}>
          Book Your Appointment Today
        </h2>

        <p>
          Fast, secure and convenient hospital appointment booking.
        </p>

        <Link to="/signup">
          <button style={btnPrimary}>Get Started</button>
        </Link>
      </div>

    </div>
  );
};


/* COMPONENTS */

const ServiceCard = ({ icon, title, text }) => {
  return (
    <div
      style={serviceCard}
      onMouseEnter={(e) =>
        (e.currentTarget.style.transform = "translateY(-10px)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.transform = "translateY(0px)")
      }
    >
      <div style={iconStyle}>{icon}</div>
      <h3>{title}</h3>
      <p style={{ color: "#555", fontSize: "14px" }}>{text}</p>
    </div>
  );
};

const StatCard = ({ number, label }) => {
  return (
    <div style={statCard}>
      <h2>{number}</h2>
      <p>{label}</p>
    </div>
  );
};

const DoctorCard = ({ img, name, spec }) => {
  return (
    <div style={doctorCard}>
      <img src={img} style={doctorImg} />
      <h3>{name}</h3>
      <p style={{ color: "#666" }}>{spec}</p>
    </div>
  );
};


/* STYLES */

const pageStyle = {
  fontFamily: "Arial, sans-serif",
  background: "linear-gradient(180deg,#ffffff,#f1f5f9)"
};

const heroOverlay = {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: "rgba(0,0,0,0.55)"
};

const heroContent = {
  position: "relative",
  textAlign: "center",
  color: "white",
  maxWidth: "700px"
};

const heroTitle = {
  fontSize: "48px",
  marginBottom: "10px"
};

const heroSubtitle = {
  fontSize: "20px",
  opacity: 0.9
};

const btnPrimary = {
  background: "#0E7490",
  color: "white",
  padding: "12px 24px",
  border: "none",
  borderRadius: "8px",
  marginRight: "12px",
  cursor: "pointer",
  fontSize: "16px"
};

const btnSecondary = {
  background: "white",
  color: "#0E7490",
  padding: "12px 24px",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "16px"
};

const section = {
  padding: "80px 20px",
  textAlign: "center",
  background: "#f7fafc"
};

const sectionTitle = {
  fontSize: "34px",
  marginBottom: "10px"
};

const sectionSubtitle = {
  color: "#666",
  marginBottom: "50px"
};

const serviceContainer = {
  display: "flex",
  justifyContent: "center",
  gap: "30px",
  flexWrap: "wrap"
};

const serviceCard = {
  background: "white",
  padding: "30px",
  width: "250px",
  borderRadius: "16px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
  transition: "all 0.3s ease",
  cursor: "pointer"
};

const iconStyle = {
  fontSize: "40px",
  marginBottom: "15px"
};

const statsSection = {
  display: "flex",
  justifyContent: "center",
  gap: "40px",
  padding: "70px 20px",
  flexWrap: "wrap",
  background: "white"
};

const statCard = {
  textAlign: "center",
  padding: "20px",
  minWidth: "160px"
};

const doctorSection = {
  padding: "80px 20px",
  textAlign: "center",
  background: "#f8fafc"
};

const doctorContainer = {
  display: "flex",
  justifyContent: "center",
  gap: "30px",
  flexWrap: "wrap",
  marginTop: "40px"
};

const doctorCard = {
  width: "220px",
  background: "white",
  padding: "20px",
  borderRadius: "16px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.08)"
};

const doctorImg = {
  width: "100%",
  height: "220px",
  objectFit: "cover",
  borderRadius: "12px",
  marginBottom: "15px"
};

const ctaSection = {
  padding: "80px 20px",
  textAlign: "center",
  background: "#0E7490",
  color: "white"
};

export default Home