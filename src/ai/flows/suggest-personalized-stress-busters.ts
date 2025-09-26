'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting personalized stress-relieving activities based on a user's mood and past activity logs.
 *
 * - suggestPersonalizedStressBusters - A function that takes user mood and activity data and returns a list of suggested stress-relieving activities.
 * - SuggestPersonalizedStressBustersInput - The input type for the suggestPersonalizedStressBusters function.
 * - SuggestPersonalizedStressBustersOutput - The return type for the suggestPersonalizedStressBusters function, containing a list of activity suggestions.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestPersonalizedStressBustersInputSchema = z.object({
  moodRating: z
    .number()
    .describe('The user\'s current mood rating (1-10, 1 being lowest).'),
  recentActivities: z
    .string()
    .describe(
      'A comma separated list of the user\'s recent activities.  For example: reading, walking, meditation'
    ),
});
export type SuggestPersonalizedStressBustersInput = z.infer<
  typeof SuggestPersonalizedStressBustersInputSchema
>;

const SuggestPersonalizedStressBustersOutputSchema = z.object({
  suggestions: z
    .string()
    .describe(
      'A comma separated list of suggested stress-relieving activities personalized to the user.  For example: reading, walking, meditation'
    ),
});
export type SuggestPersonalizedStressBustersOutput = z.infer<
  typeof SuggestPersonalizedStressBustersOutputSchema
>;

export async function suggestPersonalizedStressBusters(
  input: SuggestPersonalizedStressBustersInput
): Promise<SuggestPersonalizedStressBustersOutput> {
  return suggestPersonalizedStressBustersFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestPersonalizedStressBustersPrompt',
  input: {schema: SuggestPersonalizedStressBustersInputSchema},
  output: {schema: SuggestPersonalizedStressBustersOutputSchema},
  prompt: `You are an AI assistant designed to suggest personalized stress-relieving activities.

  Based on the user's current mood rating (1-10, 1 being the lowest) of {{moodRating}} and recent activities of {{{recentActivities}}}, suggest a list of comma separated activities to relieve stress.  Focus on activities that are likely to improve their mood.
  Do not suggest activities that are similar to their recent activities.
  Return the list of suggested activities as a comma separated string.
  `,
});

const suggestPersonalizedStressBustersFlow = ai.defineFlow(
  {
    name: 'suggestPersonalizedStressBustersFlow',
    inputSchema: SuggestPersonalizedStressBustersInputSchema,
    outputSchema: SuggestPersonalizedStressBustersOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
