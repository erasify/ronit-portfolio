import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import WhatsAppBot from "./components/WhatsAppBot";

export default function App() {
  return (
    <div className="min-h-screen bg-paper dark:bg-ink transition-colors duration-300">
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <WhatsAppBot />
    </div>
  );
}