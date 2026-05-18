import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShieldCheck, ChevronDown, Sparkles, Shield, Wind, Droplets, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoNanoLogo } from './GoNanoLogo';

interface NavbarProps {
  onQuoteClick: () => void;
  onChatClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onQuoteClick, onChatClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services', hasDropdown: true },
    { name: 'Blog', path: '/blog' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  const serviceLinks = [
    { name: 'Roof Rejuvenation', path: '/services/roof-rejuvenation', icon: <Sparkles size={14} /> },
    { name: 'Residential Roofing', path: '/services/residential', icon: <Shield size={14} /> },
    { name: 'Flat Roofing', path: '/services/flat', icon: <Wind size={14} /> },
    { name: 'Concrete Sealing', path: '/services/concrete', icon: <Droplets size={14} /> },
    { name: 'Wood Sealing', path: '/services/wood', icon: <Zap size={14} /> },
  ];

  return (
    <nav className="w-full px-6 md:px-12 lg:px-16 pt-6 relative z-50">
      <div className="liquid-glass rounded-xl px-4 py-2 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-4 group">
          <div className="relative w-12 h-12 flex items-center justify-center transform group-hover:rotate-[30deg] transition-all duration-700">
            {/* Logo Swirl inspired by image */}
            <div className="absolute inset-0 bg-gradient-to-tr from-nano-violet via-nano-purple to-nano-pink rounded-[40%_60%_70%_30%_/_40%_50%_60%_50%] animate-[spin_8s_linear_infinite] opacity-80 group-hover:scale-110 transition-transform"></div>
            <div className="absolute inset-1 bg-black rounded-full z-10 flex items-center justify-center text-white border border-white/10 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-nano-purple/20 to-transparent"></div>
              <ShieldCheck size={24} strokeWidth={1.5} className="text-white relative z-20" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tighter font-display leading-none text-white">Nano Roof Shield</span>
            <span className="text-xl font-black tracking-tighter font-display leading-none bg-gradient-to-r from-nano-purple to-nano-pink bg-clip-text text-transparent italic">Tech Inc.</span>
          </div>
        </Link>
        
        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10 text-[14px] tracking-[0.15em] font-display font-medium">
          {navLinks.map((link) => (
            <div 
              key={link.path} 
              className="relative group py-1"
              onMouseEnter={() => link.hasDropdown && setIsServicesOpen(true)}
              onMouseLeave={() => link.hasDropdown && setIsServicesOpen(false)}
            >
              {link.hasDropdown ? (
                <div className="flex items-center gap-1 cursor-pointer">
                  <Link 
                    to={link.path}
                    className={`transition-all duration-500 flex items-center gap-2 ${location.pathname.startsWith('/services') ? 'text-white' : 'text-white/50 hover:text-white'}`}
                  >
                    {link.name}
                    <ChevronDown size={14} className={`transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
                  </Link>
                  
                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {isServicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-64"
                      >
                        <div className="bg-black/90 backdrop-blur-2xl border border-white/10 rounded-2xl p-2 shadow-2xl overflow-hidden relative">
                          <div className="absolute inset-0 bg-gradient-to-br from-nano-purple/5 to-nano-pink/5 pointer-events-none"></div>
                          {serviceLinks.map((sLink) => (
                            <Link
                              key={sLink.path}
                              to={sLink.path}
                              className="relative z-10 flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-all group/item"
                            >
                              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/40 group-hover/item:text-nano-pink group-hover/item:bg-nano-pink/10 transition-all">
                                {sLink.icon}
                              </div>
                              <span className="text-[12px] font-bold text-white/60 tracking-wider group-hover/item:text-white transition-colors">
                                {sLink.name}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link 
                  to={link.path} 
                  className={`transition-all duration-500 ${location.pathname === link.path ? 'text-white' : 'text-white/50 hover:text-white'}`}
                >
                  {link.name}
                </Link>
              )}
              <span className={`absolute bottom-0 left-0 w-full h-[1.5px] bg-nano-pink transition-all duration-500 ease-out shadow-[0_0_12px_rgba(236,72,153,0.6)] ${(location.pathname === link.path || (link.hasDropdown && location.pathname.startsWith('/services'))) ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'}`}></span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <button 
            onClick={onQuoteClick}
            className="bg-gradient-to-r from-nano-purple to-nano-pink text-white px-8 py-2.5 rounded-xl text-xs font-black tracking-widest hover:brightness-110 transition-all duration-500 hidden sm:block shadow-[0_0_15px_rgba(168,85,247,0.3)] shadow-lg"
          >
            Get a Quote
          </button>
          <button 
            className="md:hidden p-2 text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 liquid-glass rounded-xl p-6 flex flex-col gap-4 shadow-2xl border border-white/10 overflow-hidden"
          >
            {navLinks.map((link) => (
              <div key={link.path} className="flex flex-col gap-2">
                <Link 
                  to={link.path} 
                  className={`text-lg hover:text-white transition-colors ${location.pathname === link.path ? 'text-nano-pink font-semibold' : 'text-white/60'}`}
                  onClick={() => !link.hasDropdown && setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
                {link.hasDropdown && (
                  <div className="pl-4 flex flex-col gap-3 py-2 border-l border-white/5">
                    {serviceLinks.map((sLink) => (
                      <Link
                        key={sLink.path}
                        to={sLink.path}
                        className="text-sm font-medium text-white/40 hover:text-white transition-colors flex items-center gap-2"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {sLink.icon}
                        {sLink.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <button 
              className="bg-gradient-to-r from-nano-purple to-nano-pink text-white px-6 py-3 rounded-lg text-base font-black tracking-widest mt-2 text-center"
              onClick={() => {
                onQuoteClick();
                setIsMenuOpen(false);
              }}
            >
              Get a Quote
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
