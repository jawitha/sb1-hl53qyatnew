import toast from 'react-hot-toast';

export interface PlatformConfig {
  name: string;
  postUrl: (content: string) => string;
  instructions: string;
  supportsPreFill: boolean;
  characterLimit?: number;
  tips: string[];
}

export const platformConfigs: Record<string, PlatformConfig> = {
  twitter: {
    name: 'Twitter',
    postUrl: (content: string) => `https://twitter.com/intent/tweet?text=${encodeURIComponent(content)}`,
    instructions: 'Your content will be pre-filled in the tweet composer. You can edit before posting.',
    supportsPreFill: true,
    characterLimit: 280,
    tips: [
      'Keep it under 280 characters',
      'Use relevant hashtags',
      'Tag relevant accounts with @mentions',
      'Consider adding images or GIFs for better engagement'
    ]
  },
  linkedin: {
    name: 'LinkedIn',
    postUrl: () => 'https://www.linkedin.com/feed/',
    instructions: 'Content copied to clipboard. Click "Start a post" on LinkedIn and paste your content.',
    supportsPreFill: false,
    tips: [
      'Professional tone works best',
      'Use line breaks for readability',
      'Include industry-relevant hashtags',
      'Ask questions to encourage engagement'
    ]
  },
  instagram: {
    name: 'Instagram',
    postUrl: () => 'https://www.instagram.com/',
    instructions: 'Content copied to clipboard. Use the Instagram mobile app for the best posting experience.',
    supportsPreFill: false,
    characterLimit: 2200,
    tips: [
      'Use the mobile app for posting',
      'Add high-quality images or videos',
      'Use relevant hashtags (up to 30)',
      'Consider Instagram Stories for time-sensitive content'
    ]
  },
  tiktok: {
    name: 'TikTok',
    postUrl: () => 'https://www.tiktok.com/upload?lang=en',
    instructions: 'Content copied to clipboard. Paste it in your video description when uploading.',
    supportsPreFill: false,
    characterLimit: 150,
    tips: [
      'Keep descriptions short and catchy',
      'Use trending hashtags',
      'Include a call-to-action',
      'Consider trending sounds and effects'
    ]
  }
};

export async function handlePostNow(content: string, platform: string): Promise<void> {
  const platformKey = platform.toLowerCase();
  const config = platformConfigs[platformKey];
  
  if (!config) {
    toast.error('⚠️ Platform not supported for direct posting.');
    return;
  }
  
  try {
    // Always copy to clipboard first
    await navigator.clipboard.writeText(content);
    toast.success('✅ Content copied to clipboard!');
    
    // Get the appropriate URL
    const postUrl = config.postUrl(content);
    
    // Open platform in new tab
    window.open(postUrl, '_blank', 'noopener,noreferrer');
    
    // Show platform-specific instructions after a delay
    setTimeout(() => {
      toast.info(config.instructions, { duration: 5000 });
    }, 1000);
    
  } catch (error) {
    console.error('Error in handlePostNow:', error);
    toast.error('Failed to copy content or open platform');
  }
}

export function getPlatformTips(platform: string): string[] {
  const platformKey = platform.toLowerCase();
  const config = platformConfigs[platformKey];
  return config?.tips || [];
}

export function getPlatformCharacterLimit(platform: string): number | undefined {
  const platformKey = platform.toLowerCase();
  const config = platformConfigs[platformKey];
  return config?.characterLimit;
}

export function validateContentForPlatform(content: string, platform: string): {
  isValid: boolean;
  warnings: string[];
} {
  const platformKey = platform.toLowerCase();
  const config = platformConfigs[platformKey];
  const warnings: string[] = [];
  
  if (!config) {
    return { isValid: false, warnings: ['Platform not supported'] };
  }
  
  // Check character limit
  if (config.characterLimit && content.length > config.characterLimit) {
    warnings.push(`Content exceeds ${config.characterLimit} character limit for ${config.name}`);
  }
  
  // Platform-specific validations
  switch (platformKey) {
    case 'twitter':
      if (content.length > 280) {
        warnings.push('Tweet is too long - consider splitting into a thread');
      }
      break;
      
    case 'instagram':
      if (!content.includes('#')) {
        warnings.push('Consider adding hashtags for better discoverability');
      }
      break;
      
    case 'linkedin':
      if (content.length < 50) {
        warnings.push('LinkedIn posts perform better with more detailed content');
      }
      break;
      
    case 'tiktok':
      if (content.length > 150) {
        warnings.push('TikTok descriptions should be concise');
      }
      break;
  }
  
  return {
    isValid: warnings.length === 0,
    warnings
  };
}