<?php
/**
 * AI Analytics System - Cosmo & Vera Interaction Tracking
 * Complete user interaction and question database system
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

class AI_Analytics_System {
    
    private $table_interactions;
    private $table_questions;
    private $table_sessions;
    private $table_insights;
    
    public function __construct() {
        global $wpdb;
        
        // Define table names
        $this->table_interactions = $wpdb->prefix . 'ai_interactions';
        $this->table_questions = $wpdb->prefix . 'ai_questions';
        $this->table_sessions = $wpdb->prefix . 'ai_user_sessions';
        $this->table_insights = $wpdb->prefix . 'ai_insights';
        
        // Initialize hooks
        add_action('wp_ajax_ai_track_interaction', array($this, 'track_interaction'));
        add_action('wp_ajax_nopriv_ai_track_interaction', array($this, 'track_interaction'));
        add_action('wp_ajax_ai_track_question', array($this, 'track_question'));
        add_action('wp_ajax_nopriv_ai_track_question', array($this, 'track_question'));
        add_action('wp_ajax_ai_get_analytics', array($this, 'get_analytics'));
        
        // Admin hooks
        add_action('admin_menu', array($this, 'add_admin_menu'));
        add_action('wp_dashboard_setup', array($this, 'add_dashboard_widget'));
        
        // Create tables on activation
        register_activation_hook(__FILE__, array($this, 'create_tables'));
    }
    
    /**
     * Create database tables for AI analytics
     */
    public function create_tables() {
        global $wpdb;
        
        $charset_collate = $wpdb->get_charset_collate();
        
        // AI Interactions Table
        $sql_interactions = "CREATE TABLE IF NOT EXISTS {$this->table_interactions} (
            id int(11) NOT NULL AUTO_INCREMENT,
            session_id varchar(255) NOT NULL,
            user_ip varchar(45),
            user_agent text,
            ai_companion enum('cosmo','vera') NOT NULL,
            interaction_type enum('chat_open','message_sent','quick_action','suggestion_click','page_visit') NOT NULL,
            page_url varchar(500),
            page_type varchar(100),
            interaction_data longtext,
            user_input text,
            ai_response text,
            response_time_ms int(11),
            created_at datetime DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            INDEX idx_session (session_id),
            INDEX idx_companion (ai_companion),
            INDEX idx_type (interaction_type),
            INDEX idx_created (created_at)
        ) $charset_collate;";
        
        // AI Questions Database
        $sql_questions = "CREATE TABLE IF NOT EXISTS {$this->table_questions} (
            id int(11) NOT NULL AUTO_INCREMENT,
            session_id varchar(255) NOT NULL,
            ai_companion enum('cosmo','vera') NOT NULL,
            question_text text NOT NULL,
            question_category varchar(100),
            question_intent varchar(100),
            question_complexity enum('basic','intermediate','advanced') DEFAULT 'basic',
            ai_response text,
            response_satisfaction enum('positive','neutral','negative'),
            follow_up_questions int(11) DEFAULT 0,
            page_context varchar(500),
            user_demographics text,
            created_at datetime DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            INDEX idx_companion (ai_companion),
            INDEX idx_category (question_category),
            INDEX idx_intent (question_intent),
            INDEX idx_created (created_at),
            FULLTEXT KEY question_search (question_text, ai_response)
        ) $charset_collate;";
        
        // User Sessions Table
        $sql_sessions = "CREATE TABLE IF NOT EXISTS {$this->table_sessions} (
            id int(11) NOT NULL AUTO_INCREMENT,
            session_id varchar(255) NOT NULL UNIQUE,
            user_ip varchar(45),
            user_agent text,
            device_type enum('desktop','tablet','mobile') DEFAULT 'desktop',
            browser_info varchar(200),
            entry_page varchar(500),
            exit_page varchar(500),
            total_interactions int(11) DEFAULT 0,
            total_questions int(11) DEFAULT 0,
            session_duration int(11) DEFAULT 0,
            pages_visited int(11) DEFAULT 0,
            preferred_ai enum('cosmo','vera'),
            engagement_score float DEFAULT 0,
            started_at datetime DEFAULT CURRENT_TIMESTAMP,
            ended_at datetime,
            PRIMARY KEY (id),
            UNIQUE KEY unique_session (session_id),
            INDEX idx_device (device_type),
            INDEX idx_started (started_at)
        ) $charset_collate;";
        
        // AI Insights Table (Automated Analysis)
        $sql_insights = "CREATE TABLE IF NOT EXISTS {$this->table_insights} (
            id int(11) NOT NULL AUTO_INCREMENT,
            insight_type enum('popular_question','user_pattern','content_gap','ai_improvement') NOT NULL,
            ai_companion enum('cosmo','vera','both'),
            insight_title varchar(255) NOT NULL,
            insight_description text,
            insight_data longtext,
            importance_score float DEFAULT 0,
            action_required boolean DEFAULT FALSE,
            status enum('new','reviewed','implemented','dismissed') DEFAULT 'new',
            created_at datetime DEFAULT CURRENT_TIMESTAMP,
            updated_at datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            INDEX idx_type (insight_type),
            INDEX idx_companion (ai_companion),
            INDEX idx_importance (importance_score),
            INDEX idx_status (status)
        ) $charset_collate;";
        
        require_once(ABSPATH . 'wp-admin/includes/upgrade.php');
        dbDelta($sql_interactions);
        dbDelta($sql_questions);
        dbDelta($sql_sessions);
        dbDelta($sql_insights);
    }
    
    /**
     * Track AI interaction via AJAX
     */
    public function track_interaction() {
        // Verify nonce for security
        if (!wp_verify_nonce($_POST['nonce'], 'ai_analytics_nonce')) {
            wp_die('Security check failed');
        }
        
        global $wpdb;
        
        $session_id = sanitize_text_field($_POST['session_id']);
        $ai_companion = sanitize_text_field($_POST['ai_companion']);
        $interaction_type = sanitize_text_field($_POST['interaction_type']);
        $page_url = esc_url_raw($_POST['page_url']);
        $page_type = sanitize_text_field($_POST['page_type']);
        $interaction_data = wp_json_encode($_POST['interaction_data']);
        $user_input = sanitize_textarea_field($_POST['user_input'] ?? '');
        $ai_response = sanitize_textarea_field($_POST['ai_response'] ?? '');
        $response_time = intval($_POST['response_time'] ?? 0);
        
        // Insert interaction
        $result = $wpdb->insert(
            $this->table_interactions,
            array(
                'session_id' => $session_id,
                'user_ip' => $this->get_user_ip(),
                'user_agent' => sanitize_text_field($_SERVER['HTTP_USER_AGENT']),
                'ai_companion' => $ai_companion,
                'interaction_type' => $interaction_type,
                'page_url' => $page_url,
                'page_type' => $page_type,
                'interaction_data' => $interaction_data,
                'user_input' => $user_input,
                'ai_response' => $ai_response,
                'response_time_ms' => $response_time
            ),
            array('%s','%s','%s','%s','%s','%s','%s','%s','%s','%s','%d')
        );
        
        // Update session statistics
        $this->update_session_stats($session_id, $ai_companion);
        
        wp_send_json_success(array('interaction_id' => $wpdb->insert_id));
    }
    
    /**
     * Track AI question with advanced categorization
     */
    public function track_question() {
        if (!wp_verify_nonce($_POST['nonce'], 'ai_analytics_nonce')) {
            wp_die('Security check failed');
        }
        
        global $wpdb;
        
        $session_id = sanitize_text_field($_POST['session_id']);
        $ai_companion = sanitize_text_field($_POST['ai_companion']);
        $question_text = sanitize_textarea_field($_POST['question_text']);
        $ai_response = sanitize_textarea_field($_POST['ai_response']);
        $page_context = esc_url_raw($_POST['page_context']);
        
        // Analyze question using AI categorization
        $analysis = $this->analyze_question($question_text, $ai_companion);
        
        // Insert question
        $result = $wpdb->insert(
            $this->table_questions,
            array(
                'session_id' => $session_id,
                'ai_companion' => $ai_companion,
                'question_text' => $question_text,
                'question_category' => $analysis['category'],
                'question_intent' => $analysis['intent'],
                'question_complexity' => $analysis['complexity'],
                'ai_response' => $ai_response,
                'page_context' => $page_context,
                'user_demographics' => wp_json_encode($this->get_user_demographics())
            ),
            array('%s','%s','%s','%s','%s','%s','%s','%s','%s')
        );
        
        // Generate insights if needed
        $this->generate_question_insights($question_text, $analysis, $ai_companion);
        
        wp_send_json_success(array(
            'question_id' => $wpdb->insert_id,
            'analysis' => $analysis
        ));
    }
    
    /**
     * Analyze question content and categorize
     */
    private function analyze_question($question_text, $ai_companion) {
        $question_lower = strtolower($question_text);
        
        // Category analysis - updated for new personalities
        $categories = array(
            'connessioni_cosmiche' => array('fuoco', 'stelle', 'universo', 'cosmo', 'luce', 'sole', 'fotoni', 'energia', 'atomi', 'galassie', 'pianeti'),
            'fili_invisibili' => array('collegamento', 'connessione', 'rete', 'catena alimentare', 'fotosintesi', 'piante', 'animali', 'natura'),
            'bias_cognitivi' => array('bias', 'errore', 'sbaglio', 'ragionamento', 'pensare', 'mente', 'cervello', 'decisione', 'giudizio'),
            'comunicazione_cnv' => array('comunicare', 'parlare', 'dire', 'ascoltare', 'empatia', 'sentimenti', 'bisogni', 'richiesta', 'cnv'),
            'pensiero_critico' => array('fonte', 'informazione', 'notizia', 'studio', 'ricerca', 'evidenza', 'prova', 'metodologia', 'critico'),
            'parole_etimologia' => array('parola', 'significato', 'etimologia', 'linguaggio', 'termine', 'vocabolario', 'definizione'),
            'meraviglie_scientifiche' => array('scienza', 'fisica', 'chimica', 'biologia', 'esperimento', 'scoperta', 'fenomeno', 'legge'),
            'metacognizione' => array('metacognizione', 'consapevolezza', 'riflettere', 'analizzare', 'valutare', 'strategia'),
            'generale' => array('aiuto', 'help', 'cosa', 'perché', 'come', 'quando', 'dove')
        );
        
        $detected_category = 'generale';
        foreach ($categories as $category => $keywords) {
            foreach ($keywords as $keyword) {
                if (strpos($question_lower, $keyword) !== false) {
                    $detected_category = $category;
                    break 2;
                }
            }
        }
        
        // Intent analysis
        $intents = array(
            'informational' => array('cosa è', 'che cos\'è', 'spiegami', 'dimmi'),
            'procedural' => array('come faccio', 'come posso', 'steps', 'procedura'),
            'troubleshooting' => array('problema', 'errore', 'non funziona', 'aiuto'),
            'exploratory' => array('esempi', 'mostrami', 'vorrei vedere'),
            'comparative' => array('differenza', 'meglio', 'confronto', 'vs')
        );
        
        $detected_intent = 'informational';
        foreach ($intents as $intent => $patterns) {
            foreach ($patterns as $pattern) {
                if (strpos($question_lower, $pattern) !== false) {
                    $detected_intent = $intent;
                    break 2;
                }
            }
        }
        
        // Complexity analysis
        $complexity = 'basic';
        if (str_word_count($question_text) > 15) $complexity = 'intermediate';
        if (str_word_count($question_text) > 25) $complexity = 'advanced';
        
        return array(
            'category' => $detected_category,
            'intent' => $detected_intent,
            'complexity' => $complexity,
            'word_count' => str_word_count($question_text),
            'sentiment' => $this->analyze_sentiment($question_text)
        );
    }
    
    /**
     * Simple sentiment analysis
     */
    private function analyze_sentiment($text) {
        $positive_words = array('bene', 'bello', 'fantastico', 'grazie', 'perfetto', 'ottimo');
        $negative_words = array('problema', 'difficile', 'confuso', 'sbagliato', 'errore');
        
        $text_lower = strtolower($text);
        $positive_count = 0;
        $negative_count = 0;
        
        foreach ($positive_words as $word) {
            if (strpos($text_lower, $word) !== false) $positive_count++;
        }
        
        foreach ($negative_words as $word) {
            if (strpos($text_lower, $word) !== false) $negative_count++;
        }
        
        if ($positive_count > $negative_count) return 'positive';
        if ($negative_count > $positive_count) return 'negative';
        return 'neutral';
    }
    
    /**
     * Update session statistics
     */
    private function update_session_stats($session_id, $preferred_ai) {
        global $wpdb;
        
        // Create or update session
        $wpdb->query($wpdb->prepare("
            INSERT INTO {$this->table_sessions} 
            (session_id, user_ip, user_agent, device_type, browser_info, entry_page, total_interactions, preferred_ai) 
            VALUES (%s, %s, %s, %s, %s, %s, 1, %s)
            ON DUPLICATE KEY UPDATE 
            total_interactions = total_interactions + 1,
            preferred_ai = %s,
            ended_at = NOW()
        ", 
            $session_id,
            $this->get_user_ip(),
            sanitize_text_field($_SERVER['HTTP_USER_AGENT']),
            $this->detect_device_type(),
            $this->get_browser_info(),
            esc_url_raw($_SERVER['HTTP_REFERER'] ?? ''),
            $preferred_ai,
            $preferred_ai
        ));
    }
    
    /**
     * Generate automated insights from questions
     */
    private function generate_question_insights($question_text, $analysis, $ai_companion) {
        global $wpdb;
        
        // Check for popular question patterns
        $similar_questions = $wpdb->get_var($wpdb->prepare("
            SELECT COUNT(*) FROM {$this->table_questions} 
            WHERE question_category = %s 
            AND ai_companion = %s 
            AND created_at > DATE_SUB(NOW(), INTERVAL 7 DAY)
        ", $analysis['category'], $ai_companion));
        
        if ($similar_questions > 5) {
            $this->create_insight(
                'popular_question',
                $ai_companion,
                "Domande frequenti su {$analysis['category']}",
                "Gli utenti stanno facendo molte domande su {$analysis['category']} a {$ai_companion}. Potrebbe essere utile creare contenuto dedicato.",
                array(
                    'category' => $analysis['category'],
                    'question_count' => $similar_questions,
                    'example_question' => $question_text
                ),
                $similar_questions / 10
            );
        }
    }
    
    /**
     * Create insight record
     */
    private function create_insight($type, $ai_companion, $title, $description, $data, $importance) {
        global $wpdb;
        
        $wpdb->insert(
            $this->table_insights,
            array(
                'insight_type' => $type,
                'ai_companion' => $ai_companion,
                'insight_title' => $title,
                'insight_description' => $description,
                'insight_data' => wp_json_encode($data),
                'importance_score' => $importance
            ),
            array('%s','%s','%s','%s','%s','%f')
        );
    }
    
    /**
     * Get analytics data via AJAX
     */
    public function get_analytics() {
        if (!current_user_can('manage_options')) {
            wp_die('Unauthorized');
        }
        
        global $wpdb;
        
        $analytics = array(
            'total_interactions' => $wpdb->get_var("SELECT COUNT(*) FROM {$this->table_interactions}"),
            'total_questions' => $wpdb->get_var("SELECT COUNT(*) FROM {$this->table_questions}"),
            'active_sessions' => $wpdb->get_var("SELECT COUNT(*) FROM {$this->table_sessions} WHERE ended_at > DATE_SUB(NOW(), INTERVAL 1 HOUR)"),
            'popular_categories' => $wpdb->get_results("
                SELECT question_category, COUNT(*) as count 
                FROM {$this->table_questions} 
                GROUP BY question_category 
                ORDER BY count DESC 
                LIMIT 10
            "),
            'ai_usage' => $wpdb->get_results("
                SELECT ai_companion, COUNT(*) as interactions 
                FROM {$this->table_interactions} 
                GROUP BY ai_companion
            "),
            'recent_insights' => $wpdb->get_results("
                SELECT * FROM {$this->table_insights} 
                WHERE status = 'new' 
                ORDER BY importance_score DESC 
                LIMIT 5
            ")
        );
        
        wp_send_json_success($analytics);
    }
    
    /**
     * Add admin menu for analytics
     */
    public function add_admin_menu() {
        add_menu_page(
            'AI Analytics',
            'AI Analytics',
            'manage_options',
            'ai-analytics',
            array($this, 'analytics_page'),
            'dashicons-chart-line',
            30
        );
    }
    
    /**
     * Analytics admin page
     */
    public function analytics_page() {
        echo '<div class="wrap">';
        echo '<h1>AI Analytics - Cosmo & Vera</h1>';
        echo '<div id="ai-analytics-dashboard">Loading analytics...</div>';
        echo '</div>';
        
        // Add JavaScript for dashboard
        ?>
        <script>
        jQuery(document).ready(function($) {
            $.post(ajaxurl, {
                action: 'ai_get_analytics'
            }, function(response) {
                if (response.success) {
                    displayAnalytics(response.data);
                }
            });
        });
        
        function displayAnalytics(data) {
            const dashboard = document.getElementById('ai-analytics-dashboard');
            dashboard.innerHTML = `
                <div class="analytics-grid">
                    <div class="metric-card">
                        <h3>Total Interactions</h3>
                        <div class="metric-value">${data.total_interactions}</div>
                    </div>
                    <div class="metric-card">
                        <h3>Questions Asked</h3>
                        <div class="metric-value">${data.total_questions}</div>
                    </div>
                    <div class="metric-card">
                        <h3>Active Sessions</h3>
                        <div class="metric-value">${data.active_sessions}</div>
                    </div>
                </div>
                <div class="insights-section">
                    <h2>Recent Insights</h2>
                    <div class="insights-list">
                        ${data.recent_insights.map(insight => `
                            <div class="insight-item">
                                <h4>${insight.insight_title}</h4>
                                <p>${insight.insight_description}</p>
                                <span class="importance">Score: ${insight.importance_score}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }
        </script>
        <style>
        .analytics-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin: 20px 0; }
        .metric-card { background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        .metric-value { font-size: 2em; font-weight: bold; color: #3b82f6; }
        .insight-item { background: #f9f9f9; padding: 15px; margin: 10px 0; border-radius: 6px; }
        .importance { color: #666; font-size: 0.9em; }
        </style>
        <?php
    }
    
    /**
     * Add dashboard widget
     */
    public function add_dashboard_widget() {
        wp_add_dashboard_widget(
            'ai_analytics_widget',
            'AI Tutors Analytics',
            array($this, 'dashboard_widget_content')
        );
    }
    
    /**
     * Dashboard widget content
     */
    public function dashboard_widget_content() {
        global $wpdb;
        
        $today_interactions = $wpdb->get_var("
            SELECT COUNT(*) FROM {$this->table_interactions} 
            WHERE DATE(created_at) = CURDATE()
        ");
        
        $today_questions = $wpdb->get_var("
            SELECT COUNT(*) FROM {$this->table_questions} 
            WHERE DATE(created_at) = CURDATE()
        ");
        
        echo "<div class='ai-widget-stats'>";
        echo "<p><strong>Today's AI Activity:</strong></p>";
        echo "<ul>";
        echo "<li>🤖 Interactions: {$today_interactions}</li>";
        echo "<li>❓ Questions: {$today_questions}</li>";
        echo "</ul>";
        echo "<p><a href='" . admin_url('admin.php?page=ai-analytics') . "'>View Full Analytics →</a></p>";
        echo "</div>";
    }
    
    /**
     * Utility functions
     */
    private function get_user_ip() {
        if (!empty($_SERVER['HTTP_CLIENT_IP'])) {
            return sanitize_text_field($_SERVER['HTTP_CLIENT_IP']);
        } elseif (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
            return sanitize_text_field($_SERVER['HTTP_X_FORWARDED_FOR']);
        } else {
            return sanitize_text_field($_SERVER['REMOTE_ADDR']);
        }
    }
    
    private function detect_device_type() {
        $user_agent = $_SERVER['HTTP_USER_AGENT'];
        if (preg_match('/mobile|android|iphone/i', $user_agent)) return 'mobile';
        if (preg_match('/tablet|ipad/i', $user_agent)) return 'tablet';
        return 'desktop';
    }
    
    private function get_browser_info() {
        return sanitize_text_field($_SERVER['HTTP_USER_AGENT']);
    }
    
    private function get_user_demographics() {
        return array(
            'device_type' => $this->detect_device_type(),
            'screen_resolution' => '', // Can be filled via JavaScript
            'timezone' => '', // Can be detected via JavaScript
            'language' => get_locale()
        );
    }
}

// Initialize the analytics system
new AI_Analytics_System();
?>