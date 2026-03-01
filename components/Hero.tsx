import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import Button from './ui/Button';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-neon-dark">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        {/* Radial Gradients matching logo colors */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-neon-blue/20 rounded-full blur-[120px] mix-blend-screen animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-neon-orange/10 rounded-full blur-[100px] mix-blend-screen animate-pulse delay-1000" />
        <div className="absolute top-[40%] right-[20%] w-[300px] h-[300px] bg-neon-purple/20 rounded-full blur-[80px] mix-blend-screen animate-float" />
        
        {/* Speed Lines / Grid */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,243,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,243,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="container mx-auto px-4 z-10 relative">
        <div className="flex flex-col items-center text-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 px-6 py-2 rounded-full border border-neon-blue/30 bg-neon-blue/5 backdrop-blur-md relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/0 via-neon-blue/10 to-neon-blue/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            <span className="text-neon-blue text-xs md:text-sm font-bold tracking-[0.2em] uppercase drop-shadow-[0_0_5px_rgba(0,243,255,0.8)]">
              Motion Design de Alta Performance
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display font-black text-5xl md:text-7xl lg:text-8xl leading-tight mb-8"
          >
            DÊ VIDA AOS SEUS <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink animate-glow drop-shadow-lg">
              ANÚNCIOS
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-300 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed"
          >
            Transformamos imagens estáticas em máquinas de vendas com a estética <span className="text-neon-orange font-bold">DinamiAds</span>. 
            Mais cliques, mais conversões e uma marca inesquecível.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 w-full justify-center items-center"
          >
            <Button onClick={() => document.getElementById('portfolio')?.scrollIntoView()} variant="primary" className="w-full sm:w-auto">
              Ver Projetos
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button variant="outline" onClick={() => document.getElementById('contato')?.scrollIntoView()} className="w-full sm:w-auto">
              <Play className="w-4 h-4 mr-2" />
              Processo Criativo
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Futuristic Floating Elements */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 right-20 w-32 h-32 border border-neon-purple/20 rounded-full border-dashed hidden lg:block"
      />
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-20 left-20 w-48 h-48 border border-neon-blue/20 rounded-full border-dotted hidden lg:block"
      />
    </section>
  );
};

export default Hero;