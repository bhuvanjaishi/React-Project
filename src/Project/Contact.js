// src/Project/Contact.js
import React, { useState } from "react";
import { Link } from 'react-router-dom';

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your message has been sent.`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div>
      {/* Hero Section */}
      <section
        id="contact-hero"
        style={{
          textAlign: "center",
          padding: "120px 20px",
          background: "linear-gradient(135deg, #1e3c72, #2a5298)",
          color: "#fff",
        }}
      >
        <h1 style={{ fontSize: "3rem", marginBottom: "20px" }}>Contact Me</h1>
        <p style={{ fontSize: "1.2rem", marginBottom: "30px" }}>
          Feel free to reach out to me for projects, collaborations, or just to say hi!
        </p>
      </section>

      {/* Contact Info Section */}
      <section
        id="contact-info"
        style={{
          padding: "80px 20px",
          textAlign: "center",
          maxWidth: "800px",
          margin: "0 auto",
        }}
      >
        <h2 style={{ fontSize: "2.5rem", marginBottom: "40px" }}>Get In Touch</h2>
        <p style={{ fontSize: "1.1rem" }}>📧 Email: <a href="mailto:bhuvan@example.com">bhuvan@example.com</a></p>
        <p style={{ fontSize: "1.1rem" }}>📞 Phone: +977 98XXXXXXXX</p>
        <p style={{ fontSize: "1.1rem" }}>📍 Location: Kathmandu, Nepal</p>
      </section>

      {/* Contact Form Section */}
      <section
        id="contact-form"
        style={{
          padding: "50px 20px",
          backgroundColor: "#f9f9f9",
          maxWidth: "600px",
          margin: "0 auto",
          borderRadius: "10px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ fontSize: "2rem", marginBottom: "30px", textAlign: "center" }}>Send Me a Message</h2>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <input type="text"name="name"placeholder="Your Name"value={formData.name}onChange={handleChange}requiredstyle={inputStyle}
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            style={inputStyle}
          />
<textarea name="message"placeholder="Your Message"value={formData.message}onChange={handleChange}requiredrows="5"style={inputStyle}
          />
<button type="submit" style={buttonStyle}>Send Message</button>
        </form>
      </section>
    </div>
  );
}

const inputStyle = {
  padding: "12px 15px",
  borderRadius: "5px",
  border: "1px solid #ccc",
  fontSize: "1rem",
};

const buttonStyle = {
  padding: "12px 20px",
  backgroundColor: "#ff6600",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
  fontWeight: "bold",
  cursor: "pointer",
  transition: "0.3s",
};

export default Contact;
