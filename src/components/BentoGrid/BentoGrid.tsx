import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import './BentoGrid.css';

interface BentoGridProps {
  children: ReactNode;
  className?: string;
}

export function BentoGrid({ children, className = '' }: BentoGridProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={`bento-grid ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      className={`bento-grid ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.05,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

interface BentoCardProps {
  children: ReactNode;
  className?: string;
}

export function BentoCard({ children, className = '' }: BentoCardProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <article className={`bento-card ${className}`}>{children}</article>;
  }

  return (
    <motion.article
      className={`bento-card ${className}`}
      variants={{
        hidden: { opacity: 0, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
        },
      }}
    >
      {children}
    </motion.article>
  );
}
