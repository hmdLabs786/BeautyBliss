import React from 'react';

interface BrandMonogramProps {
  light?: boolean;
  showSubtext?: boolean;
}

export const BrandMonogram: React.FC<BrandMonogramProps> = ({
  light = false,
  showSubtext = true,
}) => {
  return (
    <div className="inline-flex items-center gap-3">
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="0.75"
          y="0.75"
          width="34.5"
          height="34.5"
          stroke="#C5A059"
          strokeWidth="1"
        />
        <text
          x="10"
          y="24"
          fill={light ? '#FAF7F2' : '#23201E'}
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontSize="19"
          fontWeight="600"
          letterSpacing="-1"
        >
          B
        </text>
        <text
          x="17"
          y="26"
          fill="#C5A059"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontSize="19"
          fontWeight="600"
          fontStyle="italic"
        >
          B
        </text>
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-editorial text-xl font-semibold tracking-[0.18em] uppercase ${
            light ? 'text-bg-primary' : 'text-text-primary'
          }`}
        >
          BeautyBliss
        </span>
        {showSubtext && (
          <span
            className={`mt-1 text-[9px] font-medium tracking-[0.26em] uppercase ${
              light ? 'text-bg-primary/65' : 'text-text-muted'
            }`}
          >
            Clifton · Karachi
          </span>
        )}
      </div>
    </div>
  );
};
