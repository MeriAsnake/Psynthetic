"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

function useRedirectIfLoggedIn(redirectTo: string = "/datasets") {
 const router = useRouter();

 useEffect(() => {
  const checkAuth = async () => {
   const supabase = createClient();
   const {
    data: { user },
   } = await supabase.auth.getUser();

   if (user) {
    console.log("user", user);
    router.push(redirectTo);
   }
  };

  checkAuth();
 }, [router, redirectTo]);
}

export { useRedirectIfLoggedIn };
