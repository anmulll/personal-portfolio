import React, { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Preloader } from './components/Preloader';
import { InteractiveBackground } from './components/InteractiveBackground';
import { CursorFollower } from './components/CursorFollower';
import { CommandPalette } from './components/CommandPalette';
import { Navbar } from './components/Navbar';
import { BackToTop } from './components/BackToTop';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { WorksSection } from './sections/WorksSection';
import { ExpertiseSection } from './sections/ExpertiseSection';
import { JourneySection } from './sections/JourneySection';
import { EducationSection } from './sections/EducationSection';
import { ContactSection } from './sections/ContactSection';
import { FooterSection } from './sections/FooterSection';
import { useActiveSection } from './hooks/useActiveSection';
import type { Project } from './data/portfolio';

const sectionIds = [
  'hero',
  'about',
  'works',
  'expertise',
  'journey',
  'education',
  'contact'
];

export const App: React.FC = () => {
  const activeSection = useActiveSection(sectionIds, 150);
  const [heroReady, setHeroReady] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handlePreloaderExit = useCallback(() => {
    setHeroReady(true);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Preloader onExitStart={handlePreloaderExit} />
      <CursorFollower />
      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onOpenProject={(project) => setSelectedProject(project)}
      />

      <div className="relative min-h-screen flex flex-col bg-white dark:bg-[#0A0A0A] text-[#111111] dark:text-[#f5f5f7] selection:bg-[#111111] selection:text-white dark:selection:bg-white dark:selection:text-black">
        <InteractiveBackground />

        <Navbar
          activeSection={activeSection}
          onOpenCommandPalette={() => setCommandOpen(true)}
        />

        <main className="relative z-10 flex-1">
          <HeroSection ready={heroReady} />
          <AboutSection />
          <WorksSection
            selectedProject={selectedProject}
            onSelectProject={setSelectedProject}
          />
          <ExpertiseSection />
          <JourneySection />
          <EducationSection />
          <ContactSection />
        </main>

        <FooterSection />
        <BackToTop />
      </div>
    </MotionConfig>
  );
};

export default App;
