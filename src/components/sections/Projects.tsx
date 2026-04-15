"use client";

import { motion } from "framer-motion";
import { MoveUpRight } from "lucide-react";

const GithubIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
);

const projects = [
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

export default function Projects() {
  return (
    <section id="projects" className="py-32 relative bg-[#010102]">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-outfit uppercase tracking-wider text-white">
              <span className="text-cyan-400">04.</span> Selected Works
            </h2>
            <div className="w-24 h-[1px] bg-cyan-400 mt-4"></div>
          </motion.div>
          <motion.div
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             transition={{ duration: 0.8, delay: 0.2 }}
             viewport={{ once: true }}
             className="mt-6 md:mt-0"
          >
            <p className="text-gray-400 max-w-sm text-sm">A collection of full-stack projects focusing on robust backend architecture, engaging UI, and scalable MERN stack solutions.</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative glass-card rounded-2xl overflow-hidden shadow-[0_0_15px_rgba(0,0,0,0.5)] transform-gpu transition-all hover:shadow-[0_0_30px_rgba(0,223,216,0.15)] hover:-translate-y-2"
            >
              {/* Image Container with Mask */}
              <div className="relative h-48 overflow-hidden [clip-path:polygon(0_0,100%_0,100%_85%,0_100%)]">
                <div className="absolute inset-0 bg-black/50 z-10 group-hover:bg-transparent transition-colors duration-500" />
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out group-hover:scale-110"
                  style={{ backgroundImage: `url(${project.image})` }}
                />
              </div>

              {/* Content */}
              <div className="p-6 relative">
                <div className="flex justify-between items-start mb-4 relative z-20">
                  <h3 className="text-xl font-bold text-white font-outfit uppercase tracking-wide group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex gap-2">
                    <button className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 hover:border-cyan-400 transition-all">
                      <GithubIcon size={14} />
                    </button>
                    <button className="w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-300 flex items-center justify-center hover:bg-cyan-400 hover:text-black transition-all">
                      <MoveUpRight size={14} />
                    </button>
                  </div>
                </div>

                <p className="text-gray-400 text-sm mb-6 line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 text-[10px] uppercase font-mono text-cyan-400/80 tracking-widest pt-4 border-t border-white/5">
                  {project.tags.map(tag => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>

              {/* Animated Glow Border */}
              <div className="absolute inset-0 w-full h-full border border-white/5 rounded-2xl pointer-events-none group-hover:border-cyan-500/30 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
