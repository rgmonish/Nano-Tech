import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ShieldCheck, Zap, Leaf, DollarSign, Clock, ChevronDown, MessageSquare, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const FAQ: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'technology' | 'pricing' | 'process'>('all');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'All Questions', icon: <HelpCircle size={16} /> },
    { id: 'technology', label: 'Science & Tech', icon: <Zap size={16} /> },
    { id: 'process', label: 'Our Process', icon: <Clock size={16} /> },
    { id: 'pricing', label: 'Cost & Warranty', icon: <DollarSign size={16} /> },
  ];

  const faqs = [
    {
      category: 'technology',
      q: "How long does nano-coating protection last?",
      a: "Our nano-coating treatments typically last 12-15 years on roofing applications and 8-10 years on horizontal surfaces like decks and driveways. The exact lifespan depends on environmental exposure, surface type, and maintenance."
    },
    {
      category: 'process',
      q: "Can you rejuvenate any type of roof?",
      a: "Roof rejuvenation works best on asphalt shingle roofs that are structurally sound but showing signs of aging. Roofs with severe damage, missing shingles, or structural issues require repair or replacement before treatment. We offer free inspections to determine if your roof is a candidate."
    },
    {
      category: 'technology',
      q: "What is the difference between sealing and coating?",
      a: "Sealing penetrates the surface and creates a barrier within the material itself. Coating sits on top of the surface. Our nano-sealers penetrate at the molecular level, creating protection from within while maintaining the natural appearance and breathability of the material."
    },
    {
      category: 'process',
      q: "How soon can I use my surface after sealing?",
      a: "Walk-on surfaces like decks and driveways can be used after 24-48 hours. Full cure time is 7 days for optimal durability. Roofs can withstand light rain after 6 hours, but we recommend waiting 72 hours before heavy rain exposure."
    },
    {
      category: 'pricing',
      q: "Do you offer warranties on your work?",
      a: "Yes. All services include a workmanship warranty and many of our products carry manufacturer warranties. Roof rejuvenation includes a 5-year transferable warranty. New roof installations carry 10-year workmanship warranties plus manufacturer material warranties."
    },
    {
      category: 'pricing',
      q: "How much does roof rejuvenation cost compared to replacement?",
      a: "Roof rejuvenation typically costs 25-35% of a full replacement. For an average home, rejuvenation ranges from $2,800-$4,200 while replacement costs $12,000-$18,000. We provide detailed quotes after inspection."
    },
    {
      category: 'technology',
      q: "Is nano-coating environmentally safe?",
      a: "Yes. Our nano-coatings are water-based, low-VOC formulations that are safe for people, pets, and plants once cured. They contain no harsh solvents or toxic chemicals."
    },
    {
      category: 'process',
      q: "Can I apply these products myself?",
      a: "We do not recommend DIY application. Proper surface preparation, environmental conditions, and application technique are critical for performance. Incorrect application voids product warranties and can damage surfaces."
    }
  ];

  const filteredFaqs = activeCategory === 'all' 
    ? faqs 
    : faqs.filter(f => f.category === activeCategory);

  return (
    <div className="py-24 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
      <header className="mb-20">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4 mb-6"
        >
          <div className="h-[1px] w-12 bg-nano-pink"></div>
          <span className="text-xs font-black tracking-widest text-nano-pink font-mono uppercase">Knowledge Base</span>
        </motion.div>
        
        <h1 className="text-5xl md:text-8xl font-black mb-8 tracking-tighter text-white italic">
          Common <span className="bg-gradient-to-r from-nano-purple to-nano-pink bg-clip-text text-transparent not-italic">Questions.</span>
        </h1>
        <p className="text-xl text-gray-400 font-medium max-w-2xl leading-relaxed">
          The intersection of molecular science and home maintenance. Find answers to our most frequent inquiries.
        </p>
      </header>

      <div className="grid lg:grid-cols-[1fr_300px] gap-16 items-start">
        <div className="space-y-12">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id as any);
                  setOpenIndex(null);
                }}
                className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs font-black tracking-widest transition-all duration-300 border ${
                  activeCategory === cat.id 
                    ? 'bg-white text-black border-white' 
                    : 'bg-white/5 text-white/50 border-white/10 hover:border-white/30 hover:text-white'
                }`}
              >
                {cat.icon}
                {cat.label}
              </button>
            ))}
          </div>

          {/* FAQ List */}
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {filteredFaqs.map((faq, i) => {
                const isOpen = openIndex === i;
                return (
                  <motion.div
                    layout
                    key={faq.q}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className={`rounded-3xl border transition-all duration-500 overflow-hidden ${
                      isOpen ? 'liquid-glass border-white/20' : 'bg-black/40 border-white/5 hover:border-white/20'
                    }`}
                  >
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      className="w-full text-left p-8 flex items-center justify-between group"
                    >
                      <span className={`text-xl font-medium transition-colors duration-300 ${isOpen ? 'text-white' : 'text-white/70'}`}>
                        {faq.q}
                      </span>
                      <div className={`w-10 h-10 rounded-full border border-white/10 flex items-center justify-center transition-all duration-500 ${
                        isOpen ? 'bg-nano-pink border-nano-pink text-white rotate-180' : 'bg-white/5 text-white/30 group-hover:text-white group-hover:border-white/30'
                      }`}>
                        <ChevronDown size={18} strokeWidth={1.5} />
                      </div>
                    </button>
                    
                    <motion.div
                      initial={false}
                      animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-8 pb-8 pt-0 text-gray-400 text-lg leading-relaxed max-w-3xl">
                        {faq.a}
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-8 sticky top-32">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-8 rounded-3xl bg-gradient-to-br from-nano-purple/20 to-nano-pink/20 border border-white/10 relative overflow-hidden"
          >
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-nano-pink/20 blur-3xl rounded-full"></div>
            <MessageSquare size={32} className="mb-6 text-nano-pink" />
            <h3 className="text-xl font-bold text-white mb-4">Still have questions?</h3>
            <p className="text-white/60 mb-8 font-medium">Our technical specialists are ready to explain the science in greater detail.</p>
            <Link to="/contact" className="flex items-center justify-between group text-white font-black tracking-widest text-[10px] uppercase">
              <span>Contact Support</span>
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                <ArrowRight size={14} />
              </div>
            </Link>
          </motion.div>

          <div className="p-8 rounded-3xl liquid-glass border border-white/10">
            <h4 className="text-sm font-black tracking-widest text-white mb-6 uppercase">Why Science Matters</h4>
            <div className="space-y-6">
              {[
                { icon: <ShieldCheck size={18} className="text-nano-pink" />, label: "Certified Installers" },
                { icon: <Leaf size={18} className="text-nano-pink" />, label: "Eco-Safe Formula" },
                { icon: <Zap size={18} className="text-nano-pink" />, label: "Permanent Bonding" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 text-white/50 text-xs font-black tracking-widest uppercase">
                  {item.icon}
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
