import React from 'react';
import { motion } from 'motion/react';

export type CategoryFilter = 'all' | 'ui-ux' | 'web-dev' | 'design';

interface FilterBarProps {
  currentFilter: CategoryFilter;
  onSelect: (filter: CategoryFilter) => void;
}

const filters: { key: CategoryFilter; label: string }[] = [
  { key: 'all', label: 'All Projects' },
  { key: 'web-dev', label: 'Web & Mobile Dev' },
  { key: 'ui-ux', label: 'UI/UX Design' },
  { key: 'design', label: 'Visual Design' }
];

export const FilterBar: React.FC<FilterBarProps> = ({ currentFilter, onSelect }) => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 mb-10 sm:mb-14">
      {filters.map(({ key, label }) => {
        const isActive = currentFilter === key;
        return (
          <motion.button
            key={key}
            type="button"
            onClick={() => onSelect(key)}
            whileTap={{ scale: 0.96 }}
            className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 border ${
              isActive
                ? 'text-white dark:text-[#111111] border-transparent'
                : 'bg-transparent text-[#86868B] dark:text-[#a1a1a6] border-[#E5E5EA] dark:border-[#2C2C2E] hover:text-[#111111] dark:hover:text-[#f5f5f7] hover:border-[#111111]/30 dark:hover:border-white/30'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="active-filter-pill"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                className="absolute inset-0 rounded-full bg-[#111111] dark:bg-[#f5f5f7] shadow-sm -z-10"
              />
            )}
            {label}
          </motion.button>
        );
      })}
    </div>
  );
};
