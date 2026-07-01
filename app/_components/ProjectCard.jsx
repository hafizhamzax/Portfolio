import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 * index }}
      viewport={{ once: true }}
      className="bg-white/40 backdrop-blur-md border border-slate-200/60 rounded-2xl p-5 hover:border-blue-500 hover:shadow-2xl transition-all duration-500 group"
    >
      <div className="relative w-full aspect-video rounded-xl overflow-hidden mb-6 bg-slate-200/50 shadow-inner">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
          priority={index === 0}
        />
        <div className="absolute inset-0 bg-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 tracking-tight">
        {project.title}
      </h3>
      <p className="text-slate-700 text-sm sm:text-base mb-6 leading-relaxed font-normal">
        {project.description}
      </p>
      <div className="flex gap-4">
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full"
          >
            <button className="w-full cursor-pointer px-6 py-3 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/25 active:scale-95">
              View Live Demo
            </button>
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full"
          >
            <button className="w-full cursor-pointer px-6 py-3 bg-slate-800 text-white rounded-xl text-sm font-semibold hover:bg-slate-900 transition-all shadow-lg hover:shadow-slate-500/25 active:scale-95">
              View on GitHub
            </button>
          </a>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectCard;
