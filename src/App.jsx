import { lazy, Suspense } from 'react';
import { HashRouter } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import { SectionSkeleton } from './components/ui/SectionSkeleton';

const About = lazy(() => import('./components/About'));
const Skills = lazy(() => import('./components/Skills'));
const Experience = lazy(() => import('./components/Experience'));
const Projects = lazy(() => import('./components/Projects'));
const Education = lazy(() => import('./components/Education'));
const Certifications = lazy(() => import('./components/Certifications'));
const Contact = lazy(() => import('./components/Contact'));

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <HashRouter>
          <Cursor />
          <Navbar />
          <main>
            {/* Hero is loaded eagerly as it's the LCP element */}
            <Hero />
            
            <Suspense fallback={<SectionSkeleton height="50vh" />}>
              <About />
            </Suspense>
            
            <Suspense fallback={<SectionSkeleton height="80vh" />}>
              <Skills />
            </Suspense>
            
            <Suspense fallback={<SectionSkeleton height="100vh" />}>
              <Experience />
            </Suspense>
            
            <Suspense fallback={<SectionSkeleton height="100vh" />}>
              <Projects />
            </Suspense>
            
            <Suspense fallback={<SectionSkeleton height="50vh" />}>
              <Education />
            </Suspense>
            
            <Suspense fallback={<SectionSkeleton height="50vh" />}>
              <Certifications />
            </Suspense>
            
            <Suspense fallback={<SectionSkeleton height="80vh" />}>
              <Contact />
            </Suspense>
          </main>
          <Footer />
        </HashRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}
