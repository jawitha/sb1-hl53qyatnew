import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Feather, Globe, Zap, Calendar } from 'lucide-react';
import Button from '../common/Button';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-purple-700 via-purple-600 to-purple-800 text-white">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 text-white">
              <Feather className="w-8 h-8" />
              <span className="text-xl font-bold">SnippetNest</span>
            </Link>
            
            {/* Navigation Links */}
            <div className="flex items-center space-x-4">
              <Link 
                to="/login"
                className="text-white hover:text-purple-200 transition-colors"
              >
                Log in
              </Link>
              <Link to="/signup">
                <Button 
                  variant="secondary" 
                  size="sm"
                  className="font-medium"
                >
                  Sign up
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Background pattern */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC40Ij48cGF0aCBkPSJNMzYgMzRjMC0yLjIgMS44LTQgNC00czQgMS44IDQgNC0xLjggNC00IDQtNC0xLjgtNC00bTAtMTZjMC0yLjIgMS44LTQgNC00czQgMS44IDQgNC0xLjggNC00IDQtNC0xLjgtNC00bTE2IDE2YzAtMi4yIDEuOC00IDQtNHM0IDEuOCA0IDQtMS44IDQtNCA0LTQtMS44LTQtNG0tMTYgMTZjMC0yLjIgMS44LTQgNC00czQgMS44IDQgNC0xLjggNC00IDQtNC0xLjgtNC00bTE2IDBjMC0yLjIgMS44LTQgNC00czQgMS44IDQgNC0xLjggNC00IDQtNC0xLjgtNC00bTAtMTZjMC0yLjIgMS44LTQgNC00czQgMS44IDQgNC0xLjggNC00IDQtNC0xLjgtNC00TTIwIDE4YzAtMi4yIDEuOC00IDQtNHM0IDEuOCA0IDQtMS44IDQtNCA0LTQtMS44LTQtNG0wIDE2YzAtMi4yIDEuOC00IDQtNHM0IDEuOCA0IDQtMS44IDQtNCA0LTQtMS44LTQtNG0wIDE2YzAtMi4yIDEuOC00IDQtNHM0IDEuOCA0IDQtMS44IDQtNCA0LTQtMS44LTQtNE00IDE4YzAtMi4yIDEuOC00IDQtNHM0IDEuOCA0IDQtMS44IDQtNCA0LTQtMS44LTQtNG0wIDE2YzAtMi4yIDEuOC00IDQtNHM0IDEuOCA0IDQtMS44IDQtNCA0LTQtMS44LTQtNG0wIDE2YzAtMi4yIDEuOC00IDQtNHM0IDEuOCA0IDQtMS44IDQtNCA0LTQtMS44LTQtNHoiPjwvcGF0aD48L2c+PC9nPjwvc3ZnPg==')]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-6 inline-flex items-center justify-center">
            <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-purple-900 text-sm font-bold px-4 py-2 rounded-full mr-3">
              ✨ NEWLY ENHANCED
            </div>
            <span className="text-yellow-400 font-bold flex items-center">
              <Sparkles className="w-5 h-5 mr-2" />
              AI-Powered Multilingual Snippets
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Save. Generate. Schedule.
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-yellow-500">
              Social Snippets, Smarter.
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-purple-100 max-w-3xl mx-auto leading-relaxed">
            Supercharge your content with AI-powered snippet tools. Create multilingual content, optimize for each platform, and schedule with smart automation - all in one place.
          </p>

          {/* Feature highlights */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-medium">
              <Globe className="w-4 h-4 mr-2" />
              7+ Languages
            </div>
            <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-medium">
              <Zap className="w-4 h-4 mr-2" />
              Platform-Optimized
            </div>
            <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-medium">
              <Calendar className="w-4 h-4 mr-2" />
              One-Click Publishing
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/signup">
              <Button 
                variant="secondary" 
                size="lg"
                className="font-bold transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Start Free - Try New Features
              </Button>
            </Link>
            <Link to="/login">
              <Button 
                variant="outline" 
                size="lg"
                className="font-medium border-2 border-white/30 text-white hover:bg-white/10 backdrop-blur-sm"
              >
                Sign In
              </Button>
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-8 flex flex-col md:flex-row items-center justify-center space-y-2 md:space-y-0 md:space-x-6 text-purple-200 text-sm">
            <div className="flex items-center">
              <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
              <span>7-day free trial</span>
            </div>
            <div className="hidden md:block w-1 h-1 bg-purple-300 rounded-full"></div>
            <div>No credit card required</div>
            <div className="hidden md:block w-1 h-1 bg-purple-300 rounded-full"></div>
            <div>All new features included</div>
          </div>
        </div>
      </div>
      
      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" fill="none" preserveAspectRatio="none">
          <path d="M0,0 C480,100 960,100 1440,0 L1440,120 L0,120 Z" fill="white" />
        </svg>
      </div>
    </div>
  );
};

export default Hero;