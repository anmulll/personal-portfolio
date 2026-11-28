import React from 'react';
import { personalInfo } from '../data/portfolio';

export const FooterSection: React.FC = () => {
  return (
    <footer className="relative z-10 border-t border-[#E5E5EA] dark:border-[#262629] pt-12 pb-28 sm:pb-32 bg-white/70 dark:bg-[#0A0A0A]/70 backdrop-blur-md text-xs text-[#86868B] dark:text-[#a1a1a6]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        {/* Left */}
        <div>
          <p className="font-semibold text-sm text-[#111111] dark:text-[#f5f5f7]">
            {personalInfo.displayName}
          </p>
          <p className="mt-1">
            © 2026 {personalInfo.fullName}. Designed & developed with care.
          </p>
        </div>

        {/* Center / Right Links */}
        <div className="flex flex-wrap items-center justify-center gap-5">
          <a
            href="#hero"
            className="hover:text-[#111111] dark:hover:text-[#f5f5f7] transition-colors"
          >
            Home
          </a>
          <a
            href="#about"
            className="hover:text-[#111111] dark:hover:text-[#f5f5f7] transition-colors"
          >
            About
          </a>
          <a
            href="#works"
            className="hover:text-[#111111] dark:hover:text-[#f5f5f7] transition-colors"
          >
            Works
          </a>
          <a
            href="#expertise"
            className="hover:text-[#111111] dark:hover:text-[#f5f5f7] transition-colors"
          >
            Expertise
          </a>
          <a
            href="#journey"
            className="hover:text-[#111111] dark:hover:text-[#f5f5f7] transition-colors"
          >
            Journey
          </a>
          <a
            href="#contact"
            className="hover:text-[#111111] dark:hover:text-[#f5f5f7] transition-colors"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
};
