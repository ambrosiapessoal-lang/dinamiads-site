import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import { usePortfolio } from '../context/PortfolioContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openLoginModal, isAdmin, logout } = usePortfolio();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  const handlePortfolioDoubleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isAdmin) {
      openLoginModal();
    }
  };

  const navLinks = [
    { name: 'Sobre', href: '#sobre' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Portfólio', href: '#portfolio' },
    { name: 'Depoimentos', href: '#depoimentos' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-neon-dark/80 backdrop-blur-lg border-b border-white/10' 
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
        <Logo />

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => handleNavClick(e, link.href)}
              onDoubleClick={link.name === 'Portfólio' ? handlePortfolioDoubleClick : undefined}
              className="text-gray-300 hover:text-neon-blue transition-colors text-sm uppercase tracking-wider font-medium relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon-blue transition-all group-hover:w-full" />
            </a>
          ))}
          {isAdmin && (
            <button
              onClick={logout}
              className="text-red-500 hover:text-red-400 text-sm uppercase tracking-wider font-medium"
            >
              Sair
            </button>
          )}
          <a 
            href="#contato"
            onClick={(e) => handleNavClick(e, '#contato')}
            className="px-6 py-2 bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold rounded hover:shadow-[0_0_15px_rgba(188,19,254,0.5)] transition-all transform hover:-translate-y-0.5"
          >
            Fale Conosco
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-neon-dark border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-gray-300 hover:text-neon-blue text-lg font-medium block py-2 border-b border-white/5"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contato"
                onClick={(e) => handleNavClick(e, '#contato')}
                className="mt-2 text-center py-3 bg-neon-purple/20 border border-neon-purple text-neon-purple rounded font-bold uppercase"
              >
                Solicitar Orçamento
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;