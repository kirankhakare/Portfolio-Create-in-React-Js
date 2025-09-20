import React, { useEffect, useRef, useState } from "react";
import pdf from "../pdf/Resume1423.pdf";
import hero from "./data/hero.json";
import Typed from "typed.js";

const Home = () => {
  const typedRef = useRef(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    if (!typedRef.current) return;

    const typed = new Typed(typedRef.current, {
      strings: [
        "Full Stack Developer",
        "React Developer",
        "React Native Developer",
      ],
      typeSpeed: 50,
      backSpeed: 50,
      loop: true,
    });

    return () => typed.destroy();
  }, []);

  // Responsive handler
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const homeStyle = {
    display: "flex",
    flexDirection: isMobile ? "column" : "row",
    justifyContent: "center",
    alignItems: "center",
    padding: "4rem 2rem",
    gap: "2rem",
  };

  const leftStyle = {
    backgroundColor: "#111",
    textAlign: "center",
    padding: "30px",
    borderRadius: "10px",
    border: "1px solid yellow",
    boxShadow: "0 0 20px rgba(255,255,0,0.5)",
    flex: "1 1 45%",
    maxWidth: "500px",
    minWidth: "280px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    margin: "auto",
  };

  const typedStyle = {
    minHeight: "2.5rem",
    fontSize: isMobile ? "1.5rem" : "1.8rem",
    color: "yellow",
    marginBottom: "1rem",
  };

  const rightStyle = {
    flex: "1 1 45%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    maxWidth: "500px",
    minWidth: "280px",
    margin: "auto",
    marginTop: isMobile ? "2rem" : "0",
  };

  const imgStyle = {
    width: "100%",
    maxWidth: "250px",
    height: "auto",
    border: "5px solid yellow",
    borderRadius: "100%",
    animation: "superman 3s infinite",
  };

  return (
    <section style={homeStyle} id="home">
      {/* Left Content */}
      <div style={leftStyle} data-aos="fade-up-right" data-aos-duration="1000">
        <h1 ref={typedRef} style={typedStyle}></h1>
        <a
          href={pdf}
          download="Resume1423.pdf"
          className="btn btn-outline-warning my-3"
        >
          Download Resume
        </a>
      </div>

      {/* Right Content */}
      <div style={rightStyle}>
        <div data-aos="fade-up-left" data-aos-duration="1000">
          <img style={imgStyle} src={`/assets/${hero.imgSrc}`} alt="hero" />
        </div>
      </div>
    </section>
  );
};

export default Home;
