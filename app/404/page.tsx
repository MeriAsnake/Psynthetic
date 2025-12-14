"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Database, Home, Search, ArrowLeft } from "lucide-react"

export default function Custom404Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <Card className="border-0 shadow-xl">
          <CardHeader className="text-center pb-8">
            <div className="mx-auto mb-4 w-16 h-16 bg-red-100 rounded-xl flex items-center justify-center">
              <Database className="w-8 h-8 text-red-600" />
            </div>
            <CardTitle className="text-3xl font-bold text-slate-900">Dataset Not Found</CardTitle>
            <CardDescription className="text-lg text-slate-600">
              This dataset doesn't exist or is no longer available
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <p className="text-slate-600">
              The dataset you're looking for might have been removed, had its name changed, or is temporarily unavailable.
            </p>
            
            <div className="space-y-3">
              <Link href="/datasets" className="block">
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                  <Search className="mr-2 h-4 w-4" />
                  Browse All Datasets
                </Button>
              </Link>
              
              <Link href="/" className="block">
                <Button variant="outline" className="w-full">
                  <Home className="mr-2 h-4 w-4" />
                  Go Home
                </Button>
              </Link>
              
              <Button 
                variant="ghost" 
                className="w-full" 
                onClick={() => window.history.back()}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Go Back
              </Button>
            </div>
            
            <div className="pt-4 border-t">
              <p className="text-xs text-slate-500">
                Need help finding a specific dataset? Contact our support team.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}