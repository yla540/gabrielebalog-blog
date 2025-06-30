<?php
/**
 * Gabriele Balog WordPress Theme - Custom Functions
 * TARES AI Educational System + Brain Rot Authority Blog + Claude Artifacts
 * Tactical Adaptive Reasoning and Educational Support - Revolutionary AI Platform
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

// Include AI Analytics System
require_once get_template_directory() . '/ai-analytics-system.php';

// Theme setup
function gabrielebalog_setup() {
    // Add theme support
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', array('search-form', 'comment-form', 'comment-list', 'gallery', 'caption'));
    add_theme_support('custom-logo');
    
    // Register navigation menus
    register_nav_menus(array(
        'header-menu' => 'Header Navigation',
        'footer-menu' => 'Footer Navigation'
    ));
}
add_action('after_setup_theme', 'gabrielebalog_setup');

// Enqueue scripts and styles
function gabrielebalog_scripts() {
    // Main stylesheet
    wp_enqueue_style('gabrielebalog-style', get_template_directory_uri() . '/style.css', array(), '2.0.0');
    
    // Modern Google Fonts - Inter Tight + Space Grotesk
    wp_enqueue_style('google-fonts', 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@300;400;500;600;700&display=swap', array(), null);
    
    // Modern Interactions - PRIORITY LOAD
    wp_enqueue_script('gabrielebalog-modern', get_template_directory_uri() . '/js/modern-interactions.js', array(), '2.0.0', true);
    
    // TARES Unified AI System
    wp_enqueue_script('tares-unified', get_template_directory_uri() . '/js/tares-unified-system.js', array('gabrielebalog-modern'), '2.0.0', true);
    wp_enqueue_script('tares-calibration', get_template_directory_uri() . '/js/tares-calibration-system.js', array('gabrielebalog-modern'), '2.0.0', true);
    wp_enqueue_script('tares-reformulation', get_template_directory_uri() . '/js/tares-reformulation-engine.js', array('gabrielebalog-modern'), '2.0.0', true);
    
    // TARES Floating AI Companions (Cosmo & Vera integrated)
    wp_enqueue_script('gabrielebalog-companions', get_template_directory_uri() . '/js/floating-ai-companions.js', array('tares-unified'), '2.0.0', true);
    
    // Educational games enhanced with TARES
    wp_enqueue_script('gabrielebalog-games', get_template_directory_uri() . '/js/educational-games.js', array('tares-unified'), '2.0.0', true);
    
    // Claude Artifacts Integration
    wp_enqueue_script('artifact-engine', get_template_directory_uri() . '/artifacts/core/artifact-engine.js', array('tares-unified'), '2.0.0', true);
    wp_enqueue_script('tares-integration', get_template_directory_uri() . '/artifacts/core/tares-integration.js', array('artifact-engine'), '2.0.0', true);
    wp_enqueue_script('neuro-cards', get_template_directory_uri() . '/artifacts/templates/flashcards/neuro-cards.js', array('tares-integration'), '2.0.0', true);
    wp_enqueue_script('cognitive-writer', get_template_directory_uri() . '/artifacts/templates/writing-editor/cognitive-writer.js', array('tares-integration'), '2.0.0', true);
    
    // Legacy AI Tutors (now integrated in TARES)
    wp_enqueue_script('gabrielebalog-tutors', get_template_directory_uri() . '/js/cosmo-vera-ai-tutors.js', array('tares-unified'), '2.0.0', true);
    
    // AI Companion Selector - Personality Choice System
    wp_enqueue_script('gabrielebalog-selector', get_template_directory_uri() . '/js/ai-companion-selector.js', array('gabrielebalog-modern'), '2.0.0', true);
    
    // TARES Personality Controls - Advanced TARS Style System
    wp_enqueue_script('gabrielebalog-personality', get_template_directory_uri() . '/js/ai-personality-controls.js', array('tares-unified', 'gabrielebalog-companions'), '2.0.0', true);
    
    // TARES Enhanced Responses - Fili Invisibili della Natura (Cosmo component)
    wp_enqueue_script('gabrielebalog-cosmo-enhanced', get_template_directory_uri() . '/js/cosmo-enhanced-responses.js', array('tares-unified'), '2.0.0', true);
    
    // Main theme JavaScript (legacy compatibility)
    wp_enqueue_script('gabrielebalog-main', get_template_directory_uri() . '/js/main.js', array('gabrielebalog-modern'), '2.0.0', true);
    
    // Localize scripts for AJAX - TARES Integration
    wp_localize_script('tares-unified', 'tares_config', array(
        'ajax_url' => admin_url('admin-ajax.php'),
        'site_url' => home_url(),
        'nonce' => wp_create_nonce('tares_nonce'),
        'user_level' => is_user_logged_in() ? 'authenticated' : 'anonymous',
        'artifacts_enabled' => true,
        'gateway_mode' => get_option('tares_gateway_enabled', true)
    ));
    
    wp_localize_script('gabrielebalog-companions', 'gabrielebalog_ajax', array(
        'ajax_url' => admin_url('admin-ajax.php'),
        'nonce' => wp_create_nonce('ai_analytics_nonce')
    ));
    
    wp_localize_script('gabrielebalog-games', 'gabrielebalog_games_ajax', array(
        'ajax_url' => admin_url('admin-ajax.php'),
        'nonce' => wp_create_nonce('gabrielebalog_games_nonce')
    ));
}
add_action('wp_enqueue_scripts', 'gabrielebalog_scripts');

// ===== TARES AI EDUCATIONAL SYSTEM INTEGRATION =====

// Register TARES custom post types for Claude Artifacts
function tares_register_post_types() {
    // NeuroCards Post Type
    register_post_type('neurocards', array(
        'labels' => array(
            'name' => 'NeuroCards',
            'singular_name' => 'NeuroCard',
            'add_new' => 'Add New NeuroCard',
            'add_new_item' => 'Add New NeuroCard',
            'edit_item' => 'Edit NeuroCard',
            'new_item' => 'New NeuroCard',
            'view_item' => 'View NeuroCard',
            'search_items' => 'Search NeuroCards',
            'not_found' => 'No NeuroCards found',
            'not_found_in_trash' => 'No NeuroCards found in Trash'
        ),
        'public' => true,
        'has_archive' => true,
        'supports' => array('title', 'editor', 'thumbnail', 'custom-fields', 'excerpt'),
        'menu_icon' => 'dashicons-brain',
        'show_in_rest' => true,
        'rewrite' => array('slug' => 'neurocards')
    ));
    
    // Brain Check Post Type
    register_post_type('braincheck', array(
        'labels' => array(
            'name' => 'Brain Checks',
            'singular_name' => 'Brain Check',
            'add_new' => 'Add New Assessment',
            'add_new_item' => 'Add New Brain Check',
            'edit_item' => 'Edit Brain Check',
            'new_item' => 'New Brain Check',
            'view_item' => 'View Brain Check',
            'search_items' => 'Search Brain Checks',
            'not_found' => 'No Brain Checks found',
            'not_found_in_trash' => 'No Brain Checks found in Trash'
        ),
        'public' => true,
        'has_archive' => true,
        'supports' => array('title', 'editor', 'thumbnail', 'custom-fields', 'excerpt'),
        'menu_icon' => 'dashicons-analytics',
        'show_in_rest' => true,
        'rewrite' => array('slug' => 'braincheck')
    ));
    
    // Educational Artifacts Post Type
    register_post_type('edu_artifacts', array(
        'labels' => array(
            'name' => 'Educational Artifacts',
            'singular_name' => 'Educational Artifact',
            'add_new' => 'Add New Artifact',
            'add_new_item' => 'Add New Educational Artifact',
            'edit_item' => 'Edit Educational Artifact',
            'new_item' => 'New Educational Artifact',
            'view_item' => 'View Educational Artifact',
            'search_items' => 'Search Educational Artifacts',
            'not_found' => 'No Educational Artifacts found',
            'not_found_in_trash' => 'No Educational Artifacts found in Trash'
        ),
        'public' => true,
        'has_archive' => true,
        'supports' => array('title', 'editor', 'thumbnail', 'custom-fields', 'excerpt'),
        'menu_icon' => 'dashicons-admin-tools',
        'show_in_rest' => true,
        'rewrite' => array('slug' => 'artifacts')
    ));
}
add_action('init', 'tares_register_post_types');

// Original Custom Post Types for 5-Section Blog Structure
function gabrielebalog_register_post_types() {
    
    // 1. Osservatorio (Observatory)
    register_post_type('osservatorio', array(
        'labels' => array(
            'name' => 'Osservatorio',
            'singular_name' => 'Articolo Osservatorio',
            'add_new' => 'Aggiungi Nuovo',
            'add_new_item' => 'Aggiungi Nuovo Articolo',
            'edit_item' => 'Modifica Articolo',
            'new_item' => 'Nuovo Articolo',
            'view_item' => 'Visualizza Articolo',
            'search_items' => 'Cerca Articoli',
            'not_found' => 'Nessun articolo trovato',
            'not_found_in_trash' => 'Nessun articolo nel cestino'
        ),
        'public' => true,
        'has_archive' => true,
        'supports' => array('title', 'editor', 'thumbnail', 'custom-fields', 'excerpt'),
        'menu_icon' => 'dashicons-visibility',
        'show_in_rest' => true,
        'rewrite' => array('slug' => 'osservatorio')
    ));
    
    // 2. Metodologie
    register_post_type('metodologie', array(
        'labels' => array(
            'name' => 'Metodologie',
            'singular_name' => 'Metodologia',
            'add_new' => 'Aggiungi Nuova',
            'add_new_item' => 'Aggiungi Nuova Metodologia',
            'edit_item' => 'Modifica Metodologia',
            'new_item' => 'Nuova Metodologia',
            'view_item' => 'Visualizza Metodologia',
            'search_items' => 'Cerca Metodologie',
            'not_found' => 'Nessuna metodologia trovata',
            'not_found_in_trash' => 'Nessuna metodologia nel cestino'
        ),
        'public' => true,
        'has_archive' => true,
        'supports' => array('title', 'editor', 'thumbnail', 'custom-fields', 'excerpt'),
        'menu_icon' => 'dashicons-book-alt',
        'show_in_rest' => true,
        'rewrite' => array('slug' => 'metodologie')
    ));
    
    // 3. Applicazioni
    register_post_type('applicazioni', array(
        'labels' => array(
            'name' => 'Applicazioni',
            'singular_name' => 'Applicazione',
            'add_new' => 'Aggiungi Nuova',
            'add_new_item' => 'Aggiungi Nuova Applicazione',
            'edit_item' => 'Modifica Applicazione',
            'new_item' => 'Nuova Applicazione',
            'view_item' => 'Visualizza Applicazione',
            'search_items' => 'Cerca Applicazioni',
            'not_found' => 'Nessuna applicazione trovata',
            'not_found_in_trash' => 'Nessuna applicazione nel cestino'
        ),
        'public' => true,
        'has_archive' => true,
        'supports' => array('title', 'editor', 'thumbnail', 'custom-fields', 'excerpt'),
        'menu_icon' => 'dashicons-desktop',
        'show_in_rest' => true,
        'rewrite' => array('slug' => 'applicazioni')
    ));
    
    // 4. Toolkit
    register_post_type('toolkit', array(
        'labels' => array(
            'name' => 'Toolkit',
            'singular_name' => 'Strumento',
            'add_new' => 'Aggiungi Nuovo',
            'add_new_item' => 'Aggiungi Nuovo Strumento',
            'edit_item' => 'Modifica Strumento',
            'new_item' => 'Nuovo Strumento',
            'view_item' => 'Visualizza Strumento',
            'search_items' => 'Cerca Strumenti',
            'not_found' => 'Nessuno strumento trovato',
            'not_found_in_trash' => 'Nessuno strumento nel cestino'
        ),
        'public' => true,
        'has_archive' => true,
        'supports' => array('title', 'editor', 'thumbnail', 'custom-fields', 'excerpt'),
        'menu_icon' => 'dashicons-admin-tools',
        'show_in_rest' => true,
        'rewrite' => array('slug' => 'toolkit')
    ));
    
    // 5. Movimento
    register_post_type('movimento', array(
        'labels' => array(
            'name' => 'Movimento',
            'singular_name' => 'Articolo Movimento',
            'add_new' => 'Aggiungi Nuovo',
            'add_new_item' => 'Aggiungi Nuovo Articolo',
            'edit_item' => 'Modifica Articolo',
            'new_item' => 'Nuovo Articolo',
            'view_item' => 'Visualizza Articolo',
            'search_items' => 'Cerca Articoli',
            'not_found' => 'Nessun articolo trovato',
            'not_found_in_trash' => 'Nessun articolo nel cestino'
        ),
        'public' => true,
        'has_archive' => true,
        'supports' => array('title', 'editor', 'thumbnail', 'custom-fields', 'excerpt'),
        'menu_icon' => 'dashicons-groups',
        'show_in_rest' => true,
        'rewrite' => array('slug' => 'movimento')
    ));
}
add_action('init', 'gabrielebalog_register_post_types');

// TARES AJAX Handlers
add_action('wp_ajax_tares_save_interaction', 'tares_save_interaction');
add_action('wp_ajax_nopriv_tares_save_interaction', 'tares_save_interaction');

function tares_save_interaction() {
    if (!wp_verify_nonce($_POST['nonce'], 'tares_nonce')) {
        wp_die('Security check failed');
    }
    
    $interaction_data = sanitize_text_field($_POST['interaction_data']);
    $user_id = get_current_user_id();
    $timestamp = current_time('mysql');
    
    // Save to database
    global $wpdb;
    $table_name = $wpdb->prefix . 'tares_interactions';
    
    $wpdb->insert(
        $table_name,
        array(
            'user_id' => $user_id,
            'interaction_data' => $interaction_data,
            'timestamp' => $timestamp,
            'session_id' => session_id()
        )
    );
    
    wp_send_json_success(array('message' => 'TARES interaction saved'));
}

// TARES Admin Menu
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
    
    add_submenu_page(
        'tares-dashboard',
        'Artifacts Manager',
        'Artifacts Manager',
        'manage_options',
        'tares-artifacts',
        'tares_artifacts_page'
    );
}
add_action('admin_menu', 'tares_admin_menu');

function tares_dashboard_page() {
    echo '<div class="wrap">';
    echo '<h1>🤖 TARES AI Educational System</h1>';
    echo '<p>Tactical Adaptive Reasoning and Educational Support - Revolutionary AI-first platform management.</p>';
    
    // TARES System Status
    echo '<div class="tares-status-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; margin: 20px 0;">';
    
    echo '<div class="tares-stat-card" style="background: #f8f9fa; border: 1px solid #00ff88; border-radius: 8px; padding: 20px;">';
    echo '<h3>🧠 TARES Core</h3>';
    echo '<p>Status: <span style="color: #00ff88;">✅ Active</span></p>';
    echo '<p>Calibration: Intelligent vocabulary detection</p>';
    echo '<p>Reformulation: Advanced communication improvement</p>';
    echo '</div>';
    
    echo '<div class="tares-stat-card" style="background: #f8f9fa; border: 1px solid #00ff88; border-radius: 8px; padding: 20px;">';
    echo '<h3>🎨 Claude Artifacts</h3>';
    echo '<p>Status: <span style="color: #00ff88;">✅ Integrated</span></p>';
    echo '<p>NeuroCards: ' . wp_count_posts('neurocards')->publish . ' active</p>';
    echo '<p>Brain Checks: ' . wp_count_posts('braincheck')->publish . ' available</p>';
    echo '</div>';
    
    echo '<div class="tares-stat-card" style="background: #f8f9fa; border: 1px solid #00ff88; border-radius: 8px; padding: 20px;">';
    echo '<h3>📊 Educational Impact</h3>';
    echo '<p>Platform: <span style="color: #00ff88;">World-First AI Educational</span></p>';
    echo '<p>Brain Rot Recovery: Advanced methodology</p>';
    echo '<p>Teacher Tools: Professional dashboard</p>';
    echo '</div>';
    
    echo '</div>';
    echo '</div>';
}

function tares_teacher_dashboard_page() {
    echo '<div class="wrap">';
    echo '<h1>📊 TARES Teacher Dashboard</h1>';
    
    // Include teacher dashboard
    $dashboard_path = get_template_directory() . '/artifacts/dashboard/teacher-dashboard.html';
    if (file_exists($dashboard_path)) {
        echo '<iframe src="' . get_template_directory_uri() . '/artifacts/dashboard/teacher-dashboard.html" style="width:100%;height:800px;border:none;"></iframe>';
    } else {
        echo '<div style="background: #fff3cd; border: 1px solid #ffeaa7; padding: 20px; border-radius: 8px;">';
        echo '<h3>🚧 Teacher Dashboard Setup</h3>';
        echo '<p>Upload artifacts/dashboard/ files to activate the professional teacher dashboard.</p>';
        echo '</div>';
    }
    
    echo '</div>';
}

function tares_artifacts_page() {
    echo '<div class="wrap">';
    echo '<h1>🎨 TARES Artifacts Manager</h1>';
    echo '<p>Manage Claude Artifacts integration and educational tools.</p>';
    
    echo '<h2>Available Shortcodes:</h2>';
    echo '<div style="background: #f8f9fa; border: 1px solid #ddd; padding: 20px; border-radius: 8px;">';
    echo '<ul>';
    echo '<li><code>[tares_gateway]</code> - Revolutionary AI Gateway experience</li>';
    echo '<li><code>[neuro_cards topic="neuroeducation" difficulty="medium"]</code> - NeuroCards system</li>';
    echo '<li><code>[cognitive_writer]</code> - Intelligent writing editor</li>';
    echo '<li><code>[brain_check type="attention"]</code> - Brain assessment tool</li>';
    echo '</ul>';
    echo '</div>';
    
    echo '</div>';
}

// TARES Shortcodes
function tares_gateway_shortcode($atts) {
    $atts = shortcode_atts(array(
        'style' => 'full'
    ), $atts);
    
    ob_start();
    echo '<div id="tares-gateway-embed" class="tares-gateway-' . esc_attr($atts['style']) . '">';
    
    $gateway_path = get_template_directory_uri() . '/tares-gateway.html';
    if (file_exists(get_template_directory() . '/tares-gateway.html')) {
        echo '<iframe src="' . $gateway_path . '" style="width:100%;height:600px;border:none;" title="TARES AI Gateway"></iframe>';
    } else {
        echo '<div style="background: linear-gradient(135deg, #0a0a0a, #1a1a1a); color: #00ff88; padding: 40px; text-align: center; border-radius: 8px;">';
        echo '<h2>🚀 TARES AI Gateway</h2>';
        echo '<p>Revolutionary AI-first educational experience loading...</p>';
        echo '</div>';
    }
    
    echo '</div>';
    return ob_get_clean();
}
add_shortcode('tares_gateway', 'tares_gateway_shortcode');

function neuro_cards_shortcode($atts) {
    $atts = shortcode_atts(array(
        'topic' => 'general',
        'difficulty' => 'medium'
    ), $atts);
    
    ob_start();
    echo '<div id="neuro-cards-container" class="tares-artifact" data-topic="' . esc_attr($atts['topic']) . '" data-difficulty="' . esc_attr($atts['difficulty']) . '">';
    echo '<div style="background: #f8f9fa; border: 1px solid #00ff88; border-radius: 8px; padding: 20px; min-height: 300px;">';
    echo '<h3>🧠 NeuroCards System</h3>';
    echo '<p>Advanced neuroeducational flashcards with TARES personalization.</p>';
    echo '<p><strong>Topic:</strong> ' . esc_html($atts['topic']) . ' | <strong>Difficulty:</strong> ' . esc_html($atts['difficulty']) . '</p>';
    echo '</div>';
    echo '</div>';
    return ob_get_clean();
}
add_shortcode('neuro_cards', 'neuro_cards_shortcode');

function cognitive_writer_shortcode($atts) {
    ob_start();
    echo '<div id="cognitive-writer-container" class="tares-artifact">';
    echo '<div style="background: #f8f9fa; border: 1px solid #00ff88; border-radius: 8px; padding: 20px; min-height: 400px;">';
    echo '<h3>✍️ Cognitive Writer</h3>';
    echo '<p>Intelligent writing editor with real-time brain rot detection.</p>';
    echo '<textarea style="width: 100%; height: 200px; border: 1px solid #ddd; border-radius: 4px; padding: 10px;" placeholder="Start writing... TARES will analyze for clarity and brain rot patterns..."></textarea>';
    echo '</div>';
    echo '</div>';
    return ob_get_clean();
}
add_shortcode('cognitive_writer', 'cognitive_writer_shortcode');

function brain_check_shortcode($atts) {
    $atts = shortcode_atts(array(
        'type' => 'general'
    ), $atts);
    
    ob_start();
    echo '<div id="brain-check-container" class="tares-artifact" data-type="' . esc_attr($atts['type']) . '">';
    echo '<div style="background: #f8f9fa; border: 1px solid #00ff88; border-radius: 8px; padding: 20px; min-height: 300px;">';
    echo '<h3>🧪 Brain Check Assessment</h3>';
    echo '<p>Adaptive cognitive assessment for brain rot recovery tracking.</p>';
    echo '<button class="button button-primary">🚀 Start Assessment</button>';
    echo '</div>';
    echo '</div>';
    return ob_get_clean();
}
add_shortcode('brain_check', 'brain_check_shortcode');

// Create database tables for TARES
function tares_create_tables() {
    global $wpdb;
    
    $table_name = $wpdb->prefix . 'tares_interactions';
    
    $charset_collate = $wpdb->get_charset_collate();
    
    $sql = "CREATE TABLE $table_name (
        id mediumint(9) NOT NULL AUTO_INCREMENT,
        user_id bigint(20) DEFAULT 0,
        interaction_data text NOT NULL,
        timestamp datetime DEFAULT CURRENT_TIMESTAMP,
        session_id varchar(100),
        PRIMARY KEY (id)
    ) $charset_collate;";
    
    require_once(ABSPATH . 'wp-admin/includes/upgrade.php');
    dbDelta($sql);
}
add_action('after_switch_theme', 'tares_create_tables');

// TARES Widget
class TARES_AI_Widget extends WP_Widget {
    public function __construct() {
        parent::__construct(
            'tares_ai_widget',
            '🤖 TARES AI Assistant',
            array('description' => 'Revolutionary AI educational support system')
        );
    }
    
    public function widget($args, $instance) {
        echo $args['before_widget'];
        echo '<div id="tares-ai-widget" style="background: linear-gradient(135deg, #0a0a0a, #1a1a1a); border: 1px solid #00ff88; border-radius: 10px; padding: 15px; color: #ffffff;">';
        echo '<h3 style="color: #00ff88;">🤖 TARES AI Assistant</h3>';
        echo '<p style="font-size: 0.9rem;">Revolutionary AI educational support</p>';
        echo '</div>';
        echo $args['after_widget'];
    }
}

function register_tares_widget() {
    register_widget('TARES_AI_Widget');
}
add_action('widgets_init', 'register_tares_widget');

?>