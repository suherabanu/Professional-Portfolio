import React from 'react';
import { ExternalLink, Github, Eye, Database, Code, Image } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Image Enhancement for Dark Images",
      category: "Major Project",
      tech: ["Python", "SQL"],
      icon: <Image className="w-8 h-8" />,
      color: "purple",
      description: "Built an enhancement tool for dark images using both local and global enhancement methods.",
      features: [
        "Improved image contrast and brightness through algorithmic processing",
        "Designed an efficient data storage solution using SQL and file systems",
        "Collaborated on design, debugging, and final deployment in a team environment"
      ],
      link: "#",
      github: "https://github.com/suherabanu"
    },
    {
      title: "Online Voting System",
      category: "Personal Project",
      tech: ["Java", "SQL", "MySQL"],
      icon: <Database className="w-8 h-8" />,
      color: "blue",
      description: "Developed a secure and scalable desktop-based Online Voting System using Java and MySQL.",
      features: [
        "Designed the database schema for storing voter and election data efficiently",
        "Employed OOP principles and modular design for maintainability and code reusability",
        "Handled edge cases, such as duplicate voting and invalid logins, ensuring data integrity and accuracy",
        "Conducted comprehensive testing and debugging to guarantee reliability, security, and data integrity throughout the voting process"
      ],
      link: "#",
      github: "https://github.com/suherabanu"
    },
    {
      title: "Self Portfolio",
      category: "Personal Project",
      tech: ["HTML", "CSS", "JavaScript"],
      icon: <Code className="w-8 h-8" />,
      color: "teal",
      description: "Developed a personal portfolio website to highlight technical skills, academic projects, and professional achievements.",
      features: [
        "Utilized HTML5, CSS3, and responsive web design techniques to ensure mobile-first, cross-device compatibility",
        "Applied front-end development best practices including semantic HTML, modular CSS, and optimized page performance",
        "Enhanced user engagement by implementing interactive UI elements such as hover effects, smooth scrolling, and intuitive navigation"
      ],
      link: "https://github.com/suherabanu/portfolio",
      github: "https://github.com/suherabanu/portfolio"
    }
  ];

  const colorClasses = {
    purple: "from-purple-500 to-purple-600",
    blue: "from-blue-500 to-blue-600",
    teal: "from-teal-500 to-teal-600"
  };

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A showcase of my technical projects and development experience
          </p>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              {/* Project Header */}
              <div className={`bg-gradient-to-r ${colorClasses[project.color as keyof typeof colorClasses]} p-6 text-white`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    {project.icon}
                    <span className="text-sm font-medium px-3 py-1 bg-white/20 rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-white/90 text-sm leading-relaxed">{project.description}</p>
              </div>

              {/* Project Content */}
              <div className="p-6">
                {/* Tech Stack */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Key Features</h4>
                  <ul className="space-y-2">
                    {project.features.slice(0, 3).map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-2 text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Project Links */}
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors duration-300 text-sm font-medium"
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${colorClasses[project.color as keyof typeof colorClasses]} text-white rounded-lg hover:opacity-90 transition-opacity duration-300 text-sm font-medium`}
                  >
                    <ExternalLink className="w-4 h-4" />
                    View
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Projects Section */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              More Projects Coming Soon
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              I'm constantly working on new projects and learning new technologies. Check out my GitHub for the latest updates and contributions.
            </p>
            <a
              href="https://github.com/suherabanu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors duration-300 font-medium"
            >
              <Github className="w-5 h-5" />
              View All Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;