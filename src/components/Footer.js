import React from 'react';
import { Box, Container, Typography, Divider } from '@mui/material';

const Footer = () => {
  return (
    <Box
      sx={{
        backgroundColor: 'var(--bg-secondary)',
        color: 'var(--text-primary)',
        py: 6,
        mt: 'auto',
        borderTop: '1px solid rgba(0, 240, 255, 0.1)'
      }}
    >
      <Container maxWidth="lg">
        <Box textAlign="center">
          <Typography 
            variant="h5" 
            className="text-gradient"
            sx={{ 
              fontFamily: 'var(--font-sans)', 
              fontWeight: 800,
              mb: 2,
              letterSpacing: '2px',
              textTransform: 'uppercase'
            }}
          >
            Anandhu
          </Typography>
          
          <Typography 
            variant="body1" 
            sx={{ 
              fontFamily: 'var(--font-sans)', 
              color: 'var(--text-secondary)',
              maxWidth: '500px',
              margin: '0 auto',
              mb: 4
            }}
          >
            Building elegant, highly functional, and user-centric tech experiences.
          </Typography>
          
          <Divider sx={{ backgroundColor: 'rgba(255, 0, 229, 0.2)', mb: 4, width: '50%', mx: 'auto' }} />
          
          <Typography 
            variant="body2" 
            sx={{ 
              fontFamily: 'var(--font-sans)', 
              color: 'var(--text-muted)',
              fontSize: '0.9rem'
            }}
          >
            &copy; {new Date().getFullYear()} Anandhu S. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
