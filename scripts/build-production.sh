#!/bin/bash

# Production build script for gabrielebalog.com
echo "🏗️  Building gabrielebalog.com for production..."

set -e  # Exit on any error

# Clean previous builds
echo "🧹 Cleaning previous builds..."
rm -rf .next out node_modules/.cache

# Generate sitemap
echo "🗺️  Generating sitemap..."
node scripts/generate-sitemap.js

# Install dependencies (production only)
echo "📦 Installing production dependencies..."
npm ci --only=production

# Build the application
echo "🔨 Building Next.js application..."
npm run build

# Verify build
echo "✅ Build verification..."
if [ -d "out" ]; then
    echo "✅ Static export successful"
    echo "📁 Files generated: $(find out -type f | wc -l)"
    echo "📊 Build size: $(du -sh out | cut -f1)"
else
    echo "❌ Build failed - no output directory"
    exit 1
fi

# SEO verification
echo "🔍 SEO verification..."
if [ -f "out/sitemap.xml" ]; then
    echo "✅ Sitemap.xml present"
else
    echo "⚠️  Sitemap.xml missing"
fi

if [ -f "out/robots.txt" ]; then
    echo "✅ Robots.txt present" 
else
    echo "⚠️  Robots.txt missing"
fi

# Performance check
echo "⚡ Performance check..."
if [ -f "out/index.html" ]; then
    SIZE=$(wc -c < out/index.html)
    if [ $SIZE -lt 100000 ]; then
        echo "✅ HTML size optimal: ${SIZE} bytes"
    else
        echo "⚠️  HTML size large: ${SIZE} bytes"
    fi
else
    echo "❌ index.html missing"
    exit 1
fi

echo ""
echo "🎉 Production build completed successfully!"
echo "📦 Ready for deployment to gabrielebalog.com"
echo ""
echo "Next steps:"
echo "1. Deploy to Vercel: vercel --prod"  
echo "2. Update DNS to point to Vercel"
echo "3. Verify site loads at gabrielebalog.com"
echo "4. Submit sitemap to Google Search Console"