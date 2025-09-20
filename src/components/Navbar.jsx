import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Inline styles
  const navBarStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    backgroundColor: "#0B1A33",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  };

  const navBrandStyle = {
    color: "white",
    fontWeight: "bold",
    fontSize: "1.5rem",
    textDecoration: "none",
  };

  const navItemsStyle = {
    display: "flex",
    gap: "1.5rem",
    listStyle: "none",
    alignItems: "center",
  };

  const navItemLinkStyle = {
    color: "white",
    textDecoration: "none",
    fontWeight: "500",
    fontSize: "1rem",
    transition: "0.3s",
  };

  const navItemLinkHoverStyle = {
    borderBottom: "3px solid yellow",
  };

  const toggleButtonStyle = {
    background: "none",
    border: "none",
    color: "white",
    fontSize: "1.5rem",
    cursor: "pointer",
  };

  const mobileMenuStyle = {
    display: isOpen ? "flex" : "none",
    flexDirection: "column",
    gap: "1rem",
    marginTop: "1rem",
  };

  return (
    <div style={navBarStyle} data-aos="fade-down" data-aos-duration="1000">
      {/* Brand */}
      <a href="#home" style={navBrandStyle}>
        Kiran Khakare
      </a>

      {/* Desktop Menu */}
      <ul className="nav_desktop" style={{ ...navItemsStyle, display: window.innerWidth > 768 ? "flex" : "none" }}>
        {["home", "about", "skills", "project", "contact"].map((item) => (
          <li key={item}>
            <a
              href={`#${item}`}
              style={navItemLinkStyle}
              onMouseEnter={(e) => (e.target.style.borderBottom = "3px solid yellow")}
              onMouseLeave={(e) => (e.target.style.borderBottom = "none")}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          </li>
        ))}
      </ul>

      {/* Mobile Toggler */}
      <button style={{ ...toggleButtonStyle, display: window.innerWidth <= 768 ? "block" : "none" }} onClick={() => setIsOpen(!isOpen)}>
        &#9776;
      </button>

      {/* Mobile Menu */}
      <ul style={{ ...mobileMenuStyle, display: window.innerWidth <= 768 && isOpen ? "flex" : "none" }}>
        {["home", "about", "skills", "project", "contact"].map((item) => (
          <li key={item}>
            <a
              href={`#${item}`}
              style={navItemLinkStyle}
              onClick={() => setIsOpen(false)}
              onMouseEnter={(e) => (e.target.style.borderBottom = "3px solid yellow")}
              onMouseLeave={(e) => (e.target.style.borderBottom = "none")}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Navbar;
