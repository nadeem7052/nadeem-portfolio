import { motion } from 'motion/react';
import { MessageCircle, FolderOpen, Check } from 'lucide-react';

export default function CallToAction() {
  const scrollIntoView = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative bg-zinc-900/40 backdrop-blur-md border border-zinc-800 rounded-3xl p-10 md:p-16 text-center shadow-[0_0_50px_rgba(212,175,55,0.05)] hover:border-gold-500/30 transition-all duration-500 overflow-hidden group"
      >
        {/* Subtle glow background */}
        <div className="absolute inset-0 bg-gradient-to-br from-gold-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight">
            Ready to Build Your Business Website?
          </h2>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed font-light mb-10 max-w-2xl mx-auto">
            Let's create a modern, responsive and professional website that helps your business grow and build trust online.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-12">
            <a 
              href="https://wa.me/917052029400" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-gold-500 hover:bg-gold-400 text-black px-8 py-4 text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-3 rounded-none hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
            >
              <MessageCircle size={18} />
              <span>Chat on WhatsApp</span>
            </a>
            
            <button 
              onClick={() => scrollIntoView('projects')}
              className="w-full sm:w-auto bg-transparent border border-zinc-700 hover:border-white text-white hover:bg-white hover:text-black px-8 py-4 text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-3 rounded-none"
            >
              <FolderOpen size={18} />
              <span>View My Projects</span>
            </button>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-xs font-medium text-zinc-500 uppercase tracking-wider">
            <span className="flex items-center gap-2">
              <Check size={14} className="text-gold-500" /> Modern Design
            </span>
            <span className="flex items-center gap-2">
              <Check size={14} className="text-gold-500" /> Mobile Responsive
            </span>
            <span className="flex items-center gap-2">
              <Check size={14} className="text-gold-500" /> Fast Delivery
            </span>
            <span className="flex items-center gap-2">
              <Check size={14} className="text-gold-500" /> Ongoing Support
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
