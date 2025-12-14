import { Suspense } from "react"
import { DatabaseIcon, PlusIcon, SearchIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AddDatasetDialog } from "./_components/add-dataset-dialog"
import { DatasetsTable } from "./_components/dataset-table"
async function AdminDashboard() {
    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="border-b bg-card">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                                <DatabaseIcon className="h-5 w-5 text-primary-foreground" />
                            </div>
                            <div>
                                <h1 className="text-xl font-semibold text-foreground">Dataset Admin</h1>
                                <p className="text-sm text-muted-foreground">Manage your marketplace datasets</p>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8">
                <div className="space-y-6">
                    {/* Actions Bar */}
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="relative flex-1 max-w-md">
                            <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input placeholder="Search datasets..." className="pl-9" id="search-input" />
                        </div>
                        <AddDatasetDialog>
                            <Button className="gap-2">
                                <PlusIcon className="h-4 w-4" />
                                Add Dataset
                            </Button>
                        </AddDatasetDialog>
                    </div>

                    {/* Datasets Table */}
                    <div className="rounded-lg border bg-card">
                        <Suspense
                            fallback={
                                <div className="flex h-64 items-center justify-center">
                                    <div className="text-muted-foreground">Loading datasets...</div>
                                </div>
                            }
                        >
                            <DatasetsTable />
                        </Suspense>
                    </div>
                </div>
            </main>
        </div>
    )
}


export default AdminDashboard