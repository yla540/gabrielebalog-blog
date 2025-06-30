<?php
/**
 * TARES AI-First Educational Platform - Main Template
 * Revolutionary AI Gateway Experience with WordPress fallback
 * Tactical Adaptive Reasoning and Educational Support
 */

// Check if TARES Gateway mode is enabled
$tares_gateway_enabled = get_option('tares_gateway_enabled', true);
$user_agent = $_SERVER['HTTP_USER_AGENT'] ?? '';
$is_bot = preg_match('/bot|crawler|spider|crawling/i', $user_agent);

// Redirect to TARES Gateway for human users (not bots for SEO)
if ($tares_gateway_enabled && !$is_bot && !is_admin() && !is_user_logged_in()) {
    $gateway_path = get_template_directory() . '/tares-gateway.html';
    if (file_exists($gateway_path)) {
        $gateway_url = get_template_directory_uri() . '/tares-gateway.html';
        wp_redirect($gateway_url);
        exit;
    }
}

get_header(); 

// Add TARES notification for traditional users
if ($tares_gateway_enabled) {
    echo '<div style="background: linear-gradient(135deg, #0a0a0a, #1a1a1a); color: #00ff88; padding: 15px; text-align: center; border-bottom: 1px solid #00ff88;">';
    echo '<p>🚀 <strong>New!</strong> Experience our revolutionary <a href="' . get_template_directory_uri() . '/tares-gateway.html" style="color: #00ff88; text-decoration: underline;">TARES AI Gateway</a> - The future of AI-first education!</p>';
    echo '</div>';
}
?>

<main class="main-content">
    <?php if (is_home() && !is_paged()) : ?>
        <!-- Hero Section -->
        <section class="hero-section">
            <div class="container">
                <div class="hero-content">
                    <h1 class="fade-in">Combattere il Brain Rot con Scienza ed Educazione</h1>
                    <p class="fade-in">Gabriele Balog - Esperto in educazione digitale e neuroscienze cognitive. Metodologie scientifiche, strumenti interattivi e soluzioni concrete per genitori, insegnanti e professionisti dell'educazione.</p>
                    <div class="hero-cta fade-in">
                        <a href="#sezioni-blog" class="btn-section">Esplora le Metodologie</a>
                        <a href="/toolkit" class="btn-section btn-secondary">Prova gli Strumenti</a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Blog Sections Overview -->
        <section class="blog-sections" id="sezioni-blog">
            <div class="container">
                <div class="section-intro fade-in">
                    <h2>Le 5 Aree di Competenza</h2>
                    <p>Un approccio scientifico e sistematico per comprendere e affrontare il fenomeno del brain rot attraverso osservazione, metodologie validate e strumenti pratici.</p>
                </div>

                <div class="sections-grid">
                    <!-- Osservatorio -->
                    <div class="section-card fade-in">
                        <div class="section-icon">🔬</div>
                        <h3>L'Osservatorio</h3>
                        <p>Analisi scientifiche del fenomeno brain rot: ricerche, dati, osservazioni cliniche e trend emergenti nel panorama educativo digitale.</p>
                        <?php
                        $osservatorio_count = wp_count_posts('osservatorio')->publish;
                        ?>
                        <div class="section-stats"><?php echo $osservatorio_count; ?> studi pubblicati</div>
                        <a href="<?php echo get_post_type_archive_link('osservatorio'); ?>" class="btn-section">Leggi le Ricerche</a>
                    </div>

                    <!-- Metodologie -->
                    <div class="section-card fade-in">
                        <div class="section-icon">📚</div>
                        <h3>Metodologie</h3>
                        <p>Approcci pedagogici validati, tecniche didattiche innovative e framework teorici per l'educazione cognitiva moderna.</p>
                        <?php
                        $metodologie_count = wp_count_posts('metodologie')->publish;
                        ?>
                        <div class="section-stats"><?php echo $metodologie_count; ?> metodologie testate</div>
                        <a href="<?php echo get_post_type_archive_link('metodologie'); ?>" class="btn-section">Scopri i Metodi</a>
                    </div>

                    <!-- Applicazioni -->
                    <div class="section-card fade-in">
                        <div class="section-icon">💻</div>
                        <h3>Applicazioni</h3>
                        <p>Case study reali, implementazioni pratiche e risultati misurabili dell'applicazione delle metodologie in contesti educativi.</p>
                        <?php
                        $applicazioni_count = wp_count_posts('applicazioni')->publish;
                        ?>
                        <div class="section-stats"><?php echo $applicazioni_count; ?> casi documentati</div>
                        <a href="<?php echo get_post_type_archive_link('applicazioni'); ?>" class="btn-section">Vedi i Risultati</a>
                    </div>

                    <!-- Toolkit Interattivo -->
                    <div class="section-card fade-in toolkit-highlight">
                        <div class="section-icon">🎮</div>
                        <h3>Toolkit Interattivo</h3>
                        <p>Strumenti diagnostici, giochi educativi per matematica e ortografia, risorse scaricabili e sistemi di monitoraggio cognitivo.</p>
                        <?php
                        $toolkit_count = wp_count_posts('toolkit')->publish;
                        ?>
                        <div class="section-stats"><?php echo $toolkit_count; ?> strumenti disponibili</div>
                        <div class="toolkit-features">
                            <span class="feature-tag">🧮 Giochi Matematica</span>
                            <span class="feature-tag">✏️ Esercizi Ortografia</span>
                            <span class="feature-tag">📊 Analisi Progressi</span>
                        </div>
                        <a href="<?php echo get_post_type_archive_link('toolkit'); ?>" class="btn-section">Prova i Giochi</a>
                    </div>

                    <!-- Movimento -->
                    <div class="section-card fade-in">
                        <div class="section-icon">🚀</div>
                        <h3>Movimento</h3>
                        <p>Community di educatori, eventi formativi, speaking opportunities e la crescita del movimento anti-brain rot in Italia.</p>
                        <?php
                        $movimento_count = wp_count_posts('movimento')->publish;
                        ?>
                        <div class="section-stats"><?php echo $movimento_count; ?> iniziative attive</div>
                        <a href="<?php echo get_post_type_archive_link('movimento'); ?>" class="btn-section">Unisciti al Movimento</a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Featured Articles Preview -->
        <section class="featured-articles">
            <div class="container">
                <h2 class="fade-in">Articoli in Evidenza</h2>
                <div class="articles-grid">
                    <?php
                    // Get featured articles from all post types
                    $featured_query = new WP_Query(array(
                        'post_type' => array('osservatorio', 'metodologie', 'applicazioni', 'toolkit', 'movimento'),
                        'posts_per_page' => 6,
                        'meta_query' => array(
                            array(
                                'key' => '_featured',
                                'value' => '1',
                                'compare' => '='
                            )
                        )
                    ));

                    if ($featured_query->have_posts()) :
                        while ($featured_query->have_posts()) : $featured_query->the_post();
                    ?>
                        <article class="article-card js-animate-on-scroll hover-lift">
                            <?php if (has_post_thumbnail()) : ?>
                                <div class="article-thumbnail">
                                    <a href="<?php the_permalink(); ?>">
                                        <?php the_post_thumbnail('medium'); ?>
                                    </a>
                                </div>
                            <?php endif; ?>
                            
                            <div class="article-content">
                                <div class="article-meta">
                                    <span class="category-badge category-<?php echo get_post_type(); ?>">
                                        <?php echo get_post_type_object(get_post_type())->labels->singular_name; ?>
                                    </span>
                                    <time datetime="<?php echo get_the_date('c'); ?>">
                                        <?php echo get_the_date('j F Y'); ?>
                                    </time>
                                </div>
                                
                                <h3 class="article-title">
                                    <a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
                                </h3>
                                
                                <div class="article-excerpt">
                                    <?php echo wp_trim_words(get_the_excerpt(), 20); ?>
                                </div>
                                
                                <div class="article-stats">
                                    <span>⏱️ <?php echo get_post_meta(get_the_ID(), '_reading_time', true) ?: '5 min'; ?></span>
                                    <span>👁️ <?php echo get_post_meta(get_the_ID(), '_view_count', true) ?: '0'; ?> visualizzazioni</span>
                                </div>
                            </div>
                        </article>
                    <?php
                        endwhile;
                        wp_reset_postdata();
                    endif;
                    ?>
                </div>
            </div>
        </section>

        <!-- Newsletter Signup -->
        <section class="newsletter-section">
            <div class="container">
                <div class="newsletter-content fade-in">
                    <h2>Rimani Aggiornato</h2>
                    <p>Ricevi settimanalmente insights esclusivi, nuove ricerche e strumenti educativi direttamente nella tua inbox.</p>
                    
                    <form class="newsletter-form" action="#" method="post">
                        <div class="form-group">
                            <input type="email" name="email" placeholder="La tua email professionale" required>
                            <input type="text" name="name" placeholder="Nome e Cognome" required>
                        </div>
                        <div class="form-group">
                            <select name="role" required>
                                <option value="">Seleziona il tuo ruolo</option>
                                <option value="genitore">Genitore</option>
                                <option value="insegnante">Insegnante</option>
                                <option value="psicologo">Psicologo/Pedagogo</option>
                                <option value="ricercatore">Ricercatore</option>
                                <option value="dirigente">Dirigente Scolastico</option>
                                <option value="altro">Altro</option>
                            </select>
                            <button type="submit" class="btn-section">Iscriviti Gratuitamente</button>
                        </div>
                        <p class="privacy-note">
                            ✅ Contenuti esclusivi ogni settimana<br>
                            ✅ Accesso prioritario a nuovi strumenti<br>
                            ✅ Nessun spam, cancellazione facile
                        </p>
                    </form>
                </div>
            </div>
        </section>

    <?php else : ?>
        <!-- Blog Archive -->
        <section class="blog-archive">
            <div class="container">
                <div class="archive-header fade-in">
                    <h1>
                        <?php
                        if (is_category()) {
                            echo 'Categoria: ' . single_cat_title('', false);
                        } elseif (is_tag()) {
                            echo 'Tag: ' . single_tag_title('', false);
                        } elseif (is_author()) {
                            echo 'Autore: ' . get_the_author();
                        } elseif (is_search()) {
                            echo 'Risultati per: ' . get_search_query();
                        } else {
                            echo 'Tutti gli Articoli';
                        }
                        ?>
                    </h1>
                    
                    <?php if (is_search()) : ?>
                        <p>Trovati <?php echo $wp_query->found_posts; ?> risultati</p>
                    <?php endif; ?>
                </div>

                <div class="articles-archive">
                    <?php if (have_posts()) : ?>
                        <div class="articles-grid">
                            <?php while (have_posts()) : the_post(); ?>
                                <article class="article-card js-animate-on-scroll hover-lift">
                                    <?php if (has_post_thumbnail()) : ?>
                                        <div class="article-thumbnail">
                                            <a href="<?php the_permalink(); ?>">
                                                <?php the_post_thumbnail('medium'); ?>
                                            </a>
                                        </div>
                                    <?php endif; ?>
                                    
                                    <div class="article-content">
                                        <div class="article-meta">
                                            <span class="category-badge category-<?php echo get_post_type(); ?>">
                                                <?php echo get_post_type_object(get_post_type())->labels->singular_name; ?>
                                            </span>
                                            <time datetime="<?php echo get_the_date('c'); ?>">
                                                <?php echo get_the_date('j F Y'); ?>
                                            </time>
                                        </div>
                                        
                                        <h2 class="article-title">
                                            <a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
                                        </h2>
                                        
                                        <div class="article-excerpt">
                                            <?php the_excerpt(); ?>
                                        </div>
                                        
                                        <a href="<?php the_permalink(); ?>" class="read-more">Leggi l'articolo completo →</a>
                                    </div>
                                </article>
                            <?php endwhile; ?>
                        </div>

                        <!-- Pagination -->
                        <div class="pagination-wrapper">
                            <?php
                            echo paginate_links(array(
                                'prev_text' => '← Precedenti',
                                'next_text' => 'Successivi →',
                                'mid_size' => 2
                            ));
                            ?>
                        </div>

                    <?php else : ?>
                        <div class="no-posts fade-in">
                            <h2>Nessun articolo trovato</h2>
                            <p>Prova a cercare con termini diversi o esplora le nostre sezioni principali.</p>
                            <a href="/" class="btn-section">Torna alla Homepage</a>
                        </div>
                    <?php endif; ?>
                </div>
            </div>
        </section>
    <?php endif; ?>
</main>

<?php get_footer(); ?>