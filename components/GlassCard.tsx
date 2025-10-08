
import React, { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = '' }) => {
  return (
    <div className={`bg-white/40 backdrop-blur-xl rounded-2xl shadow-lg border border-white/20 p-6 ${className}`}>
      {children}
    </div>
  );
};

export default GlassCard;
