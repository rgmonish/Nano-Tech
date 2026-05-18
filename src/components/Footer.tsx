import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, ChevronRight, ShieldCheck, Linkedin, Facebook, Instagram, Globe } from 'lucide-react';
import { GoNanoLogo } from './GoNanoLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/10 py-24 px-6 md:px-12 lg:px-16 relative z-10 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <div className="flex flex-col gap-6">
              <Link to="/" className="flex items-center gap-4 group">
                <div className="relative w-12 h-12 flex items-center justify-center transform group-hover:rotate-[30deg] transition-all duration-700">
                  <div className="absolute inset-0 bg-gradient-to-tr from-nano-violet via-nano-purple to-nano-pink rounded-[40%_60%_70%_30%_/_40%_50%_60%_50%] animate-[spin_8s_linear_infinite] opacity-80"></div>
                  <div className="absolute inset-1 bg-black rounded-full z-10 flex items-center justify-center border border-white/10 overflow-hidden">
                    <ShieldCheck size={20} strokeWidth={1.5} className="text-white" />
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-black tracking-tighter font-display leading-none text-white">Nano Roof Shield</span>
                  <span className="text-xl font-black tracking-tighter font-display leading-none bg-gradient-to-r from-nano-purple to-nano-pink bg-clip-text text-transparent italic">Tech Inc.</span>
                </div>
              </Link>
              <div className="opacity-60 hover:opacity-100 transition-opacity">
                <GoNanoLogo className="h-10 w-auto" />
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Advanced molecular protection for modern architecture. 
                Preserving structural integrity through breakthrough nano-science.
              </p>
            </div>
          </div>
          <div>
            <h4 className="text-[10px] font-black tracking-[0.2em] text-nano-pink mb-8 font-sans">Strategic Contact</h4>
            <div className="space-y-6">
              <a href="tel:4383400862" className="flex items-center gap-4 text-gray-400 group cursor-pointer">
                <Phone size={18} className="text-nano-purple group-hover:scale-110 transition-transform" strokeWidth={1} />
                <span className="text-xs font-bold font-mono tracking-widest group-hover:text-white transition-colors">438-340-0862</span>
              </a>
              <a href="mailto:sales@nanoroofstech.com" className="flex items-center gap-4 text-gray-400 group cursor-pointer">
                <Mail size={18} className="text-nano-purple group-hover:scale-110 transition-transform" strokeWidth={1} />
                <span className="text-xs font-bold font-mono tracking-widest group-hover:text-white transition-colors">sales@nanoroofstech.com</span>
              </a>

              <a href="https://www.nanoroofstech.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-gray-400 group cursor-pointer">
                <Globe size={18} className="text-nano-purple group-hover:scale-110 transition-transform" strokeWidth={1} />
                <span className="text-xs font-bold font-mono tracking-widest group-hover:text-white transition-colors">www.nanoroofstech.com</span>
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-[10px] font-black tracking-[0.2em] text-nano-pink mb-8 font-display">Core Expertise</h4>
            <div className="space-y-4 flex flex-col font-display font-medium text-[14px]">
              <Link to="/services/roof-rejuvenation" className="text-white/40 hover:text-white transition-all duration-300 hover:translate-x-1 block w-fit">Roof Rejuvenation</Link>
              <Link to="/services/residential" className="text-white/40 hover:text-white transition-all duration-300 hover:translate-x-1 block w-fit">Residential Roofing</Link>
              <Link to="/services/flat-roofing" className="text-white/40 hover:text-white transition-all duration-300 hover:translate-x-1 block w-fit">Flat Roofing</Link>
              <Link to="/services/concrete-sealing" className="text-white/40 hover:text-white transition-all duration-300 hover:translate-x-1 block w-fit">Concrete Sealing</Link>
              <Link to="/services/wood-sealing" className="text-white/40 hover:text-white transition-all duration-300 hover:translate-x-1 block w-fit">Wood Sealing</Link>
            </div>
          </div>
          <div>
            <h4 className="text-[10px] font-black tracking-[0.2em] text-nano-pink mb-8 font-display">Navigation</h4>
            <div className="space-y-4 flex flex-col font-display font-medium text-[14px]">
              <Link to="/" className="text-white/40 hover:text-white transition-all duration-300 hover:translate-x-1 block w-fit">Home</Link>
              <Link to="/about" className="text-white/40 hover:text-white transition-all duration-300 hover:translate-x-1 block w-fit">About Us</Link>
              <Link to="/blog" className="text-white/40 hover:text-white transition-all duration-300 hover:translate-x-1 block w-fit">Blog</Link>
              <Link to="/faq" className="text-white/40 hover:text-white transition-all duration-300 hover:translate-x-1 block w-fit">FAQ</Link>
              <Link to="/contact" className="text-white/40 hover:text-white transition-all duration-300 hover:translate-x-1 block w-fit">Contact</Link>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 font-mono">
          <p>© 2026 Nano Roof Shield Tech Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-nano-pink transition-colors"><Linkedin size={18} /></a>
            <a href="#" className="text-gray-500 hover:text-nano-pink transition-colors"><Facebook size={18} /></a>
            <a href="#" className="text-gray-500 hover:text-nano-pink transition-colors"><Instagram size={18} /></a>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-nano-pink transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-nano-pink transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
