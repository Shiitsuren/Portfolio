'use client'

import { motion } from 'framer-motion'
import { FiSun, FiMoon } from 'react-icons/fi'

interface ThemeToggleProps {
  darkMode: boolean
  toggleDarkMode: () => void
}

const ThemeToggle = ({ darkMode, toggleDarkMode }: ThemeToggleProps) => {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleDarkMode}
      className={`fixed top-20 right-4 md:right-8 z-40 p-3 rounded-full shadow-lg transition-all duration-300 ${
        darkMode 
          ? 'bg-amber-yellow text-dark-navy hover:bg-amber-400' 
          : 'bg-dark-navy text-amber-yellow hover:bg-gray-800'
      }`}
      aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <motion.div
        initial={false}
        animate={{ rotate: darkMode ? 180 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {darkMode ? <FiSun size={24} /> : <FiMoon size={24} />}
      </motion.div>
    </motion.button>
  )
}

export default ThemeToggle
