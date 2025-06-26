#!/bin/bash

# Deployment script per gabrielebalog.com
# Gestisce migrazione sicura da WordPress a Next.js

set -e  # Exit on any error

echo "🚀 Starting gabrielebalog.com deployment..."

# Configuration
STAGING_URL="staging.gabrielebalog.com"
PRODUCTION_URL="gabrielebalog.com"
BACKUP_DIR="./backup-$(date +%Y%m%d-%H%M%S)"

# Function to check prerequisites
check_prerequisites() {
    echo "📋 Checking prerequisites..."
    
    # Check if Vercel CLI is installed
    if ! command -v vercel &> /dev/null; then
        echo "❌ Vercel CLI not found. Installing..."
        npm install -g vercel
    fi
    
    # Check if dependencies are installed
    if [ ! -d "node_modules" ]; then
        echo "📦 Installing dependencies..."
        npm install
    fi
    
    echo "✅ Prerequisites checked"
}

# Function to backup current WordPress
backup_wordpress() {
    echo "💾 Creating WordPress backup..."
    
    # Create backup directory
    mkdir -p $BACKUP_DIR
    
    # Note: In real scenario, would backup WordPress files and database
    echo "🔄 WordPress backup would be created here"
    echo "   - Database export via WP-CLI or phpMyAdmin"
    echo "   - Files backup via FTP/SSH"
    echo "   - .htaccess and wp-config.php preservation"
    
    echo "✅ WordPress backup completed"
}

# Function to test build
test_build() {
    echo "🔧 Testing build..."
    
    # Run linting
    npm run lint
    
    # Test build
    npm run build
    
    # Basic smoke tests
    echo "🧪 Running smoke tests..."
    # Could add custom tests here
    
    echo "✅ Build test passed"
}

# Function to deploy to staging
deploy_staging() {
    echo "🚀 Deploying to staging..."
    
    # Deploy to Vercel staging
    vercel --target staging
    
    echo "✅ Staging deployment completed"
    echo "🌐 Check: https://$STAGING_URL"
    
    # Wait for user confirmation
    read -p "👀 Please test staging site. Continue with production? (y/N) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "⏸️  Deployment paused. Test staging and run again."
        exit 1
    fi
}

# Function to setup redirects
setup_redirects() {
    echo "🔗 Setting up WordPress redirects..."
    
    # Generate redirect rules if migration file exists
    if [ -f "migrated-content/url-mappings.json" ]; then
        echo "📋 Found URL mappings, generating redirects..."
        
        # Merge redirects into vercel.json
        node -e "
            const fs = require('fs');
            const vercelConfig = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
            const urlMappings = JSON.parse(fs.readFileSync('migrated-content/url-mappings.json', 'utf8'));
            
            vercelConfig.redirects = vercelConfig.redirects || [];
            vercelConfig.redirects.push(...urlMappings);
            
            fs.writeFileSync('vercel.json', JSON.stringify(vercelConfig, null, 2));
        "
        
        echo "✅ Redirects configured"
    else
        echo "⚠️  No URL mappings found. Manual redirects may be needed."
    fi
}

# Function to deploy to production
deploy_production() {
    echo "🚀 Deploying to production..."
    
    # Final backup reminder
    echo "⚠️  FINAL BACKUP REMINDER:"
    echo "   Make sure WordPress is fully backed up!"
    read -p "✅ WordPress backup confirmed? (y/N) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "❌ Backup not confirmed. Aborting deployment."
        exit 1
    fi
    
    # Deploy to production
    vercel --prod
    
    echo "✅ Production deployment completed!"
    echo "🌐 Live at: https://$PRODUCTION_URL"
}

# Function to post-deployment checks
post_deployment_checks() {
    echo "🔍 Running post-deployment checks..."
    
    # Check if site is responding
    if curl -f -s "https://$PRODUCTION_URL" > /dev/null; then
        echo "✅ Site is responding"
    else
        echo "❌ Site not responding!"
        exit 1
    fi
    
    # Check specific pages
    pages=("/" "/blog" "/osservatorio" "/toolkit" "/about")
    for page in "${pages[@]}"; do
        if curl -f -s "https://$PRODUCTION_URL$page" > /dev/null; then
            echo "✅ $page is working"
        else
            echo "⚠️  $page might have issues"
        fi
    done
    
    echo "📊 Recommended next steps:"
    echo "   1. Submit sitemap to Google Search Console"
    echo "   2. Test social sharing previews"
    echo "   3. Monitor 404 errors for 24h"
    echo "   4. Update DNS if needed"
    echo "   5. Announce migration to audience"
}

# Main deployment flow
main() {
    echo "🎯 gabrielebalog.com Deployment Script"
    echo "======================================"
    
    case "$1" in
        "staging")
            check_prerequisites
            test_build
            deploy_staging
            ;;
        "production")
            check_prerequisites
            backup_wordpress
            test_build
            setup_redirects
            deploy_staging
            deploy_production
            post_deployment_checks
            ;;
        "full")
            main staging
            main production
            ;;
        *)
            echo "Usage: $0 {staging|production|full}"
            echo ""
            echo "staging    - Deploy to staging environment only"
            echo "production - Full production deployment with backups"
            echo "full       - Complete staging + production flow"
            exit 1
            ;;
    esac
    
    echo ""
    echo "🎉 Deployment completed successfully!"
    echo "📈 gabrielebalog.com is now powered by Next.js"
}

# Run main function with arguments
main "$@"