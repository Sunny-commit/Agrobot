// src/ai/flows/generate-crop-recommendations.ts
'use server';
/**
 * @fileOverview Flow for generating irrigation and pesticide suggestions.
 *
 * - generateCropRecommendations - A function that generates crop recommendations.
 * - CropRecommendationInput - The input type for the generateCropRecommendations function.
 * - CropRecommendationOutput - The return type for the generateCropRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CropRecommendationInputSchema = z.object({
  realTimeSensorData: z.string().describe('Real-time sensor data including temperature, humidity, and soil moisture.'),
  historicalSensorReadings: z.string().describe('Historical sensor readings for the past week.'),
  weatherForecast: z.string().describe('Weather forecast for the next 7 days from OpenWeather API.'),
  cropType: z.string().describe('The type of crop planted.'),
  fieldConditions: z.string().describe('Description of the field conditions, including any known issues.'),
});
export type CropRecommendationInput = z.infer<typeof CropRecommendationInputSchema>;

const CropRecommendationOutputSchema = z.object({
  irrigationSuggestion: z.string().describe('AI-generated suggestion for irrigation, including frequency and amount.'),
  pesticideSuggestion: z.string().describe('AI-generated suggestion for pesticide application, including type and amount.'),
  justification: z.string().describe('Explanation of why the suggestions are being made, based on the provided data.'),
});
export type CropRecommendationOutput = z.infer<typeof CropRecommendationOutputSchema>;

export async function generateCropRecommendations(input: CropRecommendationInput): Promise<CropRecommendationOutput> {
  return generateCropRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'cropRecommendationPrompt',
  input: {schema: CropRecommendationInputSchema},
  output: {schema: CropRecommendationOutputSchema},
  prompt: `You are an expert agricultural advisor. Based on the following information, provide irrigation and pesticide suggestions for the farmer.

Real-time Sensor Data: {{{realTimeSensorData}}}
Historical Sensor Readings: {{{historicalSensorReadings}}}
Weather Forecast: {{{weatherForecast}}}
Crop Type: {{{cropType}}}
Field Conditions: {{{fieldConditions}}}

Consider all the data and provide clear, actionable suggestions, along with a justification for each suggestion.

Follow this JSON schema:
${JSON.stringify(CropRecommendationOutputSchema.shape, null, 2)}`,
});

const generateCropRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateCropRecommendationsFlow',
    inputSchema: CropRecommendationInputSchema,
    outputSchema: CropRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
