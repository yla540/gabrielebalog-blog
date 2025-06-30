#!/bin/bash

# TARES WordPress Integration Script
# Seamlessly integrates TARES AI ecosystem into existing gabrielebalog.com
# Maintains current site while adding revolutionary AI capabilities

set -e

# Configuration
SITE_URL="gabrielebalog.com"
BACKUP_DIR="/tmp/gabrielebalog-backup-$(date +%Y%m%d_%H%M%S)"
TARES_SOURCE="/Users/gabriele/Blog/wordpress-tabula-rasa"
WP_ROOT="/var/www/html"  # Adjust based on your WordPress installation
THEME_DIR="$WP_ROOT/wp-content/themes"

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

log_info() { echo -e "${BLUE}[INFO]${NC} $1"; }
log_success() { echo -e "${GREEN}[SUCCESS]${NC} $1"; }
log_warning() { echo -e "${YELLOW}[WARNING]${NC} $1"; }
log_error() { echo -e "${RED}[ERROR]${NC} $1"; }

# Step 1: Create backup
create_backup() {
    log_info "Creating backup of current WordPress site..."
    
    mkdir -p $BACKUP_DIR
    
    # Backup WordPress files
    if [ -d "$WP_ROOT" ]; then
        tar -czf "$BACKUP_DIR/wordpress-files.tar.gz" -C "$WP_ROOT" .
        log_success "WordPress files backed up"
    fi
    
    # Backup database (if wp-cli available)
    if command -v wp &> /dev/null; then
        cd $WP_ROOT
        wp db export "$BACKUP_DIR/database-backup.sql" 2>/dev/null || log_warning "Database backup failed - continue manually"
    fi
    
    log_success "Backup completed at: $BACKUP_DIR"
}

# Step 2: Identify active theme
identify_theme() {
    log_info "Identifying active WordPress theme..."
    
    if command -v wp &> /dev/null && [ -d "$WP_ROOT" ]; then
        cd $WP_ROOT
        ACTIVE_THEME=$(wp theme status --field=name | grep "Active" | head -1 | cut -d' ' -f1)
        THEME_PATH="$THEME_DIR/$ACTIVE_THEME"
        log_success "Active theme: $ACTIVE_THEME at $THEME_PATH"
    else
        log_warning "wp-cli not available. Using default theme path."
        THEME_PATH="$THEME_DIR/twentytwentyfour"  # Fallback
    fi
}

# Step 3: Create TARES directories
setup_tares_structure() {
    log_info "Setting up TARES directory structure..."
    
    # Create TARES directories in active theme
    mkdir -p "$THEME_PATH/js/tares"
    mkdir -p "$THEME_PATH/artifacts/core"
    mkdir -p "$THEME_PATH/artifacts/templates/flashcards"
    mkdir -p "$THEME_PATH/artifacts/templates/writing-editor"
    mkdir -p "$THEME_PATH/artifacts/dashboard"
    mkdir -p "$THEME_PATH/tares-gateway"
    
    log_success "TARES directory structure created"
}

# Step 4: Copy TARES core files
install_tares_core() {
    log_info "Installing TARES core system..."
    
    # Copy TARES JavaScript files
    cp "$TARES_SOURCE/js/tares-unified-system.js" "$THEME_PATH/js/tares/"
    cp "$TARES_SOURCE/js/tares-calibration-system.js" "$THEME_PATH/js/tares/"
    cp "$TARES_SOURCE/js/tares-reformulation-engine.js" "$THEME_PATH/js/tares/"
    cp "$TARES_SOURCE/js/tares-router.js" "$THEME_PATH/js/tares/"
    cp "$TARES_SOURCE/js/tares-companion.js" "$THEME_PATH/js/tares/"
    cp "$TARES_SOURCE/js/floating-ai-companions.js" "$THEME_PATH/js/tares/"
    
    # Copy TARES Gateway
    cp "$TARES_SOURCE/tares-gateway.html" "$THEME_PATH/tares-gateway/"
    
    log_success "TARES core system installed"
}

# Step 5: Install Claude Artifacts
install_artifacts() {
    log_info "Installing Claude Artifacts system..."
    
    # Copy artifacts core
    cp "$TARES_SOURCE/artifacts/core/artifact-engine.js" "$THEME_PATH/artifacts/core/"
    cp "$TARES_SOURCE/artifacts/core/tares-integration.js" "$THEME_PATH/artifacts/core/"
    
    # Copy artifacts templates
    cp "$TARES_SOURCE/artifacts/templates/flashcards/neuro-cards.js" "$THEME_PATH/artifacts/templates/flashcards/"
    cp "$TARES_SOURCE/artifacts/templates/writing-editor/cognitive-writer.js" "$THEME_PATH/artifacts/templates/writing-editor/"
    
    # Copy teacher dashboard
    cp "$TARES_SOURCE/artifacts/dashboard/teacher-dashboard.html" "$THEME_PATH/artifacts/dashboard/"
    cp "$TARES_SOURCE/artifacts/dashboard/teacher-dashboard.js" "$THEME_PATH/artifacts/dashboard/"
    
    log_success "Claude Artifacts system installed"
}

# Step 6: Update theme functions
update_theme_functions() {
    log_info "Updating theme functions.php..."
    
    # Backup existing functions.php
    if [ -f "$THEME_PATH/functions.php" ]; then
        cp "$THEME_PATH/functions.php" "$THEME_PATH/functions.php.backup"
    fi
    
    # Add TARES functionality to functions.php
    cat >> "$THEME_PATH/functions.php" << 'EOF'

// TARES AI Educational System Integration
if (!function_exists('tares_enqueue_scripts')) {
    function tares_enqueue_scripts() {
        // TARES Core System
        wp_enqueue_script('tares-unified', get_template_directory_uri() . '/js/tares/tares-unified-system.js', array('jquery'), '2.0.0', true);
        wp_enqueue_script('tares-calibration', get_template_directory_uri() . '/js/tares/tares-calibration-system.js', array('jquery'), '2.0.0', true);
        wp_enqueue_script('tares-reformulation', get_template_directory_uri() . '/js/tares/tares-reformulation-engine.js', array('jquery'), '2.0.0', true);
        wp_enqueue_script('tares-router', get_template_directory_uri() . '/js/tares/tares-router.js', array('jquery'), '2.0.0', true);
        wp_enqueue_script('floating-ai', get_template_directory_uri() . '/js/tares/floating-ai-companions.js', array('jquery'), '2.0.0', true);
        
        // Claude Artifacts System
        wp_enqueue_script('artifact-engine', get_template_directory_uri() . '/artifacts/core/artifact-engine.js', array('jquery'), '2.0.0', true);
        wp_enqueue_script('tares-integration', get_template_directory_uri() . '/artifacts/core/tares-integration.js', array('jquery'), '2.0.0', true);
        wp_enqueue_script('neuro-cards', get_template_directory_uri() . '/artifacts/templates/flashcards/neuro-cards.js', array('jquery'), '2.0.0', true);
        wp_enqueue_script('cognitive-writer', get_template_directory_uri() . '/artifacts/templates/writing-editor/cognitive-writer.js', array('jquery'), '2.0.0', true);
        
        // Teacher Dashboard (admin only)
        if (is_admin() || current_user_can('manage_options')) {
            wp_enqueue_script('teacher-dashboard', get_template_directory_uri() . '/artifacts/dashboard/teacher-dashboard.js', array('jquery'), '2.0.0', true);
        }
        
        // TARES Configuration
        wp_localize_script('tares-unified', 'tares_config', array(
            'ajax_url' => admin_url('admin-ajax.php'),
            'site_url' => home_url(),
            'nonce' => wp_create_nonce('tares_nonce'),
            'user_level' => is_user_logged_in() ? 'authenticated' : 'anonymous'
        ));
    }
    add_action('wp_enqueue_scripts', 'tares_enqueue_scripts');
}

// TARES Custom Post Types for Educational Content
if (!function_exists('tares_register_post_types')) {
    function tares_register_post_types() {
        // NeuroCards Post Type
        register_post_type('neurocards', array(
            'labels' => array(
                'name' => 'NeuroCards',
                'singular_name' => 'NeuroCard'
            ),
            'public' => true,
            'has_archive' => true,
            'supports' => array('title', 'editor', 'thumbnail', 'custom-fields'),
            'menu_icon' => 'dashicons-brain'
        ));
        
        // Brain Check Post Type
        register_post_type('braincheck', array(
            'labels' => array(
                'name' => 'Brain Checks',
                'singular_name' => 'Brain Check'
            ),
            'public' => true,
            'has_archive' => true,
            'supports' => array('title', 'editor', 'thumbnail', 'custom-fields'),
            'menu_icon' => 'dashicons-analytics'
        ));
        
        // Educational Artifacts Post Type
        register_post_type('edu_artifacts', array(
            'labels' => array(
                'name' => 'Educational Artifacts',
                'singular_name' => 'Educational Artifact'
            ),
            'public' => true,
            'has_archive' => true,
            'supports' => array('title', 'editor', 'thumbnail', 'custom-fields'),
            'menu_icon' => 'dashicons-admin-tools'
        ));
    }
    add_action('init', 'tares_register_post_types');
}

// TARES AJAX Handlers
add_action('wp_ajax_tares_save_interaction', 'tares_save_interaction');
add_action('wp_ajax_nopriv_tares_save_interaction', 'tares_save_interaction');

function tares_save_interaction() {
    if (!wp_verify_nonce($_POST['nonce'], 'tares_nonce')) {
        wp_die('Security check failed');
    }
    
    $interaction_data = sanitize_text_field($_POST['interaction_data']);
    
    // Save to database or log file
    error_log("TARES Interaction: " . $interaction_data);
    
    wp_send_json_success(array('message' => 'Interaction saved'));
}

// TARES Admin Menu
if (!function_exists('tares_admin_menu')) {
    function tares_admin_menu() {
        add_menu_page(
            'TARES Dashboard',
            'TARES AI',
            'manage_options',
            'tares-dashboard',
            'tares_dashboard_page',
            'dashicons-brain',
            30
        );
        
        add_submenu_page(
            'tares-dashboard',
            'Teacher Dashboard',
            'Teacher Dashboard',
            'manage_options',
            'tares-teacher-dashboard',
            'tares_teacher_dashboard_page'
        );
    }
    add_action('admin_menu', 'tares_admin_menu');
}

function tares_dashboard_page() {
    echo '<div class="wrap">';
    echo '<h1>TARES AI Educational System</h1>';
    echo '<p>Revolutionary AI-first educational platform management.</p>';
    
    // Include teacher dashboard
    $dashboard_path = get_template_directory() . '/artifacts/dashboard/teacher-dashboard.html';
    if (file_exists($dashboard_path)) {
        include $dashboard_path;
    } else {
        echo '<p>Teacher dashboard not found. Please check installation.</p>';
    }
    
    echo '</div>';
}

function tares_teacher_dashboard_page() {
    $dashboard_path = get_template_directory() . '/artifacts/dashboard/teacher-dashboard.html';
    if (file_exists($dashboard_path)) {
        readfile($dashboard_path);
    } else {
        echo '<p>Teacher dashboard not found. Please check installation.</p>';
    }
}

// TARES Widget for Frontend
class TARES_AI_Widget extends WP_Widget {
    public function __construct() {
        parent::__construct(
            'tares_ai_widget',
            'TARES AI Assistant',
            array('description' => 'Adds TARES AI interface to your site')
        );
    }
    
    public function widget($args, $instance) {
        echo $args['before_widget'];
        echo '<div id="tares-ai-widget">';
        echo '<h3>🤖 TARES AI Assistant</h3>';
        echo '<div id="tares-chat-interface"></div>';
        echo '<script>if(typeof initTARESWidget === "function") initTARESWidget();</script>';
        echo '</div>';
        echo $args['after_widget'];
    }
}

// Register TARES Widget
function register_tares_widget() {
    register_widget('TARES_AI_Widget');
}
add_action('widgets_init', 'register_tares_widget');

// TARES Shortcodes
function tares_gateway_shortcode($atts) {
    $atts = shortcode_atts(array(
        'style' => 'full'
    ), $atts);
    
    ob_start();
    echo '<div id="tares-gateway-embed" class="tares-gateway-' . esc_attr($atts['style']) . '">';
    echo '<iframe src="' . get_template_directory_uri() . '/tares-gateway/tares-gateway.html" style="width:100%;height:600px;border:none;"></iframe>';
    echo '</div>';
    return ob_get_clean();
}
add_shortcode('tares_gateway', 'tares_gateway_shortcode');

function neuro_cards_shortcode($atts) {
    $atts = shortcode_atts(array(
        'topic' => 'general',
        'difficulty' => 'medium'
    ), $atts);
    
    return '<div id="neuro-cards-container" data-topic="' . esc_attr($atts['topic']) . '" data-difficulty="' . esc_attr($atts['difficulty']) . '"></div>';
}
add_shortcode('neuro_cards', 'neuro_cards_shortcode');

function cognitive_writer_shortcode($atts) {
    return '<div id="cognitive-writer-container"></div>';
}
add_shortcode('cognitive_writer', 'cognitive_writer_shortcode');

// TARES CSS
function tares_enqueue_styles() {
    wp_add_inline_style('theme-style', '
        #tares-ai-widget {
            background: linear-gradient(135deg, #0a0a0a, #1a1a1a);
            border: 1px solid #00ff88;
            border-radius: 10px;
            padding: 15px;
            color: #ffffff;
        }
        
        #tares-chat-interface {
            min-height: 200px;
            background: rgba(26, 26, 26, 0.8);
            border-radius: 8px;
            padding: 10px;
            margin-top: 10px;
        }
        
        .tares-gateway-full {
            width: 100%;
            min-height: 100vh;
        }
        
        #neuro-cards-container,
        #cognitive-writer-container {
            background: #f8f9fa;
            border-radius: 8px;
            padding: 20px;
            min-height: 300px;
        }
    ');
}
add_action('wp_enqueue_scripts', 'tares_enqueue_styles');

EOF

    log_success "Theme functions.php updated with TARES integration"
}

# Step 7: Create TARES pages
create_tares_pages() {
    log_info "Creating TARES pages in WordPress..."
    
    if command -v wp &> /dev/null && [ -d "$WP_ROOT" ]; then
        cd $WP_ROOT
        
        # Create TARES Gateway page
        wp post create --post_type=page --post_title="TARES AI Gateway" --post_content="[tares_gateway]" --post_status=publish --post_slug=tares-gateway 2>/dev/null || log_warning "Page creation requires manual setup"
        
        # Create NeuroCards page
        wp post create --post_type=page --post_title="NeuroCards" --post_content="[neuro_cards topic='neuroeducation']" --post_status=publish --post_slug=neurocards 2>/dev/null || log_warning "Page creation requires manual setup"
        
        # Create Cognitive Writer page
        wp post create --post_type=page --post_title="Cognitive Writer" --post_content="[cognitive_writer]" --post_status=publish --post_slug=cognitive-writer 2>/dev/null || log_warning "Page creation requires manual setup"
        
        log_success "TARES pages created"
    else
        log_warning "wp-cli not available. Create pages manually with shortcodes."
    fi
}

# Step 8: Set permissions
set_permissions() {
    log_info "Setting proper file permissions..."
    
    # Set WordPress standard permissions
    find "$THEME_PATH" -type d -exec chmod 755 {} \;
    find "$THEME_PATH" -type f -exec chmod 644 {} \;
    
    # Ensure JavaScript files are readable
    chmod 644 "$THEME_PATH"/js/tares/*.js
    chmod 644 "$THEME_PATH"/artifacts/core/*.js
    chmod 644 "$THEME_PATH"/artifacts/templates/*/*.js
    
    log_success "File permissions set"
}

# Step 9: Verify installation
verify_installation() {
    log_info "Verifying TARES installation..."
    
    # Check core files
    if [ -f "$THEME_PATH/js/tares/tares-unified-system.js" ]; then
        log_success "TARES core system installed"
    else
        log_error "TARES core system missing"
        return 1
    fi
    
    # Check artifacts
    if [ -f "$THEME_PATH/artifacts/core/artifact-engine.js" ]; then
        log_success "Artifacts system installed"
    else
        log_error "Artifacts system missing"
        return 1
    fi
    
    # Check teacher dashboard
    if [ -f "$THEME_PATH/artifacts/dashboard/teacher-dashboard.html" ]; then
        log_success "Teacher dashboard installed"
    else
        log_error "Teacher dashboard missing"
        return 1
    fi
    
    log_success "TARES installation verified"
}

# Step 10: Show completion instructions
show_completion() {
    log_success "🎉 TARES integration completed successfully!"
    echo
    echo "=== INTEGRATION SUMMARY ==="
    echo "✅ TARES core system integrated"
    echo "✅ Claude Artifacts system installed"
    echo "✅ Teacher dashboard available"
    echo "✅ WordPress functions updated"
    echo "✅ Shortcodes available"
    echo
    echo "=== AVAILABLE FEATURES ==="
    echo "• TARES AI Assistant widget"
    echo "• [tares_gateway] shortcode"
    echo "• [neuro_cards] shortcode"
    echo "• [cognitive_writer] shortcode"
    echo "• Teacher dashboard in WordPress admin"
    echo "• AI interaction logging"
    echo
    echo "=== NEXT STEPS ==="
    echo "1. Login to WordPress admin"
    echo "2. Go to 'TARES AI' menu"
    echo "3. Access Teacher Dashboard"
    echo "4. Add TARES widget to sidebar"
    echo "5. Test TARES pages and shortcodes"
    echo "6. Configure AI tutors in settings"
    echo
    echo "=== ACCESS URLS ==="
    echo "WordPress Admin: https://$SITE_URL/wp-admin"
    echo "TARES Gateway: https://$SITE_URL/tares-gateway"
    echo "Teacher Dashboard: Admin → TARES AI → Teacher Dashboard"
    echo
    echo "=== BACKUP LOCATION ==="
    echo "Site backup saved at: $BACKUP_DIR"
    echo
    log_success "🚀 Your site is now a revolutionary AI educational platform!"
}

# Main execution
main() {
    echo "=========================================="
    echo "   TARES WORDPRESS INTEGRATION           "
    echo "   Revolutionary AI Educational Platform "
    echo "=========================================="
    echo
    
    log_info "Starting TARES integration into existing WordPress..."
    
    # Verify source files exist
    if [ ! -d "$TARES_SOURCE" ]; then
        log_error "TARES source directory not found at $TARES_SOURCE"
        exit 1
    fi
    
    # Execute integration steps
    create_backup
    identify_theme
    setup_tares_structure
    install_tares_core
    install_artifacts
    update_theme_functions
    create_tares_pages
    set_permissions
    verify_installation
    show_completion
    
    log_success "🎯 TARES integration completed successfully!"
}

# Error handling
trap 'log_error "Integration failed at line $LINENO. Backup available at $BACKUP_DIR"' ERR

# Run main function
main "$@"