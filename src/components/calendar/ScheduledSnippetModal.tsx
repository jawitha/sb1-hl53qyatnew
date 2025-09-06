import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  X, 
  Edit2, 
  Trash2, 
  Calendar, 
  Clock,
  Twitter,
  Instagram,
  Linkedin,
  Hash,
  Copy,
  ExternalLink,
  CheckCircle
} from 'lucide-react';
import { format } from 'date-fns';
import Button from '../common/Button';
import SnippetForm from '../dashboard/SnippetForm';
import { deleteSnippet } from '../../lib/supabase';
import type { Snippet } from '../../types';
import toast from 'react-hot-toast';

interface ScheduledSnippetModalProps {
  snippet: Snippet;
  onClose: () => void;
  onUpdate: (snippet: Snippet) => void;
  onDelete: (id: string) => void;
}

const ScheduledSnippetModal: React.FC<ScheduledSnippetModalProps> = ({
  snippet,
  onClose,
  onUpdate,
  onDelete
}) => {
  const [showEditForm, setShowEditForm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPosting, setIsPosting] = useState(false);
  const [copied, setCopied] = useState(false);

  const platformIcons = {
    'Twitter': <Twitter className="w-5 h-5" />,
    'Instagram': <Instagram className="w-5 h-5" />,
    'LinkedIn': <Linkedin className="w-5 h-5" />,
    'TikTok': <Hash className="w-5 h-5" />,
  };

  const platformColors = {
    'Twitter': 'bg-sky-100 text-sky-800 border-sky-200',
    'Instagram': 'bg-pink-100 text-pink-800 border-pink-200',
    'LinkedIn': 'bg-blue-100 text-blue-800 border-blue-200',
    'TikTok': 'bg-gray-100 text-gray-800 border-gray-200',
  };

  const toneColors = {
    'Professional': 'bg-gray-100 text-gray-800',
    'Casual': 'bg-green-100 text-green-800',
    'Humorous': 'bg-yellow-100 text-yellow-800',
    'Inspirational': 'bg-purple-100 text-purple-800',
    'Educational': 'bg-blue-100 text-blue-800',
  };

  const handleCopyContent = async () => {
    try {
      await navigator.clipboard.writeText(snippet.content);
      setCopied(true);
      toast.success('Content copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error('Failed to copy content');
    }
  };

  const handlePostNow = async () => {
    setIsPosting(true);
    
    try {
      // First, copy to clipboard
      await navigator.clipboard.writeText(snippet.content);
      
      // Show success message
      toast.success('✅ Snippet copied to clipboard!');
      
      // Encode the snippet content for URL
      const encodedSnippet = encodeURIComponent(snippet.content);
      
      // Platform-specific URLs
      let postUrl = '';
      let platformName = snippet.platform.toLowerCase();
      
      switch (platformName) {
        case 'twitter':
          postUrl = `https://twitter.com/intent/tweet?text=${encodedSnippet}`;
          break;
        case 'linkedin':
          // LinkedIn doesn't support pre-filled text, so just open the feed
          postUrl = 'https://www.linkedin.com/feed/';
          break;
        case 'instagram':
          // Instagram doesn't support web posting with pre-filled text
          postUrl = 'https://www.instagram.com/';
          break;
        case 'tiktok':
          postUrl = 'https://www.tiktok.com/upload?lang=en';
          break;
        default:
          toast.error('⚠️ Platform not supported for direct posting.');
          return;
      }
      
      // Open platform in new tab
      window.open(postUrl, '_blank', 'noopener,noreferrer');
      
      // Show platform-specific instructions
      const instructions = {
        twitter: 'Your snippet has been copied! Paste it in the tweet composer.',
        linkedin: 'Your snippet has been copied! Click "Start a post" and paste your content.',
        instagram: 'Your snippet has been copied! Use the Instagram mobile app to create a post.',
        tiktok: 'Your snippet has been copied! Paste it in the video description.'
      };
      
      setTimeout(() => {
        toast.info(instructions[platformName as keyof typeof instructions] || 'Content copied to clipboard!');
      }, 1000);
      
    } catch (error) {
      console.error('Error in handlePostNow:', error);
      toast.error('Failed to copy content or open platform');
    } finally {
      setIsPosting(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this scheduled snippet?')) {
      return;
    }

    setIsDeleting(true);
    try {
      const { error } = await deleteSnippet(snippet.id);
      if (error) throw error;
      
      onDelete(snippet.id);
      toast.success('Scheduled snippet deleted successfully');
    } catch (error) {
      console.error('Error deleting snippet:', error);
      toast.error('Failed to delete snippet');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleUpdate = (updatedSnippet: Snippet) => {
    onUpdate(updatedSnippet);
    setShowEditForm(false);
  };

  if (showEditForm) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-full max-w-4xl"
        >
          <SnippetForm
            onClose={() => setShowEditForm(false)}
            onSave={handleUpdate}
            editingSnippet={snippet}
          />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${platformColors[snippet.platform]}`}>
              {platformIcons[snippet.platform]}
              <span className="ml-2">{snippet.platform}</span>
            </div>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${toneColors[snippet.tone]}`}>
              {snippet.tone}
            </span>
          </div>
          
          <button 
            className="text-gray-500 hover:text-gray-700 transition-colors"
            onClick={onClose}
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Scheduled Time */}
          <div className="flex items-center space-x-4 mb-6 p-4 bg-purple-50 rounded-lg border border-purple-200">
            <div className="flex items-center text-purple-700">
              <Calendar className="w-5 h-5 mr-2" />
              <span className="font-medium">
                {snippet.scheduled_at ? format(new Date(snippet.scheduled_at), 'EEEE, MMMM d, yyyy') : 'Not scheduled'}
              </span>
            </div>
            <div className="flex items-center text-purple-700">
              <Clock className="w-5 h-5 mr-2" />
              <span className="font-medium">
                {snippet.scheduled_at ? format(new Date(snippet.scheduled_at), 'h:mm a') : '--:--'}
              </span>
            </div>
          </div>

          {/* Snippet Content */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-gray-900">Content Preview</h3>
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopyContent}
                className="flex items-center"
                disabled={copied}
              >
                {copied ? (
                  <>
                    <CheckCircle className="w-4 h-4 mr-1 text-green-500" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-1" />
                    Copy
                  </>
                )}
              </Button>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <p className="text-gray-800 whitespace-pre-wrap leading-relaxed">
                {snippet.content}
              </p>
            </div>
            
            <div className="mt-2 text-sm text-gray-500">
              {snippet.content.length} characters
            </div>
          </div>

          {/* Tags */}
          {snippet.tags.length > 0 && (
            <div className="mb-6">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Tags</h4>
              <div className="flex flex-wrap gap-2">
                {snippet.tags.map((tag, index) => (
                  <span 
                    key={index}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Platform-specific posting tips */}
          <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h4 className="text-sm font-medium text-blue-800 mb-2">
              📱 {snippet.platform} Posting Tips
            </h4>
            <div className="text-sm text-blue-700">
              {snippet.platform === 'Twitter' && (
                <p>Your content will be pre-filled in the tweet composer. You can edit before posting.</p>
              )}
              {snippet.platform === 'LinkedIn' && (
                <p>Content will be copied to clipboard. Click "Start a post" on LinkedIn and paste your content.</p>
              )}
              {snippet.platform === 'Instagram' && (
                <p>Content copied to clipboard. Use the Instagram mobile app for best posting experience.</p>
              )}
              {snippet.platform === 'TikTok' && (
                <p>Content copied to clipboard. Paste it in your video description when uploading.</p>
              )}
            </div>
          </div>

          {/* Metadata */}
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="text-sm font-medium text-gray-700 mb-3">Details</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Created:</span>
                <span className="ml-2 text-gray-900">
                  {format(new Date(snippet.created_at), 'MMM d, yyyy')}
                </span>
              </div>
              <div>
                <span className="text-gray-500">Last Updated:</span>
                <span className="ml-2 text-gray-900">
                  {format(new Date(snippet.updated_at), 'MMM d, yyyy')}
                </span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-between items-center pt-4 border-t border-gray-200">
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={() => setShowEditForm(true)}
                className="flex items-center"
              >
                <Edit2 className="w-4 h-4 mr-2" />
                Edit
              </Button>
              
              <Button
                variant="danger"
                onClick={handleDelete}
                isLoading={isDeleting}
                className="flex items-center"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </Button>
            </div>

            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={onClose}
              >
                Close
              </Button>
              
              <Button
                variant="primary"
                onClick={handlePostNow}
                isLoading={isPosting}
                className="flex items-center bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                {isPosting ? 'Opening...' : 'Post Now'}
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ScheduledSnippetModal;