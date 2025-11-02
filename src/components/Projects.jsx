// src/components/Projects.jsx
import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: "Smart Contract Management System",
      technologies: ["Spring Boot", "Angular", "JWT", "RBAC", "PostgreSQL", "Docker", "AWS"],
      description: "Implemented role-based access control for employee records, payroll, attendance, and performance tracking.",
      achievements: [
        "Developed REST APIs consumed by Angular frontend",
        "Optimized search/filtering reduced query time by 40%",
        "Secured 100+ user sessions with JWT authentication",
        "Deployed using Docker and AWS for scalable cloud access"
      ]
    },
    {
      title: "Employee Management System",
      technologies: ["Spring Boot", "Angular", "MySQL", "REST APIs", "Docker", "AWS"],
      description: "Applied role-based access control for managing employee data, payroll, attendance, and performance.",
      achievements: [
        "Built REST APIs and Angular frontend",
        "Advanced filtering reduced query time by 40%",
        "Integrated Docker and AWS for automated deployment"
      ]
    }
  ];

  return (
    <section id="projects" className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Projects</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-gray-50 rounded-2xl p-8 shadow-sm hover:shadow-md transition duration-300">
              <h3 className="text-xl font-bold text-gray-900 mb-3">{project.title}</h3>
              <p className="text-gray-700 mb-4">{project.description}</p>
              
              <div className="mb-4 flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
              
              <ul className="space-y-2">
                {project.achievements.map((achievement, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-700 text-sm">
                    <span className="text-blue-500 mt-1">•</span>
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

export default Projects;