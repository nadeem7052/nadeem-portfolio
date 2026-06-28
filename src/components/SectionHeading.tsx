import { motion } from 'motion/react';

export default function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-12 md:mb-20">
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-gold-500 text-xs font-bold uppercase tracking-widest mb-4"
        >
          {subtitle}
        </motion.p>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: subtitle ? 0.1 : 0 }}
        className="text-3xl md:text-5xl font-extrabold tracking-tighter uppercase leading-none text-white"
      >
        {title.split(' ').map((word, i, arr) => (
          <span key={i} className={i === arr.length - 1 ? 'text-gold-500' : ''}>
            {word}{' '}
          </span>
        ))}
      </motion.h2>
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: '4rem' }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="h-px bg-gold-500 mt-6"
      />
    </div>
  );
}
