"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { DatasetFormData } from "@/types/dataset.type";

export async function createDataset(data: DatasetFormData) {
 try {
  const supabase = await createClient();

  const { error } = await supabase.from("datasets").insert({
   title: data.title,
   description: data.description,
   price_cents: data.price_cents,
   category: data.category,
   difficulty: data.difficulty,
   size_gb: data.size_gb,
   file_count: data.file_count,
   download_filename: data.download_filename,
   is_active: data.is_active,
   sample_1_url: data.sample_1_url,
   sample_2_url: data.sample_2_url,
  });

  if (error) {
   return { success: false, error: error.message };
  }

  revalidatePath("/admin");
  return { success: true };
 } catch (error) {
  return { success: false, error: "Failed to create dataset" };
 }
}

export async function updateDataset(id: number, data: DatasetFormData) {
 try {
  const supabase = await createClient();

  const { error } = await supabase
   .from("datasets")
   .update({
    title: data.title,
    description: data.description,
    price_cents: data.price_cents,
    category: data.category,
    difficulty: data.difficulty,
    size_gb: data.size_gb,
    file_count: data.file_count,
    download_filename: data.download_filename,
    is_active: data.is_active,
    updated_at: new Date().toISOString(),
    sample_1_url: data.sample_1_url,
    sample_2_url: data.sample_2_url,
   })
   .eq("id", id);

  if (error) {
   return { success: false, error: error.message };
  }

  revalidatePath("/admin");
  return { success: true };
 } catch (error) {
  return { success: false, error: "Failed to update dataset" };
 }
}

export async function deleteDataset(id: number) {
 try {
  const supabase = await createClient();

  const { error } = await supabase.from("datasets").delete().eq("id", id);

  if (error) {
   return { success: false, error: error.message };
  }

  revalidatePath("/admin");
  return { success: true };
 } catch (error) {
  return { success: false, error: "Failed to delete dataset" };
 }
}
