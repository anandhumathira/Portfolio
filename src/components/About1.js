import React from "react";
import {
  Container,
  Grid,
  Typography,
  useMediaQuery,
  useTheme,
  Box
} from "@mui/material";

const About = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <section
      id="about"
      className="section-padding"
      style={{ minHeight: "80vh", display: 'flex', alignItems: 'center' }}
    >
      <Container>
        <Typography 
          variant="h2" 
          className="section-title"
          style={{ 
            fontFamily: 'var(--font-sans)', 
            color: 'var(--text-primary)',
            fontWeight: 800,
            display: 'block'
          }}
        >
          About Me
        </Typography>
        
        <div className="glass-panel" style={{ padding: isMobile ? '2rem 1rem' : '4rem', marginTop: '3rem' }}>
          <Grid container justifyContent="center" alignItems="center" spacing={6}>
            {/* Image Column */}
            <Grid
              item
              xs={12}
              md={5}
              style={{ display: "flex", justifyContent: "center" }}
            >
              <div style={{ position: 'relative' }}>
                <div 
                  style={{
                    position: 'absolute',
                    top: '20px',
                    left: '-20px',
                    width: '100%',
                    height: '100%',
                    border: '2px dashed var(--accent-cyan)',
                    borderRadius: '20px',
                    zIndex: 0,
                    boxShadow: '0 0 15px rgba(0, 240, 255, 0.3)'
                  }}
                />
                <img
                  src="./about2.jpg"
                  alt="About me"
                  loading="lazy"
                  className="img-fluid"
                  style={{
                    borderRadius: "20px",
                    maxWidth: "100%",
                    height: "auto",
                    objectFit: "cover",
                    position: 'relative',
                    zIndex: 1,
                    boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                    transition: "transform 0.5s ease-in-out, filter 0.5s ease",
                    filter: "contrast(110%) hue-rotate(15deg)"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.filter = "contrast(120%) hue-rotate(0deg)";
                    e.currentTarget.style.transform = "translateY(-5px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.filter = "contrast(110%) hue-rotate(15deg)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                />
              </div>
            </Grid>

            {/* Content Column */}
            <Grid
              item
              xs={12}
              md={7}
            >
              <Box>
                <Typography
                  variant="h5"
                  className="text-gradient"
                  gutterBottom
                  style={{ 
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 700,
                    marginBottom: '1.5rem',
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                  }}
                >
                  Passionate Developer & Problem Solver
                </Typography>
                <Typography
                  variant="body1"
                  style={{ 
                    marginBottom: "1.5rem", 
                    fontFamily: 'var(--font-sans)',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.8,
                    fontSize: '1.1rem'
                  }}
                >
                  Hello! I'm Anandhu S, a passionate developer based in India. I
                  have a strong foundation in front-end and MERN stack development.
                  I specialize in creating beautiful, responsive, and user-centric web applications.
                </Typography>
                <Typography 
                  variant="body1" 
                  style={{ 
                    fontFamily: 'var(--font-sans)',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.8,
                    fontSize: '1.1rem',
                    marginBottom: '2rem'
                  }}
                >
                  I enjoy solving complex problems and turning ideas into reality through clean, 
                  efficient code. Currently, I am seeking new opportunities to further
                  enhance my skills and contribute to innovative projects that make an impact.
                </Typography>
                
                <Grid container spacing={2}>
                  <Grid item xs={6} sm={4}>
                    <Typography style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Location</Typography>
                    <Typography style={{ color: 'var(--accent-magenta)' }}>Kerala, India</Typography>
                  </Grid>
                  <Grid item xs={6} sm={4}>
                    <Typography style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Experience</Typography>
                    <Typography style={{ color: 'var(--accent-magenta)' }}>1+ Years</Typography>
                  </Grid>
                  <Grid item xs={6} sm={4}>
                    <Typography style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Email</Typography>
                    <Typography style={{ color: 'var(--accent-magenta)', wordBreak: 'break-all' }}>anandhumathira1998@gmail.com</Typography>
                  </Grid>
                </Grid>
              </Box>
            </Grid>
          </Grid>
        </div>
      </Container>
    </section>
  );
};

export default About;
