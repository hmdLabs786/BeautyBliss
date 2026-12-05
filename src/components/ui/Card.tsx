import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div
      className={`rounded-2xl border border-border-subtle bg-white/70 backdrop-blur-sm p-6 shadow-xs ${className}`}
    >
      {children}
    </div>
  );
};
