
import { useState } from "react";

const faqData = [
  {
    question: "How do I book an appointment?",
    answer:
      "Create an account, log in to your dashboard, choose your doctor or specialization, select a date, and confirm the appointment."
  },
  {
    question: "Will I receive appointment reminders?",
    answer:
      "Yes. Our system automatically sends reminders to both patients and doctors before the scheduled appointment."
  },
  {
    question: "Can I cancel my appointment?",
    answer:
      "Yes. You can cancel appointments directly from your patient dashboard before the scheduled consultation."
  },
  {
    question: "How are doctors assigned?",
    answer:
      "Doctors can view pending appointment requests and accept them based on availability and specialization."
  },
  {
    question: "Is my medical information secure?",
    answer:
      "Yes. We use secure authentication and encrypted communication to protect all patient information."
  },
  {
    question: "What should I do if I miss an appointment?",
    answer:
      "You can simply book another appointment through your dashboard anytime."
  }
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [search, setSearch] = useState("");

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const filteredFaq = faqData.filter((faq) =>
    faq.question.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={pageStyle}>

      {/* HERO */}

      <div style={heroSection}>
        <h1 style={heroTitle}>Frequently Asked Questions</h1>
        <p style={heroSubtitle}>
          Find quick answers to common questions about our hospital platform
        </p>

        <input
          type="text"
          placeholder="Search a question..."
          style={searchBar}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>


      {/* FAQ LIST */}

      <div style={faqContainer}>
        {filteredFaq.map((faq, index) => (
          <div
            key={index}
            style={faqCard}
            onClick={() => toggleFAQ(index)}
          >

            <div style={questionRow}>
              <h3 style={question}>{faq.question}</h3>
              <span style={icon}>
                {openIndex === index ? "−" : "+"}
              </span>
            </div>

            {openIndex === index && (
              <p style={answer}>{faq.answer}</p>
            )}

          </div>
        ))}
      </div>

    </div>
  );
};


/* STYLES */

const pageStyle = {
  fontFamily: "Arial, sans-serif",
  background: "linear-gradient(180deg,#ffffff,#f1f5f9)",
  minHeight: "100vh"
};

const heroSection = {
  textAlign: "center",
  padding: "80px 20px",
  background: "#0E7490",
  color: "white"
};

const heroTitle = {
  fontSize: "40px",
  marginBottom: "10px"
};

const heroSubtitle = {
  opacity: 0.9,
  marginBottom: "30px"
};

const searchBar = {
  width: "300px",
  padding: "12px",
  borderRadius: "8px",
  border: "none",
  outline: "none",
  fontSize: "15px"
};

const faqContainer = {
  maxWidth: "800px",
  margin: "60px auto",
  padding: "0 20px"
};

const faqCard = {
  background: "white",
  padding: "20px",
  marginBottom: "15px",
  borderRadius: "12px",
  boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
  cursor: "pointer",
  transition: "all 0.3s"
};

const questionRow = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
};

const question = {
  fontSize: "18px",
  margin: 0
};

const icon = {
  fontSize: "24px",
  color: "#0E7490"
};

const answer = {
  marginTop: "15px",
  color: "#555",
  lineHeight: "1.6"
};

export default Faq;

