"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send } from "lucide-react";

const LinkedinIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>
  </svg>
);

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative bg-[#010102]">
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      <div className="absolute bottom-0 w-full h-[500px] bg-gradient-to-t from-cyan-900/10 to-transparent pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Left Side: Contact Info */}
          <div className="w-full lg:w-5/12">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold font-outfit uppercase tracking-tighter text-white mb-6">
                Let&apos;s <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Connect.</span>
              </h2>
              <p className="text-gray-400 text-lg mb-12 max-w-md">
                Looking to build something impactful together? Drop a message or reach out directly through the contacts below.
              </p>

              <div className="space-y-6">
                <a href="tel:7558596332" className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-cyan-400 group-hover:border-cyan-400/50 transition-all">
                    <Phone size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Phone</p>
                    <p className="text-white font-medium text-lg tracking-wide group-hover:text-cyan-300 transition-colors">755 859 6332</p>
                  </div>
                </a>

                <a href="mailto:prajwalkhob@gmail.com" className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-cyan-400 group-hover:border-cyan-400/50 transition-all">
                    <Mail size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Email</p>
                    <p className="text-white font-medium text-lg tracking-wide group-hover:text-cyan-300 transition-colors">prajwalkhob@gmail.com</p>
                  </div>
                </a>

                <a href="https://linkedin.com/in/prajuxx369" target="_blank" rel="noreferrer" className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-amber-400 group-hover:border-amber-400/50 transition-all">
                    <LinkedinIcon size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">LinkedIn</p>
                    <p className="text-white font-medium text-lg tracking-wide group-hover:text-amber-300 transition-colors">prajuxx369</p>
                  </div>
                </a>

                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-gray-400">
                    <MapPin size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Location</p>
                    <p className="text-white font-medium text-lg tracking-wide">Pune District, Maharashtra</p>
                  </div>
                </div>
              </div>

            </motion.div>
          </div>

          {/* Right Side: Form */}
          <div className="w-full lg:w-7/12">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="glass-card p-8 md:p-12 rounded-[2rem] border border-white/10"
            >
              <form 
                className="space-y-8" 
                action="https://formsubmit.co/prajwalkhob@gmail.com" 
                method="POST"
              >
                {/* FormSubmit Configuration */}
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="box" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2 relative group">
                    <label className="text-xs text-gray-400 uppercase tracking-widest">Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2 relative group">
                    <label className="text-xs text-gray-400 uppercase tracking-widest">Email</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2 relative group">
                  <label className="text-xs text-gray-400 uppercase tracking-widest">Subject</label>
                  <input 
                    type="text" 
                    name="_subject"
                    required
                    className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
                    placeholder="Opportunity / Collaboration"
                  />
                </div>

                <div className="space-y-2 relative group">
                  <label className="text-xs text-gray-400 uppercase tracking-widest">Message</label>
                  <textarea 
                    name="message"
                    required
                    rows={4}
                    className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full md:w-auto px-10 py-4 bg-white text-black font-bold uppercase tracking-widest text-sm rounded-full flex items-center justify-center gap-3 hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(0,223,216,0.4)] transition-all duration-300 transform hover:-translate-y-1"
                >
                  Send Message <Send size={16} />
                </button>
              </form>
            </motion.div>
          </div>

        </div>
      </div>
      
      {/* Footer minimal */}
      <div className="absolute bottom-0 w-full py-6 border-t border-white/5 text-center px-6">
        <p className="text-gray-500 text-sm font-mono uppercase tracking-widest">
          © {new Date().getFullYear()} Prajwal Khobragade. Built with Next.js & Framer Motion.
        </p>
      </div>
    </section>
  );
}
