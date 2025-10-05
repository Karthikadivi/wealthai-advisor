'use server';
/**
 * @fileOverview Fetches and summarizes recent financial news from India.
 *
 * - getFinancialNews - A function that returns a list of recent financial news articles.
 * - FinancialNewsOutput - The return type for the getFinancialNews function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { FinancialNewsOutputSchema, type FinancialNewsOutput } from '@/lib/types';

export async function getFinancialNews(): Promise<FinancialNewsOutput> {
  return getFinancialNewsFlow();
}

const prompt = ai.definePrompt({
  name: 'getFinancialNewsPrompt',
  output: {schema: FinancialNewsOutputSchema},
  prompt: `You are a financial news aggregator for the Indian market. Your task is to provide a list of 5 recent, relevant, and impactful financial news articles.

  **Instructions:**

  1.  **Find 5 Articles:** Find 5 significant news articles from the last 24-48 hours related to the Indian stock market, economy, or major companies.
  2.  **Use Reputable Sources:** Prioritize sources like The Economic Times, Livemint, Business Standard, Moneycontrol, etc.
  3.  **Summarize:** For each article, provide a concise 2-3 sentence summary.
  4.  **Determine Sentiment:** For each article, assess the market sentiment as 'Positive', 'Negative', or 'Neutral'.
  5.  **Format Output:** Respond **only** with a valid JSON object that strictly adheres to the FinancialNewsOutput schema. Do not add any text before or after the JSON object.
  `,
});

const getFinancialNewsFlow = ai.defineFlow(
  {
    name: 'getFinancialNewsFlow',
    outputSchema: FinancialNewsOutputSchema,
  },
  async () => {
    const {output} = await prompt();
    return output!;
  }
);
