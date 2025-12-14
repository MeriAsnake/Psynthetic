"use client";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";
import { useRedirectIfLoggedIn } from "@/lib/useRedirectIfLoggedIn";

export default function VerifyEmailPage() {
  useRedirectIfLoggedIn();
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <Card className="border-0 shadow-xl">
          <CardHeader className="text-center pb-8">
            <Link
              href="/"
              className="mx-auto mb-4 w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center"
            >
              <Mail className="w-6 h-6 text-white" />
            </Link>
            <CardTitle className="text-2xl font-bold text-slate-900">
              Check your email
            </CardTitle>
            <CardDescription className="text-slate-600">
              We've sent you a verification link to complete your registration
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-sm text-slate-600 mb-6">
              Click the link in your email to verify your account and start
              accessing premium datasets.
            </p>
            <Link href="/auth/login">
              <Button variant="outline" className="w-full">
                Back to Sign In
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
