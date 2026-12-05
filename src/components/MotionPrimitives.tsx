import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;
export const IMAGE_EASE = [0.25, 0.46, 0.45, 0.94] as const;

interface RevealSectionProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  duration?: number;
}

/**
 * Scroll-triggered upward reveal matching the smooth deceleration of
 * Kaeme, Naya by Africa, and Everything Beauty GH.
 */
export const RevealSection: React.FC<RevealSectionProps> = ({
  children,
  delay = 0,
  yOffset = 22,
  duration = 0.68,
  className = '',
  ...rest
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

interface HeroRevealProps {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

/**
 * Immediate staggered entrance for above-the-fold hero elements.
 */
export const HeroReveal: React.FC<HeroRevealProps> = ({
  children,
  delay = 0,
  yOffset = 18,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  immediate?: boolean;
}

export const StaggerGroup: React.FC<StaggerGroupProps> = ({
  children,
  className = '',
  staggerDelay = 0.08,
  immediate = false,
}) => {
  const variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
      },
    },
  };

  if (immediate) {
    return (
      <motion.div
        variants={variants}
        initial="hidden"
        animate="visible"
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  yOffset?: number;
}

export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  className = '',
  yOffset = 20,
}) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: yOffset },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.62,
            ease: EDITORIAL_EASE,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface ImageMaskRevealProps {
  children: React.ReactNode;
  className?: string;
  immediate?: boolean;
  delay?: number;
}

/**
 * Gentle scale & opacity settle inspired by Naya by Africa image transitions.
 */
export const ImageMaskReveal: React.FC<ImageMaskRevealProps> = ({
  children,
  className = '',
  immediate = false,
  delay = 0.12,
}) => {
  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 1.045 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.95, delay, ease: IMAGE_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.04 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, delay, ease: IMAGE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
