import { createClient } from '@supabase/supabase-js';
import type { User, Snippet } from '../types';

// Get environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Validate environment variables before creating client
if (!supabaseUrl || !supabaseKey || 
    supabaseUrl === 'your_supabase_url_here' || 
    supabaseKey === 'your_supabase_anon_key_here') {
  throw new Error(
    'Supabase credentials not configured. Please click "Connect to Supabase" in the top right to set up your Supabase connection.'
  );
}

// Validate URL format
try {
  new URL(supabaseUrl);
} catch {
  throw new Error(
    'Invalid Supabase URL format. Please check your VITE_SUPABASE_URL environment variable.'
  );
}

// Initialize Supabase client only after validation
export const supabase = createClient(supabaseUrl, supabaseKey);

// Auth functions
export async function signUp(email: string, password: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${window.location.origin}/login`,
      data: {
        email_confirm: false
      }
    }
  });
  return { data, error };
}

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  return { data, error };
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  
  // Handle case where session doesn't exist on server but client still has stale data
  if (error && error.message === 'Session from session_id claim in JWT does not exist') {
    // Clear all Supabase-related entries from local storage
    Object.keys(localStorage).forEach(key => {
      if (key.startsWith('sb-')) {
        localStorage.removeItem(key);
      }
    });
    // Return success since the user is effectively logged out
    return { error: null };
  }
  
  return { error };
}

export async function getSession() {
  const { data, error } = await supabase.auth.getSession();
  return { data, error };
}

export async function getCurrentUser() {
  const { data: { user }, error } = await supabase.auth.getUser();
  return { user, error };
}

// Enhanced snippet CRUD operations with better error handling and validation
export async function getSnippets(userId: string, filters?: {
  platform?: string;
  tone?: string;
  tag?: string;
  language?: string;
  scheduled?: boolean;
}) {
  let query = supabase
    .from('snippets')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  // Apply filters if provided
  if (filters?.platform && filters.platform !== 'All') {
    query = query.eq('platform', filters.platform);
  }
  
  if (filters?.tone && filters.tone !== 'All') {
    query = query.eq('tone', filters.tone);
  }
  
  if (filters?.language && filters.language !== 'All') {
    query = query.eq('language', filters.language);
  }
  
  if (filters?.tag && filters.tag !== 'All') {
    query = query.contains('tags', [filters.tag]);
  }
  
  if (filters?.scheduled !== undefined) {
    if (filters.scheduled) {
      query = query.not('scheduled_at', 'is', null);
    } else {
      query = query.is('scheduled_at', null);
    }
  }

  const { data, error } = await query;
  return { data: data as Snippet[] | null, error };
}

export async function getScheduledSnippets(userId: string) {
  const { data, error } = await supabase
    .from('snippets')
    .select('*')
    .eq('user_id', userId)
    .not('scheduled_at', 'is', null)
    .gte('scheduled_at', new Date().toISOString())
    .order('scheduled_at', { ascending: true });
  
  return { data: data as Snippet[] | null, error };
}

export async function createSnippet(snippet: Omit<Snippet, 'id' | 'created_at' | 'updated_at'>) {
  // Validate required fields
  if (!snippet.user_id || !snippet.content || !snippet.platform || !snippet.tone) {
    return { 
      data: null, 
      error: new Error('Missing required fields: user_id, content, platform, and tone are required') 
    };
  }

  // Validate platform and tone values
  const validPlatforms = ['Instagram', 'Twitter', 'LinkedIn', 'TikTok'];
  const validTones = ['Professional', 'Casual', 'Humorous', 'Inspirational', 'Educational'];
  const validLanguages = ['English', 'Spanish', 'Hindi', 'French', 'German', 'Arabic', 'Chinese'];
  
  if (!validPlatforms.includes(snippet.platform)) {
    return { data: null, error: new Error('Invalid platform') };
  }
  
  if (!validTones.includes(snippet.tone)) {
    return { data: null, error: new Error('Invalid tone') };
  }

  if (snippet.language && !validLanguages.includes(snippet.language)) {
    return { data: null, error: new Error('Invalid language') };
  }

  const { data, error } = await supabase
    .from('snippets')
    .insert({
      ...snippet,
      language: snippet.language || 'English',
      tags: snippet.tags || [],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    })
    .select()
    .single();
  
  return { data: data as Snippet | null, error };
}

export async function updateSnippet(snippet: Partial<Snippet> & { id: string }) {
  if (!snippet.id) {
    return { data: null, error: new Error('Snippet ID is required for updates') };
  }

  const { data, error } = await supabase
    .from('snippets')
    .update({
      ...snippet,
      updated_at: new Date().toISOString(),
    })
    .eq('id', snippet.id)
    .select()
    .single();
  
  return { data: data as Snippet | null, error };
}

export async function deleteSnippet(id: string) {
  if (!id) {
    return { error: new Error('Snippet ID is required for deletion') };
  }

  const { error } = await supabase
    .from('snippets')
    .delete()
    .eq('id', id);
  
  return { error };
}

export async function updateSnippetSchedule(id: string, scheduledAt: string | null) {
  const { data, error } = await supabase
    .from('snippets')
    .update({ 
      scheduled_at: scheduledAt,
      updated_at: new Date().toISOString()
    })
    .eq('id', id)
    .select()
    .single();
  
  return { data: data as Snippet | null, error };
}

// Analytics functions
export async function getSnippetStats(userId: string) {
  const { data, error } = await supabase
    .from('snippets')
    .select('platform, tone, language, scheduled_at, created_at')
    .eq('user_id', userId);

  if (error) return { data: null, error };

  const stats = {
    total: data.length,
    scheduled: data.filter(s => s.scheduled_at && new Date(s.scheduled_at) > new Date()).length,
    byPlatform: data.reduce((acc, snippet) => {
      acc[snippet.platform] = (acc[snippet.platform] || 0) + 1;
      return acc;
    }, {} as Record<string, number>),
    byTone: data.reduce((acc, snippet) => {
      acc[snippet.tone] = (acc[snippet.tone] || 0) + 1;
      return acc;
    }, {} as Record<string, number>),
    byLanguage: data.reduce((acc, snippet) => {
      acc[snippet.language || 'English'] = (acc[snippet.language || 'English'] || 0) + 1;
      return acc;
    }, {} as Record<string, number>),
    thisWeek: data.filter(s => {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return new Date(s.created_at) > weekAgo;
    }).length
  };

  return { data: stats, error: null };
}