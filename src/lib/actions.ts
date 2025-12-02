
"use server";

import { generatePersonalizedRecommendations } from "@/ai/flows/generate-personalized-recommendations";
import { explainInvestmentDecisions } from "@/ai/flows/explain-investment-decisions";
import { investmentChat } from "@/ai/flows/investment-chat-flow";
import { getFinancialNews } from "@/ai/flows/get-financial-news";
import { assessRisk } from "@/ai/flows/risk-assessment-flow";
import { generateEstatePlan } from "@/ai/flows/generate-estate-plan";
import { generatePortfolioImprovements } from "@/ai/flows/generate-portfolio-improvements";
import { generateCustomPlan } from "@/ai/flows/generate-custom-plan";
import { generateRetirementPlan } from "@/ai/flows/generate-retirement-plan";
import { forecastMarketTrends } from "@/ai/flows/forecast-market-trends";
import { wealthWisdomSchema, type WealthWisdomForm, InvestmentChatInputSchema, type InvestmentChatInput, GeneratePersonalizedRecommendationsOutput, ExplainInvestmentDecisionsOutput, GenerateEstatePlanInputSchema, type GenerateEstatePlanInput, GeneratePortfolioImprovementsInput, CustomPlanInputSchema, type CustomPlanInput, GenerateRetirementPlanInputSchema, type GenerateRetirementPlanInput, ForecastMarketTrendsInputSchema, type ForecastMarketTrendsInput, ForecastMarketTrendsOutput } from "./types";

export async function getRecommendations(
  data: WealthWisdomForm
): Promise<ReadableStream<string>> {
  
  const parsedData = wealthWisdomSchema.safeParse(data);

  const { readable, writable } = new TransformStream();
  const writer = writable.getWriter();
  const encoder = new TextEncoder();

  const write = (data: { key: string; data: any; }) => {
    writer.write(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));
  };

  (async () => {
    if (!parsedData.success) {
      write({key: 'error', data: { error: "Invalid input data." }});
      writer.close();
      return;
    }
    
    const formData = parsedData.data;
  
    try {
      // Agent 1: Risk Assessment
      const riskAssessmentResult = await assessRisk({
        age: formData.age,
        riskTolerance: formData.riskTolerance,
        comfortWithMarketFluctuations: formData.comfortWithMarketFluctuations
      });

      // Agent 2: Generate Recommendations (Allocation Agent)
      const recommendations: GeneratePersonalizedRecommendationsOutput = await generatePersonalizedRecommendations({
        age: formData.age,
        annualIncome: formData.income,
        riskTolerance: formData.riskTolerance,
        comfortWithMarketFluctuations: formData.comfortWithMarketFluctuations,
        mutualFunds: formData.mutualFunds || 0,
        sips: formData.sips || 0,
        fds: formData.fds || 0,
        riskAnalysis: riskAssessmentResult.analysis,
      });
      write({key: 'recommendations', data: recommendations});

      // Agent 3: Explain Decisions
      const explanation: ExplainInvestmentDecisionsOutput = await explainInvestmentDecisions({
        allocationRationale: recommendations.rationale,
        taxStrategyRationale: recommendations.taxOptimizationStrategy,
        riskAssessment: riskAssessmentResult.analysis,
      });
      
      const finalResult = {
        ...recommendations,
        rationale: explanation.explanation
      };

      write({key: 'explanation', data: finalResult });

    } catch (error) {
      console.error("Error generating recommendations:", error);
      const errorMessage = error instanceof Error ? error.message : "Failed to generate recommendations. Please try again.";
      write({key: 'error', data: { error: errorMessage }});
    } finally {
      writer.close();
    }
  })();

  return readable;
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

export async function getEstatePlan(
  data: GenerateEstatePlanInput
): Promise<{ success: boolean; data?: any; error?: string }> {
  const parsedData = GenerateEstatePlanInputSchema.safeParse(data);

  if (!parsedData.success) {
    return { success: false, error: "Invalid input data for estate plan." };
  }

  try {
    const response = await generateEstatePlan(parsedData.data);
    return { success: true, data: response };
  } catch (error) {
    console.error("Error generating estate plan:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to generate estate plan. Please try again.";
    return { success: false, error: errorMessage };
  }
}


export async function getPortfolioImprovements(
  data: GeneratePortfolioImprovementsInput
): Promise<{ success: boolean; data?: any; error?: string }> {
  try {
    // 1. Fetch the latest financial news.
    const newsResult = await getNewsUpdates();
    if (!newsResult.success || !newsResult.data) {
      return { success: false, error: "Could not fetch financial news to generate improvements." };
    }
    
    // 2. Assemble the full input for the AI flow.
    const flowInput: GeneratePortfolioImprovementsInput = {
      currentPortfolio: data.currentPortfolio,
      financialNews: newsResult.data,
    };
    
    // 3. Call the AI flow with the complete, valid data structure.
    const improvements = await generatePortfolioImprovements(flowInput);
    return { success: true, data: improvements };

  } catch (error) {
    console.error("Error generating portfolio improvements:", error);
    
    let errorMessage = "Failed to generate improvements. Please try again.";
    if (error instanceof Error) {
      errorMessage = error.message;
    }
    
    if (error && typeof error === 'object' && 'issues' in error) {
      errorMessage = "There was an issue with the data format for portfolio improvements.";
    }

    return { success: false, error: errorMessage };
  }
}

export async function getCustomPlan(
  data: CustomPlanInput
): Promise<{ success: boolean; data?: any; error?: string }> {
  const parsedData = CustomPlanInputSchema.safeParse(data);

  if (!parsedData.success) {
    return { success: false, error: "Invalid input for custom plan." };
  }

  try {
    const response = await generateCustomPlan(parsedData.data);
    return { success: true, data: response };
  } catch (error) {
    console.error("Error generating custom plan:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to generate custom plan. Please try again.";
    return { success: false, error: errorMessage };
  }
}


export async function getRetirementPlan(
  data: GenerateRetirementPlanInput
): Promise<{ success: boolean; data?: any; error?: string }> {
  const parsedData = GenerateRetirementPlanInputSchema.safeParse(data);

  if (!parsedData.success) {
    return { success: false, error: "Invalid input for retirement plan." };
  }

  try {
    const response = await generateRetirementPlan(parsedData.data);
    return { success: true, data: response };
  } catch (error) {    console.error("Error generating retirement plan:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to generate retirement plan. Please try again.";
    return { success: false, error: errorMessage };
  }
}

export async function getMarketForecast(
  data: ForecastMarketTrendsInput
): Promise<{ success: boolean; data?: ForecastMarketTrendsOutput; error?: string }> {
  const parsedData = ForecastMarketTrendsInputSchema.safeParse(data);

  if (!parsedData.success) {
    return { success: false, error: "Invalid input for market forecast." };
  }

  try {
    const response = await forecastMarketTrends(parsedData.data);
    return { success: true, data: response };
  } catch (error) {
    console.error("Error generating market forecast:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to generate market forecast. Please try again.";
    return { success: false, error: errorMessage };
  }
}

    