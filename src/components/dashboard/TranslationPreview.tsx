import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Languages, 
  Eye, 
  EyeOff, 
  Info, 
  Loader2,
  AlertCircle
} from 'lucide-react';
import { translateText, needsTranslation, type TranslationResult } from '../../lib/translationService';

interface TranslationPreviewProps {
  content: string;
  language: string;
  isVisible?: boolean;
}

const TranslationPreview: React.FC<TranslationPreviewProps> = ({ 
  content, 
  language, 
  isVisible = true 
}) => {
  const [translation, setTranslation] = useState<TranslationResult | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [showPreview, setShowPreview] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Debounced translation effect
  useEffect(() => {
    if (!content.trim() || !needsTranslation(content, language)) {
      setTranslation(null);
      setError(null);
      return;
    }

    const timeoutId = setTimeout(async () => {
      setIsTranslating(true);
      setError(null);
      
      try {
        const result = await translateText(content, 'en');
        setTranslation(result);
      } catch (err) {
        setError('Translation service temporarily unavailable');
        console.error('Translation error:', err);
      } finally {
        setIsTranslating(false);
      }
    }, 1000); // 1 second debounce

    return () => clearTimeout(timeoutId);
  }, [content, language]);

  // Don't show if content is empty or already in English
  if (!content.trim() || language.toLowerCase() === 'english' || !isVisible) {
    return null;
  }

  return (
    <AnimatePresence>
      {(translation || isTranslating || error) && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-4 overflow-hidden"
        >
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <div className="p-1.5 bg-blue-100 dark:bg-blue-800 rounded-lg">
                  <Languages className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-blue-800 dark:text-blue-300">
                    💬 English Translation
                  </h4>
                  <p className="text-xs text-blue-600 dark:text-blue-400">
                    For your reference only
                  </p>
                </div>
                <div className="group relative">
                  <Info className="w-4 h-4 text-blue-500 dark:text-blue-400 cursor-help" />
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 dark:bg-gray-700 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-10">
                    Translation is only shown here and won't be saved
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900 dark:border-t-gray-700"></div>
                  </div>
                </div>
              </div>
              
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="p-1.5 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-800 rounded-lg transition-colors duration-200"
                aria-label={showPreview ? 'Hide translation' : 'Show translation'}
              >
                {showPreview ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Translation Content */}
            <AnimatePresence mode="wait">
              {showPreview && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {isTranslating ? (
                    <div className="flex items-center space-x-3 py-4">
                      <Loader2 className="w-5 h-5 text-blue-600 dark:text-blue-400 animate-spin" />
                      <span className="text-sm text-blue-700 dark:text-blue-300">
                        Translating to English...
                      </span>
                    </div>
                  ) : error ? (
                    <div className="flex items-center space-x-3 py-4">
                      <AlertCircle className="w-5 h-5 text-orange-500" />
                      <span className="text-sm text-orange-700 dark:text-orange-300">
                        {error}
                      </span>
                    </div>
                  ) : translation ? (
                    <div className="space-y-3">
                      <div className="bg-white dark:bg-gray-800 rounded-lg p-3 border border-blue-100 dark:border-blue-700">
                        <p className="text-gray-800 dark:text-gray-200 text-sm leading-relaxed italic">
                          "{translation.translatedText}"
                        </p>
                      </div>
                      
                      {/* Translation Metadata */}
                      <div className="flex items-center justify-between text-xs text-blue-600 dark:text-blue-400">
                        <span>
                          Detected: {translation.detectedLanguage.charAt(0).toUpperCase() + translation.detectedLanguage.slice(1)}
                        </span>
                        <span>
                          Confidence: {Math.round(translation.confidence * 100)}%
                        </span>
                      </div>
                    </div>
                  ) : null}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TranslationPreview;