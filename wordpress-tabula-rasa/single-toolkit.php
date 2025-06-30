<?php
/**
 * Single Toolkit Template
 * Individual Toolkit Article with AI Integration
 */

get_header(); ?>

<main class="main-content">
    <?php while (have_posts()) : the_post(); ?>
        <article class="single-toolkit">
            <div class="container">
                <!-- Article Header -->
                <header class="article-header section js-animate-on-scroll">
                    <div class="article-meta">
                        <span class="category-badge category-toolkit">🛠️ Toolkit</span>
                        <time datetime="<?php echo get_the_date('c'); ?>">
                            <?php echo get_the_date('j F Y'); ?>
                        </time>
                    </div>
                    
                    <h1 class="article-title"><?php the_title(); ?></h1>
                    
                    <?php if (has_excerpt()) : ?>
                        <div class="article-excerpt">
                            <?php the_excerpt(); ?>
                        </div>
                    <?php endif; ?>
                    
                    <!-- AI Tutors Available -->
                    <div class="ai-tutors-available">
                        <span class="tutors-label">🤖 AI Tutors Disponibili:</span>
                        <span class="tutor-badge">🌌 Cosmo</span>
                        <span class="tutor-badge">📚 Vera</span>
                    </div>
                </header>

                <!-- Featured Image -->
                <?php if (has_post_thumbnail()) : ?>
                    <div class="article-featured-image js-animate-on-scroll">
                        <?php the_post_thumbnail('large'); ?>
                    </div>
                <?php endif; ?>

                <!-- Article Content -->
                <div class="article-body">
                    <div class="content-wrapper">
                        <?php the_content(); ?>
                    </div>
                    
                    <!-- Interactive AI Section -->
                    <div class="ai-interaction-section section">
                        <div class="section-header">
                            <h2 class="section-title">🤖 Prova con i Nostri AI Tutors</h2>
                            <p class="section-subtitle">Cosmo e Vera ti guideranno nell'utilizzo di questo strumento</p>
                        </div>
                        
                        <div class="ai-tutors-demo grid grid-cols-2">
                            <!-- Cosmo Demo -->
                            <div class="tutor-demo card">
                                <div class="tutor-header">
                                    <span class="tutor-avatar">🌌</span>
                                    <h3>Cosmo</h3>
                                </div>
                                <div class="tutor-message">
                                    <p>"Questo strumento mi ricorda l'eleganza matematica dell'universo. Vuoi che ti mostri come utilizzarlo in modo cosmico?"</p>
                                </div>
                                <button class="btn btn-primary" onclick="initializeCosmoDemo()">🚀 Attiva Cosmo</button>
                            </div>
                            
                            <!-- Vera Demo -->
                            <div class="tutor-demo card">
                                <div class="tutor-header">
                                    <span class="tutor-avatar">📚</span>
                                    <h3>Vera</h3>
                                </div>
                                <div class="tutor-message">
                                    <p>"La precisione di questo strumento riflette l'importanza della chiarezza comunicativa. Posso guidarti attraverso un uso metodico?"</p>
                                </div>
                                <button class="btn btn-primary" onclick="initializeVeraDemo()">📖 Attiva Vera</button>
                            </div>
                        </div>
                        
                        <!-- AI Demo Area -->
                        <div id="ai-demo-area" class="ai-demo-area" style="display: none;">
                            <!-- AI tutors will populate this dynamically -->
                        </div>
                    </div>
                </div>

                <!-- Article Navigation -->
                <nav class="article-navigation section">
                    <div class="nav-links">
                        <?php
                        $prev_post = get_previous_post();
                        $next_post = get_next_post();
                        ?>
                        
                        <?php if ($prev_post) : ?>
                            <div class="nav-previous">
                                <a href="<?php echo get_permalink($prev_post); ?>" class="nav-link">
                                    <span class="nav-direction">← Precedente</span>
                                    <span class="nav-title"><?php echo get_the_title($prev_post); ?></span>
                                </a>
                            </div>
                        <?php endif; ?>
                        
                        <?php if ($next_post) : ?>
                            <div class="nav-next">
                                <a href="<?php echo get_permalink($next_post); ?>" class="nav-link">
                                    <span class="nav-direction">Successivo →</span>
                                    <span class="nav-title"><?php echo get_the_title($next_post); ?></span>
                                </a>
                            </div>
                        <?php endif; ?>
                    </div>
                    
                    <div class="back-to-toolkit">
                        <a href="<?php echo get_post_type_archive_link('toolkit'); ?>" class="btn btn-outline">
                            🤖 Torna al Toolkit AI
                        </a>
                    </div>
                </nav>

                <!-- Related Tools -->
                <?php
                $related_posts = get_posts(array(
                    'post_type' => 'toolkit',
                    'posts_per_page' => 3,
                    'exclude' => array(get_the_ID()),
                    'orderby' => 'rand'
                ));
                
                if ($related_posts) :
                ?>
                <section class="related-tools section">
                    <div class="section-header">
                        <h2 class="section-title">Altri Strumenti</h2>
                        <p class="section-subtitle">Esplora altri strumenti del nostro toolkit educativo</p>
                    </div>
                    
                    <div class="related-tools-grid grid grid-cols-3">
                        <?php foreach ($related_posts as $post) : setup_postdata($post); ?>
                            <div class="tool-card card hover-lift">
                                <?php if (has_post_thumbnail()) : ?>
                                    <div class="tool-thumbnail">
                                        <a href="<?php the_permalink(); ?>">
                                            <?php the_post_thumbnail('medium'); ?>
                                        </a>
                                    </div>
                                <?php endif; ?>
                                
                                <div class="tool-content">
                                    <h3><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
                                    <p><?php echo wp_trim_words(get_the_excerpt(), 15); ?></p>
                                    <a href="<?php the_permalink(); ?>" class="btn btn-outline">Esplora →</a>
                                </div>
                            </div>
                        <?php endforeach; wp_reset_postdata(); ?>
                    </div>
                </section>
                <?php endif; ?>
            </div>
        </article>
    <?php endwhile; ?>
</main>

<script>
// AI Tutors Demo Functions
function initializeCosmoDemo() {
    const demoArea = document.getElementById('ai-demo-area');
    demoArea.style.display = 'block';
    demoArea.innerHTML = `
        <div class="ai-demo-active">
            <div class="tutor-conversation">
                <div class="tutor-message">
                    <span class="tutor-avatar">🌌</span>
                    <div class="message-content">
                        <p><strong>Cosmo:</strong> "Perfetto! Questo strumento mi ricorda le leggi fondamentali che governano l'universo. Osserva come ogni elemento si connette matematicamente..."</p>
                        <p>"Iniziamo con una prospettiva cosmica. Sai che la matematica che usi qui è la stessa che descrive il movimento delle galassie?"</p>
                    </div>
                </div>
                <div class="demo-actions">
                    <button class="btn btn-secondary" onclick="showCosmoExample()">🔢 Mostra Esempio</button>
                    <button class="btn btn-outline" onclick="hideDemoArea()">✕ Chiudi</button>
                </div>
            </div>
        </div>
    `;
}

function initializeVeraDemo() {
    const demoArea = document.getElementById('ai-demo-area');
    demoArea.style.display = 'block';
    demoArea.innerHTML = `
        <div class="ai-demo-active">
            <div class="tutor-conversation">
                <div class="tutor-message">
                    <span class="tutor-avatar">📚</span>
                    <div class="message-content">
                        <p><strong>Vera:</strong> "Eccellente scelta! Questo strumento rappresenta l'evoluzione del pensiero critico applicato all'educazione."</p>
                        <p>"Analizziamo insieme come la precisione linguistica può trasformare l'apprendimento. Ogni parola ha un peso specifico..."</p>
                    </div>
                </div>
                <div class="demo-actions">
                    <button class="btn btn-secondary" onclick="showVeraExample()">📝 Mostra Esempio</button>
                    <button class="btn btn-outline" onclick="hideDemoArea()">✕ Chiudi</button>
                </div>
            </div>
        </div>
    `;
}

function hideDemoArea() {
    document.getElementById('ai-demo-area').style.display = 'none';
}

function showCosmoExample() {
    // Add Cosmo-specific example logic here
    alert('🌌 Cosmo ti mostrerà un esempio matematico cosmico!');
}

function showVeraExample() {
    // Add Vera-specific example logic here
    alert('📚 Vera ti mostrerà un esempio di precisione linguistica!');
}
</script>

<?php get_footer(); ?>