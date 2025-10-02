/**
 * Root Layout Component
 * 
 * Defines the root layout for the entire application including:
 * - Global metadata and SEO optimization
 * - Font configuration (Geist Sans & Mono)
 * - Global CSS imports
 * - HTML structure and language settings
 * 
 * This layout wraps all pages and provides consistent
 * styling and metadata across the application.
 */

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Configure Geist Sans font for modern typography
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Configure Geist Mono font for code and monospace text
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/**
 * Application Metadata Configuration
 * 
 * Comprehensive SEO and social media optimization metadata.
 * Includes all necessary tags for search engines, social platforms,
 * and modern web standards compliance.
 */
export const metadata: Metadata = {
  // Primary page title and description
  title: "Sales Dashboard - Professional Analytics Platform",
  description: "A modern sales analytics dashboard built with Next.js 15, featuring interactive data visualization, custom filtering, and real-time sales insights for 2022-2024. Built with TypeScript, Tailwind CSS, and Recharts.",
  
  // SEO keywords for search engine optimization
  keywords: ["sales dashboard", "analytics", "data visualization", "Next.js", "TypeScript", "React", "business intelligence"],
  
  // Author and publisher information
  authors: [{ name: "Your Name" }],
  creator: "Sales Dashboard Team",
  publisher: "Sales Analytics Platform",
  
  // Search engine crawling instructions
  robots: {
    index: true,        // Allow indexing
    follow: true,       // Allow following links
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,      // No video preview limit
      "max-image-preview": "large", // Large image previews
      "max-snippet": -1,            // No snippet length limit
    },
  },
  
  // Open Graph metadata for social media sharing
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://front-end-final-assessment.vercel.app",
    title: "Sales Dashboard - Professional Analytics Platform",
    description: "Interactive sales analytics dashboard with real-time data visualization and custom filtering capabilities.",
    siteName: "Sales Dashboard",
  },
  
  // Twitter Card metadata for Twitter sharing
  twitter: {
    card: "summary_large_image",
    title: "Sales Dashboard - Professional Analytics Platform",
    description: "Interactive sales analytics dashboard with real-time data visualization and custom filtering capabilities.",
  },
  
  // Viewport configuration for responsive design
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
};

/**
 * Root Layout Component
 * 
 * The main layout component that wraps all pages in the application.
 * Provides the HTML structure, font variables, and global styling.
 * 
 * @param children - React nodes representing page content
 * @returns HTML structure with font configuration and page content
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
