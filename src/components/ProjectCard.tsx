import React from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'motion/react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import type { Project } from '../data/portfolio';

interface ProjectCardProps {
  project: Project;
  onOpenModal: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpenModal }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const spotlightLight = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(17, 17, 17, 0.06), transparent 80%)`;
  const spotlightDark = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.09), transparent 80%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 12 }}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.985 }}
      transition={{
        layout: { type: 'spring', stiffness: 350, damping: 30 },
        duration: 0.35,
        ease: [0.16, 1, 0.3, 1]
      }}
      onMouseMove={handleMouseMove}
      onClick={() => onOpenModal(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenModal(project);
        }
      }}
      className="group relative overflow-hidden flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1D1D1F] border border-[#E5E5EA] dark:border-[#333336] transition-shadow duration-300 hover:shadow-xl hover:border-[#111111]/30 dark:hover:border-white/30 cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] dark:focus-visible:ring-white"
    >
      {/* Interactive cursor spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightLight }}
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 dark:hidden"
      />
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightDark }}
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden dark:block"
      />

      <div className="relative z-10">
        {/* Header tags */}
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 mb-4">
          <span className="text-[11px] font-semibold tracking-wider uppercase text-[#86868B] dark:text-[#a1a1a6]">
            {project.category}
          </span>
          <span className="text-xs text-[#86868B] dark:text-[#a1a1a6] font-mono">
            {project.period}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#111111] dark:text-[#f5f5f7] mb-3 group-hover:text-black dark:group-hover:text-white transition-colors">
          {project.title}
        </h3>

        {/* Short description */}
        <p className="text-sm text-[#86868B] dark:text-[#a1a1a6] leading-relaxed line-clamp-3 mb-6 font-normal">
          {project.description}
        </p>
      </div>

      <div className="relative z-10">
        {/* Tools tag preview */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tools.map((tool, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded text-[11px] font-mono font-medium bg-[#F5F5F7] dark:bg-[#141416] text-[#86868B] dark:text-[#a1a1a6] border border-[#E5E5EA]/50 dark:border-[#2C2C2E]/50"
            >
              {tool}
            </span>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="flex items-center justify-between gap-2 pt-4 border-t border-[#E5E5EA]/60 dark:border-[#333336]/60">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="text-xs font-medium text-[#111111] dark:text-[#f5f5f7] group-hover:underline">
              View Project Details
            </span>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#111111] text-white dark:bg-[#f5f5f7] dark:text-[#111111] hover:opacity-85 transition-opacity"
              >
                <ExternalLink className="w-3 h-3" />
                <span>Live Site</span>
              </a>
            )}
          </div>
          <div className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center bg-[#F5F5F7] dark:bg-[#2C2C2E] group-hover:bg-[#111111] group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-[#111111] transition-all duration-200">
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
