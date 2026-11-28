import React from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { AnimatedSection } from '../components/AnimatedSection';
import { personalInfo } from '../data/portfolio';
import { Sparkles } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <AnimatedSection id="about" className="py-20 sm:py-28 bg-[#F5F5F7]/50 dark:bg-[#141416]/50 border-y border-[#E5E5EA] dark:border-[#262629]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <SectionHeader
          label="02 — Biography"
          title="About Me"
          subtitle="Connecting visual sensitivity with engineering principles."
          align="center"
        />

        {/* Editorial Text Block (max-w-2xl / 720px centered) */}
        <div className="max-w-2xl mx-auto">
          <div className="space-y-6 text-base sm:text-lg text-[#111111]/85 dark:text-[#f5f5f7]/85 font-normal leading-relaxed text-justify sm:text-left">
            {personalInfo.biography.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Philosophy Statement Card */}
          <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1D1D1F] border border-[#E5E5EA] dark:border-[#333336] shadow-sm">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#F5F5F7] dark:bg-[#2C2C2E] flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-[#111111] dark:text-[#f5f5f7]" />
              </div>
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#86868B] dark:text-[#a1a1a6] block mb-1">
                  Design Philosophy
                </span>
                <blockquote className="text-base sm:text-lg font-medium text-[#111111] dark:text-[#f5f5f7] italic leading-snug">
                  "{personalInfo.designPhilosophy}"
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};
