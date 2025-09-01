'use server';
/**
 * @fileOverview Generates personalized investment recommendations, tax-saving strategies, and return forecasts based on user data.
 *
 * - generatePersonalizedRecommendations - A function that handles the generation of personalized investment recommendations.
 * - GeneratePersonalizedRecommendationsInput - The input type for the generatePersonalizedRecommendations function.
 * - GeneratePersonalizedRecommendationsOutput - The return type for the generatePersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedRecommendationsInputSchema = z.object({
  age: z.number().describe('The age of the user.'),
  annualIncome: z.number().describe('The annual income of the user in INR.'),
  investmentGoal: z.string().describe('The investment goal of the user (e.g., retirement, education).'),
  riskTolerance: z.number().describe('The risk tolerance of the user on a scale of 1 to 5.'),
  comfortWithMarketFluctuations: z.number().describe('The user comfort level with market fluctuations on a scale of 1 to 5.'),
  mutualFunds: z.number().describe('The amount invested in Mutual Funds.'),
  sips: z.number().describe('The amount invested in SIPs.'),
  fds: z.number().describe('The amount invested in Fixed Deposits.'),
});

export type GeneratePersonalizedRecommendationsInput = z.infer<typeof GeneratePersonalizedRecommendationsInputSchema>;

const GeneratePersonalizedRecommendationsOutputSchema = z.object({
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

export type GeneratePersonalizedRecommendationsOutput = z.infer<typeof GeneratePersonalizedRecommendationsOutputSchema>;

export async function generatePersonalizedRecommendations(input: GeneratePersonalizedRecommendationsInput): Promise<GeneratePersonalizedRecommendationsOutput> {
  return generatePersonalizedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedRecommendationsPrompt',
  input: {schema: GeneratePersonalizedRecommendationsInputSchema},
  output: {schema: GeneratePersonalizedRecommendationsOutputSchema},
  prompt: `You are an expert financial advisor specializing in providing personalized investment recommendations to retail investors in India.

  Based on the user's profile, risk appetite, and current portfolio, provide the following:

  - Recommended asset allocation (Mutual Funds, SIPs, FDs) as percentages.
  - Projected tax savings in INR.
  - Return forecasts (5th, 50th, and 95th percentiles).
  - Explanations for the recommendations, focusing on tax efficiency and risk management.

  User Profile:
  - Age: {{{age}}}
  - Annual Income: {{{annualIncome}}} INR
  - Investment Goal: {{{investmentGoal}}}

  Risk Appetite:
  - Risk Tolerance: {{{riskTolerance}}} (1-5 scale)
  - Comfort with Market Fluctuations: {{{comfortWithMarketFluctuations}}} (1-5 scale)

  Current Portfolio:
  - Mutual Funds: {{{mutualFunds}}} INR
  - SIPs: {{{sips}}} INR
  - FDs: {{{fds}}} INR

  Provide the response in JSON format, adhering to the following schema:
  ${JSON.stringify(GeneratePersonalizedRecommendationsOutputSchema.describe('JSON Schema for personalized investment recommendations'))}
  `,
});

const generatePersonalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedRecommendationsFlow',
    inputSchema: GeneratePersonalizedRecommendationsInputSchema,
    outputSchema: GeneratePersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
