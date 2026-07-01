import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import ProjectCard from "./ProjectCard";
import { projects } from "../_data/projects";

const Project = () => {
  return (
    <div>
      <section
        id="projects"
        className="min-h-screen bg-transparent text-slate-900 flex flex-col items-center justify-center px-6 pt-32 pb-16 relative z-10"
      >
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-700 to-cyan-600 bg-clip-text text-transparent mb-6 tracking-tight leading-tight text-center"
        >
          My Featured Projects
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-slate-500 text-center max-w-xl mb-12"
        >
          Here are some of my recent works - from small experiments to full-fledged
          web applications. More projects will be added soon.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl"
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-gray-500 text-center"
        ></motion.p>
      </section>
    </div>
  );
};

export default Project;