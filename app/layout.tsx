import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "sonner";
import "./globals.css";
import { Toaster as ToasterUI } from "@/components/ui/toaster";
import { AuthProvider } from "@/contexts/auth.context";

export const metadata: Metadata = {
  title: "Psynthetic - Premium STEM Datasets for AI Training",
  description: "High-quality STEM datasets for AI training. Expert-validated problems in mathematics, physics, and chemistry. Starting at $19.99 with instant download.",
  keywords: "AI datasets, STEM data, machine learning, training data, mathematics, physics, chemistry",
  authors: [{ name: "Psynthetic" }],
  openGraph: {
    title: "Psynthetic - Premium STEM Datasets",
    description: "High-quality STEM datasets for AI training. Starting at $19.99.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Psynthetic - Premium STEM Datasets",
    description: "High-quality STEM datasets for AI training. Starting at $19.99.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <AuthProvider>
          {children}
        </AuthProvider>
        <Toaster />
        <ToasterUI />
        <Analytics />
      </body>
    </html>
  );
}
