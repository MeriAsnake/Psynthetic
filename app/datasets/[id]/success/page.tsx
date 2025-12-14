"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { DownloadSuccess } from "@/components/download-success";
import { sendReceiptEmail } from "@/lib/email";
import { getDatasetById } from "@/lib/datasets";
import { PageLayout } from "@/components/page-layout";
import { Loading } from "@/components/loading";
import { useRequireAuth } from "@/lib/useRequireAuth";

export default function SuccessPage({ params }: { params: { id: string } }) {
  const { user, loading } = useRequireAuth();
  const [purchaseSaved, setPurchaseSaved] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const { id } = params;
  const sessionId = searchParams.get("session_id");
  const dataset = getDatasetById(Number.parseInt(id));

  useEffect(() => {
    const savePurchase = async () => {
      if (!user || !sessionId || !dataset || purchaseSaved) return;

      const supabase = createClient();
      const purchaseAmount = Math.round(dataset.priceValue * 100);

      try {
        const { error: dbError } = await supabase.from("purchases").insert({
          user_id: user.id,
          dataset_id: dataset.id,
          amount: purchaseAmount,
          stripe_session_id: sessionId,
          status: "completed",
        });

        if (!dbError) {
          setPurchaseSaved(true);

          // send receipt email
          await sendReceiptEmail(user.email!, dataset, {
            id: "purchase_" + Date.now(),
            created_at: new Date().toISOString(),
            amount: purchaseAmount,
          });
        }
      } catch (error) {
        console.log("Purchase already exists or error:", error);
      }
    };

    savePurchase();
  }, [user, sessionId, dataset, purchaseSaved]);

  if (loading) {
    // still checking auth
    return (
      <PageLayout>
        <Loading text="Authenticating..." />
      </PageLayout>
    );
  }

  if (!dataset || !sessionId) {
    router.push(`/datasets/${id}/checkout`);
    return null;
  }

  // Mock purchase data for UI
  const purchase = {
    id: "mock_purchase_" + Date.now(),
    created_at: new Date().toISOString(),
    amount: dataset ? Math.round(dataset.priceValue * 100) : 100,
  };

  const datasetForComponent = {
    ...dataset,
    downloadToken: "mock_token_" + Date.now(),
    downloadsRemaining: 5,
    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="py-8">
        <div className="container max-w-4xl">
          <DownloadSuccess
            dataset={datasetForComponent}
            user={user}
            purchase={purchase}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
