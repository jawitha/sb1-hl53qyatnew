import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Globe, 
  Search, 
  Check, 
  ChevronDown, 
  Clock, 
  RotateCcw,
  Save,
  MapPin
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { supabase } from '../../lib/supabase';
import Button from '../common/Button';
import toast from 'react-hot-toast';

interface TimeZone {
  value: string;
  label: string;
  region: string;
  offset: string;
  currentTime: string;
}

interface TimeZoneGroup {
  region: string;
  zones: TimeZone[];
}

const TimeZoneSelector: React.FC = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  
  const [selectedTimeZone, setSelectedTimeZone] = useState<string>('');
  const [detectedTimeZone, setDetectedTimeZone] = useState<string>('');
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState<string>('');

  // Get all available time zones
  const allTimeZones = useMemo(() => {
    const zones: TimeZone[] = [];
    const timeZones = Intl.supportedValuesOf('timeZone');
    
    timeZones.forEach(tz => {
      try {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat('en-US', {
          timeZone: tz,
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        });
        
        const offsetFormatter = new Intl.DateTimeFormat('en-US', {
          timeZone: tz,
          timeZoneName: 'longOffset'
        });
        
        const parts = offsetFormatter.formatToParts(now);
        const offsetPart = parts.find(part => part.type === 'timeZoneName');
        const offset = offsetPart ? offsetPart.value : '';
        
        const currentTime = formatter.format(now);
        const region = tz.split('/')[0];
        const city = tz.split('/').slice(1).join('/').replace(/_/g, ' ');
        
        zones.push({
          value: tz,
          label: `${city} (${tz})`,
          region,
          offset,
          currentTime
        });
      } catch (error) {
        // Skip invalid time zones
      }
    });
    
    return zones.sort((a, b) => a.label.localeCompare(b.label));
  }, []);

  // Group time zones by region
  const groupedTimeZones = useMemo(() => {
    const groups: { [key: string]: TimeZone[] } = {};
    
    allTimeZones.forEach(tz => {
      if (!groups[tz.region]) {
        groups[tz.region] = [];
      }
      groups[tz.region].push(tz);
    });
    
    return Object.entries(groups)
      .map(([region, zones]) => ({ region, zones }))
      .sort((a, b) => a.region.localeCompare(b.region));
  }, [allTimeZones]);

  // Filter time zones based on search
  const filteredTimeZones = useMemo(() => {
    if (!searchQuery) return groupedTimeZones;
    
    const filtered: TimeZoneGroup[] = [];
    
    groupedTimeZones.forEach(group => {
      const matchingZones = group.zones.filter(zone =>
        zone.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        zone.value.toLowerCase().includes(searchQuery.toLowerCase())
      );
      
      if (matchingZones.length > 0) {
        filtered.push({
          region: group.region,
          zones: matchingZones
        });
      }
    });
    
    return filtered;
  }, [groupedTimeZones, searchQuery]);

  // Auto-detect user's time zone
  useEffect(() => {
    try {
      const detected = Intl.DateTimeFormat().resolvedOptions().timeZone;
      setDetectedTimeZone(detected);
      setSelectedTimeZone(detected);
    } catch (error) {
      console.error('Error detecting time zone:', error);
      setDetectedTimeZone('UTC');
      setSelectedTimeZone('UTC');
    }
  }, []);

  // Load saved time zone from Supabase
  useEffect(() => {
    const loadTimeZone = async () => {
      if (!user) return;
      
      try {
        setIsLoading(true);
        
        const { data, error } = await supabase
          .from('profiles')
          .select('settings')
          .eq('id', user.id)
          .maybeSingle();
        
        if (!error && data?.settings?.timeZone) {
          setSelectedTimeZone(data.settings.timeZone);
        }
      } catch (error) {
        console.error('Error loading time zone:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadTimeZone();
  }, [user]);

  // Update current time for selected time zone
  useEffect(() => {
    const updateCurrentTime = () => {
      if (selectedTimeZone) {
        try {
          const now = new Date();
          const formatter = new Intl.DateTimeFormat('en-US', {
            timeZone: selectedTimeZone,
            weekday: 'short',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
          });
          setCurrentTime(formatter.format(now));
        } catch (error) {
          setCurrentTime('Invalid time zone');
        }
      }
    };
    
    updateCurrentTime();
    const interval = setInterval(updateCurrentTime, 1000);
    
    return () => clearInterval(interval);
  }, [selectedTimeZone]);

  const handleSave = async () => {
    if (!user || !selectedTimeZone) return;
    
    setIsSaving(true);
    try {
      // Get existing settings
      const { data: existingData } = await supabase
        .from('profiles')
        .select('settings')
        .eq('id', user.id)
        .maybeSingle();
      
      const existingSettings = existingData?.settings || {};
      
      // Update with new time zone
      const updatedSettings = {
        ...existingSettings,
        timeZone: selectedTimeZone
      };
      
      const { error } = await supabase
        .from('profiles')
        .upsert({
          id: user.id,
          settings: updatedSettings,
          updated_at: new Date().toISOString()
        });
      
      if (error) throw error;
      
      const selectedZone = allTimeZones.find(tz => tz.value === selectedTimeZone);
      const zoneName = selectedZone ? selectedZone.label.split(' (')[0] : selectedTimeZone;
      
      toast.success(`Time zone updated to ${zoneName}`);
    } catch (error) {
      console.error('Error saving time zone:', error);
      toast.error('Failed to save time zone');
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    setSelectedTimeZone(detectedTimeZone);
    setSearchQuery('');
    toast('Reset to detected time zone');
  };

  const handleSelectTimeZone = (timeZone: string) => {
    setSelectedTimeZone(timeZone);
    setIsOpen(false);
    setSearchQuery('');
  };

  const selectedZoneInfo = allTimeZones.find(tz => tz.value === selectedTimeZone);

  if (isLoading) {
    return (
      <div className="space-y-3">
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Time Zone</label>
        <div className="animate-pulse">
          <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-xl"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center">
          <Globe className="w-4 h-4 mr-2" />
          Time Zone
        </label>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleReset}
          className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300"
        >
          <RotateCcw className="w-3 h-3 mr-1" />
          Auto-detect
        </Button>
      </div>

      {/* Time Zone Selector */}
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-left hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200"
        >
          <div className="flex items-center space-x-3">
            <MapPin className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            <div>
              <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                {selectedZoneInfo ? selectedZoneInfo.label.split(' (')[0] : selectedTimeZone}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {selectedZoneInfo?.offset} • {selectedTimeZone}
              </div>
            </div>
          </div>
          <ChevronDown className={`w-4 h-4 text-gray-500 dark:text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {/* Dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-xl shadow-xl z-50 max-h-80 overflow-hidden"
            >
              {/* Search Bar */}
              <div className="p-3 border-b border-gray-200 dark:border-gray-600">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search time zones..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:text-gray-100"
                    autoFocus
                  />
                </div>
              </div>

              {/* Time Zone List */}
              <div className="max-h-64 overflow-y-auto">
                {filteredTimeZones.length > 0 ? (
                  filteredTimeZones.map((group) => (
                    <div key={group.region}>
                      <div className="px-3 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
                        {group.region.replace(/_/g, ' ')}
                      </div>
                      {group.zones.map((zone) => (
                        <button
                          key={zone.value}
                          onClick={() => handleSelectTimeZone(zone.value)}
                          className="w-full flex items-center justify-between px-3 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-150"
                        >
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                              {zone.label.split(' (')[0]}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                              {zone.offset} • {zone.currentTime}
                            </div>
                          </div>
                          {selectedTimeZone === zone.value && (
                            <Check className="w-4 h-4 text-purple-600 dark:text-purple-400 flex-shrink-0 ml-2" />
                          )}
                        </button>
                      ))}
                    </div>
                  ))
                ) : (
                  <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                    <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No time zones found</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Current Time Display */}
      {selectedTimeZone && currentTime && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center space-x-2 p-3 bg-blue-50 dark:bg-blue-900/30 rounded-xl border border-blue-200 dark:border-blue-800"
        >
          <Clock className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span className="text-sm font-medium text-blue-800 dark:text-blue-300">
            Current time: {currentTime}
          </span>
        </motion.div>
      )}

      {/* Auto-detected Zone Info */}
      {detectedTimeZone && detectedTimeZone !== selectedTimeZone && (
        <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center space-x-1">
          <MapPin className="w-3 h-3" />
          <span>Auto-detected: {detectedTimeZone}</span>
        </div>
      )}

      {/* Save Button */}
      <Button
        onClick={handleSave}
        isLoading={isSaving}
        disabled={!selectedTimeZone || isSaving}
        className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 flex items-center justify-center"
      >
        <Save className="w-4 h-4 mr-2" />
        {isSaving ? 'Saving...' : 'Save Time Zone'}
      </Button>
    </div>
  );
};

export default TimeZoneSelector;