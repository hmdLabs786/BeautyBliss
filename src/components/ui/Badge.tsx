import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'rose' | 'gold' | 'success' | 'muted';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  className = '',
}) => {
  const variants = {
    default: 'bg-bg-secondary text-text-primary border-border-subtle',
    rose: 'bg-accent-primary/15 text-accent-primary-hover border-accent-primary/30',
    gold: 'bg-accent-subtle/15 text-accent-subtle border-accent-subtle/30',
    success: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    muted: 'bg-bg-primary text-text-muted border-border-subtle',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-medium tracking-wide ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
