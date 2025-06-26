import type { Metadata } from 'next'
import { Inter, Merriweather } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const merriweather = Merriweather({ 
  subsets: ['latin'], 
  weight: ['300', '400', '700'],
  variable: '--font-merriweather'
})

export const metadata: Metadata = {
  title: {
    default: 'Gabriele Balog - Educazione Digitale e Brain Rot',
    template: '%s | Gabriele Balog'
  },
  description: 'Blog professionale su brain rot, educazione digitale e metodologie innovative per genitori ed educatori',
  keywords: ['brain rot', 'educazione digitale', 'genitori', 'educatori', 'neuroplasticità'],
  authors: [{ name: 'Gabriele Balog' }],
  creator: 'Gabriele Balog',
  metadataBase: new URL('https://gabrielebalog.com'),
  openGraph: {
    type: 'website',
    locale: 'it_IT',
    url: 'https://gabrielebalog.com',
    title: 'Gabriele Balog - Educazione Digitale e Brain Rot',
    description: 'Blog professionale su brain rot, educazione digitale e metodologie innovative',
    siteName: 'Gabriele Balog',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gabriele Balog - Educazione Digitale e Brain Rot',
    description: 'Blog professionale su brain rot, educazione digitale e metodologie innovative',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="it" className={`${inter.variable} ${merriweather.variable}`}>
      <body className="font-sans bg-gray-50 text-gray-900">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="bg-gray-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4 font-serif">Gabriele Balog</h3>
                <p className="text-gray-300">
                  Esperto in educazione digitale e metodologie innovative contro il brain rot
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider">Sezioni</h4>
                <ul className="space-y-2 text-gray-300">
                  <li><a href="/osservatorio" className="hover:text-white transition-colors">L'Osservatorio</a></li>
                  <li><a href="/metodologie" className="hover:text-white transition-colors">Metodologie</a></li>
                  <li><a href="/toolkit" className="hover:text-white transition-colors">Toolkit</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider">Contatti</h4>
                <p className="text-gray-300">
                  Per consulenze e collaborazioni:<br />
                  <a href="mailto:gabriele@gabrielebalog.com" className="hover:text-white transition-colors">
                    gabriele@gabrielebalog.com
                  </a>
                </p>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
              <p>&copy; {new Date().getFullYear()} Gabriele Balog. Tutti i diritti riservati.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}