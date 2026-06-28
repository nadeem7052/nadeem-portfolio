import { motion } from 'motion/react';
import { Mail, MapPin, Phone } from 'lucide-react';
import SectionHeading from './SectionHeading';

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 max-w-7xl mx-auto bg-zinc-950/50">
      <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
        <div className="w-full lg:w-1/2">
          <SectionHeading title="Let's Connect" subtitle="Ready to start a project? Reach out and let's discuss how I can help." />
          
          <div className="space-y-10 mt-12">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-start gap-6"
            >
              <div className="w-12 h-12 rounded-none border border-gold-500/30 flex items-center justify-center shrink-0 bg-gold-500/5">
                <Mail className="text-gold-500" size={20} />
              </div>
              <div>
                <h4 className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-1">Email</h4>
                <a href="mailto:nadeemk7052@gmail.com" className="text-white hover:text-gold-500 transition-colors text-sm font-medium">
                  nadeemk7052@gmail.com
                </a>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex items-start gap-6"
            >
              <div className="w-12 h-12 rounded-none border border-gold-500/30 flex items-center justify-center shrink-0 bg-gold-500/5">
                <Phone className="text-gold-500" size={20} />
              </div>
              <div>
                <h4 className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-1">Phone</h4>
                <a href="tel:+917052029400" className="text-white hover:text-gold-500 transition-colors text-sm font-medium">
                  +91 7052029400
                </a>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex items-start gap-6"
            >
              <div className="w-12 h-12 rounded-none border border-gold-500/30 flex items-center justify-center shrink-0 bg-gold-500/5">
                <MapPin className="text-gold-500" size={20} />
              </div>
              <div>
                <h4 className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-1">Location</h4>
                <p className="text-white text-sm font-medium">
                  Available Worldwide <br />
                  <span className="text-zinc-500">(Remote)</span>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full lg:w-1/2 bg-[#111] p-8 md:p-12 border border-zinc-800"
        >
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label htmlFor="name" className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Name</label>
              <input 
                type="text" 
                id="name" 
                className="w-full bg-[#050505] border border-zinc-800 rounded-none px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                placeholder="Your Name"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="email" className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Email</label>
              <input 
                type="email" 
                id="email" 
                className="w-full bg-[#050505] border border-zinc-800 rounded-none px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                placeholder="your.email@domain.com"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="message" className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Message</label>
              <textarea 
                id="message" 
                rows={5}
                className="w-full bg-[#050505] border border-zinc-800 rounded-none px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors resize-none"
                placeholder="Tell me about your project..."
              ></textarea>
            </div>
            
            <button 
              type="submit"
              className="w-full bg-gold-500 hover:bg-gold-400 text-black font-bold py-4 px-8 transition-colors mt-4 uppercase tracking-widest text-xs"
            >
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
