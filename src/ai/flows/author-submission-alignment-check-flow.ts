'use server';
/**
 * @fileOverview An AI-powered tool to help authors gauge the thematic alignment of their abstract or full paper
 * with the ICoDSS 2026 conference scopes.
 *
 * - checkSubmissionAlignment - A function that checks the thematic alignment of a submission.
 * - SubmissionAlignmentInput - The input type for the checkSubmissionAlignment function.
 * - SubmissionAlignmentOutput - The return type for the checkSubmissionAlignment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SubmissionAlignmentInputSchema = z.object({
  submissionContent: z
    .string()
    .describe('The full text content of the abstract or full paper.'),
  conferenceScopes: z
    .array(z.string())
    .describe('A list of strings, where each string represents a specific thematic scope of the conference.'),
});
export type SubmissionAlignmentInput = z.infer<
  typeof SubmissionAlignmentInputSchema
>;

const AlignmentDetailSchema = z.object({
  scope: z.string().describe('The specific conference thematic scope.'),
  alignmentScore: z
    .number()
    .min(0)
    .max(100)
    .describe('A numerical score (0-100) indicating the alignment with this specific scope.'),
  explanation: z
    .string()
    .describe('A detailed explanation of how the submission aligns or does not align with this scope, including specific examples or keywords.'),
});

const SubmissionAlignmentOutputSchema = z.object({
  overallAlignmentScore: z
    .number()
    .min(0)
    .max(100)
    .describe('An overall numerical score (0-100) indicating the thematic alignment of the submission with all conference scopes.'),
  alignmentDetails: z
    .array(AlignmentDetailSchema)
    .describe('An array of detailed alignment feedback for each conference scope.'),
  suggestionsForImprovement: z
    .string()
    .describe('Suggestions on how to improve the submission to better align with the conference themes.'),
});
export type SubmissionAlignmentOutput = z.infer<
  typeof SubmissionAlignmentOutputSchema
>;

export async function checkSubmissionAlignment(
  input: SubmissionAlignmentInput
): Promise<SubmissionAlignmentOutput> {
  return authorSubmissionAlignmentCheckFlow(input);
}

const prompt = ai.definePrompt({
  name: 'authorSubmissionAlignmentPrompt',
  input: {schema: SubmissionAlignmentInputSchema},
  output: {schema: SubmissionAlignmentOutputSchema},
  prompt: `You are an expert academic reviewer specializing in conference paper selection. Your task is to evaluate the thematic alignment of a given submission with the ICoDSS 2026 conference scopes.

Conference Scopes:
{{#each conferenceScopes}}
- {{{this}}}
{{/each}}

Submission Content:
"""
{{{submissionContent}}}
"""

Based on the submission content and the provided conference scopes, please perform the following:
1. Provide an 'overallAlignmentScore' from 0 (no alignment) to 100 (perfect alignment) for the entire submission.
2. For each 'conferenceScope', provide an 'alignmentScore' from 0-100 and a detailed 'explanation' justifying the score, highlighting relevant sections or keywords from the submission.
3. Offer concrete 'suggestionsForImprovement' to enhance the submission's thematic alignment with the conference, if necessary.

Ensure your output strictly adheres to the JSON schema provided.
`,
});

const authorSubmissionAlignmentCheckFlow = ai.defineFlow(
  {
    name: 'authorSubmissionAlignmentCheckFlow',
    inputSchema: SubmissionAlignmentInputSchema,
    outputSchema: SubmissionAlignmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
