import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { Typography, Grow } from "@mui/material";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";

const headings = [
  "Full Stack Developer",
  "Front-End Developer",
  "MERN Stack Developer",
  "Back-End Developer",
];

const Home = () => {
  const [currentHeadingIndex, setCurrentHeadingIndex] = useState(0);
  const [showingHeading, setShowingHeading] = useState(true);
  const [currentVisibleChars, setCurrentVisibleChars] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768); 

  useEffect(() => {
    const interval = setInterval(() => {
      setShowingHeading(false); 

      setTimeout(() => {
        setCurrentHeadingIndex(
          (prevIndex) => (prevIndex + 1) % headings.length
        ); // Cycle through headings
        setShowingHeading(true); // Start showing the next heading
        setCurrentVisibleChars(0); // Reset visible characters count
      }, 100); 
    }, 4000); 

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let timeout;
    if (showingHeading) {
      timeout = setTimeout(() => {
        setCurrentVisibleChars((prevChars) => prevChars + 1);
      }, 100); 
    } else {
      timeout = setTimeout(() => {
        setCurrentVisibleChars((prevChars) => prevChars - 1);
      }, 50); 
    }

    return () => clearTimeout(timeout);
  }, [showingHeading, currentVisibleChars]);

  const visibleHeading = headings[currentHeadingIndex].slice(
    0,
    currentVisibleChars
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section id="home" className="section-padding" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div className="container-fluid animate-fade-in">
        <div className="row align-items-center">
          <div
            className="col-md-6 order-md-1 order-2 text-md-start text-center px-md-5"
            style={{
              marginTop: isMobile ? "2rem" : "0",
            }}
          >
            <Grow in={true} timeout={800}>
              <div>
                <Typography
                  variant="h2"
                  component="h1"
                  className="text-gradient"
                  style={{ 
                    fontFamily: 'var(--font-sans)', 
                    fontWeight: 700,
                    minHeight: "1.2em",
                    marginBottom: '1rem',
                    display: 'inline-block'
                  }}
                >
                  {visibleHeading}<span style={{ color: 'var(--accent-cyan)' }}>|</span>
                </Typography>
                <Typography
                  variant="h5"
                  className="text-muted-custom"
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 400,
                    lineHeight: 1.6,
                    marginBottom: '2rem'
                  }}
                >
                  Hello! I'm <strong style={{ color: 'var(--text-primary)', fontWeight: 700 }}>Anandhu S</strong>, a Developer based in India building high-performance tech solutions.
                </Typography>
                
                <div style={{ marginBottom: "2.5rem", display: 'flex', gap: '20px', justifyContent: isMobile ? 'center' : 'flex-start' }}>
                  <a
                    href="https://github.com/anandhumathira"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan"
                    style={{ transition: 'all 0.3s', textShadow: '0 0 5px rgba(0, 240, 255, 0.5)' }}
                    onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.color = '#fff'; }}
                    onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.color = 'var(--accent-cyan)'; }}
                  >
                    <FontAwesomeIcon icon={faGithub} size="2x" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/anandhu-s-330420200/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan"
                    style={{ transition: 'all 0.3s', textShadow: '0 0 5px rgba(0, 240, 255, 0.5)' }}
                    onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.color = '#fff'; }}
                    onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.color = 'var(--accent-cyan)'; }}
                  >
                    <FontAwesomeIcon icon={faLinkedin} size="2x" />
                  </a>
                  <a
                    href="mailto:anandhumathira1998@gmail.com"
                    className="text-cyan"
                    style={{ transition: 'all 0.3s', textShadow: '0 0 5px rgba(0, 240, 255, 0.5)' }}
                    onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.color = '#fff'; }}
                    onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.color = 'var(--accent-cyan)'; }}
                  >
                    <FontAwesomeIcon icon={faEnvelope} size="2x" />
                  </a>
                </div>
                
                <div>
                  <a
                    href="./ANANDHU S.pdf"
                    download
                    className="btn-tech-filled"
                    style={{ textDecoration: 'none', display: 'inline-block' }}
                  >
                    Download CV
                  </a>
                </div>
              </div>
            </Grow>
          </div>
          <div
            className="col-md-6 order-md-2 order-1"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div style={{ position: 'relative' }}>
              <div 
                style={{ 
                  position: 'absolute',
                  top: '-15px',
                  left: '-15px',
                  right: '15px',
                  bottom: '15px',
                  border: '2px dashed var(--accent-magenta)',
                  borderRadius: '12px',
                  boxShadow: '0 0 20px rgba(255, 0, 229, 0.4)',
                  zIndex: 0,
                  animation: 'pulse 3s infinite'
                }}
              />
              <img
                src="./123.png"
                className="img-fluid"
                alt="Anandhu S"
                style={{
                  borderRadius: "12px",
                  width: isMobile ? "250px" : "350px",
                  height: isMobile ? "250px" : "350px",
                  objectFit: "cover",
                  boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
                  position: 'relative',
                  zIndex: 1,
                  filter: 'contrast(120%)'
                }}
              />
            </div>
          </div>
        </div>
      </div>
      <style>
        {`
          @keyframes pulse {
            0% { box-shadow: 0 0 10px rgba(255, 0, 229, 0.2); }
            50% { box-shadow: 0 0 25px rgba(255, 0, 229, 0.6); }
            100% { box-shadow: 0 0 10px rgba(255, 0, 229, 0.2); }
          }
        `}
      </style>
    </section>
  );
};

export default Home;
