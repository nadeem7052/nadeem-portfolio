import { motion } from 'motion/react';
import SectionHeading from './SectionHeading';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <SectionHeading title="Client Testimonials" subtitle="Feedback from those I've worked with." />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="w-full py-24 rounded-none border border-zinc-800 bg-[#111] flex flex-col items-center justify-center text-center space-y-4"
      >
        <h2 className="text-zinc-600 text-[10px] font-black uppercase tracking-widest mb-2">Testimonials</h2>
        <p className="text-zinc-400 text-lg md:text-xl italic font-serif max-w-lg px-6">
          "The bridge between concept and commerce."
        </p>
        <p className="text-gold-500 text-[10px] uppercase font-bold mt-8 tracking-widest">Coming Soon</p>
      </motion.div>
    </section>
  );
}
