import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SectionHeader } from '../components/SectionHeader';
import { FilterBar, type CategoryFilter } from '../components/FilterBar';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { AnimatedSection } from '../components/AnimatedSection';
import { projects, type Project } from '../data/portfolio';

interface WorksSectionProps {
  selectedProject?: Project | null;
  onSelectProject?: (project: Project | null) => void;
}

export const WorksSection: React.FC<WorksSectionProps> = ({
  selectedProject: controlledProject,
  onSelectProject
}) => {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [internalProject, setInternalProject] = useState<Project | null>(null);

  const selectedProject =
    controlledProject !== undefined ? controlledProject : internalProject;
  const setSelectedProject = onSelectProject ?? setInternalProject;

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === 'all') return true;
    return project.categoryKey === activeFilter;
  });

  return (
    <AnimatedSection id="works" className="py-20 sm:py-28 max-w-6xl mx-auto px-4 sm:px-6">
      <SectionHeader
        label="03 — Portfolio"
        title="Selected Works"
        subtitle="A curation of projects in UI/UX design, fullstack web development, and visual identity."
        align="center"
      />

      <FilterBar currentFilter={activeFilter} onSelect={setActiveFilter} />

      {/* Projects Grid: 2 columns on desktop, 1 column on mobile */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenModal={(p) => setSelectedProject(p)}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-12 text-[#86868B] dark:text-[#a1a1a6]">
          No projects found in this category.
        </div>
      )}

      {/* Accessible Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </AnimatedSection>
  );
};
