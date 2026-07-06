import React, { Suspense, lazy } from 'react';
import './App.css';

import Navbar from './components/Navbar';
import Home from './components/Home';

// Lazy load components below the fold to improve initial bundle size
const About = lazy(() => import('./components/About1'));
const Skill = lazy(() => import('./components/Skill'));
const Experience = lazy(() => import('./components/Experience'));
const Project = lazy(() => import('./components/Projects'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));

// Simple loading fallback
const Loader = () => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '30vh', color: 'var(--accent-cyan)' }}>
    <div className="spinner-border" role="status">
      <span className="visually-hidden">Loading...</span>
    </div>
  </div>
);

function App() {
  return (
    <div className="App">
      <Navbar/>
      <Home/>
      <Suspense fallback={<Loader />}>
        <About/>
        <Skill/>
        <Experience/>
        <Project/>
        <Contact/>
        <Footer/>
      </Suspense>
    </div>
  );
}

export default App;
