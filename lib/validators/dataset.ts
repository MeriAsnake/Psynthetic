import { z } from "zod";

export const datasetFormSchema = z.object({
 title: z
  .string()
  .min(1, "Title is required")
  .max(200, "Title must be less than 200 characters"),
 description: z
  .string()
  .min(1, "Description is required")
  .max(2000, "Description must be less than 2000 characters"),
 price_cents: z.number().min(0, "Price must be positive"),
 category: z.string().min(1, "Category is required"),
 difficulty: z.string().min(1, "Difficulty is required"),
 size_gb: z.number().positive("Size must be greater than 0"),
 file_count: z.number().int().positive("File count must be greater than 0"),
 download_filename: z
  .string()
  .min(1, "Download URL  is required. Make sure you are uploaded files")
  .max(255, "Filename must be less than 255 characters"),
 sample_1_url: z.string().min(1, "Sample URL is required for sample 1 file"),
 sample_2_url: z.string().min(2, "Sample URL is required for sample 2"),
 is_active: z.boolean().default(true),
});

export type DatasetFormValues = z.infer<typeof datasetFormSchema>;
