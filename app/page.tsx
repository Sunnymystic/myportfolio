import Navigation from "@/components/Navigation";
import ScrollProgress from "@/components/ScrollProgress";
import DigitalTwin from "@/components/DigitalTwin";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Philosophy from "@/components/Philosophy";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Awards from "@/components/Awards";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <ScrollProgress />
      <Navigation />
      <Hero />
      <About />
      <Philosophy />
      <Skills />
      <Experience />
      <Education />
      <Awards />
      <Portfolio />
      <Contact />
      <Footer />
      <DigitalTwin />
    </main>
  );
}
