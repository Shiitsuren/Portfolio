'use client'

import { motion } from 'framer-motion'
import { FiCode, FiDatabase, FiServer, FiUsers } from 'react-icons/fi'

interface AboutProps {
  darkMode: boolean
}

const About = ({ darkMode }: AboutProps) => {
  const experiences = [
    {
      title: 'Software Engineer',
      company: 'Thoughts2Binary',
      period: 'Jan 2023 – May 2025',
      description: [
        'Delivered impactful features as part of the core product team',
        'Improved legacy code with reusable components and custom hooks',
        'Addressed technical debt and mentored junior developers',
        'Collaborated cross-functionally with design and QA teams to ensure high-quality releases',
        'Optimized app performance by identifying bottlenecks and applying best practices',
        'Wrote unit and integration tests to increase code coverage and maintain stability'
      ],
      icon: FiCode
    }
  ];

  const stats = [
    { number: '2+', label: 'Years Experience' },
    { number: '3+', label: 'Projects Completed' },
    { number: '1', label: 'Companies Worked' },
    { number: '500+', label: 'Commits Made' }
  ]

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className={`text-lg md:text-xl max-w-3xl mx-auto ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            I'm a passionate Django backend developer with over 3 years of experience
            building scalable web applications and APIs. I love solving complex problems
            and creating efficient solutions that make a real impact.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`text-center p-6 rounded-2xl glass glow-on-hover ${
                darkMode ? 'bg-white/5' : 'bg-gray-100'
              }`}
            >
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1, delay: index * 0.2 }}
                className="text-3xl md:text-4xl font-bold text-sky-blue mb-2"
              >
                {stat.number}
              </motion.div>
              <div className={`text-sm md:text-base ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Experience */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-center mb-12">
            Professional <span className="gradient-text">Experience</span>
          </h3>
          
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`p-8 rounded-2xl glass glow-on-hover ${
                  darkMode ? 'bg-white/5' : 'bg-gray-50'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.3 }}
                    className={`p-4 rounded-full bg-sky-blue/20 text-sky-blue flex-shrink-0 w-fit`}
                  >
                    <exp.icon size={32} />
                  </motion.div>
                  
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h4 className="text-xl font-bold text-sky-blue mb-1">
                          {exp.title}
                        </h4>
                        <h5 className={`text-lg font-semibold ${
                          darkMode ? 'text-light-gray' : 'text-gray-700'
                        }`}>
                          {exp.company}
                        </h5>
                      </div>
                      <span className={`text-sm px-4 py-2 rounded-full bg-amber-yellow/20 text-amber-yellow font-medium ${
                        darkMode ? 'bg-amber-yellow/20' : 'bg-amber-100'
                      }`}>
                        {exp.period}
                      </span>
                    </div>
                    
                    <ul className="space-y-2">
                      {exp.description.map((item, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: i * 0.1 }}
                          viewport={{ once: true }}
                          className={`flex items-start gap-2 ${
                            darkMode ? 'text-gray-300' : 'text-gray-600'
                          }`}
                        >
                          <span className="text-sky-blue mt-1">•</span>
                          {item}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
