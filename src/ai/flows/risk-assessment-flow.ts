
'use server';
/**
 * @fileOverview This flow acts as a Risk Assessment Agent. It analyzes a user's risk profile and determines investment constraints.
 *
 * - assessRisk - A function that handles the risk assessment.
 * - RiskAssessmentInput - The input type for the assessRisk function.
 * - RiskAssessmentOutput - The return type for the assessRisk function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { RiskAssessmentInputSchema, RiskAssessmentOutputSchema, type RiskAssessmentInput, type RiskAssessmentOutput } from '@/lib/types';


export async function assessRisk(input: RiskAssessmentInput): Promise<RiskAssessmentOutput> {
  return riskAssessmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'riskAssessmentPrompt',
  input: {schema: RiskAssessmentInputSchema},
  output: {schema: RiskAssessmentOutputSchema},
  prompt: `You are a Risk Assessment Agent for a financial advisory firm. Your role is to analyze a user's profile and determine their investment risk constraints.

  **User Profile:**
  - Age: {{{age}}}
  - Self-Assessed Risk Tolerance: {{{riskTolerance}}} (1=Low, 5=High)
  - Self-Assessed Comfort with Market Fluctuations: {{{comfortWithMarketFluctuations}}} (1=Low, 5=High)

  **Your Task:**
  1.  **Analyze the Profile:** Based on the user's age and self-assessed risk levels, provide a concise analysis of their risk profile.
  2.  **Determine Max Equity Exposure:** Based on your analysis, determine a maximum percentage of the user's portfolio that should be allocated to equities (stocks, equity mutual funds). Use the following crude rules as a baseline, but apply your expert judgment:
      - Low risk (1-2): Max 40% equity
      - Medium risk (3): Max 60% equity
      - High risk (4-5): Max 90% equity
      - Adjust downwards for older users.
  3.  **Format Output:** Respond **only** with a valid JSON object that strictly adheres to the output schema. The 'analysis' field should contain your summary, and 'equityMax' should be the determined percentage.
  `,
});

const riskAssessmentFlow = ai.defineFlow(
  {
    name: 'riskAssessmentFlow',
    inputSchema: RiskAssessmentInputSchema,
    outputSchema: RiskAssessmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
