import { Github, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-8 pt-16 pb-8 border-t border-zinc-900 bg-premium-black">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center md:items-start gap-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <a href="#home" className="text-3xl font-extrabold tracking-tighter uppercase leading-none text-white">
              Nadeem<span className="text-gold-500">.</span>
            </a>
            <p className="text-gold-500 font-mono text-[10px] tracking-[0.3em] uppercase mt-2">
              Digital Architect & Full-Stack Developer
            </p>
          </div>
          
          <div className="flex items-center gap-6">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-gold-500 transition-colors">
              <Github size={20} />
              <span className="sr-only">GitHub</span>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-gold-500 transition-colors">
              <Linkedin size={20} />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-gold-500 transition-colors">
              <Twitter size={20} />
              <span className="sr-only">Twitter</span>
            </a>
          </div>
        </div>
        
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-zinc-900 text-zinc-600">
          <p className="text-[9px] uppercase tracking-[0.4em] text-center md:text-left">
            &copy; {currentYear} Nadeem Design Systems — Premium Personal Portfolio
          </p>
          <p className="text-[9px] uppercase tracking-[0.4em] text-gold-500 text-center md:text-right">
            Minimalist Execution • Maximum Impact
          </p>
        </div>
      </div>
    </footer>
  );
}
