import React from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'motion/react';
import { Palette, Layers, Code } from 'lucide-react';
import type { ExpertiseItem } from '../data/portfolio';

interface ExpertiseCardProps {
  expertise: ExpertiseItem;
  index: number;
}

const getCategoryIcon = (key: string) => {
  switch (key) {
    case 'visual-design':
      return <Palette className="w-6 h-6 text-[#111111] dark:text-[#f5f5f7]" />;
    case 'ui-ux-design':
      return <Layers className="w-6 h-6 text-[#111111] dark:text-[#f5f5f7]" />;
    case 'web-dev':
    default:
      return <Code className="w-6 h-6 text-[#111111] dark:text-[#f5f5f7]" />;
  }
};

export const ExpertiseCard: React.FC<ExpertiseCardProps> = ({ expertise, index }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const spotlightLight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(17, 17, 17, 0.055), transparent 80%)`;
  const spotlightDark = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.08), transparent 80%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      whileHover={{ y: -5 }}
      transition={{
        duration: 0.55,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1]
      }}
      onMouseMove={handleMouseMove}
      className="group relative overflow-hidden flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1D1D1F] border border-[#E5E5EA] dark:border-[#333336] transition-shadow duration-300 hover:shadow-lg hover:border-[#111111]/30 dark:hover:border-white/30"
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
        {/* Icon & Category */}
        <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-[#F5F5F7] dark:bg-[#2C2C2E] mb-6 transition-transform duration-300 group-hover:scale-105">
          {getCategoryIcon(expertise.categoryKey)}
        </div>

        <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#111111] dark:text-[#f5f5f7] mb-3">
          {expertise.title}
        </h3>

        <p className="text-sm text-[#86868B] dark:text-[#a1a1a6] leading-relaxed mb-6 font-normal">
          {expertise.description}
        </p>
      </div>

      <div className="relative z-10">
        <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#86868B] dark:text-[#a1a1a6] mb-3">
          Core Competencies
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {expertise.skills.map((skill, idx) => (
            <span
              key={idx}
              className="px-3 py-1 rounded-full text-xs font-medium bg-[#F5F5F7] dark:bg-[#141416] text-[#111111] dark:text-[#f5f5f7] border border-[#E5E5EA]/60 dark:border-[#2C2C2E]/60 transition-colors hover:border-[#111111]/30 dark:hover:border-white/30"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
