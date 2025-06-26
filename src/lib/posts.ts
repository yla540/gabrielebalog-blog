import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import readingTime from 'reading-time'

const postsDirectory = path.join(process.cwd(), 'content')

export interface Post {
  slug: string
  title: string
  description: string
  date: string
  category: string
  tags: string[]
  featured: boolean
  readingTime: string
  content: string
  draft?: boolean
}

export function getAllPosts(): Post[] {
  const categories = ['osservatorio', 'metodologie', 'applicazioni', 'toolkit', 'movimento']
  const posts: Post[] = []

  categories.forEach(category => {
    const categoryDir = path.join(postsDirectory, category)
    if (!fs.existsSync(categoryDir)) return

    const files = fs.readdirSync(categoryDir)
    files.forEach(file => {
      if (file.endsWith('.md')) {
        const slug = file.replace(/\.md$/, '')
        const fullPath = path.join(categoryDir, file)
        const fileContents = fs.readFileSync(fullPath, 'utf8')
        const { data, content } = matter(fileContents)
        
        if (!data.draft) {
          posts.push({
            slug: `${category}/${slug}`,
            title: data.title,
            description: data.description,
            date: data.date,
            category,
            tags: data.tags || [],
            featured: data.featured || false,
            readingTime: readingTime(content).text,
            content,
            draft: data.draft || false
          })
        }
      }
    })
  })

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPostBySlug(slug: string): Post | null {
  const [category, filename] = slug.split('/')
  const fullPath = path.join(postsDirectory, category, `${filename}.md`)
  
  if (!fs.existsSync(fullPath)) return null
  
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)
  
  return {
    slug,
    title: data.title,
    description: data.description,
    date: data.date,
    category,
    tags: data.tags || [],
    featured: data.featured || false,
    readingTime: readingTime(content).text,
    content,
    draft: data.draft || false
  }
}

export function getPostsByCategory(category: string): Post[] {
  return getAllPosts().filter(post => post.category === category)
}

export function getFeaturedPosts(): Post[] {
  return getAllPosts().filter(post => post.featured).slice(0, 3)
}