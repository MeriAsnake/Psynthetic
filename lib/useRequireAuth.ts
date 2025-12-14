"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

function useRequireAuth(redirectTo: string = "/auth/login") {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push(redirectTo);
      } else {
        setUser(user);
      }

      setLoading(false);
    };

    checkAuth();
  }, [router, redirectTo]);

  return { user, loading };
}

export { useRequireAuth };
