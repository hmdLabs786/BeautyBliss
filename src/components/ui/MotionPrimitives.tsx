import React, { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
}

export const Tilt3DCard: React.FC<Tilt3DCardProps> = ({ children, className = '' }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [6, -6]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-6, 6]), {
    stiffness: 220,
    damping: 22,
  });

  const sheenX = useTransform(mouseX, [0, 1], ['0%', '100%']);
  const sheenY = useTransform(mouseY, [0, 1], ['0%', '100%']);
  const sheenBg = useMotionTemplate`radial-gradient(circle at ${sheenX} ${sheenY}, rgba(232,197,137,0.18), transparent 60%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
      }}
      className={`relative transition-shadow duration-300 ${className}`}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: sheenBg }}
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
      />
      {children}
    </motion.div>
  );
};

interface ScrollParallaxSectionProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}

export const ScrollParallaxSection: React.FC<ScrollParallaxSectionProps> = ({
  children,
  offset = 36,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
};

interface StaggerRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const StaggerReveal: React.FC<StaggerRevealProps> = ({
  children,
  delay = 0,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface MorphTabItem<T extends string> {
  value: T;
  label: string;
}

interface MorphFilterTabsProps<T extends string> {
  items: MorphTabItem<T>[];
  activeValue: T;
  onChange: (value: T) => void;
  layoutId?: string;
  dark?: boolean;
}

export function MorphFilterTabs<T extends string>({
  items,
  activeValue,
  onChange,
  layoutId = 'activePill',
  dark = false,
}: MorphFilterTabsProps<T>) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => {
        const isActive = item.value === activeValue;
        return (
          <button
            key={item.value}
            type="button"
            onClick={() => onChange(item.value)}
            className={`relative min-h-[40px] rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-colors cursor-pointer ${
              isActive
                ? dark
                  ? 'text-[#0D0A0C]'
                  : 'text-white'
                : dark
                  ? 'text-bg-primary/70 hover:text-bg-primary border border-bg-primary/15'
                  : 'text-text-muted hover:text-text-primary border border-border-subtle bg-white/60'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                className={`absolute inset-0 rounded-full ${
                  dark ? 'bg-aurelia-gold' : 'bg-bg-espresso'
                }`}
              />
            )}
            <span className="relative z-10">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
