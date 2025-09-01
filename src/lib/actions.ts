"use server";

import { generatePersonalizedRecommendations } from "@/ai/flows/generate-personalized-recommendations";
import { wealthWisdomSchema, type WealthWisdomForm } from "./types";

export async function getRecommendations(
  data: WealthWisdomForm
): Promise<{ success: boolean; data?: any; error?: string }> {
  
  const parsedData = wealthWisdomSchema.safeParse(data);

  if (!parsedData.success) {
    return { success: false, error: "Invalid input data." };
  }
  
  try {
    const recommendations = await generatePersonalizedRecommendations(parsedData.data);
    return { success: true, data: recommendations };
  } catch (error) {
    console.error("Error generating recommendations:", error);
    return { success: false, error: "Failed to generate recommendations. Please try again." };
  }
}
