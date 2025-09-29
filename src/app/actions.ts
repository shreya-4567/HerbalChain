"use server";

import { z } from "zod";

export async function submitCollection(prevState: any, formData: FormData) {
  const schema = z.object({
    species: z.string().min(1, "Species is required"),
    quantity: z.coerce.number().gt(0, "Quantity must be greater than 0"),
    gps: z.string().min(1, "GPS coordinates are required"),
  });
  
  const parse = schema.safeParse({
    species: formData.get("species"),
    quantity: formData.get("quantity"),
    gps: formData.get("gps"),
  });

  if (!parse.success) {
    return { message: "Failed to submit collection data.", errors: parse.error.flatten().fieldErrors };
  }

  console.log("New Collection Submitted:", parse.data);
  return { message: "Collection data submitted successfully to the blockchain." };
}

export async function submitLabResult(prevState: any, formData: FormData) {
  const schema = z.object({
    batchId: z.string().min(1, "Batch ID is required"),
    moisture: z.coerce.number(),
    pesticide: z.coerce.number(),
    dna_check: z.string(),
  });

  const parse = schema.safeParse({
    batchId: formData.get("batchId"),
    moisture: formData.get("moisture"),
    pesticide: formData.get("pesticide"),
    dna_check: formData.get("dna_check"),
  });

  if (!parse.success) {
    return { message: "Failed to submit lab results.", errors: parse.error.flatten().fieldErrors };
  }
  
  console.log("New Lab Result Submitted:", parse.data);
  return { message: `Lab results for ${parse.data.batchId} added to the blockchain.` };
}

export async function submitProcessingStep(prevState: any, formData: FormData) {
    const schema = z.object({
        batchId: z.string().min(1, "Batch ID is required"),
        stepType: z.string().min(1, "Processing step is required"),
        notes: z.string().optional(),
    });

    const parse = schema.safeParse({
        batchId: formData.get("batchId"),
        stepType: formData.get("stepType"),
        notes: formData.get("notes"),
    });

    if (!parse.success) {
        return { message: "Failed to submit processing step.", errors: parse.error.flatten().fieldErrors };
    }

    console.log("New Processing Step Submitted:", parse.data);
    return { message: `Processing step for ${parse.data.batchId} updated on the blockchain.` };
}
