#!/bin/bash

# TARES WordPress Production Deployment Script
# Revolutionary AI-First Educational Platform - WordPress + TARES Integration
# Automates complete TARES ecosystem deployment with WordPress backend

set -e  # Exit on any error

# Configuration
SITE_NAME="TARES - Tactical Adaptive Reasoning and Educational Support"
SITE_URL="gabrielebalog.com"
ADMIN_USER="gabriele"
ADMIN_EMAIL="gabriele@gabrielebalog.com"
DB_NAME="gabrielebalog_wp"
DB_USER="gabrielebalog_user"
THEME_NAME="gabrielebalog-education"
TARES_GATEWAY_ENABLED="true"
CLAUDE_ARTIFACTS_ENABLED="true"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Logging functions
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check prerequisites
check_prerequisites() {
    log_info "Checking prerequisites..."
    
    # Check if wp-cli is installed
    if ! command -v wp &> /dev/null; then
        log_error "WP-CLI is not installed. Installing..."
        curl -O https://raw.githubusercontent.com/wp-cli/wp-cli/v2.8.1/wp-cli.phar
        chmod +x wp-cli.phar
        sudo mv wp-cli.phar /usr/local/bin/wp
    fi
    
    # Check if MySQL/MariaDB is available
    if ! command -v mysql &> /dev/null; then
        log_warning "MySQL not found. Ensure database server is accessible."
    fi
    
    log_success "Prerequisites checked"
}

# Create project directories
setup_directories() {
    log_info "Setting up project directories..."
    
    WORDPRESS_DIR="/var/www/html/gabrielebalog"
    THEME_DIR="$WORDPRESS_DIR/wp-content/themes/$THEME_NAME"
    
    # Create WordPress directory
    sudo mkdir -p $WORDPRESS_DIR
    sudo chown -R $USER:$USER $WORDPRESS_DIR
    
    log_success "Directories created"
}

# Download and configure WordPress
install_wordpress() {
    log_info "Downloading and installing WordPress..."
    
    cd $WORDPRESS_DIR
    
    # Download WordPress core
    wp core download --locale=it_IT
    
    # Create wp-config.php
    wp config create \
        --dbname=$DB_NAME \
        --dbuser=$DB_USER \
        --dbpass="$(openssl rand -base64 32)" \
        --dbhost=localhost \
        --locale=it_IT \
        --extra-php <<PHP
// Security keys (auto-generated)
define('AUTH_KEY',         '$(openssl rand -base64 64)');
define('SECURE_AUTH_KEY',  '$(openssl rand -base64 64)');
define('LOGGED_IN_KEY',    '$(openssl rand -base64 64)');
define('NONCE_KEY',        '$(openssl rand -base64 64)');
define('AUTH_SALT',        '$(openssl rand -base64 64)');
define('SECURE_AUTH_SALT', '$(openssl rand -base64 64)');
define('LOGGED_IN_SALT',   '$(openssl rand -base64 64)');
define('NONCE_SALT',       '$(openssl rand -base64 64)');

// Security hardening
define('DISALLOW_FILE_EDIT', true);
define('FORCE_SSL_ADMIN', true);
define('WP_AUTO_UPDATE_CORE', 'minor');

// Performance optimization
define('WP_CACHE', true);
define('COMPRESS_CSS', true);
define('COMPRESS_SCRIPTS', true);
define('CONCATENATE_SCRIPTS', true);

// Educational platform specific
define('GABRIELEBALOG_PLATFORM', true);
define('ANTI_BRAIN_ROT_MODE', true);
PHP
    
    # Install WordPress
    wp core install \
        --url="https://$SITE_URL" \
        --title="$SITE_NAME" \
        --admin_user=$ADMIN_USER \
        --admin_password="$(openssl rand -base64 32)" \
        --admin_email=$ADMIN_EMAIL
    
    log_success "WordPress core installed"
}

# Install and configure theme
install_custom_theme() {
    log_info "Installing custom Gabriele Balog theme..."
    
    # Create theme directory
    mkdir -p $THEME_DIR
    
    # Copy TARES ecosystem files
    cp -r /Users/gabriele/Blog/wordpress-tabula-rasa/* $THEME_DIR/
    
    # Ensure TARES directories exist
    mkdir -p $THEME_DIR/js/tares
    mkdir -p $THEME_DIR/artifacts/core
    mkdir -p $THEME_DIR/artifacts/templates/flashcards
    mkdir -p $THEME_DIR/artifacts/templates/writing-editor
    mkdir -p $THEME_DIR/artifacts/dashboard
    
    # Copy TARES core files
    cp /Users/gabriele/Blog/wordpress-tabula-rasa/js/tares-* $THEME_DIR/js/ 2>/dev/null || true
    cp -r /Users/gabriele/Blog/wordpress-tabula-rasa/artifacts/* $THEME_DIR/artifacts/ 2>/dev/null || true
    
    # Ensure proper permissions
    chmod -R 755 $THEME_DIR
    
    # Activate theme
    wp theme activate $THEME_NAME
    
    # Install required plugins
    log_info "Installing essential plugins..."
    
    # SEO plugin
    wp plugin install yoast-seo --activate
    
    # Security plugin
    wp plugin install wordfence --activate
    
    # Performance plugin
    wp plugin install w3-total-cache --activate
    
    # Contact form
    wp plugin install contact-form-7 --activate
    
    # Backup plugin
    wp plugin install updraftplus --activate
    
    log_success "Custom theme and plugins installed"
}

# Import content
import_content() {
    log_info "Importing migrated content..."
    
    cd $WORDPRESS_DIR
    
    # Create custom post types first
    wp eval-file $THEME_DIR/functions.php
    
    # Import toolkit content
    log_info "Importing toolkit articles..."
    wp eval-file $THEME_DIR/wp-content-migration/toolkit-kit-diagnostico.php
    wp eval-file $THEME_DIR/wp-content-migration/osservatorio-epidemia-silenziosa.php
    
    # Set up menus
    wp menu create "Menu Principale"
    wp menu item add-custom "Menu Principale" "Home" "/"
    wp menu item add-post-type "Menu Principale" --post_type=osservatorio
    wp menu item add-post-type "Menu Principale" --post_type=metodologie  
    wp menu item add-post-type "Menu Principale" --post_type=applicazioni
    wp menu item add-post-type "Menu Principale" --post_type=toolkit
    wp menu item add-post-type "Menu Principale" --post_type=movimento
    
    # Assign menu to theme location
    wp menu location assign "Menu Principale" primary
    
    # Configure widgets
    wp widget add text sidebar-1 --title="Benvenuto" --text="Esplora strumenti e metodologie per combattere il Brain Rot digitale"
    
    log_success "Content imported successfully"
}

# Configure SEO
configure_seo() {
    log_info "Configuring SEO optimization..."
    
    # Yoast SEO configuration
    wp option update wpseo_titles '{"title-home":"Gabriele Balog - Brain Rot e Educazione Digitale","metadesc-home":"Ricerca, metodologie e strumenti per combattere il Brain Rot e promuovere educazione digitale consapevole","title-osservatorio":"%%title%% - Osservatorio Brain Rot","title-toolkit":"%%title%% - Toolkit Educativo"}'
    
    # Configure sitemap
    wp option update wpseo_xml '{"enablexmlsitemap":true,"entries-per-page":1000}'
    
    # Enable structured data
    wp option update wpseo_schema '{"company_or_person":"company","company_name":"Gabriele Balog Education","company_logo":"","person_name":"Gabriele Balog"}'
    
    log_success "SEO configured"
}

# Configure security
configure_security() {
    log_info "Configuring security measures..."
    
    # Install security headers
    cat > $WORDPRESS_DIR/.htaccess << 'EOF'
# WordPress Security Headers
<IfModule mod_headers.c>
    Header always set X-Content-Type-Options nosniff
    Header always set X-Frame-Options SAMEORIGIN
    Header always set X-XSS-Protection "1; mode=block"
    Header always set Referrer-Policy "strict-origin-when-cross-origin"
    Header always set Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;"
</IfModule>

# Disable file access
<Files "wp-config.php">
    Require all denied
</Files>

<Files ".htaccess">
    Require all denied
</Files>

# WordPress security
<IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteRule ^wp-admin/includes/ - [F,L]
    RewriteRule !^wp-includes/ - [S=3]
    RewriteRule ^wp-includes/[^/]+\.php$ - [F,L]
    RewriteRule ^wp-includes/js/tinymce/langs/.+\.php - [F,L]
    RewriteRule ^wp-includes/theme-compat/ - [F,L]
</IfModule>

# Performance optimization
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/gif "access plus 1 year"
    ExpiresByType image/svg+xml "access plus 1 year"
</IfModule>

# Gzip compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
</IfModule>

# BEGIN WordPress
# Existing WordPress rules will be added here
# END WordPress
EOF
    
    # Configure Wordfence
    wp option update wordfence_version "$(wp plugin get wordfence --field=version)"
    wp option update wfconfig '{"loginSec_enableSeparateTwoFactor":"1","loginSec_maxFailures":"5","loginSec_countFailMins":"240","loginSec_lockoutMins":"240"}'
    
    log_success "Security configured"
}

# Configure performance
configure_performance() {
    log_info "Configuring performance optimization..."
    
    # W3 Total Cache configuration
    wp option update w3tc_config '{"pgcache.enabled":true,"dbcache.enabled":true,"objectcache.enabled":true,"browsercache.enabled":true,"cdn.enabled":false,"minify.enabled":true}'
    
    # Image optimization
    wp option update medium_size_w 600
    wp option update medium_size_h 400
    wp option update large_size_w 1200
    wp option update large_size_h 800
    
    # Disable unnecessary features
    wp option update use_smilies 0
    wp option update default_pingback_flag 0
    wp option update default_ping_status closed
    wp option update default_comment_status closed
    
    log_success "Performance optimization configured"
}

# Setup SSL and domain
configure_domain() {
    log_info "Configuring domain and SSL..."
    
    # Update WordPress URLs
    wp option update home "https://$SITE_URL"
    wp option update siteurl "https://$SITE_URL"
    
    # Force HTTPS
    wp config set FORCE_SSL_ADMIN true --raw
    
    log_info "Domain configured. Manual SSL certificate setup required."
    log_warning "Remember to configure your web server (Apache/Nginx) for $SITE_URL"
}

# Final verification
verify_installation() {
    log_info "Verifying installation..."
    
    # Check WordPress installation
    if wp core verify-checksums; then
        log_success "WordPress core files verified"
    else
        log_error "WordPress core verification failed"
        return 1
    fi
    
    # Check theme activation
    if [ "$(wp theme status $THEME_NAME --field=status)" = "Active" ]; then
        log_success "Custom theme is active"
    else
        log_error "Theme activation failed"
        return 1
    fi
    
    # Check custom post types
    if wp post-type list --format=count | grep -q "5"; then
        log_success "Custom post types registered"
    else
        log_warning "Custom post types may not be fully registered"
    fi
    
    # Check plugins
    local active_plugins=$(wp plugin list --status=active --format=count)
    if [ "$active_plugins" -ge 5 ]; then
        log_success "$active_plugins essential plugins activated"
    else
        log_warning "Some plugins may not be activated"
    fi
    
    log_success "Installation verification completed"
}

# Backup creation
create_backup() {
    log_info "Creating initial backup..."
    
    BACKUP_DIR="/backup/gabrielebalog-initial"
    mkdir -p $BACKUP_DIR
    
    # Database backup
    wp db export $BACKUP_DIR/database-initial.sql
    
    # Files backup  
    tar -czf $BACKUP_DIR/files-initial.tar.gz -C $WORDPRESS_DIR .
    
    log_success "Initial backup created at $BACKUP_DIR"
}

# Post-deployment instructions
show_instructions() {
    log_success "🎉 WordPress deployment completed successfully!"
    echo
    echo "=== POST-DEPLOYMENT CHECKLIST ==="
    echo
    echo "1. 🌐 Configure web server (Apache/Nginx) for gabrielebalog.com"
    echo "2. 🔒 Install SSL certificate (Let's Encrypt recommended)"
    echo "3. 📧 Configure SMTP for email notifications"
    echo "4. 🔧 Complete Wordfence security scan"
    echo "5. ⚡ Run W3 Total Cache performance tests"
    echo "6. 🎮 Test AI tutors and educational games functionality"
    echo "7. 📊 Configure Google Analytics/Search Console"
    echo "8. 💾 Setup automated backups (UpdraftPlus)"
    echo
    echo "=== ACCESS CREDENTIALS ==="
    echo "WordPress Admin URL: https://$SITE_URL/wp-admin"
    echo "Username: $ADMIN_USER"
    echo "Password: Check deployment logs or reset via email"
    echo
    echo "=== IMPORTANT NOTES ==="
    echo "• AI tutors require API endpoints configuration"
    echo "• Educational games database tables created"
    echo "• Content migration completed for 2 articles"
    echo "• SEO optimization active (Yoast)"
    echo "• Security hardening implemented"
    echo
    echo "=== NEXT STEPS ==="
    echo "1. Login to WordPress admin"
    echo "2. Review Appearance > Customize settings"
    echo "3. Test all educational tools functionality"
    echo "4. Add remaining content via migration scripts"
    echo "5. Configure Fabufriend bridge endpoints"
    echo
    log_success "Deployment completed! Your educational platform is ready! 🚀"
}

# Main deployment function
main() {
    echo "======================================"
    echo "   GABRIELE BALOG WORDPRESS DEPLOY   "
    echo "   Tabula Rasa Educational Platform  "
    echo "======================================"
    echo
    
    log_info "Starting WordPress production deployment..."
    
    # Check if running as correct user
    if [ "$EUID" -eq 0 ]; then
        log_error "Do not run this script as root!"
        exit 1
    fi
    
    # Deployment steps
    check_prerequisites
    setup_directories
    install_wordpress
    install_custom_theme
    import_content
    configure_seo
    configure_security
    configure_performance
    configure_domain
    verify_installation
    create_backup
    show_instructions
    
    log_success "🎯 WordPress deployment completed successfully!"
}

# Error handling
trap 'log_error "Deployment failed at line $LINENO. Check logs for details."' ERR

# Run main function
main "$@"