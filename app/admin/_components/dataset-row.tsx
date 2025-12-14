"use client"

import { useState } from "react"
import { PencilIcon, Trash2Icon } from "@/components/icons"
import type { Dataset } from "@/types/dataset.type"
import { Button } from "@/components/ui/button"
import { Table, TableCell, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { EditDatasetDialog } from "./edit-dataset-dialog"
import { DeleteDatasetDialog } from "./delete-dataset-dialog"
import { DownloadButton } from "@/components/download-file"

interface DatasetRowProps {
    dataset: Dataset
}

export function DatasetRow({ dataset }: DatasetRowProps) {
    const [isEditOpen, setIsEditOpen] = useState(false)
    const [isDeleteOpen, setIsDeleteOpen] = useState(false)

    const formatPrice = (cents: number) => {
        return `$${(cents / 100).toFixed(2)}`
    }

    console.log("@@Dataset", dataset)

    const getDifficultyColor = (difficulty: string) => {
        switch (difficulty.toLowerCase()) {
            case "beginner":
                return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
            case "intermediate":
                return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
            case "advanced":
                return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
            default:
                return "bg-muted text-muted-foreground"
        }
    }

    return (
        <>
            <TableRow>
                <TableCell className="font-medium">
                    <div className="max-w-[250px]">
                        <p className="truncate text-foreground">{dataset.title}</p>
                        <p className="text-xs text-muted-foreground truncate mt-0.5">{dataset.description}</p>
                    </div>
                </TableCell>
                <TableCell>
                    <Badge variant="secondary" className="font-normal">
                        {dataset.category}
                    </Badge>
                </TableCell>
                <TableCell>
                    <Badge variant="outline" className={getDifficultyColor(dataset.difficulty)}>
                        {dataset.difficulty}
                    </Badge>
                </TableCell>
                <TableCell className="text-right font-medium">{formatPrice(dataset.price_cents)}</TableCell>
                <TableCell className="text-right text-muted-foreground">{dataset.size_gb}</TableCell>
                <TableCell className="text-right text-muted-foreground">{dataset.file_count.toLocaleString()}</TableCell>
                <TableCell>
                    {dataset.is_active ? (
                        <Badge variant="outline" className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                            Active
                        </Badge>
                    ) : (
                        <Badge variant="outline" className="bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400">
                            Inactive
                        </Badge>
                    )}
                </TableCell>
                <TableCell>
                    <DownloadButton url={dataset.sample_1_url} label="Download" accent />
                </TableCell>
                <TableCell>
                    <DownloadButton url={dataset.sample_2_url} label="Download" accent />
                </TableCell>
                <TableCell className="text-right flex items-center gap-2 justify-end relative">
                    <Button variant={"outline"} onClick={() => setIsEditOpen(true)}>
                        <PencilIcon className="mr-2 h-4 w-4" />
                        {/* Edit */}
                    </Button>
                    <Button variant={'outline'} onClick={() => setIsDeleteOpen(true)} className="text-destructive hover:bg-red-600 hover:text:white">
                        <Trash2Icon className="mr-2 h-4 w-4" />
                        {/* Delete */}
                    </Button>
                </TableCell>
            </TableRow>

            <EditDatasetDialog dataset={dataset} open={isEditOpen} onOpenChange={setIsEditOpen} />
            <DeleteDatasetDialog dataset={dataset} open={isDeleteOpen} onOpenChange={setIsDeleteOpen} />
        </>
    )
}
