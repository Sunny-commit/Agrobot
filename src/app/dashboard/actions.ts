"use server";

import {
  generateCropRecommendations,
  type CropRecommendationInput,
} from "@/ai/flows/generate-crop-recommendations";

export async function getRecommendations(input: CropRecommendationInput) {
  try {
    const recommendations = await generateCropRecommendations(input);
    return recommendations;
  } catch (error) {
    console.error("Failed to generate recommendations:", error);
    return { error: "An unexpected error occurred. Please try again." };
  }
}
