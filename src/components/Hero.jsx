// src/components/Hero.jsx
import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Ravi Kumar
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            Full Stack Developer
          </p>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            Building scalable web applications with Java, Spring Boot, Microservices, and Angular. 
            Passionate about creating efficient solutions and optimizing system performance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#contact"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300 font-medium"
            >
              Get In Touch
            </a>
<a
  href="/RaviKumar_CV.pdf"
  download="Ravi_Kumar_Full_Stack_Developer_CV.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition duration-300 font-medium flex items-center gap-2"
>
  Download CV
  <span className="text-sm">📄</span>
</a>
          </div>
          
          {/* Social Links */}
          <div className="mt-8 flex justify-center space-x-6">
            <a href="mailto:ravikumar013013@gmail.com" className="text-gray-600 hover:text-blue-600 transition duration-300">
              <span className="flex items-center gap-2">
                ✉️ Email
              </span>
            </a>
            <a href="tel:7254002412" className="text-gray-600 hover:text-blue-600 transition duration-300">
              <span className="flex items-center gap-2">
                📞 7254002412
              </span>
            </a>
            <a href="https://github.com/rawi3940" className="text-gray-600 hover:text-blue-600 transition duration-300">
              <span className="flex items-center gap-2">
                💼 GitHub
              </span>
            </a>
            <a href="https://linkedin.com/in/ravi-kumar-b2217a229" className="text-gray-600 hover:text-blue-600 transition duration-300">
              <span className="flex items-center gap-2">
                🔗 LinkedIn
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;