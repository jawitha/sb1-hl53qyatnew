import React from 'react';
import { motion } from 'framer-motion';
import { Filter, X, Globe } from 'lucide-react';
import Select from '../common/Select';
import type { FilterState, Platform, Tone, Language } from '../../types';
import Button from '../common/Button';

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (field: keyof FilterState, value: string) => void;
  onClearFilters: () => void;
  availableTags: string[];
}

const FilterBar: React.FC<FilterBarProps> = ({ 
  filters, 
  onFilterChange, 
  onClearFilters,
  availableTags 
}) => {
  const platforms = [
    { value: 'All', label: 'All Platforms' },
    { value: 'Instagram', label: 'Instagram' },
    { value: 'Twitter', label: 'Twitter' },
    { value: 'LinkedIn', label: 'LinkedIn' },
    { value: 'TikTok', label: 'TikTok' }
  ];

  const tones = [
    { value: 'All', label: 'All Tones' },
    { value: 'Professional', label: 'Professional' },
    { value: 'Casual', label: 'Casual' },
    { value: 'Humorous', label: 'Humorous' },
    { value: 'Inspirational', label: 'Inspirational' },
    { value: 'Educational', label: 'Educational' }
  ];

  const languages = [
    { value: 'All', label: 'All Languages' },
    { value: 'English', label: '🇺🇸 English' },
    { value: 'Spanish', label: '🇪🇸 Español' },
    { value: 'Hindi', label: '🇮🇳 हिन्दी' },
    { value: 'French', label: '🇫🇷 Français' },
    { value: 'German', label: '🇩🇪 Deutsch' },
    { value: 'Arabic', label: '🇸🇦 العربية' },
    { value: 'Chinese', label: '🇨🇳 中文' }
  ];

  const tagOptions = [
    { value: 'All', label: 'All Tags' },
    ...availableTags.map(tag => ({ value: tag, label: `#${tag}` }))
  ];

  const hasActiveFilters = filters.platform !== 'All' || filters.tone !== 'All' || filters.tag !== 'All' || filters.language !== 'All';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-200/50 p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-purple-600" />
          <h3 className="text-lg font-semibold text-gray-900">Filter Snippets</h3>
        </div>
        
        {hasActiveFilters && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            <Button 
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              className="text-gray-500 hover:text-gray-700 flex items-center space-x-1"
            >
              <X className="w-4 h-4" />
              <span>Clear All</span>
            </Button>
          </motion.div>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Platform</label>
          <Select
            options={platforms}
            value={filters.platform}
            onChange={(e) => onFilterChange('platform', e.target.value)}
            className="bg-white border-gray-200 rounded-xl focus:ring-purple-500 focus:border-purple-500"
          />
        </div>
        
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Tone</label>
          <Select
            options={tones}
            value={filters.tone}
            onChange={(e) => onFilterChange('tone', e.target.value)}
            className="bg-white border-gray-200 rounded-xl focus:ring-purple-500 focus:border-purple-500"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700 flex items-center">
            <Globe className="w-4 h-4 mr-1" />
            Language
          </label>
          <Select
            options={languages}
            value={filters.language}
            onChange={(e) => onFilterChange('language', e.target.value)}
            className="bg-white border-gray-200 rounded-xl focus:ring-purple-500 focus:border-purple-500"
          />
        </div>
        
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Tag</label>
          <Select
            options={tagOptions}
            value={filters.tag}
            onChange={(e) => onFilterChange('tag', e.target.value)}
            className="bg-white border-gray-200 rounded-xl focus:ring-purple-500 focus:border-purple-500"
          />
        </div>
      </div>
      
      {hasActiveFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-4 pt-4 border-t border-gray-200"
        >
          <div className="flex flex-wrap gap-2">
            {filters.platform !== 'All' && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                Platform: {filters.platform}
                <button
                  onClick={() => onFilterChange('platform', 'All')}
                  className="ml-2 text-purple-600 hover:text-purple-800"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {filters.tone !== 'All' && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                Tone: {filters.tone}
                <button
                  onClick={() => onFilterChange('tone', 'All')}
                  className="ml-2 text-blue-600 hover:text-blue-800"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {filters.language !== 'All' && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                <Globe className="w-3 h-3 mr-1" />
                Language: {filters.language}
                <button
                  onClick={() => onFilterChange('language', 'All')}
                  className="ml-2 text-green-600 hover:text-green-800"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {filters.tag !== 'All' && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                Tag: #{filters.tag}
                <button
                  onClick={() => onFilterChange('tag', 'All')}
                  className="ml-2 text-yellow-600 hover:text-yellow-800"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default FilterBar;