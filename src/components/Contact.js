import React from "react";
import { Container, Box, Typography, Grid } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section
      id="contact"
      className="section-padding"
      style={{ minHeight: '60vh', display: 'flex', alignItems: 'center' }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h2"
          className="section-title text-gradient"
          style={{
            fontFamily: 'var(--font-sans)',
            fontWeight: 800,
            display: 'block',
            textTransform: 'uppercase',
            letterSpacing: '2px'
          }}
        >
          Get In Touch
        </Typography>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginTop: '4rem' }}
        >
          <div className="glass-panel" style={{ padding: '3rem 2rem', border: '1px solid rgba(0, 240, 255, 0.1)' }}>
            <Grid container spacing={4} justifyContent="center">
              <Grid item xs={12} sm={4} md={4}>
                <Box
                  display="flex"
                  flexDirection="column"
                  alignItems="center"
                  justifyContent="center"
                  height="100%"
                  sx={{
                    transition: 'transform 0.3s ease, filter 0.3s ease',
                    '&:hover': { transform: 'translateY(-10px)', filter: 'drop-shadow(0 0 10px rgba(0, 240, 255, 0.5))' }
                  }}
                >
                  <div style={{ 
                    backgroundColor: 'rgba(0, 240, 255, 0.1)', 
                    padding: '1rem', 
                    borderRadius: '50%',
                    marginBottom: '1rem',
                    border: '1px solid rgba(0, 240, 255, 0.3)'
                  }}>
                    <LocationOnIcon style={{ color: 'var(--accent-cyan)', fontSize: '2rem' }} />
                  </div>
                  <Typography variant="h6" style={{ fontFamily: 'var(--font-sans)', color: 'var(--text-primary)', fontWeight: 600, marginBottom: '0.5rem' }}>
                    Location
                  </Typography>
                  <Typography variant="body1" style={{ color: 'var(--text-secondary)' }}>
                    Kollam, Kerala, India
                  </Typography>
                </Box>
              </Grid>
              
              <Grid item xs={12} sm={4} md={4}>
                <Box
                  display="flex"
                  flexDirection="column"
                  alignItems="center"
                  justifyContent="center"
                  height="100%"
                  sx={{
                    transition: 'transform 0.3s ease, filter 0.3s ease',
                    '&:hover': { transform: 'translateY(-10px)', filter: 'drop-shadow(0 0 10px rgba(255, 0, 229, 0.5))' }
                  }}
                >
                  <div style={{ 
                    backgroundColor: 'rgba(255, 0, 229, 0.1)', 
                    padding: '1rem', 
                    borderRadius: '50%',
                    marginBottom: '1rem',
                    border: '1px solid rgba(255, 0, 229, 0.3)'
                  }}>
                    <EmailIcon style={{ color: 'var(--accent-magenta)', fontSize: '2rem' }} />
                  </div>
                  <Typography variant="h6" style={{ fontFamily: 'var(--font-sans)', color: 'var(--text-primary)', fontWeight: 600, marginBottom: '0.5rem' }}>
                    Email
                  </Typography>
                  <Typography variant="body1" style={{ color: 'var(--text-secondary)' }}>
                    <a href="mailto:anandhumathira1998@gmail.com" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.3s, text-shadow 0.3s' }} onMouseOver={(e) => { e.target.style.color = 'var(--accent-magenta)'; e.target.style.textShadow = '0 0 8px rgba(255, 0, 229, 0.6)'; }} onMouseOut={(e) => { e.target.style.color = 'inherit'; e.target.style.textShadow = 'none'; }}>
                      anandhumathira1998@gmail.com
                    </a>
                  </Typography>
                </Box>
              </Grid>
              
              <Grid item xs={12} sm={4} md={4}>
                <Box
                  display="flex"
                  flexDirection="column"
                  alignItems="center"
                  justifyContent="center"
                  height="100%"
                  sx={{
                    transition: 'transform 0.3s ease, filter 0.3s ease',
                    '&:hover': { transform: 'translateY(-10px)', filter: 'drop-shadow(0 0 10px rgba(112, 0, 255, 0.5))' }
                  }}
                >
                  <div style={{ 
                    backgroundColor: 'rgba(112, 0, 255, 0.1)', 
                    padding: '1rem', 
                    borderRadius: '50%',
                    marginBottom: '1rem',
                    border: '1px solid rgba(112, 0, 255, 0.3)'
                  }}>
                    <PhoneIcon style={{ color: 'var(--accent-purple)', fontSize: '2rem' }} />
                  </div>
                  <Typography variant="h6" style={{ fontFamily: 'var(--font-sans)', color: 'var(--text-primary)', fontWeight: 600, marginBottom: '0.5rem' }}>
                    Phone
                  </Typography>
                  <Typography variant="body1" style={{ color: 'var(--text-secondary)' }}>
                    <a href="tel:+918138877620" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.3s, text-shadow 0.3s' }} onMouseOver={(e) => { e.target.style.color = 'var(--accent-purple)'; e.target.style.textShadow = '0 0 8px rgba(112, 0, 255, 0.6)'; }} onMouseOut={(e) => { e.target.style.color = 'inherit'; e.target.style.textShadow = 'none'; }}>
                      +91 8138877620
                    </a>
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default Contact;
