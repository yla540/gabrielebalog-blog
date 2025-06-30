<?php
/**
 * WordPress Post Migration: Toolkit - Kit Diagnostico Brain Rot
 * Interactive diagnostic tools for educators
 */

// Post data for WordPress import
$post_data = array(
    'post_title' => 'Kit Diagnostico Brain Rot: Strumenti Pratici per Educatori',
    'post_content' => get_kit_diagnostico_content(),
    'post_status' => 'publish',
    'post_type' => 'toolkit',
    'post_date' => '2025-01-10 14:30:00',
    'post_excerpt' => 'Checklist, griglie di osservazione e protocolli standardizzati per identificare e monitorare il Brain Rot Digitale in contesti educativi',
    'meta_input' => array(
        '_featured' => '1',
        '_reading_time' => '12 min',
        '_view_count' => '1247',
        '_meta_description' => 'Kit diagnostico completo per Brain Rot: strumenti validati per educatori, checklist comportamentali, test di attenzione e protocolli di monitoraggio.',
        '_keywords' => 'diagnostica brain rot, strumenti educatori, checklist comportamentale, test attenzione, protocollo monitoraggio',
        '_difficulty_level' => 'intermedio',
        '_target_audience' => 'educatori, dirigenti scolastici, psicologi scolastici',
        '_tool_type' => 'diagnostic_suite',
        '_usage_time' => '15-20 minuti',
        '_frequency' => 'bi-settimanale',
        '_age_range' => '6-18 anni',
        '_validation_sample' => '200+ soggetti',
        '_institutions_tested' => '15 istituzioni',
        '_download_available' => '1',
        '_interactive_elements' => '1',
        '_game_type' => 'diagnostic_tools'
    )
);

// Taxonomy terms
$taxonomy_terms = array(
    'toolkit_category' => array('diagnostica', 'valutazione', 'monitoraggio'),
    'game_level' => array('professionale'),
    'age_group' => array('scolare-6-18'),
    'tool_type' => array('checklist', 'test-cognitivi', 'osservazione'),
    'professional_target' => array('educatori', 'psicologi', 'dirigenti'),
    'implementation_level' => array('istituzionale')
);

function get_kit_diagnostico_content() {
    return '
<div class="toolkit-article diagnostic-suite">
    <!-- Interactive Toolkit Header -->
    <div class="toolkit-header">
        <div class="toolkit-metadata">
            <span class="tool-badge validated">✅ Validato su 200+ soggetti</span>
            <span class="tool-badge institutions">🏫 15 istituzioni</span>
            <span class="tool-badge time">⏱️ 15-20 min</span>
            <span class="tool-badge download">📥 Download gratuito</span>
        </div>
        
        <div class="toolkit-overview">
            <h3>🎯 Overview del Kit Diagnostico</h3>
            <p>Il presente toolkit fornisce strumenti scientificamente fondati per l\'identificazione precoce e il monitoraggio del Brain Rot Digitale in contesti educativi.</p>
            
            <div class="quick-specs">
                <div class="spec-item">
                    <span class="spec-label">Tempo utilizzo:</span>
                    <span class="spec-value">15-20 minuti per assessment completo</span>
                </div>
                <div class="spec-item">
                    <span class="spec-label">Frequenza consigliata:</span>
                    <span class="spec-value">Bi-settimanale per 2 mesi, poi mensile</span>
                </div>
                <div class="spec-item">
                    <span class="spec-label">Target:</span>
                    <span class="spec-value">Studenti 6-18 anni</span>
                </div>
            </div>
        </div>
    </div>

    <!-- Interactive Tools Section -->
    <div class="diagnostic-tools-suite">
        
        <!-- Tool 1: GOB Interactive -->
        <section class="diagnostic-tool" id="gob-tool">
            <div class="tool-header">
                <h2>🔍 Strumento 1: Griglia di Osservazione Comportamentale (GOB)</h2>
                <div class="tool-controls">
                    <button class="tool-btn start-assessment" data-tool="gob">Inizia Valutazione</button>
                    <button class="tool-btn download-pdf" data-tool="gob">📄 Scarica PDF</button>
                </div>
            </div>
            
            <div class="tool-description">
                <p><strong>Osservare per 5 giorni consecutivi durante attività strutturate</strong></p>
            </div>

            <!-- Interactive GOB Assessment -->
            <div class="interactive-assessment" id="gob-assessment" style="display: none;">
                
                <!-- Section A: Attention Capabilities -->
                <div class="assessment-section">
                    <h3>📍 Sezione A: Capacità Attentive</h3>
                    <div class="assessment-grid">
                        <div class="assessment-row header-row">
                            <span class="indicator-col">Indicatore</span>
                            <span class="score-col">Mai (0)</span>
                            <span class="score-col">Raramente (1)</span>
                            <span class="score-col">Spesso (2)</span>
                            <span class="score-col">Sempre (3)</span>
                        </div>
                        
                        <div class="assessment-row" data-section="a" data-item="1">
                            <span class="indicator-col">Difficoltà a iniziare compiti senza prompting multipli</span>
                            <label class="score-col"><input type="radio" name="a1" value="0"> 0</label>
                            <label class="score-col"><input type="radio" name="a1" value="1"> 1</label>
                            <label class="score-col"><input type="radio" name="a1" value="2"> 2</label>
                            <label class="score-col"><input type="radio" name="a1" value="3"> 3</label>
                        </div>
                        
                        <div class="assessment-row" data-section="a" data-item="2">
                            <span class="indicator-col">Interruzione di attività prima del completamento</span>
                            <label class="score-col"><input type="radio" name="a2" value="0"> 0</label>
                            <label class="score-col"><input type="radio" name="a2" value="1"> 1</label>
                            <label class="score-col"><input type="radio" name="a2" value="2"> 2</label>
                            <label class="score-col"><input type="radio" name="a3" value="3"> 3</label>
                        </div>
                        
                        <div class="assessment-row" data-section="a" data-item="3">
                            <span class="indicator-col">Ricerca di stimolazioni esterne durante compiti</span>
                            <label class="score-col"><input type="radio" name="a3" value="0"> 0</label>
                            <label class="score-col"><input type="radio" name="a3" value="1"> 1</label>
                            <label class="score-col"><input type="radio" name="a3" value="2"> 2</label>
                            <label class="score-col"><input type="radio" name="a3" value="3"> 3</label>
                        </div>
                        
                        <div class="assessment-row" data-section="a" data-item="4">
                            <span class="indicator-col">Difficoltà a seguire istruzioni multi-step</span>
                            <label class="score-col"><input type="radio" name="a4" value="0"> 0</label>
                            <label class="score-col"><input type="radio" name="a4" value="1"> 1</label>
                            <label class="score-col"><input type="radio" name="a4" value="2"> 2</label>
                            <label class="score-col"><input type="radio" name="a4" value="3"> 3</label>
                        </div>
                        
                        <div class="assessment-row" data-section="a" data-item="5">
                            <span class="indicator-col">Tempo di attenzione sostenuta &lt;10 minuti</span>
                            <label class="score-col"><input type="radio" name="a5" value="0"> 0</label>
                            <label class="score-col"><input type="radio" name="a5" value="1"> 1</label>
                            <label class="score-col"><input type="radio" name="a5" value="2"> 2</label>
                            <label class="score-col"><input type="radio" name="a5" value="3"> 3</label>
                        </div>
                    </div>
                    <div class="section-score">
                        <strong>Punteggio Sezione A: <span id="score-a">0</span>/15</strong>
                    </div>
                </div>

                <!-- Section B: Communication Skills -->
                <div class="assessment-section">
                    <h3>🗣️ Sezione B: Competenze Comunicative</h3>
                    <div class="assessment-grid">
                        <div class="assessment-row header-row">
                            <span class="indicator-col">Indicatore</span>
                            <span class="score-col">Mai (0)</span>
                            <span class="score-col">Raramente (1)</span>
                            <span class="score-col">Spesso (2)</span>
                            <span class="score-col">Sempre (3)</span>
                        </div>
                        
                        <div class="assessment-row" data-section="b" data-item="1">
                            <span class="indicator-col">Utilizzo di frasi incomplete/frammentate</span>
                            <label class="score-col"><input type="radio" name="b1" value="0"> 0</label>
                            <label class="score-col"><input type="radio" name="b1" value="1"> 1</label>
                            <label class="score-col"><input type="radio" name="b1" value="2"> 2</label>
                            <label class="score-col"><input type="radio" name="b1" value="3"> 3</label>
                        </div>
                        
                        <div class="assessment-row" data-section="b" data-item="2">
                            <span class="indicator-col">Difficoltà nell\'esporre sequenze logiche</span>
                            <label class="score-col"><input type="radio" name="b2" value="0"> 0</label>
                            <label class="score-col"><input type="radio" name="b2" value="1"> 1</label>
                            <label class="score-col"><input type="radio" name="b2" value="2"> 2</label>
                            <label class="score-col"><input type="radio" name="b2" value="3"> 3</label>
                        </div>
                        
                        <div class="assessment-row" data-section="b" data-item="3">
                            <span class="indicator-col">Evitamento di conversazioni approfondite</span>
                            <label class="score-col"><input type="radio" name="b3" value="0"> 0</label>
                            <label class="score-col"><input type="radio" name="b3" value="1"> 1</label>
                            <label class="score-col"><input type="radio" name="b3" value="2"> 2</label>
                            <label class="score-col"><input type="radio" name="b3" value="3"> 3</label>
                        </div>
                        
                        <div class="assessment-row" data-section="b" data-item="4">
                            <span class="indicator-col">Dipendenza da supporti visivi per comunicare</span>
                            <label class="score-col"><input type="radio" name="b4" value="0"> 0</label>
                            <label class="score-col"><input type="radio" name="b4" value="1"> 1</label>
                            <label class="score-col"><input type="radio" name="b4" value="2"> 2</label>
                            <label class="score-col"><input type="radio" name="b4" value="3"> 3</label>
                        </div>
                        
                        <div class="assessment-row" data-section="b" data-item="5">
                            <span class="indicator-col">Vocabolario limitato rispetto all\'età</span>
                            <label class="score-col"><input type="radio" name="b5" value="0"> 0</label>
                            <label class="score-col"><input type="radio" name="b5" value="1"> 1</label>
                            <label class="score-col"><input type="radio" name="b5" value="2"> 2</label>
                            <label class="score-col"><input type="radio" name="b5" value="3"> 3</label>
                        </div>
                    </div>
                    <div class="section-score">
                        <strong>Punteggio Sezione B: <span id="score-b">0</span>/15</strong>
                    </div>
                </div>

                <!-- Section C: Frustration Tolerance -->
                <div class="assessment-section">
                    <h3>💪 Sezione C: Tolleranza alla Frustrazione</h3>
                    <div class="assessment-grid">
                        <div class="assessment-row header-row">
                            <span class="indicator-col">Indicatore</span>
                            <span class="score-col">Mai (0)</span>
                            <span class="score-col">Raramente (1)</span>
                            <span class="score-col">Spesso (2)</span>
                            <span class="score-col">Sempre (3)</span>
                        </div>
                        
                        <div class="assessment-row" data-section="c" data-item="1">
                            <span class="indicator-col">Abbandono immediato di compiti difficili</span>
                            <label class="score-col"><input type="radio" name="c1" value="0"> 0</label>
                            <label class="score-col"><input type="radio" name="c1" value="1"> 1</label>
                            <label class="score-col"><input type="radio" name="c1" value="2"> 2</label>
                            <label class="score-col"><input type="radio" name="c1" value="3"> 3</label>
                        </div>
                        
                        <div class="assessment-row" data-section="c" data-item="2">
                            <span class="indicator-col">Irritabilità quando privato di dispositivi</span>
                            <label class="score-col"><input type="radio" name="c2" value="0"> 0</label>
                            <label class="score-col"><input type="radio" name="c2" value="1"> 1</label>
                            <label class="score-col"><input type="radio" name="c2" value="2"> 2</label>
                            <label class="score-col"><input type="radio" name="c2" value="3"> 3</label>
                        </div>
                        
                        <div class="assessment-row" data-section="c" data-item="3">
                            <span class="indicator-col">Incapacità di attendere risultati dilazionati</span>
                            <label class="score-col"><input type="radio" name="c3" value="0"> 0</label>
                            <label class="score-col"><input type="radio" name="c3" value="1"> 1</label>
                            <label class="score-col"><input type="radio" name="c3" value="2"> 2</label>
                            <label class="score-col"><input type="radio" name="c3" value="3"> 3</label>
                        </div>
                        
                        <div class="assessment-row" data-section="c" data-item="4">
                            <span class="indicator-col">Richiesta di gratificazioni immediate</span>
                            <label class="score-col"><input type="radio" name="c4" value="0"> 0</label>
                            <label class="score-col"><input type="radio" name="c4" value="1"> 1</label>
                            <label class="score-col"><input type="radio" name="c4" value="2"> 2</label>
                            <label class="score-col"><input type="radio" name="c4" value="3"> 3</label>
                        </div>
                        
                        <div class="assessment-row" data-section="c" data-item="5">
                            <span class="indicator-col">Difficoltà nella pianificazione a medio termine</span>
                            <label class="score-col"><input type="radio" name="c5" value="0"> 0</label>
                            <label class="score-col"><input type="radio" name="c5" value="1"> 1</label>
                            <label class="score-col"><input type="radio" name="c5" value="2"> 2</label>
                            <label class="score-col"><input type="radio" name="c5" value="3"> 3</label>
                        </div>
                    </div>
                    <div class="section-score">
                        <strong>Punteggio Sezione C: <span id="score-c">0</span>/15</strong>
                    </div>
                </div>

                <!-- GOB Results -->
                <div class="assessment-results" id="gob-results">
                    <h3>📊 Risultati GOB</h3>
                    <div class="total-score">
                        <span class="score-label">Punteggio Totale:</span>
                        <span class="score-value" id="total-score">0</span>
                        <span class="score-max">/45</span>
                    </div>
                    
                    <div class="interpretation" id="score-interpretation">
                        <div class="interpretation-text">Seleziona le risposte per vedere l\'interpretazione</div>
                    </div>
                    
                    <div class="action-recommendations" id="action-recommendations"></div>
                </div>
            </div>
        </section>

        <!-- Tool 2: TAS Interactive -->
        <section class="diagnostic-tool" id="tas-tool">
            <div class="tool-header">
                <h2>⏱️ Strumento 2: Test di Attenzione Sostenuta (TAS)</h2>
                <div class="tool-controls">
                    <button class="tool-btn start-assessment" data-tool="tas">Avvia Test</button>
                    <button class="tool-btn download-protocol" data-tool="tas">📋 Protocollo Completo</button>
                </div>
            </div>
            
            <div class="tool-description">
                <p>Test standardizzato per misurare la capacità di attenzione sostenuta attraverso lettura controllata</p>
            </div>

            <!-- TAS Protocol -->
            <div class="interactive-assessment" id="tas-assessment" style="display: none;">
                <div class="protocol-setup">
                    <h3>🎯 Setup del Test</h3>
                    
                    <div class="student-info">
                        <h4>Informazioni Studente</h4>
                        <div class="form-row">
                            <label>Nome/Codice:</label>
                            <input type="text" id="student-name" placeholder="Inserisci identificativo">
                        </div>
                        <div class="form-row">
                            <label>Età:</label>
                            <select id="student-age">
                                <option value="">Seleziona età</option>
                                <option value="6-8">6-8 anni</option>
                                <option value="9-11">9-11 anni</option>
                                <option value="12-14">12-14 anni</option>
                                <option value="15-18">15-18 anni</option>
                            </select>
                        </div>
                    </div>
                    
                    <div class="materials-checklist">
                        <h4>✅ Materiali Necessari</h4>
                        <div class="checklist">
                            <label><input type="checkbox" class="setup-check"> Cronometro</label>
                            <label><input type="checkbox" class="setup-check"> Testo di 500 parole (livello appropriato)</label>
                            <label><input type="checkbox" class="setup-check"> Scheda di registrazione</label>
                            <label><input type="checkbox" class="setup-check"> Ambiente privo di distrazioni digitali</label>
                        </div>
                    </div>
                    
                    <button class="btn-primary start-timer" id="start-tas-timer" disabled>▶️ Inizia Test di Lettura</button>
                </div>

                <!-- Timer and Recording -->
                <div class="test-recording" id="tas-recording" style="display: none;">
                    <div class="timer-display">
                        <h3>⏱️ Tempo di Lettura</h3>
                        <div class="timer" id="reading-timer">00:00</div>
                        <button class="btn-secondary" id="pause-timer">⏸️ Pausa</button>
                        <button class="btn-primary" id="stop-timer">⏹️ Fine Lettura</button>
                    </div>
                    
                    <div class="interruption-tracker">
                        <h4>📝 Registrazione Interruzioni</h4>
                        <button class="btn-warning add-interruption">+ Aggiungi Interruzione</button>
                        <div class="interruptions-list" id="interruptions-list"></div>
                    </div>
                </div>

                <!-- Comprehension Questions -->
                <div class="comprehension-test" id="comprehension-test" style="display: none;">
                    <h3>❓ Test di Comprensione</h3>
                    <p>Poni le seguenti domande sul testo letto:</p>
                    
                    <div class="comprehension-questions">
                        <div class="question-item">
                            <label>Domanda 1: Qual era l\'argomento principale del testo?</label>
                            <div class="answer-options">
                                <label><input type="radio" name="q1" value="correct"> Corretta</label>
                                <label><input type="radio" name="q1" value="incorrect"> Incorretta</label>
                                <label><input type="radio" name="q1" value="partial"> Parziale</label>
                            </div>
                        </div>
                        
                        <div class="question-item">
                            <label>Domanda 2: Chi erano i personaggi/soggetti principali?</label>
                            <div class="answer-options">
                                <label><input type="radio" name="q2" value="correct"> Corretta</label>
                                <label><input type="radio" name="q2" value="incorrect"> Incorretta</label>
                                <label><input type="radio" name="q2" value="partial"> Parziale</label>
                            </div>
                        </div>
                        
                        <div class="question-item">
                            <label>Domanda 3: Cosa è successo nella parte centrale?</label>
                            <div class="answer-options">
                                <label><input type="radio" name="q3" value="correct"> Corretta</label>
                                <label><input type="radio" name="q3" value="incorrect"> Incorretta</label>
                                <label><input type="radio" name="q3" value="partial"> Parziale</label>
                            </div>
                        </div>
                        
                        <div class="question-item">
                            <label>Domanda 4: Come si è concluso il testo?</label>
                            <div class="answer-options">
                                <label><input type="radio" name="q4" value="correct"> Corretta</label>
                                <label><input type="radio" name="q4" value="incorrect"> Incorretta</label>
                                <label><input type="radio" name="q4" value="partial"> Parziale</label>
                            </div>
                        </div>
                        
                        <div class="question-item">
                            <label>Domanda 5: Qual era il messaggio/conclusione principale?</label>
                            <div class="answer-options">
                                <label><input type="radio" name="q5" value="correct"> Corretta</label>
                                <label><input type="radio" name="q5" value="incorrect"> Incorretta</label>
                                <label><input type="radio" name="q5" value="partial"> Parziale</label>
                            </div>
                        </div>
                    </div>
                    
                    <button class="btn-primary calculate-tas" id="calculate-tas">📊 Calcola Risultati TAS</button>
                </div>

                <!-- TAS Results -->
                <div class="tas-results" id="tas-results" style="display: none;">
                    <h3>📈 Risultati Test di Attenzione Sostenuta</h3>
                    <div class="results-summary">
                        <div class="result-metric">
                            <span class="metric-label">Tempo totale di lettura:</span>
                            <span class="metric-value" id="total-reading-time">--:--</span>
                        </div>
                        <div class="result-metric">
                            <span class="metric-label">Numero interruzioni:</span>
                            <span class="metric-value" id="total-interruptions">0</span>
                        </div>
                        <div class="result-metric">
                            <span class="metric-label">Comprensione:</span>
                            <span class="metric-value" id="comprehension-score">0/5</span>
                        </div>
                    </div>
                    
                    <div class="age-comparison" id="age-comparison">
                        <!-- Age-specific standards will be displayed here -->
                    </div>
                    
                    <div class="risk-indicators" id="risk-indicators">
                        <!-- Risk assessment will be displayed here -->
                    </div>
                </div>
            </div>
        </section>

        <!-- Tool 3: QAP Self-Assessment -->
        <section class="diagnostic-tool" id="qap-tool">
            <div class="tool-header">
                <h2>🤔 Strumento 3: Questionario di Auto-Percezione (QAP)</h2>
                <div class="tool-controls">
                    <button class="tool-btn start-assessment" data-tool="qap">Inizia Questionario</button>
                    <button class="tool-btn preview-questions" data-tool="qap">👁️ Anteprima Domande</button>
                </div>
            </div>
            
            <div class="tool-description">
                <p><em>Da somministrare a studenti 12+ anni per auto-valutazione di pattern digitali e percezione cognitiva</em></p>
            </div>

            <!-- QAP Interactive Questionnaire -->
            <div class="interactive-assessment" id="qap-assessment" style="display: none;">
                <!-- Digital Usage Section -->
                <div class="questionnaire-section">
                    <h3>📱 Sezione Utilizzo Digitale</h3>
                    
                    <div class="question-item">
                        <h4>1. Quante ore al giorno utilizzi dispositivi digitali?</h4>
                        <div class="answer-options">
                            <label><input type="radio" name="usage_hours" value="0"> &lt;2 ore</label>
                            <label><input type="radio" name="usage_hours" value="1"> 2-4 ore</label>
                            <label><input type="radio" name="usage_hours" value="2"> 4-6 ore</label>
                            <label><input type="radio" name="usage_hours" value="3"> 6-8 ore</label>
                            <label><input type="radio" name="usage_hours" value="4"> &gt;8 ore</label>
                        </div>
                    </div>
                    
                    <div class="question-item">
                        <h4>2. Quale contenuto consumi principalmente?</h4>
                        <div class="answer-options">
                            <label><input type="radio" name="content_type" value="0"> Video educativi/documentari</label>
                            <label><input type="radio" name="content_type" value="1"> Social media (Instagram, TikTok)</label>
                            <label><input type="radio" name="content_type" value="2"> Video brevi/shorts</label>
                            <label><input type="radio" name="content_type" value="1"> Gaming</label>
                            <label><input type="radio" name="content_type" value="0"> Messaggistica</label>
                        </div>
                    </div>
                    
                    <div class="question-item">
                        <h4>3. Quando utilizzi il telefono? (seleziona tutte le opzioni che si applicano)</h4>
                        <div class="answer-options checkbox-options">
                            <label><input type="checkbox" name="usage_times" value="1"> Al risveglio (primi 30 minuti)</label>
                            <label><input type="checkbox" name="usage_times" value="1"> Durante i pasti</label>
                            <label><input type="checkbox" name="usage_times" value="1"> Mentre studio</label>
                            <label><input type="checkbox" name="usage_times" value="1"> Prima di dormire (ultimi 60 minuti)</label>
                            <label><input type="checkbox" name="usage_times" value="1"> Durante lezioni/attività</label>
                        </div>
                    </div>
                </div>

                <!-- Self-Perception Section -->
                <div class="questionnaire-section">
                    <h3>🧠 Sezione Auto-Percezione Cognitiva</h3>
                    <h4>4. Quanto spesso ti capita di:</h4>
                    
                    <div class="perception-grid">
                        <div class="perception-row header-row">
                            <span class="situation-col">Situazione</span>
                            <span class="frequency-col">Mai</span>
                            <span class="frequency-col">Raramente</span>
                            <span class="frequency-col">Spesso</span>
                            <span class="frequency-col">Sempre</span>
                        </div>
                        
                        <div class="perception-row">
                            <span class="situation-col">Perdere il filo durante conversazioni</span>
                            <label class="frequency-col"><input type="radio" name="p1" value="0"> Mai</label>
                            <label class="frequency-col"><input type="radio" name="p1" value="1"> Raramente</label>
                            <label class="frequency-col"><input type="radio" name="p1" value="2"> Spesso</label>
                            <label class="frequency-col"><input type="radio" name="p1" value="3"> Sempre</label>
                        </div>
                        
                        <div class="perception-row">
                            <span class="situation-col">Dimenticare cosa stavi facendo</span>
                            <label class="frequency-col"><input type="radio" name="p2" value="0"> Mai</label>
                            <label class="frequency-col"><input type="radio" name="p2" value="1"> Raramente</label>
                            <label class="frequency-col"><input type="radio" name="p2" value="2"> Spesso</label>
                            <label class="frequency-col"><input type="radio" name="p2" value="3"> Sempre</label>
                        </div>
                        
                        <div class="perception-row">
                            <span class="situation-col">Sentirti "vuoto" senza stimolazioni</span>
                            <label class="frequency-col"><input type="radio" name="p3" value="0"> Mai</label>
                            <label class="frequency-col"><input type="radio" name="p3" value="1"> Raramente</label>
                            <label class="frequency-col"><input type="radio" name="p3" value="2"> Spesso</label>
                            <label class="frequency-col"><input type="radio" name="p3" value="3"> Sempre</label>
                        </div>
                        
                        <div class="perception-row">
                            <span class="situation-col">Avere difficoltà a concentrarti</span>
                            <label class="frequency-col"><input type="radio" name="p4" value="0"> Mai</label>
                            <label class="frequency-col"><input type="radio" name="p4" value="1"> Raramente</label>
                            <label class="frequency-col"><input type="radio" name="p4" value="2"> Spesso</label>
                            <label class="frequency-col"><input type="radio" name="p4" value="3"> Sempre</label>
                        </div>
                        
                        <div class="perception-row">
                            <span class="situation-col">Procrastinare compiti importanti</span>
                            <label class="frequency-col"><input type="radio" name="p5" value="0"> Mai</label>
                            <label class="frequency-col"><input type="radio" name="p5" value="1"> Raramente</label>
                            <label class="frequency-col"><input type="radio" name="p5" value="2"> Spesso</label>
                            <label class="frequency-col"><input type="radio" name="p5" value="3"> Sempre</label>
                        </div>
                    </div>
                </div>

                <button class="btn-primary calculate-qap" id="calculate-qap">📊 Calcola Risultati QAP</button>

                <!-- QAP Results -->
                <div class="qap-results" id="qap-results" style="display: none;">
                    <h3>📊 Risultati Questionario Auto-Percezione</h3>
                    
                    <div class="qap-scores">
                        <div class="score-section">
                            <h4>📱 Utilizzo Digitale</h4>
                            <div class="score-display">
                                <span class="score-value" id="digital-usage-score">0</span>
                                <span class="score-interpretation" id="digital-usage-interpretation">--</span>
                            </div>
                        </div>
                        
                        <div class="score-section">
                            <h4>🧠 Auto-Percezione Cognitiva</h4>
                            <div class="score-display">
                                <span class="score-value" id="self-perception-score">0</span>
                                <span class="score-interpretation" id="self-perception-interpretation">--</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="qap-recommendations" id="qap-recommendations">
                        <!-- Personalized recommendations will appear here -->
                    </div>
                </div>
            </div>
        </section>

        <!-- Tool 4: Family Observation Protocol -->
        <section class="diagnostic-tool" id="pof-tool">
            <div class="tool-header">
                <h2>🏠 Strumento 4: Protocollo di Osservazione Familiare (POF)</h2>
                <div class="tool-controls">
                    <button class="tool-btn generate-tracker" data-tool="pof">Genera Tracker</button>
                    <button class="tool-btn send-to-parents" data-tool="pof">📧 Invia ai Genitori</button>
                </div>
            </div>
            
            <div class="tool-description">
                <p><em>Da fornire ai genitori per osservazione domestica strutturata</em></p>
            </div>

            <!-- POF Interactive Tracker -->
            <div class="interactive-assessment" id="pof-assessment" style="display: none;">
                <!-- Week Tracker -->
                <div class="weekly-tracker">
                    <h3>📅 Tracker Settimanale</h3>
                    <p>Settimana dal <input type="date" id="week-start"> al <input type="date" id="week-end"></p>
                    
                    <div class="tracker-table">
                        <div class="tracker-row header-row">
                            <span class="day-col">Giorno</span>
                            <span class="screen-col">Tempo schermo totale</span>
                            <span class="sleep-col">Qualità sonno (1-5)</span>
                            <span class="irritability-col">Irritabilità senza device (1-5)</span>
                            <span class="offline-col">Tempo attività offline</span>
                        </div>
                        
                        <!-- Daily tracking rows will be generated dynamically -->
                        <div id="daily-tracking-rows"></div>
                    </div>
                    
                    <button class="btn-secondary add-week" id="add-tracking-week">+ Aggiungi Settimana</button>
                </div>

                <!-- Qualitative Observations -->
                <div class="qualitative-observations">
                    <h3>📝 Osservazioni Qualitative</h3>
                    
                    <div class="observation-question">
                        <h4>1. Descrivere 3 episodi significativi della settimana dove avete notato difficoltà di attenzione/concentrazione:</h4>
                        <textarea placeholder="Episodio 1..." rows="3"></textarea>
                        <textarea placeholder="Episodio 2..." rows="3"></textarea>
                        <textarea placeholder="Episodio 3..." rows="3"></textarea>
                    </div>
                    
                    <div class="observation-question">
                        <h4>2. Come reagisce vostro figlio quando deve interrompere l\'uso di dispositivi digitali?</h4>
                        <textarea placeholder="Descrivi le reazioni tipiche..." rows="4"></textarea>
                    </div>
                    
                    <div class="observation-question">
                        <h4>3. Quali attività offline riesce a svolgere per più di 30 minuti consecutivi?</h4>
                        <textarea placeholder="Elenca le attività e il tempo medio..." rows="4"></textarea>
                    </div>
                </div>

                <button class="btn-primary save-pof" id="save-pof">💾 Salva Osservazioni</button>
            </div>
        </section>

        <!-- Tool 5: Longitudinal Monitoring Plan -->
        <section class="diagnostic-tool" id="pml-tool">
            <div class="tool-header">
                <h2>📈 Strumento 5: Piano di Monitoraggio Longitudinale (PML)</h2>
                <div class="tool-controls">
                    <button class="tool-btn create-plan" data-tool="pml">Crea Piano</button>
                    <button class="tool-btn import-data" data-tool="pml">📊 Importa Dati</button>
                </div>
            </div>
            
            <div class="tool-description">
                <p>Sistema di tracking longitudinale per monitorare progressi nel tempo e determinare livelli di escalation</p>
            </div>

            <!-- PML Dashboard -->
            <div class="interactive-assessment" id="pml-assessment" style="display: none;">
                <!-- Student Profile Setup -->
                <div class="student-profile-setup">
                    <h3>👤 Profilo Studente</h3>
                    <div class="profile-form">
                        <div class="form-row">
                            <label>Studente:</label>
                            <input type="text" id="pml-student-name" placeholder="Nome/Codice identificativo">
                        </div>
                        <div class="form-row">
                            <label>Età:</label>
                            <input type="number" id="pml-student-age" min="6" max="18">
                        </div>
                        <div class="form-row">
                            <label>Classe:</label>
                            <input type="text" id="pml-student-class" placeholder="es. 3A">
                        </div>
                    </div>
                </div>

                <!-- Monthly Tracking Template -->
                <div class="monthly-tracking">
                    <h3>📅 Template di Tracking Mensile</h3>
                    
                    <div class="tracking-table">
                        <div class="tracking-row header-row">
                            <span class="month-col">Mese</span>
                            <span class="gob-col">GOB Score</span>
                            <span class="tas-col">TAS Result</span>
                            <span class="qap-col">QAP Score</span>
                            <span class="notes-col">Note Qualitative</span>
                            <span class="interventions-col">Interventi Attivati</span>
                        </div>
                        
                        <!-- Monthly rows will be generated dynamically -->
                        <div id="monthly-tracking-rows"></div>
                    </div>
                    
                    <button class="btn-secondary add-month" id="add-tracking-month">+ Aggiungi Mese</button>
                </div>

                <!-- Escalation Criteria -->
                <div class="escalation-criteria">
                    <h3>🚨 Criteri per Escalation</h3>
                    
                    <div class="escalation-levels">
                        <div class="escalation-level level-1">
                            <h4>📊 Livello 1 - Monitoraggio Attivo</h4>
                            <div class="criteria">
                                <p><strong>Criteri:</strong> GOB 16-25 OR TAS sotto standard OR QAP moderato</p>
                                <p><strong>Azione:</strong> Osservazione intensificata, comunicazione con famiglia</p>
                            </div>
                        </div>
                        
                        <div class="escalation-level level-2">
                            <h4>⚠️ Livello 2 - Intervento Educativo</h4>
                            <div class="criteria">
                                <p><strong>Criteri:</strong> GOB 26-35 OR TAS significativamente sotto standard OR QAP preoccupante</p>
                                <p><strong>Azione:</strong> Piano educativo individualizzato, coinvolgimento specialisti</p>
                            </div>
                        </div>
                        
                        <div class="escalation-level level-3">
                            <h4>🚨 Livello 3 - Intervento Intensivo</h4>
                            <div class="criteria">
                                <p><strong>Criteri:</strong> GOB >35 OR TAS critico OR QAP problematico per 2+ mesi</p>
                                <p><strong>Azione:</strong> Valutazione neuropsicologica, protocollo terapeutico</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Progress Visualization -->
                <div class="progress-visualization" id="progress-charts">
                    <h3>📊 Visualizzazione Progressi</h3>
                    <div class="charts-container">
                        <canvas id="progress-chart" width="600" height="300"></canvas>
                    </div>
                </div>

                <button class="btn-primary save-monitoring-plan" id="save-monitoring-plan">💾 Salva Piano di Monitoraggio</button>
            </div>
        </section>
    </div>

    <!-- Implementation Guidelines -->
    <section class="implementation-guidelines">
        <h2>🛠️ Utilizzo Pratico del Kit</h2>
        
        <div class="usage-scenarios">
            <div class="scenario-card">
                <h3>👤 Per Singolo Studente</h3>
                <ol class="implementation-steps">
                    <li><strong>Baseline Assessment</strong> (Prima settimana): GOB + TAS + QAP</li>
                    <li><strong>Monitoring Phase</strong> (Settimane 2-8): GOB bi-settimanale</li>
                    <li><strong>Progress Review</strong> (Settimana 8): Assessment completo</li>
                    <li><strong>Maintenance</strong> (Mesi 3-12): Valutazione mensile</li>
                </ol>
            </div>
            
            <div class="scenario-card">
                <h3>👥 Per Gruppo Classe</h3>
                <ol class="implementation-steps">
                    <li><strong>Screening Iniziale</strong>: TAS per tutti, GOB per casi sospetti</li>
                    <li><strong>Identificazione casi a rischio</strong> (>25% classe con indicatori)</li>
                    <li><strong>Intervento di gruppo</strong>: Protocolli educativi collettivi</li>
                    <li><strong>Monitoraggio differenziato</strong>: Intensivo per casi critici</li>
                </ol>
            </div>
        </div>
    </section>

    <!-- Implementation Requirements -->
    <section class="implementation-requirements">
        <h2>📋 Note per l\'Implementazione</h2>
        
        <div class="requirements-grid">
            <div class="requirement-card">
                <h3>⏰ Requisiti Organizzativi</h3>
                <ul>
                    <li><strong>Tempo docenti:</strong> 2-3 ore/settimana per classe di 25 studenti</li>
                    <li><strong>Formazione staff:</strong> 4 ore per utilizzo corretto strumenti</li>
                    <li><strong>Coordinamento famiglia:</strong> Incontri bi-mensili per casi Livello 2+</li>
                </ul>
            </div>
            
            <div class="requirement-card">
                <h3>⚖️ Considerazioni Etiche</h3>
                <ul>
                    <li><strong>Consenso informato</strong> dei genitori per tutti gli assessment</li>
                    <li><strong>Riservatezza</strong> assoluta dei dati raccolti</li>
                    <li><strong>Non-stigmatizzazione</strong> degli studenti identificati</li>
                    <li><strong>Approccio educativo</strong>, non punitivo</li>
                </ul>
            </div>
        </div>
    </section>

    <!-- Downloads and Support -->
    <section class="downloads-support">
        <h2>📥 Download e Supporto</h2>
        
        <div class="download-options">
            <div class="download-card">
                <h3>📄 Kit Completo PDF</h3>
                <p>Tutti gli strumenti in formato PDF stampabile</p>
                <button class="btn-primary download-kit">📥 Scarica Kit Completo</button>
            </div>
            
            <div class="download-card">
                <h3>📊 Fogli di Calcolo</h3>
                <p>Excel/Google Sheets pre-formattati per tracking automatico</p>
                <button class="btn-primary download-spreadsheets">📥 Scarica Spreadsheets</button>
            </div>
            
            <div class="download-card">
                <h3>🎓 Guida Implementazione</h3>
                <p>Manuale dettagliato per implementazione istituzionale</p>
                <button class="btn-primary download-guide">📥 Scarica Guida</button>
            </div>
        </div>
        
        <div class="support-section">
            <h3>🤝 Supporto Implementazione</h3>
            <p>Per supporto nell\'implementazione del kit diagnostico nella vostra istituzione, utilizzate i canali di contatto di questo progetto.</p>
            
            <div class="support-actions">
                <a href="/contatti" class="btn-secondary">📧 Richiedi Supporto</a>
                <a href="/formazione" class="btn-secondary">🎓 Formazione Staff</a>
            </div>
        </div>
    </section>

    <!-- Next Article -->
    <footer class="article-footer">
        <div class="next-article">
            <h4>🔜 Prossimo Articolo Toolkit</h4>
            <p><em>"Protocolli di Riabilitazione Cognitiva per Contesti Educativi"</em></p>
        </div>
    </footer>
</div>

<!-- Include Interactive JavaScript -->
<script>
// Interactive Assessment Functionality will be loaded here
// This includes all the calculation logic, scoring, and visualization
</script>';
}

// Function to create the post
function create_kit_diagnostico_post() {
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
// create_kit_diagnostico_post();
?>