import React from 'react';
import { Bot, Calendar, Hash, Share2, Globe, Zap, Settings, BarChart3 } from 'lucide-react';
import Card from '../common/Card';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  highlights?: string[];
  isNew?: boolean;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, highlights, isNew }) => (
  <Card className="p-6 h-full flex flex-col relative overflow-hidden">
    {isNew && (
      <div className="absolute top-0 right-0 bg-gradient-to-r from-yellow-400 to-yellow-500 text-purple-900 text-xs font-bold px-3 py-1 rounded-bl-lg">
        NEW
      </div>
    )}
    <div className="mb-4 p-3 bg-purple-100 text-purple-700 rounded-lg w-12 h-12 flex items-center justify-center">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-gray-600 flex-grow mb-4">{description}</p>
    {highlights && (
      <div className="space-y-2">
        {highlights.map((highlight, index) => (
          <div key={index} className="flex items-center text-sm text-purple-700 bg-purple-50 px-3 py-1 rounded-full">
            <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></span>
            {highlight}
          </div>
        ))}
      </div>
    )}
  </Card>
);

const Features: React.FC = () => {
  const features = [
    {
      icon: <Bot className="w-6 h-6" />,
      title: 'AI Snippet Generator',
      description: 'Create platform-specific content in seconds using our enhanced AI-powered generator with multilingual support.',
      highlights: [
        'Multilingual generation (Hindi, Spanish, French, German, Arabic, Chinese)',
        'Platform-optimized output with character limits',
        'Auto character-limit handling for each platform',
        'Optional keywords for flexible content creation'
      ],
      isNew: true
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: 'Smart Scheduling & Post Now',
      description: 'Plan your content calendar with our intuitive scheduling tool and instantly post to any platform.',
      highlights: [
        'Visual calendar with drag-and-drop support',
        'One-click "Post Now" with platform redirection',
        'Time zone auto-detection for accurate scheduling',
        'Copy-and-paste workflow with helpful tooltips'
      ],
      isNew: true
    },
    {
      icon: <Settings className="w-6 h-6" />,
      title: 'Personalization & Preferences',
      description: 'Customize your experience with comprehensive user preferences and smart defaults.',
      highlights: [
        'Theme selection (dark/light mode)',
        'Language and timezone preferences',
        'Notification settings control',
        'Saved tone and platform preferences'
      ],
      isNew: true
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Enhanced Dashboard',
      description: 'Powerful content management with advanced filtering, search, and organization tools.',
      highlights: [
        'Filter by tone, tags, and platform',
        'Real-time search across all content',
        'Add/edit snippets with live preview',
        'AI suggestions and content optimization'
      ],
      isNew: true
    },
    {
      icon: <Hash className="w-6 h-6" />,
      title: 'Tagging & Filtering',
      description: 'Organize your snippets with custom tags and powerful filters. Find exactly what you need when you need it.',
    },
    {
      icon: <Share2 className="w-6 h-6" />,
      title: 'Cross-Platform Support',
      description: 'Create snippets optimized for Instagram, Twitter, LinkedIn, TikTok, and more - all in one place.',
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'Global Content Creation',
      description: 'Break language barriers with our multilingual AI that creates authentic content in your preferred language.',
      highlights: [
        'Support for 7+ languages',
        'Cultural context awareness',
        'Native expression usage',
        'Perfect grammar for each language'
      ],
      isNew: true
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Platform Intelligence',
      description: 'Smart content optimization that understands each platform\'s unique requirements and best practices.',
      highlights: [
        'Character limit enforcement',
        'Platform-specific engagement tips',
        'Optimal content length recommendations',
        'Real-time content validation'
      ],
      isNew: true
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center mb-4">
            <span className="bg-gradient-to-r from-purple-600 to-purple-700 text-white text-sm font-bold px-4 py-2 rounded-full">
              ✨ NEWLY ENHANCED
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Feature-rich snippet management
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to streamline your social media workflow in one powerful tool - now with advanced AI, multilingual support, and smart automation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              highlights={feature.highlights}
              isNew={feature.isNew}
            />
          ))}
        </div>

        {/* Feature Highlights Section */}
        <div className="mt-20 bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              🚀 What's New in SnippetNest
            </h3>
            <p className="text-lg text-gray-600">
              We've supercharged SnippetNest with cutting-edge features to make your content creation faster, smarter, and more effective.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-purple-100">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Multilingual AI</h4>
              <p className="text-gray-600 text-sm mb-3">Generate authentic content in Hindi, Spanish, French, German, Arabic, Chinese, and more with cultural context awareness.</p>
              <div className="flex flex-wrap gap-1">
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">Hindi</span>
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">Spanish</span>
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">French</span>
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">+4 more</span>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-purple-100">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Smart Platform Optimization</h4>
              <p className="text-gray-600 text-sm mb-3">Auto-optimized content for each platform with character limits, engagement tips, and best practices built-in.</p>
              <div className="space-y-1 text-xs text-gray-500">
                <div>• Twitter: 280 chars max, 260 recommended</div>
                <div>• Instagram: 2,200 chars, 200 optimal</div>
                <div>• LinkedIn: 3,000 chars, 600 ideal</div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-purple-100">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center mb-4">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">One-Click Publishing</h4>
              <p className="text-gray-600 text-sm mb-3">Copy your snippet and get redirected to the right platform with helpful tooltips guiding your posting process.</p>
              <div className="flex items-center text-xs text-purple-700 bg-purple-50 px-2 py-1 rounded">
                <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></span>
                Click to copy & paste workflow
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;