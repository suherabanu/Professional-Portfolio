import React from 'react';
import { Code, Database, TestTube, Settings, Users, Brain } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code className="w-8 h-8" />,
      color: "blue",
      skills: [
        { name: "Java", level: 90 },
        { name: "SQL", level: 85 },
        { name: "Python", level: 60 }
      ]
    },
    {
      title: "Web Technologies",
      icon: <Database className="w-8 h-8" />,
      color: "teal",
      skills: [
        { name: "HTML", level: 85 },
        { name: "CSS", level: 80 },
        { name: "JavaScript", level: 70 }
      ]
    },
    {
      title: "Testing",
      icon: <TestTube className="w-8 h-8" />,
      color: "purple",
      skills: [
        { name: "Manual Testing", level: 80 },
        { name: "Automation Testing", level: 75 },
        { name: "JUnit", level: 70 }
      ]
    },
    {
      title: "Tools & Technologies",
      icon: <Settings className="w-8 h-8" />,
      color: "orange",
      skills: [
        { name: "Eclipse", level: 85 },
        { name: "MySQL", level: 80 },
        { name: "VS Code", level: 85 }
      ]
    },
    {
      title: "Concepts",
      icon: <Brain className="w-8 h-8" />,
      color: "green",
      skills: [
        { name: "OOP", level: 85 },
        { name: "Java Collections", level: 80 },
        { name: "Data Structures", level: 70 }
      ]
    },
    {
      title: "Soft Skills",
      icon: <Users className="w-8 h-8" />,
      color: "indigo",
      skills: [
        { name: "Problem Solving", level: 90 },
        { name: "Communication", level: 85 },
        { name: "Team Collaboration", level: 85 }
      ]
    }
  ];

  const colorClasses = {
    blue: "from-blue-500 to-blue-600",
    teal: "from-teal-500 to-teal-600",
    purple: "from-purple-500 to-purple-600",
    orange: "from-orange-500 to-orange-600",
    green: "from-green-500 to-green-600",
    indigo: "from-indigo-500 to-indigo-600"
  };

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Skills & Expertise
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive overview of my technical skills and proficiencies
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="mb-6">
                <div className={`w-16 h-16 bg-gradient-to-r ${colorClasses[category.color as keyof typeof colorClasses]} rounded-xl flex items-center justify-center text-white mb-4 shadow-lg`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-700 font-medium">{skill.name}</span>
                      <span className="text-gray-500 text-sm">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`bg-gradient-to-r ${colorClasses[category.color as keyof typeof colorClasses]} h-2 rounded-full transition-all duration-1000 ease-out`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills Tags */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Additional Technologies</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {["Selenium", "Git", "REST APIs", "Responsive Design", "Cross-browser Testing", "Agile Methodology", "Database Design", "Performance Optimization"].map((tech) => (
              <span key={tech} className="px-4 py-2 bg-white rounded-full shadow-md text-gray-700 hover:shadow-lg transition-shadow duration-300">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;