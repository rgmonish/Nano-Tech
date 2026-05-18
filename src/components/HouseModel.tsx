import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const HouseModel: React.FC = () => {
  return (
    <div className="relative w-full aspect-video md:aspect-square flex items-center justify-center p-4 md:p-12 overflow-hidden rounded-[2.5rem] liquid-glass border border-white/10 group bg-black/20">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-gradient-to-br from-nano-purple/5 via-transparent to-nano-pink/5 opacity-50"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.03)_0%,transparent_100%)]"></div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

      {/* Floating Animation Container */}
      <motion.div 
        animate={{ 
          y: [0, -8, 0],
          rotateX: [2, 0, 2],
          rotateY: [-2, 2, -2]
        }}
        transition={{ 
          duration: 6, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="relative w-4/5 max-w-[400px] aspect-[4/3] z-10 preserve-3d"
        style={{ perspective: '1000px' }}
      >
        {/* Dynamic Shadow */}
        <motion.div 
          animate={{ 
            scale: [1, 0.9, 1],
            opacity: [0.3, 0.15, 0.3],
            y: [40, 48, 40]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-4/5 h-6 bg-black/60 blur-2xl rounded-full"
        />
        
        {/* House Walls - Minimal Modern */}
        <div className="absolute inset-0 bg-white/[0.03] border border-white/10 backdrop-blur-md rounded-xl overflow-hidden shadow-2xl">
          {/* Wall Highlights */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent"></div>
          
          {/* Windows */}
          <div className="absolute top-[40%] left-[15%] w-[20%] h-[25%] bg-white/[0.02] border border-white/10 flex items-center justify-center">
            <div className="w-[1px] h-full bg-white/5"></div>
            <div className="absolute w-full h-[1px] bg-white/5"></div>
          </div>
          <div className="absolute top-[40%] right-[15%] w-[20%] h-[25%] bg-white/[0.02] border border-white/10 flex items-center justify-center">
            <div className="w-[1px] h-full bg-white/5"></div>
            <div className="absolute w-full h-[1px] bg-white/5"></div>
          </div>
          
          {/* Modern Door */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[18%] h-[35%] bg-white/[0.05] border-t border-x border-white/20 flex flex-col items-center pt-2">
             <div className="w-1 h-1 rounded-full bg-white/20 self-end mr-1 mt-4"></div>
          </div>
        </div>

        {/* THE ROOF - Focal Element */}
        <div className="absolute -top-[45%] left-[-8%] w-[116%] h-[60%] flex drop-shadow-[0_25px_35px_rgba(0,0,0,0.5)]">
          {/* Left Roof Plane */}
          <div className="relative flex-1 bg-[#1a1a1a] border-y border-l border-white/30 skew-x-[35deg] origin-bottom-right z-20 overflow-hidden rounded-tl-lg">
             {/* Base Texture */}
             <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 4px, rgba(255,255,255,0.1) 4px, rgba(255,255,255,0.1) 5px)' }}></div>
             
             {/* FLOW EFFECT: Energy/Liquid */}
             <motion.div 
               animate={{ 
                 top: ['-100%', '200%'],
                 left: ['-50%', '150%'],
                 opacity: [0.3, 0.6, 0.3],
                 scale: [1, 1.1, 1]
               }}
               transition={{ 
                 top: { duration: 4, repeat: Infinity, ease: "linear" },
                 left: { duration: 4, repeat: Infinity, ease: "linear" },
                 opacity: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                 scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
               }}
               className="absolute w-full h-1/2 bg-gradient-to-b from-transparent via-nano-pink/40 to-transparent blur-xl"
             />

             {/* Tech Pulse Effect */}
             <motion.div
               animate={{
                 scale: [0.8, 1.2, 0.8],
                 opacity: [0, 0.3, 0],
               }}
               transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
               className="absolute inset-0 z-10"
               style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.3) 0%, transparent 70%)' }}
             />
             
             {/* Micro-particle flow */}
             <AnimatePresence>
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20, y: -20 }}
                    animate={{ 
                      opacity: [0, 1, 0],
                      x: [0, 150 + Math.random() * 50],
                      y: [0, 150 + Math.random() * 50],
                      scale: [0.3, 1, 0.3]
                    }}
                    transition={{ 
                      duration: 1.2 + Math.random() * 1, 
                      repeat: Infinity, 
                      delay: i * 0.2,
                      ease: "linear"
                    }}
                    className="absolute w-1 h-1 bg-nano-pink/90 rounded-full blur-[0.5px]"
                    style={{ left: `${Math.random() * 100}%`, top: '-10%' }}
                  />
                ))}
             </AnimatePresence>
          </div>
          
          {/* Right Roof Plane */}
          <div className="relative flex-1 bg-[#111] border-y border-r border-white/30 -skew-x-[35deg] origin-bottom-left z-20 overflow-hidden rounded-tr-lg ml-[-1px]">
             {/* Base Texture */}
             <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 4px, rgba(255,255,255,0.1) 4px, rgba(255,255,255,0.1) 5px)' }}></div>
             
             {/* FLOW EFFECT: Energy/Liquid */}
             <motion.div 
               animate={{ 
                 top: ['-100%', '200%'],
                 right: ['-50%', '150%'],
                 opacity: [0.3, 0.6, 0.3],
                 scale: [1, 1.1, 1]
               }}
               transition={{ 
                 top: { duration: 4.5, repeat: Infinity, ease: "linear" },
                 right: { duration: 4.5, repeat: Infinity, ease: "linear" },
                 opacity: { duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
                 scale: { duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
               }}
               className="absolute w-full h-1/2 bg-gradient-to-b from-transparent via-nano-purple/40 to-transparent blur-xl"
             />

             {/* Tech Pulse Effect */}
             <motion.div
               animate={{
                 scale: [0.8, 1.3, 0.8],
                 opacity: [0, 0.2, 0],
               }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
               className="absolute inset-0 z-10"
               style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.3) 0%, transparent 70%)' }}
             />
             
             {/* Wave-like pattern */}
             <motion.div 
               animate={{ 
                 opacity: [0.1, 0.4, 0.1],
                 scaleY: [1, 1.2, 1]
               }}
               transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
               className="absolute inset-0 bg-gradient-to-b from-nano-pink/5 to-transparent"
             />
          </div>
          
          {/* Ridge Line Sparkle */}
          <motion.div 
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] h-full bg-white/40 blur-[1px] z-30"
          />
          
          {/* Global Tech Shimmer / Energy Wave */}
          <motion.div 
            animate={{ 
              left: ['-50%', '150%'],
              opacity: [0, 0.5, 0]
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              repeatDelay: 2,
              ease: "easeInOut" 
            }}
            className="absolute top-0 w-64 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-35deg] blur-2xl z-40 pointer-events-none"
          />
        </div>
      </motion.div>
      
      {/* Molecular Bonding Particles Decorative */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              y: [0, -20, 0],
              x: [0, 10, 0],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{ 
              duration: 3 + Math.random() * 4, 
              repeat: Infinity, 
              delay: Math.random() * 5 
            }}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{ 
              left: `${Math.random() * 100}%`, 
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>
    </div>
  );
};
