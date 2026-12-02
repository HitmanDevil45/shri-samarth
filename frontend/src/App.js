import { useEffect } from "react";
import Lenis from "lenis";
import "@/App.css";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Highlights } from "./components/Highlights";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Pediatrics } from "./components/Pediatrics";
import { Gynecology } from "./components/Gynecology";
import { WhyUs } from "./components/WhyUs";
import { Reviews } from "./components/Reviews";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.__lenis = lenis;
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); window.__lenis = null; };
  }, []);

  return (
    <div className="grain min-h-screen bg-brand-cream font-sans text-brand-ink">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Highlights />
        <About />
        <Services />
        <Pediatrics />
        <Gynecology />
        <WhyUs />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
