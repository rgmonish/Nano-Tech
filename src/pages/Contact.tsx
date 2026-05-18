import React from 'react';
import { Phone, Mail, Send, Globe } from 'lucide-react';
import { GoNanoLogo } from '../components/GoNanoLogo';

export const Contact: React.FC = () => {
  return (
    <div className="py-24 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-16">
        <div>
          <h1 className="text-5xl md:text-7xl font-normal mb-8 tracking-tighter">Get in Touch</h1>
          <p className="text-xl text-gray-400 mb-12">
            Ready to protect your property? Our experts are here to answer your questions and provide a no-obligation inspection.
          </p>

          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-2xl liquid-glass border border-white/10 flex items-center justify-center">
                <Phone size={20} />
              </div>
              <div>
                <h4 className="text-sm font-semibold tracking-widest text-gray-500 mb-1 font-mono">Call Us</h4>
                <p className="text-xl font-medium tracking-tighter">438-340-0862</p>
                <p className="text-gray-500">Available for inspections</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-2xl liquid-glass border border-white/10 flex items-center justify-center">
                <Mail size={20} />
              </div>
              <div>
                <h4 className="text-sm font-semibold tracking-widest text-gray-500 mb-1 font-mono">Email</h4>
                <p className="text-xl font-medium tracking-tighter">sales@nanoroofstech.com</p>
                <p className="text-gray-500">Secure Business Inquiries</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-2xl liquid-glass border border-white/10 flex items-center justify-center">
                <Globe size={20} />
              </div>
              <div>
                <h4 className="text-sm font-semibold tracking-widest text-gray-500 mb-1 font-mono">Website</h4>
                <a href="https://www.nanoroofstech.com" target="_blank" rel="noopener noreferrer" className="text-xl font-medium tracking-tighter hover:text-nano-pink transition-colors">www.nanoroofstech.com</a>
                <p className="text-gray-500">Official Platform</p>
              </div>
            </div>

            <div className="mt-16 pt-8 border-t border-white/5 opacity-60 hover:opacity-100 transition-opacity">
              <p className="text-[10px] tracking-widest text-gray-500 font-mono mb-6 uppercase">Officially Certified Partner</p>
              <GoNanoLogo className="h-12 w-auto" />
            </div>
          </div>
        </div>

        <div className="liquid-glass border border-white/10 p-8 md:p-12 rounded-3xl">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs tracking-widest text-gray-400 font-mono">Full Name</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-white/30 transition-colors" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-xs tracking-widest text-gray-400 font-mono">Email Address</label>
                <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-white/30 transition-colors" placeholder="john@example.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs tracking-widest text-gray-400 font-mono">Service Interested In</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-white/30 transition-colors appearance-none text-gray-400">
                <option value="">Select a service</option>
                <option value="rejuvenation">Roof Rejuvenation</option>
                <option value="residential">Residential Roofing</option>
                <option value="flat">Flat Roofing</option>
                <option value="concrete">Concrete Sealing</option>
                <option value="wood">Wood Sealing</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs tracking-widest text-gray-400 font-mono">Your Message</label>
              <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-white/30 transition-colors resize-none" placeholder="Tell us about your project..."></textarea>
            </div>
            <button className="w-full bg-white text-black py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors group">
              Send Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
