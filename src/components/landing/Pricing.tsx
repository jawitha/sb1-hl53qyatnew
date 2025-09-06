import React from 'react';
import { Check, Sparkles, Globe, Zap, Calendar, Settings } from 'lucide-react';
import Button from '../common/Button';
import Card from '../common/Card';
import { Link } from 'react-router-dom';

const Pricing: React.FC = () => {
  const features = [
    'Unlimited snippets',
    'Advanced AI generation with multilingual support',
    'Platform-specific optimization & character limits',
    'Smart scheduling with timezone detection',
    'One-click publishing with platform redirection',
    'Personalized preferences & themes',
    'Enhanced dashboard with filters & search',
    'Priority support',
    'Analytics dashboard'
  ];

  const newFeatures = [
    {
      icon: Globe,
      title: 'Multilingual AI',
      description: '7+ languages with cultural context'
    },
    {
      icon: Zap,
      title: 'Platform Intelligence',
      description: 'Auto character limits & optimization'
    },
    {
      icon: Calendar,
      title: 'Smart Publishing',
      description: 'One-click copy & platform redirect'
    },
    {
      icon: Settings,
      title: 'Personalization',
      description: 'Custom themes, language & preferences'
    }
  ];

  return (
    <section className="py-20 bg-gray-50" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center mb-4">
            <span className="bg-gradient-to-r from-purple-600 to-purple-700 text-white text-sm font-bold px-4 py-2 rounded-full">
              ✨ ENHANCED WITH NEW FEATURES
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Simple, powerful pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need for serious social media management in one plan - now with advanced AI, multilingual support, and smart automation
          </p>
        </div>

        {/* New Features Highlight */}
        <div className="mb-12 bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">🚀 What's New in Your Plan</h3>
            <p className="text-gray-600">All these enhanced features are included at no extra cost</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {newFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="bg-white rounded-xl p-4 shadow-sm border border-purple-100 text-center">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <IconComponent className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-1">{feature.title}</h4>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Single Pro Plan */}
        <div className="max-w-md mx-auto">
          <Card className="p-8 border-2 border-purple-500 ring-4 ring-purple-500 ring-opacity-20 relative overflow-hidden">
            {/* Popular badge */}
            <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-purple-600 to-purple-700 text-white text-center py-2">
              <div className="flex items-center justify-center">
                <Sparkles className="w-4 h-4 mr-2" />
                <span className="text-sm font-bold uppercase tracking-wider">Most Popular - Now Enhanced</span>
              </div>
            </div>
            
            <div className="pt-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Pro</h3>
                <div className="mb-4">
                  <span className="text-5xl font-bold text-gray-900">$9</span>
                  <span className="text-xl text-gray-500 ml-1">/month</span>
                </div>
                <p className="text-gray-600 text-lg">
                  Everything you need for serious social media management with advanced AI features.
                </p>
              </div>
              
              <ul className="mb-8 space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                      <Check className="w-3 h-3 text-green-600" />
                    </div>
                    <span className={`text-gray-700 font-medium ${
                      feature.includes('multilingual') || 
                      feature.includes('Platform-specific') || 
                      feature.includes('Smart scheduling') || 
                      feature.includes('One-click') || 
                      feature.includes('Personalized') || 
                      feature.includes('Enhanced dashboard') 
                        ? 'text-purple-700 font-semibold' : ''
                    }`}>
                      {feature}
                      {(feature.includes('multilingual') || 
                        feature.includes('Platform-specific') || 
                        feature.includes('Smart scheduling') || 
                        feature.includes('One-click') || 
                        feature.includes('Personalized') || 
                        feature.includes('Enhanced dashboard')) && (
                        <span className="ml-2 text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">NEW</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              
              <Link to="/signup" className="block">
                <Button 
                  fullWidth
                  size="lg"
                  className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Start Free Trial - Try All Features
                </Button>
              </Link>
              
              <div className="mt-6 text-center space-y-2">
                <p className="text-green-600 font-semibold flex items-center justify-center">
                  <Sparkles className="w-4 h-4 mr-2" />
                  7-day free trial — no credit card required
                </p>
                <p className="text-sm text-gray-500">
                  No commitment. Cancel anytime. All new features included.
                </p>
                
                {/* Legal Disclaimer */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-xs text-gray-500 leading-relaxed">
                    By subscribing, you agree to our{' '}
                    <Link 
                      to="/terms" 
                      className="text-purple-600 hover:text-purple-800 underline"
                    >
                      Terms & Conditions
                    </Link>
                    {' '}and{' '}
                    <Link 
                      to="/privacy" 
                      className="text-purple-600 hover:text-purple-800 underline"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
        
        {/* Trust indicators */}
        <div className="mt-12 text-center">
          <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8 text-sm text-gray-600">
            <div className="flex items-center">
              <Check className="w-4 h-4 text-green-500 mr-2" />
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center">
              <Check className="w-4 h-4 text-green-500 mr-2" />
              <span>No setup fees</span>
            </div>
            <div className="flex items-center">
              <Check className="w-4 h-4 text-green-500 mr-2" />
              <span>24/7 support</span>
            </div>
            <div className="flex items-center">
              <Check className="w-4 h-4 text-green-500 mr-2" />
              <span>All new features included</span>
            </div>
          </div>
        </div>

        {/* Feature comparison */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
          <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">What Makes SnippetNest Pro Special</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                Core Features
              </h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Unlimited snippet creation and storage</li>
                <li>• Advanced tagging and organization</li>
                <li>• Cross-platform content management</li>
                <li>• Export and backup capabilities</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                Enhanced AI Features <span className="ml-2 text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">NEW</span>
              </h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Multilingual content generation (7+ languages)</li>
                <li>• Platform-specific optimization and limits</li>
                <li>• Smart scheduling with timezone detection</li>
                <li>• One-click publishing workflow</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;