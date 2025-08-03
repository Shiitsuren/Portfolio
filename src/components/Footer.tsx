'use client'

import { motion } from 'framer-motion'
import { FiHeart, FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi'

interface FooterProps {
  darkMode: boolean
}

const Footer = ({ darkMode }: FooterProps) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: FiGithub, href: 'https://github.com/Shiitsuren', label: 'GitHub' },
    { icon: FiLinkedin, href: 'https://www.linkedin.com/in/yash-pannu-6a372421b/', label: 'LinkedIn' },
    { icon: FiMail, href: 'mailto:ypannu79@gmail.com', label: 'Email' },
  ]

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ]

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className={`relative py-12 ${
      darkMode ? 'bg-dark-navy border-t border-gray-800' : 'bg-gray-50 border-t border-gray-200'
    }`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
          backgroundSize: '30px 30px'
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold">
              <span className="gradient-text">Yash Pannu</span>
            </h3>
            <p className={`text-sm leading-relaxed ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Django Backend Developer passionate about building scalable 
              applications and solving complex problems with modern technologies.
            </p>
            <div className="flex gap-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`p-2 rounded-full transition-colors ${
                    darkMode 
                      ? 'text-gray-400 hover:text-sky-blue hover:bg-sky-blue/20' 
                      : 'text-gray-600 hover:text-sky-600 hover:bg-sky-100'
                  }`}
                  aria-label={label}
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h4 className="text-lg font-semibold text-sky-blue">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <motion.button
                    whileHover={{ x: 5 }}
                    onClick={() => scrollToSection(link.href)}
                    className={`text-sm transition-colors ${
                      darkMode 
                        ? 'text-gray-300 hover:text-sky-blue' 
                        : 'text-gray-600 hover:text-sky-600'
                    }`}
                  >
                    {link.name}
                  </motion.button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h4 className="text-lg font-semibold text-sky-blue">Get in Touch</h4>
            <div className="space-y-2">
              <div className={`text-sm ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                📧 ypannu79@gmail.com
              </div>
              <div className={`text-sm ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                📞 +91 8527787647
              </div>
              <div className={`text-sm ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                📍 India
              </div>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('#contact')}
              className="px-4 py-2 bg-sky-blue text-dark-navy rounded-lg text-sm font-medium hover:bg-sky-400 transition-colors"
            >
              Let's Work Together
            </motion.button>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className={`pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4 ${
            darkMode ? 'border-gray-800' : 'border-gray-200'
          }`}
        >
          <div className={`text-sm flex items-center gap-2 ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            <span>© {currentYear} Yash Pannu. Made with</span>
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="text-red-500"
            >
              <FiHeart size={16} />
            </motion.span>
            <span>using React & Tailwind CSS</span>
          </div>

          {/* Scroll to Top Button */}
          <motion.button
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className={`p-3 rounded-full transition-all duration-300 ${
              darkMode 
                ? 'bg-sky-blue/20 text-sky-blue hover:bg-sky-blue hover:text-dark-navy' 
                : 'bg-sky-100 text-sky-600 hover:bg-sky-600 hover:text-white'
            }`}
            aria-label="Scroll to top"
          >
            <FiArrowUp size={20} />
          </motion.button>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
