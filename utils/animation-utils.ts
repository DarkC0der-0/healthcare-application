import { Variants } from 'framer-motion';

// Shared animation variants for consistent animations across components
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.5 }
  }
};

export const slideIn = (direction: 'left' | 'right' | 'up' | 'down', delay: number = 0): Variants => {
  const directionMap = {
    left: { x: -50, y: 0 },
    right: { x: 50, y: 0 },
    up: { x: 0, y: -50 },
    down: { x: 0, y: 50 }
  };
  
  return {
    hidden: { 
      ...directionMap[direction], 
      opacity: 0 
    },
    visible: { 
      x: 0, 
      y: 0, 
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
        delay
      }
    }
  };
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export const pulseAnimation: Variants = {
  hidden: { scale: 0.95, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      yoyo: Infinity,
      duration: 2,
      ease: "easeInOut"
    }
  }
};

export const rotateIn: Variants = {
  hidden: { rotate: -10, opacity: 0 },
  visible: {
    rotate: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 10
    }
  }
};

export const scaleIn: Variants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15
    }
  }
};

export const floatAnimation: Variants = {
  hidden: { y: 0 },
  visible: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      repeatType: 'loop',
      ease: 'easeInOut'
    }
  }
};

export const waveAnimation: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { type: "spring", duration: 1.5, bounce: 0 },
      opacity: { duration: 0.5 }
    }
  }
};

export const drawPath: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { type: "spring", duration: 2, bounce: 0 },
      opacity: { duration: 0.5 }
    }
  }
};

export const shimmer: Variants = {
  hidden: { 
    backgroundPosition: '0% 0%',
    opacity: 0.3
  },
  visible: { 
    backgroundPosition: ['0% 0%', '100% 100%'],
    opacity: 1,
    transition: { 
      backgroundPosition: {
        repeat: Infinity,
        duration: 1.5,
        ease: "linear"
      }
    }
  }
};

// Complex 3D rotation for cards and elements
export const rotate3d: Variants = {
  hidden: { 
    rotateX: 10, 
    rotateY: -10, 
    opacity: 0 
  },
  visible: {
    rotateX: 0,
    rotateY: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15
    }
  },
  hover: {
    rotateX: 5,
    rotateY: 5,
    scale: 1.05,
    transition: {
      type: 'spring',
      stiffness: 400,
      damping: 10
    }
  }
};

// Animated gradient background
export const gradientFlow = {
  hidden: { 
    backgroundPosition: '0% 50%',
    opacity: 0.7
  },
  visible: { 
    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
    opacity: 1,
    transition: { 
      backgroundPosition: {
        repeat: Infinity,
        duration: 10,
        ease: "linear"
      }
    }
  }
};
