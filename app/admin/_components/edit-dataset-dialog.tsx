"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Pencil } from "lucide-react"
import type { Dataset } from "@/types/dataset.type"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { DatasetForm } from "./dataset-form"
import { updateDataset } from "@/app/actions/datasets"
import { toast } from "@/hooks/use-toast"
import type { DatasetFormValues } from "@/lib/validators/dataset"

interface EditDatasetDialogProps {
    dataset: Dataset
    open: boolean
    onOpenChange: (open: boolean) => void
}

export function EditDatasetDialog({ dataset, open, onOpenChange }: EditDatasetDialogProps) {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const router = useRouter()

    const handleSubmit = async (data: DatasetFormValues) => {
        setIsSubmitting(true)
        try {
            const result = await updateDataset(dataset.id, data)
            if (result.success) {
                toast({
                    title: "Dataset updated",
                    description: "The dataset has been successfully updated.",
                })
                onOpenChange(false)
                router.refresh()
            } else {
                toast({
                    title: "Error",
                    description: result.error || "Failed to update dataset",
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
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Pencil className="h-5 w-5" />
                        Edit Dataset
                    </DialogTitle>
                    <DialogDescription>Update the dataset details below.</DialogDescription>
                </DialogHeader>
                <DatasetForm onSubmit={handleSubmit} isSubmitting={isSubmitting} defaultValues={dataset} />
            </DialogContent>
        </Dialog>
    )
}
