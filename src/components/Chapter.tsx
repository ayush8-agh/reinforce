import React from 'react';
import { motion } from 'framer-motion';

interface ChapterProps {
  id: number;
  title: string;
  subtitle: string;
  content: React.ReactNode;
  className?: string;
  isActive: boolean;
}

export default function Chapter({ id, title, subtitle, content, className = '', isActive }: ChapterProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      viewport={{ once: true, margin: '-100px' }}
      className={`min-h-screen flex items-center justify-center relative ${className}`}
      id={`chapter-${id}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-block mb-4"
          >
            <span className="text-cyan-400 text-sm font-mono tracking-wider uppercase">
              {title}
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-white via-cyan-200 to-pink-200 bg-clip-text text-transparent mb-8"
          >
            {subtitle}
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-center"
        >
          {content}
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-4 w-1 h-32 bg-gradient-to-b from-cyan-500/50 to-transparent"></div>
        <div className="absolute bottom-1/4 right-4 w-1 h-32 bg-gradient-to-t from-pink-500/50 to-transparent"></div>
        
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      </div>
    </motion.section>
  );
}