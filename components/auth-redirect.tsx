"use client"

import type React from "react"

import { useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"

interface AuthRedirectProps {
  children: React.ReactNode
  requireAuth?: boolean
}

export function AuthRedirect({ children, requireAuth = false }: AuthRedirectProps) {
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (requireAuth) {
      // For now, we'll handle auth checks in individual components
      // since middleware is disabled. This component can be enhanced
      // when middleware is re-enabled.
    }
  }, [requireAuth, router, pathname])

  return <>{children}</>
}
