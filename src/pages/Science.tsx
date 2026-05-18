import React from 'react';
import { motion } from 'motion/react';
import { Microscope, Zap, Waves, ShieldCheck, Atom } from 'lucide-react';
import { GoNanoLogo } from '../components/GoNanoLogo';

export const Science: React.FC = () => {
  return (
    <div className="py-24 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
      <header className="mb-24 text-center max-w-4xl mx-auto">
        <div className="mb-12 opacity-90 transition-opacity flex justify-center">
          <GoNanoLogo className="h-16 w-auto" />
        </div>
        <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-9xl font-black mb-8 tracking-tighter text-white italic leading-[1.1] md:leading-[0.9]">Advanced<br/><span className="bg-gradient-to-r from-nano-purple to-nano-pink bg-clip-text text-transparent not-italic">Science for Canada</span></h1>
        <p className="text-xl text-gray-400 font-medium">
          How our proprietary nano-coating technology delivers protection engineered for the harsh Canadian climate.
        </p>
      </header>

      {/* Hero Grid for Science */}
      <div className="grid lg:grid-cols-2 gap-8 mb-32">
        <div className="p-12 rounded-3xl liquid-glass border border-white/10 flex flex-col justify-between aspect-video lg:aspect-auto group hover:bg-white/5 transition-all duration-500">
          <Atom size={56} className="mb-6 text-nano-pink group-hover:rotate-180 transition-transform duration-1000" strokeWidth={1} />
          <div>
            <h3 className="text-3xl font-black tracking-tight mb-4 text-white">Nano-scale Particles</h3>
            <p className="text-gray-400 text-lg">
              Particles 1,000 times smaller than traditional sealers penetrate deep into material pores and bond at the molecular level, creating protection from the inside out.
            </p>
          </div>
        </div>
        <div className="p-12 rounded-3xl bg-gradient-to-br from-nano-purple to-nano-violet text-white flex flex-col justify-between aspect-video lg:aspect-auto shadow-2xl">
          <Zap size={56} className="mb-6 text-white" strokeWidth={1} />
          <div>
            <h3 className="text-3xl font-black tracking-tight mb-4">Covalent Bonding</h3>
            <p className="text-white/80 text-lg">
              Our coatings form permanent chemical bonds with the substrate molecules. This prevents the peeling, flaking, or washing away common with surface-level treatments.
            </p>
          </div>
        </div>
      </div>

      {/* Metrics Section */}
      <section className="mb-32">
        <div className="grid md:grid-cols-4 gap-8">
          {[
            { label: "Protection Duration", val: "12-15 yrs" },
            { label: "Water Repellency", val: "99.4%" },
            { label: "UV Resistance", val: "3,000 hrs" },
            { label: "Penetration Depth", val: "< 50nm" }
          ].map((m, i) => (
            <div key={i} className="text-center p-8 liquid-glass border border-white/10 rounded-2xl">
              <div className="text-4xl font-light mb-2 text-white">{m.val}</div>
              <div className="text-xs tracking-widest text-white/40 font-mono">{m.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Detailed Science */}
      <section className="grid lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-12">
          <div>
            <h3 className="text-2xl font-black tracking-tight mb-4 flex items-center gap-3 text-white"><ShieldCheck size={32} className="text-nano-pink" strokeWidth={1}/> Breathability</h3>
            <p className="text-gray-400 leading-relaxed font-medium">
              Traditional sealers create an impermeable surface barrier that traps moisture inside, leading to blistering and rot. Our nano-coatings modify surface energy at the molecular level, creating a hydrophobic effect while maintaining vapor permeability. Water cannot penetrate, but vapor can escape.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-black tracking-tight mb-4 flex items-center gap-3 text-white"><Waves size={32} className="text-nano-pink" strokeWidth={1}/> Surface Stability</h3>
            <p className="text-gray-400 leading-relaxed font-medium">
              Nano-coatings maintain their properties from -40°C to 80°C. The chemical bonds are not affected by thermal expansion and contraction, preventing the cracking and debonding that occurs during severe freeze-thaw cycles common in Calgary and Western Canada.
            </p>
          </div>
        </div>
        <div className="p-12 rounded-3xl liquid-glass border border-white/10 aspect-square flex items-center justify-center relative overflow-hidden">
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0,transparent_70%)] animate-pulse"></div>
           <div className="relative text-center">
              <div className="w-24 h-24 rounded-full border border-white/10 mx-auto mb-6 flex items-center justify-center">
                 <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.3)]"></div>
                 </div>
              </div>
              <div className="text-sm font-mono text-white/60 tracking-widest font-semibold">Molecular Core Stability</div>
           </div>
        </div>
      </section>
    </div>
  );
};
