import React from 'react';

const maskStyle: React.CSSProperties = {
  WebkitMaskImage:
    'radial-gradient(circle at 50% 10%, rgba(0,0,0,1), rgba(0,0,0,0.25) 42%, rgba(0,0,0,0) 74%)',
  maskImage:
    'radial-gradient(circle at 50% 10%, rgba(0,0,0,1), rgba(0,0,0,0.25) 42%, rgba(0,0,0,0) 74%)'
};

export const InteractiveBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      {/* Dotted background (Light mode) */}
      <div
        className="absolute inset-0 dark:hidden"
        style={{
          backgroundImage: 'radial-gradient(rgba(17,17,17,0.16) 0.85px, transparent 0.85px)',
          backgroundSize: '14px 14px',
          ...maskStyle
        }}
      />

      {/* Dotted background (Dark mode) */}
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.12) 0.85px, transparent 0.85px)',
          backgroundSize: '14px 14px',
          ...maskStyle
        }}
      />

      {/* Top atmospheric radial spotlight glow */}
      <div className="absolute -top-1/2 left-1/2 h-[120vmin] w-[120vmin] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(17,17,17,0.06),transparent_50%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(250,250,250,0.1),transparent_50%)] blur-[30px]" />
    </div>
  );
};
