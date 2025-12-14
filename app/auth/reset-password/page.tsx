"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { CheckCircle, Eye, EyeOff, Lock } from "lucide-react";
import { useRedirectIfLoggedIn } from "@/lib/useRedirectIfLoggedIn";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();

  // useRedirectIfLoggedIn();

  useEffect(() => {
    // Check if user has a valid session for password reset
    const checkSession = async () => {
      const supabase = createClient();
      const {
        data: { session },
      } = await supabase.auth.exchangeCodeForSession(searchParams.get('code') ?? '');

      if (!session) {
        setError("Invalid reset link. Please request a new password reset.");
      }
    };

    checkSession();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      setLoading(false);
      return;
    }

    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({
      password: password,

    });

    if (error) {
      setError(error.message);
    } else {
      setSuccess(true);
      setTimeout(() => {
        router.push("/auth/login");
      }, 3000);
    }
    setLoading(false);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Card className="border-0 shadow-xl">
            <CardHeader className="text-center pb-8">
              <div className="mx-auto mb-4 w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-2xl font-bold text-slate-900">
                Password updated!
              </CardTitle>
              <CardDescription className="text-slate-600">
                Your password has been successfully reset. Redirecting to
                login...
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <Card className="border-0 shadow-xl">
          <CardHeader className="text-center pb-8">
            <Link
              href="/"
              className="mx-auto mb-4 w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center"
            >
              <Lock className="w-6 h-6 text-white" />
            </Link>
            <CardTitle className="text-2xl font-bold text-slate-900">
              Set new password
            </CardTitle>
            <CardDescription className="text-slate-600">
              Enter your new password below
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label
                  htmlFor="password"
                  className="text-slate-700 font-medium"
                >
                  New Password
                </Label>
                <div className="relative">

                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-11 w-full"
                    minLength={6}
                  />
                  <button
                    onClick={(e) => {
                      e.preventDefault()
                      setShowPassword(prev => !prev)
                    }}
                    className="absolute right-1 top-[50%] -translate-y-[50%] "
                  >

                    {
                      showPassword ? <Eye /> : <EyeOff />
                    }
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                <Label
                  htmlFor="confirm-password"
                  className="text-slate-700 font-medium"
                >
                  Confirm Password
                </Label>
                <div className="relative">

                  <Input
                    id="confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="h-11"
                  />
                  <button
                    onClick={(e) => {
                      e.preventDefault()
                      setShowConfirmPassword(prev => !prev)
                    }}
                    className="absolute right-1 top-[50%] -translate-y-[50%] "
                  >

                    {
                      showPassword ? <Eye /> : <EyeOff />
                    }
                  </button>
                </div>
              </div>
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}
              <Button
                type="submit"
                className="w-full h-11 bg-emerald-600 hover:bg-emerald-700 disabled:cursor-not-allowed"
                disabled={loading}
              >
                {loading ? "Updating..." : "Update password"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

