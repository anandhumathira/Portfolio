import React, { useEffect } from "react";
import { Grid, Typography, useMediaQuery, useTheme, Container } from "@mui/material";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

const skills = [
  { name: "React", image: "./react.svg" }, 
  { name: "React Native", image: "./react-native.svg" }, 
  { name: "Next.js", image: "./nextjs.svg" }, 
  { name: "Express", image: "./Express.svg" }, 
  { name: "Node.js", image: "./nodejs.svg" }, 
  { name: "MongoDB", image: "./mongodb.svg" }, 
  { name: "npm", image: "./npm.svg" }, 
  { name: "React Bootstrap", image: "./React Bootstrap.svg" }, 
  { name: "Python", image: "./python.svg" }, 
  { name: "MySQL", image: "./mysql.svg" }, 
  { name: "Bootstrap", image: "./bootstrap.svg" }, 
  { name: "JavaScript", image: "./javascript.svg" }, 
  { name: "CSS", image: "./css3.svg" }, 
  { name: "HTML", image: "./html5.svg" }, 
];

const Skill = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.1 });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [controls, inView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section id="skill" className="section-padding" style={{ minHeight: "80vh" }}>
      <Container>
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
          Tech Stack
        </Typography>
        
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          style={{ marginTop: '4rem' }}
        >
          <Grid container spacing={4} justifyContent="center">
            {skills.map((skill, index) => (
              <Grid item xs={6} sm={4} md={3} lg={2} key={index}>
                <motion.div variants={itemVariants}>
                  <div 
                    className="glass-panel" 
                    style={{ 
                      padding: "2rem 1rem", 
                      textAlign: "center",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      height: "100%",
                      transition: "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
                      cursor: "pointer",
                      border: '1px solid rgba(0, 240, 255, 0.1)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-10px)";
                      e.currentTarget.style.boxShadow = "0 15px 35px rgba(0, 240, 255, 0.2), inset 0 0 15px rgba(0, 240, 255, 0.2)";
                      e.currentTarget.style.borderColor = "var(--accent-cyan)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "0 8px 32px 0 rgba(0, 0, 0, 0.5), inset 0 0 20px rgba(112, 0, 255, 0.1)";
                      e.currentTarget.style.borderColor = "rgba(0, 240, 255, 0.1)";
                    }}
                  >
                    <img
                      src={skill.image}
                      alt={skill.name}
                      loading="lazy"
                      style={{
                        width: isMobile ? "50px" : "60px",
                        height: isMobile ? "50px" : "60px",
                        marginBottom: "1.5rem",
                        objectFit: "contain",
                        filter: "drop-shadow(0px 0px 8px rgba(255,255,255,0.2))"
                      }}
                    />
                    <Typography 
                      variant="body1" 
                      style={{ 
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                        letterSpacing: '1px'
                      }}
                    >
                      {skill.name}
                    </Typography>
                  </div>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </Container>
    </section>
  );
};

export default Skill;
