import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminLoginModal from './components/AdminLoginModal';
import { PortfolioProvider } from './context/PortfolioContext';

function App() {
  return (
    <PortfolioProvider>
      <div className="min-h-screen bg-neon-dark text-white font-sans selection:bg-neon-pink selection:text-white">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Portfolio />
          <Services />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
        <AdminLoginModal />
      </div>
    </PortfolioProvider>
  );
}

export default App;