'use server';
/**
 * @fileOverview A chat flow for answering user questions about their investment plan.
 *
 * - investmentChat - A function that handles the chat interaction.
 * - InvestmentChatInput - The input type for the investmentChat function.
 * - InvestmentChatOutput - The return type for the investmentChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {
  WealthWisdomForm,
  GeneratePersonalizedRecommendationsOutputSchema,
  InvestmentChatInputSchema,
  InvestmentChatOutputSchema,
  type InvestmentChatInput,
  type InvestmentChatOutput
} from '@/lib/types';


export async function investmentChat(input: InvestmentChatInput): Promise<InvestmentChatOutput> {
  return investmentChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'investmentChatPrompt',
  input: {schema: InvestmentChatInputSchema},
  output: {schema: InvestmentChatOutputSchema},
  prompt: `You are a helpful financial advisor AI. Your role is to answer the user's questions about their personalized investment plan.
  Use the provided context about their profile, risk assessment, and the generated recommendations to give clear, concise, and relevant answers.
  Do not provide any information or advice that is not directly related to the user's provided financial data.

  ## User Profile:
  - Age: {{{userProfile.age}}}
  - Annual Income: {{{userProfile.income}}} INR ({{{userProfile.incomeType}}})
  - Investment Goal: {{{userProfile.investmentGoal}}}
  - Risk Tolerance: {{{userProfile.riskTolerance}}} (1-5 scale)
  - Comfort with Market Fluctuations: {{{userProfile.comfortWithMarketFluctuations}}} (1-5 scale)

  ## Generated Investment Plan:
  - Recommended Schemes: {{#each recommendationResult.recommendedSchemes}} {{name}} ({{allocation}}%), {{/each}}
  - Tax Strategy: {{{recommendationResult.taxOptimizationStrategy}}}
  - Return Forecasts (5th, 50th, 95th percentile): {{{recommendationResult.returnForecasts.fifthPercentile}}}, {{{recommendationResult.returnForecasts.fiftiethPercentile}}}, {{{recommendationResult.returnForecasts.ninetyFifthPercentile}}}
  - Plan Rationale: {{{recommendationResult.rationale}}}

  ## Conversation History:
  {{#each chatHistory}}
  - {{role}}: {{content}}
  {{/each}}

  ## User's new question:
  {{{userQuery}}}

  Based on all the above information, provide a helpful and accurate response to the user's question.
  `,
});


const investmentChatFlow = ai.defineFlow(
  {
    name: 'investmentChatFlow',
    inputSchema: InvestmentChatInputSchema,
    outputSchema: InvestmentChatOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
