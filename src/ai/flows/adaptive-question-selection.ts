'use server';

/**
 * @fileOverview An adaptive question selection AI agent.
 *
 * - selectQuestion - A function that selects a question based on the user's past performance.
 * - AdaptiveQuestionSelectionInput - The input type for the selectQuestion function.
 * - AdaptiveQuestionSelectionOutput - The return type for the selectQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdaptiveQuestionSelectionInputSchema = z.object({
  userHistory: z.array(
    z.object({
      questionId: z.string().describe('The ID of the question.'),
      correct: z.boolean().describe('Whether the user answered correctly.'),
      difficulty: z
        .number()
        .min(1)
        .max(10)
        .describe('The difficulty level of the question (1-10).'),
    })
  ).describe('The user history of question attempts.'),
  availableQuestions: z.array(
    z.object({
      questionId: z.string().describe('The ID of the question.'),
      text: z.string().describe('The text of the question.'),
      difficulty: z
        .number()
        .min(1)
        .max(10)
        .describe('The difficulty level of the question (1-10).'),
    })
  ).describe('The list of available questions to select from.'),
});
export type AdaptiveQuestionSelectionInput = z.infer<
  typeof AdaptiveQuestionSelectionInputSchema
>;

const AdaptiveQuestionSelectionOutputSchema = z.object({
  selectedQuestionId: z.string().describe('The ID of the selected question.'),
  reason: z.string().describe('The reason for selecting this question.'),
});
export type AdaptiveQuestionSelectionOutput = z.infer<
  typeof AdaptiveQuestionSelectionOutputSchema
>;

export async function selectQuestion(
  input: AdaptiveQuestionSelectionInput
): Promise<AdaptiveQuestionSelectionOutput> {
  return adaptiveQuestionSelectionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adaptiveQuestionSelectionPrompt',
  input: {schema: AdaptiveQuestionSelectionInputSchema},
  output: {schema: AdaptiveQuestionSelectionOutputSchema},
  prompt: `You are an AI question selector that selects the most appropriate question for a user based on their past performance. Questions should focus on areas for improvement.

User History:
{{#each userHistory}}
  - Question ID: {{questionId}}, Correct: {{correct}}, Difficulty: {{difficulty}}
{{/each}}

Available Questions:
{{#each availableQuestions}}
  - Question ID: {{questionId}}, Text: {{text}}, Difficulty: {{difficulty}}
{{/each}}

Based on the user's history, select the question that will help the user improve the most. Explain why you selected this question in the reason field.

Consider these factors when selecting a question:
- Questions the user answered incorrectly in the past.
- Questions with a difficulty level appropriate for the user's skill level.
- Questions that cover a variety of topics.
`,
});

const adaptiveQuestionSelectionFlow = ai.defineFlow(
  {
    name: 'adaptiveQuestionSelectionFlow',
    inputSchema: AdaptiveQuestionSelectionInputSchema,
    outputSchema: AdaptiveQuestionSelectionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
