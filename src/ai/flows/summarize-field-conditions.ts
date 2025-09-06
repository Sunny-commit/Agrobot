// Summarize the field conditions based on temperature, humidity, and infection probability.

'use server';

/**
 * @fileOverview Summarizes the current field conditions, including temperature, humidity, and potential infection risks.
 *
 * - summarizeFieldConditions - A function that generates a summary of the field conditions.
 * - SummarizeFieldConditionsInput - The input type for the summarizeFieldConditions function.
 * - SummarizeFieldConditionsOutput - The return type for the summarizeFieldConditions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeFieldConditionsInputSchema = z.object({
  temperature: z.number().describe('The current temperature in Celsius.'),
  humidity: z.number().describe('The current humidity percentage.'),
  infectionProbability: z
    .number()
    .describe(
      'The probability of infection, represented as a decimal between 0 and 1.'
    ),
  weatherConditions: z.string().describe('The current weather conditions (e.g., sunny, rainy, cloudy).'),
});

export type SummarizeFieldConditionsInput = z.infer<
  typeof SummarizeFieldConditionsInputSchema
>;

const SummarizeFieldConditionsOutputSchema = z.object({
  summary: z.string().describe('A summary of the current field conditions.'),
});

export type SummarizeFieldConditionsOutput = z.infer<
  typeof SummarizeFieldConditionsOutputSchema
>;

export async function summarizeFieldConditions(
  input: SummarizeFieldConditionsInput
): Promise<SummarizeFieldConditionsOutput> {
  return summarizeFieldConditionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeFieldConditionsPrompt',
  input: {schema: SummarizeFieldConditionsInputSchema},
  output: {schema: SummarizeFieldConditionsOutputSchema},
  prompt: `You are an AI assistant for farmers. Provide a concise daily summary of field conditions based on the following data:

Temperature: {{temperature}}°C
Humidity: {{humidity}}%
Infection Probability: {{infectionProbability}}
Weather Conditions: {{weatherConditions}}

Focus on potential risks and suggest necessary actions. For example, if the humidity is high and the infection probability is also high, recommend spraying early in the morning. Keep the summary to under 100 words.
`,
});

const summarizeFieldConditionsFlow = ai.defineFlow(
  {
    name: 'summarizeFieldConditionsFlow',
    inputSchema: SummarizeFieldConditionsInputSchema,
    outputSchema: SummarizeFieldConditionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
