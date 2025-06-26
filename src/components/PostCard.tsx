import Link from 'next/link'
import { format } from 'date-fns'
import { it } from 'date-fns/locale'
import { Post } from '@/lib/posts'

interface PostCardProps {
  post: Post
  featured?: boolean
}

const categoryLabels = {
  osservatorio: "L'Osservatorio",
  metodologie: 'Metodologie',
  applicazioni: 'Applicazioni',
  toolkit: 'Toolkit',
  movimento: 'Movimento'
}

const categoryColors = {
  osservatorio: 'bg-blue-100 text-blue-800',
  metodologie: 'bg-green-100 text-green-800',
  applicazioni: 'bg-purple-100 text-purple-800',
  toolkit: 'bg-orange-100 text-orange-800',
  movimento: 'bg-red-100 text-red-800'
}

export default function PostCard({ post, featured = false }: PostCardProps) {
  return (
    <article className={`bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300 ${featured ? 'md:col-span-2' : ''}`}>
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${categoryColors[post.category as keyof typeof categoryColors]}`}>
            {categoryLabels[post.category as keyof typeof categoryLabels]}
          </span>
          <div className="flex items-center text-sm text-gray-500 space-x-4">
            <time dateTime={post.date}>
              {format(new Date(post.date), 'dd MMMM yyyy', { locale: it })}
            </time>
            <span>{post.readingTime}</span>
          </div>
        </div>
        
        <Link href={`/blog/${post.slug}`}>
          <h2 className={`font-bold text-gray-900 mb-3 hover:text-primary-600 transition-colors ${featured ? 'text-2xl' : 'text-xl'}`}>
            {post.title}
          </h2>
        </Link>
        
        <p className="text-gray-600 mb-4 leading-relaxed">
          {post.description}
        </p>
        
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag) => (
              <span key={tag} className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-700">
                {tag}
              </span>
            ))}
          </div>
        )}
        
        <Link 
          href={`/blog/${post.slug}`}
          className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium text-sm"
        >
          Leggi articolo
          <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </article>
  )
}