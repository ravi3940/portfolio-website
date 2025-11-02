// App.js
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Experience from "./components/Experience"
import Education from "./components/Education"

function App() {
  return (
    <div className="bg-gray-50 text-gray-800">
      <Header />
      <Hero />
      <About />
      <Experience />
      < Education />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;