// src/components/Experience.jsx
import React from 'react';

const Experience = () => {
  const experiences = [
    {
      title: "Full Stack Developer",
      company: "Radixile Technology Solutions",
      period: "Sep 2024 – Present",
      achievements: [
        "Developed scalable REST APIs with Spring Boot and PostgreSQL/MongoDB, handling 15,000+ daily requests",
        "Improved system response time by 30% through optimization",
        "Built dynamic Angular dashboards enhancing user workflow efficiency by 25%",
        "Implemented CI/CD pipelines using Docker, Kubernetes, and AWS, reducing deployment time by 40%",
        "Optimized data processing for 1M+ records, cutting computation time by 35%"
      ]
    },
    {
      title: "SDE Intern",
      company: "Intellect Design Arena",
      period: "Jan 2024 – July 2024",
      achievements: [
        "Developed Spring Boot microservices to automate business workflows, improving processing efficiency by 20%",
        "Built Angular components for dynamic UIs with real-time updates, increasing user engagement by 15%",
        "Integrated third-party APIs with OAuth2 authentication, securing access for 500+ users",
        "Processed and analyzed large datasets (500K+ records), reducing errors by 25%"
      ]
    }
  ];

  return (
    <section id="experience" className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Work Experience</h2>
        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-sm border-l-4 border-blue-600">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{exp.title}</h3>
                  <p className="text-lg text-blue-600 font-medium">{exp.company}</p>
                </div>
                <span className="text-gray-500 bg-gray-100 px-3 py-1 rounded-full text-sm mt-2 md:mt-0">
                  {exp.period}
                </span>
              </div>
              <ul className="space-y-2">
                {exp.achievements.map((achievement, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-700">
                    <span className="text-green-500 mt-1">✓</span>
                    {achievement}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;