// src/Project/About.js
import React from "react";

function About() {
  return (
    <div>
      {/* Hero Section */}
      <section
        id="about-hero"
        style={{
          textAlign: "center",
          padding: "120px 20px",
          background: "linear-gradient(135deg, #1e3c72, #2a5298)",
          color: "#fff",
        }}
      >
        <h1 style={{ fontSize: "3rem", marginBottom: "20px" }}>About Me</h1>
        <p style={{ fontSize: "1.2rem", marginBottom: "30px" }}>
          I am <span style={{ color: "#ff6600" }}>BhuOne Joshi</span>, a passionate web developer dedicated to building modern, responsive, and functional websites.
        </p>
      </section>

      {/* Personal Details Section */}
      <section
        id="personal-details"
        style={{
          padding: "80px 20px",
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        <h2 style={{ fontSize: "2.5rem", textAlign: "center", marginBottom: "40px" }}>Who I Am</h2>
        <p style={{ fontSize: "1.1rem", lineHeight: "1.8", textAlign: "center" }}>
          I started my journey as a web developer to create beautiful and functional websites. 
          I enjoy learning new technologies and applying them in real-world projects.
        </p>
        <p style={{ fontSize: "1.1rem", lineHeight: "1.8", textAlign: "center" }}>
          My focus is on React.js, modern JavaScript, and responsive design. 
          I also enjoy exploring UI/UX design principles to enhance user experience.
        </p>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        style={{
          padding: "80px 20px",
          backgroundColor: "#f9f9f9",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "2.5rem", marginBottom: "50px" }}>My Skills</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
            maxWidth: "1000px",
            margin: "0 auto",
          }}
        >
          <div style={skillCard}>
            <h3>React.js</h3>
            <p>Building dynamic single-page applications with modern React.</p>
          </div>
          <div style={skillCard}>
            <h3>HTML & CSS</h3>
            <p>Creating responsive layouts and visually appealing designs.</p>
          </div>
          <div style={skillCard}>
            <h3>JavaScript</h3>
            <p>Developing interactive features and functionality for websites.</p>
          </div>
          <div style={skillCard}>
            <h3>UI/UX Design</h3>
            <p>Designing intuitive and user-friendly interfaces.</p>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section
        id="cta"
        style={{
          textAlign: "center",
          padding: "80px 20px",
          background: "linear-gradient(135deg, #2a5298, #1e3c72)",
          color: "#fff",
        }}
      >
        <h2 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>Want to Work With Me?</h2>
        <p style={{ fontSize: "1.2rem", marginBottom: "30px" }}>
          I’m open to exciting projects and collaborations. Let’s build something amazing together!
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
          }}
        >
          Contact Me
        </a>
      </section>
    </div>
  );
}

const skillCard = {
  backgroundColor: "#fff",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  transition: "0.3s",
};

export default About;
