import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Search, X, Monitor, Rocket, Info } from "lucide-react";
import { useState } from "react";

interface Project {
  title: string;
  category: string;
  img: string;
  link: string;
  description: string;
  purpose: string;
}

export default function PortfolioPage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    { 
      title: "Bright School", 
      category: "Education", 
      img: "https://picsum.photos/seed/school-education/1200/800",
      link: "https://bright-school-six.vercel.app/",
      description: "A comprehensive digital solution for modern educational institutions.",
      purpose: "Built for schools to showcase themselves and to ensure a trust to parents also can inquire about admission"
    },
    { 
      title: "Noor Clinic", 
      category: "Health Care", 
      img: "https://picsum.photos/seed/medical-clinic/1200/800",
      link: "https://noor-clinic-drab.vercel.app/",
      description: "An healthcare website with a modern style for clinics and doctors.",
      purpose: "Designed to handle appointment bookings and to increase digital presence."
    },
    { 
      title: "Pizza King", 
      category: "Food & Restaurant", 
      img: "https://picsum.photos/seed/fresh-pizza/1200/800",
      link: "https://pizza-king-three.vercel.app/",
      description: "Interactive online ordering platform for local restaurants.",
      purpose: "Created to boost restaurant sales through a fast, mobile-responsive menu and simplified checkout process."
    },
    { 
      title: "Bismillah Fabrics", 
      category: "Retail & Textile", 
      img: "https://picsum.photos/seed/luxury-fabrics/1200/800",
      link: "https://bismillah-fabrics-rouge.vercel.app/",
      description: "Premium textile e-commerce experience for clothing brands.",
      purpose: "Engineered for high-volume textile retailers to showcase products with high fidelity and simplified checkout process."
    },
  ];

  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-24 bg-brand-bg">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 sm:mb-24">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] sm:text-xs mb-4 block"
          >
            Our Work
          </motion.span>
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black text-brand-text mb-6 tracking-tighter italic uppercase leading-none">
            Selected <span className="logo-gradient">Deliveries.</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto font-medium">
            We focus on quality over quantity. Here are 4 key demonstrations of how Zentro transforms businesses.
          </p>
        </div>

        <motion.div
          layout
          className="flex flex-col space-y-12 sm:space-y-20"
        >
          {projects.map((project, index) => (
            <motion.div
              layout
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedProject(project)}
              className="group relative rounded-[2.5rem] overflow-hidden bg-white cursor-pointer lux-shadow border border-slate-100 hover:border-primary/20 transition-all"
            >
              <div className="p-8 sm:p-12 md:p-16 flex flex-col justify-center text-center">
                <div className="flex items-center justify-center space-x-2 text-primary font-black uppercase tracking-widest text-[10px] mb-6">
                  <span className="w-8 h-px bg-primary/30"></span>
                  <span>{project.category}</span>
                  <span className="w-8 h-px bg-primary/30"></span>
                </div>
                <h3 className="text-3xl sm:text-5xl font-black text-brand-text mb-6 tracking-tighter italic uppercase leading-tight group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-500 font-medium text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex items-center justify-center text-primary font-bold space-x-3 group-hover:scale-110 transition-transform">
                  <span className="uppercase tracking-[0.2em] text-xs">View Case Study</span>
                  <Rocket className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Project Details Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-slate-900/40 backdrop-blur-xl"
              />
              
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="relative bg-white w-full max-w-2xl rounded-[2.5rem] overflow-hidden shadow-2xl lux-shadow"
              >
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-8 right-8 z-20 bg-slate-900 text-white p-3 rounded-full hover:scale-110 transition-transform shadow-lg"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="p-8 sm:p-12 md:p-16 lg:p-20 flex flex-col items-center text-center">
                  <div className="inline-flex items-center space-x-2 bg-blue-50 text-primary px-5 py-2 rounded-full mb-10">
                    <Info className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">Exhibition Details</span>
                  </div>

                  <h2 className="text-4xl sm:text-6xl font-black text-brand-text mb-4 tracking-tighter italic uppercase leading-none">
                    {selectedProject.title}
                  </h2>
                  <span className="text-primary font-black uppercase tracking-[0.3em] text-xs mb-12 block">
                    {selectedProject.category}
                  </span>

                  <div className="w-full h-px bg-slate-100 mb-12"></div>

                  <div className="max-w-xl w-full">
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4">Project Overview</h3>
                    <p className="text-brand-text font-bold text-xl mb-12 leading-relaxed">
                      {selectedProject.description}
                    </p>

                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 italic underline underline-offset-4 decoration-primary/30">What is it for?</h3>
                    <p className="text-slate-500 font-medium text-lg mb-12 leading-relaxed">
                      {selectedProject.purpose}
                    </p>
                  </div>

                  <div className="w-full flex flex-col sm:flex-row gap-4 max-w-md">
                    <a 
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-primary text-white py-6 rounded-2xl font-black text-center flex items-center justify-center space-x-3 transition-all hover:scale-[1.02] shadow-xl shadow-primary/20 hover:shadow-primary/30"
                    >
                      <span className="uppercase tracking-widest italic">Live Preview</span>
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                  
                  <p className="text-[10px] text-slate-400 mt-12 uppercase tracking-[0.3em] font-black italic opacity-60">
                    * Interactive demonstration of digital mastery
                  </p>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
