
'use server';
/**
 * @fileOverview This flow acts as a Portfolio Improvement Advisor. It analyzes a user's portfolio against recent financial news and suggests tactical adjustments.
 *
 * - generatePortfolioImprovements - A function that generates improvement suggestions.
 * - GeneratePortfolioImprovementsInput - The input type for the function.
 * - GeneratePortfolioImprovementsOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { GeneratePortfolioImprovementsInputSchema, GeneratePortfolioImprovementsOutputSchema, type GeneratePortfolioImprovementsInput, type GeneratePortfolioImprovementsOutput } from '@/lib/types';


export async function generatePortfolioImprovements(input: GeneratePortfolioImprovementsInput): Promise<GeneratePortfolioImprovementsOutput> {
  return generatePortfolioImprovementsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePortfolioImprovementsPrompt',
  input: {schema: GeneratePortfolioImprovementsInputSchema},
  output: {schema: GeneratePortfolioImprovementsOutputSchema},
  prompt: `You are an expert financial advisor acting as a "Portfolio Improvement Advisor". Your task is to analyze a user's current investment portfolio in the context of recent financial news and suggest actionable improvements.

  **Current Portfolio:**
  - Schemes: {{#each currentPortfolio.recommendedSchemes}}{{name}} ({{allocation}}%, {{category}}), {{/each}}
  - Rationale: {{{currentPortfolio.rationale}}}

  **Recent Financial News:**
  {{#each financialNews.newsItems}}
  - **{{title}}** (Sentiment: {{sentiment}}): {{summary}}
  {{/each}}

  **Your Task:**

  1.  **Analyze News Impact:** Review each news item and consider its potential impact on the user's current portfolio.
  2.  **Generate Suggestions:** Based on the news, generate 2-3 specific, actionable suggestions to improve the portfolio. These could be tactical adjustments, not a complete re-allocation.
      - For example: "Increase allocation to gold-related assets" or "Slightly reduce exposure to the tech sector".
  3.  **Provide Rationale:** For each suggestion, provide a clear rationale that directly links the suggestion to one or more of the news items provided.
  4.  **Assess Impact:** Rate the potential impact of each suggestion as 'High', 'Medium', or 'Low'.
  5.  **Format Output:** Respond **only** with a valid JSON object that strictly adheres to the output schema. Do not add any text before or after the JSON object.
  `,
});

const generatePortfolioImprovementsFlow = ai.defineFlow(
  {
    name: 'generatePortfolioImprovementsFlow',
    inputSchema: GeneratePortfolioImprovementsInputSchema,
    outputSchema: GeneratePortfolioImprovementsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
