"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    role: "Business Development Specialist",
    company: "iAssure International Technologies Pvt Ltd",
    duration: "October 2025 – March 2026",
    location: "Pune, India",
    description: "Driving business growth through strategic communication and adaptability. Understanding client requirements and mapping them to technical architecture solutions.",
    highlights: ["Business Growth", "Strategic Communication", "Expansion Mindset", "Adaptability"],
    color: "from-blue-600 to-cyan-500"
  },
  {
    role: "Jr Software Developer",
    company: "AuraInfotech Pvt Ltd",
    duration: "October 2024 – October 2025",
    location: "Pune, India",
    description: "Architected and developed full-stack solutions. Built responsive UIs with React and robust APIs with Node.js and Express.",
    highlights: ["React.js UI", "Node/Express APIs", "MongoDB / MySQL", "Auth Systems", "Performance Optimization"],
    color: "from-violet-600 to-fuchsia-500"
  },
  {
    role: "CAP Specialist / CAP SDS Associate",
    company: "Amazon Development Center UK",
    duration: "2024",
    location: "Remote / UK",
    description: "Managed complex problem-solving scenarios, executing deep research, multitasking, and driving rapid resolution.",
    highlights: ["Problem Solving", "Deep Research", "Multitasking", "Resolution-driven"],
    color: "from-amber-500 to-orange-500"
  }
];

export default function Experience() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 0.8], ["0%", "100%"]);

  return (
    <section id="experience" ref={containerRef} className="py-32 relative bg-transparent">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-24 text-center md:text-left"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-outfit uppercase tracking-wider text-white">
            <span className="text-violet-500">03.</span> Career Journey
          </h2>
          <div className="w-24 h-[1px] bg-violet-500 mt-4 mx-auto md:mx-0"></div>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 -translate-x-1/2 hidden md:block">
            <motion.div 
              className="absolute top-0 w-full bg-gradient-to-b from-cyan-400 via-violet-500 to-transparent shadow-[0_0_15px_rgba(139,92,246,0.5)]" 
              style={{ height: lineHeight }} 
            />
          </div>

          <div className="space-y-24">
            {experiences.map((exp, index) => (
              <div key={index} className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#030305] border-2 border-white z-10 shadow-[0_0_10px_rgba(255,255,255,0.5)] hidden md:block">
                  <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${exp.color} opacity-0 hover:opacity-100 transition-opacity duration-300`} />
                </div>

                {/* Content Card */}
                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? "md:pl-16" : "md:pr-16"}`}>
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50, rotateY: index % 2 === 0 ? -10 : 10 }}
                    whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, type: "spring", bounce: 0.3 }}
                    className="glass-card p-8 rounded-3xl relative overflow-hidden group hover:-translate-y-2 transition-all duration-500"
                    style={{ perspective: "1000px" }}
                  >
                    <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${exp.color} opacity-50 group-hover:opacity-100 transition-opacity`} />
                    
                    <div className="mb-4">
                      <span className="text-sm font-mono text-cyan-300 uppercase tracking-widest">{exp.duration}</span>
                      <h3 className="text-2xl font-bold text-white mt-1 uppercase tracking-wide font-outfit">{exp.role}</h3>
                      <h4 className="text-lg text-gray-400 font-medium">{exp.company}</h4>
                      <span className="text-xs text-gray-500 mt-1 block">{exp.location}</span>
                    </div>

                    <p className="text-gray-300 text-sm leading-relaxed mb-6">
                      {exp.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {exp.highlights.map((highlight, i) => (
                        <span key={i} className="px-3 py-1 text-[10px] uppercase tracking-wider border border-white/10 rounded-full text-gray-400 bg-white/5">
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
