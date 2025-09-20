import React, { useState, useEffect } from "react";
import project from "./data/projects.json";

const Projects = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Determine column count based on device width
  const getColumns = () => {
    if (windowWidth <= 768) return 1; // Mobile
    if (windowWidth <= 1024) return 2; // Tablet
    return 3; // Laptop/Desktop
  };

  const containerStyle = {
    padding: "4rem 2rem",
    textAlign: "center",
    color: "white",
  };

  const headingStyle = {
    fontSize: windowWidth <= 768 ? "2rem" : "2.5rem",
    fontWeight: "700",
    marginBottom: "3rem",
  };

  const projectsGridStyle = {
    display: "grid",
    gridTemplateColumns: `repeat(${getColumns()}, 1fr)`,
    gap: "2rem",
    justifyItems: "center",
  };

  const cardStyle = {
    background: "#111",
    color: "white",
    border: "1px solid yellow",
    borderRadius: "15px",
    width: "100%",
    maxWidth: "300px",
    boxShadow: "5px 5px 15px rgba(255, 255, 0, 0.3)",
    transition: "transform 0.3s",
  };

  const imgStyle = {
    width: "100%",
    height: windowWidth <= 768 ? "180px" : "200px",
    objectFit: "cover",
    border: "2px solid yellow",
    borderRadius: "10px",
    marginBottom: "1rem",
  };

  const titleStyle = {
    fontSize: "1.2rem",
    fontWeight: "600",
    marginBottom: "0.5rem",
  };

  const descStyle = {
    fontSize: "0.9rem",
    marginBottom: "1rem",
  };

  const buttonStyle = {
    padding: "0.5rem 1rem",
    margin: "0.3rem",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
    border: "none",
  };

  const demoBtnStyle = {
    ...buttonStyle,
    backgroundColor: "#0d6efd",
    color: "white",
  };

  const codeBtnStyle = {
    ...buttonStyle,
    backgroundColor: "#ffc107",
    color: "black",
  };

  return (
    <div style={containerStyle} id="projects">
      <h1 style={headingStyle}>PROJECTS</h1>
      <div style={projectsGridStyle}>
        {project.map((data) => (
          <div
            key={data.id}
            style={cardStyle}
            data-aos="flip-right"
            data-aos-duration="1000"
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <div style={{ padding: "1rem", textAlign: "center" }}>
              <img style={imgStyle} src={`/assets/${data.imageSrc}`} alt={data.title} />
            </div>
            <div style={{ padding: "1rem", textAlign: "center" }}>
              <h5 style={titleStyle}>{data.title}</h5>
              <p style={descStyle}>{data.description}</p>
              {/* <a href={data.demo} style={demoBtnStyle}>
                Demo
              </a> */}
              <a href={data.source} style={codeBtnStyle}>
                GitHub Repo..
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
