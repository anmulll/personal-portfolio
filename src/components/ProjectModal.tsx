import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Calendar, Building2, Tag, ExternalLink } from 'lucide-react';
import type { Project } from '../data/portfolio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal Dialog Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="relative w-full max-w-2xl bg-white dark:bg-[#1D1D1F] border border-[#E5E5EA] dark:border-[#333336] rounded-2xl shadow-2xl p-6 sm:p-8 z-10 my-8 max-h-[90vh] overflow-y-auto"
          >
            {/* Header Actions */}
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <span className="inline-block px-2.5 py-1 rounded-md text-[11px] font-medium tracking-wide uppercase bg-[#F5F5F7] dark:bg-[#2C2C2E] text-[#86868B] dark:text-[#a1a1a6] mb-2">
                  {project.category}
                </span>
                <h3
                  id="modal-title"
                  className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111] dark:text-[#f5f5f7]"
                >
                  {project.title}
                </h3>
              </div>
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={onClose}
                aria-label="Close project modal"
                className="p-2 rounded-full text-[#86868B] hover:text-[#111111] dark:text-[#a1a1a6] dark:hover:text-[#f5f5f7] bg-[#F5F5F7] dark:bg-[#2C2C2E] hover:bg-[#E5E5EA] dark:hover:bg-[#333336] transition-colors"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Metadata Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 py-4 border-y border-[#E5E5EA] dark:border-[#333336] mb-6 text-xs text-[#86868B] dark:text-[#a1a1a6]">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 shrink-0 text-[#111111] dark:text-[#f5f5f7]" />
                <span>{project.period}</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 shrink-0 text-[#111111] dark:text-[#f5f5f7]" />
                <span>{project.organization}</span>
              </div>
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 shrink-0 text-[#111111] dark:text-[#f5f5f7]" />
                <span>{project.type}</span>
              </div>
            </div>

            {/* Overview */}
            <div className="mb-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#86868B] dark:text-[#a1a1a6] mb-2">
                Project Overview
              </h4>
              <p className="text-sm sm:text-base text-[#111111] dark:text-[#f5f5f7] leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Design / Development Process */}
            {project.process && project.process.length > 0 && (
              <div className="mb-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#86868B] dark:text-[#a1a1a6] mb-3">
                  Design & Development Process
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.process.map((step, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 p-2.5 rounded-lg bg-[#F5F5F7] dark:bg-[#141416] border border-[#E5E5EA]/60 dark:border-[#2C2C2E]/60 text-xs font-medium text-[#111111] dark:text-[#f5f5f7]"
                    >
                      <span className="w-5 h-5 rounded-full flex items-center justify-center bg-[#111111] text-white dark:bg-white dark:text-[#111111] text-[10px] font-bold shrink-0">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Highlights */}
            {project.highlights && project.highlights.length > 0 && (
              <div className="mb-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#86868B] dark:text-[#a1a1a6] mb-3">
                  Key Highlights & Deliverables
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-[#111111] dark:text-[#f5f5f7]">
                  {project.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#86868B] dark:text-[#a1a1a6] font-bold">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tools */}
            <div className="mb-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#86868B] dark:text-[#a1a1a6] mb-2">
                Tools & Technologies
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.tools.map((tool, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-[#F5F5F7] dark:bg-[#2C2C2E] text-[#111111] dark:text-[#f5f5f7] border border-[#E5E5EA] dark:border-[#333336]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="pt-4 border-t border-[#E5E5EA] dark:border-[#333336] flex flex-wrap items-center justify-end gap-2.5">
              {project.liveUrl && (
                <motion.a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs sm:text-sm font-medium bg-[#111111] text-white dark:bg-[#f5f5f7] dark:text-[#111111] hover:opacity-90 transition-opacity"
                >
                  <span>Visit Live Site</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </motion.a>
              )}
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onClose}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  project.liveUrl
                    ? 'bg-[#F5F5F7] dark:bg-[#2C2C2E] text-[#111111] dark:text-[#f5f5f7] hover:bg-[#E5E5EA] dark:hover:bg-[#333336]'
                    : 'bg-[#111111] text-white dark:bg-[#f5f5f7] dark:text-[#111111] hover:opacity-90'
                }`}
              >
                Close Details
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
