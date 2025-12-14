"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Plus } from "lucide-react"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { DatasetForm } from "./dataset-form"
import { createDataset } from "@/app/actions/datasets"
import { toast } from "@/hooks/use-toast"
import type { DatasetFormValues } from "@/lib/validators/dataset"

interface AddDatasetDialogProps {
    children: React.ReactNode
}

export function AddDatasetDialog({ children }: AddDatasetDialogProps) {
    const [open, setOpen] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const router = useRouter()

    const handleSubmit = async (data: DatasetFormValues) => {
        setIsSubmitting(true)
        if (!data.sample_1_url || data.sample_2_url) {
            toast({
                title: "Dataset created",
                description: "The dataset has been successfully added.",
                variant: "destructive"
            })
            return;
        }
        try {
            const result = await createDataset(data)
            if (result.success) {
                toast({
                    title: "Dataset created",
                    description: "The dataset has been successfully added.",
                })
                setOpen(false)
                router.refresh()
            } else {
                toast({
                    title: "Error",
                    description: result.error || "Failed to create dataset",
                    variant: "destructive",
                })
            }
        } catch (error) {
            toast({
                title: "Error",
                description: "An unexpected error occurred",
                variant: "destructive",
            })
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent className="max-w-4xl min-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Plus className="h-5 w-5" />
                        Add New Dataset
                    </DialogTitle>
                    <DialogDescription>Fill in the details to add a new dataset to your marketplace.</DialogDescription>
                </DialogHeader>
                <DatasetForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
            </DialogContent>
        </Dialog>
    )
}
