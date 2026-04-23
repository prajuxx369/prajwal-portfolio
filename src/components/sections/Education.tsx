"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { GraduationCap, Award, BookOpen, Orbit, Calendar, ChevronRight } from "lucide-react";

const educationData = [
  {
    title: "Bachelor of Computer Application",
    institution: "G.H. Raisoni College of Engineering, Nagpur",
    description: "Built a strong foundation in software engineering principles, algorithms, and database structures. Graduated with top honors.",
    date: "2021 – 2024",
    icon: GraduationCap,
    color: "text-blue-400",
    glow: "bg-blue-500",
    bg: "from-blue-500/10 via-transparent",
    delay: 0.1
  },
  {
    title: "Vedic Astrology",
    institution: "Vedgurukul",
    description: "Deep dive into ancient cosmic sciences, planetary transits, and algorithmic horoscope mapping combining intuition and logic.",
    date: "Continuous Study",
    icon: Orbit,
    color: "text-violet-400",
    glow: "bg-violet-500",
    bg: "from-violet-500/10 via-transparent",
    delay: 0.2
  },
  {
    title: "Python Full Stack",
    institution: "SevenMentor Institute of Programming",
    description: "Intensive training program focusing on end-to-end web deployment, Python scaling, and robust backend ecosystem integrations.",
    date: "Completed",
    icon: BookOpen,
    color: "text-cyan-400",
    glow: "bg-cyan-500",
    bg: "from-cyan-500/10 via-transparent",
    delay: 0.3
  },
  {
    title: "CompTIA Certifications",
    institution: "Udemy Alumni",
    description: "Achieved industry-standard certifications validating skills in IT infrastructure, networking, and critical cybersecurity basics.",
    date: "Self Paced",
    icon: Award,
    color: "text-amber-400",
    glow: "bg-amber-500",
    bg: "from-amber-500/10 via-transparent",
    delay: 0.4
  }
];

const EducationCard = ({ item }: { item: typeof educationData[0] }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Icon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: item.delay }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative h-full w-full"
    >
      <div 
        className="glass-card h-full p-8 rounded-3xl relative overflow-hidden backdrop-blur-xl border border-white/5 group-hover:border-white/20 transition-colors duration-300"
        style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }}
      >
        {/* Hover Gradient Background */}
        <div className={`absolute inset-0 bg-gradient-to-br ${item.bg} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />
        
        {/* Floating Corner Glow */}
        <div className={`absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 rounded-full blur-[50px] opacity-0 group-hover:opacity-30 transition-opacity duration-700 ${item.glow} pointer-events-none`} />

        <div className="flex flex-col h-full relative z-10" style={{ transform: "translateZ(40px)" }}>
          {/* Header Row */}
          <div className="flex items-start justify-between mb-6">
            <div className={`p-4 rounded-2xl bg-black/40 border border-white/10 ${item.color} shadow-[0_0_15px_rgba(0,0,0,0.5)] group-hover:scale-110 transition-transform duration-500`}>
              <Icon size={28} strokeWidth={1.5} />
            </div>
            
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full backdrop-blur-md">
              <Calendar size={12} className="text-gray-400" />
              <span className="text-xs text-gray-300 font-mono uppercase tracking-wider">{item.date}</span>
            </div>
          </div>

          {/* Content */}
          <div className="flex-grow space-y-4">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white font-outfit tracking-wide mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
                {item.title}
              </h3>
              <p className={`text-sm tracking-wide font-mono ${item.color} opacity-80 uppercase`}>
                {item.institution}
              </p>
            </div>
            
            <p className="text-gray-400 text-sm leading-relaxed" style={{ transform: "translateZ(20px)" }}>
              {item.description}
            </p>
          </div>

          <div className="pt-6 mt-4 flex items-center justify-between border-t border-white/5 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 text-xs uppercase tracking-widest font-mono">
            <span className={item.color}>Explore details</span>
            <ChevronRight size={14} className={item.color} />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function Education() {
  return (
    <section className="py-32 relative bg-transparent overflow-hidden" id="education" style={{ perspective: "1000px" }}>
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-full md:w-1/2 h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-violet-900/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full md:w-1/2 h-full bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-outfit uppercase tracking-wider text-white">
              <span className="text-violet-500">05.</span> Academic Background
            </h2>
            <div className="w-24 h-[1px] bg-gradient-to-r from-blue-500 to-violet-500 mt-4"></div>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-400 mt-6 md:mt-0 max-w-sm text-sm"
          >
            A diverse educational journey fusing computer science engineering, backend programming logic, and the profound analytics of Vedic astrology.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-6xl mx-auto relative z-20">
          {educationData.map((item, idx) => (
            <EducationCard key={idx} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
