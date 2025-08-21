import React from 'react';
import { Calendar, MapPin, Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "Java Full Stack Developer Intern",
      company: "KodNest (Dream factory)",
      period: "June 2024 - March 2024",
      location: "Remote",
      type: "Internship",
      color: "blue",
      achievements: [
        "Gained a solid understanding of Java programming and syntax",
        "Developed Java-based applications by applying Object-Oriented Programming (OOP) principles to deliver clean, modular, and reusable code",
        "Designed and implemented dynamic front-end interfaces using HTML5, CSS3, and JavaScript, ensuring responsive and user-friendly layouts",
        "Optimized database operations by writing and executing SQL queries for efficient data storage, retrieval, and manipulation",
        "Automated web application testing using Selenium and JUnit, improving test coverage and ensuring seamless functionality across modules"
      ]
    },
    {
      title: "Front-End Developer Intern",
      company: "EDUNET-IBM",
      period: "June 2023 - July 2023",
      location: "Remote",
      type: "Internship",
      color: "teal",
      achievements: [
        "Built responsive, user-centric web pages using HTML and CSS",
        "Proposed and integrated UI enhancements for improved usability",
        "Collaborated in an agile team environment to meet delivery timelines",
        "Demonstrated effective communication and adaptability across the dev cycle",
        "Applied cross-browser compatibility testing and performance optimization to ensure seamless user experience"
      ]
    }
  ];

  const colorClasses = {
    blue: "from-blue-500 to-blue-600",
    teal: "from-teal-500 to-teal-600"
  };

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Experience
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            My professional journey and internship experiences
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-1 h-full bg-gray-200"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full shadow-lg z-10 flex items-center justify-center">
                  <Briefcase className="w-4 h-4 text-white" />
                </div>

                {/* Content Card */}
                <div className={`w-full md:w-5/12 ml-16 md:ml-0 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                  <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                    {/* Header */}
                    <div className="mb-6">
                      <div className={`inline-block px-3 py-1 bg-gradient-to-r ${colorClasses[exp.color as keyof typeof colorClasses]} text-white text-sm font-medium rounded-full mb-3`}>
                        {exp.type}
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{exp.title}</h3>
                      <p className="text-xl text-blue-600 font-semibold mb-4">{exp.company}</p>
                      
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Achievements */}
                    <div className="space-y-3">
                      {exp.achievements.map((achievement, achievementIndex) => (
                        <div key={achievementIndex} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                          <p className="text-gray-700 leading-relaxed">{achievement}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-50 to-teal-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready for New Opportunities
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              I'm actively seeking full-time opportunities where I can contribute my skills and continue growing as a developer.
            </p>
            <button
              onClick={() => {
                const element = document.querySelector('#contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-full font-medium hover:from-blue-700 hover:to-teal-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Let's Connect
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;