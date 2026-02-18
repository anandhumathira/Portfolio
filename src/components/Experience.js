import React from "react";
import {
  Typography,
  useTheme,
  useMediaQuery,
  Box,
  Paper,
  Stack,
} from "@mui/material";

import Timeline from "@mui/lab/Timeline";
import TimelineItem from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineDot from "@mui/lab/TimelineDot";

const Experience = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const experiences = [
    {
      title: "Front End Developer",
      subtitle: "CyHive IT Solutions, Anchal, Kollam",
      description:
        "Working on modern responsive web applications using React, improving UI/UX, and integrating REST APIs in real-time projects.",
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

  return (
    <Box
      id="experience"
      sx={{
        background: "#242526",
        py: { xs: 6, md: 8 },
        px: { xs: 2, md: 4 },
      }}
    >
      {/* Title */}
      <Typography
        variant={isMobile ? "h4" : "h4"}
        sx={{
          color: "#CE9552",
          textAlign: "center",
          fontWeight: "bold",
          mb: { xs: 4, md: 6 },
        }}
      >
        Experience
      </Typography>

      {/* ---------- MOBILE VIEW (Cards Only) ---------- */}
      {isMobile && (
        <Stack spacing={3}>
          {experiences.map((exp, index) => (
            <Paper
              key={index}
              elevation={3}
              sx={{
                p: 2.5,
                background: "#2A2B2F",
                color: "#fff",
                borderRadius: 3,
              }}
            >
              <Typography
                variant="caption"
                sx={{ color: "#CE9552", fontWeight: 600 }}
              >
                {exp.year}
              </Typography>

              <Typography variant="h6" sx={{ mt: 1, fontWeight: "bold" }}>
                {exp.title}
              </Typography>

              <Typography variant="body2" sx={{ opacity: 0.8, mb: 1 }}>
                {exp.subtitle}
              </Typography>

              <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                {exp.description}
              </Typography>
            </Paper>
          ))}
        </Stack>
      )}

      {/* ---------- DESKTOP VIEW (Timeline) ---------- */}
      {!isMobile && (
        <Timeline position="alternate">
          {experiences.map((exp, index) => (
            <TimelineItem key={index}>
              <TimelineSeparator>
                <TimelineDot
                  sx={{
                    backgroundColor: "#CE9552",
                    boxShadow: "0 0 10px #CE9552",
                  }}
                />
                {index !== experiences.length - 1 && <TimelineConnector />}
              </TimelineSeparator>

              <TimelineContent>
                <Paper
                  elevation={3}
                  sx={{
                    p: 3,
                    background: "#2A2B2F",
                    color: "#fff",
                    borderRadius: 3,
                    transition: "0.3s",
                    "&:hover": {
                      transform: "translateY(-5px)",
                      boxShadow: "0 8px 25px rgba(0,0,0,0.4)",
                    },
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{ color: "#CE9552", fontWeight: 600 }}
                  >
                    {exp.year}
                  </Typography>

                  <Typography variant="h6" sx={{ mt: 1, fontWeight: "bold" }}>
                    {exp.title}
                  </Typography>

                  <Typography variant="body2" sx={{ opacity: 0.8, mb: 1 }}>
                    {exp.subtitle}
                  </Typography>

                  <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                    {exp.description}
                  </Typography>
                </Paper>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      )}
    </Box>
  );
};

export default Experience;
