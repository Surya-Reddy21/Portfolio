import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import Navbar, { navLinks } from './components/Navbar';
import Hero from './components/Hero';
import Awards from './components/Awards';
import ExperienceSection from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import AIAssistant from './components/AIAssistant';
import LearningHub from './components/LearningHub';
import Contact from './components/Contact';
import Footer from './components/Footer';

const sectionIds = ['home', ...navLinks.map((l) => l.id)];

export default function App() {
  const { theme, toggle } = useTheme();
  const active = useActiveSection(sectionIds);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-indigo-600 focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Navbar active={active} theme={theme} onToggleTheme={toggle} />
      <main id="main">
        <Hero />
        <Awards />
        <ExperienceSection />
        <Projects />
        <Skills />
        <Education />
        <AIAssistant />
        <LearningHub />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
