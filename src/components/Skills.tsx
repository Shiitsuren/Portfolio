'use client'

import { motion } from 'framer-motion'
import { 
  FaPython, 
  FaReact, 
  FaDocker, 
  FaAws, 
  FaGitAlt, 
  FaLinux,
  FaJs,
  FaHtml5,
  FaCss3Alt 
} from 'react-icons/fa'
import { 
  SiDjango, 
  SiPostgresql, 
  SiMongodb, 
  SiRedis, 
  SiMysql,
  SiSqlite,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiFramer
} from 'react-icons/si'

interface SkillsProps {
  darkMode: boolean
}

const Skills = ({ darkMode }: SkillsProps) => {
  const additionalExpertise = [
    'RESTful APIs',
    'WebSocket',
    'JWT Authentication',
    'Test-Driven Development',
    'Performance Optimization',
    'Database Design',
    'System Architecture',
    'Code Review'
  ];
  const skillCategories = [
    {
      title: 'Languages & Frameworks',
      skills: [
        { name: 'Python', icon: FaPython, level: 95, color: '#3776ab' },
        { name: 'Django', icon: SiDjango, level: 90, color: '#092e20' },
        { name: 'Django REST Framework', icon: SiDjango, level: 88, color: '#092e20' },
        { name: 'JavaScript', icon: FaJs, level: 85, color: '#f7df1e' },
        { name: 'HTML5', icon: FaHtml5, level: 90, color: '#e34f26' },
        { name: 'CSS3', icon: FaCss3Alt, level: 85, color: '#1572b6' }
        // { name: 'Tailwind CSS', icon: SiTailwindcss, level: 85, color: '#06b6d4' }
      ]
    },
    {
      title: 'Database & Storage',
      skills: [
        { name: 'PostgreSQL', icon: SiPostgresql, level: 92, color: '#336791' },
        { name: 'MySQL', icon: SiMysql, level: 85, color: '#4479a1' },
        { name: 'SQLite', icon: SiSqlite, level: 88, color: '#003b57' },
        { name: 'Redis', icon: SiRedis, level: 80, color: '#dc382d' },
        { name: 'MongoDB', icon: SiMongodb, level: 75, color: '#47a248' }
      ]
    },
    {
      title: 'Cloud & DevOps',
      skills: [
        { name: 'AWS', icon: FaAws, level: 75, color: '#ff9900' },
        { name: 'Docker', icon: FaDocker, level: 82, color: '#2496ed' },
        { name: 'Git', icon: FaGitAlt, level: 90, color: '#f05032' },
        { name: 'Linux', icon: FaLinux, level: 85, color: '#fcc624' }
      ]
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className={`text-lg md:text-xl max-w-3xl mx-auto ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Here are the technologies and tools I work with to build
            scalable and efficient applications.
          </p>
        </motion.div>

        <div className="space-y-16">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h3 className="text-2xl md:text-3xl font-bold text-center">
                <span className="gradient-text">{category.title}</span>
              </h3>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                    whileHover={{ 
                      scale: 1.05, 
                      boxShadow: `0 0 30px ${skill.color}40` 
                    }}
                    className={`p-6 rounded-2xl glass glow-on-hover ${
                      darkMode ? 'bg-white/5' : 'bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.2 }}
                        transition={{ duration: 0.5 }}
                        className="text-3xl"
                        style={{ color: skill.color }}
                      >
                        <skill.icon />
                      </motion.div>
                      <div className="flex-1">
                        <h4 className={`font-semibold text-lg ${
                          darkMode ? 'text-light-gray' : 'text-gray-800'
                        }`}>
                          {skill.name}
                        </h4>
                        <div className={`text-sm ${
                          darkMode ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          {skill.level}% proficiency
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className={`w-full h-2 rounded-full overflow-hidden ${
                      darkMode ? 'bg-gray-700' : 'bg-gray-200'
                    }`}>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="h-full rounded-full bg-gradient-to-r from-sky-blue to-amber-yellow"
                      />
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills Summary */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className={`mt-16 p-8 rounded-2xl glass text-center ${
            darkMode ? 'bg-white/5' : 'bg-gray-50'
          }`}
        >
          <h3 className="text-2xl font-bold mb-4">
            <span className="gradient-text">Additional Expertise</span>
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {additionalExpertise.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1 }}
                className={`px-4 py-2 rounded-full text-sm font-medium cursor-default ${
                  darkMode 
                    ? 'bg-sky-blue/20 text-sky-blue' 
                    : 'bg-sky-100 text-sky-700'
                }`}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
