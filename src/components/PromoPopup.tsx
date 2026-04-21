import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Sparkles } from "lucide-react";

export default function PromoPopup() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const shown = sessionStorage.getItem("promo_shown");
      if (!shown) {
        setIsVisible(true);
      }
    }, 5000); // 5 seconds

    return () => clearTimeout(timer);
  }, []);

  const closePopup = () => {
    setIsVisible(false);
    sessionStorage.setItem("promo_shown", "true");
  };

  const handleClaim = () => {
    const message = "I want to claim 30% discount on this service and here are my business details and my name and contact number: ";
    window.open(`https://wa.me/923213998984?text=${encodeURIComponent(message)}`, "_blank");
    closePopup();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[100] flex items-center sm:items-end justify-center sm:justify-end p-4 sm:p-10 pointer-events-none">
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="bg-white/95 sm:bg-white/90 backdrop-blur-xl rounded-[2rem] p-8 max-w-sm w-full relative shadow-2xl border border-secondary/20 pointer-events-auto lux-shadow"
          >
            <div className="absolute top-6 right-6">
              <button
                onClick={closePopup}
                className="text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              <div className="bg-secondary/10 text-secondary p-3 rounded-2xl w-fit">
                <Sparkles className="w-6 h-6" />
              </div>
              
              <div>
                <h3 className="text-2xl font-black text-brand-text mb-2 tracking-tighter">
                  Exclusive Offer
                </h3>
                <p className="text-[14px] text-slate-500 font-medium leading-relaxed">
                  Get <span className="font-bold text-secondary text-lg">30% OFF</span> on your first project. Karachi businesses ke liye khas deal!
                </p>
              </div>

              <button
                onClick={handleClaim}
                className="w-full bg-secondary text-white py-4 rounded-xl font-bold hover:bg-secondary/90 transition-all shadow-lg active:scale-95"
              >
                Claim This Discount
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
