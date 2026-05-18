import React from 'react';
import { AnimatedHeading } from '../components/AnimatedHeading';
import { FadeIn } from '../components/FadeIn';
import { ShieldCheck, Sparkles, Binary, ChevronRight, Microscope, Target, Layers3, Zap, Award, CloudLightning, Droplets, Leaf, Home as HomeIcon, Banknote, Atom } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { GoNanoLogo } from '../components/GoNanoLogo';
import { ThreeDIcon } from '../components/ThreeDIcon';

import { HouseModel } from '../components/HouseModel';

const sectionAnimation = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
};

export const Home: React.FC = () => {
  const openWhatsApp = () => {
    window.open('https://wa.me/14383400862', '_blank');
  };

  return (
    <>
      {/* Hero Section */}
      <header className="relative min-h-[calc(100vh-100px)] pt-20 px-6 md:px-12 lg:px-16 flex flex-col justify-center lg:justify-end pb-12 lg:pb-16 max-w-7xl mx-auto">
        <div className="lg:grid lg:grid-cols-2 lg:items-end w-full relative z-10">
          {/* Left Column */}
          <div className="mb-8 lg:mb-0">
            <FadeIn delay={200} duration={1000}>
              <div className="mb-8 opacity-80 hover:opacity-100 transition-opacity">
                <GoNanoLogo className="h-12 w-auto" />
              </div>
            </FadeIn>

            <AnimatedHeading 
              text={"Molecular Roof Protection\nfor Calgary & Canada."}
              className="hero-heading text-3xl sm:text-5xl md:text-[48px] lg:text-[56px] font-bold mb-6 text-white leading-[1.1]"
            />
            
            <FadeIn delay={800} duration={1000}>
              <p className="text-base md:text-lg text-white/80 mb-8 max-w-lg">
                Shield your residential and commercial assets with breakthrough nano-technology. Nano Roof Shield Tech Inc. delivers premium roofing rejuvenation and surface protection across Alberta.
              </p>
            </FadeIn>

            <FadeIn delay={1200} duration={1000}>
              <div className="flex flex-wrap gap-4">
                <Link 
                  to="/contact"
                  className="bg-gradient-to-r from-nano-purple to-nano-pink text-white px-10 py-4 rounded-xl font-black tracking-widest text-xs hover:brightness-110 transition-all duration-500 shadow-2xl flex items-center justify-center"
                >
                  Connect Us
                </Link>
                <Link to="/services" className="inline-flex items-center gap-2 font-black tracking-widest text-[10px] text-white group border border-white/30 px-10 py-4 rounded-xl bg-white/5 hover:bg-nano-pink/10 hover:border-nano-pink/40 transition-all duration-500 shadow-xl overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-nano-purple/0 via-nano-pink/5 to-nano-violet/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  <span className="relative z-10">Know more</span>
                </Link>
              </div>
            </FadeIn>
          </div>

          {/* Right Column */}
          <div className="flex items-end justify-start lg:justify-end mt-12 lg:mt-0">
            <FadeIn delay={1400} duration={1000}>
              <div className="liquid-glass border border-white/20 px-6 py-3 rounded-xl">
                <span className="text-lg md:text-xl lg:text-2xl font-light tracking-wide italic text-white">
                  Science. Protection. Precision.
                </span>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Sub-footer labels */}
        <div className="absolute bottom-4 left-6 md:left-12 lg:left-16 z-10 flex gap-6 opacity-60">
          <div className="text-[10px] tracking-widest font-mono text-white/70">Nano Roof Shield Tech Inc. Systems</div>
        </div>
      </header>

      {/* Features Bar */}
      <section className="bg-black py-16 px-6 md:px-12 lg:px-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 gap-y-12">
          {[
            { icon: <ShieldCheck size={20} className="text-nano-pink" />, text: "Up to 15-Year Warranty" },
            { icon: <CloudLightning size={20} className="text-nano-pink" />, text: "Hail Damage Protection" },
            { icon: <Droplets size={20} className="text-nano-pink" />, text: "Concrete & Wood Treatment" },
            { icon: <Leaf size={20} className="text-nano-pink" />, text: "Eco-Safe Formula" },
            { icon: <HomeIcon size={20} className="text-nano-pink" />, text: "Calgary Locally Owned" },
            { icon: <Banknote size={20} className="text-nano-pink" />, text: "Financing Available" }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center gap-3 group"
            >
              <div className="p-3 rounded-full bg-white/5 border border-white/10 group-hover:border-nano-pink/30 group-hover:bg-nano-pink/5 transition-all duration-500">
                {item.icon}
              </div>
              <span className="text-[10px] md:text-xs font-black tracking-widest text-white/70 group-hover:text-white transition-colors duration-500 max-w-[120px]">
                {item.text}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Section */}
      <motion.section 
        {...sectionAnimation}
        className="bg-black py-32 px-6 md:px-12 lg:px-16 border-y border-white/5 relative overflow-hidden"
      >
        {/* Technical Grid Background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black pointer-events-none"></div>
        
        {/* Artistic Background Blurs */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-nano-purple/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-nano-pink/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="mb-20 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-6 justify-center md:justify-start">
                <div className="w-12 h-[1px] bg-gradient-to-r from-nano-pink to-transparent"></div>
                <span className="text-[10px] font-black tracking-[0.4em] text-nano-pink uppercase font-mono">Premium Standards</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white tracking-tighter leading-tight italic">
                The Best Roofing <br/>
                <span className="bg-gradient-to-r from-nano-purple to-nano-pink bg-clip-text text-transparent not-italic">Protection in Calgary</span>
              </h2>
            </div>
            <p className="text-gray-400 text-lg max-w-md leading-relaxed md:pb-2">
              We combine cutting-edge technology with local Canadian expertise to deliver exceptional results for homeowners and businesses in Calgary and surrounding areas.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                title: "Up to 15-Year Warranty",
                desc: "Our molecular bonding technology ensures peak performance for over a decade, backed by an industry-leading guarantee.",
                icon: <ThreeDIcon type="warranty" />
              },
              {
                title: "Hail Damage Protection",
                desc: "Engineered to withstand the most aggressive weather patterns, providing a shield against severe impact and structural wear.",
                icon: <ThreeDIcon type="hail" />
              },
              {
                title: "Concrete & Wood Treatment",
                desc: "Surface-agnostic protection that penetrates deep into porous materials to prevent rot, mold, and environmental degradation.",
                icon: <ThreeDIcon type="treatment" />
              },
              {
                title: "Eco-Safe Formula",
                desc: "Cutting-edge chemistry designed with environmental responsibility in mind—high-performance protection that respects nature.",
                icon: <ThreeDIcon type="eco" />
              },
              {
                title: "Calgary Locally Owned",
                desc: "Rooted in the community, we understand Calgary's unique climate challenges and provide tailored local expertise.",
                icon: <ThreeDIcon type="local" />
              },
              {
                title: "Financing Available",
                desc: "Premium protection shouldn't be a hurdle. We offer flexible investment plans to help you preserve your property today.",
                icon: <ThreeDIcon type="financing" />
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ 
                  y: -10,
                }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.8,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className="group relative"
              >
                {/* Card Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="h-full p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/20 transition-all duration-500 relative z-10 backdrop-blur-sm overflow-hidden flex flex-col">
                  {/* Molecular background accent */}
                  <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/[0.02] rounded-full blur-2xl group-hover:bg-nano-pink/10 transition-all duration-700"></div>
                  
                  <div className="mb-8">
                    <div className="transform transition-all duration-500 group-hover:scale-110">
                      {item.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4 text-white tracking-tight group-hover:translate-x-1 transition-transform duration-500">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed font-normal mb-6 flex-grow">{item.desc}</p>
                  
                  <div className="flex items-center gap-2 pt-4 mt-auto border-t border-white/5 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                    <div className="h-[1px] flex-grow bg-gradient-to-r from-nano-pink to-transparent"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Surface Science Section */}
      <motion.section 
        {...sectionAnimation}
        className="py-32 px-6 md:px-12 lg:px-16 border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <HouseModel />
            
            <div className="absolute -bottom-6 -left-6 md:bottom-8 md:left-8 flex gap-4 z-20">
              <div className="p-4 liquid-glass rounded-xl text-center relative overflow-hidden group border border-white/20">
                <div className="relative z-10">
                  <div className="text-2xl font-bold text-white">10nm</div>
                  <div className="text-[10px] font-mono text-white/50">Particle Size</div>
                </div>
              </div>
              <div className="p-4 liquid-glass rounded-xl text-center border border-white/20">
                <div className="text-2xl font-bold text-white">100%</div>
                <div className="text-[10px] font-mono text-white/50">Vapor Open</div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          >
            <h2 className="text-sm tracking-[0.3em] text-white/40 mb-6 font-mono">The Science</h2>
            <h3 className="text-4xl md:text-5xl font-black mb-8 leading-tight text-white italic tracking-tighter">Molecular-level<br/><span className="text-nano-pink not-italic">surface bonding.</span></h3>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed italic">
              "Traditional sealants sit on top. We become part of the material."
            </p>
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 shrink-0 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                  <Microscope className="text-white" size={20} strokeWidth={1} />
                </div>
                <div>
                  <h4 className="text-xl font-black tracking-tight mb-2 text-white">Penetrative Shield</h4>
                  <p className="text-gray-400 font-medium">Our formula seeks out the microscopic pores in asphalt shingles, concrete, and wood, creating a permanent structural bond.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 shrink-0 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                  <Atom className="text-white" size={20} strokeWidth={1} />
                </div>
                <div>
                  <h4 className="text-xl font-black tracking-tight mb-2 text-white">Breathable Protection</h4>
                  <p className="text-gray-400 font-medium">Unlike paint or traditional oils, our nano-shield is "vapor open," allowing moisture to escape while blocking liquid water ingress.</p>
                </div>
              </div>
            </div>
            <Link to="/science" className="inline-flex items-center gap-2 mt-12 bg-white/5 border border-white/10 px-8 py-4 rounded-xl hover:bg-nano-pink/10 hover:border-nano-pink/40 transition-all group font-black tracking-widest text-[10px] text-white overflow-hidden relative duration-500 shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-r from-nano-purple/0 via-nano-pink/5 to-nano-violet/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              <span className="relative z-10">Know more</span> <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform relative z-10" />
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Featured Services Quick View */}
      <motion.section 
        {...sectionAnimation}
        className="py-24 px-6 md:px-12 lg:px-16 bg-black/40"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-sm tracking-widest text-white/40 mb-4 font-mono">Expert Solutions</h2>
              <h3 className="text-4xl font-medium mb-6 leading-tight text-white">Professional roofing that lasts decades.</h3>
              <p className="text-gray-400 text-lg mb-8">
                From emergency repairs to complete restorations, our team provides the Pacific Northwest with the most advanced surface protection available.
              </p>
            <Link to="/services" className="inline-flex items-center gap-2 text-white font-black tracking-[0.2em] text-[10px] group border-b border-nano-pink pb-1">
                Browse all services <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { 
                  to: "/services/residential", 
                  image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
                  alt: "Residential Roofing",
                  title: "Residential",
                  sub: "Home Protection"
                },
                { 
                  to: "/services/flat", 
                  image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
                  alt: "Commercial Flat Roofing",
                  title: "Commercial",
                  sub: "Flat Systems"
                },
                { 
                  to: "/services/concrete", 
                  image: "https://images.unsplash.com/photo-1536895058696-a69b1c7ba34f?auto=format&fit=crop&q=80&w=800",
                  alt: "Concrete & Wood Sealing",
                  title: "Specialty",
                  sub: "Concrete & Wood"
                },
                { 
                  to: "/science", 
                  image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=800",
                  alt: "Molecular Science",
                  title: "Science",
                  sub: "Nano Tech"
                }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ 
                    y: -10,
                    rotateX: 4,
                    rotateY: -4,
                    transition: { duration: 0.4, ease: "easeOut" }
                  }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * idx + 0.4 }}
                  className="perspective-1000"
                >
                  <Link to={item.to} className="group aspect-square relative overflow-hidden rounded-2xl border border-white/10 block bg-black text-white shadow-2xl transition-all duration-500 hover:border-white/30">
                    <motion.img
                      animate={{ 
                        scale: [1, 1.1, 1],
                        rotate: [0, 1, 0]
                      }}
                      transition={{ 
                        duration: 15 + idx * 2, 
                        repeat: Infinity, 
                        ease: "linear" 
                      }}
                      src={item.image}
                      alt={item.alt}
                      className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-110 transition-all duration-1000 grayscale group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 transition-opacity group-hover:opacity-60"></div>
                    
                    <div className="absolute inset-0 p-6 flex flex-col justify-end transform transition-all duration-500 group-hover:translate-x-2">
                      <div className="bg-white/10 backdrop-blur-md w-fit p-2 rounded-lg mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-50 group-hover:scale-100 origin-bottom-left">
                        <ChevronRight size={16} className="text-white" />
                      </div>
                      <h4 className="text-xl md:text-2xl font-black italic tracking-tighter text-white">{item.title}</h4>
                      <p className="text-[10px] mt-1 text-gray-300 font-mono tracking-[0.3em] uppercase opacity-70 group-hover:opacity-100">{item.sub}</p>
                      <div className="w-12 h-[2px] bg-gradient-to-r from-nano-purple to-nano-pink mt-4 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-700"></div>
                    </div>

                    {/* Animated Overlay Particles */}
                    <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
                      {[...Array(3)].map((_, i) => (
                        <motion.div
                          key={i}
                          animate={{ 
                            left: ['0%', '100%'],
                            top: [`${30 + i * 20}%`, `${40 + i * 20}%`],
                            opacity: [0, 1, 0]
                          }}
                          transition={{ 
                            duration: 2 + i, 
                            repeat: Infinity, 
                            delay: i * 0.5 
                          }}
                          className="absolute w-20 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        />
                      ))}
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* The Process Section */}
      <motion.section 
        {...sectionAnimation}
        className="py-24 px-6 md:px-12 lg:px-16 bg-black"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-sm tracking-[0.4em] text-white/40 mb-6 font-mono">Our Method</h2>
            <h3 className="text-4xl md:text-5xl font-medium text-white">Simplicity in execution.</h3>
          </div>

          <div className="grid md:grid-cols-4 gap-1">
            {[
              { step: "01", title: "Inspection", desc: "Digital drone assessment and physical shingle analysis." },
              { step: "02", title: "Preparation", desc: "Precision cleaning and debris removal for clear bonding." },
              { step: "03", title: "Application", desc: "Molecular treatment application via specialized nozzles." },
              { step: "04", title: "Verification", desc: "Post-application test and 15-year warranty certification." }
            ].map((step, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.3 }}
                className="group p-10 border border-white/5 hover:bg-white/5 transition-all relative"
              >
                <div className="text-6xl font-display font-bold opacity-5 mb-8 group-hover:opacity-10 transition-opacity text-white">{step.step}</div>
                <h4 className="text-xl font-medium mb-4 text-white">{step.title}</h4>
                <p className="text-sm text-gray-400 leading-relaxed">{step.desc}</p>
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-nano-purple to-nano-pink origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section 
        {...sectionAnimation}
        className="py-24 px-6 md:px-12 lg:px-16 bg-black border-t border-white/5"
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-medium mb-4 text-white">Client Feedback</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Hear from property owners who have experienced the Nano Roof Shield Tech Inc. difference.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                text: "The rejuvenation treatment saved us over $12,000 compared to a full roof replacement. The process was fast and the results are visible.",
                author: "Sarah Jenkins",
                location: "Seattle, WA"
              },
              {
                text: "We used the concrete sealer for our driveway two years ago. Water still beads up perfectly, and the staining from our old cars is a thing of the past.",
                author: "Marcus Thorne",
                location: "Portland, OR"
              },
              {
                text: "Exceptional craftsmanship. Their team was professional, and the nano-tech science behind their products is truly impressive.",
                author: "David Chen",
                location: "Vancouver, BC"
              }
            ].map((testimonial, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.3 }}
                className="p-8 rounded-2xl liquid-glass border border-white/10 italic flex flex-col justify-between hover:border-white/20 transition-all"
              >
                <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div>
                  <div className="font-medium text-white">{testimonial.author}</div>
                  <div className="text-xs text-nano-pink tracking-widest font-mono mt-1">{testimonial.location}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </>
  );
};
