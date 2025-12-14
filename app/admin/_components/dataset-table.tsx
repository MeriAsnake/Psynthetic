import { createClient } from "@/lib/supabase/server"
import type { Dataset } from "@/types/dataset.type"
import { DatasetRow } from "./dataset-row"
import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export async function DatasetsTable() {
    const supabase = await createClient()

    const { data: datasets, error } = await supabase
        .from("datasets")
        .select("*")
        .order("created_at", { ascending: false })

    if (error) {
        console.log("@@ERROR", error)
        return (
            <div className="flex h-64 items-center justify-center">
                <div className="text-center">
                    <p className="text-destructive font-medium">Error loading datasets</p>
                    <p className="text-sm text-muted-foreground mt-1">{error.message}</p>
                </div>
            </div>
        )
    }

    if (!datasets || datasets.length === 0) {
        return (
            <div className="flex h-64 items-center justify-center">
                <div className="text-center">
                    <p className="text-muted-foreground">No datasets found</p>
                    <p className="text-sm text-muted-foreground mt-1">Add your first dataset to get started</p>
                </div>
            </div>
        )
    }

    return (
        <div className="overflow-x-auto">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[250px]">Title</TableHead>
                        <TableHead className="w-[120px]">Category</TableHead>
                        <TableHead className="w-[100px]">Difficulty</TableHead>
                        <TableHead className="w-[100px] text-right">Price</TableHead>
                        <TableHead className="w-[100px] text-right">Size (GB)</TableHead>
                        <TableHead className="w-[100px] text-right">Files</TableHead>
                        <TableHead className="w-[100px]">Status</TableHead>
                        <TableHead className="w-[100px">Sample 1</TableHead>
                        <TableHead className="w-[100px">Sample 2</TableHead>
                        <TableHead className="w-[120px] text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {datasets.map((dataset) => (
                        <DatasetRow key={dataset.id} dataset={dataset as Dataset} />
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}
