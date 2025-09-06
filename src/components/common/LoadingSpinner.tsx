import React from 'react';
import { motion } from 'framer-motion';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  text?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  size = 'md', 
  color = 'border-purple-600',
  text 
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex items-center justify-center space-x-2"
    >
      <div className={`animate-spin rounded-full border-2 border-gray-200 ${color} border-t-transparent ${sizeClasses[size]}`}></div>
      {text && (
        <span className="text-gray-600 text-sm font-medium">{text}</span>
      )}
    </motion.div>
  );
};

export default LoadingSpinner;