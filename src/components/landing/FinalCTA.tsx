import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Zap, Globe, Calendar, Settings } from 'lucide-react';
import Button from '../common/Button';

const FinalCTA: React.FC = () => {
  return (
    <section className="relative py-20 bg-gradient-to-br from-purple-700 via-purple-600 to-purple-800 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC40Ij48cGF0aCBkPSJNMzYgMzRjMC0yLjIgMS44LTQgNC00czQgMS44IDQgNC0xLjggNC00IDQtNC0xLjgtNC00bTAtMTZjMC0yLjIgMS44LTQgNC00czQgMS44IDQgNC0xLjggNC00IDQtNC0xLjgtNC00bTE2IDE2YzAtMi4yIDEuOC00IDQtNHM0IDEuOCA0IDQtMS44IDQtNCA0LTQtMS44LTQtNG0tMTYgMTZjMC0yLjIgMS44LTQgNC00czQgMS44IDQgNC0xLjggNC00IDQtNC0xLjgtNC00bTE2IDBjMC0yLjIgMS44LTQgNC00czQgMS44IDQgNC0xLjggNC00IDQtNC0xLjgtNC00bTAtMTZjMC0yLjIgMS44LTQgNC00czQgMS44IDQgNC0xLjggNC00IDQtNC0xLjgtNC00TTIwIDE4YzAtMi4yIDEuOC00IDQtNHM0IDEuOCA0IDQtMS44IDQtNCA0LTQtMS44LTQtNG0wIDE2YzAtMi4yIDEuOC00IDQtNHM0IDEuOCA0IDQtMS44IDQtNCA0LTQtMS44LTQtNG0wIDE2YzAtMi4yIDEuOC00IDQtNHM0IDEuOCA0IDQtMS44IDQtNCA0LTQtMS44LTQtNE00IDE4YzAtMi4yIDEuOC00IDQtNHM0IDEuOCA0IDQtMS44IDQtNCA0LTQtMS44LTQtNG0wIDE2YzAtMi4yIDEuOC00IDQtNHM0IDEuOCA0IDQtMS44IDQtNCA0LTQtMS44LTQtNG0wIDE2YzAtMi4yIDEuOC00IDQtNHM0IDEuOCA0IDQtMS44IDQtNCA0LTQtMS44LTQtNHoiPjwvcGF0aD48L2c+PC9nPjwvc3ZnPg==')]"></div>
      </div>

      {/* Floating elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-400 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-16 h-16 bg-white rounded-full opacity-10 animate-bounce"></div>
      <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-purple-300 rounded-full opacity-30 animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* New Features Badge */}
        <div className="mb-6 inline-flex items-center justify-center">
          <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-purple-900 text-sm font-bold px-4 py-2 rounded-full">
            🚀 NEWLY ENHANCED WITH ADVANCED FEATURES
          </div>
        </div>

        {/* Icon */}
        <div className="mb-6 inline-flex items-center justify-center">
          <div className="p-4 bg-yellow-400 rounded-full">
            <Zap className="w-8 h-8 text-purple-800" />
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Ready to Level Up Your
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-yellow-500">
            Content Game?
          </span>
        </h2>
        
        {/* Subheading */}
        <p className="text-xl md:text-2xl text-purple-100 mb-8 max-w-4xl mx-auto leading-relaxed">
          Start creating multilingual, platform-optimized content with AI assistance, smart scheduling, and one-click publishing — all powered by our enhanced features.
        </p>

        {/* Feature highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <Globe className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white mb-2">Multilingual AI</h3>
            <p className="text-purple-200 text-sm">Generate authentic content in 7+ languages with cultural context awareness</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <Zap className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white mb-2">Smart Optimization</h3>
            <p className="text-purple-200 text-sm">Platform-specific character limits and engagement optimization built-in</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <Calendar className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white mb-2">One-Click Publishing</h3>
            <p className="text-purple-200 text-sm">Copy snippet and get redirected to your platform with helpful guidance</p>
          </div>
        </div>
        
        {/* CTA Button */}
        <div className="mb-8">
          <Link to="/signup">
            <Button 
              size="lg"
              className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-purple-900 font-bold text-lg px-8 py-4 transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-yellow-400/25 group"
            >
              <span className="flex items-center">
                Start Your Free Trial - Try All New Features
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </span>
            </Button>
          </Link>
        </div>
        
        {/* Trust indicators */}
        <div className="flex flex-col md:flex-row items-center justify-center space-y-2 md:space-y-0 md:space-x-6 text-purple-200">
          <div className="flex items-center">
            <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
            <span className="text-sm font-medium">7-day free trial</span>
          </div>
          <div className="hidden md:block w-1 h-1 bg-purple-300 rounded-full"></div>
          <div className="flex items-center">
            <span className="text-sm font-medium">No credit card required</span>
          </div>
          <div className="hidden md:block w-1 h-1 bg-purple-300 rounded-full"></div>
          <div className="flex items-center">
            <span className="text-sm font-medium">All features included</span>
          </div>
          <div className="hidden md:block w-1 h-1 bg-purple-300 rounded-full"></div>
          <div className="flex items-center">
            <span className="text-sm font-medium">Cancel anytime</span>
          </div>
        </div>
        
        {/* Additional social proof */}
        <div className="mt-8 pt-8 border-t border-purple-500 border-opacity-30">
          <p className="text-purple-200 text-sm">
            Join <span className="font-bold text-yellow-400">1,000+</span> creators who've transformed their social media workflow with our enhanced AI-powered platform
          </p>
          
          {/* New features callout */}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <div className="flex items-center bg-gradient-to-r from-blue-500/20 to-blue-600/20 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-medium text-blue-200 border border-blue-400/30">
              <Globe className="w-3 h-3 mr-1" />
              Multilingual Support
            </div>
            <div className="flex items-center bg-gradient-to-r from-green-500/20 to-green-600/20 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-medium text-green-200 border border-green-400/30">
              <Zap className="w-3 h-3 mr-1" />
              Platform Optimization
            </div>
            <div className="flex items-center bg-gradient-to-r from-purple-500/20 to-purple-600/20 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-medium text-purple-200 border border-purple-400/30">
              <Calendar className="w-3 h-3 mr-1" />
              Smart Scheduling
            </div>
            <div className="flex items-center bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-medium text-yellow-200 border border-yellow-400/30">
              <Settings className="w-3 h-3 mr-1" />
              Personalization
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;