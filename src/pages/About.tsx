import { motion } from "motion/react";
import { Users, Target, Rocket, Award } from "lucide-react";

export default function About() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12 sm:mb-20"
        >
          <span className="text-primary font-bold uppercase tracking-widest text-[10px] sm:text-xs mb-4 block">Who We Are</span>
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black text-brand-text mb-6 tracking-tighter uppercase italic leading-none">
            Luxury Solutions, <br /> <span className="logo-gradient">Local Prices.</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-medium">
            Zentro ka mission bohat saaf hai: Karachi ke har business ko dunya ke behtareen digital tools dena, wo bhi aisi qeemat par jo har koi afford kar sakay. Hum quality par compromise nahi karte.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20 sm:mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-[320px] sm:h-[400px] lg:h-[500px] flex items-center justify-center bg-slate-900 rounded-[2.5rem] sm:rounded-[3rem] overflow-hidden lux-shadow group"
          >
            <div className="absolute inset-0 bg-linear-to-br from-primary/30 to-secondary/30 opacity-40"></div>
            <div className="absolute inset-0 flex flex-col justify-center p-8 sm:p-12 space-y-2 sm:space-y-4">
              <motion.h2 
                initial={{ x: -100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="text-5xl sm:text-7xl lg:text-8xl font-black text-white/10 tracking-tighter uppercase italic leading-none"
              >
                Vision
              </motion.h2>
              <motion.h2 
                initial={{ x: 100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl sm:text-7xl lg:text-8xl font-black text-white/5 tracking-tighter uppercase italic leading-none ml-10 sm:ml-20"
              >
                Style
              </motion.h2>
              <motion.h2 
                initial={{ x: -100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-5xl sm:text-7xl lg:text-8xl font-black text-white/10 tracking-tighter uppercase italic leading-none"
              >
                Code
              </motion.h2>
            </div>
            
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-20 -right-20 w-80 h-80 border-2 border-white/5 rounded-full"
            />
            
            <div className="relative z-10 text-center">
              <div className="w-16 h-16 sm:w-24 sm:h-24 bg-white/10 backdrop-blur-md rounded-[1.5rem] sm:rounded-[2rem] border border-white/20 flex items-center justify-center text-white mb-4 sm:mb-6 mx-auto shadow-2xl">
                <Rocket className="w-8 h-8 sm:w-12 sm:h-12" />
              </div>
              <p className="text-white font-black text-xl sm:text-3xl tracking-tighter uppercase italic px-6 sm:px-10 leading-tight">
                Crafting <span className="logo-gradient">Masterpieces.</span>
              </p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-black text-brand-text mb-8 tracking-tight">Hamara Maqsad</h2>
            <p className="text-slate-600 mb-6 text-lg leading-relaxed font-medium">
              Hum ne dekha ke Karachi mein bohat saray talented log aur businesses hain jo sirf technology ki wajah se peechay reh jatay hain. Zentro isi liye bani hai taake aap ko wohi luxury services mil sakin jo baray brands ko milti hain.
            </p>
            <p className="text-slate-600 mb-10 text-lg leading-relaxed font-medium">
              Zentro mein hum sirf kaam nahi karte, hum "Digital Arts" create karte hain. Hamari har website aur har design ek masterpiece hota hai jo aapke business ki asal value dikhata hai baghair kisi extra kharchay ke.
            </p>
            
            <div className="grid grid-cols-1 gap-6">
              {[
                { title: "Sasti Qeemat, Bara Kaam", text: "Hum budget-friendly solutions dete hain magar results hamesha premium hote hain." },
                { title: "No Quality Compromise", text: "Hamari coding aur design standards dunya ke top levels ke mutabiq hain." },
              ].map((point, idx) => (
                <div key={idx} className="flex items-start space-x-4 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                  <div className="bg-primary/10 p-2 rounded-xl text-primary">
                    <Target className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-text text-lg tracking-tight">{point.title}</h4>
                    <p className="text-slate-500 font-medium">{point.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-brand-text tracking-tight uppercase italic">Why Choose Zentro?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Award className="w-8 h-8" />, title: "Highest Standards", text: "Hum har project ko dunya bhar ke modern standards par poora utartay hain." },
              { icon: <Users className="w-8 h-8" />, title: "Dostana Mahool", text: "Aap hamare liay client nahi, partner hain. Hum mil kar grow karte hain." },
              { icon: <Rocket className="w-8 h-8" />, title: "Future Ready", text: "Aane walay kal ki technology aaj hi aapke business mein integrate karte hain." },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm text-center lux-shadow"
              >
                <div className="text-primary mb-6 flex justify-center p-4 bg-primary/5 w-fit mx-auto rounded-3xl">{item.icon}</div>
                <h3 className="text-2xl font-black text-brand-text mb-4 tracking-tight">{item.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
