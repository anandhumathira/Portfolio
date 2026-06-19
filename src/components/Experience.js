import React from "react";
import {
  Typography,
  useTheme,
  useMediaQuery,
  Box,
  Container,
  Stack,
} from "@mui/material";

import Timeline from "@mui/lab/Timeline";
import TimelineItem, { timelineItemClasses } from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineDot from "@mui/lab/TimelineDot";

const Experience = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const experiences = [
    {
      title: "Junior Software Developer",
      subtitle: "CyHive Technologies LLP, Anchal, Kollam",
      description:
        "Working on modern responsive web applications using React,Next.js improving UI/UX, and integrating REST APIs in real-time projects.",
      year: "JANUARY 2026 - PRESENT",
    },
    {
      title: "Audit Assistant",
      subtitle: "Rajeev & Jose Chartered Accountants, Thiruvananthapuram",
      description:
        "Handled financial documentation, auditing support, and data verification processes while maintaining accuracy and compliance.",
      year: "AUGUST 2025 - DECEMBER 2025",
    },
    {
      title: "Junior Software Developer Intern",
      subtitle: "Softzane Solutions, Ayoor",
      description:
        "Contributed to full-stack development tasks, debugging, and feature implementation while learning real-world SDLC practices.",
      year: "OCTOBER 2023 - OCTOBER 2024",
    },
  ];

  const renderCard = (exp, index) => (
    <div
      className="glass-panel"
      style={{
        padding: "2rem",
        transition: "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
        cursor: "default",
        border: '1px solid rgba(255, 0, 229, 0.1)'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow = "0 15px 35px rgba(255, 0, 229, 0.2), inset 0 0 15px rgba(255, 0, 229, 0.1)";
        e.currentTarget.style.borderColor = "var(--accent-magenta)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 8px 32px 0 rgba(0, 0, 0, 0.5), inset 0 0 20px rgba(112, 0, 255, 0.1)";
        e.currentTarget.style.borderColor = "rgba(255, 0, 229, 0.1)";
      }}
    >
      <Typography
        variant="caption"
        style={{ 
          color: "var(--accent-cyan)", 
          fontWeight: 700, 
          letterSpacing: '1.5px',
          fontFamily: 'var(--font-sans)',
          display: 'block',
          marginBottom: '0.5rem',
          textTransform: 'uppercase'
        }}
      >
        {exp.year}
      </Typography>

      <Typography 
        variant="h5" 
        style={{ 
          fontFamily: 'var(--font-sans)',
          fontWeight: 700,
          color: 'var(--text-primary)',
          marginBottom: '0.5rem'
        }}
      >
        {exp.title}
      </Typography>

      <Typography 
        variant="subtitle1" 
        style={{ 
          fontFamily: 'var(--font-sans)',
          color: 'var(--accent-magenta)',
          fontWeight: 600,
          marginBottom: '1rem'
        }}
      >
        {exp.subtitle}
      </Typography>

      <Typography 
        variant="body1" 
        style={{ 
          fontFamily: 'var(--font-sans)',
          color: 'var(--text-secondary)',
          lineHeight: 1.7
        }}
      >
        {exp.description}
      </Typography>
    </div>
  );

  return (
    <section id="experience" className="section-padding" style={{ minHeight: '80vh' }}>
      <Container>
        {/* Title */}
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
          Experience
        </Typography>

        <Box sx={{ mt: 6 }}>
          {/* ---------- MOBILE VIEW (Cards Only) ---------- */}
          {isMobile && (
            <Stack spacing={4}>
              {experiences.map((exp, index) => (
                <div key={index}>
                  {renderCard(exp, index)}
                </div>
              ))}
            </Stack>
          )}

          {/* ---------- DESKTOP VIEW (Timeline) ---------- */}
          {!isMobile && (
            <Timeline 
              position="alternate"
              sx={{
                [`& .${timelineItemClasses.root}:before`]: {
                  flex: 1,
                  content: '""',
                  padding: 0,
                },
              }}
            >
              {experiences.map((exp, index) => (
                <TimelineItem key={index}>
                  <TimelineSeparator>
                    <TimelineDot
                      style={{
                        backgroundColor: "var(--accent-cyan)",
                        boxShadow: "0 0 15px rgba(0, 240, 255, 0.6)",
                        width: '16px',
                        height: '16px',
                        border: 'none'
                      }}
                    />
                    {index !== experiences.length  && (
                      <TimelineConnector style={{ backgroundColor: 'rgba(255, 0, 229, 0.3)' }} />
                    )}
                  </TimelineSeparator>

                  <TimelineContent sx={{ py: '12px', px: 4 }}>
                    {renderCard(exp, index)}
                  </TimelineContent>
                </TimelineItem>
              ))}
            </Timeline>
          )}
        </Box>
      </Container>
    </section>
  );
};

export default Experience;
