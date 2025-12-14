"use client"

import { createClient } from "@/lib/supabase/client"
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, CheckCircle, XCircle } from "lucide-react"

export default function AuthCallbackPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading")
  const [message, setMessage] = useState("")

  useEffect(() => {
    const handleAuthCallback = async () => {
      const supabase = createClient()

      try {
        // Check if there's a session already
        const { data: sessionData } = await supabase.auth.getSession()
        
        if (sessionData.session) {
          setStatus("success")
          setMessage("Email verified! Redirecting to login...")
          setTimeout(() => {
            router.push("/auth/login")
          }, 2000)
          return
        }

        // Try to exchange code for session if there's a code in URL
        const urlParams = new URLSearchParams(window.location.search)
        const code = urlParams.get('code')
        
        if (code) {
          const { data, error } = await supabase.auth.exchangeCodeForSession(window.location.href)

          if (error) {
            console.error("Auth callback error:", error)
            setStatus("error")
            setMessage("Authentication failed. Please try again.")
            return
          }

          if (data.session) {
            setStatus("success")
            setMessage("Email verified! Redirecting to login...")
            setTimeout(() => {
              router.push("/auth/login")
            }, 2000)
          }
        } else {
          // No code, redirect to login
          router.push("/auth/login")
        }
      } catch (error) {
        console.error("Unexpected error:", error)
        setStatus("error")
        setMessage("An unexpected error occurred. Please try again.")
      }
    }

    handleAuthCallback()
  }, [router, searchParams])

  const getIcon = () => {
    switch (status) {
      case "loading":
        return <Loader2 className="w-6 h-6 text-emerald-600 animate-spin" />
      case "success":
        return <CheckCircle className="w-6 h-6 text-emerald-600" />
      case "error":
        return <XCircle className="w-6 h-6 text-red-600" />
    }
  }

  const getTitle = () => {
    switch (status) {
      case "loading":
        return "Verifying your email..."
      case "success":
        return "Email verified!"
      case "error":
        return "Verification failed"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <Card className="border-0 shadow-xl">
          <CardHeader className="text-center pb-8">
            <div className="mx-auto mb-4 w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
              {getIcon()}
            </div>
            <CardTitle className="text-2xl font-bold text-slate-900">{getTitle()}</CardTitle>
            <CardDescription className="text-slate-600">{message}</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            {status === "error" && (
              <div className="space-y-4">
                <p className="text-sm text-slate-600">If you continue to have issues, please contact support.</p>
                <button
                  onClick={() => router.push("/auth/login")}
                  className="text-emerald-600 hover:text-emerald-700 font-medium text-sm"
                >
                  Return to login
                </button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
