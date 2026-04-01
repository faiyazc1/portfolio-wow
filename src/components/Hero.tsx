import React from "react";
import FloatingElement from "./FloatingElement";
import { ArrowDown, Mail, Download } from "lucide-react";

export default function Hero() {
  const chips = [
    { text: "React", top: "10%", left: "15%", speed: 0.8, phaseX: 0, phaseY: 1, accent: "text-lime border-lime bg-lime/10" },
    { text: "Python", top: "25%", left: "80%", speed: 1.2, phaseX: 2, phaseY: 3, accent: "text-coral border-coral bg-coral/10" },
    { text: "Next.js", bottom: "30%", left: "10%", speed: 1.5, phaseX: 1, phaseY: 0, accent: "text-sky border-sky bg-sky/10" },
    { text: "Flutter", top: "60%", right: "15%", speed: 0.9, phaseX: 3, phaseY: 2, accent: "text-lime border-lime bg-lime/10" },
    { text: "AWS", bottom: "10%", left: "30%", speed: 1.1, phaseX: 4, phaseY: 4, accent: "text-coral border-coral bg-coral/10" },
    { text: "Figma", bottom: "20%", right: "30%", speed: 1.3, phaseX: 2, phaseY: 1, accent: "text-sky border-sky bg-sky/10" },
  ];

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center py-20 px-6 overflow-hidden">
      {/* Background Shapes */}
      <FloatingElement speed={0.4} className="absolute -top-10 -left-10 w-64 h-64 bg-lime/20 rounded-full blur-3xl z-[-1]" />
      <FloatingElement speed={0.6} phaseX={2} phaseY={5} className="absolute bottom-20 -right-20 w-80 h-80 bg-sky/20 rounded-full blur-3xl z-[-1]" />
      <FloatingElement speed={0.5} phaseX={4} phaseY={1} className="absolute top-1/2 left-1/2 w-48 h-48 bg-coral/20 rounded-full blur-3xl z-[-1] -translate-x-1/2 -translate-y-1/2" />

      {/* Floating Chips */}
      {chips.map((chip, idx) => (
        <FloatingElement
          key={idx}
          speed={chip.speed}
          phaseX={chip.phaseX}
          phaseY={chip.phaseY}
          amplitude={15}
          className={`absolute hidden md:flex px-4 py-2 border rounded-full font-mono text-sm tracking-wide ${chip.accent}`}
          // @ts-expect-error styling dynamic properties based on string keys
          style={{ top: chip.top, left: chip.left, bottom: chip.bottom, right: chip.right }}
        >
          {chip.text}
        </FloatingElement>
      ))}

      <div className="z-10 max-w-4xl text-center">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tighter">
          Faiyaz Chowdhury
        </h1>
        <p className="mt-8 md:mt-16 text-xl md:text-2xl font-body mb-6 text-gray-100 max-w-3xl mx-auto leading-normal">
          Crafting secure, intelligent, and scalable software solutions.
        </p>
        <p className="font-mono text-base md:text-lg text-white font-medium mb-12 leading-relaxed max-w-2xl mx-auto">
          <span className="text-lime">MSCS @ Cal Poly Pomona</span> &bull; Frontend & Mobile &bull; AI curious<br />
          Open to: frontend, mobile, AI/ML, sports tech
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            className="flex items-center gap-2 px-6 py-3 bg-lime text-black font-bold rounded-full btn-blob"
          >
            View Projects <ArrowDown size={18} />
          </a>
          <a
            href="/resume.pdf"
            className="flex items-center gap-2 px-6 py-3 border border-gray-400 text-white font-bold rounded-full btn-blob"
          >
            Download Resume <Download size={18} />
          </a>
          <a
            href="#contact"
            className="flex items-center gap-2 px-6 py-3 border border-sky text-sky font-bold rounded-full btn-blob"
          >
            Contact <Mail size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
