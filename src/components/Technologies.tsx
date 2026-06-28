import { motion } from 'motion/react';
import SectionHeading from './SectionHeading';
import { 
  Code, 
  Paintbrush, 
  FileCode2, 
  Atom, 
  Wind, 
  Zap, 
  GitBranch, 
  Github, 
  Cloud, 
  Sparkles, 
  MessageSquare, 
  MonitorPlay 
} from 'lucide-react';

const technologies = [
  { icon: Code, name: 'HTML5' },
  { icon: Paintbrush, name: 'CSS3' },
  { icon: FileCode2, name: 'JavaScript' },
  { icon: Atom, name: 'React' },
  { icon: Wind, name: 'Tailwind CSS' },
  { icon: Zap, name: 'Vite' },
  { icon: GitBranch, name: 'Git' },
  { icon: Github, name: 'GitHub' },
  { icon: Cloud, name: 'Netlify' },
  { icon: Sparkles, name: 'Google AI Studio' },
  { icon: MessageSquare, name: 'ChatGPT' },
  { icon: MonitorPlay, name: 'VS Code' },
];

export default function Technologies() {
  return (
    <section id="technologies" className="py-24 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
      <SectionHeading 
        title="Technologies & Tools" 
        subtitle="Technologies I use to build modern, responsive and high-performance websites." 
      />
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 mt-16">
        {technologies.map((tech, i) => {
          const Icon = tech.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800 p-6 flex flex-col items-center justify-center text-center hover:border-gold-500 hover:-translate-y-2 transition-all duration-300 rounded-2xl group h-full gap-4"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gold-500/10 border border-gold-500/20 group-hover:scale-110 transition-transform duration-300 text-gold-500">
                <Icon size={24} strokeWidth={1.5} />
              </div>
              <h3 className="text-white text-xs font-black uppercase tracking-widest">
                {tech.name}
              </h3>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
