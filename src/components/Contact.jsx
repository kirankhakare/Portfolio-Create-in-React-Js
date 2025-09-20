import React from "react";
import Swal from "sweetalert2";
import { CiLinkedin } from "react-icons/ci";
import { FaGithubSquare } from "react-icons/fa";

const Contact = () => {
  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "727d7ab6-6d12-4bad-8836-e6b99943f364");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: json,
    }).then((res) => res.json());

    if (res.success) {
      Swal.fire({
        title: "Success",
        text: "Message sent successfully!!!",
        icon: "success",
      });
      event.target.reset();
    }
  };

  // Inline Styles
  const containerStyle = {
    textAlign: "center",
    padding: "3rem 1rem",
    background: "linear-gradient(135deg, #111827, #1f2937)",
    color: "white",
  };

  const headingStyle = {
    fontSize: "2rem",
    fontWeight: "bold",
    marginBottom: "1.5rem",
    color: "#fbbf24",
  };

  const iconsContainer = {
    display: "flex",
    justifyContent: "center",
    gap: "1.5rem",
    marginBottom: "2rem",
  };

  const iconStyle = {
    fontSize: "3rem",
    color: "white",
    transition: "0.3s",
    cursor: "pointer",
  };

  const formSection = {
    maxWidth: "600px",
    margin: "0 auto",
    background: "#1f2937",
    padding: "2rem",
    borderRadius: "12px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
  };

  const inputBox = {
    marginBottom: "1.2rem",
    textAlign: "left",
  };

  const labelStyle = {
    display: "block",
    marginBottom: "0.4rem",
    fontWeight: "600",
    color: "#fbbf24",
  };

  const inputStyle = {
    width: "100%",
    padding: "0.8rem",
    borderRadius: "8px",
    border: "1px solid #fbbf24",
    outline: "none",
    background: "#111827",
    color: "white",
  };

  const textareaStyle = {
    ...inputStyle,
    minHeight: "120px",
    resize: "none",
  };

  const buttonStyle = {
    width: "100%",
    padding: "0.9rem",
    border: "none",
    borderRadius: "8px",
    background: "#fbbf24",
    color: "#111827",
    fontWeight: "700",
    fontSize: "1rem",
    cursor: "pointer",
    transition: "0.3s",
  };

  return (
    <>
      {/* Contact Heading + Social Icons */}
      <div style={containerStyle} id="contact">
        <h1 style={headingStyle}>Contact Me</h1>

        <div style={iconsContainer} data-aos="zoom-in-up" data-aos-duration="1000">
          <a
            href="https://www.linkedin.com/in/kiran-khakare-73862322a/"
            target="_blank"
            rel="noreferrer"
          >
            <CiLinkedin style={iconStyle} />
          </a>
          <a
            href="https://github.com/kirankhakare?tab=repositories"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithubSquare style={iconStyle} />
          </a>
        </div>
      </div>

      {/* Contact Form */}
      <section style={{ padding: "2rem" }} data-aos="zoom-in-up" data-aos-duration="1000">
        <form onSubmit={onSubmit} style={formSection}>
          <h2 style={{ textAlign: "center", color: "#fbbf24", marginBottom: "1.5rem" }}>
            Contact Form
          </h2>

          <div style={inputBox}>
            <label style={labelStyle}>Full Name</label>
            <input
              type="text"
              style={inputStyle}
              placeholder="Enter your name"
              name="name"
              required
            />
          </div>

          <div style={inputBox}>
            <label style={labelStyle}>Email Address</label>
            <input
              type="email"
              style={inputStyle}
              placeholder="Enter your email"
              name="email"
              required
            />
          </div>

          <div style={inputBox}>
            <label style={labelStyle}>Your Message</label>
            <textarea
              name="message"
              style={textareaStyle}
              placeholder="Enter your message"
              required
            />
          </div>

          <button type="submit" style={buttonStyle}>
            Send Message
          </button>
        </form>
      </section>
    </>
  );
};

export default Contact;
