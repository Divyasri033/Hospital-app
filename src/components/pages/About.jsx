
import hospitalImg from "../../assets/bg.jpg";

const About = () => {
  return (
    <div style={pageStyle}>

      {/* HERO SECTION */}

      <div style={heroSection}>
        <h1 style={heroTitle}>About CityCare Hospital</h1>
        <p style={heroSubtitle}>
          Delivering compassionate healthcare with modern technology
        </p>
      </div>


      {/* STORY SECTION */}

      <div style={section}>

        <div style={storyContainer}>

          <img src={hospitalImg} style={storyImage} />

          <div style={storyText}>
            <h2>Our Story</h2>

            <p>
              CityCare Hospital was founded with a mission to make healthcare
              accessible, efficient, and patient-friendly. Our platform allows
              patients to easily book appointments with trusted doctors and
              receive timely reminders.
            </p>

            <p>
              We combine experienced medical professionals with modern
              technology to create a seamless healthcare experience for
              everyone.
            </p>
          </div>

        </div>

      </div>


      {/* FEATURES */}

      <div style={featureSection}>

        <h2 style={sectionTitle}>Why Choose Us</h2>

        <div style={featureContainer}>

          <FeatureCard
            icon="⚡"
            title="Easy Appointment Booking"
            text="Book doctor appointments quickly with our simple platform."
          />

          <FeatureCard
            icon="⏰"
            title="Automated Reminders"
            text="Receive reminders so you never miss your consultation."
          />

          <FeatureCard
            icon="👨‍⚕️"
            title="Expert Doctors"
            text="Highly qualified specialists across multiple fields."
          />

          <FeatureCard
            icon="🏥"
            title="Modern Facilities"
            text="Equipped with advanced medical infrastructure."
          />

        </div>

      </div>


      {/* MISSION & VISION */}

      <div style={missionSection}>

        <div style={missionCard}>
          <h2>Our Mission</h2>
          <p>
            To deliver reliable and accessible healthcare services by combining
            compassionate medical professionals with intelligent technology.
          </p>
        </div>

        <div style={missionCard}>
          <h2>Our Vision</h2>
          <p>
            To become a trusted digital healthcare platform that improves the
            patient experience through innovation and quality care.
          </p>
        </div>

      </div>


      {/* DOCTOR EXPERTISE */}

      <div style={doctorSection}>

        <h2 style={sectionTitle}>Our Expertise</h2>

        <div style={doctorContainer}>

          <ExpertiseCard title="Cardiology" />
          <ExpertiseCard title="Neurology" />
          <ExpertiseCard title="Orthopedics" />
          <ExpertiseCard title="Pediatrics" />

        </div>

      </div>

    </div>
  );
};


/* COMPONENTS */

const FeatureCard = ({ icon, title, text }) => {
  return (
    <div
      style={featureCard}
      onMouseEnter={(e) =>
        (e.currentTarget.style.transform = "translateY(-8px)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.transform = "translateY(0px)")
      }
    >
      <div style={iconStyle}>{icon}</div>
      <h3>{title}</h3>
      <p style={{ color: "#555" }}>{text}</p>
    </div>
  );
};

const ExpertiseCard = ({ title }) => {
  return (
    <div style={expertiseCard}>
      <h3>{title}</h3>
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
  padding: "80px 20px",
  textAlign: "center"
};

const heroTitle = {
  fontSize: "42px",
  marginBottom: "10px"
};

const heroSubtitle = {
  fontSize: "18px",
  opacity: 0.9
};

const section = {
  padding: "80px 20px"
};

const storyContainer = {
  display: "flex",
  gap: "40px",
  maxWidth: "1000px",
  margin: "auto",
  flexWrap: "wrap",
  alignItems: "center"
};

const storyImage = {
  width: "400px",
  borderRadius: "14px"
};

const storyText = {
  flex: 1,
  fontSize: "16px",
  color: "#444"
};

const featureSection = {
  padding: "80px 20px",
  textAlign: "center",
  background: "#f7fafc"
};

const sectionTitle = {
  fontSize: "32px",
  marginBottom: "40px"
};

const featureContainer = {
  display: "flex",
  justifyContent: "center",
  gap: "30px",
  flexWrap: "wrap"
};

const featureCard = {
  width: "230px",
  background: "white",
  padding: "25px",
  borderRadius: "14px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
  transition: "all 0.3s"
};

const iconStyle = {
  fontSize: "36px",
  marginBottom: "12px"
};

const missionSection = {
  display: "flex",
  justifyContent: "center",
  gap: "40px",
  padding: "80px 20px",
  flexWrap: "wrap"
};

const missionCard = {
  width: "420px",
  background: "white",
  padding: "30px",
  borderRadius: "16px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.08)"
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
  flexWrap: "wrap"
};

const expertiseCard = {
  width: "200px",
  padding: "30px",
  background: "white",
  borderRadius: "12px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.08)"
};

export default About;

