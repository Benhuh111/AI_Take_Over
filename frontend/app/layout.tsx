import type { Metadata } from 'next'
import './globals.css'
import { NavBar } from '../components/NavBar'
import { Footer } from '../components/Footer'
import { FavoritesProvider } from '../components/FavoritesProvider'

export const metadata: Metadata = {
  title: 'AI Dominion',
  description: 'A playful look at the AI-powered future — portfolio, projects, and survival plan.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Prevent theme flash and respect system preference before paint */}
        <script
          dangerouslySetInnerHTML={{ __html: `
(function(){
  try {
    var ls = localStorage.getItem('theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = ls || (prefersDark ? 'dark' : 'light');
    if (theme === 'dark') document.documentElement.classList.add('dark');
  } catch {}
})();`}}
        />
      </head>
      <body>
        {/* Skip link for keyboard users */}
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 btn">Skip to content</a>
        <FavoritesProvider>
          <div className="min-h-screen flex flex-col">
            <NavBar />
            <main id="main" className="flex-1 py-8">
              <div className="container">{children}</div>
            </main>
            <Footer />
          </div>
        </FavoritesProvider>
      </body>
    </html>
  )
}
