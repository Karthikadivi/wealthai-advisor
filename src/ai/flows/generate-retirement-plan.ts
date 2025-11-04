
'use server';
/**
 * @fileOverview This flow acts as a Retirement Planning Agent. 
 * It runs simulations to forecast retirement success.
 *
 * - generateRetirementPlan - A function that handles the generation of a retirement plan.
 * - GenerateRetirementPlanInput - The input type for the function.
 * - GenerateRetirementPlanOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { GenerateRetirementPlanInputSchema, GenerateRetirementPlanOutputSchema, type GenerateRetirementPlanInput, type GenerateRetirementPlanOutput } from '@/lib/types';


export async function generateRetirementPlan(input: GenerateRetirementPlanInput): Promise<GenerateRetirementPlanOutput> {
  return generateRetirementPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRetirementPlanPrompt',
  input: {schema: GenerateRetirementPlanInputSchema},
  output: {schema: GenerateRetirementPlanOutputSchema},
  prompt: `You are an expert retirement planning AI. Your task is to run a simulation to determine the likelihood of a user's retirement plan succeeding.

  **User's Scenario:**
  - Current Age: {{{currentAge}}}
  - Retirement Age: {{{retirementAge}}}
  - Life Expectancy: {{{lifeExpectancy}}}
  - Annual Social Security: {{{socialSecurity}}}
  - Annual Pension/Other Income: {{{pension}}}

  **Simulation Task:**

  1.  **Run 1,000 Simulations:** Simulate the user's financial future 1,000 times based on various market conditions (e.g., bull markets, bear markets, average growth).
  2.  **Calculate Success Probability:** Determine the percentage of simulations where the user's funds last until their life expectancy. This is the 'successProbability'.
  3.  **Generate Chart Data:** Create a time-series dataset for a chart. 
      - The series should start 5 years from now and have 7 data points, each 5 years apart.
      - Each data point must have a 'year' and a 'projectedValue' (the median portfolio value from your simulations for that year).
      - The 'projectedValue' should show a general upward trend, but with some variability to look realistic. Start with a base of around $1M and grow it.
  4.  **Format Output:** Respond **only** with a valid JSON object that strictly adheres to the output schema. Do not add any text before or after the JSON object.
  `,
});

const generateRetirementPlanFlow = ai.defineFlow(
  {
    name: 'generateRetirementPlanFlow',
    inputSchema: GenerateRetirementPlanInputSchema,
    outputSchema: GenerateRetirementPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
