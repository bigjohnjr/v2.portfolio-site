import { Header } from "@/components/Header";
import { MobileNav } from "@/components/MobileNav";
import { SectionDots } from "@/components/SectionDots";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Desktop Header */}
      <Header />

      {/* Mobile Nav */}
      <MobileNav />

      {/* Main scrollable content */}
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Footer />
      </main>

      {/* Section progress dots (right edge) */}
      <SectionDots />
    </div>
  );
}
