import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

export const SKYFORGE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  x?: number;
  y?: number;
}

export function Reveal({ children, className = '', delay = 0, x = 0, y = 20 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.55, delay, ease: SKYFORGE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
