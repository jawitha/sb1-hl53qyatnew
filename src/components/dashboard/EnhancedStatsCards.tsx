import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Calendar as CalendarIcon, 
  Sparkles, 
  TrendingUp,
  Instagram,
  Twitter,
  Linkedin,
  Hash,
  BarChart3,
  Clock,
  Globe
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { getSnippetStats } from '../../lib/supabase';
import StatsCard from './StatsCard';

interface StatsData {
  total: number;
  scheduled: number;
  byPlatform: Record<string, number>;
  byTone: Record<string, number>;
  byLanguage: Record<string, number>;
  thisWeek: number;
}

const EnhancedStatsCards: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<StatsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      if (!user) return;
      
      try {
        const { data, error } = await getSnippetStats(user.id);
        if (error) throw error;
        setStats(data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, [user]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-200/50 p-6 animate-pulse">
            <div className="flex items-center space-x-4">
              <div className="p-3 rounded-xl bg-gray-200 w-12 h-12"></div>
              <div className="flex-1">
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-8 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!stats) return null;

  const platformIcons = {
    Instagram: Instagram,
    Twitter: Twitter,
    LinkedIn: Linkedin,
    TikTok: Hash
  };

  const platformColors = {
    Instagram: 'bg-gradient-to-br from-pink-500 to-pink-600',
    Twitter: 'bg-gradient-to-br from-blue-500 to-blue-600',
    LinkedIn: 'bg-gradient-to-br from-blue-700 to-blue-800',
    TikTok: 'bg-gradient-to-br from-gray-800 to-gray-900'
  };

  const languageFlags = {
    English: '🇺🇸',
    Spanish: '🇪🇸',
    Hindi: '🇮🇳',
    French: '🇫🇷',
    German: '🇩🇪',
    Arabic: '🇸🇦',
    Chinese: '🇨🇳'
  };

  return (
    <div className="space-y-8 mb-8">
      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Snippets"
          value={stats.total}
          icon={FileText}
          color="bg-gradient-to-br from-blue-500 to-blue-600"
          trend={{ value: 12, isPositive: true }}
        />
        <StatsCard
          title="Scheduled Posts"
          value={stats.scheduled}
          icon={CalendarIcon}
          color="bg-gradient-to-br from-green-500 to-green-600"
          trend={{ value: 8, isPositive: true }}
        />
        <StatsCard
          title="This Week"
          value={stats.thisWeek}
          icon={TrendingUp}
          color="bg-gradient-to-br from-purple-500 to-purple-600"
          trend={{ value: 15, isPositive: true }}
        />
        <StatsCard
          title="AI Generated"
          value={Math.floor(stats.total * 0.6)}
          icon={Sparkles}
          color="bg-gradient-to-br from-yellow-500 to-yellow-600"
          trend={{ value: 5, isPositive: true }}
        />
      </div>

      {/* Platform, Language & Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Platform Distribution */}
        {Object.keys(stats.byPlatform).length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-200/50 p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-900">Platform Distribution</h3>
              <BarChart3 className="w-5 h-5 text-gray-500" />
            </div>
            <div className="grid grid-cols-1 gap-4">
              {Object.entries(stats.byPlatform).map(([platform, count]) => {
                const IconComponent = platformIcons[platform as keyof typeof platformIcons] || Hash;
                const colorClass = platformColors[platform as keyof typeof platformColors] || 'bg-gradient-to-br from-gray-500 to-gray-600';
                const percentage = Math.round((count / stats.total) * 100);
                
                return (
                  <motion.div 
                    key={platform} 
                    className="flex items-center space-x-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors duration-200"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className={`p-2 rounded-lg ${colorClass} shadow-md`}>
                      <IconComponent className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900">{platform}</p>
                      <div className="flex items-center space-x-2">
                        <span className="text-lg font-bold text-gray-700">{count}</span>
                        <span className="text-xs text-gray-500">({percentage}%)</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Language Distribution */}
        {Object.keys(stats.byLanguage).length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-200/50 p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-900">Language Distribution</h3>
              <Globe className="w-5 h-5 text-gray-500" />
            </div>
            <div className="space-y-4">
              {Object.entries(stats.byLanguage).map(([language, count]) => {
                const percentage = Math.round((count / stats.total) * 100);
                const flag = languageFlags[language as keyof typeof languageFlags] || '🌐';
                
                return (
                  <div key={language} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-lg">{flag}</span>
                        <span className="text-sm font-semibold text-gray-700">{language}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-bold text-gray-900">{count}</span>
                        <span className="text-xs text-gray-500">({percentage}%)</span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div 
                        className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ duration: 1, delay: 0.2 }}
                      ></motion.div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Tone Distribution */}
        {Object.keys(stats.byTone).length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-200/50 p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-900">Content Tone Analysis</h3>
              <Clock className="w-5 h-5 text-gray-500" />
            </div>
            <div className="space-y-4">
              {Object.entries(stats.byTone).map(([tone, count]) => {
                const percentage = Math.round((count / stats.total) * 100);
                const colors = {
                  Professional: 'bg-blue-500',
                  Casual: 'bg-green-500',
                  Humorous: 'bg-yellow-500',
                  Inspirational: 'bg-purple-500',
                  Educational: 'bg-indigo-500'
                };
                
                return (
                  <div key={tone} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${colors[tone as keyof typeof colors] || 'bg-gray-500'}`}></div>
                        <span className="text-sm font-semibold text-gray-700">{tone}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-bold text-gray-900">{count}</span>
                        <span className="text-xs text-gray-500">({percentage}%)</span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div 
                        className={`h-2 rounded-full ${colors[tone as keyof typeof colors] || 'bg-gray-500'}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ duration: 1, delay: 0.2 }}
                      ></motion.div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default EnhancedStatsCards;