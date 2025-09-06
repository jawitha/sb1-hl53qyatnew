import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Calendar, Sparkles, BarChart3 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../common/Button';

interface QuickActionsProps {
  onCreateSnippet: () => void;
  snippetCount: number;
  scheduledCount: number;
}

const QuickActions: React.FC<QuickActionsProps> = ({ 
  onCreateSnippet, 
  snippetCount, 
  scheduledCount 
}) => {
  const navigate = useNavigate();

  const actions = [
    {
      icon: Plus,
      label: 'Create Snippet',
      description: 'Write or generate new content',
      onClick: onCreateSnippet,
      color: 'bg-purple-500 hover:bg-purple-600',
      primary: true
    },
    {
      icon: Sparkles,
      label: 'AI Generate',
      description: 'Let AI create content for you',
      onClick: onCreateSnippet, // Will open form in AI mode
      color: 'bg-yellow-500 hover:bg-yellow-600'
    },
    {
      icon: Calendar,
      label: 'View Calendar',
      description: `${scheduledCount} scheduled posts`,
      onClick: () => navigate('/dashboard/calendar'),
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      icon: BarChart3,
      label: 'Analytics',
      description: `${snippetCount} total snippets`,
      onClick: () => {}, // Placeholder for future analytics page
      color: 'bg-blue-500 hover:bg-blue-600',
      disabled: true
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8"
    >
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <motion.button
              key={action.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={action.onClick}
              disabled={action.disabled}
              className={`
                p-4 rounded-lg text-left transition-all duration-200 transform hover:scale-105
                ${action.disabled 
                  ? 'bg-gray-100 cursor-not-allowed opacity-50' 
                  : `${action.color} text-white shadow-md hover:shadow-lg`
                }
                ${action.primary ? 'md:col-span-2 lg:col-span-1' : ''}
              `}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className="w-6 h-6" />
                {action.primary && (
                  <span className="text-xs bg-white bg-opacity-20 px-2 py-1 rounded-full">
                    Recommended
                  </span>
                )}
              </div>
              <h4 className="font-semibold mb-1">{action.label}</h4>
              <p className="text-sm opacity-90">{action.description}</p>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
};

export default QuickActions;