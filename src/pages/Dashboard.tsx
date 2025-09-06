import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { FileText, Calendar as CalendarIcon, Sparkles, Plus, Search, Filter } from 'lucide-react';
import { motion } from 'framer-motion';
import DashboardLayout from '../components/dashboard/DashboardLayout';
import EnhancedStatsCards from '../components/dashboard/EnhancedStatsCards';
import FilterBar from '../components/dashboard/FilterBar';
import SnippetCard from '../components/dashboard/SnippetCard';
import SnippetForm from '../components/dashboard/SnippetForm';
import CalendarView from '../components/calendar/CalendarView';
import UserSettings from '../components/settings/UserSettings';
import Button from '../components/common/Button';
import Input from '../common/Input';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { getSnippets, deleteSnippet } from '../lib/supabase';
import type { Snippet, FilterState } from '../types';
import toast from 'react-hot-toast';

const DashboardHome: React.FC = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showSnippetForm, setShowSnippetForm] = useState(false);
  const [editingSnippet, setEditingSnippet] = useState<Snippet | undefined>();
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    platform: 'All',
    tone: 'All',
    tag: 'All',
    language: 'All'
  });

  const fetchSnippets = async () => {
    if (!user) return;
    
    try {
      setIsLoading(true);
      const { data, error } = await getSnippets(user.id);
      if (error) throw error;
      setSnippets(data || []);
    } catch (error) {
      console.error('Error fetching snippets:', error);
      toast.error(t('error.failedToLoad') + ' snippets');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSnippets();
  }, [user]);

  const handleFilterChange = (field: keyof FilterState, value: string) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const clearFilters = () => {
    setFilters({
      platform: 'All',
      tone: 'All',
      tag: 'All',
      language: 'All'
    });
    setSearchQuery('');
  };

  const handleEdit = (snippet: Snippet) => {
    setEditingSnippet(snippet);
    setShowSnippetForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this snippet?')) {
      return;
    }

    try {
      const { error } = await deleteSnippet(id);
      if (error) throw error;
      
      setSnippets(prev => prev.filter(snippet => snippet.id !== id));
      toast.success(t('message.snippetDeleted'));
    } catch (error) {
      console.error('Error deleting snippet:', error);
      toast.error(t('error.failedToDelete') + ' snippet');
    }
  };

  const handleSave = (snippet: Snippet) => {
    if (editingSnippet) {
      setSnippets(prev => prev.map(s => s.id === snippet.id ? snippet : s));
      toast.success(t('message.snippetUpdated'));
    } else {
      setSnippets(prev => [snippet, ...prev]);
      toast.success(t('message.snippetCreated'));
    }
    setShowSnippetForm(false);
    setEditingSnippet(undefined);
  };

  const filteredSnippets = snippets.filter(snippet => {
    const platformMatch = filters.platform === 'All' || snippet.platform === filters.platform;
    const toneMatch = filters.tone === 'All' || snippet.tone === filters.tone;
    const languageMatch = filters.language === 'All' || snippet.language === filters.language;
    const tagMatch = filters.tag === 'All' || snippet.tags.includes(filters.tag);
    const searchMatch = searchQuery === '' || 
      snippet.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      snippet.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return platformMatch && toneMatch && languageMatch && tagMatch && searchMatch;
  });

  const availableTags = Array.from(
    new Set(snippets.flatMap(snippet => snippet.tags))
  );

  const hasActiveFilters = filters.platform !== 'All' || filters.tone !== 'All' || filters.tag !== 'All' || filters.language !== 'All' || searchQuery !== '';

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 dark:border-purple-400"></div>
          <span className="ml-2 text-gray-600 dark:text-gray-300">{t('message.loadingSnippets')}</span>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8"
      >
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent">
            {t('dashboard.title')}
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">{t('dashboard.subtitle')}</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            onClick={() => navigate('/dashboard/calendar')}
            className="flex items-center bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            <CalendarIcon className="w-4 h-4 mr-2" />
            {t('dashboard.calendarView')}
          </Button>
          <Button
            onClick={() => setShowSnippetForm(true)}
            className="flex items-center bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            <Plus className="w-4 h-4 mr-2" />
            {t('dashboard.createSnippet')}
          </Button>
        </div>
      </motion.div>

      {/* Enhanced Stats Cards */}
      <EnhancedStatsCards />

      {/* Search and Filter Section */}
      {snippets.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4 mb-8"
        >
          {/* Search Bar */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-5 h-5" />
                <input
                  type="text"
                  placeholder={t('dashboard.search')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 dark:text-gray-100"
                />
              </div>
              
              <Button
                variant={showFilters ? "primary" : "outline"}
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center lg:w-auto dark:border-gray-600 dark:text-gray-300"
              >
                <Filter className="w-4 h-4 mr-2" />
                {t('dashboard.filters')}
                {hasActiveFilters && (
                  <span className="ml-2 bg-purple-200 dark:bg-purple-800 text-purple-800 dark:text-purple-200 text-xs px-2 py-0.5 rounded-full">
                    {Object.values(filters).filter(v => v !== 'All').length + (searchQuery ? 1 : 0)}
                  </span>
                )}
              </Button>
            </div>
          </div>
          
          {/* Filter Bar */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <FilterBar
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearFilters={clearFilters}
                availableTags={availableTags}
              />
            </motion.div>
          )}
        </motion.div>
      )}

      {/* Empty State */}
      {snippets.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-16"
        >
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 p-12 max-w-md mx-auto">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-3">{t('dashboard.noSnippets')}</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              {t('dashboard.noSnippetsDesc')}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                onClick={() => setShowSnippetForm(true)}
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
              >
                <Plus className="w-5 h-5 mr-2" />
                {t('dashboard.createFirst')}
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate('/dashboard/calendar')}
                size="lg"
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <CalendarIcon className="w-5 h-5 mr-2" />
                {t('dashboard.calendarView')}
              </Button>
            </div>
          </div>
        </motion.div>
      ) : (
        <>
          {/* Results Header */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-between items-center mb-6"
          >
            <div className="flex items-center space-x-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                {filteredSnippets.length === snippets.length 
                  ? `${t('dashboard.totalSnippets')} (${snippets.length})`
                  : `${filteredSnippets.length} of ${snippets.length} snippets`
                }
              </h2>
              {searchQuery && (
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  for "{searchQuery}"
                </span>
              )}
            </div>
            
            {filteredSnippets.length > 0 && (
              <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                <span>Quick view:</span>
                <button
                  onClick={() => {
                    const scheduled = filteredSnippets.filter(s => s.scheduled_at);
                    if (scheduled.length > 0) {
                      navigate('/dashboard/calendar');
                    } else {
                      toast.info('No scheduled snippets found');
                    }
                  }}
                  className="text-purple-600 dark:text-purple-400 hover:text-purple-800 dark:hover:text-purple-300 font-medium"
                >
                  {filteredSnippets.filter(s => s.scheduled_at).length} {t('dashboard.scheduled')}
                </button>
              </div>
            )}
          </motion.div>

          {/* Snippets Grid */}
          {filteredSnippets.length > 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6"
            >
              {filteredSnippets.map((snippet, index) => (
                <motion.div
                  key={snippet.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <SnippetCard
                    snippet={snippet}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            /* No Results */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 p-12 max-w-md mx-auto">
                <FileText className="w-16 h-16 text-gray-400 dark:text-gray-500 mx-auto mb-6" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">
                  {t('dashboard.noResults')}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-8">
                  {t('dashboard.noResultsDesc')}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button
                    variant="outline"
                    onClick={clearFilters}
                    className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    {t('dashboard.clearFilters')}
                  </Button>
                  <Button
                    onClick={() => setShowSnippetForm(true)}
                    className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    {t('dashboard.createSnippet')}
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </>
      )}

      {/* Add/Edit Snippet Modal */}
      {showSnippetForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-4xl"
          >
            <SnippetForm
              onClose={() => {
                setShowSnippetForm(false);
                setEditingSnippet(undefined);
              }}
              onSave={handleSave}
              editingSnippet={editingSnippet}
            />
          </motion.div>
        </div>
      )}
    </DashboardLayout>
  );
};

const CreateSnippetPage: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [snippets, setSnippets] = useState<Snippet[]>([]);

  const handleSave = (snippet: Snippet) => {
    setSnippets(prev => [snippet, ...prev]);
    toast.success(t('message.snippetCreated'));
    navigate('/dashboard');
  };

  const handleClose = () => {
    navigate('/dashboard');
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent mb-2">
            {t('form.createSnippet')}
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Create engaging content for your social media platforms with AI assistance
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <SnippetForm
            onClose={handleClose}
            onSave={handleSave}
          />
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

const CalendarPage: React.FC = () => {
  return (
    <DashboardLayout>
      <CalendarView />
    </DashboardLayout>
  );
};

const SettingsPage: React.FC = () => {
  return (
    <DashboardLayout>
      <UserSettings />
    </DashboardLayout>
  );
};

const Dashboard: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<DashboardHome />} />
      <Route path="/new" element={<CreateSnippetPage />} />
      <Route path="/calendar" element={<CalendarPage />} />
      <Route path="/settings" element={<SettingsPage />} />
    </Routes>
  );
};

export default Dashboard;