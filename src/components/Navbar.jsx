
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const headerStyle = {
    background: "#ffffff",
    borderBottom: "1px solid #eee",
    position: "sticky",
    top: 0,
    zIndex: 1000,
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
  };

  const navWrapper = {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "15px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  };

  const logoStyle = {
    fontWeight: "bold",
    fontSize: "22px",
    color: "#0E7490"
  };

  const navLinks = {
    display: isMobile ? (menuOpen ? "flex" : "none") : "flex",
    flexDirection: isMobile ? "column" : "row",
    gap: "25px",
    position: isMobile ? "absolute" : "static",
    top: "65px",
    left: 0,
    width: isMobile ? "100%" : "auto",
    background: isMobile ? "#ffffff" : "transparent",
    padding: isMobile ? "25px" : 0,
    boxShadow: isMobile ? "0 6px 20px rgba(0,0,0,0.08)" : "none",
    alignItems: isMobile ? "flex-start" : "center"
  };

  const linkStyle = {
    textDecoration: "none",
    color: "#333",
    fontWeight: "500",
    transition: "color 0.3s"
  };

  const callStyle = {
    background: "#0E7490",
    color: "white",
    padding: "8px 16px",
    borderRadius: "20px",
    fontSize: "14px",
    fontWeight: "500"
  };

  const menuIcon = {
    cursor: "pointer",
    fontSize: "22px"
  };

  return (
    <div style={headerStyle}>
      <div style={navWrapper}>

        <div style={logoStyle}>
          CityCare
        </div>

        {isMobile && (
          <div
            onClick={() => setMenuOpen(!menuOpen)}
            style={menuIcon}
          >
            ☰
          </div>
        )}

        <div style={navLinks}>
          <Link to="/" style={linkStyle}>Home</Link>
          <Link to="/about" style={linkStyle}>About</Link>
          <Link to="/treatments" style={linkStyle}>Treatments</Link>
          <Link to="/faqs" style={linkStyle}>FAQs</Link>
          <Link to="/profile" style={linkStyle}>Profile</Link>

          <div style={callStyle}>
            CALL NOW : +91 9940517232
          </div>
        </div>

      </div>
    </div>
  );
};

export default Navbar;

