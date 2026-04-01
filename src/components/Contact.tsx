import React from "react";
import FloatingElement from "./FloatingElement";
import { Mail } from "lucide-react";

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 max-w-4xl mx-auto relative overflow-hidden">
      <div className="text-center relative z-10">
        <h2 className="text-5xl md:text-7xl font-black mb-8">Let&apos;s build something.</h2>
        <p className="text-xl md:text-2xl text-gray-300 font-body mb-12">
          Say hi.
        </p>
        
        <div className="flex flex-col md:flex-row justify-center items-center gap-6">
          <a
            href="mailto:faiyazwchowdhury@gmail.com"
            className="flex items-center gap-3 px-8 py-4 bg-coral text-base font-bold rounded-full hover:scale-105 transition-transform"
          >
            <Mail /> faiyazwchowdhury@gmail.com
          </a>
          
          <div className="flex gap-4">
            <a
              href="https://linkedin.com/in/faiyaz-chowdhury1"
              target="_blank"
              rel="noreferrer"
              className="p-4 border border-neutral/30 rounded-full hover:border-sky hover:text-sky transition-colors"
            >
              <LinkedinIcon />
            </a>
            <a
              href="https://github.com/faiyazc1"
              target="_blank"
              rel="noreferrer"
              className="p-4 border border-neutral/30 rounded-full hover:border-lime hover:text-lime transition-colors"
            >
              <GithubIcon />
            </a>
          </div>
        </div>
      </div>

      {/* Decorative anti gravity elements for visual rest */}
      <FloatingElement speed={0.3} amplitude={10} phaseY={2} className="absolute top-10 right-20 w-16 h-16 border-[6px] border-coral/20 rounded-full z-0" />
      <FloatingElement speed={0.5} amplitude={15} phaseX={4} className="absolute bottom-20 left-10 w-24 h-24 bg-sky/10 rounded-3xl rotate-45 z-0" />
      <FloatingElement speed={0.4} amplitude={5} phaseY={5} className="absolute top-1/2 left-1/4 w-8 h-8 bg-lime/20 rounded-full z-0" />
    </section>
  );
}
