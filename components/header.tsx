"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { UserMenu } from "@/components/user-menu";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import Image from "next/image";
import { CartIcon } from "@/components/cart-icon";

export function Header() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setUser(null);
    
    // Clear cart on logout
    const { useCart } = await import('@/lib/cart')
    useCart.getState().setUser(null)
    
    router.push("/");
  };

  useEffect(() => {
    const getUser = async () => {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
      
      // Set cart user to ensure cart is user-specific
      const { useCart } = await import('@/lib/cart')
      useCart.getState().setUser(user?.id || null)
    };
    getUser();
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center space-x-2">
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/logo.png"
              alt="Psynthetic"
              className="h-8 w-auto"
              height={8}
              width={8}
              loading="eager"
            />
            <span className="text-xl font-bold">Psynthetic</span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center space-x-6">
          <Link
            href="/datasets"
            className="text-sm font-medium hover:text-primary transition-colors"
          >
            Datasets
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium hover:text-primary transition-colors"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="text-sm font-medium hover:text-primary transition-colors"
          >
            Contact us
          </Link>
        </nav>

        <div className="flex items-center space-x-4">
          {user && (
            <CartIcon />
          )}
          {user ? (
            <UserMenu user={user} onLogout={handleLogout} />
          ) : (
            <>
              <Link href="/auth/login">
                <Button variant="ghost" size="sm">
                  Sign In
                </Button>
              </Link>
              <Link href="/datasets">
                <Button size="sm">Get Started</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
