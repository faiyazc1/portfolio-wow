import React from "react";
import FloatingElement from "./FloatingElement";

const skillCategories = [
  { name: "Languages", bg: "bg-lime/10", text: "text-lime", border: "border-lime/30", items: ["Python", "TypeScript", "JavaScript", "C++", "Dart", "HTML/CSS"] },
  { name: "Frameworks", bg: "bg-coral/10", text: "text-coral", border: "border-coral/30", items: ["React", "Next.js", "React Native", "Flutter", "Node", "Tailwind"] },
  { name: "Cloud & Backend", bg: "bg-sky/10", text: "text-sky", border: "border-sky/30", items: ["AWS", "Firebase", "Docker", "PostgreSQL", "MongoDB", "MySQL"] },
  { name: "AI/ML", bg: "bg-violet-900/30", text: "text-violet-400", border: "border-violet-500/30", items: ["TensorFlow", "PyTorch", "AWS Bedrock", "NLP", "RAG", "GenAI"] },
  { name: "Tools", bg: "bg-neutral/10", text: "text-neutral", border: "border-neutral/30", items: ["Figma", "Git", "ServiceNow", "Adobe XD", "GitHub Pages"] },
];

export default function Skills() {
  return (
    <section className="py-24 px-6 max-w-5xl mx-auto overflow-hidden">
      <h2 className="text-4xl md:text-5xl font-black mb-16 text-center text-white">The Toolkit</h2>
      
      <div className="flex flex-wrap justify-center gap-6 md:gap-8 items-center min-h-[400px]">
        {skillCategories.map((cat, i) => (
          cat.items.map((skill, j) => {
            return (
              <FloatingElement
                key={skill}
                speed={0.6 + Math.random() * 0.8}
                phaseX={i + j}
                phaseY={j * 2}
                amplitude={12 + Math.random() * 10}
              >
                <div 
                  className={`px-5 py-3 rounded-xl border ${cat.bg} ${cat.text} ${cat.border} 
                    font-mono font-medium shadow-sm backdrop-blur-sm cursor-default
                    transition-colors hover:bg-opacity-50 hover:scale-110`}
                >
                  {skill}
                </div>
              </FloatingElement>
            );
          })
        ))}
      </div>
    </section>
  );
}
