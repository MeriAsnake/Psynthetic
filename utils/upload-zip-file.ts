import JSZip from "jszip";
import { createClient } from "@/lib/supabase/client";
import { toast } from "@/hooks/use-toast";

export async function uploadZippedFiles(
 files: File[],
 category: string
): Promise<{ url: string; size: number } | null> {
 try {
  const supabase = createClient();
  //  GET JSZip instance
  const zip = new JSZip();

  //ADD files to the zip instance
  files.forEach((file) => {
   zip.file(file.name, file);
  });

  // GET zipBlob
  const zipBlob = await zip.generateAsync({ type: "blob" });
  // GET timestamp
  const now = new Date();
  const timestamp = now.toISOString().replace(/[-:]/g, "").replace(/\..+/, "");

  //  GET File Name
  const fileName = `${category}_${timestamp}.zip`;

  //   UPLOAD to Supabase bucket
  const { data, error } = await supabase.storage
   .from("zipped-datasets")
   .upload(fileName, zipBlob, {
    cacheControl: "3600",
    upsert: false,
    contentType: "application/zip",
   });

  if (error) {
   toast({
    title: "File uploading error",
    description:
     (error as { message: string }).message ||
     "Faile to zip/upload files please try again",
    variant: "destructive",
   });
   console.error("Upload Error", error.message);
   return null;
  }

  //   GET public URL
  const { data: publicURLData } = supabase.storage
   .from("zipped-datasets")
   .getPublicUrl(fileName);

  toast({
   title: "Success",
   description: "Files zipped and uploaded succefully",
   variant: "default",
  });
  return { url: publicURLData.publicUrl, size: zipBlob.size };
 } catch (error) {
  console.error("Error zipping/uploading", error);
  toast({
   title: "File zipping/uploading error",
   description:
    (error as { message: string }).message ||
    "Faile to zip/upload files please try again",
   variant: "destructive",
  });
  return null;
 }
}
