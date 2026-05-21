import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Prompt Version Diffr — Visual Diff Tool for AI Prompts',
  description: 'Compare AI prompt versions side-by-side, track performance metrics, and highlight changes. Built for AI engineers and prompt engineers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="8a996419-9e0a-4de5-8194-1594b5cff6d4"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
