
'use server';
/**
 * @fileOverview This flow acts as a Custom Goal Planning Agent.
 * It generates a specialized investment plan for a specific user goal.
 *
 * - generateCustomPlan - A function that handles the generation of a custom plan.
 * - CustomPlanInput - The input type for the function.
 * - CustomPlanOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { CustomPlanInputSchema, CustomPlanOutputSchema, type CustomPlanInput, type CustomPlanOutput } from '@/lib/types';

export async function generateCustomPlan(input: CustomPlanInput): Promise<CustomPlanOutput> {
  return generateCustomPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCustomPlanPrompt',
  input: {schema: CustomPlanInputSchema},
  output: {schema: CustomPlanOutputSchema},
  prompt: `You are an expert financial planner. A user wants to save for a specific goal. Create a simple, actionable investment plan for them.

  **User's Goal:**
  - Goal: {{{goal}}}
  - Target Amount: {{{targetAmount}}}
  - Timeframe: {{{timeline}}} years
  - Risk Tolerance for this goal: {{{riskTolerance}}} (1=Low, 5=High)

  **Your Task:**

  1.  **Calculate Monthly Investment:** Determine the required monthly investment to reach the target amount within the timeline. Assume a reasonable rate of return based on the specified risk tolerance (e.g., Low Risk ~4-6%, Medium Risk ~7-9%, High Risk ~10-12%).
  2.  **Recommend Asset Allocation:** Propose a simple asset allocation mix suitable for the goal's timeframe and risk tolerance. Categories could include 'High-Growth Stocks', 'Index Funds (e.g., S&P 500)', 'Corporate Bonds', 'High-Yield Savings'. The total must be 100%.
  3.  **Provide Actionable Steps:** List 3-4 clear, simple, and actionable next steps for the user. For example: "1. Open a dedicated brokerage account for this goal."
  4.  **Add Important Considerations:** Write a brief paragraph of important considerations or risks, such as market volatility or inflation.
  5.  **Format Output:** Respond **only** with a valid JSON object that strictly adheres to the output schema. Do not add any text before or after the JSON object.
  `,
});

const generateCustomPlanFlow = ai.defineFlow(
  {
    name: 'generateCustomPlanFlow',
    inputSchema: CustomPlanInputSchema,
    outputSchema: CustomPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
