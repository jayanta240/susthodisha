
import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

function FloatingWhatsAppButton() {
  const whatsappNumber = '9330108191';
  const whatsappMessage = 'Hi, I would like to book an appointment at Eye Care Clinic';

  const handleClick = () => {
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(url, '_blank');
  };

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-[#25D366] hover:bg-[#20BD5A] rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group"
      style={{
        boxShadow: '0 10px 25px -5px rgba(37, 211, 102, 0.3), 0 8px 10px -6px rgba(37, 211, 102, 0.2)'
      }}
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-7 h-7 text-white group-hover:animate-pulse" />
    </motion.button>
  );
}

export default FloatingWhatsAppButton;
