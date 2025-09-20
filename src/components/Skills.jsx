import React, { useState, useEffect } from "react";
import skills from "./data/skills.json";

const Skills = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Container styles
  const containerStyle = {
    padding: "4rem 2rem",
    textAlign: "center",
    color: "white",
  };

  const headingStyle = {
    marginBottom: "3rem",
    fontSize: isMobile ? "2rem" : "2.5rem",
    fontWeight: "700",
  };

  // Flex container for skill items
  const itemsContainerStyle = {
    display: "grid",
    gap: "2rem",
    gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
    justifyItems: "center",
    alignItems: "center",
  };

  const itemStyle = {
    background: "linear-gradient(135deg, #1f2937, #374151)",
    borderRadius: "15px",
    padding: "1.5rem",
    width: "100%",
    maxWidth: "180px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
    textAlign: "center",
    transition: "transform 0.3s",
    cursor: "pointer",
  };

  const imgStyle = {
    width: "60px",
    height: "60px",
    objectFit: "contain",
    marginBottom: "1rem",
  };

  const titleStyle = {
    fontSize: "1rem",
    fontWeight: "600",
    color: "white",
  };

  return (
    <div className="container skills" id="skills" style={containerStyle}>
      <h1 style={headingStyle}>SKILLS</h1>
      <div className="items" style={itemsContainerStyle}>
        {skills.map((data) => (
          <div
            className="item"
            key={data.id}
            style={itemStyle}
            data-aos="flip-left"
            data-aos-duration="1000"
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <img style={imgStyle} src={`/assets/${data.imageSrc}`} alt={data.title} />
            <h3 style={titleStyle}>{data.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
