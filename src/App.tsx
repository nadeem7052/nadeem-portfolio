import React, { Suspense, lazy } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import ScrollToTop from './components/ScrollToTop';
import FloatingWhatsApp from './components/FloatingWhatsApp';

const About = lazy(() => import('./components/About'));
const ProjectHighlights = lazy(() => import('./components/ProjectHighlights'));
const Skills = lazy(() => import('./components/Skills'));
const Technologies = lazy(() => import('./components/Technologies'));
const Projects = lazy(() => import('./components/Projects'));
const Services = lazy(() => import('./components/Services'));
const WhyWorkWithMe = lazy(() => import('./components/WhyWorkWithMe'));
const MyDevelopmentProcess = lazy(() => import('./components/MyDevelopmentProcess'));
const FAQ = lazy(() => import('./components/FAQ'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const CallToAction = lazy(() => import('./components/CallToAction'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));

export default function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <ScrollToTop />
      <FloatingWhatsApp />
      <main>
        <Hero />
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-black text-white">Loading...</div>}>
          <About />
          <ProjectHighlights />
          <Skills />
          <Technologies />
          <Projects />
          <Services />
          <WhyWorkWithMe />
          <MyDevelopmentProcess />
          <FAQ />
          <Testimonials />
          <CallToAction />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}
