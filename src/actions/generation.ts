"use server";

import { generateVoicePreviews } from "@/ai/flows/voice-preview-comparison";
import { selectQuestion } from "@/ai/flows/adaptive-question-selection";
import type { VoicePreviewsInput, VoicePreviewsOutput } from "@/ai/flows/voice-preview-comparison";
import type { AdaptiveQuestionSelectionInput, AdaptiveQuestionSelectionOutput } from "@/ai/flows/adaptive-question-selection";

export async function generateVoicePreviewsAction(
  input: VoicePreviewsInput
): Promise<VoicePreviewsOutput> {
  try {
    const result = await generateVoicePreviews(input);
    return result;
  } catch (error) {
    console.error("Error in generateVoicePreviewsAction:", error);
    // Return an empty object or an object with error flags
    return {};
  }
}

export async function selectQuestionAction(
  input: AdaptiveQuestionSelectionInput
): Promise<AdaptiveQuestionSelectionOutput | { error: string }> {
  try {
    const result = await selectQuestion(input);
    return result;
  } catch (error) {
    console.error("Error in selectQuestionAction:", error);
    return { error: "Failed to select a new question." };
  }
}
