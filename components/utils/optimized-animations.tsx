'use client';

import { motion, MotionProps } from 'framer-motion';
import { useReducedMotion } from 'framer-motion';
import { ReactNode } from 'react';

interface OptimizedMotionProps extends MotionProps {
  children: ReactNode;
  className?: string;
}

// Fade In Animation
export function FadeIn({ children, className = '', ...props }: OptimizedMotionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.5,
        ease: 'easeOut'
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// Scale In Animation
export function ScaleIn({ children, className = '', ...props }: OptimizedMotionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.5,
        ease: 'easeOut'
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// Slide In Animation
export function SlideIn({ 
  children, 
  direction = 'left',
  className = '', 
  ...props 
}: OptimizedMotionProps & { direction?: 'left' | 'right' | 'up' | 'down' }) {
  const shouldReduceMotion = useReducedMotion();

  const getInitialPosition = () => {
    if (shouldReduceMotion) return { x: 0, y: 0 };
    
    switch (direction) {
      case 'left': return { x: -50, y: 0 };
      case 'right': return { x: 50, y: 0 };
      case 'up': return { x: 0, y: -50 };
      case 'down': return { x: 0, y: 50 };
    }
  };

  const initial = getInitialPosition();

  return (
    <motion.div
      initial={{ opacity: 0, ...initial }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.6,
        ease: 'easeOut'
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// Stagger Container for Lists
export function StaggerContainer({ 
  children, 
  className = '',
  staggerDelay = 0.1 
}: { 
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: shouldReduceMotion ? 0 : staggerDelay
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Stagger Item for use with StaggerContainer
export function StaggerItem({ children, className = '' }: { children: ReactNode; className?: string }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
        visible: { opacity: 1, y: 0 }
      }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.5,
        ease: 'easeOut'
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Parallax Wrapper
export function ParallaxWrapper({ 
  children, 
  className = '',
  speed = 0.5 
}: { 
  children: ReactNode;
  className?: string;
  speed?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: 0 }}
      transition={{
        type: 'tween',
        ease: 'linear'
      }}
      style={{
        willChange: 'transform'
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Hover Scale Effect
export function HoverScale({ 
  children, 
  className = '',
  scale = 1.05 
}: { 
  children: ReactNode;
  className?: string;
  scale?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={{ scale: shouldReduceMotion ? 1 : scale }}
      whileTap={{ scale: shouldReduceMotion ? 1 : 0.95 }}
      transition={{
        type: 'spring',
        stiffness: 400,
        damping: 25
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}