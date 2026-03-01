import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-neon-dark border-t border-white/10 py-12">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <Logo />
        
        <div className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} DinamiAds. Todos os direitos reservados.
        </div>

        <div className="flex gap-6 text-sm font-medium text-gray-400">
          <a href="#" className="hover:text-neon-blue transition-colors">Privacidade</a>
          <a href="#" className="hover:text-neon-blue transition-colors">Termos</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;