import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Edit, Trash2, Plus } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import ProjectModal from './ProjectModal';
import ProjectDetailsModal from './ProjectDetailsModal';
import { Project } from '../types';

const categories = ["Todos", "Social Media", "E-commerce", "App", "Eventos", "Branding"];

const Portfolio: React.FC = () => {
  const { projects, isAdmin, addProject, updateProject, deleteProject } = usePortfolio();
  const [filter, setFilter] = useState("Todos");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [currentProject, setCurrentProject] = useState<Project | undefined>(undefined);

  const filteredProjects = filter === "Todos" 
    ? projects 
    : projects.filter(p => p.category === filter);

  const handleEdit = (project: Project) => {
    setCurrentProject(project);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setCurrentProject(undefined);
    setIsModalOpen(true);
  };

  const handleViewDetails = (project: Project) => {
    setCurrentProject(project);
    setIsDetailsOpen(true);
  };

  const handleSave = (project: Project | Omit<Project, 'id'>) => {
    if ('id' in project) {
      updateProject(project as Project);
    } else {
      addProject(project);
    }
  };

  return (
    <section id="portfolio" className="py-24 bg-neon-dark relative">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-neon-orange font-bold tracking-widest uppercase mb-4 text-sm">Portfólio</h2>
            <h3 className="font-display text-4xl md:text-5xl font-bold text-white">
              Nossos <span className="text-neon-blue">Cases</span>
            </h3>
          </div>
          
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0 items-center">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-sm text-sm font-display font-bold uppercase tracking-wider transition-all duration-300 border ${
                  filter === cat 
                    ? 'bg-neon-purple/20 border-neon-purple text-white shadow-[0_0_15px_rgba(188,19,254,0.3)]' 
                    : 'bg-transparent border-gray-800 text-gray-500 hover:text-white hover:border-neon-blue'
                }`}
              >
                {cat}
              </button>
            ))}
            {isAdmin && (
              <button
                onClick={handleAdd}
                className="ml-4 px-4 py-2 bg-neon-blue text-black font-bold rounded flex items-center gap-2 hover:bg-neon-cyan transition-colors"
              >
                <Plus size={16} /> Novo
              </button>
            )}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-lg overflow-hidden cursor-pointer border border-gray-900 hover:border-neon-blue/50 transition-colors duration-500"
                onClick={() => handleViewDetails(project)}
              >
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center backdrop-blur-[2px]">
                    <h4 className="text-xl font-display font-bold text-white mb-2">{project.title}</h4>
                    <p className="text-neon-blue text-sm mb-6 uppercase tracking-wider">{project.description}</p>
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleViewDetails(project); }}
                      className="flex items-center gap-2 text-neon-orange hover:text-white transition-colors font-bold uppercase text-xs tracking-widest"
                    >
                      Ver Projeto <ExternalLink size={14} />
                    </button>
                    
                    {isAdmin && (
                      <div className="absolute top-4 right-4 flex gap-2">
                        <button
                          onClick={(e) => { e.stopPropagation(); handleEdit(project); }}
                          className="p-2 bg-neon-purple text-white rounded hover:bg-neon-pink transition-colors"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); deleteProject(project.id); }}
                          className="p-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Neon Glitch Line on Hover */}
                <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-orange w-0 group-hover:w-full transition-all duration-500" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      
      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        project={currentProject}
      />

      <ProjectDetailsModal
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        project={currentProject}
      />
    </section>
  );
};

export default Portfolio;