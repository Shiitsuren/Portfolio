'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiSend, FiGithub, FiLinkedin } from 'react-icons/fi'

interface ContactProps {
  darkMode: boolean
}

const Contact = ({ darkMode }: ContactProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    
    // Reset submitted state after 3 seconds
    setTimeout(() => setSubmitted(false), 3000)
  }

  const contactInfo = [

    {
      icon: FiPhone,
      label: 'Phone',
      value: '+91 8527787647',
      href: 'tel:+918527787647'
    },
    {
      icon: FiMapPin,
      label: 'Location',
      value: 'India',
      href: '#'
    }
  ]

  const socialLinks = [
    {
      icon: FiGithub,
      label: 'GitHub',
      href: 'https://github.com/Shiitsuren',
      color: '#333'
    },
    {
      icon: FiLinkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/yash-pannu-6a372421b/',
      color: '#0077b5'
    },
    {
      icon: FiMail,
      label: 'Email',
      href: 'https://mail.google.com/mail/?view=cm&fs=1&to=ypannu79@gmail.com',
      color: '#ea4335'
    }
  ]

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className={`text-lg md:text-xl max-w-3xl mx-auto ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            I'm always interested in new opportunities and exciting projects.
            Let's discuss how we can work together!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className={`p-8 rounded-2xl glass ${
              darkMode ? 'bg-white/5' : 'bg-gray-50'
            }`}
          >
            <h3 className="text-2xl font-bold mb-6 text-sky-blue">
              Send me a message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label 
                  htmlFor="name" 
                  className={`block text-sm font-medium mb-2 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  Your Name
                </label>
                <motion.input
                  whileFocus={{ scale: 1.02 }}
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 rounded-lg border-2 transition-all duration-300 focus:border-sky-blue focus:outline-none ${
                    darkMode 
                      ? 'bg-white/5 border-gray-600 text-light-gray' 
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label 
                  htmlFor="email" 
                  className={`block text-sm font-medium mb-2 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  Your Email
                </label>
                <motion.input
                  whileFocus={{ scale: 1.02 }}
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 rounded-lg border-2 transition-all duration-300 focus:border-sky-blue focus:outline-none ${
                    darkMode 
                      ? 'bg-white/5 border-gray-600 text-light-gray' 
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label 
                  htmlFor="message" 
                  className={`block text-sm font-medium mb-2 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  Your Message
                </label>
                <motion.textarea
                  whileFocus={{ scale: 1.02 }}
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className={`w-full px-4 py-3 rounded-lg border-2 transition-all duration-300 focus:border-sky-blue focus:outline-none resize-none ${
                    darkMode 
                      ? 'bg-white/5 border-gray-600 text-light-gray' 
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                  placeholder="Tell me about your project or just say hello!"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                disabled={isSubmitting || submitted}
                className={`w-full py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3 ${
                  submitted
                    ? 'bg-green-500 text-white'
                    : 'bg-sky-blue text-dark-navy hover:bg-sky-400'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {isSubmitting ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-dark-navy border-t-transparent rounded-full"
                    />
                    Sending...
                  </>
                ) : submitted ? (
                  <>
                    ✓ Message Sent!
                  </>
                ) : (
                  <>
                    <FiSend />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className={`p-8 rounded-2xl glass ${
              darkMode ? 'bg-white/5' : 'bg-gray-50'
            }`}>
              <h3 className="text-2xl font-bold mb-6 text-sky-blue">
                Contact Information
              </h3>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-4"
                  >
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ duration: 0.3 }}
                      className="p-3 rounded-full bg-sky-blue/20 text-sky-blue"
                    >
                      <info.icon size={20} />
                    </motion.div>
                    <div>
                      <div className={`font-medium ${
                        darkMode ? 'text-light-gray' : 'text-gray-700'
                      }`}>
                        {info.label}
                      </div>
                      {info.href !== '#' ? (
                        <motion.a
                          href={info.href}
                          whileHover={{ scale: 1.05 }}
                          className="text-sky-blue hover:text-sky-400 transition-colors"
                        >
                          {info.value}
                        </motion.a>
                      ) : (
                        <div className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
                          {info.value}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className={`p-8 rounded-2xl glass ${
              darkMode ? 'bg-white/5' : 'bg-gray-50'
            }`}>
              <h3 className="text-2xl font-bold mb-6 text-sky-blue">
                Connect with me
              </h3>

              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ 
                      scale: 1.2, 
                      y: -5,
                      boxShadow: `0 10px 25px ${social.color}40`
                    }}
                    whileTap={{ scale: 0.9 }}
                    className={`p-4 rounded-full border-2 border-sky-blue transition-all duration-300 hover:bg-sky-blue hover:text-dark-navy ${
                      darkMode ? 'text-sky-blue' : 'text-sky-600'
                    }`}
                    aria-label={social.label}
                  >
                    <social.icon size={24} />
                  </motion.a>
                ))}
              </div>

              <div className={`mt-6 p-4 rounded-lg ${
                darkMode ? 'bg-sky-blue/10' : 'bg-sky-50'
              }`}>
                <p className={`text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  Feel free to reach out for collaborations, opportunities, or just 
                  to say hello! I typically respond within 24 hours.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
