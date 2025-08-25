// src/Project/Resume.js
import React from "react";

function Resume() {
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "50px 20px" }}>
      {/* Hero Section */}
      <section
        style={{
          textAlign: "center",
          padding: "80px 20px",
          background: "linear-gradient(135deg, #1e3c72, #2a5298)",
          color: "#fff",
          borderRadius: "10px",
        }}
      >
        <h1 style={{ fontSize: "3rem", marginBottom: "20px" }}>My Resume</h1>
        <p style={{ fontSize: "1.2rem" }}>
          Here you can find my education, skills, and work experience.
        </p>
      </section>

      {/* Education Section */}
      <section style={{ marginTop: "50px" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "20px" }}>Education</h2>
        <ul>
          <li>
            <strong>Bachelor in Computer Applications (BCA)</strong> - Tribhuvan University, Nepal
          </li>
          <li>
            <strong>Intermediate in Science</strong> - XYZ College, Nepal
          </li>
        </ul>
      </section>

      {/* Skills Section */}
      <section style={{ marginTop: "50px" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "20px" }}>Skills</h2>
        <ul style={{ display: "flex", flexWrap: "wrap", gap: "10px", listStyle: "none", padding: 0 }}>
          <li style={skillStyle}>HTML</li>
          <li style={skillStyle}>CSS</li>
          <li style={skillStyle}>JavaScript</li>
          <li style={skillStyle}>React.js</li>
          <li style={skillStyle}>Node.js</li>
          <li style={skillStyle}>PHP & MySQL</li>
          <li style={skillStyle}>Git & GitHub</li>
        </ul>
      </section>

      {/* Work Experience Section */}
      <section style={{ marginTop: "50px" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "20px" }}>Work Experience</h2>
        <ul>
          <li>
            <strong>Web Developer Intern</strong> - ABC Company (2023)
            <p>Worked on frontend projects using React.js and integrated REST APIs.</p>
          </li>
          <li>
            <strong>Freelance Developer</strong> - Self (2022-2023)
            <p>Built portfolio websites and small e-commerce platforms for clients.</p>
          </li>
        </ul>
      </section>

      {/* Download Resume Button */}
      <section style={{ textAlign: "center", marginTop: "50px" }}>
        <a
          href="/path/to/Resume.pdf" // Replace with actual file path
          download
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
          Download Resume
        </a>
      </section>
    </div>
  );
}

const skillStyle = {
  backgroundColor: "#f0f0f0",
  padding: "8px 15px",
  borderRadius: "20px",
  fontWeight: "bold",
};

export default Resume;
