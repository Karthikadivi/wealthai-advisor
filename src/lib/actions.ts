
"use server";

import { generatePersonalizedRecommendations } from "@/ai/flows/generate-personalized-recommendations";
import { investmentChat } from "@/ai/flows/investment-chat-flow";
import { getFinancialNews } from "@/ai/flows/get-financial-news";
import { wealthWisdomSchema, type WealthWisdomForm, InvestmentChatInputSchema, type InvestmentChatInput } from "./types";

export async function getRecommendations(
  data: WealthWisdomForm
): Promise<{ success: boolean; data?: any; error?: string }> {
  
  const parsedData = wealthWisdomSchema.safeParse(data);

  if (!parsedData.success) {
    return { success: false, error: "Invalid input data." };
  }
  
  const { income, incomeType, ...rest } = parsedData.data;

  const annualIncome = incomeType === 'Monthly' ? income * 12 : income;

  try {
    const recommendations = await generatePersonalizedRecommendations({ ...rest, annualIncome });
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


export async function getNewsUpdates(): Promise<{ success: boolean; data?: any; error?: string }> {
  try {
    const news = await getFinancialNews();
    return { success: true, data: news };
  } catch (error) {
    console.error("Error fetching financial news:", error);
    return { success: false, error: "Failed to fetch financial news." };
  }
}
