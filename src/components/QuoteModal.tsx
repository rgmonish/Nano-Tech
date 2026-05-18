import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Calendar, Home, MapPin, User, Mail, Phone } from 'lucide-react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-[1000] cursor-pointer"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 m-auto w-full max-w-2xl h-fit max-h-[90vh] overflow-y-auto bg-black border border-white/10 rounded-3xl z-[1001] shadow-2xl p-8 md:p-12 text-white"
          >
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-3xl font-black tracking-tighter text-white mb-2">Request a <span className="text-nano-pink">Shield</span></h2>
                <p className="text-gray-400 font-medium text-sm">Tell us about your property and we'll provide a detailed assessment.</p>
              </div>
              <button 
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all"
              >
                <X size={20} />
              </button>
            </div>

            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Quote request sent! We will contact you shortly.'); onClose(); }}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] tracking-[0.2em] text-white/40 font-black flex items-center gap-2">
                    <User size={12} strokeWidth={1.5} /> Contact Name
                  </label>
                  <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-white/30 transition-colors text-white" placeholder="Full Name" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] tracking-[0.2em] text-white/40 font-black flex items-center gap-2">
                    <Mail size={12} strokeWidth={1.5} /> Email
                  </label>
                  <input required type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-white/30 transition-colors text-white" placeholder="john@example.com" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] tracking-[0.2em] text-white/40 font-black flex items-center gap-2">
                    <Phone size={12} strokeWidth={1.5} /> Phone
                  </label>
                  <input required type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-white/30 transition-colors text-white" placeholder="(555) 000-0000" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] tracking-[0.2em] text-white/40 font-black flex items-center gap-2">
                    <MapPin size={12} strokeWidth={1.5} /> Property Address
                  </label>
                  <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-white/30 transition-colors text-white" placeholder="Street, City, Postal Code" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] tracking-[0.2em] text-white/40 font-black flex items-center gap-2">
                  <Home size={12} strokeWidth={1.5} /> Primary Service Needed
                </label>
                <select required defaultValue="" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-white/30 transition-colors appearance-none text-white/60">
                  <option value="" disabled className="bg-black">Select a service</option>
                  <option value="rejuvenation" className="bg-black">Roof Rejuvenation & Restoration</option>
                  <option value="residential" className="bg-black">Residential Roof Replacement</option>
                  <option value="flat" className="bg-black">Commercial/Flat Roofing</option>
                  <option value="concrete" className="bg-black">Concrete Sealing</option>
                  <option value="wood" className="bg-black">Wood/Deck Sealing</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] tracking-[0.2em] text-white/40 font-black flex items-center gap-2">
                  <Calendar size={12} strokeWidth={1.5} /> Preferred Inspection Date
                </label>
                <input type="date" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-white/30 transition-colors text-white/60" />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] tracking-[0.2em] text-white/40 font-black">Project Details</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-white/30 transition-colors resize-none text-white" placeholder="Describe any leaks, damage, or specific concerns..."></textarea>
              </div>

              <button className="w-full bg-gradient-to-r from-nano-purple to-nano-pink text-white py-5 rounded-xl font-black tracking-[0.25em] text-[10px] flex items-center justify-center gap-3 hover:brightness-110 transition-all group shadow-2xl">
                Submit Quote Request <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
