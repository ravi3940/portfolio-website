// src/components/About.jsx
import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">About Me</h2>
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-50 rounded-2xl p-8 shadow-sm">
            <p className="text-lg text-gray-700 leading-relaxed">
              Full Stack Developer with 1+ years of experience specializing in Java, Spring Boot, 
              Microservices, and Angular. I have a proven track record of building REST APIs that 
              handle 15,000+ daily requests and improving system response times by 30%. 
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mt-4">
              I'm passionate about creating scalable solutions, optimizing performance, and 
              implementing secure authentication systems. My expertise includes CI/CD pipelines, 
              Docker, Kubernetes, and cloud deployment on AWS.
            </p>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-blue-600">30%</div>
                <div className="text-gray-600">Performance Improvement</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-blue-600">15K+</div>
                <div className="text-gray-600">Daily API Requests</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-blue-600">40%</div>
                <div className="text-gray-600">Deployment Time Reduced</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;