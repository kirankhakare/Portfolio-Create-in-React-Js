import React from "react";

const Footer = () => {
  const footerStyle = {
    background: "linear-gradient(135deg, #111827, #1f2937)",
    color: "white",
    padding: "2rem 1rem",
    marginTop: "2rem",
    textAlign: "center",
  };

  const footerCard = {
    background: "#1f2937",
    border: "1px solid #fbbf24",
    borderRadius: "12px",
    padding: "1.5rem",
    marginBottom: "1.5rem",
    boxShadow: "0 4px 15px rgba(0,0,0,0.4)",
  };

  const headingStyle = {
    color: "#fbbf24",
    fontWeight: "bold",
    marginBottom: "1rem",
  };

  const linkStyle = {
    color: "#fbbf24",
    textDecoration: "none",
    marginLeft: "5px",
  };

  const socialIcons = {
    display: "flex",
    justifyContent: "center",
    gap: "1.5rem",
    marginTop: "1rem",
    flexWrap: "wrap",
  };

  const iconLink = {
    color: "white",
    fontSize: "1.2rem",
    textDecoration: "none",
    transition: "0.3s",
  };

  const footerBottom = {
    marginTop: "1.5rem",
    borderTop: "1px solid #fbbf24",
    paddingTop: "1rem",
    fontSize: "0.9rem",
    color: "#d1d5db",
  };

  return (
    <footer style={footerStyle} data-aos="zoom-in" data-aos-duration="1000">
      <div className="container">
        <div style={footerCard}>
          <h5 style={headingStyle}>Contact</h5>
          <p>
            <i className="fas fa-envelope"></i> Email:
            <a
              href="mailto:kirankhakare111@gmail.com"
              style={linkStyle}
              target="_blank"
              rel="noreferrer"
            >
              kirankhakare111@gmail.com
            </a>
          </p>
          <p>
            <i className="fas fa-phone-alt"></i> Phone:{" "}
            <span style={{ color: "#fbbf24" }}>8767192113</span>
          </p>
          <p>
            <i className="fas fa-map-marker-alt"></i> Location: Warje, Pune, India
          </p>
        </div>

        <div style={footerCard}>
          <h4 style={headingStyle}>Follow Me</h4>
          <div style={socialIcons}>
            <a
              href="https://www.linkedin.com/in/kiran-khakare-73862322a/"
              target="_blank"
              rel="noreferrer"
              style={iconLink}
            >
              <i className="fab fa-linkedin"></i> LinkedIn
            </a>
            <a
              href="https://github.com/KiranKhakare"
              target="_blank"
              rel="noreferrer"
              style={iconLink}
            >
              <i className="fab fa-github"></i> GitHub
            </a>
          </div>
        </div>

        <div style={footerBottom}>
          <p>&copy; 2025 Kiran N Khakare. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
