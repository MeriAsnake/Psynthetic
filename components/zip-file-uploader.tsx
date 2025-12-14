"use client"

import type React from "react"
import { useEffect, useState, useCallback, useMemo } from "react"
import { uploadZippedFiles } from "@/utils/upload-zip-file"
import { Button } from "./ui/button"
import { Progress } from "./ui/progress"
import { Upload, CheckCircle2, FileIcon, X, FolderArchive } from "lucide-react"
import { Input } from "./ui/input"
import { toast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

interface ZipFileUploaderProps {
    category: string
    onDownlodUrlChange: (value: string) => void
    onFileCountChange: (value: number) => void
    onFileSizeChange: (value: number) => void
}

export default function ZipFileUploader({ category, onDownlodUrlChange, onFileCountChange, onFileSizeChange }: ZipFileUploaderProps) {
    const [files, setFiles] = useState<File[]>([])
    const [url, setUrl] = useState<string | null>(null)
    const [uploading, setUploading] = useState(false)
    const [progress, setProgress] = useState(0)
    const [isDragging, setIsDragging] = useState(false)

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setFiles((prev) => [...prev, ...Array.from(e.target.files || [])])
            setUrl(null)
        }
    }

    const handleRemoveFile = (index: number) => {
        setFiles((prev) => prev.filter((_, i) => i !== index))
    }

    const handleClearFiles = () => {
        setFiles([])
        setUrl(null)
    }

    const handleUpload = async () => {
        if (!category.trim()) {
            toast({
                title: "Category not selected",
                description: "Please select the dataset category to upload files",
                variant: "destructive",
            })
            return
        }
        if (!files.length) return

        setUploading(true)
        setProgress(30)
        const data = await uploadZippedFiles(files, category)
        setProgress(100)
        setTimeout(() => setUploading(false), 600)
        onDownlodUrlChange(data?.url || "")
        onFileSizeChange(getFileSizeInGB(data?.size || 0))
    }

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(true)
    }, [])

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)
    }, [])

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)

        if (e.dataTransfer.files) {
            setFiles((prev) => [...prev, ...Array.from(e.dataTransfer.files)])
            setUrl(null)
        }
    }, [])

    const getFileSizeInGB = (bytes: number): number => {
        const gb = bytes / (1024 * 1024)
        return parseFloat(gb.toFixed(2))  // ensures number with 2 decimals
    }

    const formatFileSize = (bytes: number) => {
        if (bytes === 0) return "0 Bytes"
        const k = 1024
        const sizes = ["Bytes", "KB", "MB", "GB"]
        const i = Math.floor(Math.log(bytes) / Math.log(k))
        return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i]
    }

    const getFileExtension = (filename: string) => {
        return filename.slice(((filename.lastIndexOf(".") - 1) >>> 0) + 2).toUpperCase()
    }


    useEffect(() => {
        onFileCountChange(files.length)
    }, [files])

    return (
        <div className="w-full max-w-2xl mx-auto">
            <div className="bg-gradient-to-br from-background to-muted/20 rounded-2xl border border-border/50 shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-background px-6 py-5 border-b border-border/50">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <FolderArchive className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-foreground">Upload & Zip Files</h3>
                            <p className="text-sm text-muted-foreground">Select or drag files to compress and upload</p>
                        </div>
                    </div>
                </div>

                <div className="p-6 space-y-6">
                    <div
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        className={cn(
                            "relative border-2 border-dashed rounded-xl p-8 transition-all duration-300 cursor-pointer group",
                            isDragging
                                ? "border-primary bg-primary/5 scale-[1.02]"
                                : "border-border hover:border-primary/50 hover:bg-accent/10",
                        )}
                    >
                        <label className="flex flex-col items-center justify-center cursor-pointer">
                            <div
                                className={cn(
                                    "p-4 rounded-full bg-primary/10 mb-4 transition-transform duration-300",
                                    isDragging ? "scale-110" : "group-hover:scale-105",
                                )}
                            >
                                <Upload
                                    className={cn(
                                        "h-8 w-8 transition-colors duration-300",
                                        isDragging ? "text-primary" : "text-muted-foreground group-hover:text-primary",
                                    )}
                                />
                            </div>
                            <span className="text-base font-medium text-foreground mb-1">
                                {isDragging ? "Drop files here" : "Click to select files"}
                            </span>
                            <span className="text-sm text-muted-foreground">or drag and drop files here</span>
                            <Input type="file" multiple onChange={handleFileChange} className="hidden" />
                        </label>
                    </div>

                    {!!files.length && (
                        <div className="space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                            <div className="flex justify-between items-center px-1">
                                <span className="text-sm font-medium text-foreground">
                                    {files.length} {files.length === 1 ? "file" : "files"} selected
                                </span>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={handleClearFiles}
                                    className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive h-8 px-3"
                                >
                                    <X className="h-4 w-4 mr-1" />
                                    Clear All
                                </Button>
                            </div>

                            <div className="space-y-2 max-h-64 overflow-y-auto pr-1 custom-scrollbar">
                                {files.map((file, idx) => (
                                    <div
                                        key={idx}
                                        className="group flex items-center justify-between gap-3 bg-accent/5 hover:bg-accent/10 px-4 py-3 rounded-lg transition-all duration-200 animate-in fade-in slide-in-from-left-2"
                                        style={{ animationDelay: `${idx * 50}ms` }}
                                    >
                                        <div className="flex items-center gap-3 min-w-0 flex-1">
                                            <div className="p-2 bg-primary/10 rounded-md shrink-0">
                                                <FileIcon className="h-4 w-4 text-primary" />
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <p className="text-sm font-medium text-foreground truncate">{file.name}</p>
                                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                    <span className="font-mono">{getFileExtension(file.name)}</span>
                                                    <span>•</span>
                                                    <span>{formatFileSize(file.size)}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleRemoveFile(idx)}
                                            className="p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-md transition-all duration-200 opacity-0 group-hover:opacity-100 shrink-0"
                                        >
                                            <X className="h-4 w-4" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <Button
                        onClick={(e) => {
                            e.preventDefault()
                            handleUpload()
                        }}
                        disabled={uploading || !files.length}
                        className="w-full h-11 text-base font-medium shadow-sm"
                        size="lg"
                    >
                        {uploading ? (
                            <>
                                <div className="h-4 w-4 mr-2 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                                Uploading...
                            </>
                        ) : (
                            <>
                                <Upload className="h-4 w-4 mr-2" />
                                Upload & Zip Files
                            </>
                        )}
                    </Button>

                    {uploading && (
                        <div className="space-y-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Uploading...</span>
                                <span className="font-medium text-foreground">{progress}%</span>
                            </div>
                            <Progress value={progress} className="h-2" />
                        </div>
                    )}

                    {url && !uploading && (
                        <div className="flex items-center justify-center gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-lg animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-500 shrink-0" />
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-green-600 dark:text-green-500">Upload successful!</p>
                                <a
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-green-600/80 dark:text-green-500/80 hover:text-green-600 dark:hover:text-green-500 underline underline-offset-2 transition-colors"
                                >
                                    View uploaded file
                                </a>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
