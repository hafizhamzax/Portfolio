"use client";
import React from "react";
import { motion } from "framer-motion";
import { Code2, Terminal, Database, Server } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="min-h-screen pb-20 flex flex-col justify-center items-center text-center bg-transparent px-6 relative overflow-hidden"
    >
      {/* Subtle floating icons in background */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-[10%] opacity-5"
      >
        <Code2 size={80} className="text-blue-400" />
      </motion.div>
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-1/3 right-[12%] opacity-5"
      >
        <Terminal size={70} className="text-blue-400" />
      </motion.div>
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/4 left-[20%] opacity-5"
      >
        <Database size={60} className="text-blue-400" />
      </motion.div>
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute bottom-1/3 right-[18%] opacity-5"
      >
        <Server size={65} className="text-blue-400" />
      </motion.div>

      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-6"
      >
      </motion.div>

      {/* Main Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-5 leading-tight relative z-10"
      >
        I&apos;m Hamza - <br className="sm:hidden" />
        <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
          Software Engineer
        </span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="text-slate-600 max-w-2xl text-lg md:text-xl leading-relaxed relative z-10"
      >
        Building scalable, high-performance applications with modern technologies.
        From full-stack web apps to backend systems and cloud infrastructure.
      </motion.p>

      {/* Tech Tags */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35 }}
        className="mt-6 flex flex-wrap justify-center gap-2 max-w-xl relative z-10"
      >
        {["Next.js", "React", "Node.js", "Python", "Docker", "PostgreSQL"].map(
          (tech, i) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-medium rounded-full bg-white/80 text-slate-600 border border-slate-200 backdrop-blur-sm"
            >
              {tech}
            </span>
          )
        )}
      </motion.div>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 flex flex-wrap justify-center gap-4 relative z-10"
      >
        <a
          href="#projects"
          className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-8 rounded-full transition-all duration-300 font-medium shadow-md hover:shadow-lg"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="border border-slate-300 hover:border-blue-500 hover:text-blue-600 text-slate-700 py-3 px-8 rounded-full transition-all duration-300 font-medium bg-white/50 backdrop-blur-sm"
        >
          Contact Me
        </a>
      </motion.div>
    </section>
  );
}
