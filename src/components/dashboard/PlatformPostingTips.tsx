import React from 'react';
import { motion } from 'framer-motion';
import { Info, ExternalLink, Clock, Hash, Users } from 'lucide-react';
import { getPlatformTips, getPlatformCharacterLimit } from '../../lib/platformUtils';

interface PlatformPostingTipsProps {
  platform: string;
  contentLength: number;
}

const PlatformPostingTips: React.FC<PlatformPostingTipsProps> = ({ platform, contentLength }) => {
  const tips = getPlatformTips(platform);
  const characterLimit = getPlatformCharacterLimit(platform);
  
  const platformColors = {
    Twitter: 'bg-sky-50 border-sky-200 text-sky-800',
    Instagram: 'bg-pink-50 border-pink-200 text-pink-800',
    LinkedIn: 'bg-blue-50 border-blue-200 text-blue-800',
    TikTok: 'bg-gray-50 border-gray-200 text-gray-800'
  };

  const platformIcons = {
    Twitter: Clock,
    Instagram: Hash,
    LinkedIn: Users,
    TikTok: ExternalLink
  };

  const colorClass = platformColors[platform as keyof typeof platformColors] || 'bg-gray-50 border-gray-200 text-gray-800';
  const IconComponent = platformIcons[platform as keyof typeof platformIcons] || Info;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`p-4 rounded-lg border ${colorClass}`}
    >
      <div className="flex items-center mb-3">
        <IconComponent className="w-5 h-5 mr-2" />
        <h4 className="font-medium">
          {platform} Posting Tips
        </h4>
      </div>
      
      {/* Character count warning */}
      {characterLimit && (
        <div className="mb-3">
          <div className="flex justify-between items-center text-sm">
            <span>Character count:</span>
            <span className={contentLength > characterLimit ? 'text-red-600 font-bold' : 'text-gray-600'}>
              {contentLength} / {characterLimit}
            </span>
          </div>
          {contentLength > characterLimit && (
            <p className="text-red-600 text-xs mt-1">
              ⚠️ Content exceeds {platform} character limit
            </p>
          )}
        </div>
      )}
      
      {/* Tips list */}
      <ul className="space-y-2 text-sm">
        {tips.map((tip, index) => (
          <li key={index} className="flex items-start">
            <span className="w-1.5 h-1.5 rounded-full bg-current mt-2 mr-2 flex-shrink-0"></span>
            <span>{tip}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

export default PlatformPostingTips;