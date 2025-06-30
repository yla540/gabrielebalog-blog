<?php
/**
 * WordPress SEO Configuration
 * Optimized for Gabriele Balog Educational Authority Blog
 * Yoast SEO + RankMath compatibility
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

/**
 * SEO Configuration for Gabriele Balog Blog
 */
class GabrieleBalogSEO {
    
    public function __construct() {
        add_action('init', array($this, 'init_seo'));
        add_action('wp_head', array($this, 'add_structured_data'));
        add_action('wp_head', array($this, 'add_meta_tags'));
        add_filter('document_title_parts', array($this, 'customize_title'));
        add_filter('wp_robots', array($this, 'customize_robots'));
    }
    
    public function init_seo() {
        // Add theme support for title tag
        add_theme_support('title-tag');
        
        // Generate sitemap
        add_action('init', array($this, 'generate_custom_sitemap'));
        
        // Setup canonical URLs
        add_action('wp_head', array($this, 'add_canonical_url'));
        
        // Open Graph meta tags
        add_action('wp_head', array($this, 'add_open_graph_tags'));
        
        // Twitter Card meta tags
        add_action('wp_head', array($this, 'add_twitter_card_tags'));
    }
    
    /**
     * Add comprehensive structured data
     */
    public function add_structured_data() {
        global $post;
        
        if (is_front_page()) {
            $this->add_website_schema();
            $this->add_organization_schema();
        } elseif (is_singular()) {
            $this->add_article_schema();
            $this->add_breadcrumb_schema();
        } elseif (is_post_type_archive()) {
            $this->add_collection_schema();
        }
        
        // Educational content specific schemas
        if (is_singular('toolkit')) {
            $this->add_educational_tool_schema();
        } elseif (is_singular('osservatorio')) {
            $this->add_research_article_schema();
        }
    }
    
    /**
     * Website Schema.org markup
     */
    private function add_website_schema() {
        $schema = array(
            "@context" => "https://schema.org",
            "@type" => "Website",
            "name" => "Gabriele Balog - Brain Rot e Educazione Digitale",
            "url" => home_url(),
            "description" => "Ricerca, metodologie e strumenti per combattere il Brain Rot e promuovere l\'educazione digitale consapevole",
            "inLanguage" => "it-IT",
            "author" => array(
                "@type" => "Person",
                "name" => "Gabriele Balog",
                "url" => home_url(),
                "sameAs" => array(
                    "https://linkedin.com/in/gabrielebalog",
                    "https://twitter.com/gabrielebalog"
                )
            ),
            "publisher" => array(
                "@type" => "Organization",
                "name" => "Gabriele Balog Education",
                "logo" => array(
                    "@type" => "ImageObject",
                    "url" => get_template_directory_uri() . "/images/logo.png"
                )
            ),
            "potentialAction" => array(
                "@type" => "SearchAction",
                "target" => home_url() . "/?s={search_term_string}",
                "query-input" => "required name=search_term_string"
            )
        );
        
        echo '<script type="application/ld+json">' . json_encode($schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . '</script>' . "\n";
    }
    
    /**
     * Organization Schema.org markup
     */
    private function add_organization_schema() {
        $schema = array(
            "@context" => "https://schema.org",
            "@type" => "EducationalOrganization",
            "name" => "Gabriele Balog Education",
            "url" => home_url(),
            "logo" => get_template_directory_uri() . "/images/logo.png",
            "description" => "Centro di ricerca e sviluppo per metodologie educative anti-brain rot",
            "founder" => array(
                "@type" => "Person",
                "name" => "Gabriele Balog",
                "jobTitle" => "Esperto in Educazione Digitale",
                "knowsAbout" => array(
                    "Brain Rot Research",
                    "Digital Education",
                    "Cognitive Rehabilitation",
                    "Educational Technology"
                )
            ),
            "areaServed" => "Italia",
            "educationalCredentialAwarded" => "Certificazione Anti-Brain Rot",
            "hasOfferCatalog" => array(
                "@type" => "OfferCatalog",
                "name" => "Strumenti Educativi",
                "itemListElement" => array(
                    array(
                        "@type" => "Offer",
                        "itemOffered" => array(
                            "@type" => "Service",
                            "name" => "Kit Diagnostico Brain Rot",
                            "description" => "Strumenti professionali per identificazione precoce"
                        )
                    ),
                    array(
                        "@type" => "Offer",
                        "itemOffered" => array(
                            "@type" => "Service",
                            "name" => "Giochi Educativi Interattivi",
                            "description" => "Tutors AI Carl Sagan e Telmo Pievani"
                        )
                    )
                )
            )
        );
        
        echo '<script type="application/ld+json">' . json_encode($schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . '</script>' . "\n";
    }
    
    /**
     * Article Schema.org markup
     */
    private function add_article_schema() {
        global $post;
        
        $schema = array(
            "@context" => "https://schema.org",
            "@type" => "Article",
            "headline" => get_the_title(),
            "description" => get_post_meta($post->ID, \'_meta_description\', true) ?: wp_trim_words(strip_tags(get_the_content()), 30),
            "url" => get_permalink(),
            "datePublished" => get_the_date(\'c\'),
            "dateModified" => get_the_modified_date(\'c\'),
            "author" => array(
                "@type" => "Person",
                "name" => "Gabriele Balog",
                "url" => home_url(),
                "sameAs" => array(
                    "https://linkedin.com/in/gabrielebalog"
                )
            ),
            "publisher" => array(
                "@type" => "Organization",
                "name" => "Gabriele Balog Education",
                "logo" => array(
                    "@type" => "ImageObject",
                    "url" => get_template_directory_uri() . "/images/logo.png"
                )
            ),
            "mainEntityOfPage" => array(
                "@type" => "WebPage",
                "@id" => get_permalink()
            ),
            "inLanguage" => "it-IT"
        );
        
        // Add article section based on post type
        $post_type = get_post_type();
        switch($post_type) {
            case 'osservatorio':
                $schema['articleSection'] = 'Ricerca e Osservazione';
                $schema['@type'] = 'ScholarlyArticle';
                $schema['about'] = 'Brain Rot Research';
                break;
            case 'metodologie':
                $schema['articleSection'] = 'Metodologie Educative';
                $schema['about'] = 'Educational Methodologies';
                break;
            case 'applicazioni':
                $schema['articleSection'] = 'Applicazioni Pratiche';
                $schema['about'] = 'Practical Applications';
                break;
            case 'toolkit':
                $schema['articleSection'] = 'Strumenti Educativi';
                $schema['@type'] = 'TechArticle';
                $schema['about'] = 'Educational Tools';
                break;
            case 'movimento':
                $schema['articleSection'] = 'Movimento Educativo';
                $schema['about'] = 'Educational Movement';
                break;
        }
        
        // Add keywords if available
        $keywords = get_post_meta($post->ID, '_keywords', true);
        if ($keywords) {
            $schema['keywords'] = $keywords;
        }
        
        // Add featured image if available
        if (has_post_thumbnail()) {
            $thumbnail_id = get_post_thumbnail_id();
            $thumbnail_url = wp_get_attachment_image_url($thumbnail_id, 'large');
            $schema['image'] = array(
                "@type" => "ImageObject",
                "url" => $thumbnail_url,
                "width" => 1200,
                "height" => 630
            );
        }
        
        echo '<script type="application/ld+json">' . json_encode($schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . '</script>' . "\n";
    }
    
    /**
     * Educational Tool Schema for Toolkit posts
     */
    private function add_educational_tool_schema() {
        global $post;
        
        $schema = array(
            "@context" => "https://schema.org",
            "@type" => "SoftwareApplication",
            "name" => get_the_title(),
            "description" => get_post_meta($post->ID, '_meta_description', true),
            "url" => get_permalink(),
            "applicationCategory" => "EducationalApplication",
            "operatingSystem" => "Web Browser",
            "offers" => array(
                "@type" => "Offer",
                "price" => "0",
                "priceCurrency" => "EUR",
                "availability" => "https://schema.org/InStock"
            ),
            "author" => array(
                "@type" => "Person",
                "name" => "Gabriele Balog"
            ),
            "educationalUse" => "assessment",
            "educationalLevel" => "K-12",
            "typicalAgeRange" => get_post_meta($post->ID, '_age_range', true) ?: "6-18",
            "learningResourceType" => "interactive tool",
            "interactivityType" => "active"
        );
        
        echo '<script type="application/ld+json">' . json_encode($schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . '</script>' . "\n";
    }
    
    /**
     * Research Article Schema for Osservatorio posts
     */
    private function add_research_article_schema() {
        global $post;
        
        $schema = array(
            "@context" => "https://schema.org",
            "@type" => "ScholarlyArticle",
            "headline" => get_the_title(),
            "description" => get_post_meta($post->ID, '_meta_description', true),
            "url" => get_permalink(),
            "datePublished" => get_the_date('c'),
            "dateModified" => get_the_modified_date('c'),
            "author" => array(
                "@type" => "Person",
                "name" => "Gabriele Balog",
                "affiliation" => array(
                    "@type" => "Organization",
                    "name" => "Gabriele Balog Education"
                )
            ),
            "publisher" => array(
                "@type" => "Organization",
                "name" => "Gabriele Balog Education"
            ),
            "about" => "Brain Rot Digital",
            "abstract" => wp_trim_words(strip_tags(get_the_content()), 50),
            "inLanguage" => "it-IT"
        );
        
        // Add research-specific metadata
        $sample_size = get_post_meta($post->ID, '_sample_size', true);
        if ($sample_size) {
            $schema['studySubject'] = $sample_size;
        }
        
        $methodology = get_post_meta($post->ID, '_methodology', true);
        if ($methodology) {
            $schema['backstory'] = $methodology;
        }
        
        echo '<script type="application/ld+json">' . json_encode($schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . '</script>' . "\n";
    }
    
    /**
     * Breadcrumb Schema.org markup
     */
    private function add_breadcrumb_schema() {
        if (is_front_page()) return;
        
        $breadcrumbs = array(
            "@context" => "https://schema.org",
            "@type" => "BreadcrumbList",
            "itemListElement" => array()
        );
        
        // Home
        $breadcrumbs['itemListElement'][] = array(
            "@type" => "ListItem",
            "position" => 1,
            "name" => "Home",
            "item" => home_url()
        );
        
        $position = 2;
        
        // Post type archive
        if (is_singular()) {
            $post_type = get_post_type();
            $post_type_object = get_post_type_object($post_type);
            if ($post_type_object->public && $post_type !== 'post') {
                $breadcrumbs['itemListElement'][] = array(
                    "@type" => "ListItem",
                    "position" => $position++,
                    "name" => $post_type_object->labels->name,
                    "item" => get_post_type_archive_link($post_type)
                );
            }
            
            // Current post
            $breadcrumbs['itemListElement'][] = array(
                "@type" => "ListItem",
                "position" => $position,
                "name" => get_the_title(),
                "item" => get_permalink()
            );
        }
        
        echo '<script type="application/ld+json">' . json_encode($breadcrumbs, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . '</script>' . "\n";
    }
    
    /**
     * Add custom meta tags
     */
    public function add_meta_tags() {
        global $post;
        
        // Basic meta tags
        echo '<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">' . "\n";
        echo '<meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">' . "\n";
        
        if (is_singular()) {
            // Custom description
            $description = get_post_meta($post->ID, '_meta_description', true);
            if (!$description) {
                $description = wp_trim_words(strip_tags(get_the_content()), 30);
            }
            echo '<meta name="description" content="' . esc_attr($description) . '">' . "\n";
            
            // Keywords
            $keywords = get_post_meta($post->ID, '_keywords', true);
            if ($keywords) {
                echo '<meta name="keywords" content="' . esc_attr($keywords) . '">' . "\n";
            }
            
            // Article specific meta
            echo '<meta name="article:author" content="Gabriele Balog">' . "\n";
            echo '<meta name="article:published_time" content="' . get_the_date('c') . '">' . "\n";
            echo '<meta name="article:modified_time" content="' . get_the_modified_date('c') . '">' . "\n";
            
            // Educational content specific
            $target_audience = get_post_meta($post->ID, '_target_audience', true);
            if ($target_audience) {
                echo '<meta name="audience" content="' . esc_attr($target_audience) . '">' . "\n";
            }
            
            $difficulty_level = get_post_meta($post->ID, '_difficulty_level', true);
            if ($difficulty_level) {
                echo '<meta name="educational-level" content="' . esc_attr($difficulty_level) . '">' . "\n";
            }
        }
        
        // Site-wide meta
        echo '<meta name="application-name" content="Gabriele Balog Education">' . "\n";
        echo '<meta name="msapplication-TileColor" content="#2563eb">' . "\n";
        echo '<meta name="theme-color" content="#2563eb">' . "\n";
    }
    
    /**
     * Add Open Graph meta tags
     */
    public function add_open_graph_tags() {
        global $post;
        
        echo '<meta property="og:site_name" content="Gabriele Balog Education">' . "\n";
        echo '<meta property="og:locale" content="it_IT">' . "\n";
        echo '<meta property="og:type" content="' . (is_singular() ? 'article' : 'website') . '">' . "\n";
        
        if (is_singular()) {
            echo '<meta property="og:title" content="' . esc_attr(get_the_title()) . '">' . "\n";
            echo '<meta property="og:url" content="' . get_permalink() . '">' . "\n";
            
            $description = get_post_meta($post->ID, '_meta_description', true);
            if (!$description) {
                $description = wp_trim_words(strip_tags(get_the_content()), 30);
            }
            echo '<meta property="og:description" content="' . esc_attr($description) . '">' . "\n";
            
            // Featured image
            if (has_post_thumbnail()) {
                $thumbnail_url = wp_get_attachment_image_url(get_post_thumbnail_id(), 'large');
                echo '<meta property="og:image" content="' . $thumbnail_url . '">' . "\n";
                echo '<meta property="og:image:width" content="1200">' . "\n";
                echo '<meta property="og:image:height" content="630">' . "\n";
            }
            
            // Article specific
            echo '<meta property="article:author" content="Gabriele Balog">' . "\n";
            echo '<meta property="article:published_time" content="' . get_the_date('c') . '">' . "\n";
            echo '<meta property="article:modified_time" content="' . get_the_modified_date('c') . '">' . "\n";
            
            // Tags
            $tags = get_the_tags();
            if ($tags) {
                foreach ($tags as $tag) {
                    echo '<meta property="article:tag" content="' . esc_attr($tag->name) . '">' . "\n";
                }
            }
        } else {
            echo '<meta property="og:title" content="' . esc_attr(get_bloginfo('name')) . '">' . "\n";
            echo '<meta property="og:url" content="' . home_url() . '">' . "\n";
            echo '<meta property="og:description" content="' . esc_attr(get_bloginfo('description')) . '">' . "\n";
        }
    }
    
    /**
     * Add Twitter Card meta tags
     */
    public function add_twitter_card_tags() {
        global $post;
        
        echo '<meta name="twitter:card" content="summary_large_image">' . "\n";
        echo '<meta name="twitter:site" content="@gabrielebalog">' . "\n";
        echo '<meta name="twitter:creator" content="@gabrielebalog">' . "\n";
        
        if (is_singular()) {
            echo '<meta name="twitter:title" content="' . esc_attr(get_the_title()) . '">' . "\n";
            
            $description = get_post_meta($post->ID, '_meta_description', true);
            if (!$description) {
                $description = wp_trim_words(strip_tags(get_the_content()), 30);
            }
            echo '<meta name="twitter:description" content="' . esc_attr($description) . '">' . "\n";
            
            if (has_post_thumbnail()) {
                $thumbnail_url = wp_get_attachment_image_url(get_post_thumbnail_id(), 'large');
                echo '<meta name="twitter:image" content="' . $thumbnail_url . '">' . "\n";
            }
        } else {
            echo '<meta name="twitter:title" content="' . esc_attr(get_bloginfo('name')) . '">' . "\n";
            echo '<meta name="twitter:description" content="' . esc_attr(get_bloginfo('description')) . '">' . "\n";
        }
    }
    
    /**
     * Add canonical URL
     */
    public function add_canonical_url() {
        if (is_singular()) {
            echo '<link rel="canonical" href="' . get_permalink() . '">' . "\n";
        } elseif (is_home()) {
            echo '<link rel="canonical" href="' . home_url() . '">' . "\n";
        } elseif (is_post_type_archive()) {
            echo '<link rel="canonical" href="' . get_post_type_archive_link(get_post_type()) . '">' . "\n";
        }
    }
    
    /**
     * Customize document title
     */
    public function customize_title($title_parts) {
        global $post;
        
        if (is_singular()) {
            // Get custom title if available
            $custom_title = get_post_meta($post->ID, '_seo_title', true);
            if ($custom_title) {
                $title_parts['title'] = $custom_title;
            }
            
            // Add section identifier for different post types
            $post_type = get_post_type();
            switch($post_type) {
                case 'osservatorio':
                    $title_parts['site'] = 'Osservatorio Brain Rot - Gabriele Balog';
                    break;
                case 'metodologie':
                    $title_parts['site'] = 'Metodologie Educative - Gabriele Balog';
                    break;
                case 'applicazioni':
                    $title_parts['site'] = 'Applicazioni Pratiche - Gabriele Balog';
                    break;
                case 'toolkit':
                    $title_parts['site'] = 'Toolkit Educativo - Gabriele Balog';
                    break;
                case 'movimento':
                    $title_parts['site'] = 'Movimento Educativo - Gabriele Balog';
                    break;
                default:
                    $title_parts['site'] = 'Gabriele Balog Education';
            }
        }
        
        return $title_parts;
    }
    
    /**
     * Customize robots meta
     */
    public function customize_robots($robots) {
        // Noindex for certain pages
        if (is_search() && !have_posts()) {
            $robots['noindex'] = true;
        }
        
        if (is_404()) {
            $robots['noindex'] = true;
        }
        
        // Add custom robots directives
        $robots['max-snippet'] = -1;
        $robots['max-image-preview'] = 'large';
        $robots['max-video-preview'] = -1;
        
        return $robots;
    }
    
    /**
     * Generate custom sitemap
     */
    public function generate_custom_sitemap() {
        add_action('wp_loaded', function() {
            if (isset($_GET['sitemap']) && $_GET['sitemap'] === 'gabrielebalog') {
                $this->output_custom_sitemap();
            }
        });
    }
    
    /**
     * Output custom XML sitemap
     */
    private function output_custom_sitemap() {
        header('Content-Type: text/xml; charset=UTF-8');
        
        echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
        echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
        
        // Homepage
        echo '<url>' . "\n";
        echo '<loc>' . home_url() . '</loc>' . "\n";
        echo '<lastmod>' . date('c') . '</lastmod>' . "\n";
        echo '<changefreq>weekly</changefreq>' . "\n";
        echo '<priority>1.0</priority>' . "\n";
        echo '</url>' . "\n";
        
        // Post type archives
        $post_types = array('osservatorio', 'metodologie', 'applicazioni', 'toolkit', 'movimento');
        foreach ($post_types as $post_type) {
            $archive_link = get_post_type_archive_link($post_type);
            if ($archive_link) {
                echo '<url>' . "\n";
                echo '<loc>' . $archive_link . '</loc>' . "\n";
                echo '<lastmod>' . date('c') . '</lastmod>' . "\n";
                echo '<changefreq>weekly</changefreq>' . "\n";
                echo '<priority>0.8</priority>' . "\n";
                echo '</url>' . "\n";
            }
        }
        
        // Individual posts
        $posts = get_posts(array(
            'post_type' => $post_types,
            'post_status' => 'publish',
            'numberposts' => -1
        ));
        
        foreach ($posts as $post) {
            echo '<url>' . "\n";
            echo '<loc>' . get_permalink($post) . '</loc>' . "\n";
            echo '<lastmod>' . get_the_modified_date('c', $post) . '</lastmod>' . "\n";
            echo '<changefreq>monthly</changefreq>' . "\n";
            echo '<priority>0.7</priority>' . "\n";
            echo '</url>' . "\n";
        }
        
        echo '</urlset>' . "\n";
        exit;
    }
}

// Initialize SEO
new GabrieleBalogSEO();

/**
 * Additional SEO helper functions
 */

/**
 * Get SEO-optimized excerpt
 */
function gabrielebalog_get_seo_excerpt($length = 30) {
    global $post;
    
    $custom_excerpt = get_post_meta($post->ID, '_meta_description', true);
    if ($custom_excerpt) {
        return $custom_excerpt;
    }
    
    if (has_excerpt()) {
        return wp_trim_words(get_the_excerpt(), $length);
    }
    
    return wp_trim_words(strip_tags(get_the_content()), $length);
}

/**
 * Generate SEO-friendly URLs
 */
function gabrielebalog_optimize_permalinks() {
    // Custom rewrite rules for SEO-friendly URLs
    add_rewrite_rule(
        '^ricerca/([^/]+)/?$',
        'index.php?post_type=osservatorio&name=$matches[1]',
        'top'
    );
    
    add_rewrite_rule(
        '^metodologie/([^/]+)/?$',
        'index.php?post_type=metodologie&name=$matches[1]',
        'top'
    );
    
    add_rewrite_rule(
        '^strumenti/([^/]+)/?$',
        'index.php?post_type=toolkit&name=$matches[1]',
        'top'
    );
}
add_action('init', 'gabrielebalog_optimize_permalinks');

/**
 * Add hreflang tags for internationalization
 */
function gabrielebalog_add_hreflang() {
    if (is_singular()) {
        echo '<link rel="alternate" hreflang="it" href="' . get_permalink() . '">' . "\n";
        echo '<link rel="alternate" hreflang="x-default" href="' . get_permalink() . '">' . "\n";
    }
}
add_action('wp_head', 'gabrielebalog_add_hreflang');

/**
 * Optimize images for SEO
 */
function gabrielebalog_optimize_image_seo($attr, $attachment, $size) {
    if (empty($attr['alt'])) {
        $attr['alt'] = get_post_meta($attachment->ID, '_wp_attachment_image_alt', true);
        
        if (empty($attr['alt'])) {
            $attr['alt'] = sanitize_text_field($attachment->post_title);
        }
    }
    
    return $attr;
}
add_filter('wp_get_attachment_image_attributes', 'gabrielebalog_optimize_image_seo', 10, 3);

/**
 * Add FAQ schema for toolkit posts
 */
function gabrielebalog_add_faq_schema() {
    if (is_singular('toolkit')) {
        $faqs = get_post_meta(get_the_ID(), '_faq_items', true);
        if ($faqs && is_array($faqs)) {
            $faq_schema = array(
                "@context" => "https://schema.org",
                "@type" => "FAQPage",
                "mainEntity" => array()
            );
            
            foreach ($faqs as $faq) {
                $faq_schema['mainEntity'][] = array(
                    "@type" => "Question",
                    "name" => $faq['question'],
                    "acceptedAnswer" => array(
                        "@type" => "Answer",
                        "text" => $faq['answer']
                    )
                );
            }
            
            echo '<script type="application/ld+json">' . json_encode($faq_schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . '</script>' . "\n";
        }
    }
}
add_action('wp_head', 'gabrielebalog_add_faq_schema');
?>