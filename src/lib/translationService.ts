// Translation service for real-time preview
export interface TranslationResult {
  translatedText: string;
  detectedLanguage: string;
  confidence: number;
}

// Simple language detection based on character patterns
export function detectLanguage(text: string): string {
  if (!text.trim()) return 'unknown';
  
  // Basic language detection patterns
  const patterns = {
    hindi: /[\u0900-\u097F]/,
    arabic: /[\u0600-\u06FF]/,
    chinese: /[\u4e00-\u9fff]/,
    spanish: /[ñáéíóúü]/i,
    french: /[àâäéèêëïîôöùûüÿç]/i,
    german: /[äöüß]/i
  };
  
  for (const [lang, pattern] of Object.entries(patterns)) {
    if (pattern.test(text)) {
      return lang;
    }
  }
  
  // Default to English if no patterns match
  return 'english';
}

// Mock translation service (in production, you'd use Google Translate API or similar)
export async function translateText(text: string, targetLanguage: string = 'en'): Promise<TranslationResult> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const detectedLang = detectLanguage(text);
  
  // If already in English or empty, return as-is
  if (!text.trim() || detectedLang === 'english') {
    return {
      translatedText: text,
      detectedLanguage: 'english',
      confidence: 0.95
    };
  }
  
  // Mock translations for demo purposes
  // In production, replace with actual translation API
  const mockTranslations: Record<string, string> = {
    // Hindi examples
    'नमस्ते': 'Hello',
    'धन्यवाद': 'Thank you',
    'व्यापार': 'Business',
    'सफलता': 'Success',
    
    // Spanish examples
    'hola': 'hello',
    'gracias': 'thank you',
    'negocio': 'business',
    'éxito': 'success',
    
    // French examples
    'bonjour': 'hello',
    'merci': 'thank you',
    'entreprise': 'business',
    'succès': 'success',
    
    // German examples
    'hallo': 'hello',
    'danke': 'thank you',
    'geschäft': 'business',
    'erfolg': 'success',
    
    // Arabic examples
    'مرحبا': 'hello',
    'شكرا': 'thank you',
    'عمل': 'business',
    'نجاح': 'success'
  };
  
  // Simple word-by-word translation for demo
  const words = text.split(/\s+/);
  const translatedWords = words.map(word => {
    const cleanWord = word.toLowerCase().replace(/[^\w\u0900-\u097F\u0600-\u06FF\u4e00-\u9fff]/g, '');
    return mockTranslations[cleanWord] || word;
  });
  
  // If no translation found, provide a generic message
  const translatedText = translatedWords.join(' ');
  const hasTranslation = translatedWords.some((word, index) => 
    word !== words[index] && mockTranslations[words[index]?.toLowerCase().replace(/[^\w\u0900-\u097F\u0600-\u06FF\u4e00-\u9fff]/g, '')]
  );
  
  return {
    translatedText: hasTranslation ? translatedText : `[Translation of ${detectedLang} text: "${text}"]`,
    detectedLanguage: detectedLang,
    confidence: hasTranslation ? 0.85 : 0.60
  };
}

// Check if text needs translation
export function needsTranslation(text: string, currentLanguage: string): boolean {
  if (!text.trim() || currentLanguage.toLowerCase() === 'english') {
    return false;
  }
  
  const detectedLang = detectLanguage(text);
  return detectedLang !== 'english' && detectedLang !== 'unknown';
}