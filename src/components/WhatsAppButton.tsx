import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export function WhatsAppButton() {
  return (
    <motion.a
      href={buildGeneralWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Order or inquire on WhatsApp at ${BUSINESS_INFO.whatsapp.display}`}
      initial={{ scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="group fixed right-5 bottom-5 z-40 flex items-center gap-2.5 rounded-full bg-emerald-600 px-4 py-3 text-white shadow-xl shadow-emerald-950/30 ring-4 ring-emerald-500/20 transition-colors hover:bg-emerald-500 sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="hidden text-xs font-bold tracking-wide sm:inline">
        WhatsApp • {BUSINESS_INFO.whatsapp.display}
      </span>
    </motion.a>
  );
}
