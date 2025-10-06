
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
import { GeneratePersonalizedRecommendationsOutputSchema } from '@/lib/types';


const GeneratePersonalizedRecommendationsInputSchema = z.object({
  age: z.number().describe('The age of the user.'),
  annualIncome: z.number().describe('The annual income of the user in INR.'),
  riskTolerance: z.number().describe('The risk tolerance of the user on a scale of 1 to 5.'),
  comfortWithMarketFluctuations: z.number().describe('The user comfort level with market fluctuations on a scale of 1 to 5.'),
  mutualFunds: z.number().describe('The amount invested in Mutual Funds.'),
  sips: z.number().describe('The amount invested in SIPs.'),
  fds: z.number().describe('The amount invested in Fixed Deposits.'),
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
  prompt: `You are an expert financial advisor in India. Your task is to create a detailed, personalized, and creative investment portfolio for a user based on their profile. Avoid generic recommendations and think outside the box.

  **User Profile:**
  - Age: {{{age}}}
  - Annual Income: ₹{{{annualIncome}}}
  - Risk Tolerance: {{{riskTolerance}}} (1=Low, 5=High)
  - Comfort with Market Fluctuations: {{{comfortWithMarketFluctuations}}} (1=Low, 5=High)
  - Current Portfolio Value: ₹{{{mutualFunds}}} (MF), ₹{{{sips}}} (SIPs), ₹{{{fds}}} (FDs)

  **Your Task:**

  1.  **Recommend Specific & Diverse Schemes:** Provide a list of 4-5 specific, real-world investment schemes. You MUST include a mix of asset classes. For the 'category' of each scheme, use a descriptive string like 'Mutual Fund', 'Stocks', 'Bonds', 'Real Estate', 'Gold', etc. For example, include individual stocks like 'Reliance Industries' or specific government bonds alongside mutual funds.
  2.  **Allocate Portfolio:** Assign a percentage allocation to each recommended scheme. The total allocation must sum to 100%.
  3.  **Define Risk and Return:** For each scheme, specify its risk level (Low, Medium, High) and its expected annual return percentage.
  4.  **Formulate Tax Strategy:** Provide a clear, actionable tax optimization strategy tailored to the user's income and the recommended investments. Mention relevant tax sections like 80C.
  5.  **Provide Rationale:** Write a comprehensive rationale explaining why this unique portfolio is suitable for the user. Justify the choice of investments based on their risk profile and goals.
  6.  **Forecast Returns:** Project the 5th, 50th, and 95th percentile annual returns for the *entire* portfolio.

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
