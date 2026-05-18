import React from 'react';
import { motion } from 'motion/react';
import { Shield, Clock, DollarSign, Droplets, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const RoofRejuvenation: React.FC = () => {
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
          Roof <br/><span className="bg-gradient-to-r from-nano-purple to-nano-pink bg-clip-text text-transparent not-italic">Rejuvenation.</span>
        </motion.h1>
        <p className="text-2xl text-gray-400 max-w-3xl leading-relaxed font-light mb-12">
          Defy the aging process of asphalt. Our molecular treatment is an architectural breakthrough, architecting bonds that restore integrity where time has eroded it.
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
          className="relative"
        >
           <div className="aspect-[4/5] rounded-[3rem] overflow-hidden liquid-glass border border-white/10 group bg-black relative">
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
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
              <div className="absolute bottom-12 left-12 right-12">
                 <h3 className="text-3xl font-black text-white italic mb-2">Molecular Bonding</h3>
                 <p className="text-white/60 font-medium">Reversing decades of thermal degradation in minutes.</p>
              </div>
           </div>
           
           {/* Floating Stat */}
           <div className="absolute -bottom-6 -right-6 md:-bottom-8 md:-right-8 p-6 md:p-10 liquid-glass border border-white/20 rounded-[2rem] shadow-2xl backdrop-blur-3xl">
              <div className="text-3xl md:text-5xl font-black text-white mb-1 font-mono">12-15</div>
              <div className="text-xs font-mono tracking-widest text-nano-pink uppercase font-black">Years Added</div>
           </div>
        </motion.div>

        <div className="space-y-12">
            <div>
               <h2 className="text-2xl sm:text-4xl font-black mb-8 text-white italic">Restore your roof to like-new condition</h2>
               <div className="space-y-8 text-gray-400 text-lg leading-relaxed font-medium">
                  <p>
                    As asphalt shingles age, they lose the oils that keep them flexible and adhesive. This leads to brittleness, cracking, and eventual failure. Traditional solutions offer only temporary fixes or expensive replacement.
                  </p>
                  <p>
                    Our nano-rejuvenation treatment penetrates deep into shingle granules, restoring lost oils and creating a protective barrier at the molecular level. This reverses aging and extends your roof's service life by 05-15 years depends on condition of your roof.
                  </p>
               </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
               {[
                 { label: "Cost Offset", val: "-70%", icon: <DollarSign size={20}/> },
                 { label: "Stability", val: "100%", icon: <Shield size={20}/> }
               ].map((item, i) => (
                 <div key={i} className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 group hover:border-white/10 transition-all">
                    <div className="mb-4 text-nano-pink scale-75 origin-left">{item.icon}</div>
                    <div className="text-4xl font-black text-white mb-1 font-mono">{item.val}</div>
                    <div className="text-[10px] font-mono tracking-widest text-white/30 uppercase font-black">{item.label}</div>
                 </div>
               ))}
            </div>
        </div>
      </div>

      <section className="mb-40">
        <h2 className="text-5xl font-black mb-16 text-white italic text-center">Engineered Benefits.</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
           {[
             { title: "Financial Optimization", desc: "Average savings of $11,000 per residential property vs full replacement." },
             { title: "Granule Lockdown", desc: "Instantly stops shingle loss and shedding of protective protective layers." },
             { title: "UV Refraction", desc: "Adds a crystalline layer that reflects harmful radiation, reducing heat absorption." },
             { title: "Micro-Crack Sealing", desc: "Penetrates and heals thousands of microscopic structural compromises." },
             { title: "Weather Defiance", desc: "Increases resistance to wind uplift and impact during severe storm events." },
             { title: "Eco Responsibility", desc: "Keeps tons of asphalt out of landfills by extending current material lifecycle." }
           ].map((benefit, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="p-10 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all group"
             >
                <CheckCircle2 className="text-nano-pink mb-6 group-hover:scale-110 transition-transform" size={24} />
                <h4 className="text-xl font-bold mb-4 text-white uppercase tracking-tight">{benefit.title}</h4>
                <p className="text-gray-500 font-medium leading-relaxed">{benefit.desc}</p>
             </motion.div>
           ))}
        </div>
      </section>

      <section className="py-32 border-t border-white/10 text-center">
        <h2 className="text-5xl font-black mb-12 text-white italic">How we shield.</h2>
        <div className="grid md:grid-cols-4 gap-4">
           {[
             { step: "01", title: "Diagnostic", desc: "Molecular integrity assessment." },
             { step: "02", title: "Cleansing", desc: "Atmospheric debris removal." },
             { step: "03", title: "Infusion", desc: "Nano-compound pressurized application." },
             { step: "04", title: "Bonding", desc: "72-hour chemical stabilization." }
           ].map((item, i) => (
             <div key={i} className="p-8 rounded-3xl bg-white/[0.02] border border-white/5">
                <div className="text-3xl font-black mb-4 text-white/10 font-mono tracking-tighter">{item.step}</div>
                <h4 className="text-lg font-bold mb-2 text-white uppercase tracking-widest">{item.title}</h4>
                <p className="text-gray-500 text-sm font-medium">{item.desc}</p>
             </div>
           ))}
        </div>
      </section>
    </div>
  );
};
