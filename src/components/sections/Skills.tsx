"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";

const skillCategories = [
  {
    title: "Frontend",
    skills: ["React.js", "Next.js", "JavaScript ES6+", "HTML5", "CSS3", "Responsive UI"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "Authentication"],
  },
  {
    title: "Database",
    skills: ["MongoDB", "MySQL"],
  },
  {
    title: "Tools & DevOps",
    skills: ["Git", "GitHub", "Performance Optimization", "API Integration"],
  },
  {
    title: "Additional Strengths",
    skills: ["Design", "Problem Solving", "Communication", "Vedic Astrology"],
  },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <section id="skills" className="py-32 relative bg-[#010102]">
      {/* Background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] border border-white/[0.02] rounded-full pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] border border-white/[0.03] rounded-full pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] max-w-[400px] max-h-[400px] border border-white/[0.04] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-20 mix-blend-difference"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-outfit uppercase tracking-wider text-white">
            <span className="text-blue-500">02.</span> Universe of Skills
          </h2>
          <div className="w-24 h-[1px] bg-blue-500 mt-4 mx-auto"></div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 justify-center">
          {/* Skill Clusters */}
          <div className="w-full flex flex-wrap justify-center gap-10">
            {skillCategories.map((category, idx) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className={`glass-card p-6 md:p-8 rounded-3xl cursor-pointer transition-all duration-500 ${
                  activeCategory === category.title
                    ? "border-cyan-400 bg-cyan-400/5 shadow-[0_0_30px_rgba(0,223,216,0.1)]"
                    : "hover:border-white/20 hover:bg-white-[0.02]"
                }`}
                onMouseEnter={() => setActiveCategory(category.title)}
                onMouseLeave={() => setActiveCategory(null)}
              >
                <h3 className="text-white font-outfit font-bold uppercase tracking-widest text-sm mb-6 text-center">
                  {category.title}
                </h3>
                <div className="flex flex-wrap justify-center gap-3 max-w-[400px]">
                  {category.skills.map((skill, i) => (
                    <motion.div
                      key={skill}
                      whileHover={{ scale: 1.1, y: -2 }}
                      className={`px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider border transition-all duration-300 ${
                        activeCategory === category.title
                          ? "border-cyan-400/50 bg-cyan-400/10 text-cyan-300 shadow-[0_0_10px_rgba(0,223,216,0.2)]"
                          : "border-white/10 bg-white/5 text-gray-400 shadow-none"
                      }`}
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
