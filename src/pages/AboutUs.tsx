import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Compass, Focus, Atom, Users, Target, Rocket } from 'lucide-react';
import { GoNanoLogo } from '../components/GoNanoLogo';

export const AboutUs: React.FC = () => {
  return (
    <div className="py-24 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto overflow-hidden">
      {/* Hero Section - Pure Typography & Motion */}
      <section className="mb-32 relative text-center max-w-4xl mx-auto">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-nano-purple/5 to-nano-pink/5 blur-[120px] rounded-full pointer-events-none"></div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center"
        >
          <div className="mb-12 opacity-90 transition-opacity">
            <GoNanoLogo className="h-16 w-auto" />
          </div>
          
          <div className="flex items-center gap-4 mb-8">
            <div className="h-[1px] w-8 bg-nano-pink"></div>
            <span className="text-xs font-black tracking-[0.4em] text-nano-pink font-mono uppercase">Our Manifesto</span>
            <div className="h-[1px] w-8 bg-nano-pink"></div>
          </div>
          
          <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-9xl font-black mb-12 leading-[1.1] md:leading-[0.9] tracking-tighter text-white italic">
            Protecting <br/><span className="bg-gradient-to-r from-nano-purple to-nano-pink bg-clip-text text-transparent not-italic">Infrastructure in Canada.</span>
          </h1>
          
          <p className="text-2xl text-gray-300 leading-relaxed font-light mb-10 max-w-2xl px-4">
            Based in Calgary, we architect molecular bonds that defy the traditional lifecycle of building materials across Canada.
          </p>

          <div className="flex flex-wrap justify-center gap-12 border-y border-white/5 py-12 w-full">
            {[
              { label: "Founded", val: "2018" },
              { label: "Research", val: "30mo" },
              { label: "Formula", val: "v7.2" },
              { label: "Bonding", val: "99.9%" }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-black text-white mb-1 font-mono">{stat.val}</div>
                <div className="text-[10px] font-black tracking-widest text-white/30 font-mono uppercase">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Grid: Core Excellence */}
      <section className="mb-40">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <h2 className="text-4xl font-medium text-white italic">The Philosophy of Permanent Protection</h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            Founded with a mission to eliminate the waste and recurring costs of property maintenance through advanced molecular science. We believe building materials should last as long as the structures they protect.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { 
              title: "Our Mission", 
              icon: <Target className="text-nano-purple" size={32} strokeWidth={1} />,
              desc: "Engineered solutions for the next century of infrastructure."
            },
            { 
              title: "Our Vision", 
              icon: <Focus className="text-nano-pink" size={32} strokeWidth={1} />,
              desc: "A world where surface replacement is a choice, not an inevitability."
            },
            { 
              title: "Our Values", 
              icon: <Compass className="text-nano-violet" size={32} strokeWidth={1} />,
              desc: "Integrity in the formula. Precision in the application. Warranty in the result."
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-10 rounded-[2.5rem] bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-500"
            >
              <div className="mb-8">{item.icon}</div>
              <h3 className="text-2xl font-bold mb-4 text-white">{item.title}</h3>
              <p className="text-gray-400 font-medium leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Minimal Narrative Timeline */}
      <section className="mb-40 max-w-4xl mx-auto">
        <div className="flex flex-col items-center text-center mb-20">
          <div className="w-[1px] h-20 bg-gradient-to-b from-transparent to-nano-pink mb-8"></div>
          <h3 className="text-5xl font-medium text-white italic">The Path Forward.</h3>
        </div>
        
        <div className="relative border-l border-white/5 pl-12 space-y-24">
          {[
            { year: "2018", title: "The Molecular Catalyst", desc: "Nano Tech is established in Seattle as a joint research venture between polymer chemists and structural engineers." },
            { year: "2020", title: "Covalent Bond Breakthrough", desc: "Scientific validation of our proprietary molecular shingle treatment, extending shingle life by up to 15 years in lab conditions." },
            { year: "2024", title: "Structural Integration", desc: "Launch of our complete architectural surface protection system, covering asphalt, concrete, and wood under a single nano-shield." }
          ].map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute top-2 -left-[53px] w-2.5 h-2.5 rounded-full bg-nano-pink shadow-[0_0_15px_rgba(236,72,153,0.5)]"></div>
              <div className="text-nano-pink font-mono text-sm tracking-widest font-black mb-2 uppercase">{step.year}</div>
              <h4 className="text-3xl font-bold text-white mb-4">{step.title}</h4>
              <p className="text-gray-400 text-lg leading-relaxed max-w-2xl">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Simplified CTA */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="p-16 rounded-[3rem] liquid-glass border border-white/10 text-center relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-nano-purple/10 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-nano-pink/10 blur-[100px] rounded-full pointer-events-none"></div>
        
        <div className="relative z-10">
          <Rocket className="text-nano-pink mx-auto mb-8" size={48} strokeWidth={1} />
          <h2 className="text-4xl md:text-6xl font-black mb-8 italic text-white leading-tight">Elevate your architectural <br/>longevity today.</h2>
          <Link 
            to="/contact" 
            className="inline-flex bg-white text-black px-16 py-6 rounded-2xl font-black tracking-[0.2em] text-xs hover:scale-105 transition-all duration-300 uppercase shadow-2xl"
          >
            Initiate Assessment
          </Link>
        </div>
      </motion.div>
    </div>
  );
};
