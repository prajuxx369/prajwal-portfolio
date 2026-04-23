"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Background - Now Global */}
      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[url('/bg-grid.svg')] bg-center [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_20%,transparent_100%)] opacity-20 pointer-events-none z-0 mix-blend-overlay"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center md:text-left pt-20">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-outfit leading-[1.1] tracking-tight selection:bg-cyan-500/30">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-400">
                Full-Stack Developer
              </span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="mt-6"
          >
            <h2 className="text-xl md:text-2xl lg:text-3xl text-cyan-400 font-light tracking-wide font-outfit uppercase">
              MERN Stack Developer <span className="text-gray-600 hidden md:inline">|</span><br className="md:hidden" /> React.js • Next.js • MongoDB • Express <span className="text-gray-600 hidden lg:inline">|</span><br className="lg:hidden" /> Full-Stack Web Developer
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-8 text-lg md:text-xl text-gray-400 max-w-2xl leading-relaxed"
          >
            I build responsive interfaces, scalable backend systems, REST APIs, and production-ready web applications with a focus on performance, clean architecture, and modern user experience.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
            className="mt-10 flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start"
          >
            <a
              href="#projects"
              className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-all duration-300 hover:scale-105"
            >
              View Projects
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              className="px-8 py-4 border border-white/20 text-white font-semibold rounded-full hover:bg-white/5 hover:border-cyan-400 transition-all duration-300 backdrop-blur-sm shadow-[0_0_20px_rgba(0,0,0,0)] hover:shadow-[0_0_20px_rgba(0,223,216,0.3)] hover:scale-105"
            >
              Download Resume
            </a>
            <a
              href="https://linkedin.com/in/prajuxx369"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 text-gray-300 hover:text-cyan-400 font-medium transition-colors uppercase tracking-widest text-sm underline-offset-8 decoration-1 hover:underline"
            >
              Let&apos;s Connect
            </a>
          </motion.div>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-xs uppercase tracking-[0.3em] text-gray-500 font-medium">Scroll to explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gray-500 to-transparent"></div>
      </motion.div>
    </section>
  );
}
