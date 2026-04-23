"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Code2, Server, Database, Wrench, Sparkles } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: Code2,
    color: "cyan",
    image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=800&auto=format&fit=crop",
    skills: ["React.js", "Next.js", "JavaScript ES6+", "HTML5", "CSS3", "Responsive UI"],
  },
  {
    title: "Backend",
    icon: Server,
    color: "blue",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop",
    skills: ["Node.js", "Express.js", "REST APIs", "Authentication"],
  },
  {
    title: "Database",
    icon: Database,
    color: "violet",
    image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=800&auto=format&fit=crop",
    skills: ["MongoDB", "MySQL"],
  },
  {
    title: "Tools & DevOps",
    icon: Wrench,
    color: "fuchsia",
    image: "https://images.unsplash.com/photo-1607799279861-4dddf8473d71?q=80&w=800&auto=format&fit=crop",
    skills: ["Git", "GitHub", "Performance Optimization", "API Integration"],
  },
  {
    title: "Additional Strengths",
    icon: Sparkles,
    color: "amber",
    image: "https://images.unsplash.com/photo-1532968961962-810cb8e859f5?q=80&w=800&auto=format&fit=crop",
    skills: ["Design", "Problem Solving", "Communication", "Vedic Astrology"],
  },
];

const colorVariants = {
  cyan: "group-hover:border-cyan-400 bg-cyan-400/5 text-cyan-400 shadow-[0_0_30px_rgba(0,223,216,0.1)] border-cyan-400/30",
  blue: "group-hover:border-blue-400 bg-blue-400/5 text-blue-400 shadow-[0_0_30px_rgba(59,130,246,0.1)] border-blue-400/30",
  violet: "group-hover:border-violet-400 bg-violet-400/5 text-violet-400 shadow-[0_0_30px_rgba(139,92,246,0.1)] border-violet-400/30",
  fuchsia: "group-hover:border-fuchsia-400 bg-fuchsia-400/5 text-fuchsia-400 shadow-[0_0_30px_rgba(217,70,239,0.1)] border-fuchsia-400/30",
  amber: "group-hover:border-amber-400 bg-amber-400/5 text-amber-400 shadow-[0_0_30px_rgba(245,158,11,0.1)] border-amber-400/30",
};

interface ColorVariants {
  [key: string]: string;
}

export default function Skills() {
  const containerRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["5%", "-65%"]);

  return (
    <section ref={containerRef} id="skills" className="relative h-[300vh] bg-transparent">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        
        {/* Background elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vw] max-w-[1200px] max-h-[1200px] border border-white/[0.02] rounded-full pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] border border-white/[0.03] rounded-full pointer-events-none"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-20 mb-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-outfit uppercase tracking-wider text-white mix-blend-difference">
              <span className="text-blue-500">02.</span> Universe of Skills
            </h2>
            <div className="w-24 h-[1px] bg-blue-500 mt-4"></div>
          </motion.div>
        </div>

        <motion.div style={{ x }} className="flex gap-8 md:gap-12 pl-6 md:pl-12 items-center w-max">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon;
            const themeClass = (colorVariants as ColorVariants)[category.color];

            return (
              <div
                key={category.title}
                className="group relative w-[300px] sm:w-[350px] md:w-[400px] h-[400px] shrink-0"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-[2.5rem] blur-xl group-hover:blur-2xl transition-all opacity-50 duration-500 pointer-events-none" />
                
                <div className={`glass-card w-full h-full p-8 md:p-10 rounded-[2.5rem] relative overflow-hidden backdrop-blur-2xl border border-white/5 transition-all duration-500 flex flex-col ${themeClass}`}>
                  
                  {/* Background Image Layer (Dimmed) */}
                  <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out group-hover:scale-[1.15] opacity-20 mix-blend-overlay" style={{ backgroundImage: `url(${category.image})` }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#010102] via-[#010102]/80 to-transparent pointer-events-none" />

                  {/* Glowing Corner */}
                  <div className="absolute -top-16 -right-16 w-32 h-32 bg-current opacity-20 blur-[50px] rounded-full group-hover:scale-150 transition-transform duration-700 pointer-events-none" />

                  <div className="flex items-center gap-4 mb-8 relative z-10 transition-transform duration-500 group-hover:-translate-y-2">
                    <div className="p-3 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md group-hover:scale-110 transition-transform duration-500 bg-current bg-opacity-20 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                      <Icon size={24} className="text-white drop-shadow-[0_0_10px_currentColor]" />
                    </div>
                    <h3 className="text-2xl font-outfit font-bold uppercase tracking-widest text-white group-hover:text-current transition-colors duration-300 drop-shadow-md">
                      {category.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-3 mt-auto relative z-10">
                    {category.skills.map((skill) => (
                      <div
                        key={skill}
                        className="px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider border border-white/10 bg-white/5 text-gray-300 shadow-none hover:-translate-y-1 hover:border-current hover:text-white transition-all cursor-crosshair backdrop-blur-sm"
                      >
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 right-10 flex items-center gap-4 opacity-50 pointer-events-none">
          <span className="text-xs uppercase tracking-widest text-white">Scroll down to slide</span>
          <div className="w-16 h-[1px] bg-gradient-to-r from-white/50 to-transparent"></div>
        </div>

      </div>
    </section>
  );
}
