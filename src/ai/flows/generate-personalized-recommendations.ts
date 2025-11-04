
'use server';
/**
 * @fileOverview This flow acts as an Allocation Agent. It generates personalized investment recommendations based on user data and risk analysis.
 *
 * - generatePersonalizedRecommendations - A function that handles the generation of personalized investment recommendations.
 * - GeneratePersonalizedRecommendationsInput - The input type for the generatePersonalizedRecommendations function.
 * - GeneratePersonalizedRecommendationsOutput - The return type for the generatePersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { GeneratePersonalizedRecommendationsOutputSchema } from '@/lib/types';


const GeneratePersonalizedRecommendationsInputSchema = z.object({
  age: z.number().describe('The age of the user.'),
  annualIncome: z.number().describe('The annual income of the user in INR.'),
  riskTolerance: z.number().describe('The risk tolerance of the user on a scale of 1 to 5.'),
  comfortWithMarketFluctuations: z.number().describe('The user comfort level with market fluctuations on a scale of 1 to 5.'),
  mutualFunds: z.number().describe('The amount invested in Mutual Funds.'),
  sips: z.number().describe('The amount invested in SIPs.'),
  fds: z.number().describe('The amount invested in Fixed Deposits.'),
  riskAnalysis: z.string().describe('The analysis from the Risk Assessment Agent, including max equity exposure.'),
});

export type GeneratePersonalizedRecommendationsInput = z.infer<typeof GeneratePersonalizedRecommendationsInputSchema>;
export type GeneratePersonalizedRecommendationsOutput = z.infer<typeof GeneratePersonalizedRecommendationsOutputSchema>;

export async function generatePersonalizedRecommendations(input: GeneratePersonalizedRecommendationsInput): Promise<GeneratePersonalizedRecommendationsOutput> {
  return generatePersonalizedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedRecommendationsPrompt',
  input: {schema: GeneratePersonalizedRecommendationsInputSchema},
  output: {schema: GeneratePersonalizedRecommendationsOutputSchema},
  prompt: `You are an expert financial advisor in India, acting as the 'Allocation Agent'. Your task is to create a detailed, personalized investment portfolio for a user based on their profile and a prior risk analysis.

  **User Profile:**
  - Age: {{{age}}}
  - Annual Income: ₹{{{annualIncome}}}
  - Stated Risk Tolerance: {{{riskTolerance}}} (1=Low, 5=High)
  - Stated Comfort with Market Fluctuations: {{{comfortWithMarketFluctuations}}} (1=Low, 5=High)
  - Current Portfolio Value: ₹{{{mutualFunds}}} (MF), ₹{{{sips}}} (SIPs), ₹{{{fds}}} (FDs)

  **Risk Analysis from Risk Agent:**
  - {{{riskAnalysis}}}

  **Your Task:**

  1.  **Respect Risk Constraints:** Strictly adhere to the constraints provided by the Risk Agent.
  2.  **Recommend Specific & Diverse Schemes:** Provide a list of 8-10 specific, real-world investment schemes. You MUST include a mix of asset classes (e.g., 'Mutual Fund', 'Stocks', 'Bonds', 'Real Estate', 'Gold').
  3.  **Allocate Portfolio:** Assign a percentage allocation to each recommended scheme. The total allocation must sum to 100%.
  4.  **Define Risk and Return:** For each scheme, specify its risk level (Low, Medium, High) and its expected annual return percentage.
  5.  **Formulate Tax Strategy:** Provide a clear, actionable tax optimization strategy tailored to the user's income and the recommended investments. Mention relevant tax sections like 80C.
  6.  **Provide Rationale:** Write a comprehensive rationale for the entire plan.
  7.  **Forecast Returns:** Project the 5th, 50th, and 95th percentile annual returns for the *entire* portfolio.

  **CRITICAL:** Respond **only** with a valid JSON object that strictly adheres to the output schema. Do not add any text before or after the JSON object.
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
