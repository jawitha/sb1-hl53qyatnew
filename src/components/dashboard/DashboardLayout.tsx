import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  PlusCircle, 
  Calendar, 
  Settings, 
  User,
  LogOut,
  Feather
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { signOut, supabase } from '../../lib/supabase';
import { toast } from 'react-hot-toast';

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon, label, active, onClick }) => (
  <motion.button
    whileHover={{ scale: 1.02, x: 4 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className={`
      w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group
      ${active 
        ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-lg shadow-purple-500/25' 
        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-100'
      }
    `}
  >
    <div className={`transition-colors duration-200 ${active ? 'text-white' : 'text-gray-500 dark:text-gray-400 group-hover:text-purple-600 dark:group-hover:text-purple-400'}`}>
      {icon}
    </div>
    <span className="font-medium">{label}</span>
    {active && (
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="ml-auto w-2 h-2 bg-white rounded-full"
      />
    )}
  </motion.button>
);

const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { t } = useLanguage();
  const [displayName, setDisplayName] = useState<string>('');
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  
  const handleSignOut = async () => {
    try {
      const result = await signOut();
      if (result.success) {
        toast.success('Successfully signed out');
      }
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
      // Even if there's an error, navigate to login since user intent is to log out
      navigate('/login');
    }
  };

  const currentPath = location.pathname;

  // Fetch user's display name
  useEffect(() => {
    const fetchDisplayName = async () => {
      if (!user) return;
      
      try {
        setIsLoadingProfile(true);
        
        const userDisplayName = user.user_metadata?.display_name;
        if (userDisplayName) {
          setDisplayName(userDisplayName);
          setIsLoadingProfile(false);
          return;
        }
        
        const { data: profileData, error } = await supabase
          .from('profiles')
          .select('display_name')
          .eq('id', user.id)
          .maybeSingle();
        
        if (!error && profileData?.display_name) {
          setDisplayName(profileData.display_name);
        } else {
          setDisplayName(user.email?.split('@')[0] || 'User');
        }
      } catch (error) {
        console.error('Error fetching display name:', error);
        setDisplayName(user.email?.split('@')[0] || 'User');
      } finally {
        setIsLoadingProfile(false);
      }
    };

    fetchDisplayName();
  }, [user]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="w-72 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-r border-gray-200/50 dark:border-gray-700/50 p-6 flex flex-col shadow-xl"
      >
        {/* Logo */}
        <motion.div 
          className="flex items-center space-x-3 mb-10 px-2"
          whileHover={{ scale: 1.02 }}
        >
          <div className="p-2 bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl shadow-lg">
            <Feather className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-purple-700 bg-clip-text text-transparent">
              SnippetNest
            </span>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Content Manager</p>
          </div>
        </motion.div>

        {/* Navigation */}
        <nav className="space-y-2 flex-1">
          <SidebarItem
            icon={<LayoutDashboard className="w-5 h-5" />}
            label={t('nav.dashboard')}
            active={currentPath === '/dashboard' || currentPath === '/dashboard/'}
            onClick={() => navigate('/dashboard')}
          />
          <SidebarItem
            icon={<PlusCircle className="w-5 h-5" />}
            label={t('nav.create')}
            active={currentPath === '/dashboard/new'}
            onClick={() => navigate('/dashboard/new')}
          />
          <SidebarItem
            icon={<Calendar className="w-5 h-5" />}
            label={t('nav.calendar')}
            active={currentPath === '/dashboard/calendar'}
            onClick={() => navigate('/dashboard/calendar')}
          />
          <SidebarItem
            icon={<Settings className="w-5 h-5" />}
            label={t('nav.settings')}
            active={currentPath === '/dashboard/settings'}
            onClick={() => navigate('/dashboard/settings')}
          />
        </nav>

        {/* User Profile */}
        <div className="mt-auto">
          <div className="border-t border-gray-200/50 dark:border-gray-700/50 pt-6">
            <div className="flex items-center space-x-3 px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="flex-grow text-left">
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                  {isLoadingProfile ? (
                    <span className="animate-pulse bg-gray-200 dark:bg-gray-600 rounded w-20 h-4 block"></span>
                  ) : (
                    displayName || user?.email?.split('@')[0] || 'User'
                  )}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Premium User</p>
              </div>
            </div>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <motion.header
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50 h-20 flex items-center px-8 shadow-sm"
        >
          <div className="flex items-center justify-between w-full">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent">
                {t('dashboard.welcome')}, {isLoadingProfile ? (
                  <span className="animate-pulse bg-gray-200 dark:bg-gray-600 rounded w-24 h-6 inline-block"></span>
                ) : (
                  displayName || user?.email?.split('@')[0] || 'User'
                )}!
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                {new Date().toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
            
            {/* Logout Button */}
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSignOut}
                className="flex items-center space-x-2 px-4 py-2 bg-red-50 dark:bg-red-900/30 hover:bg-red-100 dark:hover:bg-red-900/50 text-red-600 dark:text-red-400 rounded-xl transition-all duration-200 border border-red-200 dark:border-red-800 hover:border-red-300 dark:hover:border-red-700"
              >
                <LogOut className="w-4 h-4" />
                <span className="font-medium">{t('nav.signOut')}</span>
              </motion.button>
            </div>
          </div>
        </motion.header>

        {/* Main Content Area */}
        <main className="flex-1 p-8 overflow-auto">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;