
import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: '关于我', href: '#about' }, 
    { name: '作品', href: '#works' },
    { name: '履历', href: '#experience' },
    { name: '联系', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // Navbar height + padding
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsOpen(false);
    }
  };

  const handleDownloadResume = (e: React.MouseEvent) => {
    e.preventDefault();
    // Create a download link for the resume PDF
    const resumeUrl = "/text/简历.pdf";
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = "陶旭简历.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'py-4' : 'py-6'}`}>
      <div className="w-full flex justify-between items-center px-4 sm:px-6 lg:px-8">
        
        {/* Logo Pill - No Border */}
        <div className={`bg-[#1c1c1e]/60 backdrop-blur-md rounded-full px-6 py-2 flex items-center transition-all duration-300 hover:bg-white/10 ${scrolled ? 'shadow-lg shadow-black/20' : ''}`}>
          <a 
            href="#home" 
            onClick={(e) => handleNavClick(e, '#home')}
            className="text-lg font-bold tracking-tighter text-white"
          >
            Tao <span className="text-gray-400 font-light">丨 AIGC</span>
          </a>
        </div>
        
        <div className="flex items-center">
          {/* Nav Links Pill - No Border */}
          <div className={`hidden md:flex bg-[#1c1c1e]/60 backdrop-blur-md rounded-full px-2 py-1 transition-all duration-300 ${scrolled ? 'shadow-lg shadow-black/20' : ''}`}>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-5 py-2 rounded-full text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-200"
              >
                {link.name}
              </a>
            ))}

            {/* Resume Button - Now at the end */}
            <a
              href="#"
              onClick={handleDownloadResume}
              className="flex items-center gap-1.5 px-4 py-2 mx-1 rounded-full text-sm font-medium text-blue-400 bg-blue-500/10 hover:bg-blue-500/20 hover:text-blue-300 transition-all duration-200 border border-blue-500/20"
            >
              <Download size={14} />
              简历
            </a>
          </div>

          {/* Mobile Menu Button Pill - No Border */}
          <div className="md:hidden bg-[#1c1c1e]/60 backdrop-blur-md rounded-full p-2">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none p-1">
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-24 left-0 w-full px-4">
          <div className="bg-[#1c1c1e]/90 backdrop-blur-xl rounded-2xl p-4 flex flex-col space-y-2 mx-auto max-w-sm border border-white/5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-gray-300 hover:text-white hover:bg-white/10 px-4 py-3 rounded-xl text-base font-medium text-center transition-colors"
              >
                {link.name}
              </a>
            ))}
            
            <a
              href="#"
              onClick={handleDownloadResume}
              className="flex items-center justify-center gap-2 text-blue-400 bg-blue-500/10 hover:bg-blue-500/20 px-4 py-3 rounded-xl text-base font-medium text-center transition-colors"
            >
              <Download size={16} />
              下载简历
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
