import Link from 'next/link'

const categories = [
  { slug: 'osservatorio', name: "L'Osservatorio", description: 'Analisi e osservazioni' },
  { slug: 'metodologie', name: 'Metodologie', description: 'Framework e protocolli' },
  { slug: 'applicazioni', name: 'Applicazioni', description: 'Casi studio pratici' },
  { slug: 'toolkit', name: 'Toolkit', description: 'Risorse scaricabili' },
  { slug: 'movimento', name: 'Movimento', description: 'Community e collaborazioni' }
]

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="text-2xl font-bold text-gray-900 font-serif">
            Gabriele Balog
          </Link>
          
          <nav className="hidden md:flex space-x-8">
            {categories.map((category) => (
              <Link 
                key={category.slug}
                href={`/${category.slug}`}
                className="text-gray-700 hover:text-primary-600 transition-colors duration-200 font-medium"
                title={category.description}
              >
                {category.name}
              </Link>
            ))}
            <Link 
              href="/about"
              className="text-gray-700 hover:text-primary-600 transition-colors duration-200 font-medium"
            >
              Chi Sono
            </Link>
          </nav>

          <button className="md:hidden">
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}