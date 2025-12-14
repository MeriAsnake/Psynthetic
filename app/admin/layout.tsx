'use client'
import { withAuth } from '@/hooks/with-auth'
import React from 'react'

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            {children}
        </>
    )
}

export default withAuth(AdminLayout)