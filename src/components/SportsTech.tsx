import React from "react";
import FloatingElement from "./FloatingElement";
import { Activity, Database, Cpu, Users } from "lucide-react";

export default function SportsTech() {
  const tiles = [
    {
      title: "Frontend & Mobile",
      desc: "Building highly-responsive, accessible, and deeply interactive user interfaces.",
      tech: "React, Next.js, Flutter, Tailwind",
      icon: <Activity className="text-lime w-8 h-8 mb-4" />,
      accent: "border-lime",
    },
    {
      title: "AI & Machine Learning",
      desc: "Integrating intelligent features, LLM wrappers, and scalable AI pipelines.",
      tech: "Python, TensorFlow, Deep Learning",
      icon: <Cpu className="text-coral w-8 h-8 mb-4" />,
      accent: "border-coral",
    },
    {
      title: "Data & Backend Architecture",
      desc: "Architecting cloud-native solutions, solid state management, and real-time APIs.",
      tech: "AWS, Node.js, Firebase, MySQL",
      icon: <Database className="text-sky w-8 h-8 mb-4" />,
      accent: "border-sky",
    },
    {
      title: "Sports Tech Innovation",
      desc: "Delivering real-time UX, live stat visualization, and high-engagement fan experiences.",
      tech: "WebSockets, GraphQL, Data Vis",
      icon: <Users className="text-violet-400 w-8 h-8 mb-4" />,
      accent: "border-violet-500",
    },
  ];

  return (
    <section className="py-24 px-6 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black mb-6 text-lime">Domain Focus</h2>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
          I leverage my background as an MSCS student to tackle complex problems across the stack. 
          Here are the specialized areas where I can deliver immediate value:
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
        {/* Decorative bouncing "ball" */}
        <FloatingElement speed={1.5} amplitude={30} phaseY={0} className="hidden md:block absolute left-1/2 top-1/2 w-32 h-32 border-4 border-dashed border-neutral/20 rounded-full -translate-x-1/2 -translate-y-1/2 z-[-1]" />
        
        {tiles.map((tile, idx) => (
          <FloatingElement
            key={idx}
            speed={0.7}
            phaseX={idx * 5}
            amplitude={8}
            className="w-full"
          >
            <div className={`p-8 rounded-3xl bg-[#0a0a0a] border border-neutral/20 hover:${tile.accent} transition-colors min-h-[200px]`}>
              {tile.icon}
              <h3 className="text-2xl font-bold mb-3 text-white">{tile.title}</h3>
              <p className="text-gray-400 font-body mb-4">{tile.desc}</p>
              <span className="font-mono text-xs text-neutral tracking-wider uppercase">{tile.tech}</span>
            </div>
          </FloatingElement>
        ))}
      </div>
    </section>
  );
}
