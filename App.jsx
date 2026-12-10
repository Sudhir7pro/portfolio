import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import GitHubSection from './components/GitHubSection';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cursor from './components/Cursor';
import { useGitHub } from './hooks/useGitHub';
import { useReveal } from './hooks/useReveal';
import { useTheme } from './hooks/useTheme';
import { profile } from './data/profile';

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const gh = useGitHub(profile.githubUser);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 450);
    return () => clearTimeout(t);
  }, []);

  useReveal([gh.status]);

  return (
    <>
      <div className={`loader ${loaded ? 'is-done' : ''}`} aria-hidden="true">
        <span className="loader__mark">SG</span>
        <span className="loader__bar" />
      </div>
      <Cursor />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main id="main" className={loaded ? 'is-loaded' : ''}>
        <Hero />
        <About />
        <Skills />
        <Projects repos={gh.repos} />
        <GitHubSection gh={gh} />
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
