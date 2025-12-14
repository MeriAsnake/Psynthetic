"use client";

import React, { useEffect, useState } from "react";
import { Download, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { Button } from "./ui/button";



const baseURL = process.env.NEXT_PUBLIC_SUPABASE_URL || ""
interface DownloadButtonProps {
  url: string; // e.g. "1759857921477.csv"
  label?: string;
  className?: string;
  accent?: boolean;
}

export const DownloadButton: React.FC<DownloadButtonProps> = ({
  url,
  label = "Download",
  className,
  accent = true,
}) => {
  const [signedUrl, setSignedUrl] = useState<string | null>(null);
  const [authenticated, setAuthenticated] = useState(false);

  const supabase = createClient()
  useEffect(() => {
    if (!url) return;
    const bucketName = "dataset-samples";
    const match = url.match(new RegExp(`${bucketName}/(.*)$`));
    const filePath = match ? match[1] : "";
    const checkAuthAndFetchUrl = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) return;

      setAuthenticated(true);

      const { data, error } = await supabase.storage
        .from(bucketName)
        .createSignedUrl(filePath, 60 * 60);
      if (error) {
        console.log("@Error", error)
        console.log("@URL", url)
      }
      console.log("@@DATA", data)

      if (!error && data) setSignedUrl(data.signedUrl);
    };

    checkAuthAndFetchUrl();
  }, [url]);

  if (!authenticated)
    return (
      <Button
        variant="secondary"
        disabled
        className={cn(
          "inline-flex items-center justify-center gap-2 opacity-60 cursor-not-allowed",
          className
        )}
      >
        <Lock className="h-4 w-4" />
        Login to Download
      </Button>
    );

  return (
    <a
      href={signedUrl || "#"}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium shadow-sm transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-400",
        !accent
          ? "bg-accent text-white hover:bg-accent/90"
          : "bg-muted text-foreground hover:text-white hover:bg-accent/90",
        !signedUrl && "opacity-60 pointer-events-none",
        className
      )}
    >
      <Download className="h-4 w-4" />
      {label}
    </a>
  );
};
