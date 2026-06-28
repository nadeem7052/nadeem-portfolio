import { motion } from 'motion/react';
import SectionHeading from './SectionHeading';

const highlights = [
  { 
    icon: '💼', 
    title: 'Completed Projects',
    value: '1+'
  },
  { 
    icon: '📱', 
    title: 'Responsive Design',
    value: '100%'
  },
  { 
    icon: '⚡', 
    title: 'Fast Response',
    value: 'Within 24 Hours'
  },
  { 
    icon: '🌍', 
    title: 'Based In',
    value: 'India'
  },
];

export default function ProjectHighlights() {
  return (
    <section id="project-highlights" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <SectionHeading title="Project Highlights" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {highlights.map((highlight, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800 p-6 md:p-8 flex flex-col items-center text-center hover:border-gold-500 hover:-translate-y-2 transition-all duration-300 rounded-2xl group h-full"
          >
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gold-500/10 border border-gold-500/20 mb-6 group-hover:scale-110 transition-transform duration-300">
              <span className="text-xl">{highlight.icon}</span>
            </div>
            <h3 className="text-zinc-400 text-xs font-black uppercase tracking-widest leading-relaxed mb-3">
              {highlight.title}
            </h3>
            <p className="text-gold-500 text-2xl font-extrabold">
              {highlight.value}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
