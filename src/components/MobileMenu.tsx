import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
  links: { id: string; label: string }[];
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  activeSection,
  links
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation Menu"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 md:hidden flex flex-col justify-between bg-white/95 dark:bg-[#0A0A0A]/95 backdrop-blur-xl p-6"
        >
          {/* Top bar with logo & close */}
          <div className="flex items-center justify-between">
            <span className="font-semibold text-lg tracking-tight text-[#111111] dark:text-[#f5f5f7]">
              An'amullah
            </span>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="p-2 rounded-full text-[#86868B] dark:text-[#a1a1a6] hover:bg-[#F5F5F7] dark:hover:bg-[#1D1D1F]"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Nav items */}
          <nav className="flex flex-col gap-5 my-auto">
            {links.map(({ id, label }, idx) => {
              const isActive = activeSection === id;
              return (
                <motion.a
                  key={id}
                  href={`#${id}`}
                  onClick={onClose}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.05 + idx * 0.04,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  className={`text-2xl font-semibold tracking-tight transition-colors ${
                    isActive
                      ? 'text-[#111111] dark:text-white'
                      : 'text-[#86868B] dark:text-[#a1a1a6] hover:text-[#111111] dark:hover:text-[#f5f5f7]'
                  }`}
                >
                  {label}
                </motion.a>
              );
            })}
          </nav>

          {/* Mobile Footer */}
          <div className="pt-6 border-t border-[#E5E5EA] dark:border-[#2C2C2E] flex justify-between items-center text-xs text-[#86868B] dark:text-[#a1a1a6]">
            <span>Makassar, Indonesia</span>
            <span>© 2026 An'amullah</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
