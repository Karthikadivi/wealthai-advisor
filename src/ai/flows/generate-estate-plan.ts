
'use server';
/**
 * @fileOverview This flow acts as an Estate Planning Agent. It generates a high-level estate plan based on user data.
 *
 * - generateEstatePlan - A function that handles the generation of an estate plan.
 * - GenerateEstatePlanInput - The input type for the generateEstatePlan function.
 * - GenerateEstatePlanOutput - The return type for the generateEstatePlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateEstatePlanInputSchema = z.object({
  age: z.number().describe('The age of the user.'),
  country: z.string().describe('The country of residence of the user.'),
  netWorth: z.string().describe('The estimated net worth of the user (e.g., "$1M-$3M").'),
  hasChildren: z.boolean().describe('Whether the user has children.'),
});
export type GenerateEstatePlanInput = z.infer<typeof GenerateEstatePlanInputSchema>;

const EstatePlanDocumentSchema = z.object({
    name: z.string().describe("The name of the recommended document (e.g., 'Last Will and Testament')."),
    description: z.string().describe("A brief explanation of what this document does."),
    priority: z.enum(['High', 'Medium', 'Low']).describe("The priority of creating this document."),
});

const GenerateEstatePlanOutputSchema = z.object({
    recommendedDocuments: z.array(EstatePlanDocumentSchema).describe('A list of essential estate planning documents.'),
    generalAdvice: z.array(z.string()).describe('A list of general advice points for estate planning.'),
    countrySpecificConsiderations: z.string().describe('Specific advice related to the user\'s country of residence.'),
});
export type GenerateEstatePlanOutput = z.infer<typeof GenerateEstatePlanOutputSchema>;


export async function generateEstatePlan(input: GenerateEstatePlanInput): Promise<GenerateEstatePlanOutput> {
  return generateEstatePlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateEstatePlanPrompt',
  input: {schema: GenerateEstatePlanInputSchema},
  output: {schema: GenerateEstatePlanOutputSchema},
  prompt: `You are an expert estate planning advisor. Your task is to provide a high-level estate plan for a user based on their profile.

  **User Profile:**
  - Age: {{{age}}}
  - Country of Residence: {{{country}}}
  - Estimated Net Worth: {{{netWorth}}}
  - Has Children: {{{hasChildren}}}

  **Your Task:**

  1.  **Recommend Essential Documents:** Provide a list of 3-4 essential estate planning documents (e.g., Will, Power of Attorney, Trust). For each, provide a brief description and a priority level (High, Medium, Low).
  2.  **Provide General Advice:** Offer a few bullet points of general, actionable advice for someone with this profile starting their estate plan.
  3.  **Country-Specific Considerations:** Provide a brief note on any key estate planning considerations specific to the user's country (e.g., inheritance tax, probate process). Keep it high-level.
  4.  **Format Output:** Respond **only** with a valid JSON object that strictly adheres to the output schema. Do not add any text before or after the JSON object.
  `,
});

const generateEstatePlanFlow = ai.defineFlow(
  {
    name: 'generateEstatePlanFlow',
    inputSchema: GenerateEstatePlanInputSchema,
    outputSchema: GenerateEstatePlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
