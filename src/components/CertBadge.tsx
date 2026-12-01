import React from 'react';
import { Award, ArrowUpRight } from 'lucide-react';
import type { CertificationItem } from '../data/portfolio';

interface CertBadgeProps {
  cert: CertificationItem;
}

export const CertBadge: React.FC<CertBadgeProps> = ({ cert }) => {
  const content = (
    <>
      <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#F5F5F7] dark:bg-[#2C2C2E] shrink-0 text-[#111111] dark:text-[#f5f5f7]">
        <Award className="w-4 h-4" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h4 className="text-xs sm:text-sm font-semibold text-[#111111] dark:text-[#f5f5f7] leading-snug">
            {cert.title}
          </h4>
          {cert.url && (
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#86868B] dark:text-[#a1a1a6] group-hover:text-[#111111] dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          )}
        </div>
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 mt-0.5 text-[11px] font-medium text-[#86868B] dark:text-[#a1a1a6]">
          <span>{cert.issuer}</span>
          <span>·</span>
          <span className="font-mono">{cert.year}</span>
        </div>
      </div>
    </>
  );

  if (cert.url) {
    return (
      <a
        href={cert.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-3.5 p-4 rounded-xl bg-white dark:bg-[#1D1D1F] border border-[#E5E5EA] dark:border-[#333336] transition-all hover:border-[#111111]/30 dark:hover:border-white/30 hover:shadow-md"
      >
        {content}
      </a>
    );
  }

  return (
    <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white dark:bg-[#1D1D1F] border border-[#E5E5EA] dark:border-[#333336] transition-all hover:border-[#111111]/30 dark:hover:border-white/30">
      {content}
    </div>
  );
};
