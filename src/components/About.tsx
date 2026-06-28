import { motion } from 'motion/react';
import SectionHeading from './SectionHeading';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
        <div className="w-full lg:w-1/2">
          <SectionHeading 
            title="About Me" 
            subtitle="Engineering Student • AI-powered Web Developer • Building Websites That Help Businesses Grow" 
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-zinc-400 text-lg leading-relaxed font-light"
          >
            <p>
              Hi, I'm Nadeem, an Engineering Student from India and an AI-powered Web Developer.
            </p>
            <p>
              I specialize in creating modern, responsive and professional websites for local businesses, startups and personal brands. My focus is on building websites that are clean, fast, mobile-friendly and designed to create a strong first impression.
            </p>
            <p>
              I enjoy solving real business problems through simple and effective web solutions. Every project I build helps me improve my skills while helping businesses establish a stronger online presence.
            </p>
            <p>
              I believe every business deserves a professional website, regardless of its size. My goal is to deliver websites that build trust, attract customers and support business growth.
            </p>
          </motion.div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full lg:w-1/2"
        >
          <div className="relative aspect-square max-w-md mx-auto group">
            <div className="absolute inset-0 border border-gold-500 translate-x-4 translate-y-4" />
            <div className="absolute inset-0 bg-zinc-900/50 border border-zinc-800 z-10 flex items-center justify-center overflow-hidden">
               <div className="absolute top-0 left-0 p-4 text-gold-500 opacity-20 text-8xl font-serif italic">N</div>
               {/* Minimalist graphic since there is no photo */}
               <div className="w-full h-full bg-zinc-900/50 flex flex-col items-center justify-center">
                  <div className="w-24 h-24 border border-gold-500/30 rounded-none flex items-center justify-center mb-6 bg-[#050505]">
                    <span className="text-4xl font-extrabold text-white">N</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="w-2 h-2 rounded-none bg-gold-500"></span>
                    <span className="w-2 h-2 rounded-none bg-gold-500/50"></span>
                    <span className="w-2 h-2 rounded-none bg-gold-500/20"></span>
                  </div>
               </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-20">
        {[
          { 
            icon: '🎓', 
            title: 'Engineering Student',
            description: 'Passionate about technology and continuously learning modern web development.'
          },
          { 
            icon: '💻', 
            title: 'AI Web Developer',
            description: 'Building responsive and professional websites using modern AI-powered development tools.'
          },
          { 
            icon: '🚀', 
            title: 'Live Projects',
            description: '1+ Successfully Completed Website'
          },
          { 
            icon: '📍', 
            title: 'Based in India',
            description: 'Available to work with local businesses, startups and entrepreneurs.'
          },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
            className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800 p-6 md:p-8 flex flex-col items-center text-center hover:border-gold-500 hover:-translate-y-2 transition-all duration-300 rounded-2xl group h-full"
          >
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gold-500/10 border border-gold-500/20 mb-6 group-hover:scale-110 transition-transform duration-300">
              <span className="text-xl">{stat.icon}</span>
            </div>
            <h3 className="text-white text-xs font-black uppercase tracking-widest leading-relaxed mb-3">
              {stat.title}
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed font-light">
              {stat.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
