// src/components/Skills.jsx
import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages & Frameworks",
      skills: ["C++", "Java", "Spring Boot", "Hibernate", "Spring JPA", "Spring Security", "REST APIs", "Microservices"]
    },
    {
      title: "Frontend",
      skills: ["Angular", "TypeScript", "HTML5", "CSS3", "Bootstrap"]
    },
    {
      title: "Databases",
      skills: ["PostgreSQL", "MongoDB", "MySQL"]
    },
    {
      title: "Tools & DevOps",
      skills: ["Docker", "Kubernetes", "Git", "Maven", "CI/CD", "AWS"]
    }
  ];

  return (
    <section id="skills" className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Skills</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-4 text-center">{category.title}</h3>
              <div className="flex flex-wrap gap-2 justify-center">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="px-3 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;