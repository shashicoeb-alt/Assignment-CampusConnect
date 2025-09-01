'use server';

/**
 * @fileOverview A flow to enrich school data with additional information using an LLM.
 *
 * - enrichSchoolData - A function that takes school data as input and returns enriched school data.
 * - EnrichSchoolDataInput - The input type for the enrichSchoolData function.
 * - EnrichSchoolDataOutput - The return type for the enrichSchoolData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnrichSchoolDataInputSchema = z.object({
  name: z.string().describe('The name of the school.'),
  address: z.string().describe('The address of the school.'),
  city: z.string().describe('The city where the school is located.'),
  state: z.string().describe('The state where the school is located.'),
  contact: z.string().describe('The contact number of the school.'),
  email_id: z.string().describe('The email address of the school.'),
  image: z.string().describe('URL of the school image.'),
});
export type EnrichSchoolDataInput = z.infer<typeof EnrichSchoolDataInputSchema>;

const EnrichSchoolDataOutputSchema = z.object({
  enrichedDetails: z
    .string()
    .describe(
      'Additional details about the school, including the meaning of its name, founding principles, or historical significance.'
    ),
});
export type EnrichSchoolDataOutput = z.infer<typeof EnrichSchoolDataOutputSchema>;

export async function enrichSchoolData(input: EnrichSchoolDataInput): Promise<EnrichSchoolDataOutput> {
  return enrichSchoolDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'enrichSchoolDataPrompt',
  input: {schema: EnrichSchoolDataInputSchema},
  output: {schema: EnrichSchoolDataOutputSchema},
  prompt: `You are an AI assistant that enriches school data with meaningful information.

  Given the following school data, provide enriched details such as the meaning of the school's name, founding principles, or historical significance.
  If no information can be found, respond that no information could be located about the school.

  School Name: {{name}}
  Address: {{address}}
  City: {{city}}
  State: {{state}}
  Contact: {{contact}}
  Email: {{email_id}}

  Enriched Details:`,
});

const enrichSchoolDataFlow = ai.defineFlow(
  {
    name: 'enrichSchoolDataFlow',
    inputSchema: EnrichSchoolDataInputSchema,
    outputSchema: EnrichSchoolDataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {enrichedDetails: output!.enrichedDetails};
  }
);
