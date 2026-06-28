import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center px-6 md:px-12 max-w-7xl mx-auto relative pt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl space-y-8"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full bg-black border border-gold-500 w-max"
        >
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-white">Available for New Projects</span>
        </motion.div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter uppercase leading-none text-white">
          Building modern websites for <br className="hidden lg:block" />
          <span className="text-gold-500">growing businesses.</span>
        </h1>
        <p className="text-2xl leading-snug font-light text-zinc-300 max-w-3xl">
          Hi, I'm <span className="text-white font-medium">Nadeem</span> — an Engineering Student and AI-powered Web Developer. I create modern, responsive and professional websites that help local businesses build a strong online presence.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 pt-8">
          <a href="#projects" className="bg-black text-white px-8 py-4 text-xs font-bold uppercase hover:bg-zinc-800 transition-colors border border-zinc-800 flex items-center justify-center text-center tracking-widest">
            View My Projects
          </a>
          <a href="https://wa.me/917052029400" target="_blank" rel="noopener noreferrer" className="bg-transparent text-white px-8 py-4 text-xs font-bold uppercase hover:text-gold-500 transition-colors border border-zinc-800 hover:border-gold-500 flex items-center justify-center text-center tracking-widest">
            WhatsApp Me
          </a>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-zinc-500 text-xs font-bold uppercase tracking-widest pt-2">
          <span className="flex items-center gap-1.5">
            <span className="text-gold-500 font-sans">✓</span> Responsive Design
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-gold-500 font-sans">✓</span> Fast Loading
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-gold-500 font-sans">✓</span> Mobile Friendly
          </span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-12 left-6 md:left-12 hidden md:flex items-center gap-4 text-zinc-500"
      >
        <span className="text-sm tracking-widest uppercase rotate-90 origin-left translate-y-8 absolute left-1">Scroll</span>
        <div className="w-px h-16 bg-zinc-800 mt-16 relative">
          <motion.div
            animate={{ y: [0, 64, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="w-full h-1/2 bg-gold-500 absolute top-0"
          />
        </div>
      </motion.div>
    </section>
  );
}
