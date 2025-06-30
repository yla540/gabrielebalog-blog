<?php
/**
 * Archive Template - Toolkit AI Page
 * Display Cosmo & Vera AI Tutors + Educational Games
 */

get_header(); ?>

<main class="main-content">
    <div class="container">
        <!-- Toolkit Hero Section -->
        <section class="toolkit-hero section">
            <div class="section-header js-animate-on-scroll">
                <h1 class="section-title">🤖 Toolkit AI - Cosmo & Vera</h1>
                <p class="section-subtitle">Assistenti AI per matematica e italiano. Combatti il brain rot con giochi educativi intelligenti e personalizzati.</p>
            </div>
            
            <!-- AI Tutors Introduction -->
            <div class="ai-tutors-intro grid grid-cols-2 js-animate-on-scroll">
                <div class="tutor-card card hover-lift">
                    <div class="tutor-avatar">🌌</div>
                    <h3>Cosmo</h3>
                    <p><strong>Specialità:</strong> Matematica Cosmica</p>
                    <p>"Ogni numero racconta una storia cosmica... La matematica è la lingua dell'universo"</p>
                    <div class="tutor-features">
                        <span class="tag">🧮 Aritmetica</span>
                        <span class="tag">📐 Geometria</span>
                        <span class="tag">🌟 Wonder Starvation Therapy</span>
                    </div>
                </div>
                
                <div class="tutor-card card hover-lift">
                    <div class="tutor-avatar">📚</div>
                    <h3>Vera</h3>
                    <p><strong>Specialità:</strong> Linguaggio Preciso</p>
                    <p>"La verità emerge dalla precisione delle parole... Il linguaggio è evoluzione del pensiero"</p>
                    <div class="tutor-features">
                        <span class="tag">✏️ Ortografia</span>
                        <span class="tag">📖 Comprensione</span>
                        <span class="tag">🛡️ Anti-Disinformazione</span>
                    </div>
                </div>
            </div>
        </section>

        <!-- Interactive Games Section -->
        <section class="interactive-games section">
            <div class="section-header js-animate-on-scroll">
                <h2 class="section-title">Giochi Educativi Interattivi</h2>
                <p class="section-subtitle">Allenamento cognitivo guidato dai nostri AI tutors</p>
            </div>

            <div class="games-grid grid grid-cols-2">
                <!-- Cosmo's Math Game -->
                <div class="game-card js-animate-on-scroll hover-lift" id="cosmo-math-game">
                    <div class="game-header">
                        <div class="game-icon">🌌</div>
                        <h3>Matematica Cosmica con Cosmo</h3>
                        <p class="game-description">Risolvi operazioni matematiche mentre Cosmo ti racconta i segreti dell'universo</p>
                    </div>
                    
                    <div class="game-content">
                        <!-- Math Game Interface -->
                        <div class="educational-game math-game" data-tutor="cosmo">
                            <div class="tutor-message">
                                <span class="tutor-avatar">🌌</span>
                                <div class="message-content">
                                    <p>Ciao! Sono Cosmo. Risolviamo insieme questa operazione matematica!</p>
                                </div>
                            </div>
                            
                            <div class="math-problem" id="math-problem">
                                <!-- JavaScript will populate this -->
                            </div>
                            
                            <div class="number-buttons" id="number-buttons">
                                <!-- JavaScript will create buttons -->
                            </div>
                            
                            <div class="game-progress">
                                <div class="score-display">Punteggio: <span id="math-score">0</span></div>
                                <div class="progress-bar">
                                    <div class="progress-fill" id="math-progress"></div>
                                </div>
                            </div>
                        </div>
                        
                        <button class="btn btn-primary start-game" data-game="math">🚀 Inizia con Cosmo</button>
                    </div>
                </div>

                <!-- Vera's Language Game -->
                <div class="game-card js-animate-on-scroll hover-lift" id="vera-language-game">
                    <div class="game-header">
                        <div class="game-icon">📚</div>
                        <h3>Linguaggio Preciso con Vera</h3>
                        <p class="game-description">Migliora ortografia e comprensione con l'aiuto di Vera</p>
                    </div>
                    
                    <div class="game-content">
                        <!-- Language Game Interface -->
                        <div class="educational-game spelling-game" data-tutor="vera">
                            <div class="tutor-message">
                                <span class="tutor-avatar">📚</span>
                                <div class="message-content">
                                    <p>Benvenuto! Sono Vera. Alleniamo insieme la precisione linguistica!</p>
                                </div>
                            </div>
                            
                            <div class="word-challenge" id="word-challenge">
                                <!-- JavaScript will populate this -->
                            </div>
                            
                            <div class="word-builder" id="word-builder">
                                <!-- JavaScript will create letter slots -->
                            </div>
                            
                            <div class="letter-options" id="letter-options">
                                <!-- JavaScript will create letter buttons -->
                            </div>
                            
                            <div class="game-progress">
                                <div class="score-display">Punteggio: <span id="language-score">0</span></div>
                                <div class="progress-bar">
                                    <div class="progress-fill" id="language-progress"></div>
                                </div>
                            </div>
                        </div>
                        
                        <button class="btn btn-primary start-game" data-game="language">📖 Inizia con Vera</button>
                    </div>
                </div>
            </div>
        </section>

        <!-- Available Toolkit Articles -->
        <?php if (have_posts()) : ?>
        <section class="toolkit-articles section">
            <div class="section-header js-animate-on-scroll">
                <h2 class="section-title">Strumenti e Risorse</h2>
                <p class="section-subtitle">Guide, test diagnostici e risorse scaricabili</p>
            </div>

            <div class="articles-grid">
                <?php while (have_posts()) : the_post(); ?>
                    <article class="article-card js-animate-on-scroll hover-lift">
                        <?php if (has_post_thumbnail()) : ?>
                            <div class="article-featured-image">
                                <a href="<?php the_permalink(); ?>">
                                    <?php the_post_thumbnail('medium'); ?>
                                </a>
                            </div>
                        <?php endif; ?>
                        
                        <div class="article-content">
                            <div class="article-meta">
                                <span class="category-badge category-toolkit">🛠️ Toolkit</span>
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
                            
                            <a href="<?php the_permalink(); ?>" class="btn btn-outline article-read-more">Scopri lo Strumento →</a>
                        </div>
                    </article>
                <?php endwhile; ?>
            </div>
        </section>
        <?php endif; ?>

        <!-- CTA Section -->
        <section class="toolkit-cta section">
            <div class="newsletter-content glass-card js-animate-on-scroll">
                <div class="newsletter-header">
                    <h2 class="section-title">Vuoi AI Tutors Personalizzati?</h2>
                    <p class="section-subtitle">Cosmo e Vera possono adattarsi al livello e alle esigenze specifiche dei tuoi studenti</p>
                </div>
                
                <div class="cta-buttons">
                    <a href="/contatti" class="btn btn-primary">🤝 Consulenza Personalizzata</a>
                    <a href="/movimento" class="btn btn-secondary">🚀 Unisciti al Movimento</a>
                </div>
            </div>
        </section>
    </div>
</main>

<!-- Include AI Tutors Initialization -->
<script>
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Cosmo & Vera AI Tutors
    if (typeof AuthenticSaganTelmoTutors !== 'undefined') {
        const cosmoGame = new AuthenticSaganTelmoTutors('#cosmo-math-game', 'mathematics');
        const veraGame = new AuthenticSaganTelmoTutors('#vera-language-game', 'language');
        
        // Start game event listeners
        document.querySelectorAll('.start-game').forEach(button => {
            button.addEventListener('click', function() {
                const gameType = this.dataset.game;
                if (gameType === 'math') {
                    cosmoGame.startGame();
                } else if (gameType === 'language') {
                    veraGame.startGame();
                }
            });
        });
    }
});
</script>

<?php get_footer(); ?>