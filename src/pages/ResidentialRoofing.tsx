import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Shield, Home as HomeIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ResidentialRoofing: React.FC = () => {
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
          Residential <br/><span className="bg-gradient-to-r from-nano-purple to-nano-pink bg-clip-text text-transparent not-italic">Systems.</span>
        </motion.h1>
        <p className="text-2xl text-gray-400 max-w-3xl leading-relaxed font-light mb-12">
          Structural integrity meets aesthetic precision. We engineer residential roofing systems that don't just shield your home—they redefine its relationship with the environment.
        </p>
        <div className="flex flex-wrap gap-4">
           <Link to="/contact" className="bg-white text-black px-12 py-5 rounded-2xl font-black tracking-[0.2em] text-xs hover:scale-105 transition-all duration-300 uppercase shadow-2xl">
              Connect Us
           </Link>
        </div>
      </header>

      <div className="grid lg:grid-cols-3 gap-6 mb-40">
         {[
           {
             title: "New Install",
             desc: "Complete tear-off and replacement with premium materials backed by comprehensive warranties.",
             icon: <HomeIcon size={24} />
           },
           {
             title: "Precision Repair",
             desc: "Expert repair of leaks, damaged shingles, flashing issues, and storm damage with surgical accuracy.",
             icon: <Shield size={24} />
           },
           {
             title: "Optimization",
             desc: "Annual inspections and performance programs to maintain peak structural integrity year-round.",
             icon: <CheckCircle2 size={24} />
           }
         ].map((service, i) => (
           <div key={i} className="p-12 rounded-[2.5rem] bg-white/[0.02] border border-white/5 group hover:border-white/10 transition-all duration-500">
              <div className="mb-8 w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-white/40 group-hover:bg-nano-purple group-hover:text-white transition-all duration-500">
                {service.icon}
              </div>
              <h3 className="text-2xl font-black mb-4 text-white italic uppercase tracking-tight">{service.title}</h3>
              <p className="text-gray-500 font-medium leading-relaxed">{service.desc}</p>
           </div>
         ))}
      </div>

      <section className="grid lg:grid-cols-2 gap-20 items-center mb-40">
         <motion.div 
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="relative aspect-square rounded-[4rem] overflow-hidden group bg-black"
         >
            <video 
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
            >
              <source src="https://player.vimeo.com/external/494252666.sd.mp4?s=bc65943666d6d84a7134375b6306509f61b7b04a&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-40"></div>
            <div className="absolute inset-0 bg-gradient-to-tr from-black/60 to-transparent"></div>
            <div className="absolute top-12 right-12 p-8 liquid-glass border border-white/20 rounded-full">
               <Shield size={32} className="text-nano-purple" />
            </div>
         </motion.div>

         <div>
            <h2 className="text-5xl font-black mb-10 text-white italic">The Standard of Excellence.</h2>
            <div className="space-y-10">
               <p className="text-gray-400 text-xl font-light leading-relaxed">
                 We combine traditional craftsmanship with modern materials science. Every residential system we install is architected to withstand the specific atmospheric pressures of the PNW.
               </p>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    "Asphalt, Metal & Slate",
                    "10-Year Labor Warranty",
                    "Certified GAF Installers",
                    "Licensed & Fully Insured",
                    "Clean-Site Technology",
                    "Thermal Drone Scans"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4">
                       <div className="w-2 h-2 rounded-full bg-nano-pink shadow-[0_0_8px_rgba(236,72,153,0.6)]"></div>
                       <span className="text-[11px] font-black tracking-widest text-white/60 uppercase">{item}</span>
                    </div>
                  ))}
               </div>
            </div>
         </div>
      </section>

      <div className="p-20 rounded-[4rem] bg-gradient-to-br from-nano-purple/5 to-transparent border border-white/5 relative overflow-hidden text-center">
         <h3 className="text-4xl font-black mb-6 text-white italic">Warranty Protection Protocol</h3>
         <p className="text-gray-400 max-w-2xl mx-auto mb-12 text-lg font-medium leading-relaxed">
           Our residential contracts include a 10-year workmanship guarantee covering all structural interfaces. Manufacturer material protection ranges up to 50 years.
         </p>
         <button className="bg-white text-black px-12 py-5 rounded-2xl font-black tracking-[0.2em] text-xs hover:scale-105 transition-all duration-300 uppercase">
            Download Warranty Info
         </button>
      </div>
    </div>
  );
};
