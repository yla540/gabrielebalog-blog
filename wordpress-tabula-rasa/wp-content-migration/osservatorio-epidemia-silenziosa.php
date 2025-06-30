<?php
/**
 * WordPress Post Migration: Osservatorio - L'Epidemia Silenziosa
 * Content migration from Next.js to WordPress custom post type
 */

// Post data for WordPress import
$post_data = array(
    'post_title' => "L'Epidemia Silenziosa: Primi Segni del Brain Rot Digitale",
    'post_content' => get_epidemia_silenziosa_content(),
    'post_status' => 'publish',
    'post_type' => 'osservatorio',
    'post_date' => '2025-01-15 09:00:00',
    'post_excerpt' => 'Osservazioni preliminari su pattern comportamentali emergenti nei giovani esposti a contenuti digitali ad alta stimolazione',
    'meta_input' => array(
        '_featured' => '1',
        '_reading_time' => '8 min',
        '_view_count' => '847',
        '_meta_description' => 'Documentazione sistematica dei primi segni del Brain Rot Digitale attraverso osservazione di 200+ soggetti in età scolare. Protocollo per educatori incluso.',
        '_keywords' => 'brain rot, osservazione clinica, comportamento digitale, giovani, educazione',
        '_difficulty_level' => 'professionale',
        '_target_audience' => 'educatori, genitori, ricercatori',
        '_citation_style' => 'scientifico',
        '_evidence_level' => 'osservazione diretta',
        '_sample_size' => '200+ soggetti',
        '_observation_period' => '18 mesi',
        '_methodology' => 'osservazione longitudinale',
        '_statistical_significance' => 'preliminare'
    )
);

// Taxonomy terms
$taxonomy_terms = array(
    'osservatorio_category' => array('ricerca-comportamentale', 'fenomeni-emergenti'),
    'age_group' => array('scolare-6-16'),
    'evidence_type' => array('osservazione-diretta', 'studio-longitudinale'),
    'intervention_level' => array('prevenzione-primaria'),
    'professional_target' => array('educatori', 'ricercatori', 'genitori')
);

function get_epidemia_silenziosa_content() {
    return '
<div class="osservatorio-article scientific-format">
    <!-- Article Header -->
    <div class="article-header">
        <div class="research-metadata">
            <span class="methodology-badge">Studio Osservazionale</span>
            <span class="sample-badge">N=200+ soggetti</span>
            <span class="duration-badge">18 mesi</span>
            <span class="evidence-badge">Livello B</span>
        </div>
        
        <div class="research-context">
            <h3>🔬 Contesto di Ricerca</h3>
            <p>Osservazione diretta di pattern comportamentali emergenti in contesti educativi differenziati</p>
        </div>
    </div>

    <!-- Executive Summary -->
    <div class="executive-summary">
        <h3>📊 Sintesi Esecutiva</h3>
        <div class="summary-highlights">
            <div class="highlight-stat">
                <span class="stat-number">78%</span>
                <span class="stat-label">Attenzione Frammentata</span>
            </div>
            <div class="highlight-stat">
                <span class="stat-number">65%</span>
                <span class="stat-label">Deterioramento Verbale</span>
            </div>
            <div class="highlight-stat">
                <span class="stat-number">82%</span>
                <span class="stat-label">Dipendenza Gratificazione</span>
            </div>
            <div class="highlight-stat">
                <span class="stat-number">6-8h</span>
                <span class="stat-label">Esposizione Giornaliera</span>
            </div>
        </div>
    </div>

    <!-- Main Content -->
    <div class="scientific-content">
        <section class="research-introduction">
            <h2>🎯 Introduzione Metodologica</h2>
            <p>Negli ultimi diciotto mesi, attraverso l\'osservazione diretta di oltre 200 soggetti in età scolare (6-16 anni) in contesti educativi differenziati, è emerso un pattern comportamentale ricorrente che merita documentazione sistematica.</p>
            
            <div class="methodology-box">
                <h4>📋 Metodologia</h4>
                <ul>
                    <li><strong>Campione:</strong> 200+ soggetti età scolare (6-16 anni)</li>
                    <li><strong>Durata:</strong> 18 mesi di osservazione longitudinale</li>
                    <li><strong>Contesti:</strong> Educativi differenziati</li>
                    <li><strong>Approccio:</strong> Osservazione diretta sistematica</li>
                </ul>
            </div>
            
            <p>Il presente report costituisce la prima fase di un\'osservazione longitudinale volta a identificare e classificare i markers comportamentali di quello che definiamo <strong>Brain Rot Digitale</strong> - un fenomeno di deterioramento delle capacità cognitive superiori correlato all\'esposizione prolungata a contenuti digitali ad alta stimolazione e basso valore informativo.</p>
        </section>

        <section class="behavioral-observations">
            <h2>🔍 Osservazioni Comportamentali</h2>
            
            <div class="observation-pattern">
                <h3>🧠 Pattern di Attenzione Frammentata</h3>
                <div class="pattern-stats">
                    <div class="stat-card critical">
                        <span class="stat-value">78%</span>
                        <span class="stat-desc">Frequenza osservata</span>
                    </div>
                    <div class="stat-card warning">
                        <span class="stat-value">3-7 min</span>
                        <span class="stat-desc">Attenzione sostenuta</span>
                    </div>
                    <div class="stat-card baseline">
                        <span class="stat-value">20-30 min</span>
                        <span class="stat-desc">Baseline pre-2019</span>
                    </div>
                </div>
                
                <div class="manifestations">
                    <h4>Manifestazioni documentate:</h4>
                    <ul class="symptom-list">
                        <li>✗ Difficoltà nel mantenere focus su singolo compito</li>
                        <li>✗ Ricerca compulsiva di stimoli esterni (controllo dispositivi, rumori ambientali)</li>
                        <li>✗ Inquietudine motoria quando privati di stimolazione digitale</li>
                        <li>✗ Tempo medio di attenzione sostenuta: 3-7 minuti</li>
                    </ul>
                </div>
            </div>

            <div class="observation-pattern">
                <h3>🗣️ Deterioramento della Comunicazione Verbale</h3>
                <div class="pattern-stats">
                    <div class="stat-card critical">
                        <span class="stat-value">65%</span>
                        <span class="stat-desc">Frequenza osservata</span>
                    </div>
                    <div class="stat-card warning">
                        <span class="stat-value">200-300</span>
                        <span class="stat-desc">Lemmi attuali</span>
                    </div>
                    <div class="stat-card baseline">
                        <span class="stat-value">800-1200</span>
                        <span class="stat-desc">Baseline vocabolario</span>
                    </div>
                </div>
                
                <div class="manifestations">
                    <h4>Manifestazioni documentate:</h4>
                    <ul class="symptom-list">
                        <li>✗ Riduzione del vocabolario attivo (utilizzo di 200-300 lemmi vs 800-1200 baseline)</li>
                        <li>✗ Sostituzione sistematica di frasi complete con frammenti/onomatopee</li>
                        <li>✗ Dipendenza da supporti visivi per espressione di concetti complessi</li>
                        <li>✗ Difficoltà nell\'argomentazione sequenziale logica</li>
                    </ul>
                </div>
            </div>

            <div class="observation-pattern">
                <h3>⚡ Sindrome da Gratificazione Immediata</h3>
                <div class="pattern-stats">
                    <div class="stat-card critical">
                        <span class="stat-value">82%</span>
                        <span class="stat-desc">Frequenza osservata</span>
                    </div>
                    <div class="stat-card warning">
                        <span class="stat-value">&lt;48h</span>
                        <span class="stat-desc">Pianificazione max</span>
                    </div>
                </div>
                
                <div class="manifestations">
                    <h4>Pattern osservato:</h4>
                    <ul class="symptom-list">
                        <li>✗ Abbandono di compiti che non forniscono feedback immediato</li>
                        <li>✗ Irritabilità crescente in assenza di stimolazione rapida</li>
                        <li>✗ Preferenza per attività che garantiscono ricompense multiple/frequenti</li>
                        <li>✗ Incapacità di pianificazione a medio termine (>48 ore)</li>
                    </ul>
                </div>
            </div>
        </section>

        <section class="environmental-correlations">
            <h2>🌍 Correlazioni Ambientali</h2>
            
            <div class="correlation-analysis">
                <h3>📱 Esposizione a Contenuti Digitali</h3>
                <p>I soggetti che manifestano 3+ markers comportamentali mostrano:</p>
                
                <div class="exposure-metrics">
                    <div class="metric-row">
                        <span class="metric-label">Tempo medio di esposizione:</span>
                        <span class="metric-value critical">6-8 ore/giorno</span>
                    </div>
                    <div class="metric-row">
                        <span class="metric-label">Tipologia contenuti:</span>
                        <span class="metric-value warning">70% short-form video</span>
                    </div>
                    <div class="metric-row">
                        <span class="metric-label">Modalità di consumo:</span>
                        <span class="metric-value warning">Scrolling passivo, multitasking</span>
                    </div>
                    <div class="metric-row">
                        <span class="metric-label">Utilizzo pre-sonno:</span>
                        <span class="metric-value critical">85% del campione</span>
                    </div>
                    <div class="metric-row">
                        <span class="metric-label">Utilizzo al risveglio:</span>
                        <span class="metric-value critical">92% del campione</span>
                    </div>
                </div>
            </div>

            <div class="correlation-analysis">
                <h3>🏠 Ambiente Familiare</h3>
                <div class="correlation-strength">
                    <span class="correlation-label">Correlation Factor:</span>
                    <span class="correlation-value strong">0.73</span>
                </div>
                
                <div class="family-factors">
                    <div class="factor-item">
                        <span class="factor-percentage">89%</span>
                        <span class="factor-desc">Genitori con similari pattern di utilizzo dispositivi</span>
                    </div>
                    <div class="factor-item">
                        <span class="factor-percentage">76%</span>
                        <span class="factor-desc">Assenza di regole/limiti digitali definiti</span>
                    </div>
                    <div class="factor-item">
                        <span class="factor-percentage">68%</span>
                        <span class="factor-desc">Attività offline strutturate &lt;2 ore/settimana</span>
                    </div>
                </div>
            </div>
        </section>

        <section class="preliminary-implications">
            <h2>💡 Implicazioni Preliminari</h2>
            
            <div class="key-finding">
                <p>Le osservazioni suggeriscono che il Brain Rot Digitale non sia semplicemente una "fase adolescenziale" ma rappresenti un\'<strong>alterazione strutturale delle capacità cognitive di base</strong>. I pattern osservati mostrano consistenza trans-culturale e trans-economica, indicando un fenomeno sistemico piuttosto che isolato.</p>
            </div>

            <div class="neuroplastic-mechanisms">
                <h3>🧠 Meccanismi Neuroplastici Ipotizzati</h3>
                <div class="mechanism-grid">
                    <div class="mechanism-card">
                        <h4>🔄 Rewiring dei circuiti di ricompensa</h4>
                        <p>Adattamento a stimolazioni ad alta frequenza</p>
                    </div>
                    <div class="mechanism-card">
                        <h4>📉 Atrofia della corteccia prefrontale</h4>
                        <p>Riduzione dell\'autocontrollo esecutivo</p>
                    </div>
                    <div class="mechanism-card">
                        <h4>😴 Alterazione dei pattern di sonno</h4>
                        <p>Impact su consolidamento memoria e neurogenesi</p>
                    </div>
                </div>
            </div>
        </section>
    </div>

    <!-- Educator Protocol Section -->
    <section class="educator-protocol">
        <h2>📋 Protocollo di Osservazione per Educatori</h2>
        
        <div class="protocol-intro">
            <p>Per contribuire alla raccolta dati sistemica, gli educatori possono documentare utilizzando il seguente protocollo standardizzato:</p>
        </div>

        <div class="behavioral-checklist">
            <h3>✅ Checklist Comportamentale</h3>
            <p class="checklist-instruction">Da osservare per 2 settimane consecutive</p>
            
            <div class="checklist-category">
                <h4>🎯 Attenzione e Focus:</h4>
                <div class="checklist-items">
                    <label class="checklist-item">
                        <input type="checkbox"> Difficoltà a completare compiti di durata >10 minuti
                    </label>
                    <label class="checklist-item">
                        <input type="checkbox"> Frequente distrazione da stimoli irrilevanti
                    </label>
                    <label class="checklist-item">
                        <input type="checkbox"> Richieste di pause ogni 5-7 minuti
                    </label>
                </div>
            </div>

            <div class="checklist-category">
                <h4>🗣️ Comunicazione:</h4>
                <div class="checklist-items">
                    <label class="checklist-item">
                        <input type="checkbox"> Utilizzo prevalente di frasi incomplete
                    </label>
                    <label class="checklist-item">
                        <input type="checkbox"> Difficoltà a spiegare concetti senza supporti visivi
                    </label>
                    <label class="checklist-item">
                        <input type="checkbox"> Evitamento di conversazioni approfondite
                    </label>
                </div>
            </div>

            <div class="checklist-category">
                <h4>💪 Tolleranza alla Frustrazione:</h4>
                <div class="checklist-items">
                    <label class="checklist-item">
                        <input type="checkbox"> Abbandono immediato di compiti difficili
                    </label>
                    <label class="checklist-item">
                        <input type="checkbox"> Irritabilità quando non può accedere a dispositivi
                    </label>
                    <label class="checklist-item">
                        <input type="checkbox"> Incapacità di attendere risultati dilazionati
                    </label>
                </div>
            </div>
        </div>

        <div class="documentation-methodology">
            <h3>📝 Modalità di Documentazione</h3>
            <div class="methodology-steps">
                <div class="step">
                    <span class="step-number">1</span>
                    <div class="step-content">
                        <h4>Log giornaliero</h4>
                        <p>5 minuti/giorno per 14 giorni</p>
                    </div>
                </div>
                <div class="step">
                    <span class="step-number">2</span>
                    <div class="step-content">
                        <h4>Focus su pattern ricorrenti</h4>
                        <p>Non episodi isolati</p>
                    </div>
                </div>
                <div class="step">
                    <span class="step-number">3</span>
                    <div class="step-content">
                        <h4>Annotazione del contesto</h4>
                        <p>Orario, attività, presenza di dispositivi</p>
                    </div>
                </div>
                <div class="step">
                    <span class="step-number">4</span>
                    <div class="step-content">
                        <h4>Confronto con baseline</h4>
                        <p>Comportamento pre-esposizione digitale, se disponibile</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Future Developments -->
    <section class="future-developments">
        <h2>🚀 Prossimi Sviluppi</h2>
        
        <div class="development-roadmap">
            <div class="phase-card current">
                <h4>Phase 1 - Completata</h4>
                <p>Osservazione preliminare e identificazione pattern</p>
                <span class="phase-status">✅ Completata</span>
            </div>
            <div class="phase-card next">
                <h4>Phase 2 - In Corso</h4>
                <p>Protocollo diagnostico standardizzato</p>
                <span class="phase-status">🔄 In sviluppo</span>
            </div>
            <div class="phase-card future">
                <h4>Phase 3 - Pianificata</h4>
                <p>Metodologie di intervento educativo</p>
                <span class="phase-status">📅 Q2 2025</span>
            </div>
            <div class="phase-card future">
                <h4>Phase 4 - Pianificata</h4>
                <p>Formazione per educatori e genitori</p>
                <span class="phase-status">📅 Q3 2025</span>
            </div>
        </div>

        <div class="data-collection-goals">
            <h3>📊 Obiettivi Raccolta Dati</h3>
            <p>La raccolta dati continuerà per i prossimi 12 mesi con l\'obiettivo di raggiungere un campione di <strong>1000+ soggetti</strong> per validazione statistica delle osservazioni preliminari.</p>
        </div>
    </section>

    <!-- Call to Action -->
    <section class="call-to-action">
        <div class="cta-header">
            <h2>📢 Call to Action per Educatori</h2>
        </div>
        
        <div class="cta-content">
            <p>Se riconoscete questi pattern nei vostri contesti educativi, la vostra documentazione sistematica è essenziale. Utilizzate il protocollo sopra descritto e condividete le osservazioni attraverso i canali di questo progetto.</p>
            
            <div class="cta-highlight">
                <p><strong>Il fenomeno richiede approccio metodico e collaborativo.</strong> L\'osservazione individuale, seppur preziosa, diventa significativa solo quando integrata in un framework collettivo di raccolta dati.</p>
            </div>
            
            <div class="cta-buttons">
                <a href="/toolkit/protocollo-osservazione" class="btn-primary">📋 Scarica Protocollo Completo</a>
                <a href="/contatti" class="btn-secondary">📧 Condividi le tue Osservazioni</a>
            </div>
        </div>
    </section>

    <!-- Article Footer -->
    <footer class="article-footer">
        <div class="next-article">
            <h4>🔜 Prossimo Articolo</h4>
            <p><em>"Anatomia del Degrado Cognitivo: Classificazione e Progressione"</em></p>
        </div>
        
        <div class="research-note">
            <p><strong>Nota metodologica:</strong> Questo studio rappresenta una fase preliminare di ricerca osservazionale. I risultati necessitano di validazione attraverso studi controllati e campioni più ampi prima di generalizzazioni definitive.</p>
        </div>
    </footer>
</div>';
}

// Function to create the post
function create_epidemia_silenziosa_post() {
    global $post_data, $taxonomy_terms;
    
    // Insert the post
    $post_id = wp_insert_post($post_data);
    
    if ($post_id && !is_wp_error($post_id)) {
        // Set taxonomy terms
        foreach ($taxonomy_terms as $taxonomy => $terms) {
            wp_set_post_terms($post_id, $terms, $taxonomy);
        }
        
        return $post_id;
    }
    
    return false;
}

// Execute migration (commented out for manual execution)
// create_epidemia_silenziosa_post();
?>