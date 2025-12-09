
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToWorks = () => {
    const element = document.getElementById('about'); // Scroll to Profile section first
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center w-full select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, ease: "easeOut" }}
          className="relative inline-block"
        >
          {/* 
            Typography matching reference: 
            "Hi, I am" is smaller and bold/regular sans-serif.
            "TaoXu" is Bold, Italic, and slightly larger or same size but emphasized.
          */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-sans font-bold text-white tracking-tight drop-shadow-xl">
            <span className="opacity-90">Hi, I am </span>
            <span className="italic font-black text-white ml-1">TaoXu</span>
          </h1>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2 cursor-pointer z-20 p-4"
        onClick={scrollToWorks}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <ArrowDown className="text-white/50 hover:text-white transition-colors animate-bounce" size={24} />
      </motion.div>

      {/* Surprise Hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1.5 }}
        className="absolute bottom-6 right-6 md:bottom-10 md:right-10 z-20"
      >
        <p className="text-white/80 text-[10px] md:text-xs font-light tracking-[0.2em] uppercase select-none pointer-events-none drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]">
          * 点击鼠标有惊喜
        </p>
      </motion.div>
    </section>
  );
};

export default Hero;