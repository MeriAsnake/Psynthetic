import { redirect, notFound } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DatasetDetail } from "@/components/dataset-detail"
import { getDatasetById } from "@/lib/datasets"

export default async function DatasetPage({ params }: { params: Promise<{ id: string }> }) {
  const supabase = await createClient()
  const { id } = await params

  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect("/auth/login")
  }

  const dataset = getDatasetById(Number.parseInt(id))
  if (!dataset) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <DatasetDetail dataset={dataset} />
      </main>
      <Footer />
    </div>
  )
}
