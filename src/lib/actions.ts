
"use server";

import { generatePersonalizedRecommendations } from "@/ai/flows/generate-personalized-recommendations";
import { explainInvestmentDecisions } from "@/ai/flows/explain-investment-decisions";
import { investmentChat } from "@/ai/flows/investment-chat-flow";
import { getFinancialNews } from "@/ai/flows/get-financial-news";
import { wealthWisdomSchema, type WealthWisdomForm, InvestmentChatInputSchema, type InvestmentChatInput, GeneratePersonalizedRecommendationsOutput, ExplainInvestmentDecisionsOutput } from "./types";
import { Stream } from "@genkit-ai/next";

export async function getRecommendations(
  data: WealthWisdomForm
): Promise<Stream<{key: string; data: any}>> {
  
  const parsedData = wealthWisdomSchema.safeParse(data);

  const stream = new Stream<{key: string; data: any}>(async (stream) => {
    if (!parsedData.success) {
      stream.write({key: 'error', data: { error: "Invalid input data." }});
      stream.end();
      return;
    }
    
    const { income, riskTolerance, ...rest } = parsedData.data;
  
    const annualIncome = income;

    try {
      // Agent 1: Generate Recommendations
      const recommendations: GeneratePersonalizedRecommendationsOutput = await generatePersonalizedRecommendations({ ...rest, riskTolerance, annualIncome, comfortWithMarketFluctuations: rest.comfortWithMarketFluctuations || riskTolerance, mutualFunds: rest.mutualFunds || 0, sips: rest.sips || 0, fds: rest.fds || 0 });
      stream.write({key: 'recommendations', data: recommendations});

      // Agent 2: Explain Decisions
      const riskAssessment = `User has a risk tolerance of ${riskTolerance} out of 5.`;
      const explanation: ExplainInvestmentDecisionsOutput = await explainInvestmentDecisions({
        allocationRationale: recommendations.rationale,
        taxStrategyRationale: recommendations.taxOptimizationStrategy,
        riskAssessment: riskAssessment,
      });
      
      const finalResult = {
        ...recommendations,
        rationale: explanation.explanation
      };

      stream.write({key: 'explanation', data: finalResult });

    } catch (error) {
      console.error("Error generating recommendations:", error);
      stream.write({key: 'error', data: { error: "Failed to generate recommendations. Please try again." }});
    } finally {
      stream.end();
    }
  });

  return stream;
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
