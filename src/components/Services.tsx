import { motion } from 'motion/react';
import { Code, ShoppingCart, Layout } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { services } from '../data';
import React from 'react';

const iconMap: Record<string, React.ReactNode> = {
  Code: <Code size={36} strokeWidth={1} />,
  ShoppingCart: <ShoppingCart size={36} strokeWidth={1} />,
  Layout: <Layout size={36} strokeWidth={1} />,
};

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <SectionHeading title="My Services" subtitle="Specialized solutions to help your business grow and scale." />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="p-10 border border-zinc-800 hover:border-gold-500 bg-zinc-900/50 transition-all duration-300 group cursor-default relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 text-gold-500 opacity-10 text-6xl font-serif italic group-hover:opacity-20 transition-opacity">
              0{index + 1}
            </div>
            
            <div className="text-gold-500 mb-8 transform group-hover:scale-110 transition-transform origin-left duration-300 relative z-10">
              {iconMap[service.icon]}
            </div>
            <h3 className="text-lg font-extrabold uppercase tracking-tighter text-white mb-4 relative z-10">{service.title}</h3>
            <p className="text-zinc-400 font-light leading-relaxed relative z-10">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
