'use server';

/**
 * @fileOverview Summarizes the provenance of an herb product given its batch ID.
 *
 * - summarizeProvenance - A function that takes a batch ID and returns a summarized provenance report.
 * - SummarizeProvenanceInput - The input type for the summarizeProvenance function.
 * - SummarizeProvenanceOutput - The return type for the summarizeProvenance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeProvenanceInputSchema = z.object({
  batchId: z.string().describe('The unique identifier for the herb batch.'),
});
export type SummarizeProvenanceInput = z.infer<typeof SummarizeProvenanceInputSchema>;

const SummarizeProvenanceOutputSchema = z.object({
  summary: z.string().describe('A summary of the herb product provenance, including collection details, lab results, and processing steps.'),
});
export type SummarizeProvenanceOutput = z.infer<typeof SummarizeProvenanceOutputSchema>;

export async function summarizeProvenance(input: SummarizeProvenanceInput): Promise<SummarizeProvenanceOutput> {
  return summarizeProvenanceFlow(input);
}

const summarizeProvenancePrompt = ai.definePrompt({
  name: 'summarizeProvenancePrompt',
  input: {schema: SummarizeProvenanceInputSchema},
  output: {schema: SummarizeProvenanceOutputSchema},
  prompt: `You are an expert in herbal product provenance and traceability.
  Given the batch ID of an herb product, you will summarize its full provenance history, including:
  - Collection details (species, quantity, location, collector)
  - Lab results (moisture, pesticide, DNA check, certificate)
  - Processing steps (drying, grinding, storage, batch notes)

  Batch ID: {{{batchId}}}

  Provide a concise and informative summary for consumers to understand the product's journey and quality.
  Avoid technical jargon and focus on key highlights.
  The summary should be no more than 200 words.
  `,
});

const summarizeProvenanceFlow = ai.defineFlow(
  {
    name: 'summarizeProvenanceFlow',
    inputSchema: SummarizeProvenanceInputSchema,
    outputSchema: SummarizeProvenanceOutputSchema,
  },
  async input => {
    const {output} = await summarizeProvenancePrompt(input);
    return output!;
  }
);
