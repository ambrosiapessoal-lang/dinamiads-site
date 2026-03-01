import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '',
  type = 'button'
}) => {
  const baseStyles = "relative px-8 py-3 font-display font-bold uppercase tracking-wider rounded-sm transition-all duration-300 overflow-hidden group clip-path-slant";
  
  // Updated variants to match logo colors
  const variants = {
    primary: "bg-transparent text-white border-b-2 border-neon-blue hover:border-neon-orange shadow-[0_0_15px_rgba(0,243,255,0.2)] hover:shadow-[0_0_30px_rgba(255,77,0,0.4)]",
    secondary: "bg-gradient-to-r from-neon-purple to-neon-pink text-white border-none shadow-lg hover:shadow-neon-pink/50",
    outline: "bg-transparent text-gray-400 border border-gray-800 hover:border-neon-purple hover:text-white backdrop-blur-sm"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      type={type}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
    >
      {/* Background Gradient Animation on Hover for Primary */}
      {variant === 'primary' && (
        <>
          <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-neon-blue/10 via-neon-purple/10 to-neon-orange/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-neon-blue to-neon-orange group-hover:w-full transition-all duration-500" />
        </>
      )}
      
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
};

export default Button;