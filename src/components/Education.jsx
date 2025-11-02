// src/components/Education.jsx
import React from 'react';

const Education = () => {
  const education = [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "National Institute of Technology, Warangal",
      period: "2021–2024"
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Gaya College, Gaya",
      period: "2016–2019"
    }
  ];

  const achievements = [
    {
      title: "Java Spring Boot Microservices",
      issuer: "Udemy",
      year: "2023"
    },
    {
      title: "All India Rank 309",
      issuer: "NIMCET MCA National-Level Entrance Exam",
      year: "2021"
    }
  ];

  return (
    <section id="education" className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Education & Achievements</h2>
        
        <div className="max-w-4xl mx-auto">
          {/* Education */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Education</h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="bg-gray-50 rounded-2xl p-6 shadow-sm">
                  <h4 className="text-xl font-bold text-gray-900">{edu.degree}</h4>
                  <p className="text-blue-600 font-medium">{edu.institution}</p>
                  <p className="text-gray-500">{edu.period}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Certifications & Achievements</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {achievements.map((achievement, index) => (
                <div key={index} className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 shadow-sm border border-blue-100">
                  <h4 className="text-lg font-bold text-gray-900 mb-2">{achievement.title}</h4>
                  <p className="text-blue-600 font-medium">{achievement.issuer}</p>
                  <p className="text-gray-500">{achievement.year}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;