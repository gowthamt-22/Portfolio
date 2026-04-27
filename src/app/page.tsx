"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Mail, Phone, ArrowRight, ExternalLink, Globe, ChevronDown, Sparkles, Code2, Database, BarChart3, LineChart, GraduationCap } from "lucide-react";
import { useRef } from "react";

// Premium Apple-like Blur Fade animation
const blurFade: any = {
  hidden: { opacity: 0, filter: "blur(10px)", y: 30 },
  visible: { 
    opacity: 1, 
    filter: "blur(0px)", 
    y: 0, 
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
  }
};

const staggerContainer: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

export default function Portfolio() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -100]);

  return (
    <div ref={containerRef} className="min-h-screen bg-black text-[#f5f5f7] selection:bg-white/20 font-sans overflow-x-hidden">
      
      {/* FLOATING GLASS NAV */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-[#111111]/70 backdrop-blur-xl border border-white/10 rounded-full shadow-[0_0_40px_rgba(0,0,0,0.8)]"
      >
        <ul className="flex items-center space-x-8 text-sm font-medium tracking-wide">
          <li><a href="#experience" className="text-zinc-400 hover:text-white transition-colors duration-300">Experience</a></li>
          <li><a href="#projects" className="text-zinc-400 hover:text-white transition-colors duration-300">Projects</a></li>
          <li><a href="#skills" className="text-zinc-400 hover:text-white transition-colors duration-300">Skills</a></li>
        </ul>
      </motion.nav>

      {/* AMBIENT BACKGROUND GLOW */}
      <div className="fixed inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[140px] mix-blend-screen" />
      </div>

      <div className="relative z-10">
        
        {/* HERO SECTION */}
        <section className="h-screen flex flex-col items-center justify-center px-6 text-center">
          <motion.div style={{ opacity, scale, y }} className="max-w-4xl mx-auto flex flex-col items-center pt-20">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium tracking-widest uppercase mb-10"
            >
              <Sparkles size={14} className="text-zinc-400" />
              <span className="text-zinc-300">Available for Opportunities</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, filter: "blur(20px)", y: 40 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-6xl sm:text-8xl md:text-[10rem] font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-white/80 to-white/20 pb-4"
            >
              Gowtham.
            </motion.h1>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-2xl md:text-5xl font-semibold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-zinc-300 to-zinc-600 mb-8"
            >
              Data Analyst. Problem Solver.
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="max-w-2xl text-lg md:text-2xl text-zinc-500 leading-relaxed font-light mb-14"
            >
              Hands-on experience in data quality assurance, operational process execution, and delivering structured analytical workflows that drive decisions.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="flex flex-col sm:flex-row items-center gap-6"
            >
              <a href="mailto:gowthamthyagu22@gmail.com" className="group flex items-center space-x-3 px-8 py-4 bg-[#f5f5f7] text-black rounded-full font-semibold text-lg hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all duration-300">
                <span>Start a conversation</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <div className="flex gap-4">
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-4 bg-white/5 border border-white/10 rounded-full hover:bg-white/15 hover:scale-105 transition-all duration-300">
                  <Globe size={24} className="text-zinc-300" />
                </a>
                <a href="https://github.com" target="_blank" rel="noreferrer" className="p-4 bg-white/5 border border-white/10 rounded-full hover:bg-white/15 hover:scale-105 transition-all duration-300">
                  <ExternalLink size={24} className="text-zinc-300" />
                </a>
              </div>
            </motion.div>

            {/* Direct Contact Info */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12 flex flex-col sm:flex-row items-center gap-6 text-zinc-400 font-mono text-sm tracking-widest bg-white/5 px-8 py-4 rounded-full border border-white/5"
            >
              <a href="mailto:gowthamthyagu22@gmail.com" className="flex items-center gap-3 hover:text-white transition-colors">
                <Mail size={16} /> 
                <span>gowthamthyagu22@gmail.com</span>
              </a>
              <span className="hidden sm:block w-1.5 h-1.5 rounded-full bg-zinc-700" />
              <a href="tel:+917010149674" className="flex items-center gap-3 hover:text-white transition-colors">
                <Phone size={16} /> 
                <span>+91 70101 49674</span>
              </a>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-10 animate-bounce"
          >
            <ChevronDown size={28} className="text-zinc-600" />
          </motion.div>
        </section>

        <section id="experience" className="py-40 px-6 max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="mb-24 text-center">
            <motion.h3 variants={blurFade} className="text-5xl md:text-7xl font-bold tracking-tighter">Experience.</motion.h3>
            <motion.p variants={blurFade} className="text-xl md:text-2xl text-zinc-500 mt-6 font-light tracking-tight">Real world impact. Quantifiable results.</motion.p>
          </motion.div>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={blurFade}
            className="relative border-l-2 border-white/10 ml-4 md:ml-12 pl-10 md:pl-20 py-8"
          >
            <div className="absolute -left-[11px] top-10 w-5 h-5 rounded-full bg-white shadow-[0_0_30px_rgba(255,255,255,1)]" />
            
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
              <h4 className="text-3xl md:text-4xl font-bold tracking-tight">Data Analyst Intern</h4>
              <span className="text-zinc-400 text-lg mt-4 md:mt-0 font-medium">Nov 2025 - Jan 2026</span>
            </div>
            <p className="text-2xl text-indigo-400 font-medium mb-10 tracking-tight">Infosys Springboard (Virtual)</p>
            
            <ul className="space-y-6 text-zinc-400 text-lg md:text-xl leading-relaxed list-none">
              <li className="relative before:content-[''] before:absolute before:-left-8 before:top-3 before:w-2 before:h-2 before:bg-zinc-600 before:rounded-full">
                Executed analytical and operational processes across high-volume datasets using structured quality rules.
              </li>
              <li className="relative before:content-[''] before:absolute before:-left-8 before:top-3 before:w-2 before:h-2 before:bg-zinc-600 before:rounded-full">
                Improved pre-defined SOPs by identifying inefficiencies and documenting edge cases.
              </li>
              <li className="relative before:content-[''] before:absolute before:-left-8 before:top-3 before:w-2 before:h-2 before:bg-zinc-600 before:rounded-full">
                Automated recurring review tasks using Python (Pandas) and Excel macros to enable faster quality cycles.
              </li>
            </ul>
          </motion.div>
        </section>

        <section id="projects" className="py-40 px-6 max-w-6xl mx-auto border-t border-white/5">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="mb-24 text-center">
            <motion.h3 variants={blurFade} className="text-5xl md:text-7xl font-bold tracking-tighter">Selected Work.</motion.h3>
            <motion.p variants={blurFade} className="text-xl md:text-2xl text-zinc-500 mt-6 font-light tracking-tight">Precision meets analytics.</motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={blurFade} className="md:col-span-2 group relative overflow-hidden rounded-[3rem] bg-[#0a0a0a] p-12 md:p-20 border border-white/5 hover:border-white/20 transition-all duration-700">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative z-10 flex flex-col items-start max-w-4xl">
                <BarChart3 className="text-indigo-400 mb-8" size={48} />
                <h4 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8">Sales Trend Analysis & KPI Dashboard</h4>
                <p className="text-xl md:text-2xl text-zinc-400 font-light leading-relaxed mb-12 text-balance">Built and validated a multi-source data pipeline. Flagged temporal anomalies for review, ensuring reliable data quality across all reporting layers.</p>
                <div className="flex flex-wrap gap-4">
                  {['SQL', 'Python', 'Power BI'].map(tech => (
                    <span key={tech} className="px-6 py-2.5 bg-white/5 rounded-full text-sm font-semibold tracking-wide backdrop-blur-xl border border-white/10 uppercase text-zinc-300">{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={blurFade} className="flex flex-col group relative overflow-hidden rounded-[3rem] bg-[#0a0a0a] p-12 lg:p-16 border border-white/5 hover:border-white/20 transition-all duration-700">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative z-10 flex justify-between items-start mb-8 w-full">
                <Database className="text-emerald-400" size={40} />
                <a href="https://github.com/gowthamt-22/Portfolio" target="_blank" rel="noreferrer" className="p-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/20 transition-colors group/link" title="View Source Code">
                  <ExternalLink size={20} className="text-zinc-400 group-hover/link:text-white transition-colors" />
                </a>
              </div>
              <h4 className="relative z-10 text-3xl lg:text-4xl font-bold tracking-tight mb-6">Customer Shopping Behavior</h4>
              <p className="relative z-10 text-lg lg:text-xl text-zinc-400 font-light leading-relaxed mb-10 text-balance">Analyzed 3,900+ retail transactions across 18 attributes to identify high-value segments.</p>
              <div className="relative z-10 flex flex-wrap gap-3 mt-auto">
                {['Python', 'SQL', 'Power BI'].map(tech => (
                  <span key={tech} className="px-5 py-2 bg-white/5 rounded-full text-xs font-semibold tracking-wide uppercase text-zinc-300 backdrop-blur-xl border border-white/10">{tech}</span>
                ))}
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={blurFade} className="group relative overflow-hidden rounded-[3rem] bg-[#0a0a0a] p-12 lg:p-16 border border-white/5 hover:border-white/20 transition-all duration-700">
              <div className="absolute inset-0 bg-gradient-to-br from-rose-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <LineChart className="text-rose-400 mb-8" size={40} />
              <h4 className="text-3xl lg:text-4xl font-bold tracking-tight mb-6">Customer Churn Analysis</h4>
              <p className="text-lg lg:text-xl text-zinc-400 font-light leading-relaxed mb-10 text-balance">Evaluated 10,000+ records against classification criteria. Cross-referenced findings to validate accuracy.</p>
              <div className="flex flex-wrap gap-3 mt-auto">
                {['Python', 'SQL', 'Data QA'].map(tech => (
                  <span key={tech} className="px-5 py-2 bg-white/5 rounded-full text-xs font-semibold tracking-wide uppercase text-zinc-300 backdrop-blur-xl border border-white/10">{tech}</span>
                ))}
              </div>
            </motion.div>

          </div>
        </section>

        <section id="skills" className="py-40 px-6 max-w-6xl mx-auto border-t border-white/5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="space-y-16">
              <motion.h3 variants={blurFade} className="text-4xl md:text-5xl font-bold tracking-tight flex items-center gap-6">
                <Code2 className="text-zinc-500" size={36} /> Technical Arsenal
              </motion.h3>
              
              <div className="space-y-12">
                <motion.div variants={blurFade}>
                  <h4 className="text-zinc-500 mb-6 font-medium uppercase tracking-widest text-sm">Languages & DB</h4>
                  <div className="flex flex-wrap gap-4">
                    {['SQL', 'Python', 'Pandas', 'NumPy'].map(skill => (
                      <div key={skill} className="px-8 py-4 bg-[#0a0a0a] rounded-full border border-white/5 text-zinc-300 font-bold hover:bg-white/10 hover:text-white transition-all duration-300 cursor-default text-lg tracking-wide">
                        {skill}
                      </div>
                    ))}
                  </div>
                </motion.div>
                
                <motion.div variants={blurFade}>
                  <h4 className="text-zinc-500 mb-6 font-medium uppercase tracking-widest text-sm">BI & Visualization</h4>
                  <div className="flex flex-wrap gap-4">
                    {['Power BI', 'Tableau', 'Excel'].map(skill => (
                      <div key={skill} className="px-8 py-4 bg-[#0a0a0a] rounded-full border border-white/5 text-zinc-300 font-bold hover:bg-white/10 hover:text-white transition-all duration-300 cursor-default text-lg tracking-wide">
                        {skill}
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="space-y-16">
              <motion.h3 variants={blurFade} className="text-4xl md:text-5xl font-bold tracking-tight flex items-center gap-6">
                <GraduationCap className="text-zinc-500" size={40} /> Education
              </motion.h3>

              <motion.div variants={blurFade} className="p-10 md:p-14 rounded-[3rem] bg-[#0a0a0a] border border-white/5 relative overflow-hidden group hover:border-white/20 transition-all duration-500">
                <div className="absolute top-0 right-0 w-48 h-48 bg-white/[0.02] rounded-bl-full group-hover:bg-white-[0.04] transition-colors" />
                <h4 className="text-2xl md:text-3xl font-bold text-white mb-4">B.E. Computer Science</h4>
                <p className="text-xl text-zinc-400 font-light mb-10">Velalar College of Engineering & Technology</p>
                <div className="flex flex-wrap gap-4 font-mono text-sm tracking-wider uppercase">
                  <span className="px-5 py-2.5 bg-white/5 rounded-full text-zinc-300">Graduation: 2027</span>
                  <span className="px-5 py-2.5 bg-white text-black font-bold rounded-full">CGPA: 8.02</span>
                </div>
              </motion.div>

              <motion.div variants={blurFade} className="p-10 md:p-14 rounded-[3rem] bg-[#0a0a0a] border border-white/5 group hover:border-white/20 transition-all duration-500">
                <h4 className="text-2xl md:text-3xl font-bold text-white mb-4">Data Analyst Career Track</h4>
                <p className="text-xl text-zinc-400 font-light mb-6">DataCamp</p>
                <div className="flex flex-wrap gap-3 mt-8">
                  {['Statistics', 'EDA', 'KPI Reporting'].map(tech => (
                    <span key={tech} className="px-4 py-2 bg-[#111] rounded-full text-xs font-semibold tracking-wide uppercase text-zinc-500">{tech}</span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <footer className="mt-20 py-16 border-t border-white/10 bg-black">
          <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-zinc-500">
            <h2 className="text-3xl font-bold tracking-tighter text-white mb-6 md:mb-0">Gowtham.</h2>
            <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
              <span className="font-light tracking-wide text-sm opacity-80">
                © {new Date().getFullYear()} Gowtham Thyagarajan. Built in India.
              </span>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}