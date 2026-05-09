@import 'tailwindcss';
@import 'tw-animate-css';

@custom-variant dark (&:is(.dark *));

:root {
  --background: oklch(0.995 0 0);
  --foreground: oklch(0.18 0 0);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.18 0 0);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.18 0 0);
  --primary: oklch(0.62 0.15 200);
  --primary-foreground: oklch(0.995 0 0);
  --secondary: oklch(0.97 0.005 200);
  --secondary-foreground: oklch(0.18 0 0);
  --muted: oklch(0.96 0 0);
  --muted-foreground: oklch(0.45 0 0);
  --accent: oklch(0.65 0.18 25);
  --accent-foreground: oklch(0.995 0 0);
  --destructive: oklch(0.55 0.20 25);
  --destructive-foreground: oklch(0.995 0 0);
  --border: oklch(0.92 0 0);
  --input: oklch(0.97 0 0);
  --ring: oklch(0.62 0.15 200);
  --chart-1: oklch(0.62 0.15 200);
  --chart-2: oklch(0.65 0.18 25);
  --chart-3: oklch(0.50 0.10 220);
  --chart-4: oklch(0.60 0.08 280);
  --chart-5: oklch(0.45 0.12 320);
  --radius: 1.5rem;
  --sidebar: oklch(0.995 0 0);
  --sidebar-foreground: oklch(0.18 0 0);
  --sidebar-primary: oklch(0.62 0.15 200);
  --sidebar-primary-foreground: oklch(0.995 0 0);
  --sidebar-accent: oklch(0.97 0.005 200);
  --sidebar-accent-foreground: oklch(0.18 0 0);
  --sidebar-border: oklch(0.92 0 0);
  --sidebar-ring: oklch(0.62 0.15 200);
}

.dark {
  --background: oklch(0.12 0.01 250);
  --foreground: oklch(0.96 0 0);
  --card: oklch(0.16 0.01 250);
  --card-foreground: oklch(0.96 0 0);
  --popover: oklch(0.14 0.01 250);
  --popover-foreground: oklch(0.96 0 0);
  --primary: oklch(0.65 0.14 180);
  --primary-foreground: oklch(0.12 0.01 250);
  --secondary: oklch(0.20 0.01 250);
  --secondary-foreground: oklch(0.92 0 0);
  --muted: oklch(0.22 0.01 250);
  --muted-foreground: oklch(0.60 0 0);
  --accent: oklch(0.22 0.02 180);
  --accent-foreground: oklch(0.92 0 0);
  --destructive: oklch(0.55 0.20 25);
  --destructive-foreground: oklch(0.96 0 0);
  --border: oklch(0.26 0.01 250);
  --input: oklch(0.18 0.01 250);
  --ring: oklch(0.65 0.14 180);
  --chart-1: oklch(0.65 0.14 180);
  --chart-2: oklch(0.60 0.12 280);
  --chart-3: oklch(0.55 0.10 220);
  --chart-4: oklch(0.70 0.08 160);
  --chart-5: oklch(0.50 0.15 320);
  --sidebar: oklch(0.10 0.01 250);
  --sidebar-foreground: oklch(0.96 0 0);
  --sidebar-primary: oklch(0.65 0.14 180);
  --sidebar-primary-foreground: oklch(0.96 0 0);
  --sidebar-accent: oklch(0.18 0.01 250);
  --sidebar-accent-foreground: oklch(0.92 0 0);
  --sidebar-border: oklch(0.24 0.01 250);
  --sidebar-ring: oklch(0.65 0.14 180);
}

@theme inline {
  --font-sans: var(--font-inter), 'Inter', system-ui, sans-serif;
  --font-mono: 'Geist Mono', monospace;
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
  }
}

/* Scroll animations */
@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.animate-fade-in-up {
  animation: fade-in-up 0.6s ease-out forwards;
}

.animate-fade-in {
  animation: fade-in 0.4s ease-out forwards;
}

/* Staggered animations */
.stagger-1 { animation-delay: 0.1s; }
.stagger-2 { animation-delay: 0.2s; }
.stagger-3 { animation-delay: 0.3s; }
.stagger-4 { animation-delay: 0.4s; }
.stagger-5 { animation-delay: 0.5s; }
.stagger-6 { animation-delay: 0.6s; }

/* Smooth scroll behavior */
html {
  scroll-behavior: smooth;
}

/* Focus visible styles for accessibility */
:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}

/* Print styles */
@media print {
  header, footer, nav, .no-print, .cookie-banner {
    display: none !important;
  }
  body {
    font-size: 12pt;
    line-height: 1.5;
    color: black;
    background: white;
  }
  a {
    text-decoration: none;
    color: black;
  }
  @page {
    margin: 2cm;
  }
}

import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SkipLink } from '@/components/skip-link'
import { CookieBanner } from '@/components/cookie-banner'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: 'Medikations-Check | Wechselwirkungen prüfen',
  description: 'Prüfen Sie mögliche Wechselwirkungen zwischen Ihren Medikamenten. Erhalten Sie verständliche Hinweise für das Gespräch mit Arzt oder Apotheke.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" className="bg-background">
      <body className={`${inter.variable} font-sans antialiased`}>
        <SkipLink />
        {children}
        <CookieBanner />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { InteractionsSection } from "@/components/interactions-section"
import { SourcesSection } from "@/components/sources-section"
import { SmartCaptureSection } from "@/components/smart-capture-section"
import { HouseholdSection } from "@/components/household-section"
import { ExportSection } from "@/components/export-section"
import { CapabilitiesSection } from "@/components/capabilities-section"
import { PrivacySection } from "@/components/privacy-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroSection />
        <InteractionsSection />
        <SourcesSection />
        <SmartCaptureSection />
        <HouseholdSection />
        <ExportSection />
        <CapabilitiesSection />
        <PrivacySection />
      </main>
      <Footer />
    </>
  )
}
