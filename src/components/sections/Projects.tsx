"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { MoveUpRight } from "lucide-react";
import { useRef } from "react";

const GithubIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
);

const projects = [
  {
    title: "Vedic Astrology App",
    description: "A comprehensive astrological platform providing personalized Kundli generation, planetary transits, and daily horoscopes based on accurate planetary algorithms.",
    image: "https://images.unsplash.com/photo-1532274402911-5a369e4c4bf5?q=80&w=800&auto=format&fit=crop",
    tags: ["Next.js", "Node.js", "Three.js", "Tailwind"],
  },
  {
    title: "Real Estate Platform",
    description: "A high-end, full-stack real estate website with a dynamic, production-ready admin CMS panel, advanced search, and immersive property galleries.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop",
    tags: ["React", "Express", "MongoDB", "Framer Motion"],
  },
  {
    title: "Smart NGO Donation",
    description: "A professional, production-ready NGO donation and transparency platform integrating a high-fidelity payment gateway simulator.",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop",
    tags: ["React", "Stripe", "Node.js", "REST API"],
  },
  {
    title: "Full-Stack Dashboard",
    description: "An analytics dashboard featuring real-time data visualization, authentication, and dynamic data fetching from a robust Node.js backend.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    tags: ["Next.js", "Express", "MongoDB", "Tailwind"],
  },
  {
    title: "E-Commerce Platform",
    description: "A complete online shopping experience with product catalogs, shopping cart logic, secure checkout, and admin management.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop",
    tags: ["React", "Node.js", "Redux", "Stripe"],
  },
  {
    title: "Authentication System",
    description: "A secure, scalable auth microservice implementing JWT, OAuth2, and robust role-based access control.",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=800&auto=format&fit=crop",
    tags: ["Express", "MongoDB", "JWT", "Bcrypt"],
  },
  {
    title: "CRUD Admin Panel",
    description: "A dynamic data management interface allowing administrators to create, read, update, and delete platform records securely.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    tags: ["MERN Stack", "Material UI", "REST APIs"],
  },
  {
    title: "REST API Project",
    description: "A heavily documented RESTful API serving mobile and web clients with optimal response times and high availability.",
    image: "https://images.unsplash.com/photo-1550439062-609e1531270e?q=80&w=800&auto=format&fit=crop",
    tags: ["Node.js", "Express", "Swagger", "NoSQL"],
  },
  {
    title: "Responsive Portfolio",
    description: "A premium digital identity representing personal brand, integrating smooth animations, 3D elements, and modern frontend technologies.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop",
    tags: ["Next.js", "Framer Motion", "Three.js"],
  }
];

const ProjectCard = ({ project, index }: { project: any, index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["0 1.2", "1 1"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [30, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.div
      ref={cardRef}
      style={{ scale, rotateX, opacity, transformPerspective: 1200 }}
      className="group relative glass-card rounded-2xl overflow-hidden shadow-[0_0_15px_rgba(0,0,0,0.5)] transform-gpu transition-all hover:shadow-[0_0_30px_rgba(0,223,216,0.15)] hover:-translate-y-2 flex flex-col h-full"
    >
      {/* Image Container with Mask */}
      <div className="relative h-48 sm:h-56 overflow-hidden [clip-path:polygon(0_0,100%_0,100%_85%,0_100%)]">
        <div className="absolute inset-0 bg-black/50 z-10 group-hover:bg-transparent transition-colors duration-500" />
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out group-hover:scale-110"
          style={{ backgroundImage: `url(${project.image})` }}
        />
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6 relative flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4 relative z-20">
          <h3 className="text-lg sm:text-xl font-bold text-white font-outfit uppercase tracking-wide group-hover:text-cyan-300 transition-colors pr-2">
            {project.title}
          </h3>
          <div className="flex gap-2 shrink-0">
            <button className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 hover:border-cyan-400 transition-all" aria-label="View Source">
              <GithubIcon size={14} />
            </button>
            <button className="w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-300 flex items-center justify-center hover:bg-cyan-400 hover:text-black transition-all" aria-label="Live Demo">
              <MoveUpRight size={14} />
            </button>
          </div>
        </div>

        <p className="text-gray-400 text-sm mb-6 line-clamp-3 sm:line-clamp-none flex-grow">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 text-[10px] sm:text-xs uppercase font-mono text-cyan-400/80 tracking-widest pt-4 border-t border-white/5 mt-auto">
          {project.tags.map((tag: string) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>

      {/* Animated Glow Border */}
      <div className="absolute inset-0 w-full h-full border border-white/5 rounded-2xl pointer-events-none group-hover:border-cyan-500/30 transition-colors duration-500" />
    </motion.div>
  );
};

export default function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32 relative bg-transparent">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-outfit uppercase tracking-wider text-white">
              <span className="text-cyan-400">04.</span> Selected Works
            </h2>
            <div className="w-16 sm:w-24 h-[1px] bg-cyan-400 mt-4"></div>
          </motion.div>
          <motion.div
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             transition={{ duration: 0.8, delay: 0.2 }}
             viewport={{ once: true }}
             className="mt-6 md:mt-0"
          >
            <p className="text-gray-400 max-w-sm text-sm sm:text-base">
              A collection of full-stack projects focusing on robust backend architecture, engaging UI, and scalable MERN stack solutions.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

