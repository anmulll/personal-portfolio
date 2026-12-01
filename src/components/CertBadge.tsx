import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Award, ArrowUpRight, ZoomIn } from 'lucide-react';
import type { CertificationItem } from '../data/portfolio';

interface CertBadgeProps {
  cert: CertificationItem;
  onSelect: (cert: CertificationItem) => void;
}

export const CertBadge: React.FC<CertBadgeProps> = ({ cert, onSelect }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(cert)}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 360, damping: 26 }}
      className="group flex flex-col text-left overflow-hidden rounded-xl bg-white dark:bg-[#1D1D1F] border border-[#E5E5EA] dark:border-[#333336] transition-shadow hover:border-[#111111]/30 dark:hover:border-white/30 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] dark:focus-visible:ring-white cursor-pointer"
    >
      {/* Certificate Image Thumbnail */}
      {cert.image && !imgError && (
        <div
          className={`relative w-full aspect-[16/10] overflow-hidden border-b border-[#E5E5EA]/70 dark:border-[#2C2C2E] ${
            cert.displayMode === 'badge'
              ? 'bg-[#F5F5F7] dark:bg-[#111113] flex items-center justify-center p-4 bg-[radial-gradient(circle_at_center,rgba(17,17,17,0.04),transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_70%)]'
              : 'bg-[#F5F5F7] dark:bg-[#141416]'
          }`}
        >
          <img
            src={cert.image}
            alt={`${cert.title} ${cert.displayMode === 'badge' ? 'badge' : 'certificate'}`}
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className={
              cert.displayMode === 'badge'
                ? 'h-full w-auto max-w-full object-contain rounded-lg drop-shadow-md transition-transform duration-500 ease-out group-hover:scale-110'
                : 'w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105'
            }
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300 flex items-center justify-center">
            <span className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-200 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 text-white text-[11px] font-medium backdrop-blur-md">
              <ZoomIn className="w-3.5 h-3.5" />
              {cert.displayMode === 'badge' ? 'View Badge' : 'View Certificate'}
            </span>
          </div>
        </div>
      )}

      {/* Card Metadata */}
      <div className="flex items-center gap-3 p-3.5 sm:p-4 w-full">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#F5F5F7] dark:bg-[#2C2C2E] shrink-0 text-[#111111] dark:text-[#f5f5f7]">
          <Award className="w-4 h-4" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h4 className="text-xs sm:text-sm font-semibold text-[#111111] dark:text-[#f5f5f7] leading-snug">
              {cert.title}
            </h4>
            {cert.url && (
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#86868B] dark:text-[#a1a1a6] group-hover:text-[#111111] dark:group-hover:text-white transition-colors" />
            )}
          </div>
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 mt-0.5 text-[11px] font-medium text-[#86868B] dark:text-[#a1a1a6]">
            <span>{cert.issuer}</span>
            <span>·</span>
            <span className="font-mono">{cert.year}</span>
          </div>
        </div>
      </div>
    </motion.button>
  );
};
