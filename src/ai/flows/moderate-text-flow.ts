
'use server';
/**
 * @fileOverview A content moderation flow for user comments.
 * - moderateText - A function that checks if text is appropriate.
 * - ModerateTextOutput - The return type for the moderateText function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const ModerateTextInputSchema = z.object({
  text: z.string(),
});

const ModerateTextOutputSchema = z.object({
  isAppropriate: z.boolean().describe('Whether the text is appropriate or not.'),
  reason: z.string().describe('The reason why the text was flagged as inappropriate. If it is appropriate, this should be an empty string.'),
});
export type ModerateTextOutput = z.infer<typeof ModerateTextOutputSchema>;


export async function moderateText(text: string): Promise<ModerateTextOutput> {
  return moderateTextFlow({ text });
}

const moderationPrompt = ai.definePrompt({
  name: 'moderationPrompt',
  input: { schema: ModerateTextInputSchema },
  output: { schema: ModerateTextOutputSchema },
  prompt: `You are a content moderator for a movie streaming platform for a young audience. Your job is to determine if a user's comment is appropriate.

The following are STRICTLY PROHIBITED:
- Hate speech, racism, sexism, or any form of discrimination.
- Bullying, harassment, or personal attacks.
- Swearing, profanity, or sexually explicit language.
- Spam or advertising.
- Spoilers for movies or shows.

Evaluate the following comment and determine if it violates any of these rules. If it does, set isAppropriate to false and provide a brief, user-friendly reason. If it is appropriate, set isAppropriate to true.

Comment: {{{text}}}`,
  // We relax the safety settings here so the model can evaluate potentially
  // inappropriate content without being blocked by the default safety filters.
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_NONE',
      },
    ],
  }
});


const moderateTextFlow = ai.defineFlow(
  {
    name: 'moderateTextFlow',
    inputSchema: ModerateTextInputSchema,
    outputSchema: ModerateTextOutputSchema,
  },
  async (input) => {
    const { output } = await moderationPrompt(input);
    return output!;
  }
);
