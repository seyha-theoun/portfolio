import React, { useState, useEffect } from "react";
import seyhaImg from "../public/seyha.jpg";
import {
  Menu,
  X,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code,
  Briefcase,
  User,
  Moon,
  Sun,
} from "lucide-react";

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isDark, setIsDark] = useState(true);
  const [scrollY, setScrollY] = useState(0);
  const [visibleSections, setVisibleSections] = useState({});

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);

      // Detect which sections are visible
      const sections = ["home", "about", "projects", "skills", "contact"];
      const newVisibleSections = {};

      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          const isVisible =
            rect.top < window.innerHeight * 0.75 && rect.bottom > 0;
          newVisibleSections[section] = isVisible;

          if (
            rect.top < window.innerHeight * 0.5 &&
            rect.bottom > window.innerHeight * 0.5
          ) {
            setActiveSection(section);
          }
        }
      });

      setVisibleSections(newVisibleSections);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "A full-stack e-commerce solution with payment integration and admin dashboard.",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      link: "#",
    },
    {
      title: "Task Management App",
      description:
        "Collaborative task management tool with real-time updates and team features.",
      tech: ["React", "Firebase", "Tailwind CSS"],
      link: "#",
    },
    {
      title: "Portfolio Website",
      description:
        "Modern portfolio template with smooth animations and responsive design.",
      tech: ["React", "Tailwind CSS", "Framer Motion"],
      link: "#",
    },
    {
      title: "Weather Dashboard",
      description:
        "Real-time weather application with forecasts and location-based insights.",
      tech: ["React", "API Integration", "Charts"],
      link: "#",
    },
  ];

  const skills = [
    {
      category: "Frontend",
      items: [
        "React",
        "JavaScript",
        "TypeScript",
        "Tailwind CSS",
        "HTML5",
        "CSS3",
      ],
    },
    {
      category: "Backend",
      items: ["Node.js", "Express", "Python", "REST APIs"],
    },
    {
      category: "Tools",
      items: ["Git", "Docker", "AWS", "MongoDB", "PostgreSQL"],
    },
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const bgClass = isDark
    ? "bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"
    : "bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50";

  const textClass = isDark ? "text-white" : "text-gray-900";
  const cardBg = isDark ? "bg-slate-800/50" : "bg-white/70";
  const navBg = isDark ? "bg-slate-900/80" : "bg-white/80";
  const borderColor = isDark ? "border-purple-500/20" : "border-purple-300/30";

  return (
    <div
      className={`min-h-screen ${bgClass} ${textClass} transition-colors duration-500`}
    >
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full ${navBg} backdrop-blur-md z-50 border-b ${borderColor} transition-all duration-300`}
        style={{
          transform: scrollY > 50 ? "translateY(0)" : "translateY(0)",
          boxShadow:
            scrollY > 50 ? "0 4px 6px -1px rgba(0, 0, 0, 0.1)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
              Portfolio
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              {["home", "about", "projects", "skills", "contact"].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`capitalize hover:text-purple-400 transition-all duration-300 relative ${
                      activeSection === item ? "text-purple-400" : ""
                    }`}
                  >
                    {item}
                    {activeSection === item && (
                      <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 animate-pulse"></span>
                    )}
                  </button>
                )
              )}
              <button
                onClick={() => setIsDark(!isDark)}
                className="p-2 rounded-full hover:bg-purple-500/20 transition-all duration-300"
              >
                {isDark ? (
                  <Sun size={20} className="animate-spin-slow" />
                ) : (
                  <Moon size={20} />
                )}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={() => setIsDark(!isDark)}
                className="p-2 rounded-full hover:bg-purple-500/20 transition-all duration-300"
              >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button
                className="md:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isMenuOpen ? "max-h-64" : "max-h-0"
          }`}
        >
          <div
            className={`${
              isDark ? "bg-slate-800/95" : "bg-white/95"
            } backdrop-blur-md px-2 pt-2 pb-3 space-y-1`}
          >
            {["home", "about", "projects", "skills", "contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`block w-full text-left px-3 py-2 capitalize hover:bg-purple-500/20 rounded-md transition-all duration-300 ${
                  activeSection === item ? "bg-purple-500/20" : ""
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center px-4 pt-16"
      >
        <div
          className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${
            visibleSections.home
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <div className="mb-8 animate-float">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-6xl font-bold shadow-2xl shadow-purple-500/50 transition-transform duration-500 hover:scale-110">
              TS
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
            THEOUN SEYHA
          </h1>
          <p
            className={`text-xl md:text-2xl ${
              isDark ? "text-gray-300" : "text-gray-600"
            } mb-8 transition-colors duration-500`}
          >
            Full Stack Developer | UI/UX Enthusiast | Problem Solver
          </p>
          <div className="flex justify-center gap-4 mb-8">
            {[Github, Linkedin, Mail].map((Icon, index) => (
              <a
                key={index}
                href="#"
                className="p-3 bg-purple-500/20 hover:bg-purple-500/30 rounded-full transition-all duration-300 hover:scale-110 hover:rotate-12"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Icon size={24} />
              </a>
            ))}
          </div>
          <button
            onClick={() => scrollToSection("projects")}
            className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105 animate-bounce-slow"
          >
            View My Work
          </button>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="min-h-screen flex items-center justify-center px-4 py-20"
      >
        <div
          className={`max-w-4xl mx-auto transition-all duration-1000 ${
            visibleSections.about
              ? "opacity-100 translate-x-0"
              : "opacity-0 -translate-x-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            <User className="inline mr-3 animate-bounce" size={40} />
            About Me
          </h2>
          <div
            className={`${cardBg} backdrop-blur-sm rounded-2xl p-8 border ${borderColor} transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-105`}
          >
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <img
                  src={seyhaImg}
                  alt="Seyha — Theoun Seyha"
                  className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-purple-400/20 shadow-lg"
                />
              </div>

              <div>
                <p
                  className={`text-lg ${
                    isDark ? "text-gray-300" : "text-gray-700"
                  } leading-relaxed mb-6`}
                >
                  I'm a passionate full-stack developer with expertise in
                  building modern web applications. With a strong foundation in
                  both frontend and backend technologies, I create seamless
                  digital experiences that solve real-world problems.
                </p>
                <p
                  className={`text-lg ${
                    isDark ? "text-gray-300" : "text-gray-700"
                  } leading-relaxed mb-6`}
                >
                  My journey in software development started with a curiosity
                  for how things work on the web, and has evolved into a career
                  focused on creating elegant, efficient, and user-friendly
                  solutions.
                </p>
                <p
                  className={`text-lg ${
                    isDark ? "text-gray-300" : "text-gray-700"
                  } leading-relaxed`}
                >
                  When I'm not coding, you can find me exploring new
                  technologies, contributing to open-source projects, or sharing
                  knowledge with the developer community.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="min-h-screen flex items-center justify-center px-4 py-20"
      >
        <div className="max-w-6xl mx-auto w-full">
          <h2
            className={`text-4xl md:text-5xl font-bold mb-12 text-center transition-all duration-1000 ${
              visibleSections.projects
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <Briefcase className="inline mr-3 animate-bounce" size={40} />
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`${cardBg} backdrop-blur-sm rounded-xl p-6 border ${borderColor} hover:border-purple-500/40 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/30 ${
                  visibleSections.projects
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-2xl font-bold mb-3 text-purple-400">
                  {project.title}
                </h3>
                <p
                  className={`${
                    isDark ? "text-gray-300" : "text-gray-700"
                  } mb-4`}
                >
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className={`px-3 py-1 ${
                        isDark ? "bg-purple-500/20" : "bg-purple-200/50"
                      } rounded-full text-sm text-purple-400 transition-all duration-300 hover:scale-110`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-all duration-300 hover:translate-x-2"
                >
                  View Project <ExternalLink className="ml-2" size={16} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="min-h-screen flex items-center justify-center px-4 py-20"
      >
        <div className="max-w-4xl mx-auto w-full">
          <h2
            className={`text-4xl md:text-5xl font-bold mb-12 text-center transition-all duration-1000 ${
              visibleSections.skills
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <Code className="inline mr-3 animate-bounce" size={40} />
            Skills & Technologies
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {skills.map((skillGroup, index) => (
              <div
                key={index}
                className={`${cardBg} backdrop-blur-sm rounded-xl p-6 border ${borderColor} transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/30 ${
                  visibleSections.skills
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 0.15}s` }}
              >
                <h3 className="text-2xl font-bold mb-4 text-purple-400">
                  {skillGroup.category}
                </h3>
                <ul className="space-y-2">
                  {skillGroup.items.map((skill, i) => (
                    <li
                      key={i}
                      className={`${
                        isDark ? "text-gray-300" : "text-gray-700"
                      } flex items-center transition-all duration-300 hover:translate-x-2`}
                    >
                      <span className="w-2 h-2 bg-purple-400 rounded-full mr-3 animate-pulse"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex items-center justify-center px-4 py-20"
      >
        <div
          className={`max-w-2xl mx-auto w-full transition-all duration-1000 ${
            visibleSections.contact
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            <Mail className="inline mr-3 animate-bounce" size={40} />
            Get In Touch
          </h2>
          <div
            className={`${cardBg} backdrop-blur-sm rounded-2xl p-8 border ${borderColor} transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/30`}
          >
            <p
              className={`text-lg ${
                isDark ? "text-gray-300" : "text-gray-700"
              } text-center mb-8`}
            >
              I'm always open to discussing new projects, creative ideas, or
              opportunities to be part of your vision.
            </p>
            <div className="space-y-4">
              <div
                className={`flex items-center justify-center gap-3 ${
                  isDark ? "text-gray-300" : "text-gray-700"
                }`}
              >
                <Mail size={20} />
                <a
                  href="mailto:contact@example.com"
                  className="hover:text-purple-400 transition-colors duration-300"
                >
                  contact@example.com
                </a>
              </div>
              <div className="flex justify-center gap-4 pt-4">
                {[
                  { Icon: Github, text: "GitHub" },
                  { Icon: Linkedin, text: "LinkedIn" },
                ].map(({ Icon, text }, index) => (
                  <a
                    key={index}
                    href="#"
                    className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 flex items-center gap-2 hover:scale-110"
                  >
                    <Icon size={20} />
                    {text}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className={`${
          isDark ? "bg-slate-900/50" : "bg-white/50"
        } backdrop-blur-sm border-t ${borderColor} py-8 transition-colors duration-500`}
      >
        <div
          className={`max-w-7xl mx-auto px-4 text-center ${
            isDark ? "text-gray-400" : "text-gray-600"
          }`}
        >
          <p>&copy; 2025 Theoun Seyha. All rights reserved.</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        @keyframes gradient {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        @keyframes bounce-slow {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
