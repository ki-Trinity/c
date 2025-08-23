"use server";

import { generateProductDescription, type GenerateProductDescriptionInput, type GenerateProductDescriptionOutput } from "@/ai/flows/generate-product-description";

export async function generateProductDescriptionAction(
  input: GenerateProductDescriptionInput
): Promise<{ success: boolean; data?: GenerateProductDescriptionOutput; error?: string }> {
  try {
    const result = await generateProductDescription(input);
    return { success: true, data: result };
  } catch (error) {
    console.error("Error generating product content:", error);
    if (error instanceof Error) {
        return { success: false, error: error.message };
    }
    return { success: false, error: "An unknown error occurred." };
  }
}
