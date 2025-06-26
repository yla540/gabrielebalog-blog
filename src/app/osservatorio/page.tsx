import { getPostsByCategory } from '@/lib/posts'
import PostCard from '@/components/PostCard'

export const metadata = {
  title: "L'Osservatorio - Analisi del Brain Rot",
  description: 'Osservazioni cliniche e analisi metodiche del fenomeno brain rot digitale. Dati, pattern comportamentali e documentazione scientifica.',
}

export default function OsservatorioPage() {
  const posts = getPostsByCategory('osservatorio')

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4 font-serif">
          L'Osservatorio
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Analisi cliniche e osservazioni metodiche del fenomeno brain rot digitale. 
          Documentazione scientifica di pattern comportamentali emergenti nei giovani 
          esposti a contenuti digitali ad alta stimolazione.
        </p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-12">
        <h2 className="text-lg font-semibold text-blue-900 mb-3">
          Metodologia di Osservazione
        </h2>
        <p className="text-blue-800">
          Tutti i dati presentati in questa sezione derivano da osservazioni dirette 
          condotte su campioni controllati in contesti educativi reali. L'approccio 
          è puramente osservativo e documentativo, senza interventi sperimentali.
        </p>
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-600 text-lg">
            Articoli di osservazione in preparazione. Il primo report sarà pubblicato a breve.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}

      <div className="mt-16 bg-gray-50 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 font-serif">
          Contribuisci all'Osservatorio
        </h2>
        <p className="text-gray-700 mb-6">
          Se sei un educatore, genitore o professionista che ha osservato pattern 
          comportamentali simili nel tuo contesto, la tua documentazione è preziosa 
          per ampliare la base dati di questo progetto.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a 
            href="/toolkit" 
            className="bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors text-center"
          >
            Scarica Kit Diagnostico
          </a>
          <a 
            href="mailto:osservatorio@gabrielebalog.com" 
            className="border-2 border-primary-600 text-primary-600 px-6 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors text-center"
          >
            Condividi Osservazioni
          </a>
        </div>
      </div>
    </div>
  )
}