import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  project?: Project;
}

const ProjectDetailsModal: React.FC<ProjectDetailsModalProps> = ({ isOpen, onClose, project }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  if (!isOpen || !project) return null;

  const handleDrag = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    
    // Get the container element
    const container = e.currentTarget.parentElement;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    let clientX;
    
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
    } else {
      clientX = (e as React.MouseEvent).clientX;
    }

    const position = ((clientX - rect.left) / rect.width) * 100;
    setSliderPosition(Math.min(100, Math.max(0, position)));
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 50 }}
          className="bg-neon-dark border border-neon-blue/30 rounded-xl w-full max-w-4xl relative overflow-hidden shadow-[0_0_50px_rgba(0,243,255,0.1)]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Image */}
          <div className="relative h-64 md:h-80 w-full overflow-hidden">
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neon-dark to-transparent" />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-black/50 rounded-full text-white hover:bg-neon-blue hover:text-black transition-colors z-10"
            >
              <X size={24} />
            </button>
            <div className="absolute bottom-6 left-6 md:left-10">
              <span className="px-3 py-1 bg-neon-blue text-black text-xs font-bold uppercase tracking-wider rounded mb-2 inline-block">
                {project.category}
              </span>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-2">
                {project.title}
              </h2>
            </div>
          </div>

          <div className="p-6 md:p-10 space-y-10">
            {/* Description */}
            <div>
              <h3 className="text-xl font-display font-bold text-neon-purple mb-4">Sobre o Projeto</h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                {project.description}
              </p>
            </div>

            {/* Video Section */}
            {project.videoUrl && (
              <div>
                <h3 className="text-xl font-display font-bold text-neon-orange mb-4">Vídeo do Projeto</h3>
                <div className="aspect-video w-full rounded-lg overflow-hidden border border-gray-800 bg-black">
                  {project.videoUrl.startsWith('data:') || project.videoUrl.endsWith('.mp4') || project.videoUrl.endsWith('.webm') ? (
                    <video 
                      src={project.videoUrl} 
                      controls 
                      className="w-full h-full"
                    />
                  ) : (
                    <iframe 
                      src={project.videoUrl.replace('watch?v=', 'embed/')} 
                      title={project.title}
                      className="w-full h-full"
                      allowFullScreen
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    />
                  )}
                </div>
              </div>
            )}

            {/* Before/After Section */}
            {project.beforeImage && project.afterImage && (
              <div>
                <h3 className="text-xl font-display font-bold text-neon-blue mb-4">Antes & Depois</h3>
                <div 
                  className="relative w-full aspect-video rounded-lg overflow-hidden cursor-ew-resize select-none border border-gray-800"
                  onMouseDown={() => setIsDragging(true)}
                  onMouseUp={() => setIsDragging(false)}
                  onMouseLeave={() => setIsDragging(false)}
                  onMouseMove={handleDrag}
                  onTouchStart={() => setIsDragging(true)}
                  onTouchEnd={() => setIsDragging(false)}
                  onTouchMove={handleDrag}
                >
                  {/* After Image (Background) */}
                  <img 
                    src={project.afterImage} 
                    alt="Depois" 
                    className="absolute inset-0 w-full h-full object-cover"
                    draggable={false}
                  />
                  
                  {/* Before Image (Foreground with Clip Path) */}
                  <div 
                    className="absolute inset-0 w-full h-full overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                  >
                    <img 
                      src={project.beforeImage} 
                      alt="Antes" 
                      className="absolute inset-0 w-full h-full object-cover"
                      draggable={false}
                    />
                    <div className="absolute top-4 left-4 bg-black/70 text-white text-xs font-bold px-2 py-1 rounded">ANTES</div>
                  </div>

                  {/* After Label */}
                  <div className="absolute top-4 right-4 bg-black/70 text-white text-xs font-bold px-2 py-1 rounded">DEPOIS</div>

                  {/* Slider Handle */}
                  <div 
                    className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-10 flex items-center justify-center"
                    style={{ left: `${sliderPosition}%` }}
                  >
                    <div className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center -ml-3.5">
                      <div className="flex gap-0.5">
                        <ChevronLeft size={12} className="text-black" />
                        <ChevronRight size={12} className="text-black" />
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-center text-gray-500 text-sm mt-2">Arraste para comparar</p>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProjectDetailsModal;
