'use server';

/**
 * @fileOverview Generates an engaging and optimized product description or title using AI.
 *
 * - generateProductDescription - A function that generates a product description.
 * - GenerateProductDescriptionInput - The input type for the generateProductDescription function.
 * - GenerateProductDescriptionOutput - The return type for the generateProductDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProductDescriptionInputSchema = z.object({
  keywords: z
    .string()
    .describe('Keywords related to the product, separated by commas.'),
  summary: z.string().describe('A brief summary of the product.'),
  type: z
    .enum(['title', 'description'])
    .describe('The type of content to generate: title or description.'),
});
export type GenerateProductDescriptionInput = z.infer<
  typeof GenerateProductDescriptionInputSchema
>;

const GenerateProductDescriptionOutputSchema = z.object({
  generatedContent: z
    .string()
    .describe('The generated product title or description.'),
});
export type GenerateProductDescriptionOutput = z.infer<
  typeof GenerateProductDescriptionOutputSchema
>;

export async function generateProductDescription(
  input: GenerateProductDescriptionInput
): Promise<GenerateProductDescriptionOutput> {
  return generateProductDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProductDescriptionPrompt',
  input: {schema: GenerateProductDescriptionInputSchema},
  output: {schema: GenerateProductDescriptionOutputSchema},
  prompt: `You are an expert marketing copywriter specializing in writing engaging and optimized product {{type}}s.

  Based on the following keywords and summary, generate a compelling and optimized product {{type}} to improve searchability and attract more buyers.

  Keywords: {{{keywords}}}
  Summary: {{{summary}}}

  Ensure the generated {{type}} is concise, informative, and appealing to potential customers.
  The generated {{type}} must be no more than 20 words if the type is "title".
  The generated {{type}} must be no more than 150 words if the type is "description".`,
});

const generateProductDescriptionFlow = ai.defineFlow(
  {
    name: 'generateProductDescriptionFlow',
    inputSchema: GenerateProductDescriptionInputSchema,
    outputSchema: GenerateProductDescriptionOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
