#!/bin/bash

# Vercel Deployment Script for gabrielebalog.com
echo "🚀 Starting Vercel deployment for gabrielebalog.com..."

# Check if Vercel CLI is available
if ! command -v vercel &> /dev/null; then
    echo "📦 Installing Vercel CLI..."
    npm install -g vercel
fi

# Set working directory
cd /Users/gabriele/Blog

# Clean previous builds
echo "🧹 Cleaning previous builds..."
rm -rf .vercel

# Generate fresh sitemap
echo "🗺️ Generating fresh sitemap..."
node scripts/generate-sitemap.js

# Deploy to Vercel
echo "🚀 Deploying to Vercel..."
echo "Configuration will be:"
echo "  Project: gabrielebalog-blog"
echo "  Framework: Next.js"
echo "  Build Command: npm run build"
echo "  Output Directory: out"
echo ""

# Deploy with production flag
vercel --prod --confirm

echo ""
echo "✅ Deployment initiated!"
echo "📋 Next steps:"
echo "  1. Configure custom domain: vercel domains add gabrielebalog.com"
echo "  2. Set up DNS records as instructed by Vercel"
echo "  3. Wait for SSL certificate provisioning"
echo "  4. Verify site is live"
echo ""
echo "🎉 gabrielebalog.com will be live shortly!"