import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Send, Instagram, Linkedin, Facebook } from 'lucide-react';
import Button from './ui/Button';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic for form submission would go here
    alert("Mensagem enviada com sucesso! Entraremos em contato em breve.");
  };

  return (
    <section id="contato" className="py-24 bg-black relative border-t border-gray-900">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div>
            <h2 className="text-neon-orange font-bold tracking-widest uppercase mb-4 text-sm">Contato</h2>
            <h3 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
              Vamos acelerar <br />seus <span className="text-neon-blue">resultados?</span>
            </h3>
            <p className="text-gray-400 text-lg mb-8 max-w-md">
              Preencha o formulário ou entre em contato direto pelas redes. Estamos prontos para iniciar seu projeto.
            </p>

            <div className="flex flex-col gap-6 mb-8">
              <div className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                <div className="p-3 bg-gray-900 rounded-full text-neon-purple">
                  <Phone size={20} />
                </div>
                <span>(81) 99255-2224</span>
              </div>
            </div>

            <div className="flex gap-4">
              {[Instagram, Linkedin, Facebook].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="p-3 bg-gray-900 rounded-lg text-gray-400 hover:text-white hover:bg-neon-blue/20 hover:scale-110 transition-all duration-300"
                  onClick={(e) => e.preventDefault()}
                >
                  <Icon size={24} />
                </a>
              ))}
            </div>
          </div>

          <motion.form 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gray-900/50 backdrop-blur border border-white/5 p-8 rounded-2xl shadow-2xl"
            onSubmit={handleSubmit}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Nome</label>
                <input 
                  type="text" 
                  className="w-full bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-neon-blue transition-colors"
                  placeholder="Seu nome"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-neon-blue transition-colors"
                  placeholder="seu@email.com"
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2 mb-6">
              <label className="text-sm font-medium text-gray-400">Assunto</label>
              <select className="w-full bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-neon-blue transition-colors appearance-none">
                <option>Orçamento de Animação</option>
                <option>Parceria</option>
                <option>Outros</option>
              </select>
            </div>

            <div className="space-y-2 mb-8">
              <label className="text-sm font-medium text-gray-400">Mensagem</label>
              <textarea 
                rows={4}
                className="w-full bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-neon-blue transition-colors"
                placeholder="Conte sobre seu projeto..."
                required
              ></textarea>
            </div>

            <Button className="w-full" type="submit">
              Enviar Mensagem <Send size={18} className="ml-2" />
            </Button>
          </motion.form>

        </div>
      </div>
    </section>
  );
};

export default Contact;