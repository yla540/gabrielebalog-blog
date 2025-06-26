import { getAllPosts, getPostBySlug } from '@/lib/posts'
// import { MDXRemote } from 'next-mdx-remote/rsc'
import { format } from 'date-fns'
import { it } from 'date-fns/locale'
import { notFound } from 'next/navigation'
import Link from 'next/link'

const categoryLabels = {
  osservatorio: "L'Osservatorio",
  metodologie: 'Metodologie',
  applicazioni: 'Applicazioni',
  toolkit: 'Toolkit',
  movimento: 'Movimento'
}

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((post) => ({
    slug: post.slug.split('/'),
  }))
}

export async function generateMetadata({ params }: { params: { slug: string[] } }) {
  const post = getPostBySlug(params.slug.join('/'))
  
  if (!post) {
    return {
      title: 'Articolo non trovato'
    }
  }

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      authors: ['Gabriele Balog'],
    },
  }
}

export default function BlogPost({ params }: { params: { slug: string[] } }) {
  const post = getPostBySlug(params.slug.join('/'))

  if (!post) {
    notFound()
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <Link href="/blog" className="text-primary-600 hover:text-primary-700 font-medium">
          ← Torna al blog
        </Link>
      </div>

      <article className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-8">
          <div className="mb-6">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800">
              {categoryLabels[post.category as keyof typeof categoryLabels]}
            </span>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-4 font-serif leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center text-gray-600 mb-8 space-x-6">
            <time dateTime={post.date}>
              {format(new Date(post.date), 'dd MMMM yyyy', { locale: it })}
            </time>
            <span>{post.readingTime}</span>
            <span>di Gabriele Balog</span>
          </div>

          <div className="prose prose-lg max-w-none">
            <div dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br />') }} />
          </div>

          {post.tags.length > 0 && (
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Tag correlati:</h3>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      <div className="mt-12 text-center">
        <Link 
          href="/blog"
          className="inline-flex items-center px-6 py-3 border border-primary-600 text-primary-600 font-medium rounded-lg hover:bg-primary-50 transition-colors"
        >
          Leggi altri articoli
        </Link>
      </div>
    </div>
  )
}