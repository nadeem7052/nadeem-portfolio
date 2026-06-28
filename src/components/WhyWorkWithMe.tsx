import { motion } from 'motion/react';
import SectionHeading from './SectionHeading';

const features = [
  { 
    icon: '⚡', 
    title: 'Fast Delivery',
    description: 'Projects are delivered on time with attention to quality and detail.'
  },
  { 
    icon: '📱', 
    title: 'Mobile Responsive',
    description: 'Every website is optimized to work perfectly on mobile, tablet and desktop.'
  },
  { 
    icon: '💬', 
    title: 'Direct WhatsApp Support',
    description: 'Easy communication before, during and after the project through WhatsApp.'
  },
  { 
    icon: '🔄', 
    title: 'Free Minor Revisions',
    description: 'Small improvements and fixes are included after project delivery.'
  },
];

export default function WhyWorkWithMe() {
  return (
    <section id="why-work-with-me" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <SectionHeading title="Why Work With Me?" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {features.map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800 p-6 md:p-8 flex flex-col items-center text-center hover:border-gold-500 hover:-translate-y-2 transition-all duration-300 rounded-2xl group h-full"
          >
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gold-500/10 border border-gold-500/20 mb-6 group-hover:scale-110 transition-transform duration-300">
              <span className="text-xl">{feature.icon}</span>
            </div>
            <h3 className="text-white text-xs font-black uppercase tracking-widest leading-relaxed mb-3">
              {feature.title}
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed font-light">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
