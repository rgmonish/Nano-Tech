import React from 'react';
import { motion } from 'motion/react';
import { Trees, Droplets, Sun, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const WoodSealing: React.FC = () => {
  return (
    <div className="py-24 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto overflow-hidden">
      <header className="mb-24 relative">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-nano-purple/10 blur-[120px] rounded-full"></div>
        <Link to="/services" className="text-xs font-black font-mono text-gray-500 hover:text-white mb-12 inline-flex items-center gap-2 tracking-[0.2em] uppercase transition-colors">
          <div className="w-6 h-[1px] bg-gray-500"></div>
          All Services
        </Link>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-5xl md:text-7xl lg:text-9xl font-black mb-10 leading-[1.1] md:leading-[0.9] tracking-tighter text-white italic"
        >
          Organic <br/><span className="bg-gradient-to-r from-nano-purple to-nano-pink bg-clip-text text-transparent not-italic">Preservation.</span>
        </motion.h1>
        <p className="text-2xl text-gray-400 max-w-3xl leading-relaxed font-light mb-12">
          Cellular-level defiance against decay. We don't just coat wood—we architect high-performance internal matrices that preserve organic integrity while repelling the ravages of UV and moisture.
        </p>
        <div className="flex flex-wrap gap-4">
           <Link to="/contact" className="bg-white text-black px-12 py-5 rounded-2xl font-black tracking-[0.2em] text-xs hover:scale-105 transition-all duration-300 uppercase shadow-2xl">
              Connect Us
           </Link>
        </div>
      </header>

      <div className="grid lg:grid-cols-2 gap-20 mb-40 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative aspect-[4/3] rounded-[4rem] overflow-hidden group bg-black"
        >
           <video 
             autoPlay
             loop
             muted
             playsInline
             className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
           >
             <source src="https://player.vimeo.com/external/494252666.sd.mp4?s=bc65943666d6d84a7134375b6306509f61b7b04a&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
           </video>
           <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-40"></div>
           <div className="absolute inset-0 bg-gradient-to-tr from-black/60 to-transparent"></div>
           <div className="absolute bottom-12 left-12 flex items-center gap-6">
              <div className="p-6 liquid-glass border border-white/20 rounded-[2rem] shadow-2xl backdrop-blur-3xl">
                 <div className="text-4xl font-black text-white mb-1">10X</div>
                 <div className="text-[10px] font-mono tracking-widest text-nano-pink uppercase font-black">Durability</div>
              </div>
           </div>
        </motion.div>

        <div className="space-y-12">
            <div>
               <h2 className="text-4xl font-black mb-8 text-white italic">Beyond surface aesthetics.</h2>
               <div className="space-y-8 text-gray-400 text-xl font-light leading-relaxed">
                  <p>
                    Standard stains and sealers rely on surface tension. They quickly succumb to UV degradation and moisture-induced swelling, resulting in peeling, graying, and catastrophic rot.
                  </p>
                  <p>
                    Our nano-formulation migrates deep into the cellulose fibers of the wood, creating a covalent bond that is immune to surface wear.
                  </p>
               </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
               {[
                 { label: "UV Guard", val: "99%", icon: <Sun size={20}/> },
                 { label: "Hydro Repel", val: "100%", icon: <Droplets size={20}/> }
               ].map((item, i) => (
                 <div key={i} className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 group hover:border-white/10 transition-all">
                    <div className="mb-4 text-nano-pink scale-75 origin-left">{item.icon}</div>
                    <div className="text-3xl font-black text-white mb-1 font-mono tracking-tighter uppercase">{item.val}</div>
                    <div className="text-[10px] font-mono tracking-widest text-white/30 uppercase font-black">{item.label}</div>
                 </div>
               ))}
            </div>
        </div>
      </div>

      <section className="mb-40">
        <h2 className="text-5xl font-black mb-16 text-white italic text-center underline decoration-nano-pink/30 underline-offset-8">Applications.</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
           {[ "Premium Decks", "Cedar Fences", "Siding Panels", "Custom Furniture", "Modern Pergolas", "Wood Walkways" ].map((app, i) => (
             <div key={i} className="p-6 border border-white/5 rounded-2xl text-center group hover:bg-white transition-all">
                <span className="text-[9px] font-black tracking-[0.25em] text-gray-500 group-hover:text-black uppercase">{app}</span>
             </div>
           ))}
        </div>
      </section>

      <section className="p-20 rounded-[4rem] bg-gradient-to-br from-nano-purple/10 to-transparent border border-white/5 relative overflow-hidden flex flex-col items-center text-center">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none"></div>
         <h3 className="text-4xl font-black mb-6 text-white italic">Preserve the legacy of nature.</h3>
         <p className="text-gray-400 max-w-2xl mb-12 text-lg font-medium leading-relaxed">
           Annual molecular cleaning protocols keep your wood pristine for nearly a decade. No peeling. No flaking. Just pure structural and aesthetic integrity.
         </p>
         <div className="flex gap-4">
            <Link to="/contact" className="bg-white text-black px-12 py-5 rounded-2xl font-black tracking-[0.2em] text-xs hover:scale-105 transition-all duration-300 uppercase shadow-2xl">
               Book Assessment
            </Link>
         </div>
      </section>
    </div>
  );
};
