"use client";
import React from "react";
import Hero from "./_components/Hero";
import { motion } from "framer-motion";
import Image from "next/image";
import { Mail, Linkedin, Github, Code2, Server, Database, Cloud, Cpu, Globe } from "lucide-react";
import Project from "./_components/Project";

const skills = [
  { icon: Code2, label: "Full-Stack Development", desc: "React, Next.js, Node.js" },
  { icon: Server, label: "Backend Systems", desc: "REST APIs, Microservices" },
  { icon: Database, label: "Databases", desc: "PostgreSQL, Elasticsearch" },
  { icon: Cloud, label: "DevOps & Cloud", desc: "Docker, CI/CD Pipelines" },
  { icon: Cpu, label: "AI Integration", desc: "OpenAI, Gemini APIs" },
  { icon: Globe, label: "Web Applications", desc: "Scalable & Responsive" },
];

const page = () => {
  return (
    <>

      <Hero />

      {/* ─── ABOUT ─── */}
      <section
        id="about"
        className="min-h-screen bg-transparent text-slate-900 flex flex-col items-center justify-center px-6 sm:px-8 pt-32 pb-20 relative z-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-3xl text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-8 bg-gradient-to-r from-blue-700 to-cyan-600 bg-clip-text text-transparent tracking-tight leading-tight">
            About Me
          </h2>
          <p className="text-slate-800 leading-relaxed text-xl mb-6 font-medium">
            I&apos;m <span className="text-blue-700 font-bold">Hamza</span>, a
            Software Engineer with a strong foundation in{" "}
            <span className="text-blue-600 font-semibold underline decoration-blue-200 underline-offset-4">Computer Science</span>.
            I build full-stack web applications, backend services, and
            cloud-native solutions using modern technologies.
          </p>

          <p className="text-slate-700 leading-relaxed text-lg mb-6">
            My focus is on writing clean, maintainable code and designing
            systems that scale. I&apos;ve worked with technologies ranging from{" "}
            <span className="text-blue-700 font-medium">React</span> and{" "}
            <span className="text-blue-700 font-medium">Next.js</span> on the frontend to{" "}
            <span className="text-blue-700 font-medium">Node.js</span>,{" "}
            <span className="text-blue-700 font-medium">PostgreSQL</span>,{" "}
            <span className="text-blue-700 font-medium">Docker</span>, and{" "}
            <span className="text-blue-700 font-medium">Elasticsearch</span> on the backend.
          </p>

          <p className="text-slate-600 leading-relaxed text-lg">
            I&apos;m passionate about solving complex problems, building
            reliable software, and continuously learning. I thrive in
            collaborative environments where I can contribute to impactful
            projects and grow as an engineer.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-4xl mb-10"
        >
          {skills.map((skill, i) => (
            <motion.div
              key={skill.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 * i }}
              viewport={{ once: true }}
              className="flex items-center gap-4 bg-slate-50 border border-slate-200 rounded-xl p-4 hover:border-blue-500/40 hover:bg-white hover:shadow-md transition-all duration-300"
            >
              <div className="p-2 rounded-lg bg-blue-500/10">
                <skill.icon size={22} className="text-blue-600" />
              </div>
              <div>
                <h3 className="text-slate-900 font-medium text-sm">{skill.label}</h3>
                <p className="text-slate-500 text-xs">{skill.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4"
        >
          <a
            href="/Hamza Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-7 py-3 rounded-full transition-all duration-300 hover:shadow-lg"
          >
            View Resume
          </a>
          <a
            href="https://www.linkedin.com/in/hafiz-m-hamza-x1/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-blue-600 hover:border-blue-700 text-blue-600 hover:bg-blue-50 font-semibold px-7 py-3 rounded-full transition-all duration-300"
          >
            Connect on LinkedIn
          </a>
        </motion.div>
      </section>

      {/* ─── PROJECTS ─── */}
     <Project />

      {/* ─── CONTACT ─── */}
      <section id="contact" className="min-h-screen bg-transparent text-slate-900 flex flex-col items-center justify-center px-6 pt-32 pb-16 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-4"
        >
          Get In Touch
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-500 text-center max-w-xl mb-12"
        >
          Whether you have a question, a project idea, or just want to say hi —
          feel free to reach out using any of the platforms below.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-3xl"
        >
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=hafizhamzax1@gmail.com&su=Contact%20from%20Portfolio&body=Hi%20Hamza,%0D%0AI%20want%20to%20get%20in%20touch%20with%20you."
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center bg-slate-50 border border-slate-200 rounded-2xl p-8 hover:border-blue-500 hover:shadow-lg transition-all duration-300"
          >
            <Mail size={40} className="text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold text-slate-900">Email</h3>
            <p className="text-slate-500 mt-2 text-sm">hafizhamzax1@gmail.com</p>
          </a>

          <a
            href="https://www.linkedin.com/in/hafiz-m-hamza-x1/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center bg-slate-50 border border-slate-200 rounded-2xl p-8 hover:border-blue-500 hover:shadow-lg transition-all duration-300"
          >
            <Linkedin size={40} className="text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold text-slate-900">LinkedIn</h3>
            <p className="text-slate-500 mt-2 text-sm">@hafiz-m-hamza-x1</p>
          </a>

          <a
            href="https://github.com/hafizhamzax"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center bg-slate-50 border border-slate-200 rounded-2xl p-8 hover:border-blue-500 hover:shadow-lg transition-all duration-300"
          >
            <Github size={40} className="text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold text-slate-900">GitHub</h3>
            <p className="text-slate-500 mt-2 text-sm">@hafizhamzax</p>
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-gray-500 text-center"
        >

        </motion.p>
      </section>
    </>
  );
};

export default page;
