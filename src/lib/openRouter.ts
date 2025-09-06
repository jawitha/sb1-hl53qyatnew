import type { GeneratorParams } from '../types';

export async function generateSnippet(params: GeneratorParams): Promise<string> {
  const { goal, platform, tone, keywords = [], language = 'English' } = params;
  
  // Platform-specific guidelines and character limits
  const platformGuidelines = {
    Twitter: {
      maxChars: 280,
      recommended: 260,
      guidelines: "Keep under 260 characters to allow space for hashtags and links. Use 1-2 emojis. Include 2-3 specific hashtags. Make it punchy and engaging."
    },
    Instagram: {
      maxChars: 2200,
      recommended: 200,
      guidelines: "First 125 characters are shown above the fold - make them count! Aim for 150-200 characters total. Use 2-3 emojis. Include 3-5 varied hashtags. Can use line breaks for readability."
    },
    LinkedIn: {
      maxChars: 3000,
      recommended: 600,
      guidelines: "Ideal length is 300-600 characters for maximum readability and engagement. Professional tone works best. Use minimal emojis (0-1). Include 2-4 industry-specific hashtags."
    },
    TikTok: {
      maxChars: 150,
      recommended: 150,
      guidelines: "Maximum 150 characters for captions. Short, witty lines perform better. Use casual, trendy language. Use 2-3 emojis. Include 3-5 trending hashtags."
    }
  };

  // Language-specific instructions
  const languageInstructions = {
    English: "Write in clear, engaging English with natural expressions.",
    Spanish: "Escribe en español claro y atractivo. Usa expresiones naturales del español y gramática perfecta.",
    Hindi: "हिंदी में स्पष्ट और आकर्षक भाषा में लिखें। प्राकृतिक हिंदी अभिव्यक्तियों का उपयोग करें।",
    French: "Écrivez en français clair et engageant. Utilisez des expressions françaises naturelles et une grammaire parfaite.",
    German: "Schreiben Sie in klarem, ansprechendem Deutsch. Verwenden Sie natürliche deutsche Ausdrücke und perfekte Grammatik.",
    Arabic: "اكتب باللغة العربية الواضحة والجذابة. استخدم التعبيرات العربية الطبيعية والقواعد النحوية الصحيحة.",
    Chinese: "用清晰、引人入胜的中文写作。使用自然的中文表达方式和完美的语法。"
  };

  const platformConfig = platformGuidelines[platform];
  const keywordText = keywords.length > 0 ? `Keywords to incorporate: ${keywords.join(', ')}` : 'No specific keywords provided - create engaging content based on the goal.';

  const messages = [
    {
      role: "system",
      content: `You are a professional multilingual social media copywriter specializing in ${platform} content. Your task is to generate ONLY the social media snippet content - no explanations, no introductions, no additional text.

CRITICAL OUTPUT RULES:
- Output ONLY the snippet content itself
- NO explanations, descriptions, or meta-commentary
- NO "Here's a snippet..." or similar phrases
- NO additional text beyond the actual post content
- Just the raw, ready-to-post content

LANGUAGE REQUIREMENTS:
- Write ENTIRELY in ${language}
- ${languageInstructions[language as keyof typeof languageInstructions] || languageInstructions.English}
- Use culturally appropriate expressions and idioms for ${language}
- Ensure perfect grammar and syntax for native ${language} speakers

PLATFORM-SPECIFIC REQUIREMENTS FOR ${platform}:
- Maximum characters: ${platformConfig.maxChars}
- Recommended length: ${platformConfig.recommended} characters for optimal engagement
- Guidelines: ${platformConfig.guidelines}

CONTENT REQUIREMENTS:
- Tone: ${tone.toLowerCase()}
- Include reader benefits and emotional appeal
- Add appropriate emojis for ${platform} (follow platform guidelines)
- Include a compelling call-to-action when appropriate
- Make hashtags UNIQUE and SPECIFIC (no generic hashtags)
- Make it platform-native and engaging
- Address the target audience directly
- Make it feel authentic and human, not robotic

CULTURAL ADAPTATION:
- Adapt content to ${language} cultural context
- Use appropriate cultural references and expressions
- Consider local communication styles and preferences`
    },
    {
      role: "user",
      content: `Generate a ${tone.toLowerCase()} social media snippet in ${language} for ${platform}.

GOAL: ${goal}
${keywordText}

IMPORTANT: Stay within ${platformConfig.recommended} characters for optimal ${platform} engagement (max ${platformConfig.maxChars}).

Output ONLY the snippet content - no explanations, no additional text. Just the raw content ready to post.`
    }
  ];

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
        'HTTP-Referer': window.location.origin,
        'X-Title': 'SnippetNest'
      },
      body: JSON.stringify({
        model: 'mistralai/mistral-7b-instruct:free',
        messages,
        max_tokens: 300, // Reduced for more focused output
        temperature: 0.8, // Slightly increased for more creativity
        top_p: 0.9,
        frequency_penalty: 0.6, // Increased to avoid repetition
        presence_penalty: 0.4
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('OpenRouter API Error:', errorData);
      throw new Error(`API request failed: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    
    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      throw new Error('Invalid response format from AI service');
    }

    // Clean the response to ensure it's just the snippet content
    let content = data.choices[0].message.content.trim();
    
    // Remove any common prefixes that might slip through
    const prefixesToRemove = [
      'Here\'s a',
      'Here is a',
      'Here\'s your',
      'Here is your',
      'This is a',
      'Generated snippet:',
      'Snippet:',
      'Content:',
      'Post:',
      'Caption:',
      'Tweet:',
      'LinkedIn post:',
      'Instagram caption:',
      'TikTok caption:',
      'Social media post:',
      'For ' + platform + ':',
      platform + ' post:',
      platform + ' snippet:'
    ];
    
    for (const prefix of prefixesToRemove) {
      const regex = new RegExp(`^${prefix}[^:]*:?\\s*`, 'i');
      content = content.replace(regex, '');
    }
    
    // Remove quotes if the entire content is wrapped in them
    if ((content.startsWith('"') && content.endsWith('"')) || 
        (content.startsWith("'") && content.endsWith("'"))) {
      content = content.slice(1, -1);
    }

    // Remove any trailing explanatory text
    const explanatoryPhrases = [
      'This snippet',
      'This post',
      'This content',
      'The above',
      'Hope this helps',
      'Let me know',
      'Feel free'
    ];
    
    for (const phrase of explanatoryPhrases) {
      const regex = new RegExp(`\\n\\n.*${phrase}.*$`, 'i');
      content = content.replace(regex, '');
    }

    return content.trim();
  } catch (error) {
    console.error('Error generating snippet:', error);
    
    if (error instanceof Error) {
      if (error.message.includes('401')) {
        throw new Error('Invalid API key. Please check your OpenRouter configuration.');
      } else if (error.message.includes('429')) {
        throw new Error('Rate limit exceeded. Please try again in a moment.');
      } else if (error.message.includes('fetch')) {
        throw new Error('Network error. Please check your internet connection.');
      }
    }
    
    throw new Error('Failed to generate snippet. Please try again.');
  }
}