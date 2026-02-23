import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from './components/Hero';
import About from './components/About';
import Phases from './components/Phases';
import CountdownSection from './components/CountdownSection';
import Registration from './components/Registration';
import Contact from './components/Contact';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MicromouseBg from './components/MicromouseBg';
import './App.css';

function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('button') || e.target.closest('a')) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <motion.div
        className={`custom-cursor ${isHovered ? 'hover' : ''}`}
        animate={{ x: mousePos.x, y: mousePos.y }}
        transition={{ type: 'tween', ease: 'backOut', duration: 0.1 }}
      />
      <div className="maze-bg" />
      <MicromouseBg />
      <div className="noise-overlay" />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Phases />
        <CountdownSection />
        <Registration />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
