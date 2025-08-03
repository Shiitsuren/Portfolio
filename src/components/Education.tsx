'use client'

import { motion } from 'framer-motion'
import { FiBookOpen, FiAward, FiCalendar } from 'react-icons/fi'

interface EducationProps {
  darkMode: boolean
}

const Education = ({ darkMode }: EducationProps) => {
  const educationData = [
    {
      degree: 'B.Tech in Computer Science',
      institution: 'Dronacharya College of Engineering',
      year: '2023',
      grade: '8.0 CGPA',
      icon: FiBookOpen,
      description: 'Specialized in software engineering, data structures, algorithms, and database management systems.'
    },
    {
      degree: 'Class XII (Senior Secondary)',
      institution: 'DAV Public School',
      year: '2019',
      grade: '72%',
      icon: FiAward,
      description: 'Science stream with focus on Mathematics, Physics, and Computer Science.'
    },
    {
      degree: 'Class X (Secondary)',
      institution: 'DAV Public School',
      year: '2017',
      grade: '8.0 CGPA',
      icon: FiCalendar,
      description: 'Strong foundation in mathematics and science subjects.'
    }
  ]

  const certifications = [
    'AWS Certified Developer',
    'Django Professional Certification',
    'PostgreSQL Database Administration',
    'Docker & Kubernetes Fundamentals',
    'Python Advanced Programming',
    'REST API Design & Development'
  ]

  return (
    <section id="education" className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Education</span>
          </h2>
          <p className={`text-lg md:text-xl max-w-3xl mx-auto ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            My academic journey and continuous learning path in computer science
            and software development.
          </p>
        </motion.div>

        {/* Education Timeline */}
        <div className="relative mb-20">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-sky-blue to-amber-yellow rounded-full" />

          <div className="space-y-16">
            {educationData.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`flex items-center ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div className="w-5/12">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className={`p-8 rounded-2xl glass glow-on-hover ${
                      darkMode ? 'bg-white/5' : 'bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.2 }}
                        transition={{ duration: 0.5 }}
                        className="p-3 rounded-full bg-sky-blue/20 text-sky-blue"
                      >
                        <edu.icon size={24} />
                      </motion.div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-sky-blue mb-1">
                          {edu.degree}
                        </h3>
                        <h4 className={`text-lg font-semibold mb-2 ${
                          darkMode ? 'text-light-gray' : 'text-gray-700'
                        }`}>
                          {edu.institution}
                        </h4>
                        <div className="flex gap-4 text-sm">
                          <span className="px-3 py-1 rounded-full bg-amber-yellow/20 text-amber-yellow font-medium">
                            {edu.year}
                          </span>
                          <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-500 font-medium">
                            {edu.grade}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className={`text-sm mb-4 ${
                      darkMode ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {edu.description}
                    </p>
                  </motion.div>
                </div>

                {/* Timeline Dot */}
                <div className="w-2/12 flex justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    viewport={{ once: true }}
                    className="w-6 h-6 bg-gradient-to-r from-sky-blue to-amber-yellow rounded-full border-4 border-dark-navy shadow-lg"
                  />
                </div>

                {/* Empty Space */}
                <div className="w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications & Training section removed as requested */}
      </div>
    </section>
  )
}

export default Education
