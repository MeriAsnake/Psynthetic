"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { PageLayout } from "@/components/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { allDatasets } from "@/lib/datasets";
import { useRequireAuth } from "@/lib/useRequireAuth";
import { Loading } from "@/components/loading";

export default function ProfilePage() {
  const { user, loading } = useRequireAuth("/auth/login");
  const [purchases, setPurchases] = useState<any[]>([]);

  useEffect(() => {
    const fetchPurchases = async () => {
      if (!user) return;

      const supabase = createClient();
      const { data: purchaseData } = await supabase
        .from("purchases")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      setPurchases(purchaseData || []);
    };

    fetchPurchases();
    
    // Refresh purchases every 5 seconds to catch new ones
    const interval = setInterval(fetchPurchases, 5000);
    return () => clearInterval(interval);
  }, [user]);

  if (loading) {
    return (
      <PageLayout>
        <Loading />
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="container py-8">
        <h1 className="text-3xl font-bold mb-8">My Purchases</h1>

        <div className="space-y-4">
          {purchases.length === 0 ? (
            <Card>
              <CardContent className="text-center py-8">
                <p className="text-muted-foreground">
                  No purchases yet. Browse our datasets to get started!
                </p>
                <Button
                  className="mt-4"
                  onClick={() => (window.location.href = "/datasets")}
                >
                  Browse Datasets
                </Button>
              </CardContent>
            </Card>
          ) : (
            purchases.map((purchase) => {
              const dataset = allDatasets.find(
                (d) => d.id === purchase.dataset_id
              );
              return (
                <Card key={purchase.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>{dataset?.title || "Dataset"}</CardTitle>
                        <p className="text-muted-foreground">
                          Purchased on{" "}
                          {new Date(purchase.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <Badge variant="secondary">
                        ${(purchase.amount / 100).toFixed(2)}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Button
                      onClick={async () => {
                        try {
                          const response = await fetch(
                            `/api/download/direct?id=${purchase.dataset_id}`
                          );
                          if (response.ok) {
                            const blob = await response.blob();
                            const url = window.URL.createObjectURL(blob);
                            const a = document.createElement("a");
                            a.href = url;
                            a.download = `dataset-${purchase.dataset_id}.zip`;
                            document.body.appendChild(a);
                            a.click();
                            window.URL.revokeObjectURL(url);
                            document.body.removeChild(a);
                          } else {
                            alert("Download failed");
                          }
                        } catch (error) {
                          alert("Download error");
                        }
                      }}
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </PageLayout>
  );
}
