'use server';

import {
  suggestPersonalizedStressBusters,
  type SuggestPersonalizedStressBustersInput,
} from '@/ai/flows/suggest-personalized-stress-busters';

export async function getAiSuggestions(
  input: SuggestPersonalizedStressBustersInput
): Promise<string[]> {
  try {
    const result = await suggestPersonalizedStressBusters(input);
    // The AI returns a comma-separated string, so we split it into an array.
    return result.suggestions.split(',').map(s => s.trim()).filter(Boolean);
  } catch (error) {
    console.error('Error fetching AI suggestions:', error);
    // Return a default list or an empty array on error to prevent crashing the UI.
    return [
      'Take a short walk',
      'Listen to calming music',
      'Deep breathing exercises',
      'Write in a journal',
    ];
  }
}
