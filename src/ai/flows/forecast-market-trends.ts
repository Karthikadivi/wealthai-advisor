
'use server';
/**
 * @fileOverview This flow acts as a market forecasting agent using RAG.
 * It retrieves historical data and then generates a trend forecast.
 *
 * - forecastMarketTrends - A function that handles the forecasting process.
 * - ForecastMarketTrendsInput - The input type for the function.
 * - ForecastMarketTrendsOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Schemas for the flow's input and output
export const ForecastMarketTrendsInputSchema = z.object({
  query: z.string().describe('The stock ticker or market sector to forecast (e.g., "AAPL", "the technology sector").'),
});
export type ForecastMarketTrendsInput = z.infer<typeof ForecastMarketTrendsInputSchema>;

export const ForecastMarketTrendsOutputSchema = z.object({
  forecast: z.string().describe("A detailed market trend forecast based on the provided historical data. It should include an analysis of the data, key contributing factors, and a future outlook (e.g., bullish, bearish, neutral) with a supporting rationale. The forecast should be formatted in Markdown."),
  dataSummary: z.string().describe("A brief summary of the historical data that was used for the forecast."),
});
export type ForecastMarketTrendsOutput = z.infer<typeof ForecastMarketTrendsOutputSchema>;


// 1. The Retrieval Tool: Simulates fetching data from an external API or database.
const getHistoricalMarketData = ai.defineTool(
  {
    name: 'getHistoricalMarketData',
    description: 'Retrieves historical market data for a given stock ticker or market sector over the last 12 months.',
    inputSchema: z.object({
      topic: z.string().describe('The stock ticker or sector to retrieve data for.'),
    }),
    outputSchema: z.object({
      performanceData: z.array(z.object({
          month: z.string(),
          changePercent: z.number(),
          volume: z.string(),
      })),
    }),
  },
  async (input) => {
    console.log(`[Tool] Fetching historical data for ${input.topic}`);
    // In a real application, this would call a financial data API.
    // For this prototype, we'll return realistic sample data.
    return {
      performanceData: [
        { month: 'Last Month', changePercent: 2.5, volume: 'High' },
        { month: '3 Months Ago', changePercent: -1.2, volume: 'Average' },
        { month: '6 Months Ago', changePercent: 5.8, volume: 'High' },
        { month: '9 Months Ago', changePercent: 3.2, volume: 'Low' },
        { month: '12 Months Ago', changePercent: -4.0, volume: 'Average' },
      ],
    };
  }
);


// 2. The Generation Prompt: Uses the retrieved data to generate an analysis.
const forecastPrompt = ai.definePrompt({
  name: 'forecastPrompt',
  tools: [getHistoricalMarketData], // Makes the tool available to the LLM.
  input: { schema: ForecastMarketTrendsInputSchema },
  output: { schema: ForecastMarketTrendsOutputSchema },
  prompt: `You are an expert financial analyst. Your task is to provide a market trend forecast for the user's query.

  1.  **Use the Tool**: First, you MUST use the 'getHistoricalMarketData' tool to fetch the historical performance data for the user's query: '{{{query}}}'.
  2.  **Analyze and Forecast**: Once you have the data, perform a comprehensive analysis.
      - Summarize the retrieved historical data in the 'dataSummary' field.
      - In the 'forecast' field, provide a detailed forecast. Discuss the historical performance, mention potential market-moving factors (even if hypothetical, e.g., "upcoming earnings reports" or "macro-economic shifts"), and conclude with a future outlook (e.g., Bullish, Bearish, Neutral) and your reasoning.
      - Format the 'forecast' field using Markdown for readability (e.g., use headings, bullet points).
  3.  **CRITICAL**: Respond ONLY with a valid JSON object adhering to the output schema.
  `,
});

// 3. The RAG Flow: Orchestrates the retrieval and generation steps.
const forecastMarketTrendsFlow = ai.defineFlow(
  {
    name: 'forecastMarketTrendsFlow',
    inputSchema: ForecastMarketTrendsInputSchema,
    outputSchema: ForecastMarketTrendsOutputSchema,
  },
  async (input) => {
    const {output} = await forecastPrompt(input);
    return output!;
  }
);

// Wrapper function to be called by the server action
export async function forecastMarketTrends(input: ForecastMarketTrendsInput): Promise<ForecastMarketTrendsOutput> {
  return forecastMarketTrendsFlow(input);
}
