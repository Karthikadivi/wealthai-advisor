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
import {WealthWisdomForm, GeneratePersonalizedRecommendationsOutputSchema} from '@/lib/types';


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
  - Annual Income: {{{userProfile.annualIncome}}} INR
  - Investment Goal: {{{userProfile.investmentGoal}}}
  - Risk Tolerance: {{{userProfile.riskTolerance}}} (1-5 scale)
  - Comfort with Market Fluctuations: {{{userProfile.comfortWithMarketFluctuations}}} (1-5 scale)

  ## Generated Investment Plan:
  - Asset Allocation: Mutual Funds: {{{recommendationResult.assetAllocation.mutualFunds}}}%, SIPs: {{{recommendationResult.assetAllocation.sips}}}%, FDs: {{{recommendationResult.assetAllocation.fds}}}%
  - Projected Tax Savings: {{{recommendationResult.taxSavings}}} INR
  - Return Forecasts (5th, 50th, 95th percentile): {{{recommendationResult.returnForecasts.fifthPercentile}}}, {{{recommendationResult.returnForecasts.fiftiethPercentile}}}, {{{recommendationResult.returnForecasts.ninetyFifthPercentile}}}
  - Plan Explanations: {{{recommendationResult.explanations}}}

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
