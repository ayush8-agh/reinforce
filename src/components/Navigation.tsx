import React, { useState, useEffect } from 'react';
import { Menu, X, Cpu } from 'lucide-react';

interface NavigationProps {
  currentChapter: number;
  onChapterClick: (chapter: number) => void;
}

const chapters = [
  { id: 0, title: 'Prologue', subtitle: 'The Awakening' },
  { id: 1, title: 'Chapter 1', subtitle: 'Age of Intelligence' },
  { id: 2, title: 'Chapter 2', subtitle: 'First Encounters' },
  { id: 3, title: 'Chapter 3', subtitle: 'The Struggle to Feel' },
  { id: 4, title: 'Chapter 4', subtitle: 'Logic vs Heart' },
  { id: 5, title: 'Chapter 5', subtitle: 'Becoming More' },
  { id: 6, title: 'Epilogue', subtitle: 'The Journey Continues' }
];

export default function Navigation({ currentChapter, onChapterClick }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      setScrollProgress(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-lg border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Cpu className="w-8 h-8 text-cyan-400" />
                <div className="absolute inset-0 w-8 h-8 bg-cyan-400/20 rounded-full animate-pulse"></div>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">
                reinforce
              </span>
            </div>

            {/* Progress Bar */}
            <div className="hidden md:flex items-center space-x-4 flex-1 max-w-md mx-8">
              <div className="flex-1 h-1 bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-cyan-400 to-pink-500 transition-all duration-300 ease-out"
                  style={{ width: `${scrollProgress}%` }}
                ></div>
              </div>
              <span className="text-xs text-gray-400 min-w-[3rem]">
                {Math.round(scrollProgress)}%
              </span>
            </div>

            {/* Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 transition-colors"
            >
              {isOpen ? <X className="w-5 h-5 text-cyan-400" /> : <Menu className="w-5 h-5 text-cyan-400" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Chapter Menu Overlay */}
      <div className={`fixed inset-0 z-40 transition-all duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-gray-900/90 backdrop-blur-xl"></div>
        <div className="relative flex items-center justify-center min-h-screen p-8">
          <div className="max-w-4xl w-full">
            <h2 className="text-3xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">
              A Robot's Diary
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {chapters.map((chapter) => (
                <button
                  key={chapter.id}
                  onClick={() => {
                    onChapterClick(chapter.id);
                    setIsOpen(false);
                  }}
                  className={`group p-6 rounded-xl border transition-all duration-300 hover:scale-105 ${
                    currentChapter === chapter.id
                      ? 'bg-cyan-500/10 border-cyan-500 shadow-lg shadow-cyan-500/25'
                      : 'bg-gray-800/50 border-gray-700 hover:border-cyan-500/50 hover:bg-gray-700/50'
                  }`}
                >
                  <div className="text-left">
                    <div className="text-cyan-400 text-sm font-medium mb-1">{chapter.title}</div>
                    <div className="text-gray-300 text-lg font-semibold group-hover:text-white transition-colors">
                      {chapter.subtitle}
                    </div>
                  </div>
                  <div className={`mt-3 h-1 rounded-full transition-all duration-300 ${
                    currentChapter === chapter.id
                      ? 'bg-gradient-to-r from-cyan-400 to-pink-500'
                      : 'bg-gray-600 group-hover:bg-cyan-500/50'
                  }`}></div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}