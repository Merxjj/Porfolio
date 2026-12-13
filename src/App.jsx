import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SystemFocus from './components/SystemFocus';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import CodingProfiles from './components/CodingProfiles';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <SystemFocus />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <CodingProfiles />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
