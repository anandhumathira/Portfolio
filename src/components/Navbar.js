import React, { useState, useEffect } from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import Button from "@mui/material/Button";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Grid from "@mui/material/Grid";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import Container from "@mui/material/Container";

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDrawer = (open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }
    setDrawerOpen(open);
  };

  useEffect(() => {
    if (!isMobile) {
      setDrawerOpen(false);
    }
  }, [isMobile]);

  const menuItems = (
    <List>
      {['Home', 'About', 'Skill', 'Experience', 'Projects', 'Contact'].map((text) => (
        <ListItem button component="a" href={`#${text.toLowerCase()}`} onClick={toggleDrawer(false)} key={text}>
          <ListItemText 
            primary={text} 
            primaryTypographyProps={{ 
              style: { fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '1.1rem', letterSpacing: '1px' } 
            }} 
          />
        </ListItem>
      ))}
    </List>
  );

  return (
    <>
      <AppBar 
        position="fixed" 
        elevation={scrolled ? 4 : 0}
        style={{ 
          background: scrolled ? 'rgba(10, 10, 26, 0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(0, 240, 255, 0.1)' : 'none',
          transition: 'all 0.4s ease-in-out',
          padding: scrolled ? '5px 0' : '15px 0'
        }}
      >
        <Toolbar>
          <Container>
            <Grid container alignItems="center" justifyContent="space-between">
              <Grid item xs={3} container justifyContent="start">
                <Typography 
                  variant="h5" 
                  align="start" 
                  className="text-gradient"
                  style={{ 
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 800,
                    letterSpacing: '2px',
                    textTransform: 'uppercase'
                  }}
                >
                  Anandhu
                </Typography>
              </Grid>
              <Grid item>
                {isMobile ? (
                  <IconButton
                    edge="end"
                    color="inherit"
                    aria-label="menu"
                    onClick={toggleDrawer(true)}
                  >
                    <MenuIcon style={{ color: 'var(--accent-cyan)' }} />
                  </IconButton>
                ) : (
                  <div style={{ display: 'flex', gap: '20px' }}>
                    {['Home', 'About', 'Skill', 'Experience', 'Projects', 'Contact'].map((text) => (
                      <Button 
                        key={text}
                        color="inherit" 
                        component="a" 
                        href={`#${text.toLowerCase()}`}
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontWeight: 500,
                          textTransform: 'uppercase',
                          letterSpacing: '1px',
                          fontSize: '0.9rem',
                          color: 'var(--text-primary)',
                          opacity: 0.8,
                          transition: 'all 0.3s'
                        }}
                        onMouseOver={(e) => {
                          e.target.style.opacity = 1;
                          e.target.style.color = 'var(--accent-cyan)';
                          e.target.style.textShadow = '0 0 8px rgba(0, 240, 255, 0.6)';
                        }}
                        onMouseOut={(e) => {
                          e.target.style.opacity = 0.8;
                          e.target.style.color = 'var(--text-primary)';
                          e.target.style.textShadow = 'none';
                        }}
                      >
                        {text}
                      </Button>
                    ))}
                  </div>
                )}
              </Grid>
            </Grid>
          </Container>
        </Toolbar>
      </AppBar>
      <Drawer
        anchor="top"
        open={drawerOpen}
        onClose={toggleDrawer(false)}
        sx={{
          "& .MuiDrawer-paper": {
            backgroundColor: "var(--bg-secondary)",
            color: "var(--text-primary)",
            borderBottom: '1px solid var(--accent-cyan)'
          },
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", padding: "16px", alignItems: 'center' }}>
          <Typography 
            variant="h5" 
            className="text-gradient"
            style={{ 
              fontFamily: 'var(--font-sans)',
              fontWeight: 800,
              letterSpacing: '2px',
              textTransform: 'uppercase'
            }}
          >
            Anandhu.
          </Typography>
          <IconButton onClick={toggleDrawer(false)} style={{ color: 'var(--accent-cyan)' }}>
            <CloseIcon />
          </IconButton>
        </div>
        {menuItems}
      </Drawer>
    </>
  );
};

export default Navbar;
