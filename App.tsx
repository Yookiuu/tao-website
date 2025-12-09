
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Profile from './components/Profile';
import ExperienceSection from './components/Experience.tsx';
import Works from './components/Works';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import GeometricParticleBackground from './components/GeometricParticleBackground';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-apple-dark text-white selection:bg-white/20">
      <CustomCursor />
      <GeometricParticleBackground />
      <Navbar />
      <main>
        <Hero />
        <Profile />
        <Works />
        <ExperienceSection />
      </main>
      <Contact />
    </div>
  );
};

export default App;
