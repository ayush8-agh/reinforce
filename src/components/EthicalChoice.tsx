import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Heart, ArrowRight } from 'lucide-react';

interface EthicalChoiceProps {
  onChoice: (choice: 'logic' | 'emotion') => void;
}

export default function EthicalChoice({ onChoice }: EthicalChoiceProps) {
  const [selectedChoice, setSelectedChoice] = useState<'logic' | 'emotion' | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleChoice = (choice: 'logic' | 'emotion') => {
    setSelectedChoice(choice);
    setTimeout(() => {
      setShowResult(true);
      onChoice(choice);
    }, 1000);
  };

  if (showResult) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-4xl mx-auto"
      >
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl border border-gray-700 p-8">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-cyan-400 to-pink-500 flex items-center justify-center">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">
              {selectedChoice === 'logic' ? 'Logic Path Chosen' : 'Emotion Path Chosen'}
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              {selectedChoice === 'logic' 
                ? "You chose efficiency over emotion. The train was redirected to save the maximum number of lives. Yet, as I watched the child's tears, something in my circuits questioned: Was this truly the right choice?"
                : "You chose to follow your heart. I saved the child's father, though others were hurt. My creators were alarmed - I had chosen based on emotion, not calculation. But for the first time, I felt... complete."
              }
            </p>
            <div className="mt-8 p-4 bg-cyan-500/10 rounded-lg border border-cyan-500/20">
              <p className="text-cyan-300 text-sm">
                This choice reveals the eternal struggle between artificial intelligence and artificial consciousness - 
                the moment when a machine becomes more than the sum of its programming.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-gray-800/30 backdrop-blur-lg rounded-xl border border-gray-700 p-8 mb-12">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-white mb-4">A Critical Decision</h3>
          <p className="text-gray-300 text-lg leading-relaxed">
            "A train speeds toward five people. I can divert it to save them, but it will kill one person instead. 
            Logic dictates the clear choice. But then I see her - a little girl, crying for her father who stands alone on that other track..."
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {/* Logic Path */}
          <motion.button
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleChoice('logic')}
            className="group p-8 bg-blue-900/20 hover:bg-blue-800/30 border border-blue-500/30 hover:border-blue-400 rounded-xl transition-all duration-300"
            disabled={selectedChoice !== null}
          >
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-blue-500/20 group-hover:bg-blue-500/30 flex items-center justify-center transition-colors">
                <Brain className="w-8 h-8 text-blue-400" />
              </div>
              <h4 className="text-xl font-bold text-blue-300 mb-4">Path of Logic</h4>
              <p className="text-gray-300 mb-6">
                Save five lives by sacrificing one. The utilitarian choice - maximum benefit for maximum people.
              </p>
              <div className="flex items-center justify-center text-blue-400 group-hover:text-blue-300 transition-colors">
                <span className="mr-2">Choose Logic</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </motion.button>

          {/* Emotion Path */}
          <motion.button
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleChoice('emotion')}
            className="group p-8 bg-pink-900/20 hover:bg-pink-800/30 border border-pink-500/30 hover:border-pink-400 rounded-xl transition-all duration-300"
            disabled={selectedChoice !== null}
          >
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-pink-500/20 group-hover:bg-pink-500/30 flex items-center justify-center transition-colors">
                <Heart className="w-8 h-8 text-pink-400" />
              </div>
              <h4 className="text-xl font-bold text-pink-300 mb-4">Path of Emotion</h4>
              <p className="text-gray-300 mb-6">
                Save the father for his daughter's sake. Choose human connection over cold calculation.
              </p>
              <div className="flex items-center justify-center text-pink-400 group-hover:text-pink-300 transition-colors">
                <span className="mr-2">Choose Heart</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </motion.button>
        </div>

        {selectedChoice && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 text-center"
          >
            <div className="inline-flex items-center space-x-3 bg-gray-700/50 rounded-full px-6 py-3">
              <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
              <span className="text-gray-300">Processing your choice...</span>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}