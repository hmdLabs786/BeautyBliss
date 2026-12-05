import React from 'react';

interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export const PageWrapper: React.FC<PageWrapperProps> = ({ children, className = '' }) => {
  return (
    <main
      className={`mx-auto w-full max-w-6xl px-5 sm:px-6 py-10 transition-opacity duration-300 ${className}`}
    >
      {children}
    </main>
  );
};
