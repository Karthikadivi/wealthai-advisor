'use server';
/**
 * @fileOverview Fetches and summarizes recent financial news.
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
  prompt: `You are a global financial news aggregator. Your task is to provide a list of 5 recent, relevant, and impactful financial news articles from today.

  **Instructions:**

  1.  **Find 5 Articles:** Find 5 significant news articles from the last 24 hours related to the global stock market, economy, or major international companies.
  2.  **Use Reputable Sources:** Prioritize sources like Reuters, Bloomberg, The Wall Street Journal, Financial Times, etc.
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
