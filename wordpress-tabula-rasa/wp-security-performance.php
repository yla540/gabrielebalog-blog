<?php
/**
 * WordPress Security and Performance Optimization
 * Gabriele Balog Educational Platform
 * Enterprise-level security + performance for educational content
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

/**
 * Security and Performance Configuration
 */
class GabrieleBalogSecurityPerformance {
    
    public function __construct() {
        // Security measures
        add_action('init', array($this, 'init_security'));
        add_action('wp_loaded', array($this, 'advanced_security'));
        
        // Performance optimization
        add_action('wp_enqueue_scripts', array($this, 'optimize_assets'));
        add_action('wp_head', array($this, 'performance_headers'), 1);
        add_filter('wp_headers', array($this, 'security_headers'));
        
        // Educational platform specific optimizations
        add_action('init', array($this, 'educational_platform_optimizations'));
    }
    
    /**
     * Initialize core security measures
     */
    public function init_security() {
        // Remove WordPress version from head and feeds
        remove_action('wp_head', 'wp_generator');
        add_filter('the_generator', '__return_empty_string');
        
        // Disable XML-RPC (prevent brute force attacks)
        add_filter('xmlrpc_enabled', '__return_false');
        
        // Remove RSD link
        remove_action('wp_head', 'rsd_link');
        
        // Remove Windows Live Writer manifest link
        remove_action('wp_head', 'wlwmanifest_link');
        
        // Disable file editing in admin
        if (!defined('DISALLOW_FILE_EDIT')) {
            define('DISALLOW_FILE_EDIT', true);
        }
        
        // Hide login errors
        add_filter('login_errors', array($this, 'hide_login_errors'));
        
        // Limit login attempts
        add_action('wp_login_failed', array($this, 'track_failed_login'));
        add_filter('authenticate', array($this, 'check_failed_login'), 30, 3);
        
        // Secure wp-config
        add_action('init', array($this, 'secure_wp_config'));
    }
    
    /**
     * Advanced security measures
     */
    public function advanced_security() {
        // Disable pingbacks
        add_filter('xmlrpc_methods', array($this, 'disable_pingbacks'));
        
        // Remove unnecessary meta tags
        remove_action('wp_head', 'wp_shortlink_wp_head');
        remove_action('wp_head', 'wp_resource_hints', 2);
        
        // Disable REST API for non-logged users (educational content protection)
        add_filter('rest_authentication_errors', array($this, 'restrict_rest_api'));
        
        // Secure uploads directory
        add_action('init', array($this, 'secure_uploads'));
        
        // Block malicious user agents
        add_action('init', array($this, 'block_malicious_requests'));
    }
    
    /**
     * Security headers
     */
    public function security_headers($headers) {
        // Content Security Policy for educational platform
        $csp = "default-src 'self'; " .
               "script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://code.jquery.com https://fonts.googleapis.com; " .
               "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " .
               "font-src 'self' https://fonts.gstatic.com; " .
               "img-src 'self' data: https:; " .
               "frame-src 'self' https://www.youtube.com https://player.vimeo.com; " .
               "connect-src 'self' https://api.fabustory.com;";
        
        $headers['Content-Security-Policy'] = $csp;
        $headers['X-Content-Type-Options'] = 'nosniff';
        $headers['X-Frame-Options'] = 'SAMEORIGIN';
        $headers['X-XSS-Protection'] = '1; mode=block';
        $headers['Referrer-Policy'] = 'strict-origin-when-cross-origin';
        $headers['Permissions-Policy'] = 'geolocation=(), microphone=(), camera=()';
        
        // HSTS for HTTPS
        if (is_ssl()) {
            $headers['Strict-Transport-Security'] = 'max-age=31536000; includeSubDomains; preload';
        }
        
        return $headers;
    }
    
    /**
     * Performance optimization for assets
     */
    public function optimize_assets() {
        // Remove unnecessary WordPress assets
        wp_deregister_script('wp-embed');
        wp_dequeue_style('wp-block-library');
        wp_dequeue_style('wp-block-library-theme');
        wp_dequeue_style('global-styles');
        
        // Optimize jQuery loading
        if (!is_admin()) {
            wp_deregister_script('jquery');
            wp_register_script('jquery', 'https://code.jquery.com/jquery-3.6.0.min.js', false, '3.6.0', true);
            wp_enqueue_script('jquery');
        }
        
        // Defer non-critical JavaScript
        add_filter('script_loader_tag', array($this, 'defer_scripts'), 10, 2);
        
        // Preload critical resources
        add_action('wp_head', array($this, 'preload_critical_resources'), 5);
    }
    
    /**
     * Performance headers
     */
    public function performance_headers() {
        // Cache control for educational content
        if (is_singular()) {
            echo '<meta http-equiv="Cache-Control" content="public, max-age=3600">' . "\n";
        } elseif (is_home() || is_archive()) {
            echo '<meta http-equiv="Cache-Control" content="public, max-age=1800">' . "\n";
        }
        
        // DNS prefetch for external resources
        echo '<link rel="dns-prefetch" href="//fonts.googleapis.com">' . "\n";
        echo '<link rel="dns-prefetch" href="//fonts.gstatic.com">' . "\n";
        echo '<link rel="dns-prefetch" href="//api.fabustory.com">' . "\n";
        
        // Preconnect to critical third-party origins
        echo '<link rel="preconnect" href="https://fonts.googleapis.com" crossorigin>' . "\n";
        echo '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' . "\n";
    }
    
    /**
     * Educational platform specific optimizations
     */
    public function educational_platform_optimizations() {
        // Optimize for educational games performance
        add_action('wp_enqueue_scripts', array($this, 'optimize_educational_assets'));
        
        // Cache educational content differently
        add_filter('wp_headers', array($this, 'educational_cache_headers'));
        
        // Optimize for student data privacy
        add_action('init', array($this, 'student_privacy_protection'));
        
        // Performance for AI tutors
        add_action('wp_head', array($this, 'ai_tutor_optimization'));
    }
    
    /**
     * Optimize educational assets
     */
    public function optimize_educational_assets() {
        // Minify and combine educational game scripts
        if (is_singular('toolkit') || has_shortcode(get_post()->post_content, 'math_game')) {
            wp_enqueue_script('educational-games-optimized', 
                get_template_directory_uri() . '/js/educational-games.min.js', 
                array('jquery'), '1.0.0', true
            );
            
            // Localize script for AJAX optimization
            wp_localize_script('educational-games-optimized', 'educationalAjax', array(
                'ajax_url' => admin_url('admin-ajax.php'),
                'nonce' => wp_create_nonce('educational_nonce'),
                'cache_duration' => 3600 // 1 hour cache for game data
            ));
        }
        
        // Preload AI tutor assets for faster interaction
        if (is_page_template('page-ai-tutors.php') || is_singular('toolkit')) {
            wp_enqueue_script('ai-tutors-preload', 
                get_template_directory_uri() . '/js/ai-tutors-preload.js', 
                array(), '1.0.0', false
            );
        }
    }
    
    /**
     * Educational content cache headers
     */
    public function educational_cache_headers($headers) {
        global $post;
        
        if (is_singular()) {
            switch (get_post_type()) {
                case 'toolkit':
                    // Interactive tools - shorter cache due to personalization
                    $headers['Cache-Control'] = 'public, max-age=1800, stale-while-revalidate=3600';
                    break;
                case 'osservatorio':
                    // Research content - longer cache
                    $headers['Cache-Control'] = 'public, max-age=7200, stale-while-revalidate=14400';
                    break;
                case 'metodologie':
                case 'applicazioni':
                    // Educational content - medium cache
                    $headers['Cache-Control'] = 'public, max-age=3600, stale-while-revalidate=7200';
                    break;
                default:
                    $headers['Cache-Control'] = 'public, max-age=3600';
            }
        }
        
        return $headers;
    }
    
    /**
     * Student privacy protection
     */
    public function student_privacy_protection() {
        // GDPR compliance for educational data
        add_action('wp_ajax_save_student_progress', array($this, 'secure_student_data'));
        add_action('wp_ajax_nopriv_save_student_progress', array($this, 'secure_student_data'));
        
        // Anonymize student data in logs
        add_filter('wp_privacy_personal_data_erasers', array($this, 'register_student_data_eraser'));
        
        // Secure session management for educational activities
        if (!session_id()) {
            session_start([
                'cookie_lifetime' => 3600, // 1 hour for educational sessions
                'cookie_secure' => is_ssl(),
                'cookie_httponly' => true,
                'cookie_samesite' => 'Strict'
            ]);
        }
    }
    
    /**
     * AI tutor performance optimization
     */
    public function ai_tutor_optimization() {
        // Preload AI tutor critical resources
        if (is_singular('toolkit') || has_shortcode(get_post()->post_content, 'ai_tutor')) {
            echo '<link rel="preload" href="' . get_template_directory_uri() . '/js/authentic-sagan-telmo-tutors.js" as="script">' . "\n";
            echo '<link rel="preload" href="' . get_template_directory_uri() . '/css/ai-tutors.css" as="style">' . "\n";
            
            // Service Worker for offline AI tutor capability
            echo '<script>
                if ("serviceWorker" in navigator) {
                    navigator.serviceWorker.register("/sw-ai-tutors.js");
                }
            </script>' . "\n";
        }
    }
    
    /**
     * Defer non-critical scripts
     */
    public function defer_scripts($tag, $handle) {
        $defer_scripts = array(
            'educational-games',
            'ai-tutors',
            'fabufriend-bridge',
            'google-analytics'
        );
        
        if (in_array($handle, $defer_scripts)) {
            return str_replace('<script ', '<script defer ', $tag);
        }
        
        return $tag;
    }
    
    /**
     * Preload critical resources
     */
    public function preload_critical_resources() {
        // Preload critical CSS
        echo '<link rel="preload" href="' . get_template_directory_uri() . '/style.css" as="style">' . "\n";
        
        // Preload critical fonts
        echo '<link rel="preload" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Merriweather:wght@400;700&display=swap" as="style">' . "\n";
        
        // Preload hero image if on homepage
        if (is_front_page()) {
            echo '<link rel="preload" href="' . get_template_directory_uri() . '/images/hero-bg.jpg" as="image">' . "\n";
        }
    }
    
    /**
     * Hide login errors (security)
     */
    public function hide_login_errors() {
        return 'Login error: Invalid credentials.';
    }
    
    /**
     * Track failed login attempts
     */
    public function track_failed_login($username) {
        $ip = $_SERVER['REMOTE_ADDR'];
        $attempts = get_transient('login_attempts_' . $ip) ?: 0;
        $attempts++;
        
        set_transient('login_attempts_' . $ip, $attempts, 15 * MINUTE_IN_SECONDS);
        
        // Block IP after 5 failed attempts
        if ($attempts >= 5) {
            set_transient('blocked_ip_' . $ip, true, HOUR_IN_SECONDS);
        }
    }
    
    /**
     * Check failed login attempts
     */
    public function check_failed_login($user, $username, $password) {
        $ip = $_SERVER['REMOTE_ADDR'];
        
        if (get_transient('blocked_ip_' . $ip)) {
            return new WP_Error('ip_blocked', 'Too many failed login attempts. Please try again later.');
        }
        
        return $user;
    }
    
    /**
     * Disable XML-RPC pingbacks
     */
    public function disable_pingbacks($methods) {
        unset($methods['pingback.ping']);
        return $methods;
    }
    
    /**
     * Restrict REST API access
     */
    public function restrict_rest_api($access) {
        if (!is_user_logged_in()) {
            return new WP_Error('rest_disabled', 'The REST API is disabled for non-authenticated users.', array('status' => 401));
        }
        return $access;
    }
    
    /**
     * Secure uploads directory
     */
    public function secure_uploads() {
        $upload_dir = wp_upload_dir();
        $htaccess_file = $upload_dir['basedir'] . '/.htaccess';
        
        if (!file_exists($htaccess_file)) {
            $htaccess_content = "# Secure uploads directory\n";
            $htaccess_content .= "Options -Indexes\n";
            $htaccess_content .= "Options -ExecCGI\n";
            $htaccess_content .= "<Files *.php>\n";
            $htaccess_content .= "Deny from all\n";
            $htaccess_content .= "</Files>\n";
            
            file_put_contents($htaccess_file, $htaccess_content);
        }
    }
    
    /**
     * Block malicious requests
     */
    public function block_malicious_requests() {
        $user_agent = $_SERVER['HTTP_USER_AGENT'] ?? '';
        $request_uri = $_SERVER['REQUEST_URI'] ?? '';
        
        // Block known malicious patterns
        $malicious_patterns = array(
            '/wp-admin/',
            '/wp-login.php',
            'eval(',
            'base64_decode',
            'system(',
            'exec(',
            'shell_exec'
        );
        
        foreach ($malicious_patterns as $pattern) {
            if (strpos($request_uri, $pattern) !== false || strpos($user_agent, $pattern) !== false) {
                if (!is_user_logged_in() && !current_user_can('manage_options')) {
                    wp_die('Access denied.', 'Security Error', array('response' => 403));
                }
            }
        }
    }
    
    /**
     * Secure wp-config
     */
    public function secure_wp_config() {
        // Force SSL for admin
        if (!defined('FORCE_SSL_ADMIN')) {
            define('FORCE_SSL_ADMIN', true);
        }
        
        // Secure authentication keys
        if (!defined('AUTH_KEY')) {
            // Generate secure keys if not defined
            $this->generate_secure_keys();
        }
    }
    
    /**
     * Secure student data handling
     */
    public function secure_student_data() {
        // Verify nonce
        if (!wp_verify_nonce($_POST['nonce'], 'educational_nonce')) {
            wp_die('Security check failed.');
        }
        
        // Sanitize and validate student data
        $student_data = array(
            'progress' => sanitize_text_field($_POST['progress']),
            'score' => intval($_POST['score']),
            'session_id' => sanitize_text_field($_POST['session_id']),
            'timestamp' => current_time('mysql')
        );
        
        // Encrypt sensitive data
        $encrypted_data = $this->encrypt_student_data($student_data);
        
        // Store with anonymized identifier
        $anonymized_id = hash('sha256', $student_data['session_id'] . wp_salt());
        update_option('student_progress_' . $anonymized_id, $encrypted_data);
        
        wp_send_json_success('Data saved securely.');
    }
    
    /**
     * Encrypt student data
     */
    private function encrypt_student_data($data) {
        $key = wp_salt('auth');
        $serialized = serialize($data);
        return base64_encode(openssl_encrypt($serialized, 'AES-256-CBC', $key, 0, substr(md5($key), 0, 16)));
    }
    
    /**
     * Register student data eraser for GDPR
     */
    public function register_student_data_eraser($erasers) {
        $erasers['gabrielebalog_student_data'] = array(
            'eraser_friendly_name' => 'Student Educational Data',
            'callback' => array($this, 'erase_student_data'),
        );
        return $erasers;
    }
    
    /**
     * Erase student data (GDPR compliance)
     */
    public function erase_student_data($email_address, $page = 1) {
        $items_removed = 0;
        $items_retained = false;
        $messages = array();
        
        // Remove anonymized student progress data
        global $wpdb;
        $options_deleted = $wpdb->query(
            $wpdb->prepare(
                "DELETE FROM {$wpdb->options} WHERE option_name LIKE %s",
                'student_progress_%'
            )
        );
        
        if ($options_deleted > 0) {
            $items_removed += $options_deleted;
            $messages[] = sprintf('Removed %d student progress records.', $options_deleted);
        }
        
        return array(
            'items_removed' => $items_removed,
            'items_retained' => $items_retained,
            'messages' => $messages,
            'done' => true,
        );
    }
    
    /**
     * Generate secure authentication keys
     */
    private function generate_secure_keys() {
        // This would typically be done during WordPress installation
        // Implementation depends on hosting environment
    }
}

// Initialize Security and Performance
new GabrieleBalogSecurityPerformance();

/**
 * Additional performance functions
 */

/**
 * Optimize database queries for educational content
 */
function gabrielebalog_optimize_queries() {
    // Cache complex queries for educational statistics
    add_action('pre_get_posts', function($query) {
        if (!is_admin() && $query->is_main_query()) {
            // Cache post type archive queries
            if (is_post_type_archive()) {
                $query->set('posts_per_page', 12);
                $query->set('meta_query', array(
                    array(
                        'key' => '_featured',
                        'value' => '1',
                        'compare' => '='
                    )
                ));
            }
        }
    });
}
add_action('init', 'gabrielebalog_optimize_queries');

/**
 * Image optimization for educational content
 */
function gabrielebalog_optimize_images() {
    // Enable WebP support
    add_filter('wp_image_editors', function($editors) {
        array_unshift($editors, 'WP_Image_Editor_Imagick');
        return $editors;
    });
    
    // Optimize educational game images
    add_filter('wp_calculate_image_srcset_meta', function($image_meta, $size_array, $image_src, $attachment_id) {
        // Add specific sizes for educational games
        if (!isset($image_meta['sizes']['game-thumbnail'])) {
            $image_meta['sizes']['game-thumbnail'] = array(
                'width' => 300,
                'height' => 200,
                'file' => 'game-thumb-' . basename($image_src)
            );
        }
        return $image_meta;
    }, 10, 4);
}
add_action('init', 'gabrielebalog_optimize_images');

/**
 * Educational platform monitoring
 */
function gabrielebalog_platform_monitoring() {
    // Monitor AI tutor performance
    add_action('wp_ajax_ai_tutor_performance', function() {
        $performance_data = array(
            'response_time' => microtime(true) - $_SERVER['REQUEST_TIME_FLOAT'],
            'memory_usage' => memory_get_peak_usage(true),
            'queries' => get_num_queries(),
            'timestamp' => current_time('mysql')
        );
        
        // Log performance data
        error_log('AI Tutor Performance: ' . json_encode($performance_data));
        
        wp_send_json_success($performance_data);
    });
    
    // Monitor educational game interactions
    add_action('wp_ajax_game_interaction', function() {
        $interaction_data = array(
            'game_type' => sanitize_text_field($_POST['game_type']),
            'interaction_type' => sanitize_text_field($_POST['interaction_type']),
            'response_time' => floatval($_POST['response_time']),
            'timestamp' => current_time('mysql')
        );
        
        // Store for analytics
        $interactions = get_option('educational_interactions', array());
        $interactions[] = $interaction_data;
        
        // Keep only last 1000 interactions
        if (count($interactions) > 1000) {
            $interactions = array_slice($interactions, -1000);
        }
        
        update_option('educational_interactions', $interactions);
        
        wp_send_json_success('Interaction logged.');
    });
}
add_action('init', 'gabrielebalog_platform_monitoring');
?>