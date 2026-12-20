import { useEffect } from 'react';
import { LangProvider, useLang } from './context/LangContext';
import News from './components/News';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Publications from './components/Publications';
import Teaching from './components/Teaching';
import Projects from './components/Projects';
import Gallery from './components/Gallery';
import Awards from './components/Awards';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return <LangProvider><Site /></LangProvider>;
}

function Site() {
  const { lang } = useLang();
  useEffect(() => { document.documentElement.lang = lang }, [lang]);
  return (
      <div className={'site lang-' + lang} id="top">
        <Navbar />
        <main>
          <Hero />
          <News />
          <About />
          <Publications />
          <Projects />
          <Teaching />
          <Experience />
          <Awards />
          <Gallery />
          <Contact />
        </main>
        <Footer />
      </div>
  );
}
