import { getPostsByCategory } from '@/lib/posts'
import PostCard from '@/components/PostCard'

export const metadata = {
  title: 'Toolkit - Strumenti Pratici per Educatori',
  description: 'Risorse scaricabili, checklist diagnostiche e protocolli pratici per identificare e contrastare il brain rot in contesti educativi.',
}

export default function ToolkitPage() {
  const posts = getPostsByCategory('toolkit')

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4 font-serif">
          Toolkit Pratico
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Strumenti operativi, checklist diagnostiche e protocolli testati 
          per identificare, monitorare e contrastare il brain rot digitale 
          in contesti educativi e familiari.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-green-900 mb-2">
            Strumenti Diagnostici
          </h3>
          <p className="text-green-800 text-sm">
            Checklist e griglie di osservazione per identificare i primi segni del brain rot
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            Protocolli di Intervento
          </h3>
          <p className="text-blue-800 text-sm">
            Metodologie step-by-step per implementare contromisure efficaci
          </p>
        </div>

        <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
          <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-orange-900 mb-2">
            Risorse Formative
          </h3>
          <p className="text-orange-800 text-sm">
            Guide per la formazione di educatori e coinvolgimento delle famiglie
          </p>
        </div>
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-600 text-lg mb-6">
            Toolkit in fase di finalizzazione. I primi strumenti saranno disponibili a breve.
          </p>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 max-w-2xl mx-auto">
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">
              Anteprima in Arrivo
            </h3>
            <p className="text-yellow-700">
              Il Kit Diagnostico Brain Rot sarà il primo strumento disponibile per il download. 
              Include checklist comportamentali, protocolli di osservazione e griglie di monitoraggio 
              testate su oltre 200 soggetti.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}

      <div className="mt-16 bg-gray-900 text-white rounded-lg p-8">
        <h2 className="text-2xl font-bold mb-4 font-serif">
          Toolkit su Misura
        </h2>
        <p className="text-gray-300 mb-6">
          Hai bisogno di strumenti specifici per il tuo contesto educativo? 
          Posso sviluppare toolkit personalizzati basati sulle caratteristiche 
          della tua istituzione e del tuo target di studenti.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a 
            href="mailto:toolkit@gabrielebalog.com" 
            className="bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-center"
          >
            Richiedi Consulenza
          </a>
          <a 
            href="/about" 
            className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors text-center"
          >
            Scopri i Servizi
          </a>
        </div>
      </div>
    </div>
  )
}