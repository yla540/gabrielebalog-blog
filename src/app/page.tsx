import { getAllPosts, getFeaturedPosts } from '@/lib/posts'
import PostCard from '@/components/PostCard'
import Link from 'next/link'

export default function Home() {
  const featuredPosts = getFeaturedPosts()
  const recentPosts = getAllPosts().slice(0, 6)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <section className="text-center py-16 mb-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-6 font-serif">
          Educazione Digitale <br />
          <span className="text-primary-600">Contro il Brain Rot</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
          Metodologie innovative, osservazioni cliniche e strumenti pratici per genitori ed educatori 
          nella lotta contro il degrado cognitivo digitale.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="/osservatorio" 
            className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
          >
            Inizia dall'Osservatorio
          </Link>
          <Link 
            href="/toolkit" 
            className="border-2 border-primary-600 text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
          >
            Scarica il Toolkit
          </Link>
        </div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 font-serif">Articoli in Evidenza</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPosts.map((post) => (
              <PostCard key={post.slug} post={post} featured />
            ))}
          </div>
        </section>
      )}

      {/* Recent Posts */}
      <section className="mb-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 font-serif">Ultimi Articoli</h2>
          <Link 
            href="/blog" 
            className="text-primary-600 hover:text-primary-700 font-semibold"
          >
            Vedi tutti →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recentPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      {/* Categories Overview */}
      <section className="bg-white rounded-lg p-8 border border-gray-200">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center font-serif">
          Esplora le Sezioni
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link href="/osservatorio" className="group p-6 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-all">
            <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-primary-700">L'Osservatorio</h3>
            <p className="text-gray-600">Analisi cliniche e osservazioni metodiche del fenomeno brain rot</p>
          </Link>
          <Link href="/metodologie" className="group p-6 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-all">
            <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-primary-700">Metodologie</h3>
            <p className="text-gray-600">Framework scientifici e protocolli di intervento educativo</p>
          </Link>
          <Link href="/toolkit" className="group p-6 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-all">
            <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-primary-700">Toolkit</h3>
            <p className="text-gray-600">Strumenti pratici e risorse scaricabili per educatori</p>
          </Link>
        </div>
      </section>
    </div>
  )
}