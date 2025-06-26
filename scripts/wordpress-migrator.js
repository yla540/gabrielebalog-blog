const fs = require('fs')
const path = require('path')

/**
 * WordPress to Markdown Migration Tool
 * Converts WordPress export XML to Next.js Markdown structure
 */

class WordPressMigrator {
  constructor(options = {}) {
    this.options = {
      contentDir: 'content',
      outputDir: 'migrated-content',
      preserveUrls: true,
      ...options
    }
    
    // Category mapping for gabrielebalog.com structure
    this.categoryMapping = {
      'uncategorized': 'osservatorio',
      'blog': 'osservatorio', 
      'education': 'metodologie',
      'tools': 'toolkit',
      'case-studies': 'applicazioni',
      'community': 'movimento'
    }
  }

  /**
   * Main migration function
   * @param {string} wpExportFile - Path to WordPress XML export
   */
  async migrate(wpExportFile) {
    console.log('🚀 Starting WordPress migration...')
    
    try {
      // Step 1: Parse WordPress XML export
      const wpData = await this.parseWordPressExport(wpExportFile)
      
      // Step 2: Convert posts to Markdown
      const posts = await this.convertPosts(wpData.posts)
      
      // Step 3: Generate URL mapping for redirects
      const urlMappings = this.generateUrlMappings(posts)
      
      // Step 4: Save converted content
      await this.saveConvertedContent(posts)
      
      // Step 5: Generate redirect configuration
      await this.generateRedirectConfig(urlMappings)
      
      console.log('✅ Migration completed successfully!')
      console.log(`📁 Content saved to: ${this.options.outputDir}`)
      console.log(`🔗 URL mappings: ${posts.length} redirects generated`)
      
      return {
        posts: posts.length,
        urlMappings,
        success: true
      }
      
    } catch (error) {
      console.error('❌ Migration failed:', error.message)
      throw error
    }
  }

  /**
   * Parse WordPress XML export
   */
  async parseWordPressExport(filePath) {
    // Note: This would use xml2js or similar XML parser
    // For now, providing structure for manual implementation
    
    console.log('📖 Parsing WordPress export...')
    
    // Placeholder - in real implementation would parse XML
    return {
      posts: [], // Array of WordPress posts
      pages: [], // Array of WordPress pages  
      media: [], // Array of media attachments
      categories: [], // Array of categories
      tags: [] // Array of tags
    }
  }

  /**
   * Convert WordPress posts to Markdown format
   */
  async convertPosts(wpPosts) {
    console.log(`🔄 Converting ${wpPosts.length} posts...`)
    
    const convertedPosts = []
    
    for (const post of wpPosts) {
      try {
        const converted = await this.convertSinglePost(post)
        convertedPosts.push(converted)
      } catch (error) {
        console.warn(`⚠️  Failed to convert post: ${post.title}`, error.message)
      }
    }
    
    return convertedPosts
  }

  /**
   * Convert single WordPress post to Markdown
   */
  async convertSinglePost(wpPost) {
    // Determine target category based on WordPress categories
    const category = this.mapCategory(wpPost.categories)
    
    // Clean and convert content
    const content = this.convertContentToMarkdown(wpPost.content)
    
    // Generate frontmatter
    const frontmatter = this.generateFrontmatter(wpPost, category)
    
    // Create slug
    const slug = this.generateSlug(wpPost.title)
    
    return {
      slug: `${category}/${slug}`,
      filename: `${slug}.md`,
      category,
      frontmatter,
      content,
      originalUrl: wpPost.url,
      newUrl: `/blog/${category}/${slug}`
    }
  }

  /**
   * Map WordPress category to new blog structure
   */
  mapCategory(wpCategories = []) {
    // Default to 'osservatorio' if no match found
    for (const cat of wpCategories) {
      const mapped = this.categoryMapping[cat.slug]
      if (mapped) return mapped
    }
    return 'osservatorio'
  }

  /**
   * Convert WordPress HTML content to clean Markdown
   */
  convertContentToMarkdown(htmlContent) {
    if (!htmlContent) return ''
    
    // Basic HTML to Markdown conversion
    let markdown = htmlContent
      // Convert headers
      .replace(/<h1[^>]*>(.*?)<\/h1>/gi, '# $1')
      .replace(/<h2[^>]*>(.*?)<\/h2>/gi, '## $1')
      .replace(/<h3[^>]*>(.*?)<\/h3>/gi, '### $1')
      .replace(/<h4[^>]*>(.*?)<\/h4>/gi, '#### $1')
      
      // Convert paragraphs
      .replace(/<p[^>]*>(.*?)<\/p>/gi, '$1\n\n')
      
      // Convert links
      .replace(/<a[^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/gi, '[$2]($1)')
      
      // Convert images
      .replace(/<img[^>]*src="([^"]*)"[^>]*alt="([^"]*)"[^>]*>/gi, '![$2]($1)')
      
      // Convert lists
      .replace(/<ul[^>]*>(.*?)<\/ul>/gis, '$1')
      .replace(/<ol[^>]*>(.*?)<\/ol>/gis, '$1')
      .replace(/<li[^>]*>(.*?)<\/li>/gi, '- $1')
      
      // Convert emphasis
      .replace(/<strong[^>]*>(.*?)<\/strong>/gi, '**$1**')
      .replace(/<em[^>]*>(.*?)<\/em>/gi, '*$1*')
      
      // Convert blockquotes
      .replace(/<blockquote[^>]*>(.*?)<\/blockquote>/gis, '> $1')
      
      // Clean up remaining HTML tags
      .replace(/<[^>]*>/g, '')
      
      // Clean up multiple newlines
      .replace(/\n\n\n+/g, '\n\n')
      .trim()
    
    return markdown
  }

  /**
   * Generate frontmatter for Markdown file
   */
  generateFrontmatter(wpPost, category) {
    return {
      title: wpPost.title || 'Untitled',
      description: wpPost.excerpt || this.generateExcerpt(wpPost.content),
      date: wpPost.date || new Date().toISOString().split('T')[0],
      category,
      tags: wpPost.tags?.map(tag => tag.name) || [],
      featured: wpPost.featured || false,
      draft: wpPost.status !== 'publish'
    }
  }

  /**
   * Generate excerpt from content if not available
   */
  generateExcerpt(content, maxLength = 160) {
    if (!content) return ''
    
    const cleanText = content
      .replace(/<[^>]*>/g, '') // Remove HTML
      .replace(/\s+/g, ' ') // Normalize whitespace
      .trim()
    
    if (cleanText.length <= maxLength) return cleanText
    
    const truncated = cleanText.substring(0, maxLength)
    const lastSpace = truncated.lastIndexOf(' ')
    
    return lastSpace > 0 
      ? truncated.substring(0, lastSpace) + '...'
      : truncated + '...'
  }

  /**
   * Generate URL-safe slug from title
   */
  generateSlug(title) {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '') // Remove special chars
      .replace(/\s+/g, '-') // Replace spaces with hyphens
      .replace(/-+/g, '-') // Remove multiple hyphens
      .trim('-') // Remove leading/trailing hyphens
  }

  /**
   * Generate URL mappings for redirects
   */
  generateUrlMappings(posts) {
    return posts.map(post => ({
      source: post.originalUrl,
      destination: post.newUrl,
      permanent: true
    }))
  }

  /**
   * Save converted content to filesystem
   */
  async saveConvertedContent(posts) {
    console.log('💾 Saving converted content...')
    
    // Create output directories
    const categories = [...new Set(posts.map(post => post.category))]
    for (const category of categories) {
      const categoryDir = path.join(this.options.outputDir, category)
      if (!fs.existsSync(categoryDir)) {
        fs.mkdirSync(categoryDir, { recursive: true })
      }
    }
    
    // Save each post
    for (const post of posts) {
      const filePath = path.join(this.options.outputDir, post.category, post.filename)
      const fileContent = this.formatMarkdownFile(post.frontmatter, post.content)
      
      fs.writeFileSync(filePath, fileContent, 'utf8')
    }
    
    console.log(`✅ Saved ${posts.length} posts`)
  }

  /**
   * Format complete Markdown file with frontmatter
   */
  formatMarkdownFile(frontmatter, content) {
    const yamlFrontmatter = Object.entries(frontmatter)
      .map(([key, value]) => {
        if (Array.isArray(value)) {
          return `${key}: [${value.map(v => `"${v}"`).join(', ')}]`
        }
        if (typeof value === 'string') {
          return `${key}: "${value}"`
        }
        return `${key}: ${value}`
      })
      .join('\n')
    
    return `---\n${yamlFrontmatter}\n---\n\n${content}`
  }

  /**
   * Generate redirect configuration for Vercel/Next.js
   */
  async generateRedirectConfig(urlMappings) {
    const vercelRedirects = {
      redirects: urlMappings.map(mapping => ({
        source: mapping.source.replace('https://gabrielebalog.com', ''),
        destination: mapping.destination,
        permanent: true
      }))
    }
    
    // Save to vercel.json
    const vercelConfigPath = path.join(process.cwd(), 'vercel-redirects.json')
    fs.writeFileSync(vercelConfigPath, JSON.stringify(vercelRedirects, null, 2))
    
    // Also generate Next.js redirects for next.config.js
    const nextjsRedirects = `
// Auto-generated WordPress migration redirects
const wpRedirects = ${JSON.stringify(urlMappings, null, 2)}

module.exports = {
  async redirects() {
    return wpRedirects
  }
}
`
    
    const nextConfigPath = path.join(process.cwd(), 'next-config-redirects.js')
    fs.writeFileSync(nextConfigPath, nextjsRedirects)
    
    console.log('🔗 Redirect configuration generated')
  }
}

// Export for use
module.exports = WordPressMigrator

// CLI usage example
if (require.main === module) {
  const migrator = new WordPressMigrator({
    outputDir: 'migrated-content'
  })
  
  // Example usage:
  // node wordpress-migrator.js export.xml
  const exportFile = process.argv[2]
  if (!exportFile) {
    console.log('Usage: node wordpress-migrator.js <wordpress-export.xml>')
    process.exit(1)
  }
  
  migrator.migrate(exportFile)
    .then(result => {
      console.log('Migration completed:', result)
    })
    .catch(error => {
      console.error('Migration failed:', error)
      process.exit(1)
    })
}