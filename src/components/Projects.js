import React from 'react';
import { Typography, Grid, CardContent, Chip, Container } from '@mui/material';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const projects = [
  {
    title: 'Rural Employment Portal',
    description: `The Rural Employment Portal is a web-based platform developed using Django and SQLite for efficient data management. This project aims to bridge the gap between rural job seekers and employers by providing a user-friendly and accessible online platform.`,
    technologies: ['Python', 'Django', 'SQLite'],
    imageUrl: '/project1.png',
    githubLink: 'https://github.com/anandhumathira/Rural-Employment-Portal',
  },
  {
    title: 'Employee Management System',
    description: 'A comprehensive solution designed to streamline and automate aspects of employee management. Provides an efficient platform for managing employee information, attendance, and related tasks.',
    technologies: ['Node.js', 'Express.js', 'MySQL', 'Bootstrap'],
    imageUrl: '/project2.png',
    githubLink: 'https://github.com/anandhumathira/Employee-Management-System',
  },
  {
    title: 'Ecommerce Website',
    description: 'A robust and scalable online platform using Node.js as the server-side runtime and MongoDB as the database, providing users with a secure shopping experience and administrators tools to manage products.',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'Bootstrap'],
    imageUrl: '/project3.png',
    githubLink: 'https://github.com/anandhumathira/Employee-Management-System',
  },
  {
    title: 'Personal Website',
    description: 'A visually appealing online platform using HTML, CSS, JavaScript and Bootstrap, providing users with an engaging experience to view personal data and information.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    imageUrl: '/project4.png',
    githubLink: 'https://github.com/anandhumathira/my-work/tree/main',
  },
  {
    title: 'Portfolio Website',
    description: 'Designed and developed a responsive portfolio website using React.js, Material UI, and Framer Motion to showcase projects, skills, and experiences with a clean, modern design and smooth animations.',
    technologies: ['React.js', 'Material UI', 'Framer Motion'],
    imageUrl: '/project5.png',
    githubLink: 'https://github.com/anandhumathira/Portfolio',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section-padding" style={{ minHeight: '100vh' }}>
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
          Featured Projects
        </Typography>
        <Grid container justifyContent="center" spacing={4} style={{ marginTop: '2rem' }}>
          {projects.map((project, index) => (
            <Grid item xs={12} sm={6} md={6} lg={4} key={index} style={{ display: 'flex' }}>
              <ProjectCard project={project} index={index} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </section>
  );
};

const ProjectCard = ({ project, index }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      style={{ display: 'flex', width: '100%' }} 
    >
      <div 
        className="glass-panel" 
        style={{ 
          display: 'flex', 
          flexDirection: 'column',
          width: '100%',
          overflow: 'hidden',
          transition: 'transform 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease',
          border: '1px solid rgba(0, 240, 255, 0.1)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-10px)";
          e.currentTarget.style.boxShadow = "0 20px 40px rgba(0, 240, 255, 0.2), inset 0 0 15px rgba(0, 240, 255, 0.1)";
          e.currentTarget.style.borderColor = "var(--accent-cyan)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 8px 32px 0 rgba(0, 0, 0, 0.5), inset 0 0 20px rgba(112, 0, 255, 0.1)";
          e.currentTarget.style.borderColor = "rgba(0, 240, 255, 0.1)";
        }}
      >
        <div style={{ width: '100%', height: '200px', overflow: 'hidden' }}>
          <img 
            src={project.imageUrl} 
            alt={project.title} 
            loading="lazy"
            style={{ 
              width: '100%', 
              height: '100%', 
              objectFit: 'cover',
              transition: 'transform 0.5s ease',
              filter: 'contrast(110%) hue-rotate(5deg)'
            }} 
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.filter = 'contrast(120%) hue-rotate(0deg)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.filter = 'contrast(110%) hue-rotate(5deg)';
            }}
          />
        </div>
        
        <CardContent style={{ flexGrow: 1, padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
          <Typography 
            variant="h5" 
            style={{ 
              fontFamily: 'var(--font-sans)',
              fontWeight: 700,
              color: 'var(--text-primary)',
              marginBottom: '1rem'
            }}
          >
            {project.title}
          </Typography>
          
          <Typography 
            variant="body2" 
            style={{ 
              fontFamily: 'var(--font-sans)',
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
              marginBottom: '1.5rem',
              flexGrow: 1
            }}
          >
            {project.description}
          </Typography>
          
          <div style={{ marginBottom: '1.5rem' }}>
            {project.technologies.map((tech, i) => (
              <Chip 
                key={i} 
                label={tech} 
                variant="outlined" 
                size="small"
                style={{ 
                  marginRight: '6px', 
                  marginBottom: '6px',
                  color: 'var(--accent-magenta)',
                  borderColor: 'rgba(255, 0, 229, 0.3)',
                  fontFamily: 'var(--font-sans)'
                }} 
              />
            ))}
          </div>
          
          <div style={{ marginTop: 'auto', textAlign: 'center' }}>
            <a 
              href={project.githubLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-tech"
              style={{ display: 'inline-block', textDecoration: 'none', width: '100%' }}
            >
              View Source
            </a>
          </div>
        </CardContent>
      </div>
    </motion.div>
  );
};

export default Projects;
