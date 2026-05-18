import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Building2, Layers, Droplets, ShieldCheck } from 'lucide-react';

export const FlatRoofing: React.FC = () => {
  return (
    <div className="py-24 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto overflow-hidden">
      <header className="mb-24 relative">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-nano-violet/10 blur-[120px] rounded-full"></div>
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
          Flat <br/><span className="bg-gradient-to-r from-nano-purple to-nano-violet bg-clip-text text-transparent not-italic">Membranes.</span>
        </motion.h1>
        <p className="text-2xl text-gray-400 max-w-3xl leading-relaxed font-light mb-12">
          Engineered precision for low-slope applications. Our membrane systems are architected to master the physics of standing water, ensuring zero infiltration in the most demanding climates.
        </p>
        <div className="flex flex-wrap gap-4">
           <Link to="/contact" className="bg-white text-black px-12 py-5 rounded-2xl font-black tracking-[0.2em] text-xs hover:scale-105 transition-all duration-300 uppercase shadow-2xl">
              Connect Us
           </Link>
        </div>
      </header>

      <div className="grid lg:grid-cols-3 gap-6 mb-40">
         {[
           { title: "Dual Sector", desc: "Advanced solutions optimized for both high-end residential and heavy commercial low-slope requirements.", icon: <Building2 size={24} /> },
           { title: "Hydrological Defense", desc: "Membrane systems engineered to handle continuous immersion and high-velocity runoff.", icon: <Droplets size={24} /> },
           { title: "Decade Longevity", desc: "Properly architected systems exceeding 25+ years of operational service life with zero failure.", icon: <ShieldCheck size={24} /> }
         ].map((item, i) => (
           <div key={i} className="p-12 rounded-[2.5rem] bg-white/[0.02] border border-white/5 group hover:border-white/10 transition-all duration-500">
              <div className="mb-8 w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-white/40 group-hover:bg-nano-violet group-hover:text-white transition-all duration-500">
                {item.icon}
              </div>
              <h3 className="text-2xl font-black mb-4 text-white italic uppercase tracking-tight">{item.title}</h3>
              <p className="text-gray-500 font-medium leading-relaxed">{item.desc}</p>
           </div>
         ))}
      </div>

      <section className="grid lg:grid-cols-2 gap-20 items-center mb-40">
         <motion.div 
           initial={{ opacity: 0, x: -30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="relative"
         >
            <div className="aspect-video rounded-[3rem] overflow-hidden liquid-glass border border-white/10 group mb-6 bg-black">
               <video 
                 autoPlay
                 loop
                 muted
                 playsInline
                 className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 transition-all duration-1000"
               >
                 <source src="https://player.vimeo.com/external/459389137.sd.mp4?s=912069ed656890453c8862ef6a2ad185c000e303&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
               </video>
               <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-40"></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
               {[ "TPO Systems", "EPDM Rubber", "PVC Membrane", "Modified Bitumen" ].map((mat, i) => (
                 <div key={i} className="p-6 liquid-glass border border-white/5 rounded-2xl text-center group hover:bg-white hover:text-black transition-all">
                    <span className="text-[10px] font-black tracking-widest uppercase">{mat}</span>
                 </div>
               ))}
            </div>
         </motion.div>

         <div>
            <h2 className="text-5xl font-black mb-10 text-white italic">Zero Infiltration.</h2>
            <div className="space-y-10">
               <p className="text-gray-400 text-xl font-light leading-relaxed">
                 Flat roofs face extreme hydrostatic pressure. We eliminate failure points by using seam-welded technology and custom tapered insulation that creates artificial slope where none exists.
               </p>
               <div className="space-y-6">
                  {[
                    { t: "Seam-Welding", desc: "Chemical or heat-bonded seams that are stronger than the material itself." },
                    { t: "Tapered Systems", desc: "Custom insulation geometry to ensure zero-point ponding." }
                  ].map((item, i) => (
                    <div key={i} className="p-8 rounded-3xl bg-white/[0.02] border border-white/5">
                       <h4 className="text-sm font-black text-white uppercase tracking-widest mb-2 italic">{item.t}</h4>
                       <p className="text-gray-500 text-sm">{item.desc}</p>
                    </div>
                  ))}
               </div>
            </div>
         </div>
      </section>

      <div className="p-20 rounded-[4rem] liquid-glass border border-white/10 relative overflow-hidden flex flex-col items-center text-center">
         <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-nano-violet to-transparent opacity-50"></div>
         <h3 className="text-4xl font-black mb-6 text-white italic">Calibrate your defense.</h3>
         <p className="text-gray-400 max-w-2xl mb-12 text-lg font-medium">Schedule a diagnostic slope assessment to determine the molecular integrity of your current membrane system.</p>
         <Link to="/contact" className="bg-white text-black px-16 py-6 rounded-2xl font-black tracking-[0.25em] text-xs hover:scale-105 transition-all duration-300 uppercase shadow-2xl">
            Book Assessment
         </Link>
      </div>
    </div>
  );
};
