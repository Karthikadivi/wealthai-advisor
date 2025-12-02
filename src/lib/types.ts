
import { z } from 'zod';

const RecommendedSchemeSchema = z.object({
  name: z.string().describe('The name of the recommended investment scheme (e.g., "SBI Bluechip Fund").'),
  category: z.string().describe('The category of the investment (e.g., "Mutual Fund", "Stocks", "Bonds").'),
  allocation: z.number().describe('The percentage of the portfolio allocated to this scheme.'),
  risk: z.enum(['Low', 'Medium', 'High']).describe('The risk level of the scheme.'),
  expectedReturn: z.number().describe('The expected annual return percentage for this scheme.'),
});

export const GeneratePersonalizedRecommendationsOutputSchema = z.object({
  recommendedSchemes: z.array(RecommendedSchemeSchema).describe('A list of specific investment schemes recommended for the user.'),
  taxOptimizationStrategy: z.string().describe('A detailed explanation of the tax optimization strategies relevant to the recommended portfolio.'),
  rationale: z.string().describe('The overall rationale for the recommended portfolio, explaining how it aligns with the user\'s goals and risk profile.'),
  returnForecasts: z.object({
    fifthPercentile: z.number().describe('The 5th percentile return forecast for the entire portfolio.'),
    fiftiethPercentile: z.number().describe('The 50th percentile return forecast for the entire portfolio.'),
    ninetyFifthPercentile: z.number().describe('The 95th percentile return forecast for the entire portfolio.'),
  }).describe('Return forecasts for the entire portfolio at different percentiles.'),
});

export type GeneratePersonalizedRecommendationsOutput = z.infer<typeof GeneratePersonalizedRecommendationsOutputSchema>;
export type RecommendationResult = z.infer<typeof GeneratePersonalizedRecommendationsOutputSchema>;

export const wealthWisdomSchema = z.object({
  goals: z.array(z.string()).min(1, "Please select at least one goal."),
  country: z.string({ required_error: "Please select your country of residence." }).min(1, "Please enter your country of residence."),
  age: z.coerce.number({ required_error: "Please select your age." }).int().min(18, "You must be at least 18 years old.").max(100, "Age must be 100 or less."),
  firstName: z.string().min(1, "Please enter your first name."),
  netWorth: z.string({ required_error: "Please select your estimated net worth." }),
  currency: z.string(),
  income: z.coerce.number({ required_error: "Please enter your income." }).min(0, "Income cannot be negative."),
  riskTolerance: z.coerce.number({ required_error: "Please select your risk appetite." }).min(1, "Please select a risk preference.").max(5),
  comfortWithMarketFluctuations: z.number().min(1).max(5),
  portfolioStatus: z.enum(['beginner', 'existing']),
  mutualFunds: z.coerce.number().min(0, "Amount cannot be negative.").default(0),
  sips: z.coerce.number().min(0, "Amount cannot be negative.").default(0),
  fds: z.coerce.number().min(0, "Amount cannot be negative.").default(0),
});

export type WealthWisdomForm = z.infer<typeof wealthWisdomSchema>;

const ChatMessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

export const InvestmentChatInputSchema = z.object({
  chatHistory: z.array(ChatMessageSchema).describe('The history of the chat conversation.'),
  userQuery: z.string().describe('The latest query from the user.'),
  recommendationResult: GeneratePersonalizedRecommendationsOutputSchema,
  userProfile: z.custom<WealthWisdomForm>(),
});

export type InvestmentChatInput = z.infer<typeof InvestmentChatInputSchema>;

export const InvestmentChatOutputSchema = z.object({
  response: z.string().describe("The AI's response to the user's query."),
});

export type InvestmentChatOutput = z.infer<typeof InvestmentChatOutputSchema>;


export const FinancialNewsOutputSchema = z.object({
  newsItems: z.array(z.object({
    title: z.string().describe("The headline of the news article."),
    summary: z.string().describe("A brief summary of the news article."),
    source: z.string().describe("The source of the news article (e.g., 'Livemint')."),
    url: z.string().url().describe("The URL to the full news article."),
    sentiment: z.enum(['Positive', 'Negative', 'Neutral']).describe("The market sentiment of the news.")
  }))
});

export type FinancialNewsOutput = z.infer<typeof FinancialNewsOutputSchema>;


const ExplainInvestmentDecisionsInputSchema = z.object({
  allocationRationale: z.string().describe('The detailed reasoning behind the recommended asset allocation.'),
  taxStrategyRationale: z.string().describe('The explanation for the suggested tax-saving strategies.'),
  riskAssessment: z.string().describe('Summary of the user risk assessment.'),
});
export type ExplainInvestmentDecisionsInput = z.infer<typeof ExplainInvestmentDecisionsInputSchema>;

export const ExplainInvestmentDecisionsOutputSchema = z.object({
  explanation: z.string().describe('A comprehensive explanation of the investment recommendations, including asset allocation and tax strategies.'),
});
export type ExplainInvestmentDecisionsOutput = z.infer<typeof ExplainInvestmentDecisionsOutputSchema>;


export const RiskAssessmentInputSchema = z.object({
    age: z.number().describe('The age of the user.'),
    riskTolerance: z.number().describe('The risk tolerance of the user on a scale of 1 to 5.'),
    comfortWithMarketFluctuations: z.number().describe('The user comfort level with market fluctuations on a scale of 1 to 5.'),
});
export type RiskAssessmentInput = z.infer<typeof RiskAssessmentInputSchema>;

export const RiskAssessmentOutputSchema = z.object({
    analysis: z.string().describe("A detailed analysis of the user's risk profile, including recommended maximum equity exposure percentage."),
    equityMax: z.number().describe("The maximum recommended percentage of portfolio allocation to equities.")
});
export type RiskAssessmentOutput = z.infer<typeof RiskAssessmentOutputSchema>;
    
export const GenerateEstatePlanInputSchema = z.object({
  age: z.number().describe('The age of the user.'),
  country: z.string().describe('The country of residence of the user.'),
  netWorth: z.string().describe('The estimated net worth of the user (e.g., "$1M-$3M").'),
  hasChildren: z.boolean().describe('Whether the user has children.'),
});
export type GenerateEstatePlanInput = z.infer<typeof GenerateEstatePlanInputSchema>;

const EstatePlanDocumentSchema = z.object({
    name: z.string().describe("The name of the recommended document (e.g., 'Last Will and Testament')."),
    description: z.string().describe("A brief explanation of what this document does."),
    priority: z.enum(['High', 'Medium', 'Low']).describe("The priority of creating this document."),
});

export const GenerateEstatePlanOutputSchema = z.object({
    recommendedDocuments: z.array(EstatePlanDocumentSchema).describe('A list of essential estate planning documents.'),
    generalAdvice: z.array(z.string()).describe('A list of general advice points for estate planning.'),
    countrySpecificConsiderations: z.string().describe('Specific advice related to the user\'s country of residence.'),
});
export type GenerateEstatePlanOutput = z.infer<typeof GenerateEstatePlanOutputSchema>;

export const GeneratePortfolioImprovementsInputSchema = z.object({
  currentPortfolio: GeneratePersonalizedRecommendationsOutputSchema.describe("The user's current investment portfolio."),
  financialNews: FinancialNewsOutputSchema.describe("A collection of recent financial news articles."),
});
export type GeneratePortfolioImprovementsInput = z.infer<typeof GeneratePortfolioImprovementsInputSchema>;

export const GeneratePortfolioImprovementsOutputSchema = z.object({
  improvements: z.array(z.object({
    suggestion: z.string().describe("A specific, actionable suggestion for improving the portfolio."),
    rationale: z.string().describe("The reasoning for the suggestion, directly referencing the provided news and market context."),
    impact: z.enum(['High', 'Medium', 'Low']).describe("The potential impact of this change on the portfolio."),
  })).describe("A list of suggested improvements for the user's portfolio."),
});
export type GeneratePortfolioImprovementsOutput = z.infer<typeof GeneratePortfolioImprovementsOutputSchema>;


export const CustomPlanInputSchema = z.object({
  goal: z.string().min(3, "Goal description is too short.").describe("The user's financial goal (e.g., 'Wedding', 'Dream Vacation')."),
  targetAmount: z.coerce.number().min(1, "Target amount must be positive.").describe("The estimated cost of the goal."),
  timeline: z.coerce.number().int().min(1, "Timeline must be at least 1 year.").describe("The number of years to achieve the goal."),
  riskTolerance: z.number().min(1).max(5).describe("The user's risk tolerance for this specific goal (1-5)."),
});
export type CustomPlanInput = z.infer<typeof CustomPlanInputSchema>;

const CustomPlanAllocationSchema = z.object({
    category: z.string().describe("Asset class (e.g., 'High-Growth Stocks', 'Corporate Bonds')."),
    percentage: z.number().describe("Percentage allocation for this asset class."),
});

export const CustomPlanOutputSchema = z.object({
  monthlyInvestment: z.number().describe("The suggested monthly investment amount."),
  assetAllocation: z.array(CustomPlanAllocationSchema).describe("The recommended asset allocation to reach the goal."),
  actionableSteps: z.array(z.string()).describe("A list of clear, actionable steps the user should take."),
  importantConsiderations: z.string().describe("Key considerations and potential risks for this plan."),
});
export type CustomPlanOutput = z.infer<typeof CustomPlanOutputSchema>;

export const GenerateRetirementPlanInputSchema = z.object({
  currentAge: z.coerce.number().int().min(18, "Current age must be at least 18."),
  retirementAge: z.coerce.number().int().min(19, "Retirement age must be after current age."),
  lifeExpectancy: z.coerce.number().int().min(50, "Life expectancy seems too low."),
  socialSecurity: z.coerce.number().min(0, "Cannot be negative."),
  pension: z.coerce.number().min(0, "Cannot be negative."),
}).refine(data => data.retirementAge > data.currentAge, {
  message: "Retirement age must be greater than current age.",
  path: ["retirementAge"],
});
export type GenerateRetirementPlanInput = z.infer<typeof GenerateRetirementPlanInputSchema>;

const RetirementChartDataSchema = z.object({
  year: z.string().describe("The year for the data point."),
  projectedValue: z.number().describe("The projected portfolio value for that year."),
});

export const GenerateRetirementPlanOutputSchema = z.object({
  successProbability: z.number().min(0).max(100).describe("The percentage chance of the retirement plan succeeding."),
  chartData: z.array(RetirementChartDataSchema).describe("The data points for the retirement projection chart."),
});
export type GenerateRetirementPlanOutput = z.infer<typeof GenerateRetirementPlanOutputSchema>;


export const ForecastMarketTrendsInputSchema = z.object({
  query: z.string().min(1, "Please enter a stock ticker or market sector."),
});
export type ForecastMarketTrendsInput = z.infer<typeof ForecastMarketTrendsInputSchema>;

export const ForecastMarketTrendsOutputSchema = z.object({
  forecast: z.string().describe("A detailed market trend forecast based on the provided historical data. It should include an analysis of the data, key contributing factors, and a future outlook (e.g., bullish, bearish, neutral) with a supporting rationale. The forecast should be formatted in Markdown."),
  dataSummary: z.string().describe("A brief summary of the historical data that was used for the forecast."),
});
export type ForecastMarketTrendsOutput = z.infer<typeof ForecastMarketTrendsOutputSchema>;

    