"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section id="about" ref={containerRef} className="py-32 relative overflow-hidden bg-transparent">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-20 text-center md:text-left"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-outfit uppercase tracking-wider text-white">
            <span className="text-cyan-400">01.</span> Identity
          </h2>
          <div className="w-24 h-[1px] bg-cyan-400 mt-4 mx-auto md:mx-0"></div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Left Side - Image / Masked Element */}
          <div className="w-full lg:w-5/12 relative">
            <motion.div 
              style={{ y }}
              className="relative aspect-[4/5] max-w-sm mx-auto w-full"
            >
              {/* Animated backdrop layers */}
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-blue-500/20 translate-x-4 translate-y-4 rounded-2xl backdrop-blur-3xl" />
              <div className="absolute inset-0 border border-white/10 rounded-2xl z-10" />
              
              {/* Main image mask */}
              <div className="absolute inset-0 bg-[#0a0a0f] rounded-2xl overflow-hidden z-20" style={{ clipPath: "polygon(0 0, 100% 0, 100% 90%, 0 100%)" }}>
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-luminosity hover:mix-blend-normal hover:scale-105 hover:opacity-80 transition-all duration-700 ease-in-out cursor-pointer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              </div>
              
              {/* Floating decorative elements */}
              <motion.div 
                animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-8 -top-8 w-24 h-24 border border-cyan-400/30 rounded-full backdrop-blur-xl bg-cyan-400/5 z-30 flex items-center justify-center"
              >
                <span className="font-outfit text-xs tracking-widest text-cyan-300">EST. 2024</span>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Side - Content */}
          <div className="w-full lg:w-7/12">
            <motion.div
              style={{ opacity }}
              className="space-y-8 text-lg text-gray-300 glass-card p-10 rounded-3xl relative"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-[50px] pointer-events-none"></div>

              <p className="leading-relaxed text-xl text-gray-200">
                &ldquo;I am a full-stack developer focused on building scalable, modern web applications using the MERN ecosystem. My work combines frontend precision, backend logic, API architecture, database integration, and performance-driven development. I enjoy turning ideas into polished digital products that are both functional and visually strong.&rdquo;
              </p>
              
              <div className="w-full h-[1px] bg-white/5"></div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
                <div>
                  <h4 className="text-white font-bold mb-2 uppercase tracking-widest text-xs">Core Focus</h4>
                  <p className="text-gray-400">Specializing in scalable full-stack web applications, seamless API integrations, and robust backend architectures.</p>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-2 uppercase tracking-widest text-xs">Problem Solving</h4>
                  <p className="text-gray-400">Passionate about clean, maintainable, production-ready code with a relentless mindset for tackling complex logic.</p>
                </div>
                <div className="md:col-span-2">
                  <h4 className="text-white font-bold mb-2 uppercase tracking-widest text-xs">Unique Perspective</h4>
                  <p className="text-gray-400">A unique blend of deep analytical design thinking fused with an interest in Vedic astrology, bringing both structure and intuitive balance to digital ecosystems.</p>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-6 border-t border-white/5">
                {[
                  { label: "Journey", value: "2+ Years" },
                  { label: "Focus", value: "MERN Stack" },
                  { label: "Architecture", value: "API & DBs" },
                  { label: "Approach", value: "UI + Logic" },
                ].map((stat, i) => (
                  <div key={i} className="flex flex-col">
                    <span className="text-2xl font-bold text-white font-outfit">{stat.value}</span>
                    <span className="text-xs text-cyan-400 uppercase tracking-wider mt-1">{stat.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
