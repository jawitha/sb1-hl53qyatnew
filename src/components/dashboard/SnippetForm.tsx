import React, { useState, useEffect } from 'react';
import { PenLine, Sparkles, Calendar, X, Loader2, Globe, Info, AlertTriangle } from 'lucide-react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import toast from 'react-hot-toast';
import Button from '../common/Button';
import Input from '../common/Input';
import TextArea from '../common/TextArea';
import Select from '../common/Select';
import { createSnippet, updateSnippet, supabase } from '../../lib/supabase';
import { generateSnippet } from '../../lib/openRouter';
import type { Platform, Tone, Snippet, GeneratorParams, Language } from '../../types';
import { useAuth } from '../../contexts/AuthContext';

interface SnippetFormProps {
  onClose: () => void;
  onSave: (snippet: Snippet) => void;
  editingSnippet?: Snippet;
  initialScheduledDate?: Date;
}

type FormMode = 'manual' | 'ai';

const platforms = [
  { value: 'Instagram', label: 'Instagram' },
  { value: 'Twitter', label: 'Twitter' },
  { value: 'LinkedIn', label: 'LinkedIn' },
  { value: 'TikTok', label: 'TikTok' }
];

const tones = [
  { value: 'Professional', label: 'Professional' },
  { value: 'Casual', label: 'Casual' },
  { value: 'Humorous', label: 'Humorous' },
  { value: 'Inspirational', label: 'Inspirational' },
  { value: 'Educational', label: 'Educational' }
];

const languages = [
  { value: 'English', label: 'English' },
  { value: 'Spanish', label: 'Español (Spanish)' },
  { value: 'Hindi', label: 'हिन्दी (Hindi)' },
  { value: 'French', label: 'Français (French)' },
  { value: 'German', label: 'Deutsch (German)' },
  { value: 'Arabic', label: 'العربية (Arabic)' },
  { value: 'Chinese', label: '中文 (Chinese)' }
];

// Platform-specific character limits and best practices
const platformLimits = {
  'Twitter': { 
    max: 280, 
    recommended: 260, 
    description: 'Keep under 260 chars (allows space for hashtags + links)' 
  },
  'Instagram': { 
    max: 2200, 
    recommended: 200, 
    description: 'First 125 chars shown above fold — aim for 150–200' 
  },
  'LinkedIn': { 
    max: 3000, 
    recommended: 600, 
    description: 'Ideal snippet: 300–600 chars for readability' 
  },
  'TikTok': { 
    max: 150, 
    recommended: 150, 
    description: 'Max for captions; short, witty lines perform better' 
  }
};

const SnippetForm: React.FC<SnippetFormProps> = ({ 
  onClose, 
  onSave,
  editingSnippet,
  initialScheduledDate
}) => {
  const { user } = useAuth();
  const [mode, setMode] = useState<FormMode>('manual');
  
  // Form fields
  const [content, setContent] = useState('');
  const [platform, setPlatform] = useState<Platform>('Twitter');
  const [tone, setTone] = useState<Tone>('Professional');
  const [language, setLanguage] = useState<Language>('English');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [enableSchedule, setEnableSchedule] = useState(!!initialScheduledDate);
  const [scheduledAt, setScheduledAt] = useState<Date | null>(initialScheduledDate || null);
  
  // AI Generator fields
  const [goal, setGoal] = useState('');
  const [keywords, setKeywords] = useState<string[]>([]);
  const [keywordInput, setKeywordInput] = useState('');
  
  // States
  const [isLoading, setIsLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showLanguageSuggestion, setShowLanguageSuggestion] = useState(false);
  const [detectedLanguage, setDetectedLanguage] = useState<string>('');

  // Auto-detect browser language on first load
  useEffect(() => {
    const detectBrowserLanguage = () => {
      const browserLang = navigator.language.toLowerCase();
      let detectedLang = 'English';
      
      if (browserLang.startsWith('es')) detectedLang = 'Spanish';
      else if (browserLang.startsWith('hi')) detectedLang = 'Hindi';
      else if (browserLang.startsWith('fr')) detectedLang = 'French';
      else if (browserLang.startsWith('de')) detectedLang = 'German';
      else if (browserLang.startsWith('ar')) detectedLang = 'Arabic';
      else if (browserLang.startsWith('zh')) detectedLang = 'Chinese';
      
      if (detectedLang !== 'English') {
        setDetectedLanguage(detectedLang);
        setShowLanguageSuggestion(true);
      }
    };
    
    detectBrowserLanguage();
  }, []);

  // Load user's preferred language
  useEffect(() => {
    const loadPreferredLanguage = async () => {
      if (!user) return;
      
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('settings')
          .eq('id', user.id)
          .maybeSingle();
        
        if (!error && data?.settings?.preferredLanguage) {
          setLanguage(data.settings.preferredLanguage);
        }
      } catch (error) {
        console.error('Error loading preferred language:', error);
      }
    };
    
    loadPreferredLanguage();
  }, [user]);

  // Set form values if editing an existing snippet
  useEffect(() => {
    if (editingSnippet) {
      setContent(editingSnippet.content);
      setPlatform(editingSnippet.platform);
      setTone(editingSnippet.tone);
      setLanguage(editingSnippet.language || 'English');
      setTags(editingSnippet.tags);
      
      if (editingSnippet.scheduled_at) {
        setEnableSchedule(true);
        setScheduledAt(new Date(editingSnippet.scheduled_at));
      }
    }
  }, [editingSnippet]);

  // Set initial scheduled date if provided
  useEffect(() => {
    if (initialScheduledDate) {
      setEnableSchedule(true);
      setScheduledAt(initialScheduledDate);
    }
  }, [initialScheduledDate]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!content.trim()) {
      newErrors.content = 'Content is required';
    }
    
    if (enableSchedule && !scheduledAt) {
      newErrors.scheduledAt = 'Schedule date is required when scheduling is enabled';
    }
    
    if (enableSchedule && scheduledAt && scheduledAt <= new Date()) {
      newErrors.scheduledAt = 'Schedule date must be in the future';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleTagInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag();
    }
  };

  const addTag = () => {
    const trimmedTag = tagInput.trim().toLowerCase();
    if (trimmedTag && !tags.includes(trimmedTag) && tags.length < 10) {
      setTags([...tags, trimmedTag]);
    }
    setTagInput('');
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleKeywordInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addKeyword();
    }
  };

  const addKeyword = () => {
    const trimmedKeyword = keywordInput.trim().toLowerCase();
    if (trimmedKeyword && !keywords.includes(trimmedKeyword) && keywords.length < 10) {
      setKeywords([...keywords, trimmedKeyword]);
    }
    setKeywordInput('');
  };

  const removeKeyword = (keywordToRemove: string) => {
    setKeywords(keywords.filter(keyword => keyword !== keywordToRemove));
  };

  const savePreferredLanguage = async (selectedLanguage: string) => {
    if (!user) return;
    
    try {
      // Get existing settings
      const { data: existingData } = await supabase
        .from('profiles')
        .select('settings')
        .eq('id', user.id)
        .maybeSingle();
      
      const existingSettings = existingData?.settings || {};
      
      // Update with preferred language
      const updatedSettings = {
        ...existingSettings,
        preferredLanguage: selectedLanguage
      };
      
      await supabase
        .from('profiles')
        .upsert({
          id: user.id,
          settings: updatedSettings,
          updated_at: new Date().toISOString()
        });
    } catch (error) {
      console.error('Error saving preferred language:', error);
    }
  };

  const handleLanguageChange = (newLanguage: string) => {
    setLanguage(newLanguage as Language);
    savePreferredLanguage(newLanguage);
    setShowLanguageSuggestion(false);
  };

  const handleUseSuggestedLanguage = () => {
    handleLanguageChange(detectedLanguage);
    toast.success(`Language set to ${detectedLanguage}`);
  };

  const handleGenerateSnippet = async () => {
    if (!goal.trim()) {
      setErrors({ goal: 'Please enter a goal for your snippet' });
      return;
    }
    
    setErrors({});
    setIsGenerating(true);
    
    try {
      const params: GeneratorParams = {
        goal,
        platform,
        tone,
        keywords, // Now optional - can be empty array
        language
      };
      
      const generatedContent = await generateSnippet(params);
      setContent(generatedContent);
      setMode('manual');
      
      // Save the language preference when generating
      await savePreferredLanguage(language);
      
      toast.success(`Snippet generated successfully in ${language}! You can now edit and save it.`);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to generate snippet. Please try again.';
      toast.error(errorMessage);
      console.error('Generation error:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    try {
      // Add tag if there's text in the input
      const finalTags = [...tags];
      if (tagInput.trim()) {
        const trimmedTag = tagInput.trim().toLowerCase();
        if (!finalTags.includes(trimmedTag)) {
          finalTags.push(trimmedTag);
        }
      }
      
      if (!user) {
        throw new Error('User not authenticated');
      }
      
      const snippetData = {
        user_id: user.id,
        content: content.trim(),
        platform,
        tone,
        language,
        tags: finalTags,
        scheduled_at: enableSchedule && scheduledAt ? scheduledAt.toISOString() : null
      };
      
      let result;
      
      if (editingSnippet) {
        result = await updateSnippet({
          id: editingSnippet.id,
          ...snippetData
        });
      } else {
        result = await createSnippet(snippetData);
      }
      
      if (result.error) {
        throw result.error;
      }
      
      if (result.data) {
        onSave(result.data);
        toast.success(editingSnippet ? 'Snippet updated successfully!' : 'Snippet created successfully!');
        onClose();
      }
    } catch (error) {
      console.error('Save error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to save snippet. Please try again.';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const characterCount = content.length;
  const platformLimit = platformLimits[platform];
  const isOverLimit = characterCount > platformLimit.max;
  const isOverRecommended = characterCount > platformLimit.recommended;

  return (
    <div className="bg-white rounded-lg shadow-lg max-w-2xl mx-auto max-h-[90vh] overflow-y-auto">
      <div className="flex items-center justify-between p-5 border-b sticky top-0 bg-white z-10">
        <h2 className="text-xl font-bold text-gray-800">
          {editingSnippet ? 'Edit Snippet' : 'Create New Snippet'}
        </h2>
        <button 
          className="text-gray-500 hover:text-gray-700 transition-colors"
          onClick={onClose}
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      
      {/* Language Suggestion Banner */}
      {showLanguageSuggestion && detectedLanguage && (
        <div className="mx-5 mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Globe className="w-5 h-5 text-blue-600" />
              <span className="text-sm text-blue-800">
                We detected your preferred language as <strong>{detectedLanguage}</strong>. Use it?
              </span>
            </div>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleUseSuggestedLanguage}
                className="text-blue-600 border-blue-300 hover:bg-blue-100"
              >
                Yes, use {detectedLanguage}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowLanguageSuggestion(false)}
                className="text-gray-500"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
      
      {/* Tab Navigation */}
      <div className="flex border-b sticky top-[73px] bg-white z-10">
        <button
          className={`flex items-center px-4 py-3 font-medium transition-colors ${
            mode === 'manual' 
              ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50' 
              : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
          }`}
          onClick={() => setMode('manual')}
        >
          <PenLine className="w-4 h-4 mr-2" />
          Manual Entry
        </button>
        <button
          className={`flex items-center px-4 py-3 font-medium transition-colors ${
            mode === 'ai' 
              ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50' 
              : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
          }`}
          onClick={() => setMode('ai')}
          disabled={isLoading}
        >
          <Sparkles className="w-4 h-4 mr-2" />
          AI Generator
        </button>
      </div>
      
      <form onSubmit={handleSubmit} className="p-5">
        {mode === 'manual' ? (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Content
              </label>
              <TextArea
                placeholder="Write your snippet here..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={5}
                error={errors.content}
                disabled={isLoading}
              />
              <div className="flex justify-between items-center mt-1">
                <div className="flex items-center space-x-2">
                  <span className={`text-xs font-medium ${
                    isOverLimit ? 'text-red-600' : 
                    isOverRecommended ? 'text-yellow-600' : 
                    'text-gray-500'
                  }`}>
                    {characterCount} / {platformLimit.max} characters
                  </span>
                  {isOverLimit && (
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                  )}
                </div>
                <div className="group relative">
                  <Info className="w-4 h-4 text-gray-400 cursor-help" />
                  <div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-10">
                    {platformLimit.description}
                    <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                  </div>
                </div>
              </div>
              {isOverRecommended && (
                <div className={`mt-2 p-2 rounded-lg text-xs ${
                  isOverLimit ? 'bg-red-50 text-red-700' : 'bg-yellow-50 text-yellow-700'
                }`}>
                  {isOverLimit ? (
                    <>⚠️ Content exceeds {platform} character limit ({platformLimit.max} chars)</>
                  ) : (
                    <>💡 Consider shortening for better {platform} engagement (recommended: {platformLimit.recommended} chars)</>
                  )}
                </div>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Platform"
                options={platforms}
                value={platform}
                onChange={(e) => setPlatform(e.target.value as Platform)}
                disabled={isLoading}
              />
              
              <Select
                label="Tone"
                options={tones}
                value={tone}
                onChange={(e) => setTone(e.target.value as Tone)}
                disabled={isLoading}
              />
            </div>

            {/* Language Selector */}
            <div className="mb-4">
              <div className="flex items-center space-x-2 mb-1">
                <Globe className="w-4 h-4 text-gray-500" />
                <label className="text-sm font-medium text-gray-700">
                  Language
                </label>
                <div className="group relative">
                  <div className="w-4 h-4 rounded-full bg-gray-300 text-gray-600 text-xs flex items-center justify-center cursor-help">
                    ?
                  </div>
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-10">
                    Choose the language your snippet should be written in
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                  </div>
                </div>
              </div>
              <Select
                options={languages}
                value={language}
                onChange={(e) => handleLanguageChange(e.target.value)}
                disabled={isLoading}
                className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200 focus:border-purple-500"
              />
            </div>
            
            {/* Platform-specific character limit info */}
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center space-x-2 mb-2">
                <Info className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-800">{platform} Content Guidelines</span>
              </div>
              <div className="text-xs text-blue-700 space-y-1">
                <div>• Max characters: {platformLimit.max}</div>
                <div>• Recommended: {platformLimit.recommended} characters</div>
                <div>• {platformLimit.description}</div>
              </div>
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tags {tags.length > 0 && <span className="text-gray-500">({tags.length}/10)</span>}
              </label>
              <div className="flex flex-wrap gap-2 mb-2">
                {tags.map((tag, index) => (
                  <div 
                    key={index}
                    className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-sm flex items-center"
                  >
                    #{tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="ml-1 text-purple-600 hover:text-purple-800 transition-colors"
                      disabled={isLoading}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
              <Input
                placeholder="Add tags (comma or enter to separate)"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleTagInputKeyDown}
                onBlur={addTag}
                disabled={isLoading || tags.length >= 10}
              />
            </div>
            
            <div className="mb-4">
              <div className="flex items-center mb-2">
                <input
                  type="checkbox"
                  id="enableSchedule"
                  checked={enableSchedule}
                  onChange={(e) => setEnableSchedule(e.target.checked)}
                  className="mr-2 h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                  disabled={isLoading}
                />
                <label htmlFor="enableSchedule" className="text-sm font-medium text-gray-700">
                  Schedule this snippet
                </label>
              </div>
              
              {enableSchedule && (
                <div className="flex items-center">
                  <Calendar className="text-gray-500 mr-2" size={16} />
                  <DatePicker
                    selected={scheduledAt}
                    onChange={(date) => setScheduledAt(date)}
                    showTimeSelect
                    timeFormat="HH:mm"
                    timeIntervals={15}
                    dateFormat="MMMM d, yyyy h:mm aa"
                    placeholderText="Select date and time"
                    minDate={new Date()}
                    className={`px-3 py-2 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 w-full ${
                      errors.scheduledAt ? 'border-red-500' : ''
                    }`}
                    disabled={isLoading}
                  />
                </div>
              )}
              
              {errors.scheduledAt && (
                <p className="mt-1 text-sm text-red-600">{errors.scheduledAt}</p>
              )}
            </div>
          </>
        ) : (
          <div className="space-y-4">
            <TextArea
              label="What's your content goal?"
              placeholder="e.g., Promote our new product, Share industry insights, Inspire my audience..."
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              rows={3}
              error={errors.goal}
              disabled={isGenerating}
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Platform"
                options={platforms}
                value={platform}
                onChange={(e) => setPlatform(e.target.value as Platform)}
                disabled={isGenerating}
              />
              
              <Select
                label="Tone"
                options={tones}
                value={tone}
                onChange={(e) => setTone(e.target.value as Tone)}
                disabled={isGenerating}
              />
            </div>

            {/* Language Selector */}
            <div className="relative">
              <div className="flex items-center space-x-2 mb-1">
                <Globe className="w-4 h-4 text-gray-500" />
                <label className="text-sm font-medium text-gray-700">
                  Language
                </label>
                <div className="group relative">
                  <div className="w-4 h-4 rounded-full bg-gray-300 text-gray-600 text-xs flex items-center justify-center cursor-help">
                    ?
                  </div>
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-10">
                    Choose the language your snippet should be written in
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                  </div>
                </div>
              </div>
              <Select
                options={languages}
                value={language}
                onChange={(e) => handleLanguageChange(e.target.value)}
                disabled={isGenerating}
                className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200 focus:border-purple-500"
              />
            </div>
            
            <div className="mb-4">
              <div className="flex items-center space-x-2 mb-1">
                <label className="text-sm font-medium text-gray-700">
                  Keywords {keywords.length > 0 && <span className="text-gray-500">({keywords.length}/10)</span>}
                </label>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">Optional</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-2">
                {keywords.map((keyword, index) => (
                  <div 
                    key={index}
                    className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-sm flex items-center"
                  >
                    {keyword}
                    <button
                      type="button"
                      onClick={() => removeKeyword(keyword)}
                      className="ml-1 text-yellow-600 hover:text-yellow-800 transition-colors"
                      disabled={isGenerating}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
              <Input
                placeholder="Add keywords (comma or enter to separate) - Optional"
                value={keywordInput}
                onChange={(e) => setKeywordInput(e.target.value)}
                onKeyDown={handleKeywordInputKeyDown}
                onBlur={addKeyword}
                disabled={isGenerating || keywords.length >= 10}
              />
            </div>
            
            <Button
              type="button"
              onClick={handleGenerateSnippet}
              fullWidth
              isLoading={isGenerating}
              disabled={isGenerating || !goal.trim()}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating in {language}...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate Snippet in {language}
                </>
              )}
            </Button>
            
            {content && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-sm font-medium text-gray-700">Generated Snippet ({language}):</h3>
                  <div className="flex items-center space-x-2">
                    <span className={`text-xs font-medium ${
                      content.length > platformLimit.max ? 'text-red-600' : 
                      content.length > platformLimit.recommended ? 'text-yellow-600' : 
                      'text-gray-500'
                    }`}>
                      {content.length} / {platformLimit.max} chars
                    </span>
                    {content.length > platformLimit.max && (
                      <AlertTriangle className="w-4 h-4 text-red-500" />
                    )}
                  </div>
                </div>
                <p className="text-gray-800 whitespace-pre-wrap">{content}</p>
                
                {content.length > platformLimit.recommended && (
                  <div className={`mt-2 p-2 rounded text-xs ${
                    content.length > platformLimit.max ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {content.length > platformLimit.max ? (
                      <>⚠️ Content exceeds {platform} character limit</>
                    ) : (
                      <>💡 Consider shortening for better {platform} engagement</>
                    )}
                  </div>
                )}
                
                <div className="mt-3 flex justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setMode('manual')}
                  >
                    Edit Snippet
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
        
        <div className="mt-6 flex justify-end space-x-3 border-t pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isLoading || isGenerating}
          >
            Cancel
          </Button>
          
          <Button
            type="submit"
            isLoading={isLoading}
            disabled={isLoading || isGenerating || (mode === 'ai' && !content)}
          >
            {editingSnippet ? 'Update Snippet' : 'Save Snippet'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default SnippetForm;