import React from 'react';
import { motion } from 'motion/react';
import type { JourneyItem } from '../data/portfolio';

interface TimelineItemProps {
  item: JourneyItem;
  index?: number;
  isLast?: boolean;
}

export const TimelineItem: React.FC<TimelineItemProps> = ({
  item,
  index = 0,
  isLast = false
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.08, 0.4),
        ease: [0.16, 1, 0.3, 1]
      }}
      className="relative flex gap-4 sm:gap-6 group"
    >
      {/* Timeline axis and bullet */}
      <div className="flex flex-col items-center">
        <div className="w-3.5 h-3.5 rounded-full border-2 border-[#111111] dark:border-[#f5f5f7] bg-white dark:bg-[#1D1D1F] z-10 transition-transform group-hover:scale-125" />
        {!isLast && (
          <div className="w-[1.5px] h-full bg-[#E5E5EA] dark:bg-[#333336] my-1" />
        )}
      </div>

      {/* Content Card */}
      <div className="pb-8 flex-1">
        <div className="flex flex-wrap items-center gap-2 mb-1.5">
          <span className="text-xs font-mono font-medium text-[#86868B] dark:text-[#a1a1a6]">
            {item.period}
          </span>
          <span
            className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider ${
              item.type === 'Contract'
                ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                : 'bg-[#F5F5F7] dark:bg-[#2C2C2E] text-[#86868B] dark:text-[#a1a1a6]'
            }`}
          >
            {item.type}
          </span>
        </div>

        <h3 className="text-base sm:text-lg font-semibold text-[#111111] dark:text-[#f5f5f7] tracking-tight">
          {item.role}
        </h3>

        <p className="text-sm font-medium text-[#86868B] dark:text-[#a1a1a6] mt-0.5 mb-2">
          {item.organization}
        </p>

        {item.description && (
          <p className="text-xs sm:text-sm text-[#86868B] dark:text-[#a1a1a6] leading-relaxed">
            {item.description}
          </p>
        )}
      </div>
    </motion.div>
  );
};
