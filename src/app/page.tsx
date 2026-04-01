import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import SportsTech from "@/components/SportsTech";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="bg-base min-h-screen">
      <Hero />
      <Projects />
      <Experience />
      <Skills />
      <SportsTech />
      <Contact />
      
      <footer className="py-8 text-center text-neutral font-mono text-sm border-t border-neutral/10 relative z-10">
        <p>&copy; {new Date().getFullYear()} Faiyaz Chowdhury. Built with Next.js, Framer Motion, and anti-gravity.</p>
      </footer>
    </main>
  );
}
