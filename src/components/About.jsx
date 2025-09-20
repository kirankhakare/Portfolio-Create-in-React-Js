import React, { useState, useEffect } from "react";

const About = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const cardStyle = {
    background: "linear-gradient(135deg, #1f2937, #374151)",
    color: "#ffffff", // white text
    borderRadius: "15px",
    padding: isMobile ? "1.5rem" : "2rem",
    boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
  };

  const headingStyle = {
    fontWeight: "700",
    color: "#ffffff",
    textAlign: "center",
    marginBottom: "2rem",
    fontSize: isMobile ? "1.8rem" : "2rem",
  };

  const labelStyle = {
    color: "#fbbf24",
    fontWeight: "600",
    marginRight: "0.5rem",
  };

  const infoStyle = {
    fontSize: isMobile ? "0.9rem" : "1rem",
    marginBottom: "0.5rem",
  };

  const sectionTitleStyle = {
    color: "#fbbf24",
    fontWeight: "600",
    marginTop: "2rem",
    marginBottom: "1rem",
    fontSize: isMobile ? "1.2rem" : "1.5rem",
  };

  const textStyle = {
    fontSize: isMobile ? "0.9rem" : "1rem",
    lineHeight: "1.8",
    color: "#ffffff",
  };

  const rowStyle = {
    display: "flex",
    flexDirection: isMobile ? "column" : "row",
    flexWrap: "wrap",
    marginBottom: "1rem",
  };

  const colStyle = {
    flex: "1 1 50%",
    marginBottom: "0.5rem",
  };

  return (
    <div className="container mt-5">
      <h1 style={headingStyle}>About Me</h1>

      <div style={cardStyle} data-aos="flip-left" data-aos-duration="1000">
        {/* Personal Info Section */}
        <div style={rowStyle}>
          <div style={colStyle}>
            <span style={labelStyle}>Name:</span>
            <span style={infoStyle}>Kiran N Khakare</span>
          </div>
          <div style={colStyle}>
            <span style={labelStyle}>Email:</span>
            <span style={infoStyle}>kirankhakare111@gmail.com</span>
          </div>
          <div style={colStyle}>
            <span style={labelStyle}>Mobile:</span>
            <span style={infoStyle}>8767192113</span>
          </div>
          <div style={colStyle}>
            <span style={labelStyle}>Address:</span>
            <span style={infoStyle}>Warje, Pune, India</span>
          </div>
        </div>

        <hr style={{ borderColor: "#fbbf24" }} />

        {/* About Me Section */}
        <h4 style={sectionTitleStyle}>Professional Summary</h4>
        <p style={textStyle}>
          I am a Software Developer with hands-on experience in building
          full-stack web and mobile applications using React.js, React Native,
          Node.js (Express.js), MySQL, and MongoDB (MERN Stack). Currently
          working at DKAP, Pune, I have delivered responsive, scalable, and
          user-friendly solutions. I am passionate about creating efficient
          applications, solving complex problems, and continuously learning new
          technologies. I am open to full-time opportunities as a React /
          React Native Developer to contribute my skills and grow professionally.
        </p>
      </div>
    </div>
  );
};

export default About;
