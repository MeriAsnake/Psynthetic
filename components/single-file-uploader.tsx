"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Upload, CheckCircle2, FileIcon, X, FolderArchive } from "lucide-react";
import { Input } from "./ui/input";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";

interface SingleFileUploaderProps {
    bucket: string;
    onUrlChange: (url: string) => void;
    label: string,
}

export default function SingleFileUploader({
    bucket,
    onUrlChange,
    label
}: SingleFileUploaderProps) {
    const supabase = createClient();
    const [file, setFile] = useState<File | null>(null);
    const [url, setUrl] = useState<string | null>(null);
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [isDragging, setIsDragging] = useState(false);

    // -------- Handlers -------- //
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            setUrl(null);
        }
    };

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const droppedFile = e.dataTransfer.files?.[0];
        if (droppedFile) {
            setFile(droppedFile);
            setUrl(null);
        }
    }, []);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const handleClear = () => {
        setFile(null);
        setUrl(null);
        setProgress(0);
    };

    // -------- Upload Function -------- //
    const handleUpload = async () => {
        if (!file) return;
        try {
            setUploading(true);
            setProgress(25);

            const fileExt = file.name.split(".").pop();
            const fileName = `${Date.now()}.${fileExt}`;
            const filePath = `${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from(bucket)
                .upload(filePath, file, { upsert: true });

            if (uploadError) throw uploadError;

            setProgress(70);

            // Get public URL
            const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
            const publicUrl = data.publicUrl;

            setUrl(publicUrl);
            onUrlChange(publicUrl);

            setProgress(100);
            toast({
                title: "Upload Successful",
                description: "Your file has been uploaded successfully!",
            });
        } catch (error: any) {
            console.error(error);
            toast({
                title: "Upload failed",
                description: error.message,
                variant: "destructive",
            });
        } finally {
            setUploading(false);
        }
    };

    const formatFileSize = (bytes: number): string => {
        if (bytes < 1024) return `${bytes} Bytes`;
        else if (bytes < 1024 * 1024)
            return `${(bytes / 1024).toFixed(2)} KB`;
        else return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    };

    // -------- UI -------- //
    return (
        <div className="w-full max-w-2xl mx-auto">
            <div className="bg-gradient-to-br from-background to-muted/20 rounded-2xl border border-border/50 shadow-lg overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-background px-6 py-5 border-b border-border/50">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <FolderArchive className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-foreground">
                                {label}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                                Select or drag a file to upload
                            </p>
                        </div>
                    </div>
                </div>

                {/* Body */}
                <div className="p-2 space-y-2">
                    <div
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        className={cn(
                            "relative border-2 border-dashed rounded-xl p-4 transition-all duration-300 cursor-pointer group",
                            isDragging
                                ? "border-primary bg-primary/5 scale-[1.02]"
                                : "border-border hover:border-primary/50 hover:bg-accent/10"
                        )}
                    >
                        <label className="flex flex-col items-center justify-center cursor-pointer">
                            <div
                                className={cn(
                                    "p-2 rounded-full bg-primary/10  transition-transform duration-300",
                                    isDragging ? "scale-110" : "group-hover:scale-105"
                                )}
                            >
                                <Upload
                                    className={cn(
                                        "h-4 w-4 transition-colors duration-300",
                                        isDragging
                                            ? "text-primary"
                                            : "text-muted-foreground group-hover:text-primary"
                                    )}
                                />
                            </div>
                            <span className="text-base font-medium text-foreground mb-1">
                                {isDragging ? "Drop file here" : "Click to select a file"}
                            </span>
                            <span className="text-sm text-muted-foreground">
                                or drag and drop your file here
                            </span>
                            <Input
                                type="file"
                                onChange={handleFileChange}
                                className="hidden"
                            />
                        </label>
                    </div>

                    {file && (
                        <div className="flex items-center justify-between bg-accent/5 hover:bg-accent/10 px-4 py-3 rounded-lg">
                            <div className="flex items-center gap-3 min-w-0 flex-1">
                                <div className="p-2 bg-primary/10 rounded-md shrink-0">
                                    <FileIcon className="h-4 w-4 text-primary" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-medium truncate">
                                        {file.name}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {formatFileSize(file.size)}
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={handleClear}
                                className="p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-md transition-all duration-200"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                    )}

                    <Button
                        onClick={(e) => {
                            e.preventDefault();
                            handleUpload();
                        }}
                        disabled={uploading || !file}
                        className="w-full h-11 text-base font-medium shadow-sm"
                    >
                        {uploading ? (
                            <>
                                <div className="h-4 w-4 mr-2 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                                Uploading...
                            </>
                        ) : (
                            <>
                                <Upload className="h-4 w-4 mr-2" />
                                Upload File
                            </>
                        )}
                    </Button>

                    {uploading && (
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Uploading...</span>
                                <span className="font-medium text-foreground">
                                    {progress}%
                                </span>
                            </div>
                            <Progress value={progress} className="h-2" />
                        </div>
                    )}

                    {url && !uploading && (
                        <div className="flex items-center justify-center gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                            <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-500 shrink-0" />
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-green-600 dark:text-green-500">
                                    Upload successful!
                                </p>
                                <a
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-green-600/80 dark:text-green-500/80 hover:text-green-600 underline underline-offset-2 transition-colors"
                                >
                                    View uploaded file
                                </a>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
