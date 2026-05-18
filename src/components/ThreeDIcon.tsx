import React from 'react';
import { motion } from 'motion/react';

interface ThreeDIconProps {
  type: 'warranty' | 'hail' | 'treatment' | 'eco' | 'local' | 'financing';
  className?: string;
}

export const ThreeDIcon: React.FC<ThreeDIconProps> = ({ type, className = "w-12 h-12" }) => {
  const containerVariants = {
    hover: {
      rotateY: 15,
      rotateX: -15,
      scale: 1.1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  const floatingTransition = {
    y: {
      duration: 2,
      repeat: Infinity,
      repeatType: "mirror" as const,
      ease: "easeInOut"
    },
    rotateZ: {
      duration: 3,
      repeat: Infinity,
      repeatType: "mirror" as const,
      ease: "easeInOut"
    }
  };

  const renderIcon = () => {
    switch (type) {
      case 'warranty':
        return (
          <motion.svg 
            viewBox="0 0 100 100" 
            animate={{ y: [0, -5, 0], rotateZ: [-2, 2, -2] }}
            transition={floatingTransition}
            className="w-full h-full drop-shadow-[0_10px_15px_rgba(255,61,113,0.3)]"
          >
            <defs>
              <linearGradient id="warranty-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#A855F7" />
                <stop offset="100%" stopColor="#EC4899" />
              </linearGradient>
            </defs>
            <motion.path 
              d="M50 5 L90 25 L90 75 L50 95 L10 75 L10 25 Z" 
              fill="url(#warranty-grad)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5 }}
            />
            <path d="M30 50 L45 65 L70 35" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </motion.svg>
        );
      case 'hail':
        return (
          <motion.svg 
            viewBox="0 0 100 100" 
            animate={{ y: [0, -5, 0], scale: [1, 1.05, 1] }}
            transition={floatingTransition}
            className="w-full h-full drop-shadow-[0_10px_15px_rgba(168,85,247,0.3)]"
          >
            <defs>
              <linearGradient id="hail-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#4F46E5" />
                <stop offset="100%" stopColor="#A855F7" />
              </linearGradient>
            </defs>
            <circle cx="50" cy="40" r="30" fill="url(#hail-grad)" />
            <motion.circle 
              cx="40" cy="70" r="8" fill="white" 
              animate={{ y: [-10, 20], opacity: [0, 1, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
            <motion.circle 
              cx="60" cy="75" r="5" fill="white" 
              animate={{ y: [-10, 20], opacity: [0, 1, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "linear", delay: 0.3 }}
            />
            <motion.circle 
              cx="50" cy="80" r="6" fill="white" 
              animate={{ y: [-10, 20], opacity: [0, 1, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "linear", delay: 0.6 }}
            />
          </motion.svg>
        );
      case 'treatment':
        return (
          <motion.svg 
            viewBox="0 0 100 100" 
            animate={{ rotateY: [0, 180, 360] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="w-full h-full drop-shadow-[0_10px_15px_rgba(236,72,153,0.3)]"
          >
             <defs>
              <radialGradient id="drop-grad">
                <stop offset="0%" stopColor="#EC4899" />
                <stop offset="100%" stopColor="#818CF8" />
              </radialGradient>
            </defs>
            <path d="M50 10 Q20 50 50 90 Q80 50 50 10 Z" fill="url(#drop-grad)" />
            <motion.circle 
              cx="50" cy="50" r="15" 
              fill="white" fillOpacity="0.2"
              animate={{ r: [10, 20, 10] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.svg>
        );
      case 'eco':
        return (
          <motion.svg 
            viewBox="0 0 100 100" 
            animate={{ rotate: [-10, 10, -10] }}
            transition={floatingTransition}
            className="w-full h-full drop-shadow-[0_10px_15px_rgba(34,197,94,0.3)]"
          >
            <path d="M50 10 C20 10 10 40 10 60 C10 90 50 90 50 90 C50 90 90 90 90 60 C90 40 80 10 50 10 Z" fill="#22C55E" />
            <path d="M50 10 L50 90" stroke="white" strokeWidth="2" strokeOpacity="0.3" />
            <motion.path 
              d="M50 30 L80 20" stroke="white" strokeWidth="4" strokeLinecap="round" strokeOpacity="0.5"
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.svg>
        );
      case 'local':
        return (
          <motion.svg 
            viewBox="0 0 100 100" 
            animate={{ y: [0, -10, 0] }}
            transition={floatingTransition}
            className="w-full h-full drop-shadow-[0_10px_15px_rgba(249,115,22,0.3)]"
          >
            <path d="M50 5 C30 5 15 20 15 40 C15 70 50 95 50 95 C50 95 85 70 85 40 C85 20 70 5 50 5 Z" fill="#F97316" />
            <circle cx="50" cy="40" r="15" fill="white" />
            <motion.circle 
              cx="50" cy="40" r="25" 
              stroke="white" strokeWidth="2" fill="none"
              animate={{ scale: [1, 1.5], opacity: [1, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </motion.svg>
        );
      case 'financing':
        return (
          <motion.svg 
            viewBox="0 0 100 100" 
            animate={{ rotateX: [0, 20, 0] }}
            transition={floatingTransition}
            className="w-full h-full drop-shadow-[0_10px_15px_rgba(34,211,238,0.3)]"
          >
            <rect x="10" y="20" width="80" height="60" rx="10" fill="#0891B2" />
            <rect x="10" y="35" width="80" height="15" fill="black" fillOpacity="0.2" />
            <motion.rect 
              x="20" y="60" width="20" height="10" rx="2" fill="white" fillOpacity="0.5"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            <circle cx="75" cy="65" r="8" fill="#FBBF24" />
          </motion.svg>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div 
      variants={containerVariants}
      whileHover="hover"
      className={`${className} perspective-1000`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {renderIcon()}
    </motion.div>
  );
};
