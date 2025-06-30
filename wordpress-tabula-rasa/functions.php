<?php
/**
 * Gabriele Balog WordPress Theme - Custom Functions
 * Educational Games + Brain Rot Authority Blog + AI Analytics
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
    wp_enqueue_style('gabrielebalog-style', get_template_directory_uri() . '/style.css', array(), '1.0.0');
    
    // Modern Google Fonts - Inter Tight + Space Grotesk
    wp_enqueue_style('google-fonts', 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@300;400;500;600;700&display=swap', array(), null);
    
    // Modern Interactions - PRIORITY LOAD
    wp_enqueue_script('gabrielebalog-modern', get_template_directory_uri() . '/js/modern-interactions.js', array(), '2.0.0', true);
    
    // Floating AI Companions - Cosmo & Vera
    wp_enqueue_script('gabrielebalog-companions', get_template_directory_uri() . '/js/floating-ai-companions.js', array('gabrielebalog-modern'), '1.0.0', true);
    
    // Educational games scripts
    wp_enqueue_script('gabrielebalog-games', get_template_directory_uri() . '/js/educational-games.js', array('gabrielebalog-modern'), '1.0.0', true);
    
    // AI Tutors scripts - Cosmo & Vera
    wp_enqueue_script('gabrielebalog-tutors', get_template_directory_uri() . '/js/cosmo-vera-ai-tutors.js', array('gabrielebalog-modern'), '2.0.0', true);
    
    // AI Companion Selector - Personality Choice System
    wp_enqueue_script('gabrielebalog-selector', get_template_directory_uri() . '/js/ai-companion-selector.js', array('gabrielebalog-modern'), '1.0.0', true);
    
    // AI Personality Controls - TARS Style System
    wp_enqueue_script('gabrielebalog-personality', get_template_directory_uri() . '/js/ai-personality-controls.js', array('gabrielebalog-modern', 'gabrielebalog-companions'), '1.0.0', true);
    
    // Cosmo Enhanced Responses - Fili Invisibili della Natura
    wp_enqueue_script('gabrielebalog-cosmo-enhanced', get_template_directory_uri() . '/js/cosmo-enhanced-responses.js', array('gabrielebalog-modern'), '1.0.0', true);
    
    // Main theme JavaScript (legacy compatibility)
    wp_enqueue_script('gabrielebalog-main', get_template_directory_uri() . '/js/main.js', array('gabrielebalog-modern'), '1.0.0', true);
    
    // Localize scripts for AJAX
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

// Register Custom Post Types for 5-Section Blog Structure
function gabrielebalog_register_post_types() {
    
    // 1. Osservatorio (Observatory)
    register_post_type('osservatorio', array(
        'labels' => array(
            'name' => "L'Osservatorio",
            'singular_name' => 'Osservazione',
            'add_new_item' => 'Aggiungi Nuova Osservazione'
        ),
        'public' => true,
        'has_archive' => true,
        'menu_icon' => 'dashicons-visibility',
        'supports' => array('title', 'editor', 'thumbnail', 'excerpt'),
        'rewrite' => array('slug' => 'osservatorio')
    ));
    
    // 2. Metodologie (Methodologies)  
    register_post_type('metodologie', array(
        'labels' => array(
            'name' => 'Metodologie',
            'singular_name' => 'Metodologia',
            'add_new_item' => 'Aggiungi Nuova Metodologia'
        ),
        'public' => true,
        'has_archive' => true,
        'menu_icon' => 'dashicons-book-alt',
        'supports' => array('title', 'editor', 'thumbnail', 'excerpt'),
        'rewrite' => array('slug' => 'metodologie')
    ));
    
    // 3. Applicazioni (Applications)
    register_post_type('applicazioni', array(
        'labels' => array(
            'name' => 'Applicazioni',
            'singular_name' => 'Applicazione',
            'add_new_item' => 'Aggiungi Nuova Applicazione'
        ),
        'public' => true,
        'has_archive' => true,
        'menu_icon' => 'dashicons-laptop',
        'supports' => array('title', 'editor', 'thumbnail', 'excerpt'),
        'rewrite' => array('slug' => 'applicazioni')
    ));
    
    // 4. Toolkit (Interactive Tools + Games)
    register_post_type('toolkit', array(
        'labels' => array(
            'name' => 'Toolkit',
            'singular_name' => 'Strumento',
            'add_new_item' => 'Aggiungi Nuovo Strumento'
        ),
        'public' => true,
        'has_archive' => true,
        'menu_icon' => 'dashicons-admin-tools',
        'supports' => array('title', 'editor', 'thumbnail', 'excerpt'),
        'rewrite' => array('slug' => 'toolkit')
    ));
    
    // 5. Movimento (Movement)
    register_post_type('movimento', array(
        'labels' => array(
            'name' => 'Movimento',
            'singular_name' => 'Movimento',
            'add_new_item' => 'Aggiungi Nuovo Movimento'
        ),
        'public' => true,
        'has_archive' => true,
        'menu_icon' => 'dashicons-groups',
        'supports' => array('title', 'editor', 'thumbnail', 'excerpt'),
        'rewrite' => array('slug' => 'movimento')
    ));
}
add_action('init', 'gabrielebalog_register_post_types');

// Custom taxonomies for better organization
function gabrielebalog_register_taxonomies() {
    // Game difficulty levels for toolkit
    register_taxonomy('game_level', 'toolkit', array(
        'labels' => array(
            'name' => 'Livelli di Difficoltà',
            'singular_name' => 'Livello'
        ),
        'hierarchical' => true,
        'public' => true,
        'rewrite' => array('slug' => 'livello')
    ));
    
    // Age groups for educational content
    register_taxonomy('age_group', array('toolkit', 'metodologie'), array(
        'labels' => array(
            'name' => 'Fasce d\'Età',
            'singular_name' => 'Fascia d\'Età'
        ),
        'hierarchical' => true,
        'public' => true,
        'rewrite' => array('slug' => 'eta')
    ));
}
add_action('init', 'gabrielebalog_register_taxonomies');

// Educational Games Progress Tracking
function save_game_progress() {
    check_ajax_referer('gabrielebalog_games_nonce', 'nonce');
    
    $game_id = sanitize_text_field($_POST['game_id']);
    $score = intval($_POST['score']);
    $completion_time = intval($_POST['completion_time']);
    $user_id = get_current_user_id();
    
    // Save progress to user meta or custom table
    $progress_data = array(
        'game_id' => $game_id,
        'score' => $score,
        'completion_time' => $completion_time,
        'date' => current_time('mysql')
    );
    
    update_user_meta($user_id, 'game_progress_' . $game_id, $progress_data);
    
    wp_send_json_success(array('message' => 'Progresso salvato con successo!'));
}
add_action('wp_ajax_save_game_progress', 'save_game_progress');
add_action('wp_ajax_nopriv_save_game_progress', 'save_game_progress');

// Custom fields for games
function gabrielebalog_add_custom_fields() {
    add_meta_box(
        'game_settings',
        'Impostazioni Gioco',
        'gabrielebalog_game_settings_callback',
        'toolkit',
        'normal',
        'high'
    );
}
add_action('add_meta_boxes', 'gabrielebalog_add_custom_fields');

function gabrielebalog_game_settings_callback($post) {
    wp_nonce_field('gabrielebalog_save_game_settings', 'gabrielebalog_game_settings_nonce');
    
    $game_type = get_post_meta($post->ID, '_game_type', true);
    $difficulty = get_post_meta($post->ID, '_difficulty_level', true);
    $time_limit = get_post_meta($post->ID, '_time_limit', true);
    
    echo '<table class="form-table">';
    echo '<tr><th><label for="game_type">Tipo di Gioco:</label></th>';
    echo '<td><select name="game_type" id="game_type">';
    echo '<option value="math" ' . selected($game_type, 'math', false) . '>Matematica</option>';
    echo '<option value="spelling" ' . selected($game_type, 'spelling', false) . '>Ortografia</option>';
    echo '</select></td></tr>';
    
    echo '<tr><th><label for="difficulty_level">Livello Difficoltà:</label></th>';
    echo '<td><input type="number" name="difficulty_level" id="difficulty_level" value="' . esc_attr($difficulty) . '" min="1" max="5" /></td></tr>';
    
    echo '<tr><th><label for="time_limit">Limite Tempo (minuti):</label></th>';
    echo '<td><input type="number" name="time_limit" id="time_limit" value="' . esc_attr($time_limit) . '" min="1" max="60" /></td></tr>';
    echo '</table>';
}

function gabrielebalog_save_game_settings($post_id) {
    if (!isset($_POST['gabrielebalog_game_settings_nonce']) || 
        !wp_verify_nonce($_POST['gabrielebalog_game_settings_nonce'], 'gabrielebalog_save_game_settings')) {
        return;
    }
    
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
        return;
    }
    
    if (!current_user_can('edit_post', $post_id)) {
        return;
    }
    
    update_post_meta($post_id, '_game_type', sanitize_text_field($_POST['game_type']));
    update_post_meta($post_id, '_difficulty_level', intval($_POST['difficulty_level']));
    update_post_meta($post_id, '_time_limit', intval($_POST['time_limit']));
}
add_action('save_post', 'gabrielebalog_save_game_settings');

// SEO Optimization
function gabrielebalog_add_meta_tags() {
    if (is_singular()) {
        global $post;
        $description = get_post_meta($post->ID, '_meta_description', true);
        if (!$description) {
            $description = wp_trim_words(strip_tags($post->post_content), 30);
        }
        echo '<meta name="description" content="' . esc_attr($description) . '">' . "\n";
        echo '<meta property="og:title" content="' . get_the_title() . '">' . "\n";
        echo '<meta property="og:description" content="' . esc_attr($description) . '">' . "\n";
        echo '<meta property="og:type" content="article">' . "\n";
        echo '<meta property="og:url" content="' . get_permalink() . '">' . "\n";
        
        if (has_post_thumbnail()) {
            $thumbnail = wp_get_attachment_image_src(get_post_thumbnail_id(), 'large');
            echo '<meta property="og:image" content="' . $thumbnail[0] . '">' . "\n";
        }
    }
}
add_action('wp_head', 'gabrielebalog_add_meta_tags');

// Performance optimizations
function gabrielebalog_optimize_performance() {
    // Remove WordPress version for security
    remove_action('wp_head', 'wp_generator');
    
    // Remove unnecessary scripts
    wp_dequeue_script('wp-embed');
    
    // Optimize jQuery loading
    if (!is_admin()) {
        wp_deregister_script('jquery');
        wp_register_script('jquery', 'https://code.jquery.com/jquery-3.6.0.min.js', false, '3.6.0', true);
        wp_enqueue_script('jquery');
    }
}
add_action('wp_enqueue_scripts', 'gabrielebalog_optimize_performance');

// Security enhancements
function gabrielebalog_security_headers() {
    header('X-Content-Type-Options: nosniff');
    header('X-Frame-Options: SAMEORIGIN');
    header('X-XSS-Protection: 1; mode=block');
    header('Referrer-Policy: strict-origin-when-cross-origin');
}
add_action('send_headers', 'gabrielebalog_security_headers');

// Custom shortcodes for educational games
function gabrielebalog_math_game_shortcode($atts) {
    $atts = shortcode_atts(array(
        'type' => 'amici-del-10',
        'level' => '1'
    ), $atts);
    
    return '<div class="educational-game math-game" data-game-type="' . esc_attr($atts['type']) . '" data-level="' . esc_attr($atts['level']) . '">
        <div id="game-container-' . esc_attr($atts['type']) . '"></div>
    </div>';
}
add_shortcode('math_game', 'gabrielebalog_math_game_shortcode');

function gabrielebalog_spelling_game_shortcode($atts) {
    $atts = shortcode_atts(array(
        'type' => 'costruttore-parole',
        'level' => '1'
    ), $atts);
    
    return '<div class="educational-game spelling-game" data-game-type="' . esc_attr($atts['type']) . '" data-level="' . esc_attr($atts['level']) . '">
        <div id="game-container-' . esc_attr($atts['type']) . '"></div>
    </div>';
}
add_shortcode('spelling_game', 'gabrielebalog_spelling_game_shortcode');
?>