import React from 'react';
import { MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';
import { buildGeneralEnquiryUrl } from '../data/salonData';
import { EDITORIAL_EASE } from './MotionPrimitives';

export const FloatingWhatsApp: React.FC = () => {
  const handleClick = () => {
    window.open(buildGeneralEnquiryUrl(), '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.86, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.48, delay: 0.35, ease: EDITORIAL_EASE }}
      className="fixed bottom-6 right-6 z-50 group"
    >
      {/* Tooltip */}
      <div className="font-ui absolute right-full mr-3 top-1/2 -translate-y-1/2 translate-x-2 group-hover:translate-x-0 px-3 py-1.5 bg-[#1A1A1A] text-white text-xs font-medium rounded-lg shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none">
        Chat with us on WhatsApp
        <div className="absolute top-1/2 -right-1 -translate-y-1/2 border-4 border-transparent border-l-[#1A1A1A]" />
      </div>

      {/* Floating Button */}
      <button
        onClick={handleClick}
        className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-xl hover:shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none"
        aria-label="Chat with us on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <MessageSquare className="w-7 h-7 fill-current" />
      </button>
    </motion.div>
  );
};
