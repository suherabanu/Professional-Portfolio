import React from 'react';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

const Education = () => {
  const educationData = [
    {
      degree: "Bachelor of Technology in Computer Science and Engineering",
      institution: "Viswam Engineering College",
      period: "2020 – 2024",
      location: "Madanapalle, Andhra Pradesh",
      score: "75.72% (7.8 CGPA)",
      color: "blue",
      type: "Graduation"
    },
    {
      degree: "Intermediate",
      institution: "Sri Siddhartha Junior College",
      period: "2018 – 2020",
      location: "Madanapalle, Andhra Pradesh",
      score: "8.3 CGPA",
      color: "teal",
      type: "12th Grade"
    },
    {
      degree: "SSC",
      institution: "New Vidyarthi High School",
      period: "2018",
      location: "Madanapalle, Andhra Pradesh",
      score: "9.7 CGPA",
      color: "purple",
      type: "10th Grade"
    }
  ];

  const certifications = [
    {
      title: "Java Full Stack Developer",
      issuer: "KodNest",
      icon: "☕",
      color: "orange"
    },
    {
      title: "Python for Beginners",
      issuer: "SkillUP",
      icon: "🐍",
      color: "green"
    }
  ];

  const colorClasses = {
    blue: "from-blue-500 to-blue-600",
    teal: "from-teal-500 to-teal-600",
    purple: "from-purple-500 to-purple-600",
    orange: "from-orange-500 to-orange-600",
    green: "from-green-500 to-green-600"
  };

  return (
    <section id="education" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Education & Certifications
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            My academic journey and professional certifications
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education Column */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
              <GraduationCap className="w-8 h-8 text-blue-600" />
              Education
            </h3>
            
            <div className="space-y-8">
              {educationData.map((edu, index) => (
                <div key={index} className="relative">
                  <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100">
                    {/* Header */}
                    <div className="mb-4">
                      <div className={`inline-block px-3 py-1 bg-gradient-to-r ${colorClasses[edu.color as keyof typeof colorClasses]} text-white text-sm font-medium rounded-full mb-3`}>
                        {edu.type}
                      </div>
                      <h4 className="text-xl font-bold text-gray-900 mb-2">{edu.degree}</h4>
                      <p className="text-lg text-blue-600 font-semibold">{edu.institution}</p>
                    </div>

                    {/* Details */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>{edu.period}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span>{edu.location}</span>
                      </div>
                    </div>

                    {/* Score */}
                    <div className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                      <Award className="w-5 h-5 text-yellow-500" />
                      <span>{edu.score}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
              <Award className="w-8 h-8 text-teal-600" />
              Certifications
            </h3>
            
            <div className="space-y-6">
              {certifications.map((cert, index) => (
                <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100">
                  <div className="flex items-center gap-4">
                    <div className={`w-16 h-16 bg-gradient-to-r ${colorClasses[cert.color as keyof typeof colorClasses]} rounded-xl flex items-center justify-center text-2xl shadow-lg`}>
                      {cert.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 mb-1">{cert.title}</h4>
                      <p className="text-gray-600">Issued by {cert.issuer}</p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Additional Learning Section */}
              <div className="mt-8 bg-gradient-to-r from-blue-50 to-teal-50 rounded-2xl p-6">
                <h4 className="text-lg font-bold text-gray-900 mb-3">Continuous Learning</h4>
                <p className="text-gray-700 mb-4">
                  I'm committed to staying updated with the latest technologies and best practices in software development.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Selenium", "JUnit", "Agile Methodology", "Git", "REST APIs", "Database Design"].map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-white rounded-full text-gray-700 text-sm shadow-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Academic Achievements */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Academic Highlights</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold text-blue-900 mb-2">B.Tech CSE</h4>
              <p className="text-blue-700">7.8 CGPA</p>
            </div>
            
            <div className="text-center p-6 bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl">
              <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold text-teal-900 mb-2">Intermediate</h4>
              <p className="text-teal-700">8.3 CGPA</p>
            </div>
            
            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold text-purple-900 mb-2">SSC</h4>
              <p className="text-purple-700">9.7 CGPA</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;