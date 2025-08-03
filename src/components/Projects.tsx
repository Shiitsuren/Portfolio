'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiGithub, FiExternalLink, FiX } from 'react-icons/fi'

interface ProjectsProps {
  darkMode: boolean
}

interface Project {
  id: number
  title: string
  description: string[]
  longDescription: string[]
  techStack: string[]
  githubUrl: string
  liveUrl?: string
  image: string
  category: string
}

const projects: Project[] = [
  {
    id: 1,
    title: 'IAN (Indian Angel Network)',
    description: [
      'Built Django web app for Indian Angel Network (IAN) connecting 500+ startups with investors using real-time messaging and complex PostgreSQL schema',
      'Led seamless migration of 10,000+ legacy records and ensured efficient team collaboration with Git and feature-branch workflow'
    ],
    longDescription: [
      'Contributed as a Backend Developer to Indian Angel Network (IAN), a platform connecting angel investors with startups',
      'Developed a robust Django-based web application that supported over 500 startup-investor connections',
      'Designed and implemented a complex PostgreSQL schema with 15+ interconnected tables for investor-startup matchmaking',
      'Led full data migration of 10,000+ records from a legacy system with zero data loss using Django management commands and Python scripts',
      'Integrated real-time notifications and messaging using Django Channels and WebSockets for dynamic user interaction',
      'Used Git and a feature-branch workflow for version control and team collaboration, ensuring code maintainability and delivery speed'
    ],
    techStack: ['Django', 'PostgreSQL', 'Redis', 'Docker'],
    githubUrl: 'https://github.com/Shiitsuren/investment-platform',
    liveUrl: 'https://investmentplatform.demo',
    image: '/projects/investment-platform.jpg',
    category: 'Full Stack'
  },
  {
    id: 2,
    title: 'GraniteStack',
    description: [
      'Built Django web app connecting 500+ startups with investors',
      'Designed PostgreSQL schema with 15+ related tables',
      'Implemented real-time messaging using Django Channels and WebSockets'
    ],
    longDescription:[
      'Developed a Django-based web application to connect 500+ startups with angel investors',
      'Designed and implemented a complex PostgreSQL schema with over 15 interconnected tables to support matching workflows',
      'Led full data migration of 10,000+ records from a legacy system using Django management commands and Python scripts, ensuring zero data loss',
      'Built real-time notifications and messaging system using Django Channels and WebSockets',
      'Managed version control and team collaboration through Git using a feature branch workflow'
    ],
    techStack: ['Django', 'Redis', 'PostgreSQL', 'Docker', 'AWS'],
    githubUrl: 'https://github.com/Shiitsuren/api-gateway',
    image: '/projects/api-gateway.jpg',
    category: 'Backend'
  },
  {
    id: 3,
    title: 'Shoutout Coin',
    description: [
      'Developed Django REST APIs with JWT-based authentication',
      'Created custom rating algorithm based on user roles',
      'Optimized PostgreSQL queries, improving performance by 60%'
    ],
    longDescription: [
      'Built backend APIs for a mobile app using Django REST Framework and PostgreSQL',
      'Implemented secure user authentication with JWT, ensuring rating anonymity',
      'Designed a weighted rating system using Python (clients: 50%, managers: 30%, co-workers: 20%)',
      'Enhanced database performance by redesigning schema and adding indexes, reducing query time by 60%'
    ],
    techStack: ['Django', 'JWT', 'PostgreSQL', 'Python', 'REST API'],
    githubUrl: 'https://github.com/Shiitsuren/rating-system',
    image: '/projects/rating-system.jpg',
    category: 'Backend'
  },
  // ...other projects...
];

const Projects = ({ darkMode }: ProjectsProps) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  // Show the first three unique projects by id (not by array order)
  const filteredProjects = [
    projects.find(p => p.id === 1), // IAN
    projects.find(p => p.id === 2), // GraniteStack
    projects.find(p => p.id === 3)  // Shoutout Coin
  ].filter(Boolean);

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className={`text-lg md:text-xl max-w-3xl mx-auto mb-8 ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Here are some of the projects I've worked on, showcasing my skills in
            Django, PostgreSQL, and modern web technologies.
          </p>
        </motion.div>
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              project && (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 50 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className={`rounded-2xl overflow-hidden glass glow-on-hover cursor-pointer ${
                    darkMode ? 'bg-white/5' : 'bg-gray-50'
                  }`}
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="relative h-48 bg-gradient-to-br from-sky-blue/20 to-amber-yellow/20 flex items-center justify-center">
                    <div className="text-4xl font-bold text-sky-blue">
                      {project.title.replace(/\([^)]*\)/g, '').split(' ').map(word => word[0]).join('')}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3 text-sky-blue">
                      {project.title}
                    </h3>
                    <ul className={`text-sm mb-4 ${
                      darkMode ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {project.description.map((desc, i) => (
                        <li key={i} className="mb-1">{desc}</li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className={`px-3 py-1 text-xs rounded-full ${
                            darkMode 
                              ? 'bg-sky-blue/20 text-sky-blue' 
                              : 'bg-sky-100 text-sky-700'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 3 && (
                        <span className={`px-3 py-1 text-xs rounded-full ${
                          darkMode 
                            ? 'bg-gray-600 text-gray-300' 
                            : 'bg-gray-200 text-gray-600'
                        }`}>
                          +{project.techStack.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            ))}
          </AnimatePresence>
        </motion.div>
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 50 }}
                className={`max-w-2xl w-full rounded-2xl overflow-hidden ${
                  darkMode ? 'bg-dark-navy' : 'bg-white'
                } shadow-2xl`}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative h-64 bg-gradient-to-br from-sky-blue/20 to-amber-yellow/20 flex items-center justify-center">
                  <div className="text-6xl font-bold text-sky-blue">
                    {selectedProject.title.replace(/\([^)]*\)/g, '').split(' ').map(word => word[0]).join('')}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-black/20 text-white hover:bg-black/40 transition-colors"
                  >
                    <FiX size={24} />
                  </motion.button>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4 text-sky-blue">
                    {selectedProject.title}
                  </h3>
                  <ul className={`text-base mb-6 leading-relaxed ${
                    darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {selectedProject.longDescription.map((desc, i) => (
                      <li key={i} className="mb-2">{desc}</li>
                    ))}
                  </ul>
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold mb-3">Tech Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className={`px-3 py-1 text-sm rounded-full ${
                            darkMode 
                              ? 'bg-sky-blue/20 text-sky-blue' 
                              : 'bg-sky-100 text-sky-700'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-4">
                    {/* View Code button removed as requested */}
                    {selectedProject.liveUrl && (
                      <motion.a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-colors ${
                          darkMode 
                            ? 'border-2 border-sky-blue text-sky-blue hover:bg-sky-blue hover:text-dark-navy'
                            : 'border-2 border-sky-600 text-sky-600 hover:bg-sky-600 hover:text-white'
                        }`}
                      >
                        <FiExternalLink size={20} />
                        Live Demo
                      </motion.a>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
// ...existing code...
}

export default Projects
