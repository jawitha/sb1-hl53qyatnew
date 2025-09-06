import React, { useState } from 'react';
import { 
  Edit2, 
  Trash2, 
  Calendar, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Hash, 
  Copy,
  CheckCircle,
  Info,
  ExternalLink,
  MoreVertical,
  Globe
} from 'lucide-react';
import type { Snippet } from '../../types';
import { format } from 'date-fns';
import Card from '../common/Card';
import Button from '../common/Button';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

interface SnippetCardProps {
  snippet: Snippet;
  onEdit: (snippet: Snippet) => void;
  onDelete: (id: string) => void;
}

const SnippetCard: React.FC<SnippetCardProps> = ({ snippet, onEdit, onDelete }) => {
  const [copied, setCopied] = useState(false);
  const [isPosting, setIsPosting] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [showActions, setShowActions] = useState(false);

  const platformIcons = {
    'Twitter': <Twitter className="w-4 h-4" />,
    'Instagram': <Instagram className="w-4 h-4" />,
    'LinkedIn': <Linkedin className="w-4 h-4" />,
    'TikTok': <Hash className="w-4 h-4" />,
  };

  const platformColors = {
    'Twitter': 'bg-gradient-to-r from-sky-500 to-sky-600 text-white',
    'Instagram': 'bg-gradient-to-r from-pink-500 to-pink-600 text-white',
    'LinkedIn': 'bg-gradient-to-r from-blue-600 to-blue-700 text-white',
    'TikTok': 'bg-gradient-to-r from-gray-800 to-gray-900 text-white',
  };

  const toneColors = {
    'Professional': 'bg-gray-100 text-gray-800 border border-gray-200',
    'Casual': 'bg-green-100 text-green-800 border border-green-200',
    'Humorous': 'bg-yellow-100 text-yellow-800 border border-yellow-200',
    'Inspirational': 'bg-purple-100 text-purple-800 border border-purple-200',
    'Educational': 'bg-blue-100 text-blue-800 border border-blue-200',
  };

  const languageFlags = {
    'English': '🇺🇸',
    'Spanish': '🇪🇸',
    'Hindi': '🇮🇳',
    'French': '🇫🇷',
    'German': '🇩🇪',
    'Arabic': '🇸🇦',
    'Chinese': '🇨🇳'
  };

  const handleCopyContent = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(snippet.content);
      setCopied(true);
      toast('✅ Content copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast('❌ Failed to copy content');
    }
  };

  const handlePostNow = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPosting(true);
    
    try {
      await navigator.clipboard.writeText(snippet.content);
      toast('✅ Snippet copied to clipboard! You can now paste it on your platform.');
      
      let url = '';
      switch (snippet.platform.toLowerCase()) {
        case 'instagram':
          url = 'https://www.instagram.com/';
          break;
        case 'twitter':
          url = 'https://twitter.com/compose/tweet';
          break;
        case 'linkedin':
          url = 'https://www.linkedin.com/feed/';
          break;
        case 'tiktok':
          url = 'https://www.tiktok.com/upload';
          break;
        default:
          url = 'https://google.com';
      }
      
      window.open(url, '_blank');
      
    } catch (error) {
      toast('❌ Failed to copy snippet');
    } finally {
      setIsPosting(false);
    }
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-200/50 p-6 h-full flex flex-col hover:shadow-xl transition-all duration-300"
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-2 flex-wrap gap-2">
          <span className={`inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-semibold shadow-sm ${platformColors[snippet.platform]}`}>
            {platformIcons[snippet.platform]}
            <span className="ml-1.5">{snippet.platform}</span>
          </span>
          <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium ${toneColors[snippet.tone]}`}>
            {snippet.tone}
          </span>
          {snippet.language && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
              <Globe className="w-3 h-3 mr-1" />
              {languageFlags[snippet.language as keyof typeof languageFlags]} {snippet.language}
            </span>
          )}
        </div>
        
        <div className="relative">
          <button 
            onClick={() => setShowActions(!showActions)}
            className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="More actions"
          >
            <MoreVertical className="w-4 h-4" />
          </button>
          
          {showActions && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="absolute right-0 top-8 bg-white rounded-xl shadow-xl border border-gray-200/50 py-2 z-10 min-w-[140px]"
            >
              <button 
                onClick={handleCopyContent}
                className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                {copied ? (
                  <CheckCircle className="w-4 h-4 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(snippet);
                  setShowActions(false);
                }}
                className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Edit2 className="w-4 h-4" />
                <span>Edit</span>
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(snippet.id);
                  setShowActions(false);
                }}
                className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete</span>
              </button>
            </motion.div>
          )}
        </div>
      </div>
      
      {/* Content */}
      <div className="text-gray-800 mb-4 whitespace-pre-wrap flex-grow leading-relaxed">
        {snippet.content}
      </div>
      
      <div className="mt-auto space-y-4">
        {/* Tags */}
        {snippet.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {snippet.tags.map((tag, index) => (
              <span 
                key={index}
                className="text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full font-medium border border-gray-200"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
        
        {/* Post Now Button */}
        <div className="relative">
          <div
            className="relative"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
          >
            <Button
              onClick={handlePostNow}
              disabled={isPosting}
              fullWidth
              variant="primary"
              size="sm"
              className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl relative overflow-hidden group"
            >
              <span className="relative z-10 flex items-center justify-center">
                <ExternalLink className="w-4 h-4 mr-2" />
                {isPosting ? 'Opening...' : 'Post Now'}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-700 to-purple-800 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
            </Button>
            
            {/* Tooltip */}
            {showTooltip && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg shadow-lg z-20 whitespace-nowrap"
              >
                <div className="flex items-center">
                  <Info className="w-3 h-3 mr-1" />
                  Copies snippet and opens {snippet.platform} — just paste and post
                </div>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
              </motion.div>
            )}
          </div>
          
          {/* Helper text */}
          <p className="text-xs text-gray-500 italic text-center mt-2 leading-relaxed">
            Snippet will be copied and you'll be redirected to {snippet.platform}. Just paste and post.
          </p>
        </div>
        
        {/* Footer */}
        <div className="flex justify-between items-center text-xs text-gray-500 pt-3 border-t border-gray-100">
          <span className="flex items-center">
            <Calendar className="w-3 h-3 mr-1" />
            {format(new Date(snippet.created_at), 'MMM d, yyyy')}
          </span>
          
          {snippet.scheduled_at && (
            <span className="flex items-center text-purple-600 font-medium">
              <Calendar className="w-3 h-3 mr-1" />
              Scheduled: {format(new Date(snippet.scheduled_at), 'MMM d')}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default SnippetCard;