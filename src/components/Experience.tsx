"use client";
import React from "react";
import FloatingElement from "./FloatingElement";
import { motion } from "framer-motion";

export default function Experience() {
  const experiences = [
    {
      role: "Assistant ITS Software License Coordinator",
      company: "UC Santa Cruz",
      date: "Nov 2023 – Jun 2025",
      desc: "Software licensing ops, compliance audits, ServiceNow ticketing, stakeholder support, process documentation.",
    },
    {
      role: "Software Engineering Fellow",
      company: "Headstarter",
      date: "Jul 2024 – Oct 2024",
      desc: "Built full-stack web + mobile apps with React/Next.js, Firebase, AWS. AI-integrated features including flashcard SaaS and pantry management tool.",
    },
    {
      role: "Apprentice Web Developer",
      company: "GDSC UCSC",
      date: "Oct 2022 – Apr 2023",
      desc: "Flutter/React prototypes, UI systems, usability-first mobile interfaces.",
    },
    {
      role: "MSCS",
      company: "Cal Poly Pomona",
      date: "Spring 2026 – present",
      desc: "Master of Science in Computer Science",
    },
    {
      role: "BS Computer Science",
      company: "UC Santa Cruz",
      date: "Jun 2022 – Jun 2025 · GPA 3.1",
      desc: "Courses: ML Basics, Data Structures, Algorithms, Systems Design, Discrete Math, Multivariable Calc",
    },
  ];

  return (
    <section className="py-24 px-6 max-w-4xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-black mb-16 text-center text-sky">Experience & Education</h2>
      <div className="relative border-l border-neutral/30 ml-4 md:ml-12 space-y-12">
        {/* Anti-gravity animated line highlight */}
        <FloatingElement speed={0.4} phaseY={2} className="absolute -left-[1px] top-1/4 h-32 w-[2px] bg-sky" />

        {experiences.map((exp, idx) => (
          <motion.div 
            key={idx} 
            className="relative pl-8 md:pl-12"
            initial={{ opacity: 0, y: -150, scale: 1.05 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 10,
              mass: 1.5,
              delay: idx * 0.1,
            }}
          >
            <FloatingElement
              speed={1.5 + idx * 0.2}
              phaseX={idx}
              amplitude={4}
              className={`absolute -left-2 top-2 h-4 w-4 rounded-full ${idx < 3 ? 'bg-sky shadow-[0_0_10px_#5ce1e6]' : 'bg-coral shadow-[0_0_10px_#ff5c3a]'}`}
            />
            
            <h3 className="text-2xl font-bold">{exp.role}</h3>
            <div className="text-lime font-mono text-sm my-2">{exp.company} <span className="text-neutral ml-2">| {exp.date}</span></div>
            <p className="text-gray-300 leading-relaxed">{exp.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
