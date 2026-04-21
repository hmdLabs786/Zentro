import { motion } from "motion/react";

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[9999] bg-slate-900 flex items-center justify-center p-10"
    >
      <div className="flex flex-col items-center">
        <motion.div
          animate={{ 
            rotate: [0, 180, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "anticipate"
          }}
          className="w-24 h-24 bg-slate-900 border-2 border-white/10 flex items-center justify-center rounded-[2.5rem] shadow-[0_0_50px_rgba(37,99,235,0.2)] mb-8 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-linear-to-tr from-primary via-indigo-400 to-secondary opacity-30"></div>
          <span className="text-white font-black text-5xl tracking-tighter italic font-serif relative z-10 translate-x-[-2px]">Z</span>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <h2 className="text-2xl font-black text-white tracking-[0.2em] uppercase italic mb-2">
            Zen<span className="text-primary italic">tro</span>
          </h2>
          <div className="flex space-x-1 justify-center">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ 
                  scale: [1, 1.5, 1],
                  opacity: [0.3, 1, 0.3]
                }}
                transition={{ 
                  duration: 1,
                  repeat: Infinity,
                  delay: i * 0.2
                }}
                className="w-1.5 h-1.5 bg-primary rounded-full"
              />
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
