import React from 'react';
import { motion } from 'framer-motion';
import { Zap, ShieldCheck, Globe, Heart } from 'lucide-react';

const features = [
  {
    icon: <ShieldCheck className="w-6 h-6 text-neon-blue" />,
    title: "Ética Profissional",
    description: "Transparência total e integridade inegociável em cada etapa do nosso processo."
  },
  {
    icon: <Zap className="w-6 h-6 text-neon-purple" />,
    title: "Agilidade",
    description: "Entregas velozes para acompanhar o ritmo frenético do mercado digital."
  },
  {
    icon: <Globe className="w-6 h-6 text-neon-pink" />,
    title: "Amplo Atendimento",
    description: "Atendemos qualquer nicho ou tamanho de empresa com a mesma excelência."
  },
  {
    icon: <Heart className="w-6 h-6 text-neon-orange" />,
    title: "Respeito",
    description: "Valorizamos a história de cada empreendedor e tratamos seu negócio como único."
  }
];

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-24 relative bg-neon-surface">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-neon-blue font-bold tracking-widest uppercase mb-4 text-sm">Quem Somos</h2>
            <h3 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
              O impulso visual para o <span className="text-neon-purple">seu sucesso</span>.
            </h3>
            
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              A <strong>DinamiAds</strong> é especialista em animação de imagens para anúncios digitais, preparada para trabalhar com 
              <strong> qualquer marca ou nicho específico</strong>. Nossa missão é destacar pequenas e grandes empresas, 
              assim como qualquer empreendedor, no competitivo mercado digital.
            </p>
            
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              Atraímos mais clientes para o seu negócio através de um visual novo e futurista. 
              Nossa visão é clara: enxergamos o mundo digital como uma oportunidade que melhora a cada ano para 
              <strong> ganhar dinheiro e obter sucesso financeiro</strong> em qualquer negócio.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-gray-900 border border-gray-800 shadow-inner group hover:border-neon-blue/30 transition-colors">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">{feature.title}</h4>
                    <p className="text-gray-500 text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] w-full"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-2xl h-full bg-gray-900 group">
                {/* CSS/SVG Futuristic Graphic Replacement (No External Requests) */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900" />
                
                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(0,243,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,243,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] opacity-30" />
                
                {/* Abstract Neon Circle/Data Visualization */}
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                    <div className="w-[300px] h-[300px] border border-neon-blue/20 rounded-full animate-[spin_20s_linear_infinite]" />
                    <div className="absolute w-[250px] h-[250px] border-2 border-dashed border-neon-purple/30 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                    <div className="absolute w-[150px] h-[150px] bg-neon-blue/5 rounded-full blur-xl animate-pulse" />
                    
                    {/* Central Glowing Core */}
                    <svg viewBox="0 0 100 100" className="w-24 h-24 text-neon-orange animate-glow">
                        <circle cx="50" cy="50" r="20" fill="currentColor" className="opacity-20" />
                        <circle cx="50" cy="50" r="10" fill="currentColor" />
                    </svg>
                </div>

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-neon-dark via-transparent to-transparent opacity-90" />
                
                {/* Floating Badge */}
                <div className="absolute bottom-8 left-8 bg-black/80 backdrop-blur border border-neon-blue/50 p-6 rounded-xl z-20 hover:border-neon-pink transition-colors duration-300">
                    <div className="text-4xl font-display font-bold text-white mb-1">
                        100%
                    </div>
                    <div className="text-neon-blue text-sm uppercase tracking-wider">
                        Foco em Resultados
                    </div>
                </div>
            </div>

            {/* Background Accent Borders */}
            <div className="absolute -top-6 -right-6 w-full h-full border-2 border-neon-purple/20 rounded-2xl z-0 animate-pulse-fast" />
            <div className="absolute -bottom-6 -left-6 w-full h-full border-2 border-neon-blue/20 rounded-2xl z-0" />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;