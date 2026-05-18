import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Microscope } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ConcreteSealing: React.FC = () => {
  return (
    <div className="py-24 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto overflow-hidden">
      <header className="mb-24 relative">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-nano-pink/10 blur-[120px] rounded-full"></div>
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
          Concrete <br/><span className="bg-gradient-to-r from-nano-purple to-nano-pink bg-clip-text text-transparent not-italic">Infusion.</span>
        </motion.h1>
        <p className="text-2xl text-gray-400 max-w-3xl leading-relaxed font-light mb-12">
          Subterranean protection for your hardest surfaces. Our molecular sealers don't just sit on the surface—they become part of the mineral structure, architecting a permanent hydrophobic shield.
        </p>
        <div className="flex flex-wrap gap-4">
           <Link to="/contact" className="bg-white text-black px-12 py-5 rounded-2xl font-black tracking-[0.2em] text-xs hover:scale-105 transition-all duration-300 uppercase shadow-2xl">
              Connect Us
           </Link>
        </div>
      </header>

      <div className="grid lg:grid-cols-2 gap-20 mb-40 items-center">
        <div>
           <h2 className="text-5xl font-black mb-10 text-white italic leading-tight">Defense at the atomic scale.</h2>
           <div className="space-y-8 text-gray-400 text-xl font-light leading-relaxed">
              <p>
                Concrete is deceptively porous. Water and chlorides migrate through the capillary network, causing internal expansion, structural spalling, and cosmetic degradation.
              </p>
              <p>
                Our infusion technology reacts with the calcium hydroxide within the concrete to form a crystalline lattice. This reduces porosity by up to 98% while maintaining full breathability.
              </p>
           </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
           {[
             { title: "Cryogenic Defense", desc: "Prevents the hydraulic expansion that shatters concrete during freeze-thaw cycles." },
             { title: "Lipophobic Shield", desc: "Extreme resistance to oil, fuel, and chemical migration into the matrix." },
             { title: "Structural Life", desc: "Adds up to 20 years of operational life to driveways and structural slabs." }
           ].map((item, i) => (
             <div key={i} className="p-10 rounded-[2rem] bg-white/[0.02] border border-white/5 group hover:bg-white/[0.05] transition-all">
                <div className="flex items-center gap-6">
                   <div className="w-12 h-12 rounded-xl bg-nano-pink/10 flex items-center justify-center text-nano-pink">
                      <CheckCircle2 size={24} />
                   </div>
                   <div>
                      <h4 className="text-lg font-black text-white italic uppercase tracking-tight mb-1">{item.title}</h4>
                      <p className="text-gray-500 text-sm font-medium leading-relaxed">{item.desc}</p>
                   </div>
                </div>
             </div>
           ))}
        </div>
      </div>

      <section className="mb-40 relative">
         <h2 className="text-5xl font-black mb-16 text-white italic text-center underline decoration-nano-pink/30 underline-offset-8">Applications.</h2>
         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[ 
              { name: "Driveways", video: "https://player.vimeo.com/external/517316335.sd.mp4?s=69440623668e14652c4a307040443d34455f5fec&profile_id=164&oauth2_token_id=57447761" },
              { name: "Pool Decks", video: "https://player.vimeo.com/external/459389137.sd.mp4?s=912069ed656890453c8862ef6a2ad185c000e303&profile_id=164&oauth2_token_id=57447761" },
              { name: "Foundations", video: "https://player.vimeo.com/external/370331493.sd.mp4?s=338d488c28591997e68ee69165975db2aa9f037a&profile_id=164&oauth2_token_id=57447761" } 
            ].map((app, i) => (
              <div key={i} className="group relative aspect-video rounded-[2.5rem] overflow-hidden border border-white/10 bg-black">
                 <video
                   autoPlay
                   loop
                   muted
                   playsInline
                   className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 opacity-60"
                 >
                   <source src={app.video} type="video/mp4" />
                 </video>
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-60"></div>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-black text-white italic tracking-tighter uppercase relative z-10">{app.name}</span>
                 </div>
              </div>
            ))}
         </div>
      </section>

      <section className="p-20 rounded-[4rem] bg-white/[0.02] border border-white/5 relative overflow-hidden flex items-center gap-12">
         <div className="w-24 h-24 rounded-full bg-white flex flex-shrink-0 items-center justify-center text-black">
            <Microscope size={40} />
         </div>
         <div>
            <h3 className="text-3xl font-black mb-4 text-white italic">Molecular Stabilization</h3>
            <p className="text-gray-400 text-lg font-light leading-relaxed">
              Preparation is everything. We employ orbital diamond grinding and ionic cleansing to ensure the substrate is perfectly receptive to the infusion matrix. Full stabilization occurs within 72 hours.
            </p>
         </div>
      </section>
    </div>
  );
};
