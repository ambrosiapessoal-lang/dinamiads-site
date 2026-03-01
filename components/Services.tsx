import React from 'react';
import { motion } from 'framer-motion';
import { MonitorPlay, Smartphone, ShoppingBag, Instagram } from 'lucide-react';
import { Service } from '../types';

const services: Service[] = [
  {
    id: 1,
    title: "Social Media Motion",
    description: "Stories e Reels animados que prendem a atenção nos primeiros segundos. Ideal para Instagram e TikTok.",
    icon: "Instagram"
  },
  {
    id: 2,
    title: "Anúncios de Performance",
    description: "Criativos focados em conversão para Facebook Ads, Google Ads e LinkedIn. Teste A/B facilitado.",
    icon: "MonitorPlay"
  },
  {
    id: 3,
    title: "E-commerce Showcase",
    description: "Destaque seus produtos com animações que mostram detalhes, explosão de itens e features.",
    icon: "ShoppingBag"
  },
  {
    id: 4,
    title: "App Previews",
    description: "Demonstre a interface do seu aplicativo em uso com mockups animados de alta fidelidade.",
    icon: "Smartphone"
  }
];

const iconMap: Record<string, React.ReactNode> = {
  Instagram: <Instagram size={40} />,
  MonitorPlay: <MonitorPlay size={40} />,
  ShoppingBag: <ShoppingBag size={40} />,
  Smartphone: <Smartphone size={40} />
};

const Services: React.FC = () => {
  return (
    <section id="servicos" className="py-24 bg-neon-dark relative overflow-hidden">
      {/* Background glow for section */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-neon-purple/5 rotate-45 blur-[100px]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-neon-blue font-bold tracking-widest uppercase mb-4 text-sm">Nossos Serviços</h2>
          <h3 className="font-display text-4xl md:text-5xl font-bold text-white">
            Soluções <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">Futuristas</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="group relative glass-card p-8 rounded-xl overflow-hidden hover:shadow-[0_0_30px_rgba(188,19,254,0.15)] transition-all duration-300"
            >
              {/* Animated Gradient Border */}
              <div className="absolute inset-0 p-[1px] rounded-xl bg-gradient-to-br from-white/10 to-transparent group-hover:from-neon-blue group-hover:via-neon-purple group-hover:to-neon-orange opacity-50 group-hover:opacity-100 transition-all duration-500" style={{ mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', maskComposite: 'exclude' }} />

              <div className="relative z-10">
                <div className="mb-6 p-3 w-fit rounded-lg bg-black/50 border border-white/5 group-hover:border-neon-blue/50 group-hover:text-neon-blue text-gray-400 transition-all duration-300 shadow-inner">
                  {iconMap[service.icon]}
                </div>
                <h4 className="text-xl font-bold text-white mb-4 font-display group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-neon-blue group-hover:to-neon-purple transition-colors">
                  {service.title}
                </h4>
                <p className="text-gray-400 leading-relaxed text-sm group-hover:text-gray-300">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;