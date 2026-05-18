import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Sparkles, Building, Layers3, Component, Leaf, Atom, ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Services: React.FC = () => {
  const services = [
      {
        id: 'roof-rejuvenation',
        title: "Roof Rejuvenation",
        icon: <Sparkles size={32} strokeWidth={1} />,
        desc: "Extend your roof lifespan by up to 15 years with our nano-rejuvenation treatment. Restore flexibility and seal micro-cracks.",
        link: "/services/roof-rejuvenation",
        benefits: ["Restores shingle oils", "Costs 70% less than replacement", "5-year transferable warranty"],
        image: "https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?auto=format&fit=crop&q=80&w=800",
        color: "from-nano-pink/20 to-transparent"
      },
      {
        id: 'residential',
        title: "Residential Roofing",
        icon: <Building size={32} strokeWidth={1} />,
        desc: "Complete roofing solutions including installation, repair, and maintenance for all major materials.",
        link: "/services/residential",
        benefits: ["Expert installations", "Storm damage repair", "Annual maintenance programs"],
        image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800",
        color: "from-nano-purple/20 to-transparent"
      },
      {
        id: 'flat-roofing',
        title: "Flat Roofing",
        icon: <Layers3 size={32} strokeWidth={1} />,
        desc: "Specialized systems for low-slope applications. Advanced membrane systems designed for the harsh Canadian climate.",
        link: "/services/flat",
        benefits: ["TPO & EPDM systems", "Superior waterproofing", "25+ year service lives"],
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
        color: "from-nano-violet/20 to-transparent"
      },
      {
        id: 'concrete-sealing',
        title: "Concrete Sealing",
        icon: <Component size={32} strokeWidth={1} />,
        desc: "Molecular-level protection for driveways and patios. Prevents moisture penetration and freeze-thaw damage.",
        link: "/services/concrete",
        benefits: ["Stops staining", "Reduces dusting", "8-10 year protection duration"],
        image: "https://images.unsplash.com/photo-1545193913-64e0dd04e433?auto=format&fit=crop&q=80&w=800",
        color: "from-nano-pink/10 to-transparent"
      },
      {
        id: 'wood-sealing',
        title: "Wood Sealing",
        icon: <Leaf size={32} strokeWidth={1} />,
        desc: "Preserve decks and fences with deep-penetrating sealers. Protects from within against rot and UV.",
        link: "/services/wood",
        benefits: ["No peeling or flaking", "UV graying protection", "Cellular-level bonding"],
        image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=800",
        color: "from-nano-purple/10 to-transparent"
      },
      {
        id: 'the-science',
        title: "The Science",
        icon: <Atom size={32} strokeWidth={1} />,
        desc: "The molecular engineering behind our products. Discover how to protect surfaces for decades.",
        link: "/science",
        benefits: ["Hydrophobic barriers", "Covalent bonding", "Atmospheric resistance"],
        image: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&q=80&w=800",
        color: "from-nano-violet/10 to-transparent"
      }
  ];

  return (
    <div className="py-24 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto overflow-hidden">
      <header className="mb-32 relative">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-nano-pink/5 blur-[120px] rounded-full"></div>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4 mb-8"
        >
          <div className="h-[1px] w-12 bg-nano-pink"></div>
          <span className="text-xs font-black tracking-[0.4em] text-nano-pink font-mono uppercase">Full Capabilities</span>
        </motion.div>
        
        <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-9xl font-black mb-12 tracking-tighter text-white italic leading-[1.1] md:leading-[0.9]">
          Power <br/><span className="bg-gradient-to-r from-nano-purple to-nano-pink bg-clip-text text-transparent not-italic">Shielding.</span>
        </h1>
        <p className="text-2xl text-gray-400 font-light max-w-2xl leading-relaxed">
          Comprehensive protection solutions for every surface of your property. Engineered to thrive in the challenging Canadian climate, from Calgary to the coast.
        </p>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, i) => (
          <motion.div 
            key={service.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`p-10 rounded-[3rem] bg-gradient-to-br ${service.color} border border-white/5 flex flex-col h-full hover:border-white/20 transition-all duration-700 group relative overflow-hidden`}
          >
            <div className="absolute inset-0 z-0">
               <motion.img 
                 animate={{ 
                   scale: [1.1, 1.2, 1.1],
                   x: [0, 5, 0],
                   y: [0, -5, 0]
                 }}
                 transition={{ 
                   duration: 20 + i * 5, 
                   repeat: Infinity, 
                   ease: "linear" 
                 }}
                 src={service.image} 
                 className="w-full h-full object-cover opacity-[0.03] group-hover:opacity-[0.12] transition-opacity duration-1000 grayscale group-hover:grayscale-0" 
                 alt={service.title}
               />
               <div className="absolute inset-0 bg-gradient-to-br from-black via-transparent to-black/80"></div>
            </div>

            <div className="relative z-10 flex flex-col h-full">
              <div className="mb-8 p-5 w-fit rounded-[2rem] bg-white/5 border border-white/10 text-white group-hover:scale-110 group-hover:bg-white group-hover:text-black transition-all duration-500">
                {service.icon}
              </div>
              
              <h3 className="text-3xl font-black tracking-tight mb-4 text-white italic">{service.title}</h3>
              <p className="text-gray-400 mb-10 flex-1 leading-relaxed font-medium text-lg">{service.desc}</p>
              
              <div className="space-y-4 mb-10 pb-10 border-b border-white/5">
                {service.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <ShieldCheck size={16} className="text-nano-pink" />
                    <span className="text-[10px] font-black tracking-widest text-white/50 uppercase">{benefit}</span>
                  </div>
                ))}
              </div>

              <Link 
                to={service.link} 
                className="group/btn flex items-center justify-between font-black tracking-[0.25em] text-[10px] text-white uppercase"
              >
                <span>Know more</span>
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover/btn:bg-white group-hover/btn:text-black transition-all duration-500">
                  <ArrowRight size={16} />
                </div>
              </Link>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Interactive Footer Block */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-32 p-16 rounded-[4rem] liquid-glass border border-white/10 relative overflow-hidden"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <h2 className="text-4xl font-black text-white mb-4 italic">Need a custom diagnostic?</h2>
            <p className="text-gray-400 text-lg font-medium">Our specialists use thermal scanning and moisture detection to find the exact molecular weaknesses in your surfaces.</p>
          </div>
          <div className="flex justify-md-end">
            <Link to="/contact" className="bg-white text-black px-12 py-5 rounded-2xl font-black tracking-[0.2em] text-xs hover:scale-105 transition-all duration-300 uppercase shadow-2xl">
              Book Assessment
            </Link>
          </div>
        </div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-nano-purple/10 blur-[100px] rounded-full"></div>
      </motion.div>
    </div>
  );
};
