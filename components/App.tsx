import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { Portfolio } from './components/Portfolio';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { WhyUs } from './components/WhyUs';
import { FAQ } from './components/FAQ';
import { Marquee } from './components/Marquee';
import { FluidBackground } from './components/FluidBackground';
import { Preloader } from './components/Preloader';
import { Reviews } from './components/Reviews';
import { Awards } from './components/Awards';
import { WorkPage } from './components/WorkPage';
import { ServicesPage } from './components/ServicesPage';
import { TargetAudience } from './components/TargetAudience';
import { Footer } from './components/Footer';
import { ViewState } from './types';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [loading, setLoading] = useState(true);

  // Smooth transition handler
  const setView = (view: ViewState) => {
    if (view === currentView) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentView(view);
      setIsTransitioning(false);
      window.scrollTo(0, 0);
    }, 500);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'HOME':
        return (
          <>
            <Hero setView={setView} />
            <TargetAudience />
            <WhyUs />
            <Portfolio setView={setView} />
            <Process />
            <Services setView={setView} />
            <Reviews />
            <FAQ />
            <Contact />
          </>
        );
      case 'WORK':
        return (
          <>
            <WorkPage />
            <Marquee text="CREATE IMPACT" outline />
            <Contact />
          </>
        );
      case 'SERVICES':
      case 'SERVICE_WEB':
      case 'SERVICE_BOTS':
      case 'SERVICE_AI':
      case 'SERVICE_COMPLEX':
      case 'SERVICE_TMA':
      case 'SERVICE_REPUTATION':
      case 'SERVICE_CUSTOM':
        return (
          <>
            <ServicesPage currentView={currentView} setView={setView} />
            <Reviews />
            <FAQ />
            <Contact />
          </>
        );
      case 'CONTACT':
        return (
          <div className="pt-20">
            <Contact />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-black text-white min-h-screen selection:bg-neon-acid selection:text-black">
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      
      {!loading && (
        <>
          <CustomCursor />
          <FluidBackground />
          <Navbar currentView={currentView} setView={setView} />
          <Awards />
          
          {/* Page Transition Overlay */}
          <div 
            className={`fixed inset-0 bg-black z-[60] pointer-events-none transition-transform duration-500 ease-in-out origin-bottom ${isTransitioning ? 'scale-y-100' : 'scale-y-0'}`}
          />

          {/* Main Content - Native Scroll */}
          <main 
            className={`relative z-10 transition-opacity duration-500 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}
          >
            {renderContent()}

            {currentView !== 'CONTACT' && (
              <Footer setView={setView} />
            )}
          </main>
        </>
      )}
    </div>
  );
}

export default App;