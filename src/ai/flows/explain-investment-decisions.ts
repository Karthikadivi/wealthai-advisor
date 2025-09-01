'use server';
/**
 * @fileOverview Explains the investment decisions made by the GenAI model.
 *
 * - explainInvestmentDecisions - A function that explains the investment decisions.
 * - ExplainInvestmentDecisionsInput - The input type for the explainInvestmentDecisions function.
 * - ExplainInvestmentDecisionsOutput - The return type for the explainInvestmentDecisions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainInvestmentDecisionsInputSchema = z.object({
  allocationRationale: z.string().describe('The detailed reasoning behind the recommended asset allocation.'),
  taxStrategyRationale: z.string().describe('The explanation for the suggested tax-saving strategies.'),
  riskAssessment: z.string().describe('Summary of the user risk assessment.'),
  investmentGoals: z.string().describe('User investment goals (e.g., retirement, education).'),
});
export type ExplainInvestmentDecisionsInput = z.infer<typeof ExplainInvestmentDecisionsInputSchema>;

const ExplainInvestmentDecisionsOutputSchema = z.object({
  explanation: z.string().describe('A comprehensive explanation of the investment recommendations, including asset allocation and tax strategies.'),
});
export type ExplainInvestmentDecisionsOutput = z.infer<typeof ExplainInvestmentDecisionsOutputSchema>;

export async function explainInvestmentDecisions(input: ExplainInvestmentDecisionsInput): Promise<ExplainInvestmentDecisionsOutput> {
  return explainInvestmentDecisionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainInvestmentDecisionsPrompt',
  input: {schema: ExplainInvestmentDecisionsInputSchema},
  output: {schema: ExplainInvestmentDecisionsOutputSchema},
  prompt: `You are a financial advisor explaining investment recommendations to a client.

  Based on the following information, provide a clear and concise explanation of the investment recommendations. Focus on why the recommended asset allocation and tax strategies are suitable for the client's profile and goals.

  Risk Assessment: {{{riskAssessment}}}
  Investment Goals: {{{investmentGoals}}}
  Asset Allocation Rationale: {{{allocationRationale}}}
  Tax Strategy Rationale: {{{taxStrategyRationale}}}

  Explanation:`,
});

const explainInvestmentDecisionsFlow = ai.defineFlow(
  {
    name: 'explainInvestmentDecisionsFlow',
    inputSchema: ExplainInvestmentDecisionsInputSchema,
    outputSchema: ExplainInvestmentDecisionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
