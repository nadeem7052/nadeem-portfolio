import { motion } from 'motion/react';
import SectionHeading from './SectionHeading';
import { skills } from '../data';

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 md:px-12 max-w-7xl mx-auto bg-zinc-950/50">
      <SectionHeading title="Technical Expertise" subtitle="Technologies and tools I use to bring ideas to life." />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
        {skills.map((skillGroup, groupIndex) => (
          <motion.div
            key={skillGroup.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: groupIndex * 0.1, duration: 0.5 }}
            className="space-y-6 bg-zinc-900/50 border border-zinc-800 p-8"
          >
            <h3 className="text-gold-500 text-[10px] font-bold uppercase mb-4 tracking-tighter">
              {skillGroup.category}
            </h3>
            <ul className="text-xs space-y-2 text-zinc-400 font-mono">
              {skillGroup.items.map((skill, index) => (
                <motion.li
                  key={skill}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (groupIndex * 0.1) + (index * 0.05), duration: 0.3 }}
                  className="flex items-center"
                >
                  <span>+ {skill}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
