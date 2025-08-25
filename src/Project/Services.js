// src/Project/Services.js
import React from "react";

function Services() {
  return (
    <div>
      {/* Hero Section */}
      <section
        id="services-hero"
        style={{
          textAlign: "center",
          padding: "120px 20px",
          background: "linear-gradient(135deg, #1e3c72, #2a5298)",
          color: "#fff",
        }}
      >
        <h1 style={{ fontSize: "3rem", marginBottom: "20px" }}>My Services</h1>
        <p style={{ fontSize: "1.2rem", marginBottom: "30px" }}>
          I provide a variety of web development services to help businesses and individuals build modern, responsive, and functional websites.
        </p>
      </section>

      {/* Services Section */}
      <section
        id="services"
        style={{
          padding: "80px 20px",
          backgroundColor: "#f9f9f9",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "2.5rem", marginBottom: "50px" }}>What I Offer</h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          maxWidth: "1000px",
          margin: "0 auto",
        }}>
          <div style={serviceCard}>
            <h3>Web Development</h3>
            <p>Building responsive and interactive websites using React, HTML, CSS, and JavaScript.</p>
          </div>
          <div style={serviceCard}>
            <h3>UI/UX Design</h3>
            <p>Designing visually appealing and user-friendly interfaces for websites and applications.</p>
          </div>
          <div style={serviceCard}>
            <h3>E-commerce Solutions</h3>
            <p>Creating modern online stores with cart, payment integration, and responsive design.</p>
          </div>
          <div style={serviceCard}>
            <h3>Website Maintenance</h3>
            <p>Providing ongoing support, updates, and optimization to keep websites running smoothly.</p>
          </div>
          <div style={serviceCard}>
            <h3>Portfolio Websites</h3>
            <p>Developing personal and professional portfolio websites to showcase skills and projects.</p>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section
        id="services-cta"
        style={{
          textAlign: "center",
          padding: "80px 20px",
          background: "linear-gradient(135deg, #2a5298, #1e3c72)",
          color: "#fff",
        }}
      >
        <h2 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>Need a Website?</h2>
        <p style={{ fontSize: "1.2rem", marginBottom: "30px" }}>
          Let's build a modern website together. I can help turn your ideas into reality.
        </p>
        <a
          href="#contact"
          style={{
            padding: "12px 25px",
            backgroundColor: "#ff6600",
            color: "#fff",
            textDecoration: "none",
            borderRadius: "8px",
            fontWeight: "bold",
            transition: "0.3s",
          }}
        >
          Contact Me
        </a>
      </section>
    </div>
  );
}

const serviceCard = {
  backgroundColor: "#fff",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  transition: "0.3s",
};

export default Services;
