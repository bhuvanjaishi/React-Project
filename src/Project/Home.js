// src/Project/Home.js
import React from "react";
import { Link } from "react-router-dom";
import profilePic from "./Assets/bhuone.jpg"; // <-- yaha import gareko



function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section
        id="home"
        style={{
          textAlign: "center",
          padding: "120px 20px",
          background: "linear-gradient(135deg, #1e3c72, #2a5298)",
          color: "#fff",
        }}
      >
        <h1 style={{ fontSize: "3rem", marginBottom: "20px" }}>
          Hi, I'm <span style={{ color: "#ff6600" }}>BhuOne Joshi</span>
        </h1>
        <p style={{ fontSize: "1.2rem", marginBottom: "30px" }}>
          Passionate Web Developer crafting modern, responsive, and functional websites.
        </p>
        <Link
          to="/services"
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
          View My Services
        </Link>
      </section>

      {/* About Section with image and skills */}
      <section
        id="about"
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          padding: "80px 20px",
          maxWidth: "1000px",
          margin: "0 auto",
          gap: "40px",
        }}
      >
       <div style={{ flex: "1 1 300px" }}>
          <img
            src={profilePic}  // <-- import gareko local image yaha use
            alt="BhuOne Joshi"
            style={{ borderRadius: "50%", width: "100%", maxWidth: "300px" }}
          />
        </div>
        <div style={{ flex: "2 1 400px" }}>
          <h2 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>About Me</h2>
          <p style={{ fontSize: "1.1rem", lineHeight: "1.8" }}>
            I am BhuOne Joshi, a dedicated web developer focused on building modern, 
            responsive, and interactive web experiences. My goal is to craft websites 
            that are both beautiful and functional.
          </p>
          <h3 style={{ marginTop: "20px" }}>Skills:</h3>
          <ul style={{ fontSize: "1.1rem", lineHeight: "1.8" }}>
            <li>React, JavaScript, HTML5, CSS3</li>
            <li>Node.js & Express.js Backend</li>
            <li>Responsive & Mobile-first Design</li>
            <li>UI/UX Design & Web Animations</li>
          </ul>
          <Link
            to="/about"
            style={{
              marginTop: "20px",
              display: "inline-block",
              padding: "10px 20px",
              backgroundColor: "#ff6600",
              color: "#fff",
              borderRadius: "5px",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects-preview"
        style={{
          padding: "80px 20px",
          backgroundColor: "#f9f9f9",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "2.5rem", marginBottom: "40px" }}>My Projects</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
            maxWidth: "1000px",
            margin: "0 auto",
          }}
        >
          <div style={projectCard}>
            <h3>Portfolio Website</h3>
            <p>Personal portfolio to showcase my skills & projects.</p>
          </div>
          <div style={projectCard}>
            <h3>Travel Booking System</h3>
            <p>Book trips online & manage reservations efficiently.</p>
          </div>
          <div style={projectCard}>
            <h3>E-commerce ShopCenter</h3>
            <p>Modern shopping platform with cart & payment integration.</p>
          </div>
          <div style={projectCard}>
            <h3>Blog Platform</h3>
            <p>Create & manage blogs with React and Markdown support.</p>
          </div>
        </div>
        <Link
          to="/projects"
          style={{
            marginTop: "30px",
            display: "inline-block",
            padding: "12px 25px",
            backgroundColor: "#ff6600",
            color: "#fff",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          View All Projects
        </Link>
      </section>

      {/* Testimonials Section */}
      <section
        id="testimonials"
        style={{
          padding: "80px 20px",
          textAlign: "center",
          backgroundColor: "#e6f2ff",
        }}
      >
        <h2 style={{ fontSize: "2.5rem", marginBottom: "40px" }}>Testimonials</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
            maxWidth: "1000px",
            margin: "0 auto",
          }}
        >
          <div style={testimonialCard}>
            <p>"BhuOne built our company website. Very professional & responsive."</p>
            <h4>- Client A</h4>
          </div>
          <div style={testimonialCard}>
            <p>"Highly recommended! Creative and fast in delivering projects."</p>
            <h4>- Client B</h4>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact-preview"
        style={{
          padding: "80px 20px",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>Contact Me</h2>
        <p style={{ fontSize: "1.1rem" }}>📧 Email: <a href="mailto:bhuvan@example.com">bhuvan@example.com</a></p>
        <p style={{ fontSize: "1.1rem" }}>📞 Phone: +977 98XXXXXXXX</p>
        <Link
          to="/contact"
          style={{
            marginTop: "20px",
            display: "inline-block",
            padding: "10px 20px",
            backgroundColor: "#ff6600",
            color: "#fff",
            borderRadius: "5px",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          Get In Touch
        </Link>
      </section>
    </div>
  );
}

const projectCard = {
  background: "#fff",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  transition: "0.3s",
};

const testimonialCard = {
  background: "#fff",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  fontStyle: "italic",
};

export default Home;
