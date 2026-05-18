import React, { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ChevronRight, MessageCircle, ArrowUp } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { QuoteModal } from './QuoteModal';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { pathname } = useLocation();
  const [isQuoteModalOpen, setIsQuoteModalOpen] = React.useState(false);
  const [showScrollTop, setShowScrollTop] = React.useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const openWhatsApp = () => {
    window.open('https://wa.me/14383400862', '_blank'); // Updated WhatsApp number
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-nano-purple selection:text-white">
      {/* Background Video */}
      <div className="fixed inset-0 w-full h-screen z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-50"
        >
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/10 to-black"></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar onQuoteClick={() => setIsQuoteModalOpen(true)} onChatClick={openWhatsApp} />
        
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
        
        <Footer />
      </div>

      <QuoteModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />

      {/* Sticky Call to Action & Scroll Top */}
      <div className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[100] flex flex-col items-end gap-4">
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 20 }}
              onClick={scrollToTop}
              className="bg-white/10 backdrop-blur-xl border border-white/20 text-white p-4 rounded-full shadow-2xl hover:bg-white hover:text-black transition-all flex items-center justify-center group"
            >
              <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform" />
            </motion.button>
          )}
        </AnimatePresence>
        
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={openWhatsApp}
          className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:brightness-110 transition-all flex items-center justify-center group relative"
        >
          <div className="absolute right-full mr-4 bg-nano-violet/90 backdrop-blur-md px-4 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border border-white/10 hidden md:block">
            Chat on WhatsApp
          </div>
          <MessageCircle size={24} />
        </motion.button>
      </div>
    </div>
  );
};
