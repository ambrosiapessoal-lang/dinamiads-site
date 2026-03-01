import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '../types';
import { Upload, X } from 'lucide-react';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (project: Project | Omit<Project, 'id'>) => void;
  project?: Project;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ isOpen, onClose, onSave, project }) => {
  const [formData, setFormData] = useState<Partial<Project>>({
    title: '',
    category: '',
    image: '',
    description: '',
    videoUrl: '',
    beforeImage: '',
    afterImage: ''
  });

  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title,
        category: project.category,
        image: project.image,
        description: project.description,
        videoUrl: project.videoUrl || '',
        beforeImage: project.beforeImage || '',
        afterImage: project.afterImage || ''
      });
    } else {
      setFormData({
        title: '',
        category: '',
        image: '',
        description: '',
        videoUrl: '',
        beforeImage: '',
        afterImage: ''
      });
    }
  }, [project, isOpen]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: keyof Project) => {
    const file = e.target.files?.[0];
    if (file) {
      if (field === 'videoUrl' && file.size > 50 * 1024 * 1024) { // 50MB limit warning
        alert("O vídeo é muito grande. Por favor, escolha um arquivo menor (máx 50MB recomendado para performance).");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, [field]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.category || !formData.image || !formData.description) return;
    
    onSave(project ? { ...project, ...formData } as Project : formData as Omit<Project, 'id'>);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-neon-dark border border-neon-purple/50 p-6 md:p-8 rounded-lg shadow-[0_0_20px_rgba(188,19,254,0.3)] w-full max-w-2xl relative"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white"
          >
            <X />
          </button>
          <h2 className="text-2xl font-display font-bold text-white mb-6 text-center">
            {project ? 'Editar Projeto' : 'Novo Projeto'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Título</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-black/50 border border-gray-700 rounded px-4 py-2 text-white focus:border-neon-purple focus:outline-none focus:ring-1 focus:ring-neon-purple transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Categoria</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full bg-black/50 border border-gray-700 rounded px-4 py-2 text-white focus:border-neon-purple focus:outline-none focus:ring-1 focus:ring-neon-purple transition-colors"
                  required
                >
                  <option value="">Selecione...</option>
                  <option value="Social Media">Social Media</option>
                  <option value="E-commerce">E-commerce</option>
                  <option value="App">App</option>
                  <option value="Eventos">Eventos</option>
                  <option value="Branding">Branding</option>
                </select>
              </div>
            </div>

            {/* Main Image Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Imagem Principal</label>
              <div className="flex items-center gap-4">
                <label className="flex-1 cursor-pointer bg-black/50 border border-gray-700 border-dashed rounded px-4 py-3 text-gray-400 hover:text-white hover:border-neon-purple transition-colors flex items-center justify-center gap-2">
                  <Upload size={18} />
                  <span>{formData.image ? 'Alterar Imagem' : 'Carregar Imagem'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, 'image')}
                    className="hidden"
                  />
                </label>
                {formData.image && (
                  <div className="w-16 h-16 rounded overflow-hidden border border-gray-700">
                    <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
            </div>

            {/* Video Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Vídeo (MP4, WebM - Max 2min)</label>
              <div className="flex items-center gap-4">
                <label className="flex-1 cursor-pointer bg-black/50 border border-gray-700 border-dashed rounded px-4 py-3 text-gray-400 hover:text-white hover:border-neon-purple transition-colors flex items-center justify-center gap-2">
                  <Upload size={18} />
                  <span>{formData.videoUrl ? 'Alterar Vídeo' : 'Carregar Vídeo'}</span>
                  <input
                    type="file"
                    accept="video/*"
                    onChange={(e) => handleFileChange(e, 'videoUrl')}
                    className="hidden"
                  />
                </label>
                {formData.videoUrl && (
                  <div className="text-xs text-neon-blue truncate max-w-[150px]">
                    Vídeo carregado
                  </div>
                )}
              </div>
            </div>

            {/* Before/After Images */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Imagem Antes</label>
                <div className="flex items-center gap-2">
                  <label className="flex-1 cursor-pointer bg-black/50 border border-gray-700 border-dashed rounded px-3 py-2 text-sm text-gray-400 hover:text-white hover:border-neon-purple transition-colors flex items-center justify-center gap-2">
                    <Upload size={16} />
                    <span>Carregar</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(e, 'beforeImage')}
                      className="hidden"
                    />
                  </label>
                  {formData.beforeImage && (
                    <div className="w-10 h-10 rounded overflow-hidden border border-gray-700">
                      <img src={formData.beforeImage} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Imagem Depois</label>
                <div className="flex items-center gap-2">
                  <label className="flex-1 cursor-pointer bg-black/50 border border-gray-700 border-dashed rounded px-3 py-2 text-sm text-gray-400 hover:text-white hover:border-neon-purple transition-colors flex items-center justify-center gap-2">
                    <Upload size={16} />
                    <span>Carregar</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(e, 'afterImage')}
                      className="hidden"
                    />
                  </label>
                  {formData.afterImage && (
                    <div className="w-10 h-10 rounded overflow-hidden border border-gray-700">
                      <img src={formData.afterImage} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Descrição</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full bg-black/50 border border-gray-700 rounded px-4 py-2 text-white focus:border-neon-purple focus:outline-none focus:ring-1 focus:ring-neon-purple transition-colors"
                rows={3}
                required
              />
            </div>

            <div className="flex justify-end gap-4 mt-6">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-neon-purple text-white font-bold rounded hover:bg-neon-pink transition-colors shadow-[0_0_10px_rgba(188,19,254,0.5)]"
              >
                Salvar
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProjectModal;
