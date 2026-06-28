import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import { featuredProjects } from '../data';
import SectionHeading from './SectionHeading';

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <SectionHeading title="Featured Projects" subtitle="A selection of my recent professional work." />
      
      <div className="space-y-32">
        {featuredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gold-500 text-black p-8 md:p-12 flex flex-col lg:flex-row gap-12 items-stretch"
          >
            <div className="w-full lg:w-1/2 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-xs font-black uppercase tracking-widest mb-2 opacity-60">Featured Project</h2>
                    <h3 className="text-4xl md:text-5xl font-extrabold uppercase leading-none tracking-tighter">{project.title}</h3>
                    {project.category && (
                      <p className="text-sm font-bold mt-2">{project.category}</p>
                    )}
                  </div>
                  <div className="bg-black text-gold-500 px-4 py-1 text-[10px] font-bold uppercase tracking-tighter hidden md:block">Live Platform</div>
                </div>
                
                <p className="text-lg leading-tight font-medium my-6 opacity-90 max-w-lg">
                  {project.description}
                </p>
                
                {project.highlights && (
                  <div className="mb-6 space-y-1.5">
                    {project.highlights.map(highlight => (
                      <p key={highlight} className="text-sm font-medium flex items-center gap-2 opacity-80">
                        <span className="text-black">•</span>
                        {highlight}
                      </p>
                    ))}
                  </div>
                )}
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] border border-black/40 px-3 py-1 font-bold uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4 pt-4 border-t border-black/10">
                 {project.liveUrl && (
                   <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="bg-black text-white px-6 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-zinc-800 transition-colors flex items-center gap-2">
                     <ExternalLink size={14} />
                     <span>View Live Website</span>
                   </a>
                 )}
                 <a href="#contact" className="bg-transparent border border-black text-black px-6 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-black/5 transition-colors flex items-center gap-2">
                   <span>Contact Me</span>
                 </a>
              </div>
            </div>

            <div className="w-full lg:w-1/2 min-h-[300px] bg-white/10 border-2 border-black/20 flex items-center justify-center overflow-hidden relative group">
               <div className="text-center p-8 transform group-hover:scale-105 transition-transform duration-700">
                 <div className="w-16 h-16 border border-black/30 mx-auto flex items-center justify-center transform rotate-45 mb-8">
                   <span className="block transform -rotate-45 text-2xl">📦</span>
                 </div>
                 <span className="block text-black/60 text-2xl md:text-3xl font-light tracking-widest uppercase">{project.title}</span>
               </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
