import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Project } from '../types';

interface PortfolioContextType {
  projects: Project[];
  isAdmin: boolean;
  isLoginModalOpen: boolean;
  login: (username: string, pass: string) => boolean;
  logout: () => void;
  openLoginModal: () => void;
  closeLoginModal: () => void;
  addProject: (project: Omit<Project, 'id'>) => void;
  updateProject: (project: Project) => void;
  deleteProject: (id: number) => void;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

const defaultProjects: Project[] = [
  { id: 1, title: "Cyber Sneakers", category: "E-commerce", image: "https://picsum.photos/id/103/600/400", description: "Lançamento de tênis futurista" },
  { id: 2, title: "Neon Energy Drink", category: "Social Media", image: "https://picsum.photos/id/146/600/400", description: "Campanha de verão vibrante" },
  { id: 3, title: "Tech Summit 2024", category: "Eventos", image: "https://picsum.photos/id/180/600/400", description: "Animação de identidade visual" },
  { id: 4, title: "Crypto App Launch", category: "App", image: "https://picsum.photos/id/2/600/400", description: "Demonstração de UI/UX" },
  { id: 5, title: "Fashion Week", category: "Social Media", image: "https://picsum.photos/id/338/600/400", description: "Stories para cobertura de evento" },
  { id: 6, title: "Gaming Gear", category: "E-commerce", image: "https://picsum.photos/id/96/600/400", description: "Showcase de periféricos" },
];

export const PortfolioProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  useEffect(() => {
    const storedProjects = localStorage.getItem('dinamiads_projects');
    if (storedProjects) {
      setProjects(JSON.parse(storedProjects));
    } else {
      setProjects(defaultProjects);
    }

    const storedAdmin = localStorage.getItem('dinamiads_admin');
    if (storedAdmin === 'true') {
      setIsAdmin(true);
    }
  }, []);

  useEffect(() => {
    if (projects.length > 0) {
      localStorage.setItem('dinamiads_projects', JSON.stringify(projects));
    }
  }, [projects]);

  const login = (user: string, pass: string) => {
    const cleanUser = user.trim().toLowerCase();
    const cleanPass = pass.trim();

    // New credentials: user 'dinamiads', password 'dinamiads2026'
    if (cleanUser === 'dinamiads' && cleanPass === 'dinamiads2026') {
      setIsAdmin(true);
      localStorage.setItem('dinamiads_admin', 'true');
      setIsLoginModalOpen(false);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
    localStorage.removeItem('dinamiads_admin');
  };

  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);

  const addProject = (project: Omit<Project, 'id'>) => {
    const newProject = { ...project, id: Date.now() };
    setProjects([...projects, newProject]);
  };

  const updateProject = (updatedProject: Project) => {
    setProjects(projects.map(p => p.id === updatedProject.id ? updatedProject : p));
  };

  const deleteProject = (id: number) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  return (
    <PortfolioContext.Provider value={{
      projects,
      isAdmin,
      isLoginModalOpen,
      login,
      logout,
      openLoginModal,
      closeLoginModal,
      addProject,
      updateProject,
      deleteProject
    }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (context === undefined) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
