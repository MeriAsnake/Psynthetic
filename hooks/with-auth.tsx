'use client'

import { useAuth } from "@/contexts/auth.context";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function withAuth<P extends Object>(Component: React.ComponentType<P>) {
  return function Protected(props: P) {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
      if (!loading && !user) router.push("/auth/login");
    }, [user, loading, router]);

    if (loading) return (
      <div className="h-min-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-primary-foreground" />
      </div>
    )
    return user ? <Component {...props} /> : null;
  };
}
