// src/Project/Project.js
import React from "react";
import { Link } from "react-router-dom";

function Project() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "A personal portfolio showcasing my skills and projects.",
      link: "#",
    },
    {
      title: "Travel Booking System",
      description: "Online system to book trips and manage reservations.",
      link: "#",
    },
    {
      title: "E-commerce ShopCenter",
      description: "Modern shopping platform with cart & payment integration.",
      link: "#",
    },
    {
      title: "Blog Website",
      description: "A responsive blog platform to share articles and tutorials.",
      link: "#",
    },
    {
      title: "Weather App",
      description: "Shows weather forecast using OpenWeatherMap API.",
      link: "#",
    },
    {
      title: "Task Manager App",
      description: "Manage daily tasks with reminders and deadlines.",
      link: "#",
    },
    {
      title: "Recipe Finder",
      description: "Search for recipes and view detailed cooking instructions.",
      link: "#",
    },
    {
      title: "Chat Application",
      description: "Real-time chat application using WebSockets.",
      link: "#",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section
        id="projects-hero"
        style={{
          textAlign: "center",
          padding: "120px 20px",
          background: "linear-gradient(135deg, #1e3c72, #2a5298)",
          color: "#fff",
        }}
      >
        <h1 style={{ fontSize: "3rem", marginBottom: "20px" }}>My Projects</h1>
        <p style={{ fontSize: "1.2rem", marginBottom: "30px" }}>
          Here are some of the projects I have worked on. Click to learn more.
        </p>
      </section>

      {/* Projects Grid */}
      <section
        id="projects-grid"
        style={{
          padding: "80px 20px",
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "30px",
        }}
      >
        {projects.map((project, index) => (
          <div key={index} style={projectCard}>
            <h3 style={{ fontSize: "1.5rem", marginBottom: "15px" }}>{project.title}</h3>
            <p style={{ fontSize: "1rem", lineHeight: "1.6" }}>{project.description}</p>
            <a
              href={project.link}
              style={{
                marginTop: "15px",
                display: "inline-block",
                padding: "10px 20px",
                backgroundColor: "#ff6600",
                color: "#fff",
                textDecoration: "none",
                borderRadius: "5px",
                fontWeight: "bold",
                transition: "0.3s",
              }}
            >
              View Project
            </a>
          </div>
        ))}
      </section>
    </div>
  );
}

const projectCard = {
  backgroundColor: "#fff",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  textAlign: "center",
  transition: "0.3s",
};

export default Project;
