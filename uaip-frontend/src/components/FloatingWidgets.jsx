import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiMessageCircle, FiArrowUp, FiX, FiSend, FiUser, FiMail, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function FloatingWidgets() {
  const [showTop, setShowTop] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* WhatsApp */}
      <a
        href="https://wa.me/916302527357"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
        aria-label="WhatsApp Chat"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20"></span>
        <FaWhatsapp size={28} className="relative" />
      </a>

      {/* Live Chat */}
      <button
        onClick={() => setChatOpen(true)}
        className="fixed bottom-6 right-24 z-50 w-14 h-14 rounded-full bg-primary-600 text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
        aria-label="Live Chat"
      >
        <FiMessageCircle size={24} />
      </button>

      {/* Back to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 left-6 z-50 w-12 h-12 rounded-full bg-gray-800 dark:bg-gray-700 text-white flex items-center justify-center shadow-xl hover:bg-primary-600 transition-colors"
            aria-label="Back to top"
          >
            <FiArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat panel */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-24 right-6 z-50 w-[340px] bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700"
          >
            <div className="bg-gradient-to-r from-primary-600 to-primary-500 p-4 text-white flex items-center justify-between">
              <div>
                <h4 className="font-semibold">Chat with UAIP</h4>
                <p className="text-xs text-primary-100">Usually replies in minutes</p>
              </div>
              <button onClick={() => setChatOpen(false)} className="hover:bg-white/20 rounded-full p-1"><FiX /></button>
            </div>
            <div className="p-4 space-y-3 max-h-60 overflow-y-auto bg-gray-50 dark:bg-gray-900">
              <div className="bg-primary-100 dark:bg-gray-700 rounded-2xl rounded-tl-sm p-3 text-sm max-w-[80%]">
                👋 Hi! Welcome to UAIP. How can we help you with your education journey today?
              </div>
            </div>
            <form className="p-3 border-t border-gray-200 dark:border-gray-700 flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input placeholder="Type your message..." className="flex-1 px-3 py-2 rounded-full text-sm border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary-500" />
              <button type="submit" className="w-9 h-9 rounded-full bg-primary-600 text-white flex items-center justify-center hover:bg-primary-700"><FiSend size={16} /></button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
