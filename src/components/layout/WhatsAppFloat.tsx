import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { DEFAULT_WA_MESSAGE, waLink } from "../../data/site";

export function WhatsAppFloat() {
  return (
    <motion.a
      href={waLink(DEFAULT_WA_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Vero no WhatsApp"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full bg-neon py-3.5 pl-4 pr-5 font-semibold text-black shadow-[0_4px_28px_rgba(0,255,102,0.45)] md:bottom-8 md:right-8"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black/10">
        <MessageCircle size={15} className="fill-black text-black" />
      </span>
      <span className="text-sm">Fale com a Vero</span>
    </motion.a>
  );
}
