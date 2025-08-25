import React from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './Project/Navbar';
import Footer from './Project/Footer';
import Home from './Project/Home';
import About from './Project/About';
import Services from './Project/Services';
import Contact from './Project/Contact';
import Project from './Project/Project';
import Resume from './Project/Resume';





function App() {
  return (
    <Router>
      <Navbar />  {/* Navbar always visible */}

      {/* Routes for pages */}
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/project" element={<Project />} />
        <Route path="/resume" element={<Resume />} />


      </Routes>

      <Footer />  {/* Footer always visible */}
    </Router>
  );
}

export default App;
