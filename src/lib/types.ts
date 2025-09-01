import { z } from 'zod';
import type { GeneratePersonalizedRecommendationsOutput } from '@/ai/flows/generate-personalized-recommendations';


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

export type RecommendationResult = GeneratePersonalizedRecommendationsOutput;
