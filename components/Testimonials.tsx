import React from 'react';
import { motion } from 'framer-motion';
import { Testimonial } from '../types';
import { Quote } from 'lucide-react';

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Carlos Mendes",
    role: "Marketing Director",
    company: "TechFlow",
    content: "A DinamiAds transformou completamente nossa presença no Instagram. O CTR dos nossos anúncios aumentou 45% na primeira semana.",
    avatar: "https://picsum.photos/id/64/100/100"
  },
  {
    id: 2,
    name: "Ana Souza",
    role: "CEO",
    company: "Lumina Fashion",
    content: "Velocidade impressionante e qualidade absurda. Eles entenderam perfeitamente a estética da nossa marca e elevaram o nível.",
    avatar: "https://picsum.photos/id/65/100/100"
  },
  {
    id: 3,
    name: "Roberto Campos",
    role: "E-commerce Manager",
    company: "GearUp",
    content: "O melhor investimento que fizemos em criativos este ano. Os vídeos de produtos ficaram incríveis e vendem muito.",
    avatar: "https://picsum.photos/id/91/100/100"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="depoimentos" className="py-24 bg-neon-surface relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-pink/10 rounded-full blur-[120px]" />
        
        <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
                <h2 className="text-neon-blue font-bold tracking-widest uppercase mb-4 text-sm">Depoimentos</h2>
                <h3 className="font-display text-4xl md:text-5xl font-bold text-white">
                    O que dizem <br/> <span className="text-neon-pink">nossos parceiros</span>
                </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {testimonials.map((t, idx) => (
                    <motion.div
                        key={t.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.2 }}
                        className="bg-gray-900 border border-gray-800 p-8 rounded-2xl relative hover:border-neon-pink/30 transition-colors"
                    >
                        <div className="absolute top-6 right-6 text-gray-700">
                            <Quote size={40} />
                        </div>
                        
                        <p className="text-gray-300 leading-relaxed mb-8 relative z-10">
                            "{t.content}"
                        </p>

                        <div className="flex items-center gap-4">
                            <img 
                                src={t.avatar} 
                                alt={t.name} 
                                className="w-12 h-12 rounded-full border-2 border-neon-purple/50" 
                            />
                            <div>
                                <h4 className="text-white font-bold">{t.name}</h4>
                                <p className="text-neon-blue text-xs uppercase font-bold">{t.role} - {t.company}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
  );
};

export default Testimonials;