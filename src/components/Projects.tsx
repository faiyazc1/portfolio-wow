import React from "react";
import FloatingElement from "./FloatingElement";
import { ExternalLink } from "lucide-react";

const GithubIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const projectsList = [
  {
    title: "AI Flashcard Service",
    tech: "Python, TensorFlow, AWS Bedrock API, React",
    desc: "Spaced repetition + LLM explanations.",
    github: "https://github.com/faiyazc1",
    accent: "border-sky/30 hover:border-sky",
  },
  {
    title: "Pantry App",
    tech: "Flutter, AWS, Firebase, Dart",
    desc: "Real-time inventory sync. Highlights mobile + cloud.",
    github: "https://github.com/faiyazc1",
    accent: "border-coral/30 hover:border-coral",
  },
  {
    title: "The Good Muslim (Chatbot)",
    tech: "JavaScript, AI APIs, Node",
    desc: "Safety-first conversational AI. Highlights responsible AI, NLP.",
    github: "https://github.com/faiyazc1",
    accent: "border-lime/30 hover:border-lime",
  },
  {
    title: "Next.js Landing Page",
    tech: "Next.js, Tailwind, GitHub Pages",
    desc: "Dynamic GitHub-fed portfolio. Highlights frontend.",
    github: "https://github.com/faiyazc1",
    accent: "border-sky/30 hover:border-sky",
  },
  {
    title: "Family Website",
    tech: "HTML/CSS",
    desc: "Warmth and clarity-focused. Shows design sensibility.",
    github: "https://github.com/faiyazc1",
    accent: "border-coral/30 hover:border-coral",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-black mb-16 text-center text-lime">Selected Work</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
        {projectsList.map((project, idx) => (
          <FloatingElement
            key={idx}
            speed={0.5 + Math.random() * 0.5}
            phaseX={idx * 2}
            phaseY={idx * 3}
            amplitude={8}
            className="w-full"
          >
            <div className={`p-6 rounded-2xl bg-[#111] border ${project.accent} transition-colors min-h-[220px] flex flex-col`} style={{ transform: `rotate(${(idx % 3 === 0 ? 1 : -1) * (1 + Math.random() * 2)}deg)`}}>
              <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
              <p className="font-mono text-xs text-neutral mb-4 leading-relaxed">{project.tech}</p>
              <p className="text-gray-300 flex-grow text-sm">{project.desc}</p>
              
              <div className="mt-6 flex gap-4">
                <a href={project.github} target="_blank" rel="noreferrer" className="text-neutral hover:text-white transition-colors">
                  <GithubIcon size={20} />
                </a>
                <a href="#" className="text-neutral hover:text-white transition-colors">
                  <ExternalLink size={20} />
                </a>
              </div>
            </div>
          </FloatingElement>
        ))}
      </div>
    </section>
  );
}
