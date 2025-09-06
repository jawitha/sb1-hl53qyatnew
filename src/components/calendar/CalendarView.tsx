import React, { useState, useEffect, useCallback } from 'react';
import { Calendar, momentLocalizer, View, Views } from 'react-big-calendar';
import moment from 'moment';
import { motion } from 'framer-motion';
import { 
  Calendar as CalendarIcon, 
  Filter, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  Grid3X3,
  List
} from 'lucide-react';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import Button from '../common/Button';
import Select from '../common/Select';
import SnippetForm from '../dashboard/SnippetForm';
import ScheduledSnippetModal from './ScheduledSnippetModal';
import { useAuth } from '../../contexts/AuthContext';
import { getSnippets } from '../../lib/supabase';
import type { Snippet, Platform, Tone } from '../../types';
import toast from 'react-hot-toast';

const localizer = momentLocalizer(moment);

interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  resource: Snippet;
}

interface CalendarFilters {
  platform: Platform | 'All';
  tone: Tone | 'All';
  tag: string | 'All';
}

const CalendarView: React.FC = () => {
  const { user } = useAuth();
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [view, setView] = useState<View>(Views.MONTH);
  const [date, setDate] = useState(new Date());
  const [showSnippetForm, setShowSnippetForm] = useState(false);
  const [showScheduledModal, setShowScheduledModal] = useState(false);
  const [selectedSnippet, setSelectedSnippet] = useState<Snippet | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<{ start: Date; end: Date } | null>(null);
  const [filters, setFilters] = useState<CalendarFilters>({
    platform: 'All',
    tone: 'All',
    tag: 'All'
  });

  const fetchSnippets = useCallback(async () => {
    if (!user) return;
    
    try {
      setIsLoading(true);
      const { data, error } = await getSnippets(user.id);
      if (error) throw error;
      
      const scheduledSnippets = (data || []).filter(snippet => snippet.scheduled_at);
      setSnippets(scheduledSnippets);
    } catch (error) {
      console.error('Error fetching snippets:', error);
      toast.error('Failed to load scheduled snippets');
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchSnippets();
  }, [fetchSnippets]);

  // Convert snippets to calendar events
  useEffect(() => {
    const filteredSnippets = snippets.filter(snippet => {
      const platformMatch = filters.platform === 'All' || snippet.platform === filters.platform;
      const toneMatch = filters.tone === 'All' || snippet.tone === filters.tone;
      const tagMatch = filters.tag === 'All' || snippet.tags.includes(filters.tag);
      return platformMatch && toneMatch && tagMatch;
    });

    const calendarEvents: CalendarEvent[] = filteredSnippets.map(snippet => {
      const startDate = new Date(snippet.scheduled_at!);
      const endDate = new Date(startDate.getTime() + 30 * 60000); // 30 minutes duration

      return {
        id: snippet.id,
        title: `${snippet.platform}: ${snippet.content.substring(0, 50)}${snippet.content.length > 50 ? '...' : ''}`,
        start: startDate,
        end: endDate,
        resource: snippet
      };
    });

    setEvents(calendarEvents);
  }, [snippets, filters]);

  const handleSelectSlot = useCallback(({ start, end }: { start: Date; end: Date }) => {
    setSelectedSlot({ start, end });
    setShowSnippetForm(true);
  }, []);

  const handleSelectEvent = useCallback((event: CalendarEvent) => {
    setSelectedSnippet(event.resource);
    setShowScheduledModal(true);
  }, []);

  const handleNavigate = (newDate: Date) => {
    setDate(newDate);
  };

  const handleViewChange = (newView: View) => {
    setView(newView);
  };

  const handleFilterChange = (field: keyof CalendarFilters, value: string) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const clearFilters = () => {
    setFilters({
      platform: 'All',
      tone: 'All',
      tag: 'All'
    });
  };

  const handleSnippetSave = (snippet: Snippet) => {
    setSnippets(prev => {
      const existing = prev.find(s => s.id === snippet.id);
      if (existing) {
        return prev.map(s => s.id === snippet.id ? snippet : s);
      } else {
        return [...prev, snippet];
      }
    });
    setShowSnippetForm(false);
    setSelectedSlot(null);
    fetchSnippets(); // Refresh to ensure consistency
  };

  const handleSnippetUpdate = (updatedSnippet: Snippet) => {
    setSnippets(prev => prev.map(s => s.id === updatedSnippet.id ? updatedSnippet : s));
    setShowScheduledModal(false);
    setSelectedSnippet(null);
  };

  const handleSnippetDelete = (deletedId: string) => {
    setSnippets(prev => prev.filter(s => s.id !== deletedId));
    setShowScheduledModal(false);
    setSelectedSnippet(null);
  };

  // Custom event style getter
  const eventStyleGetter = (event: CalendarEvent) => {
    const snippet = event.resource;
    let backgroundColor = '#8B5CF6'; // Default purple
    
    switch (snippet.platform) {
      case 'Instagram':
        backgroundColor = '#E91E63';
        break;
      case 'Twitter':
        backgroundColor = '#1DA1F2';
        break;
      case 'LinkedIn':
        backgroundColor = '#0077B5';
        break;
      case 'TikTok':
        backgroundColor = '#000000';
        break;
    }

    return {
      style: {
        backgroundColor,
        borderRadius: '6px',
        opacity: 0.9,
        color: 'white',
        border: '0px',
        display: 'block',
        fontSize: '12px',
        padding: '2px 4px'
      }
    };
  };

  // Custom toolbar
  const CustomToolbar = ({ label, onNavigate, onView }: any) => (
    <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate('PREV')}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate('TODAY')}
          >
            Today
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate('NEXT')}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
        <h2 className="text-xl font-semibold text-gray-800">{label}</h2>
      </div>

      <div className="flex items-center space-x-2">
        <Button
          variant={view === Views.MONTH ? 'primary' : 'outline'}
          size="sm"
          onClick={() => onView(Views.MONTH)}
        >
          <Grid3X3 className="w-4 h-4 mr-1" />
          Month
        </Button>
        <Button
          variant={view === Views.WEEK ? 'primary' : 'outline'}
          size="sm"
          onClick={() => onView(Views.WEEK)}
        >
          <List className="w-4 h-4 mr-1" />
          Week
        </Button>
        <Button
          variant={view === Views.DAY ? 'primary' : 'outline'}
          size="sm"
          onClick={() => onView(Views.DAY)}
        >
          <CalendarIcon className="w-4 h-4 mr-1" />
          Day
        </Button>
      </div>
    </div>
  );

  const platforms = [
    { value: 'All', label: 'All Platforms' },
    { value: 'Instagram', label: 'Instagram' },
    { value: 'Twitter', label: 'Twitter' },
    { value: 'LinkedIn', label: 'LinkedIn' },
    { value: 'TikTok', label: 'TikTok' }
  ];

  const tones = [
    { value: 'All', label: 'All Tones' },
    { value: 'Professional', label: 'Professional' },
    { value: 'Casual', label: 'Casual' },
    { value: 'Humorous', label: 'Humorous' },
    { value: 'Inspirational', label: 'Inspirational' },
    { value: 'Educational', label: 'Educational' }
  ];

  const availableTags = Array.from(
    new Set(snippets.flatMap(snippet => snippet.tags))
  );

  const tagOptions = [
    { value: 'All', label: 'All Tags' },
    ...availableTags.map(tag => ({ value: tag, label: `#${tag}` }))
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
        <span className="ml-2 text-gray-600">Loading calendar...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Content Calendar</h1>
          <p className="text-gray-600">Schedule and manage your social media snippets</p>
        </div>
        <Button
          onClick={() => setShowSnippetForm(true)}
          className="flex items-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          Schedule Snippet
        </Button>
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-4 rounded-lg shadow-sm border border-gray-200"
      >
        <div className="flex items-center mb-3">
          <Filter className="w-5 h-5 text-gray-500 mr-2" />
          <h3 className="text-sm font-medium text-gray-700">Filter Scheduled Content</h3>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <Select
            label="Platform"
            options={platforms}
            value={filters.platform}
            onChange={(e) => handleFilterChange('platform', e.target.value)}
            fullWidth={false}
            className="flex-1"
          />
          
          <Select
            label="Tone"
            options={tones}
            value={filters.tone}
            onChange={(e) => handleFilterChange('tone', e.target.value)}
            fullWidth={false}
            className="flex-1"
          />
          
          <Select
            label="Tag"
            options={tagOptions}
            value={filters.tag}
            onChange={(e) => handleFilterChange('tag', e.target.value)}
            fullWidth={false}
            className="flex-1"
          />
          
          <Button 
            variant="ghost"
            onClick={clearFilters}
            className="mb-0"
            fullWidth={false}
          >
            Clear All
          </Button>
        </div>
      </motion.div>

      {/* Calendar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
      >
        <div style={{ height: '600px' }}>
          <Calendar
            localizer={localizer}
            events={events}
            startAccessor="start"
            endAccessor="end"
            view={view}
            onView={handleViewChange}
            date={date}
            onNavigate={handleNavigate}
            onSelectSlot={handleSelectSlot}
            onSelectEvent={handleSelectEvent}
            selectable
            eventPropGetter={eventStyleGetter}
            components={{
              toolbar: CustomToolbar
            }}
            formats={{
              timeGutterFormat: 'HH:mm',
              eventTimeRangeFormat: ({ start, end }) => 
                `${moment(start).format('HH:mm')} - ${moment(end).format('HH:mm')}`,
              agendaTimeFormat: 'HH:mm',
              agendaTimeRangeFormat: ({ start, end }) => 
                `${moment(start).format('HH:mm')} - ${moment(end).format('HH:mm')}`
            }}
            step={30}
            timeslots={2}
            min={new Date(2024, 0, 1, 6, 0)} // 6 AM
            max={new Date(2024, 0, 1, 23, 59)} // 11:59 PM
          />
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <CalendarIcon className="w-5 h-5 text-purple-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Total Scheduled</p>
              <p className="text-lg font-bold text-gray-900">{events.length}</p>
            </div>
          </div>
        </div>

        {['Instagram', 'Twitter', 'LinkedIn', 'TikTok'].map((platform) => {
          const count = events.filter(e => e.resource.platform === platform).length;
          const colors = {
            Instagram: 'bg-pink-100 text-pink-600',
            Twitter: 'bg-blue-100 text-blue-600',
            LinkedIn: 'bg-blue-100 text-blue-800',
            TikTok: 'bg-gray-100 text-gray-800'
          };

          return (
            <div key={platform} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center">
                <div className={`p-2 rounded-lg ${colors[platform as keyof typeof colors]}`}>
                  <div className="w-5 h-5 font-bold text-xs flex items-center justify-center">
                    {platform[0]}
                  </div>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-500">{platform}</p>
                  <p className="text-lg font-bold text-gray-900">{count}</p>
                </div>
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* Snippet Form Modal */}
      {showSnippetForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-4xl"
          >
            <SnippetForm
              onClose={() => {
                setShowSnippetForm(false);
                setSelectedSlot(null);
              }}
              onSave={handleSnippetSave}
              initialScheduledDate={selectedSlot?.start}
            />
          </motion.div>
        </div>
      )}

      {/* Scheduled Snippet Modal */}
      {showScheduledModal && selectedSnippet && (
        <ScheduledSnippetModal
          snippet={selectedSnippet}
          onClose={() => {
            setShowScheduledModal(false);
            setSelectedSnippet(null);
          }}
          onUpdate={handleSnippetUpdate}
          onDelete={handleSnippetDelete}
        />
      )}
    </div>
  );
};

export default CalendarView;