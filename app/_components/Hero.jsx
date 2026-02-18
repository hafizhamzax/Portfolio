"use client";
import React from "react";
import { motion } from "framer-motion";
import { Code2, Terminal, Database, Server } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="min-h-screen pb-20 flex flex-col justify-center items-center text-center bg-gradient-to-b from-gray-950 to-gray-900 px-6 relative overflow-hidden"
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
        className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5 leading-tight"
      >
        I&apos;m Hamza — <br className="sm:hidden" />
        <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
          Software Engineer
        </span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="text-gray-400 max-w-2xl text-lg md:text-xl leading-relaxed"
      >
        Building scalable, high-performance applications with modern technologies.
        From full-stack web apps to backend systems and cloud infrastructure.
      </motion.p>

      {/* Tech Tags */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35 }}
        className="mt-6 flex flex-wrap justify-center gap-2 max-w-xl"
      >
        {["Next.js", "React", "Node.js", "Python", "Docker", "PostgreSQL", "Elasticsearch"].map(
          (tech, i) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-medium rounded-full bg-gray-800/80 text-gray-300 border border-gray-700/50"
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
        className="mt-8 flex flex-wrap justify-center gap-4"
      >
        <a
          href="#projects"
          className="bg-blue-500 hover:bg-blue-600 text-white py-3 px-8 rounded-full transition-all duration-300 font-medium hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="border border-blue-500/50 hover:border-blue-400 hover:bg-blue-500/10 text-white py-3 px-8 rounded-full transition-all duration-300 font-medium"
        >
          Contact Me
        </a>
      </motion.div>
    </section>
  );
}
