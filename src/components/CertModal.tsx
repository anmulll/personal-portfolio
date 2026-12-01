import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, ArrowUpRight, X } from 'lucide-react';
import type { CertificationItem } from '../data/portfolio';

interface CertModalProps {
  cert: CertificationItem | null;
  onClose: () => void;
}

export const CertModal: React.FC<CertModalProps> = ({ cert, onClose }) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (cert) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [cert, onClose]);

  const imgError = Boolean(cert?.image && failedSrc === cert.image);

  return (
    <AnimatePresence>
      {cert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="relative z-10 w-full max-w-3xl rounded-2xl bg-white dark:bg-[#1D1D1F] border border-[#E5E5EA] dark:border-[#333336] shadow-2xl overflow-hidden my-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-[#E5E5EA] dark:border-[#333336]">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#86868B] dark:text-[#a1a1a6] mb-1">
                  <span>{cert.issuer}</span>
                  <span>·</span>
                  <span className="font-mono">{cert.year}</span>
                  {cert.credentialId && (
                    <>
                      <span>·</span>
                      <span className="font-mono">ID: {cert.credentialId}</span>
                    </>
                  )}
                </div>
                <h3
                  id="cert-modal-title"
                  className="text-lg sm:text-xl font-semibold tracking-tight text-[#111111] dark:text-[#f5f5f7]"
                >
                  {cert.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="p-2 rounded-full text-[#86868B] hover:text-[#111111] dark:text-[#a1a1a6] dark:hover:text-white bg-[#F5F5F7] dark:bg-[#2C2C2E] hover:bg-[#E5E5EA] dark:hover:bg-[#333336] transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Full Certificate / Badge Image */}
            <div className="p-4 sm:p-6 bg-[#F5F5F7]/70 dark:bg-[#111113] flex items-center justify-center">
              {cert.image && !imgError ? (
                <img
                  src={cert.image}
                  alt={`${cert.title} ${cert.displayMode === 'badge' ? 'badge' : 'certificate'}`}
                  onError={() => setFailedSrc(cert.image ?? null)}
                  className={
                    cert.displayMode === 'badge'
                      ? 'max-h-[340px] w-auto max-w-full object-contain rounded-2xl shadow-lg my-4'
                      : 'w-full max-h-[65vh] object-contain rounded-xl border border-[#E5E5EA] dark:border-[#2C2C2E] shadow-md bg-white dark:bg-[#1D1D1F]'
                  }
                />
              ) : (
                <div className="w-full py-14 px-6 rounded-xl border border-dashed border-[#D1D1D6] dark:border-[#333336] flex flex-col items-center justify-center text-center text-[#86868B] dark:text-[#a1a1a6]">
                  <div className="w-12 h-12 rounded-xl bg-white dark:bg-[#2C2C2E] border border-[#E5E5EA] dark:border-[#333336] flex items-center justify-center mb-3 text-[#111111] dark:text-[#f5f5f7]">
                    <Award className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-medium text-[#111111] dark:text-[#f5f5f7]">
                    Certificate image not added yet
                  </p>
                  {cert.image && (
                    <code className="mt-2 px-2.5 py-1 rounded-md text-[11px] font-mono bg-white dark:bg-[#1D1D1F] border border-[#E5E5EA] dark:border-[#333336]">
                      public{cert.image}
                    </code>
                  )}
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-end gap-2.5 p-4 sm:px-6 border-t border-[#E5E5EA] dark:border-[#333336]">
              {cert.url && (
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-[#111111] text-white dark:bg-[#f5f5f7] dark:text-[#111111] hover:opacity-90 transition-opacity"
                >
                  <span>Verify Credential</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-[#F5F5F7] dark:bg-[#2C2C2E] text-[#111111] dark:text-[#f5f5f7] hover:bg-[#E5E5EA] dark:hover:bg-[#333336] transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
