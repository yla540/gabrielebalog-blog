<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    
    <!-- SEO Meta Tags -->
    <meta name="description" content="<?php bloginfo('description'); ?>">
    <meta name="author" content="Gabriele Balog">
    <meta name="robots" content="index, follow">
    
    <!-- Open Graph Meta Tags -->
    <meta property="og:site_name" content="<?php bloginfo('name'); ?>">
    <meta property="og:locale" content="it_IT">
    
    <!-- Schema.org Structured Data -->
    <script type="application/ld+json">
    {
        "@context": "https://schema.org",
        "@type": "Website",
        "name": "<?php bloginfo('name'); ?>",
        "url": "<?php echo home_url(); ?>",
        "description": "<?php bloginfo('description'); ?>",
        "author": {
            "@type": "Person",
            "name": "Gabriele Balog",
            "url": "<?php echo home_url(); ?>",
            "jobTitle": "Esperto in Educazione Digitale",
            "worksFor": {
                "@type": "Organization",
                "name": "Gabriele Balog Education"
            }
        },
        "publisher": {
            "@type": "Organization",
            "name": "Gabriele Balog Education",
            "logo": {
                "@type": "ImageObject",
                "url": "<?php echo get_template_directory_uri(); ?>/images/logo.png"
            }
        }
    }
    </script>
    
    <!-- Favicon -->
    <link rel="icon" type="image/x-icon" href="<?php echo get_template_directory_uri(); ?>/favicon.ico">
    <link rel="apple-touch-icon" href="<?php echo get_template_directory_uri(); ?>/images/apple-touch-icon.png">
    
    <!-- Preconnect for Performance -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    
    <?php wp_head(); ?>
    
    <!-- Inline Critical CSS for immediate styling -->
    <style>
        /* Critical above-the-fold styles */
        body { margin: 0; background: #0a0a0a; color: #ffffff; }
        .site-header { background: rgba(10, 10, 10, 0.9); backdrop-filter: blur(20px); }
        .mobile-menu-toggle { display: none; }
        @media (max-width: 768px) {
            .main-navigation ul { display: none; }
            .mobile-menu-toggle { display: block; }
        }
    </style>
    
    <!-- Additional Performance Optimizations -->
    <link rel="dns-prefetch" href="//fonts.googleapis.com">
    <link rel="dns-prefetch" href="//www.google-analytics.com">
    
    <!-- Theme Color for Mobile Chrome -->
    <meta name="theme-color" content="#0a0a0a">
    <meta name="msapplication-navbutton-color" content="#0a0a0a">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
</head>

<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<div id="page" class="site">
    <!-- Skip to Content (Accessibility) -->
    <a class="skip-link screen-reader-text" href="#main">Vai al contenuto principale</a>
    
    <!-- Header - Modern Glass Design -->
    <header class="site-header js-scroll-header" role="banner">
        <div class="container">
            <div class="header-content">
                <!-- Logo/Site Title -->
                <div class="site-branding">
                    <?php if (has_custom_logo()) : ?>
                        <?php the_custom_logo(); ?>
                    <?php else : ?>
                        <h1 class="site-title">
                            <a href="<?php echo esc_url(home_url('/')); ?>" rel="home" class="site-logo">
                                <?php bloginfo('name'); ?>
                            </a>
                        </h1>
                        <?php if (get_bloginfo('description')) : ?>
                            <p class="site-description"><?php bloginfo('description'); ?></p>
                        <?php endif; ?>
                    <?php endif; ?>
                </div>

                <!-- Main Navigation -->
                <nav class="main-navigation" role="navigation" aria-label="Menu principale">
                    <?php
                    wp_nav_menu(array(
                        'theme_location' => 'header-menu',
                        'menu_class' => 'nav-menu',
                        'container' => false,
                        'fallback_cb' => function() {
                            echo '<ul class="nav-menu">';
                            echo '<li><a href="' . home_url() . '">Home</a></li>';
                            echo '<li><a href="' . get_post_type_archive_link('osservatorio') . '">Osservatorio</a></li>';
                            echo '<li><a href="' . get_post_type_archive_link('metodologie') . '">Metodologie</a></li>';
                            echo '<li><a href="' . get_post_type_archive_link('applicazioni') . '">Applicazioni</a></li>';
                            echo '<li><a href="' . get_post_type_archive_link('toolkit') . '">Toolkit</a></li>';
                            echo '<li><a href="' . get_post_type_archive_link('movimento') . '">Movimento</a></li>';
                            echo '<li><a href="/contatti">Contatti</a></li>';
                            echo '</ul>';
                        }
                    ));
                    ?>
                    
                    <!-- Mobile Menu Toggle - Dissolving Hamburger -->
                    <button class="mobile-menu-toggle js-mobile-menu-toggle" 
                            aria-controls="primary-menu" 
                            aria-expanded="false"
                            aria-label="Toggle navigation menu">
                        <span class="hamburger-line"></span>
                        <span class="hamburger-line"></span>
                        <span class="hamburger-line"></span>
                        <span class="screen-reader-text">Menu</span>
                    </button>
                </nav>

                <!-- Search Bar (Optional) -->
                <div class="header-search">
                    <form role="search" method="get" class="search-form" action="<?php echo home_url('/'); ?>">
                        <label class="screen-reader-text" for="search-field">Cerca articoli</label>
                        <input type="search" 
                               id="search-field" 
                               class="search-field" 
                               placeholder="Cerca ricerche, metodologie..." 
                               value="<?php echo get_search_query(); ?>" 
                               name="s" />
                        <button type="submit" class="search-submit">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                <path d="M21 21L16.514 16.506L21 21ZM19 10.5C19 15.194 15.194 19 10.5 19C5.806 19 2 15.194 2 10.5C2 5.806 5.806 2 10.5 2C15.194 2 19 5.806 19 10.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            <span class="screen-reader-text">Cerca</span>
                        </button>
                    </form>
                </div>

                <!-- Header CTA - Modern Design -->
                <div class="header-cta">
                    <a href="/toolkit" class="btn btn-primary">🎮 Toolkit</a>
                </div>
            </div>
        </div>
        
        <!-- Mobile Navigation Overlay - Full Screen Experience -->
        <div class="mobile-nav-overlay" id="mobile-nav-overlay">
            <div class="mobile-nav-content">
                <div class="mobile-nav-header">
                    <span class="mobile-nav-title">Menu Navigazione</span>
                    <button class="mobile-nav-close js-mobile-menu-close" aria-label="Close navigation menu">&times;</button>
                </div>
                <?php
                wp_nav_menu(array(
                    'theme_location' => 'header-menu',
                    'menu_class' => 'mobile-nav-menu',
                    'container' => false,
                    'fallback_cb' => function() {
                        echo '<ul class="mobile-nav-menu">';
                        echo '<li><a href="' . home_url() . '">🏠 Home</a></li>';
                        echo '<li><a href="' . get_post_type_archive_link('osservatorio') . '">🔬 Osservatorio</a></li>';
                        echo '<li><a href="' . get_post_type_archive_link('metodologie') . '">📚 Metodologie</a></li>';
                        echo '<li><a href="' . get_post_type_archive_link('applicazioni') . '">💻 Applicazioni</a></li>';
                        echo '<li><a href="' . get_post_type_archive_link('toolkit') . '">🤖 Toolkit AI - Cosmo & Vera</a></li>';
                        echo '<li><a href="' . get_post_type_archive_link('movimento') . '">🚀 Movimento</a></li>';
                        echo '<li><a href="/contatti">📧 Contatti</a></li>';
                        echo '</ul>';
                    }
                ));
                ?>
                
                <!-- Mobile Search -->
                <div class="mobile-search">
                    <form role="search" method="get" action="<?php echo home_url('/'); ?>">
                        <input type="search" 
                               placeholder="Cerca nel blog..." 
                               value="<?php echo get_search_query(); ?>" 
                               name="s" />
                        <button type="submit">Cerca</button>
                    </form>
                </div>
                
                <!-- Mobile CTA - Modern Buttons -->
                <div class="mobile-cta">
                    <a href="/toolkit" class="btn btn-primary">🎮 Prova i Giochi Educativi</a>
                    <a href="/newsletter" class="btn btn-secondary">📧 Iscriviti alla Newsletter</a>
                    <a href="/contatti" class="btn btn-outline">💬 Contatti Diretti</a>
                </div>
            </div>
        </div>
    </header>

    <!-- Breadcrumb Navigation -->
    <?php if (!is_front_page()) : ?>
        <nav class="breadcrumb-navigation" aria-label="Breadcrumb">
            <div class="container">
                <ol class="breadcrumb">
                    <li><a href="<?php echo home_url(); ?>">Home</a></li>
                    
                    <?php if (is_single()) : ?>
                        <?php
                        $post_type = get_post_type();
                        $post_type_object = get_post_type_object($post_type);
                        ?>
                        <li><a href="<?php echo get_post_type_archive_link($post_type); ?>"><?php echo $post_type_object->labels->name; ?></a></li>
                        <li aria-current="page"><?php the_title(); ?></li>
                        
                    <?php elseif (is_post_type_archive()) : ?>
                        <li aria-current="page"><?php echo get_post_type_object(get_post_type())->labels->name; ?></li>
                        
                    <?php elseif (is_category()) : ?>
                        <li><a href="/blog">Blog</a></li>
                        <li aria-current="page"><?php single_cat_title(); ?></li>
                        
                    <?php elseif (is_tag()) : ?>
                        <li><a href="/blog">Blog</a></li>
                        <li aria-current="page">Tag: <?php single_tag_title(); ?></li>
                        
                    <?php elseif (is_search()) : ?>
                        <li aria-current="page">Risultati per: "<?php echo get_search_query(); ?>"</li>
                        
                    <?php elseif (is_404()) : ?>
                        <li aria-current="page">Pagina non trovata</li>
                        
                    <?php else : ?>
                        <li aria-current="page"><?php the_title(); ?></li>
                    <?php endif; ?>
                </ol>
            </div>
        </nav>
    <?php endif; ?>

    <!-- Main Content Area -->
    <div id="content" class="site-content">
        <main id="main" class="site-main" role="main">