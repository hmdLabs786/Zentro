import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle2, X } from "lucide-react";
import { useState, FormEvent } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({ 
    name: "", 
    email: "", 
    whatsappNumber: "", 
    businessName: "", 
    message: "" 
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    // Ensure +92 prefix for the target number
    const fullNumber = formData.whatsappNumber.replace(/^0+/, "");
    const targetNumber = `92${fullNumber}`;

    // Construct the actual Thank You message for the client
    const msg = `Dear ${formData.name},\n\nThank you for reaching out to Zentro Digital Arts! We have received your inquiry for "${formData.businessName}". Our team will analyze your requirements and get back to you shortly.\n\nYour Message: ${formData.message}\n\nQuality is our priority!`;
    
    // Open WhatsApp targeted at the CLIENT's own number
    window.open(`https://wa.me/${targetNumber}?text=${encodeURIComponent(msg)}`, "_blank");
    
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 8000);
    setFormData({ name: "", email: "", whatsappNumber: "", businessName: "", message: "" });
  };

  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] sm:text-xs mb-4 block"
          >
            Direct Support
          </motion.span>
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black text-brand-text mb-6 tracking-tighter italic uppercase leading-none">
            Let's <span className="logo-gradient">Connect.</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto font-medium">
            Contact us and let's discuss how we can grow your business with premium digital solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-2xl sm:text-4xl font-black text-brand-text mb-8 sm:mb-10 tracking-tight uppercase italic underline decoration-primary/20 decoration-4 sm:decoration-8 underline-offset-8">Information.</h2>
            <div className="space-y-8 sm:space-y-10 mb-10 sm:mb-12">
              <div className="flex items-start space-x-4 sm:space-x-6 group">
                <div className="bg-white p-4 sm:p-5 rounded-2xl text-primary border border-slate-100 lux-shadow transition-transform group-hover:scale-110">
                  <Mail className="w-6 h-6 sm:w-8 sm:h-8" />
                </div>
                <div>
                  <h4 className="text-lg sm:text-xl font-black text-brand-text mb-1 tracking-tight">Main Email</h4>
                  <p className="text-slate-500 font-medium text-sm sm:text-base">approzoworld@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 sm:space-x-6 group">
                <div className="bg-white p-4 sm:p-5 rounded-2xl text-primary border border-slate-100 lux-shadow transition-transform group-hover:scale-110">
                  <Phone className="w-6 h-6 sm:w-8 sm:h-8" />
                </div>
                <div>
                  <h4 className="text-lg sm:text-xl font-black text-brand-text mb-1 tracking-tight">WhatsApp / Support</h4>
                  <p className="text-slate-500 font-medium tracking-widest text-sm sm:text-base">+92 321 3998984</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 sm:space-x-6 group">
                <div className="bg-white p-4 sm:p-5 rounded-2xl text-primary border border-slate-100 lux-shadow transition-transform group-hover:scale-110">
                  <MapPin className="w-6 h-6 sm:w-8 sm:h-8" />
                </div>
                <div>
                  <h4 className="text-lg sm:text-xl font-black text-brand-text mb-1 tracking-tight">Our HQ</h4>
                  <p className="text-slate-500 font-medium leading-relaxed tracking-tight text-sm sm:text-base">Nazimabad no 5C Karachi,<br />Pakistan</p>
                </div>
              </div>
            </div>

            <div className="rounded-[2.5rem] sm:rounded-[3rem] p-8 sm:p-12 bg-slate-900 lux-shadow relative overflow-hidden group">
               <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-transparent opacity-50"></div>
               <div className="relative z-10">
                  <h3 className="text-2xl sm:text-3xl font-black text-white mb-4 tracking-tighter uppercase italic leading-tight">Modern Arts <br /> HQ</h3>
                  <p className="text-slate-400 font-medium mb-6 sm:mb-8 text-sm sm:text-base">Visit us for a coffee and discuss your next big masterpiece.</p>
                  <div className="w-16 h-1 w-20 bg-primary mb-4"></div>
                  <p className="text-primary font-black text-lg sm:text-xl tracking-tighter uppercase italic">Karachi, PK</p>
               </div>
               
               <div className="absolute top-10 right-10 opacity-10">
                  <MapPin className="w-20 h-20 sm:w-32 sm:h-32 text-white" />
               </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-white p-8 sm:p-10 md:p-14 rounded-[2.5rem] sm:rounded-[3rem] shadow-2xl border border-slate-100 lux-shadow"
          >
            <h2 className="text-2xl sm:text-4xl font-black text-brand-text mb-8 sm:mb-10 tracking-tight uppercase italic underline decoration-primary/20 decoration-4 sm:decoration-8 underline-offset-8">Direct Form.</h2>
            
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 border border-green-100 p-6 sm:p-8 rounded-3xl text-center"
              >
                <div className="w-16 h-16 sm:w-20 h-20 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-200">
                  <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10" />
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-brand-text mb-4 tracking-tighter uppercase italic">Thank You!</h3>
                <p className="text-green-800 font-bold text-base sm:text-lg mb-2 leading-relaxed">
                  We have sent your details to our team. You will receive a 'Thank You' reply soon on your WhatsApp.
                </p>
                <p className="text-slate-500 font-medium text-sm sm:text-base">Please check your WhatsApp for our message.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                  <div className="space-y-2 sm:space-y-3">
                    <label className="text-[10px] sm:text-sm font-black text-brand-text uppercase tracking-widest pl-1">Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ahmed Ali"
                      className="w-full px-5 py-4 sm:px-6 sm:py-5 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all font-bold tracking-tight text-brand-text text-sm sm:text-base"
                    />
                  </div>
                  <div className="space-y-2 sm:space-y-3">
                    <label className="text-[10px] sm:text-sm font-black text-brand-text uppercase tracking-widest pl-1">Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="ahmed@example.com"
                      className="w-full px-5 py-4 sm:px-6 sm:py-5 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all font-bold tracking-tight text-brand-text text-sm sm:text-base"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                  <div className="space-y-2 sm:space-y-3">
                    <label className="text-[10px] sm:text-sm font-black text-brand-text uppercase tracking-widest pl-1">WhatsApp Number</label>
                    <div className="relative">
                       <div className="absolute left-6 top-1/2 -translate-y-1/2 font-black text-brand-text tracking-tighter text-base sm:text-lg border-r border-slate-200 pr-4 italic leading-none">
                          +92
                       </div>
                       <input
                        type="tel"
                        required
                        value={formData.whatsappNumber}
                        onChange={(e) => {
                          const val = e.target.value.replace(/[^0-9]/g, "");
                          setFormData({ ...formData, whatsappNumber: val });
                        }}
                        placeholder="3211234567"
                        className="w-full pl-20 sm:pl-22 pr-6 py-4 sm:py-5 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all font-bold tracking-tight text-brand-text text-sm sm:text-base"
                      />
                    </div>
                  </div>
                  <div className="space-y-2 sm:space-y-3">
                    <label className="text-[10px] sm:text-sm font-black text-brand-text uppercase tracking-widest pl-1">Business Name</label>
                    <input
                      type="text"
                      required
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      placeholder="Your Brand Name"
                      className="w-full px-5 py-4 sm:px-6 sm:py-5 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all font-bold tracking-tight text-brand-text text-sm sm:text-base"
                    />
                  </div>
                </div>

                <div className="space-y-2 sm:space-y-3">
                  <label className="text-[10px] sm:text-sm font-black text-brand-text uppercase tracking-widest pl-1">Tell us your goal</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Briefly describe your requirements..."
                    className="w-full px-5 py-4 sm:px-6 sm:py-5 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all font-bold tracking-tight text-brand-text resize-none text-sm sm:text-base"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-5 sm:py-6 bg-primary text-white rounded-2xl font-black text-base sm:text-lg flex items-center justify-center space-x-3 transition-all shadow-xl hover:scale-[1.02] active:scale-95 btn-primary-shadow uppercase italic tracking-tighter"
                >
                  <span>Forward To WhatsApp</span>
                  <Send className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
