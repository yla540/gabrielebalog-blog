const fs = require('fs')
const path = require('path')

/**
 * Generate sitemap.xml for gabrielebalog.com
 */

const SITE_URL = 'https://gabrielebalog.com'

function generateSitemap() {
  console.log('🗺️  Generating sitemap.xml...')
  
  const currentDate = new Date().toISOString().split('T')[0]
  
  // Static pages
  const staticPages = [
    {
      url: '/',
      changefreq: 'weekly',
      priority: '1.0',
      lastmod: currentDate
    },
    {
      url: '/blog/',
      changefreq: 'daily',
      priority: '0.9',
      lastmod: currentDate
    },
    {
      url: '/osservatorio/',
      changefreq: 'weekly',
      priority: '0.8',
      lastmod: currentDate
    },
    {
      url: '/metodologie/',
      changefreq: 'weekly',
      priority: '0.8',
      lastmod: currentDate
    },
    {
      url: '/applicazioni/',
      changefreq: 'weekly',
      priority: '0.8',
      lastmod: currentDate
    },
    {
      url: '/toolkit/',
      changefreq: 'weekly',
      priority: '0.9',
      lastmod: currentDate
    },
    {
      url: '/movimento/',
      changefreq: 'weekly',
      priority: '0.7',
      lastmod: currentDate
    },
    {
      url: '/about/',
      changefreq: 'monthly',
      priority: '0.6',
      lastmod: currentDate
    }
  ]
  
  // Dynamic blog posts
  const blogPosts = getBlogPosts()
  
  // Combine all URLs
  const allPages = [...staticPages, ...blogPosts]
  
  // Generate XML
  const sitemap = generateSitemapXML(allPages)
  
  // Save sitemap
  fs.writeFileSync(path.join(process.cwd(), 'public', 'sitemap.xml'), sitemap)
  
  console.log(`✅ Sitemap generated with ${allPages.length} URLs`)
  console.log('📍 Saved to: public/sitemap.xml')
  
  return allPages.length
}

function getBlogPosts() {
  const posts = []
  const contentDir = path.join(process.cwd(), 'content')
  
  if (!fs.existsSync(contentDir)) {
    console.log('📂 No content directory found, skipping blog posts')
    return posts
  }
  
  const categories = ['osservatorio', 'metodologie', 'applicazioni', 'toolkit', 'movimento']
  
  categories.forEach(category => {
    const categoryDir = path.join(contentDir, category)
    
    if (fs.existsSync(categoryDir)) {
      const files = fs.readdirSync(categoryDir)
      
      files.forEach(file => {
        if (file.endsWith('.md')) {
          const slug = file.replace(/\.md$/, '')
          const filePath = path.join(categoryDir, file)
          const stats = fs.statSync(filePath)
          
          posts.push({
            url: `/blog/${category}/${slug}/`,
            changefreq: 'monthly',
            priority: '0.7',
            lastmod: stats.mtime.toISOString().split('T')[0]
          })
        }
      })
    }
  })
  
  return posts
}

function generateSitemapXML(pages) {
  const urls = pages.map(page => `  <url>
    <loc>${SITE_URL}${page.url}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('\n')
  
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`
}

// Run if called directly
if (require.main === module) {
  generateSitemap()
}

module.exports = { generateSitemap }