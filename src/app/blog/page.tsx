import { getAllPosts } from '@/lib/posts'
import PostCard from '@/components/PostCard'

export const metadata = {
  title: 'Blog - Tutti gli Articoli',
  description: 'Esplora tutti gli articoli su educazione digitale, brain rot e metodologie innovative per genitori ed educatori.',
}

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4 font-serif">
          Tutti gli Articoli
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Esplora la raccolta completa di articoli su educazione digitale, 
          metodologie innovative e strumenti pratici per contrastare il brain rot.
        </p>
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-600 text-lg">
            Nessun articolo pubblicato al momento. Torna presto per nuovi contenuti!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}