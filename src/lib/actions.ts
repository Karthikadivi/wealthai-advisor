"use server";

import { generatePersonalizedRecommendations } from "@/ai/flows/generate-personalized-recommendations";
import { investmentChat, InvestmentChatInputSchema, type InvestmentChatInput } from "@/ai/flows/investment-chat-flow";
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

export async function getChatResponse(
  data: InvestmentChatInput
): Promise<{ success: boolean; data?: any; error?: string }> {
  const parsedData = InvestmentChatInputSchema.safeParse(data);

  if (!parsedData.success) {
    return { success: false, error: "Invalid chat input." };
  }

  try {
    const response = await investmentChat(parsedData.data);
    return { success: true, data: response };
  } catch (error) {
    console.error("Error getting chat response:", error);
    return { success: false, error: "Failed to get chat response. Please try again." };
  }
}
