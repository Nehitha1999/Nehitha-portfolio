import { motion } from 'framer-motion';
import { WHATSAPP_LINK } from '@/lib/data';
import { MessageCircle } from 'lucide-react';

export function WhatsAppButton() {
  return (
    <motion.a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.92 }}
      className="group fixed bottom-5 right-5 z-[95] flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-glow-whatsapp sm:bottom-6 sm:right-6"
      aria-label="Chat on WhatsApp"
    >
      {/* pulse ring */}
      <span className="absolute inset-0 rounded-2xl bg-emerald-500 animate-pulse-ring" />
      <span className="absolute inset-0 rounded-2xl bg-emerald-500 animate-pulse-ring" style={{ animationDelay: '1s' }} />

      <MessageCircle className="relative h-7 w-7" />

      {/* tooltip */}
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-xl glass-strong px-3 py-2 text-xs font-medium shadow-premium opacity-0 transition-opacity group-hover:opacity-100 sm:block">
        Chat on WhatsApp
      </span>
    </motion.a>
  );
}
