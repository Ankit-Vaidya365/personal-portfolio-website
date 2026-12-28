import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Record from "./components/Record.jsx";
import Skills from "./components/Skills.jsx";
import Education from "./components/Education.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import useReveal from "./useReveal.js";
import useSpotlight from "./useSpotlight.js";

export default function App() {
  useReveal();
  useSpotlight();

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Record />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
