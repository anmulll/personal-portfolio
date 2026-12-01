import React, { useState } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { CertBadge } from '../components/CertBadge';
import { CertModal } from '../components/CertModal';
import { AnimatedSection } from '../components/AnimatedSection';
import {
  educationHistory,
  certifications,
  type CertificationItem
} from '../data/portfolio';
import { GraduationCap } from 'lucide-react';

export const EducationSection: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  return (
    <AnimatedSection
      id="education"
      className="py-20 sm:py-28 bg-[#F5F5F7]/50 dark:bg-[#141416]/50 border-y border-[#E5E5EA] dark:border-[#262629]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          label="06 — Background"
          title="Education & Credentials"
          subtitle="Academic degree pursuit and structured professional certifications in software engineering and digital design."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Education Block (5 cols) */}
          <div className="lg:col-span-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#86868B] dark:text-[#a1a1a6] mb-6 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#111111] dark:text-[#f5f5f7]" />
              <span>Academic Education</span>
            </h3>

            <div className="space-y-4">
              {educationHistory.map((edu, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white dark:bg-[#1D1D1F] border border-[#E5E5EA] dark:border-[#333336] shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-mono font-medium text-[#86868B] dark:text-[#a1a1a6]">
                      {edu.period}
                    </span>
                    {edu.gpa && (
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-[#F5F5F7] dark:bg-[#2C2C2E] text-[#111111] dark:text-[#f5f5f7]">
                        {edu.gpa}
                      </span>
                    )}
                  </div>
                  <h4 className="text-base sm:text-lg font-semibold text-[#111111] dark:text-[#f5f5f7] tracking-tight">
                    {edu.degree}
                  </h4>
                  <p className="text-sm font-medium text-[#86868B] dark:text-[#a1a1a6] mt-0.5 mb-2">
                    {edu.institution}
                  </p>
                  {edu.description && (
                    <p className="text-xs sm:text-sm text-[#86868B] dark:text-[#a1a1a6] leading-relaxed">
                      {edu.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Block (7 cols) */}
          <div className="lg:col-span-7">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#86868B] dark:text-[#a1a1a6] mb-6">
              Certifications & Structured Training
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {certifications.map((cert, idx) => (
                <CertBadge key={idx} cert={cert} onSelect={setSelectedCert} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <CertModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
    </AnimatedSection>
  );
};
