import { motion } from "motion/react";
import { ArrowRight, Code, Palette, Smartphone, Bot, Zap, Star, CheckCircle2, MessageCircle, Laptop, ShieldCheck, Globe } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    },
  };

  const services = [
    { title: "Website Development", icon: <Laptop className="w-6 h-6" />, desc: "Bohat fast aur modern websites jo dunya bhar ke designs aur Pocket-friendly rates mein." },
    { title: "Graphic Designing", icon: <Palette className="w-6 h-6" />, desc: "Luxury graphics aur brand matching jo aapke business ko dunya mein sab se alag dikhayein." },
    { title: "App Development", icon: <Smartphone className="w-6 h-6" />, desc: "Modern Android aur iOS apps jo use karne mein asaan aur business growth mein asar dar." },
    { title: "Chatbot Solutions", icon: <Bot className="w-6 h-6" />, desc: "AI-powered chatbots jo 24/7 customers ko reply dete hain bina quality par compromise kiye." },
    { title: "Business Automation", icon: <Zap className="w-6 h-6" />, desc: "Apne business systems ko automate karein aur manual galtiyan khatam karein kam qeemat mein." },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-brand-bg hero-gradient overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-12 sm:py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 pt-10 lg:pt-0"
            >
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center space-x-2 bg-blue-50/50 border border-blue-100 px-4 py-1.5 sm:px-5 sm:py-2 rounded-full mb-6 sm:mb-8 shadow-sm"
              >
                <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                <span className="text-primary text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.3em]">No Quality Compromise</span>
              </motion.div>
              
              <h1 className="text-4xl sm:text-6xl lg:text-8xl font-black text-brand-text leading-[1.1] lg:leading-[0.95] tracking-tighter mb-6 sm:mb-8 group">
                Digital <span className="logo-gradient text-shadow-glow">Mastery.</span> <br className="hidden sm:block" /> 
                Pocket <span className="logo-gradient text-shadow-glow">Friendly.</span>
              </h1>
              
              <p className="text-lg sm:text-xl text-slate-500 mb-8 sm:mb-10 max-w-xl leading-relaxed font-medium">
                Zentro ka maqsad hai Karachi ke har business ko world-class quality dena, magar aise daam mein jo aap khushi se afford kar sakein. Hum quality par compromise nahi karte.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-10 sm:mb-12">
                <Link
                  to="/portfolio"
                  className="bg-primary text-white px-8 sm:px-12 py-4 sm:py-5 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:bg-primary/95 transition-all btn-primary-shadow hover:scale-[1.05] active:scale-[0.98]"
                >
                  <span>Check Our Work</span>
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Link>
                <a
                  href="https://wa.me/923213998984"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-brand-text border border-slate-200 px-8 sm:px-12 py-4 sm:py-5 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:bg-slate-50 transition-all hover:scale-[1.05] active:scale-[0.98] shadow-sm"
                >
                  <MessageCircle className="w-5 h-5 text-green-500" />
                  <span>Talk to an Expert</span>
                </a>
              </div>

              <div className="flex items-center space-x-4">
                <div className="price-badge !px-4 !py-2 !text-sm">
                  Starting from <strong className="text-yellow-800">PKR 4999</strong>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 relative hidden lg:flex items-center justify-center h-[600px]"
            >
              <div className="relative w-full h-full">
                {/* Floating Glass Cards Replacement for Image */}
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-10 left-10 z-30 glass-card p-6 rounded-[2rem] w-64 lux-shadow border-white/40"
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center text-primary">
                      <Code className="w-6 h-6" />
                    </div>
                    <span className="font-bold text-brand-text">Clean Code</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      animate={{ width: ["0%", "90%"] }}
                      transition={{ duration: 2, delay: 1 }}
                      className="h-full bg-primary" 
                    />
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 20, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute bottom-20 right-0 z-20 glass-card p-8 rounded-[2.5rem] w-72 lux-shadow border-white/40 rotate-3"
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-secondary/20 rounded-2xl flex items-center justify-center text-secondary">
                      <Palette className="w-7 h-7" />
                    </div>
                    <span className="font-black text-xl text-brand-text tracking-tighter">Luxury UI</span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed">
                    Premium standard designs localized for the Karachi market.
                  </p>
                </motion.div>

                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-linear-to-br from-primary/10 to-secondary/10 rounded-full blur-3xl"
                />
                
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                   <div className="w-64 h-64 border border-dashed border-primary/30 rounded-full animate-spin-slow"></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Factors */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-60">
            <div className="flex items-center space-x-2 font-bold text-slate-400 grayscale hover:grayscale-0 transition-all cursor-default">
              <ShieldCheck className="w-8 h-8" />
              <span className="text-lg">SECURE CODE</span>
            </div>
            <div className="flex items-center space-x-2 font-bold text-slate-400 grayscale hover:grayscale-0 transition-all cursor-default">
              <Globe className="w-8 h-8" />
              <span className="text-lg">GLOBAL DESIGNS</span>
            </div>
            <div className="flex items-center space-x-2 font-bold text-slate-400 grayscale hover:grayscale-0 transition-all cursor-default">
              <CheckCircle2 className="w-8 h-8" />
              <span className="text-lg">QUALITY FIRST</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Detailed Grid */}
      <section className="py-20 sm:py-32 bg-brand-bg relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mb-16 sm:mb-20">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-primary font-bold uppercase tracking-[0.2em] text-[10px] sm:text-xs mb-4 block"
            >
              Hum Kya Karte Hain
            </motion.span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-text mb-6">
              Modern Solutions for the <br className="hidden sm:block" /> New Age Generation
            </h2>
            <p className="text-slate-500 text-base sm:text-lg leading-relaxed">
              Zentro koi aam agency nahi hai. Hum aapke business ko ek premium brand banate hain 
              taake aap Karachi ke market mein sab se alag aur behtar nazar ayein.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="p-8 sm:p-10 bg-white rounded-[2rem] border border-slate-200 hover:border-primary/20 hover:shadow-2xl transition-all duration-500 group"
              >
                <div className="w-16 h-16 bg-blue-50 text-primary rounded-2xl flex items-center justify-center mb-8 transition-all group-hover:bg-primary group-hover:text-white group-hover:rotate-6">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-brand-text mb-4 transition-colors group-hover:text-primary">
                  {service.title}
                </h3>
                <p className="text-slate-500 text-[15px] leading-relaxed mb-8">
                  {service.desc}
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-2 text-[13px] text-slate-400 font-medium">
                    <div className="w-1 h-1 bg-primary rounded-full"></div>
                    <span>Premium Design</span>
                  </li>
                  <li className="flex items-center space-x-2 text-[13px] text-slate-400 font-medium">
                    <div className="w-1 h-1 bg-primary rounded-full"></div>
                    <span>Fast Performance</span>
                  </li>
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 sm:py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 rounded-[2.5rem] sm:rounded-[3rem] p-8 sm:p-16 grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
               <div className="absolute -top-20 -left-20 w-80 h-80 bg-primary rounded-full blur-[100px]"></div>
            </div>
            
            <div className="relative z-10">
              <div className="text-4xl sm:text-5xl font-bold text-white mb-2 tracking-tighter">Fast</div>
              <div className="text-primary text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em]">Delivery Times</div>
            </div>
            <div className="relative z-10 border-y md:border-y-0 md:border-x border-slate-800 py-8 md:py-0">
              <div className="text-4xl sm:text-5xl font-bold text-white mb-2 tracking-tighter">24/7</div>
              <div className="text-primary text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em]">Active Support</div>
            </div>
            <div className="relative z-10">
              <div className="text-4xl sm:text-5xl font-bold text-white mb-2 tracking-tighter">Unique</div>
              <div className="text-primary text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em]">Creative Styles</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 sm:py-32 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 sm:mb-20 gap-8">
            <div className="max-w-2xl text-center md:text-left">
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-primary font-bold uppercase tracking-[0.2em] text-[10px] sm:text-xs mb-4 block"
              >
                Log Kya Kehte Hain
              </motion.span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-text mb-4">Authentic Feedback</h2>
              <p className="text-slate-500">Karachi ki awam ka Zentro par bharosa.</p>
            </div>
            <a href="https://wa.me/923213998984" className="text-primary font-bold flex items-center space-x-2 border-b-2 border-primary/20 pb-1 hover:border-primary transition-all">
              <span>Humein message karein</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              { name: "Ahmed", text: "Bhai bohat zabardast kaam kiya hai, website bohat fast hai. Recommended!" },
              { name: "Sara", text: "Design bohat hi naya aur stylish hai. Zarur try karein, quality bohat top ki hai." },
              { name: "Zubair", text: "Chatbot se kaam bohat asaan hogaya hai. Support bhi hamesha available rehti hai. Thank you Zentro!" },
            ].map((testimonial, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 sm:p-10 rounded-[2.5rem] shadow-sm border border-slate-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex space-x-1 text-yellow-400 mb-6">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-slate-600 text-lg leading-relaxed mb-8 font-medium italic">
                    "{testimonial.text}"
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-primary font-bold text-sm">
                    {testimonial.name[0]}
                  </div>
                  <p className="font-bold text-brand-text text-lg">{testimonial.name}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 sm:py-32 bg-white flex justify-center">
        <div className="max-w-4xl mx-auto px-4 w-full">
           <motion.div 
             whileHover={{ scale: 1.01 }}
             className="bg-primary p-0.5 sm:p-1 rounded-[2.5rem] transition-all"
           >
             <div className="bg-white rounded-[2.4rem] p-8 sm:p-12 md:p-20 text-center relative overflow-hidden">
                <div className="relative z-10">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-text mb-6 sm:mb-8 tracking-tighter">Ready to Build the Future?</h2>
                  <p className="text-slate-500 mb-8 sm:mb-12 text-base sm:text-lg max-w-xl mx-auto font-medium">
                    Bas ek message ki doori par hain hum. Aapka vision aur hamari skills mil kar kamaal karengi.
                  </p>
                  <a
                    href="https://wa.me/923213998984"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-primary text-white px-8 sm:px-12 py-4 sm:py-5 rounded-2xl font-bold inline-flex items-center space-x-4 hover:shadow-2xl hover:shadow-primary/30 transition-all hover:scale-[1.05]"
                  >
                    <span>Send us a WhatsApp</span>
                    <ArrowRight className="w-6 h-6" />
                  </a>
                </div>
             </div>
           </motion.div>
        </div>
      </section>
    </div>
  );
}

