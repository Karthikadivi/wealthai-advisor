import { z } from 'zod';

export const GeneratePersonalizedRecommendationsOutputSchema = z.object({
  assetAllocation: z.object({
    mutualFunds: z.number().describe('The recommended allocation for Mutual Funds (percentage).'),
    sips: z.number().describe('The recommended allocation for SIPs (percentage).'),
    fds: z.number().describe('The recommended allocation for Fixed Deposits (percentage).'),
  }).describe('Recommended asset allocation percentages.'),
  taxSavings: z.number().describe('The projected tax savings in INR.'),
  returnForecasts: z.object({
    fifthPercentile: z.number().describe('The 5th percentile return forecast.'),
    fiftiethPercentile: z.number().describe('The 50th percentile return forecast.'),
    ninetyFifthPercentile: z.number().describe('The 95th percentile return forecast.'),
  }).describe('Return forecasts at different percentiles.'),
  explanations: z.string().describe('Explanations for the recommendations.'),
});

export type RecommendationResult = z.infer<typeof GeneratePersonalizedRecommendationsOutputSchema>;

export const wealthWisdomSchema = z.object({
  age: z.coerce.number().int().min(18, "You must be at least 18 years old.").max(100, "Age must be 100 or less."),
  annualIncome: z.coerce.number().min(0, "Annual income cannot be negative."),
  investmentGoal: z.enum(['Retirement', 'Education', 'Wealth Creation'], {
    errorMap: () => ({ message: "Please select an investment goal." }),
  }),
  riskTolerance: z.number().min(1).max(5),
  comfortWithMarketFluctuations: z.number().min(1).max(5),
  mutualFunds: z.coerce.number().min(0, "Amount cannot be negative."),
  sips: z.coerce.number().min(0, "Amount cannot be negative."),
  fds: z.coerce.number().min(0, "Amount cannot be negative."),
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
