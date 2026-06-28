import { motion } from 'motion/react';
import SectionHeading from './SectionHeading';

const steps = [
  { 
    icon: '💬', 
    title: 'Consultation',
    description: 'Discuss business goals and website requirements.'
  },
  { 
    icon: '📋', 
    title: 'Planning',
    description: 'Create the website structure and content plan.'
  },
  { 
    icon: '🎨', 
    title: 'Design',
    description: 'Build a modern, clean and user-friendly interface.'
  },
  { 
    icon: '💻', 
    title: 'Development',
    description: 'Develop a responsive, fast and optimized website.'
  },
  { 
    icon: '✅', 
    title: 'Testing',
    description: 'Test responsiveness, performance and functionality.'
  },
  { 
    icon: '🚀', 
    title: 'Launch & Support',
    description: 'Deploy the website and provide post-launch support.'
  }
];

export default function MyDevelopmentProcess() {
  return (
    <section id="process" className="py-24 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
      <SectionHeading title="My Development Process" />
      
      <div className="relative mt-16 md:mt-24">
        {/* Connecting Line */}
        <div className="absolute left-[24px] lg:left-0 lg:top-[24px] top-0 bottom-0 lg:bottom-auto w-[1px] lg:w-full lg:h-[1px] bg-gold-500/20 -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-6 gap-8 lg:gap-4">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative flex flex-row lg:flex-col items-start lg:items-center gap-6 lg:gap-4 group"
            >
              {/* Step Icon / Node */}
              <div className="w-12 h-12 shrink-0 flex items-center justify-center rounded-full bg-[#0a0a0a] border-2 border-zinc-800 text-xl group-hover:border-gold-500 group-hover:bg-gold-500/10 group-hover:-translate-y-1 transition-all duration-300 z-10 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                {step.icon}
              </div>
              
              {/* Content Card */}
              <div className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800 p-5 rounded-2xl group-hover:border-gold-500/50 transition-all duration-300 w-full text-left lg:text-center mt-0 lg:mt-4 h-full flex flex-col">
                <div className="text-gold-500 text-[10px] font-bold uppercase tracking-widest mb-2">Step {i + 1}</div>
                <h3 className="text-white text-xs font-black uppercase tracking-widest mb-2">
                  {step.title}
                </h3>
                <p className="text-zinc-400 text-[11px] leading-relaxed font-light">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
