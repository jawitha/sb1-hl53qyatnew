// Platform types
export type Platform = 'Instagram' | 'Twitter' | 'LinkedIn' | 'TikTok';

// Tone types
export type Tone = 'Professional' | 'Casual' | 'Humorous' | 'Inspirational' | 'Educational';

// Language types
export type Language = 'English' | 'Spanish' | 'Hindi' | 'French' | 'German' | 'Arabic' | 'Chinese';

// User type
export interface User {
  id: string;
  email: string;
  created_at: string;
  user_metadata?: {
    display_name?: string;
    [key: string]: any;
  };
}

// Snippet type
export interface Snippet {
  id: string;
  user_id: string;
  content: string;
  platform: Platform;
  tone: Tone;
  language: Language;
  tags: string[];
  scheduled_at: string | null;
  created_at: string;
  updated_at: string;
}

// Filter state type
export interface FilterState {
  platform: Platform | 'All';
  tone: Tone | 'All';
  tag: string | 'All';
  language: Language | 'All';
}

// AI Generator type
export interface GeneratorParams {
  goal: string;
  platform: Platform;
  tone: Tone;
  keywords: string[];
  language?: string; // Add language support
}