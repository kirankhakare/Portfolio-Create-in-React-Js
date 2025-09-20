import React from "react";
import experience from "./data/experience.json";

const Experience = () => {
  // Sort by id descending to get latest first
  const sortedExperience = [...experience].sort((a, b) => b.id - a.id);

  // Take only first two items
  const filteredExperience = sortedExperience.slice(0, 2);

  return (
    <div
      className="container"
      id="experience"
      style={{ padding: "4rem 2rem", textAlign: "center" }}
    >
      <h1 style={{ color: "white", marginBottom: "3rem" }}>EXPERIENCE</h1>
      {filteredExperience.map((data) => (
        <div
          key={data.id}
          style={{
            display: "flex",
            flexDirection: window.innerWidth <= 768 ? "column" : "row",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, #1f2937, #374151)",
            borderRadius: "15px",
            marginBottom: "2rem",
            padding: "1.5rem",
            boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
          }}
          data-aos="zoom-in"
          data-aos-duration="1000"
        >
          {/* Left - Image */}
          <div style={{ flex: "1 1 200px", marginBottom: "1rem" }}>
            <img
              src={`/assets/${data.imageSrc}`}
              alt={data.organisation}
              style={{
                width: "100%",
                maxWidth: "150px",
                borderRadius: "10px",
              }}
            />
          </div>

          {/* Right - Details */}
          <div
            style={{
              flex: "2 1 300px",
              textAlign: "left",
              color: "white",
              marginLeft: window.innerWidth <= 768 ? "0" : "1rem",
            }}
          >
            <h2 style={{ marginBottom: "0.5rem" }}>{data.role}</h2>
            <h4 style={{ marginBottom: "0.5rem" }}>
              <span style={{ color: "yellowgreen" }}>
                {data.startDate} {data.endDate}
              </span>{" "}
              - <span style={{ color: "yellow" }}>{data.location}</span>
            </h4>
            {data.experiences.slice(0, 2).map((exp, index) => (
              <h5 key={index} style={{ color: "yellow", marginBottom: "0.3rem" }}>
                {exp}
              </h5>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Experience;
