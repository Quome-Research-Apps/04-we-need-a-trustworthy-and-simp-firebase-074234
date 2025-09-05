// medication-name-suggestion.ts
'use server';

/**
 * @fileOverview Provides medication name suggestions based on user input.
 *
 * - suggestMedicationNames - A function that suggests medication names.
 * - MedicationNameSuggestionInput - The input type for the suggestMedicationNames function.
 * - MedicationNameSuggestionOutput - The return type for the suggestMedicationNames function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MedicationNameSuggestionInputSchema = z.object({
  partialName: z
    .string()
    .describe('The partial name of the medication to suggest completions for.'),
});
export type MedicationNameSuggestionInput = z.infer<
  typeof MedicationNameSuggestionInputSchema
>;

const MedicationNameSuggestionOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('An array of suggested medication names.'),
});
export type MedicationNameSuggestionOutput = z.infer<
  typeof MedicationNameSuggestionOutputSchema
>;

export async function suggestMedicationNames(
  input: MedicationNameSuggestionInput
): Promise<MedicationNameSuggestionOutput> {
  return medicationNameSuggestionFlow(input);
}

const medicationNameSuggestionPrompt = ai.definePrompt({
  name: 'medicationNameSuggestionPrompt',
  input: {schema: MedicationNameSuggestionInputSchema},
  output: {schema: MedicationNameSuggestionOutputSchema},
  prompt: `Suggest medication names similar to the partial name: {{{partialName}}}. Return a maximum of 5 suggestions.`,
});

const medicationNameSuggestionFlow = ai.defineFlow(
  {
    name: 'medicationNameSuggestionFlow',
    inputSchema: MedicationNameSuggestionInputSchema,
    outputSchema: MedicationNameSuggestionOutputSchema,
  },
  async input => {
    const {output} = await medicationNameSuggestionPrompt(input);
    return output!;
  }
);
