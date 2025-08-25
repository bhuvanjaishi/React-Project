// src/Project/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  const linkStyle = {
    color: '#fff',
    textDecoration: 'none',
    padding: '8px 15px',
    transition: '0.3s',
  };

  const linkHover = {
    color: '#ff6600',
  };

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '10px 50px',
      backgroundColor: '#222',
      color: '#fff',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
    }}>
      {/* Logo / Brand Name */}
      <div style={{ fontSize: '1.9rem', fontWeight: 'bold', color: '#ff6600', paddingRight: '10px', }}>
        BhuOne Joshi
      </div>

      {/* Links */}
      <ul style={{
        listStyle: 'none',
        display: 'flex',
        gap: '20px',
        margin: 0,
        padding: 0,
        fontSize : '25px',
      }}>
        <li><Link to="/home" style={linkStyle}>Home</Link></li>
        <li><Link to="/about" style={linkStyle}>About</Link></li>
        <li><Link to="/services" style={linkStyle}>Services</Link></li>
        <li><Link to="/contact" style={linkStyle}>Contact</Link></li>
        <li><Link to="/project" style={linkStyle}>Projects</Link></li>
        
        <li><Link to="/resume" style={{
          ...linkStyle,
          backgroundColor: '#05cd08ff',
          borderRadius: '5px',
          fontWeight: 'bold',
        }}>Resume</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
