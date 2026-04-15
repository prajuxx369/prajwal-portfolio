"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen, Orbit } from "lucide-react";

export default function Education() {
  const educationData = [
    {
      title: "Bachelor of Computer Application",
      institution: "G.H. Raisoni College of Engineering, Nagpur",
      icon: GraduationCap,
      color: "text-blue-400",
      delay: 0.1
    },
    {
      title: "Vedic Astrology",
      institution: "Vedgurukul",
      icon: Orbit,
      color: "text-violet-400",
      delay: 0.2
    },
    {
      title: "Python Full Stack",
      institution: "SevenMentor Institute of Programming",
      icon: BookOpen,
      color: "text-cyan-400",
      delay: 0.3
    },
    {
      title: "CompTIA Certifications",
      institution: "Udemy Alumni",
      icon: Award,
      color: "text-amber-400",
      delay: 0.4
    }
  ];

  return (
    <section className="py-32 relative bg-[#030305] overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-violet-900/10 via-transparent to-transparent pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-20 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-outfit uppercase tracking-wider text-white">
            <span className="text-white/50">05.</span> Academic Background
          </h2>
          <div className="w-24 h-[1px] bg-gradient-to-r from-blue-500 to-violet-500 mt-4 mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto relative">
          {/* Constellation connection lines (hidden on mobile) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[1px] bg-white/5 hidden md:block" />
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-white/5 hidden md:block" />
          
          {educationData.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: item.delay }}
                className="group glass-card p-8 rounded-3xl relative overflow-hidden backdrop-blur-xl border border-white/5 hover:border-white/20 transition-all"
              >
                {/* Background glow on hover */}
                <div className={`absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full blur-[40px] opacity-0 group-hover:opacity-20 transition-opacity duration-500 ${item.title === 'Vedic Astrology' ? 'bg-violet-500' : 'bg-cyan-500'}`} />

                <div className="flex items-start gap-6 relative z-10">
                  <div className={`p-4 rounded-2xl bg-white/5 border border-white/10 ${item.color} group-hover:scale-110 transition-transform duration-500`}>
                    <Icon size={28} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white font-outfit tracking-wide mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 text-sm uppercase tracking-wide font-mono">
                      {item.institution}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
