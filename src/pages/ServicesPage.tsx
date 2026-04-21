import { motion } from "motion/react";
import { Palette, Smartphone, Bot, Zap, Monitor, CheckCircle2, ChevronDown, Rocket, MessageCircle } from "lucide-react";
import { useState } from "react";

export default function ServicesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const services = [
    {
      title: "Website Development",
      icon: <Monitor className="w-8 h-8" />,
      forBusiness: "Local Shops, Corporate Offices, E-commerce Stores.",
      desc: "Hum sirf website nahi banate, hum aapke shop ko online shift karte hain. Modern technology aur fast speed ke saath.",
      impact: "Online presence barhti hai aur customer trust gain hota hai.",
      features: ["Custom UI/UX Design", "Mobile Responsive", "High-speed Performance", "SEO Ready Structure"]
    },
    {
      title: "Graphic Designing",
      icon: <Palette className="w-8 h-8" />,
      forBusiness: "Social Media Brands, Real Estate, Restaurants.",
      desc: "Brand ki pehchan uske design se hoti hai. Hum luxury graphics create karte hain jo dhene walay ko mutazir kar dein.",
      impact: "Brand value barhti hai aur log aapke business ko premium samajhte hain.",
      features: ["Professional Logo Design", "Social Media Posts", "Brand Guidelines", "Premium Print Materials"]
    },
    {
      title: "App Development",
      icon: <Smartphone className="w-8 h-8" />,
      forBusiness: "Services Providers, Delivery Apps, Educational Centers.",
      desc: "Aapke customers ke hatho mein aapka business. Android aur iOS apps jo use karne mein asaan aur fast hoon.",
      impact: "Customer retention behter hoti hai aur baar baar orders milte hain.",
      features: ["Native App Performance", "User-friendly Interface", "Smooth Animations", "Secure Database Sync"]
    },
    {
      title: "Chatbot Development",
      icon: <Bot className="w-8 h-8" />,
      forBusiness: "Customer Support Teams, Sales Agencies, Small Schools.",
      desc: "Aapka business kabhi sota nahi. AI chatbots jo aapke handle se lead generate karte hain aur bat kartay hain.",
      impact: "Manual work kam hota hai aur sales inquiries hamesha reply pati hain.",
      features: ["24/7 Auto Replies", "Lead Capture System", "Integrations with WhatsApp/Messenger", "Smart AI Logic"]
    },
    {
      title: "Business Automation",
      icon: <Zap className="w-8 h-8" />,
      forBusiness: "Production Factories, Large Sales Teams, Consultants.",
      desc: "Puranay aur thaka dhene walay kamo ko machine par chorein. Hum aapke workflows ko simple aur fast banate hain.",
      impact: "Time aur paisa dono ki bachat hoti hai, galtiyan kam hoti hain.",
      features: ["Custom Workflow Mapping", "Service-to-Service Integration", "Automated Reports", "System Efficiency Audit"]
    }
  ];

  const faqs = [
    { q: "Website banne mein kitna time lagta hai?", a: "Ek basic website 4-7 dino mein tayyar ho jati hai. Complex designs mein extra time lag sakta hai." },
    { q: "Kia aap domain aur hosting bhi dete hain?", a: "Ji haan, hum complete package dete hain taake aap ko koi tension na ho." },
    { q: "Kia designs mobile par sahi nazar ayenge?", a: "Beshaq! Hamari har website 'Mobile-First' hoti hai taake har screen par luxury nazar aye." },
    { q: "Payment ka kia procedure hai?", a: "Hum 50% advance aur 50% project completion par charge karte hain." }
  ];

  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 sm:mb-24">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] sm:text-xs mb-4 block"
          >
            Premium Solutions Karachi
          </motion.span>
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black text-brand-text mb-6 tracking-tighter uppercase italic leading-none">
            Services <span className="logo-gradient">Detailed.</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto font-medium">
            Karachi ke businesses ke liye custom tailored services. Hum quality par koi samjhota nahi karte.
          </p>
        </div>

        <div className="space-y-8 sm:space-y-12 mb-20 sm:mb-32">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-10 md:p-12 border border-slate-200 lux-shadow group hover:border-primary/20 transition-all duration-500"
            >
              <div className="flex flex-col lg:flex-row gap-10 lg:gap-12">
                <div className="lg:w-1/3">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-primary/10 text-primary rounded-2xl sm:rounded-3xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-brand-text mb-4 tracking-tighter uppercase italic">{service.title}</h3>
                  <div className="inline-block px-4 py-2 bg-blue-50 text-primary text-[10px] sm:text-xs font-bold rounded-lg mb-6">
                    Ideal for: {service.forBusiness}
                  </div>
                </div>
                <div className="lg:w-2/3 border-t lg:border-t-0 lg:border-l border-slate-100 pt-10 lg:pt-0 lg:pl-12">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Service Overview</h4>
                      <p className="text-slate-600 font-medium leading-relaxed mb-6">
                        {service.desc}
                      </p>
                      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Business Impact</h4>
                      <p className="text-primary font-bold leading-relaxed mb-6">
                        {service.impact}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">What's in the box?</h4>
                      <ul className="space-y-4">
                        {service.features.map((feature, fIndex) => (
                          <li key={fIndex} className="flex items-center space-x-3 text-slate-600 font-bold">
                            <CheckCircle2 className="w-5 h-5 text-green-500" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FAQs */}
        <section className="py-16 sm:py-24 border-t border-slate-200">
           <div className="max-w-3xl mx-auto">
             <div className="text-center mb-12 sm:mb-16">
               <h2 className="text-3xl sm:text-4xl font-black text-brand-text tracking-tight uppercase italic">Aam Sawalat (FAQs)</h2>
             </div>
             <div className="space-y-4">
               {faqs.map((faq, idx) => (
                 <div key={idx} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                   <button 
                     onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                     className="w-full p-5 sm:p-6 text-left flex justify-between items-center hover:bg-slate-50 transition-colors"
                   >
                     <span className="font-bold text-brand-text text-base sm:text-lg">{faq.q}</span>
                     <ChevronDown className={`w-5 h-5 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                   </button>
                   {openFaq === idx && (
                     <div className="p-5 sm:p-6 pt-0 text-slate-500 font-medium border-t border-slate-50 text-sm sm:text-base">
                       {faq.a}
                     </div>
                   )}
                 </div>
               ))}
             </div>
           </div>
        </section>

        {/* Support Banner */}
        <section className="mt-20 sm:mt-32">
           <div className="bg-primary p-8 sm:p-12 rounded-[2.5rem] sm:rounded-[3.5rem] flex flex-col md:flex-row items-center justify-between gap-8 lux-shadow">
              <div className="text-white text-center md:text-left">
                 <h3 className="text-2xl sm:text-4xl font-black mb-4 tracking-tight italic uppercase">Confused about which one?</h3>
                 <p className="text-blue-100 font-medium text-base sm:text-lg">Humein batayein, hum mil kar behtareen solution choose karenge.</p>
              </div>
              <a 
                href="https://wa.me/923213998984" 
                target="_blank"
                className="w-full md:w-auto bg-white text-primary px-8 sm:px-10 py-4 sm:py-5 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:scale-105 transition-transform shadow-xl"
              >
                <MessageCircle className="w-6 h-6" />
                <span>Talk to Consultant</span>
              </a>
           </div>
        </section>
      </div>
    </div>
  );
}

