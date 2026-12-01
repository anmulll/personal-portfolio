import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Search,
  ArrowRight,
  Sun,
  Moon,
  Copy,
  Check,
  FolderKanban,
  Compass,
  X
} from 'lucide-react';
import { personalInfo, projects, type Project } from '../data/portfolio';
import { useTheme } from '../hooks/useTheme';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenProject?: (project: Project) => void;
}

interface CommandItem {
  id: string;
  label: string;
  subtitle?: string;
  group: 'Navigation' | 'Projects' | 'Actions';
  icon: React.ReactNode;
  action: () => void;
}

const navSections = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'works', label: 'Selected Works' },
  { id: 'expertise', label: 'Core Expertise' },
  { id: 'journey', label: 'Professional Journey' },
  { id: 'education', label: 'Education & Credentials' },
  { id: 'contact', label: 'Contact' }
];

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenProject
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { theme, toggleTheme } = useTheme();

  const items: CommandItem[] = useMemo(() => {
    const navItems: CommandItem[] = navSections.map((sec) => ({
      id: `nav-${sec.id}`,
      label: sec.label,
      subtitle: 'Jump to section',
      group: 'Navigation',
      icon: <Compass className="w-4 h-4" />,
      action: () => {
        const el = document.getElementById(sec.id);
        el?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      }
    }));

    const projectItems: CommandItem[] = projects.map((project) => ({
      id: `project-${project.id}`,
      label: project.title,
      subtitle: `${project.category} · ${project.period}`,
      group: 'Projects',
      icon: <FolderKanban className="w-4 h-4" />,
      action: () => {
        const el = document.getElementById('works');
        el?.scrollIntoView({ behavior: 'smooth' });
        onOpenProject?.(project);
        onClose();
      }
    }));

    const actionItems: CommandItem[] = [
      {
        id: 'action-theme',
        label: `Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`,
        subtitle: 'Toggle appearance',
        group: 'Actions',
        icon: theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />,
        action: () => {
          toggleTheme();
          onClose();
        }
      },
      {
        id: 'action-copy-email',
        label: copied ? 'Email Copied!' : 'Copy Email Address',
        subtitle: personalInfo.email,
        group: 'Actions',
        icon: copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />,
        action: () => {
          navigator.clipboard?.writeText(personalInfo.email);
          setCopied(true);
          window.setTimeout(() => {
            setCopied(false);
            onClose();
          }, 700);
        }
      }
    ];

    return [...navItems, ...projectItems, ...actionItems];
  }, [theme, toggleTheme, copied, onClose, onOpenProject]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle?.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const safeActiveIndex =
    filteredItems.length === 0 ? 0 : Math.min(activeIndex, filteredItems.length - 1);

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filteredItems.length === 0 ? 0 : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filteredItems.length === 0
            ? 0
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      } else if (e.key === 'Enter' && filteredItems[safeActiveIndex]) {
        e.preventDefault();
        filteredItems[safeActiveIndex].action();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredItems, safeActiveIndex, onClose]);

  const handleClose = () => {
    setQuery('');
    setActiveIndex(0);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="relative z-10 w-full max-w-lg rounded-2xl bg-white dark:bg-[#1D1D1F] border border-[#E5E5EA] dark:border-[#333336] shadow-2xl overflow-hidden"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E5E5EA] dark:border-[#333336]">
              <Search className="w-4 h-4 text-[#86868B] dark:text-[#a1a1a6] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Search sections, projects, or actions..."
                className="w-full bg-transparent text-sm text-[#111111] dark:text-[#f5f5f7] placeholder:text-[#86868B] dark:placeholder:text-[#a1a1a6] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close command palette"
                className="p-1 rounded-md text-[#86868B] hover:text-[#111111] dark:hover:text-[#f5f5f7] hover:bg-[#F5F5F7] dark:hover:bg-[#2C2C2E] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filteredItems.length === 0 ? (
                <div className="py-10 text-center text-xs text-[#86868B] dark:text-[#a1a1a6]">
                  No matching commands for "{query}"
                </div>
              ) : (
                filteredItems.map((item, idx) => {
                  const isActive = idx === safeActiveIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => {
                        setQuery('');
                        item.action();
                      }}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                        isActive
                          ? 'bg-[#F5F5F7] dark:bg-[#2C2C2E] text-[#111111] dark:text-[#f5f5f7]'
                          : 'text-[#111111]/80 dark:text-[#f5f5f7]/80 hover:bg-[#F5F5F7]/60 dark:hover:bg-[#2C2C2E]/60'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-8 h-8 rounded-lg flex items-center justify-center bg-white dark:bg-[#141416] border border-[#E5E5EA] dark:border-[#333336] text-[#111111] dark:text-[#f5f5f7] shrink-0">
                          {item.icon}
                        </span>
                        <div className="min-w-0">
                          <span className="block text-sm font-medium truncate">
                            {item.label}
                          </span>
                          {item.subtitle && (
                            <span className="block text-[11px] text-[#86868B] dark:text-[#a1a1a6] truncate">
                              {item.subtitle}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[10px] uppercase tracking-wider text-[#86868B] dark:text-[#a1a1a6] hidden sm:inline">
                          {item.group}
                        </span>
                        {isActive && <ArrowRight className="w-3.5 h-3.5 opacity-60" />}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer hints */}
            <div className="px-4 py-2.5 border-t border-[#E5E5EA] dark:border-[#333336] bg-[#F5F5F7]/60 dark:bg-[#141416]/60 flex items-center justify-between text-[11px] text-[#86868B] dark:text-[#a1a1a6]">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
              </div>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
