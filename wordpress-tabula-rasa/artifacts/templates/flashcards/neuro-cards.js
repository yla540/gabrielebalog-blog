/**
 * NeuroCards - Sistema Flashcards Neuroeducativo
 * Ottimizzato per metodologie Gabriele Balog e recupero brain rot
 * Integrazione TARES per personalizzazione adattiva
 */

class NeuroCardsRenderer {
    constructor() {
        this.currentCardIndex = 0;
        this.totalCards = 0;
        this.cardData = [];
        this.userStats = {
            correct: 0,
            incorrect: 0,
            streak: 0,
            averageTime: 0,
            difficultyPreference: 'medium'
        };
        this.sessionStartTime = Date.now();
        this.cognitiveLoad = 'optimal';
        this.adaptiveAlgorithm = new SpacedRepetitionAlgorithm();
    }
    
    /**
     * Renderizza il sistema NeuroCards
     */
    async render(artifact, template) {
        const container = document.createElement('div');
        container.className = 'neuro-cards-system';
        container.innerHTML = this.getNeuroCardsHTML(artifact);
        
        // Carica dati delle carte
        await this.loadCardData(artifact);
        
        // Inizializza comportamenti
        this.initializeBehaviors(container, artifact);
        
        // Setup integrazione TARES
        if (artifact.config.taresIntegration) {
            this.setupTARESIntegration(container, artifact);
        }
        
        // Inizializza prima carta
        this.displayCurrentCard(container);
        
        return container;
    }
    
    /**
     * HTML structure per NeuroCards
     */
    getNeuroCardsHTML(artifact) {
        return `
            <div class="neuro-cards-container">
                <!-- Header con statistiche cognitive -->
                <div class="neuro-header">
                    <div class="cognitive-status">
                        <div class="status-indicator" id="cognitive-load">
                            <span class="indicator-icon">🧠</span>
                            <span class="indicator-text">Carico Cognitivo: <span id="load-level">Ottimale</span></span>
                        </div>
                        <div class="session-stats">
                            <span id="cards-completed">0</span>/<span id="total-cards">0</span> carte
                            <span class="streak">🔥 <span id="current-streak">0</span></span>
                        </div>
                    </div>
                    <div class="brain-rot-indicator" id="brain-rot-status">
                        <span class="br-icon">⚡</span>
                        <span class="br-text">Focus: <span id="focus-level">100%</span></span>
                    </div>
                </div>
                
                <!-- Carta principale -->
                <div class="card-display-area">
                    <div class="card-wrapper" id="card-wrapper">
                        <div class="neuro-card" id="current-card">
                            <div class="card-front" id="card-front">
                                <div class="card-content">
                                    <div class="difficulty-indicator" id="difficulty-badge"></div>
                                    <div class="question-content" id="question-text">
                                        Caricamento...
                                    </div>
                                    <div class="cognitive-hint" id="cognitive-hint"></div>
                                </div>
                            </div>
                            <div class="card-back" id="card-back">
                                <div class="card-content">
                                    <div class="answer-content" id="answer-text"></div>
                                    <div class="neuroeducational-info" id="neuro-info"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Controlli carta -->
                    <div class="card-controls">
                        <button class="card-btn flip-btn" id="flip-card">
                            <span class="btn-icon">🔄</span>
                            <span class="btn-text">Mostra Risposta</span>
                        </button>
                    </div>
                </div>
                
                <!-- Feedback cognitivo -->
                <div class="cognitive-feedback" id="feedback-panel" style="display: none;">
                    <div class="feedback-header">
                        <h3>Come è andata? 🧠</h3>
                        <p class="feedback-subtitle">La tua risposta influenza l'algoritmo di ripetizione</p>
                    </div>
                    <div class="feedback-options">
                        <button class="feedback-btn difficult" data-difficulty="hard">
                            <span class="fb-icon">😵</span>
                            <span class="fb-text">Difficile</span>
                            <span class="fb-desc">Non ricordavo</span>
                        </button>
                        <button class="feedback-btn moderate" data-difficulty="medium">
                            <span class="fb-icon">🤔</span>
                            <span class="fb-text">Moderato</span>
                            <span class="fb-desc">Ci ho pensato</span>
                        </button>
                        <button class="feedback-btn easy" data-difficulty="easy">
                            <span class="fb-icon">😊</span>
                            <span class="fb-text">Facile</span>
                            <span class="fb-desc">Sapevo subito</span>
                        </button>
                        <button class="feedback-btn perfect" data-difficulty="perfect">
                            <span class="fb-icon">🚀</span>
                            <span class="fb-text">Perfetto</span>
                            <span class="fb-desc">Automatico</span>
                        </button>
                    </div>
                </div>
                
                <!-- Progress tracking neuroeducativo -->
                <div class="neuro-progress">
                    <div class="progress-header">
                        <span>Progresso Neuroplasticità</span>
                        <span class="session-time" id="session-time">00:00</span>
                    </div>
                    <div class="progress-bars">
                        <div class="progress-item">
                            <label>Memoria a Breve Termine</label>
                            <div class="progress-bar">
                                <div class="progress-fill short-term" id="short-term-progress"></div>
                            </div>
                        </div>
                        <div class="progress-item">
                            <label>Consolidamento</label>
                            <div class="progress-bar">
                                <div class="progress-fill consolidation" id="consolidation-progress"></div>
                            </div>
                        </div>
                        <div class="progress-item">
                            <label>Recupero Brain Rot</label>
                            <div class="progress-bar">
                                <div class="progress-fill recovery" id="recovery-progress"></div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- TARES Integration Panel -->
                <div class="tares-integration" id="tares-panel" style="display: none;">
                    <div class="tares-header">
                        <span class="tares-icon">🤖</span>
                        <span>TARES Cognitive Assistant</span>
                    </div>
                    <div class="tares-suggestions" id="tares-suggestions"></div>
                    <div class="tares-personalization">
                        <button class="tares-btn" id="adapt-difficulty">
                            📊 Adatta Difficoltà
                        </button>
                        <button class="tares-btn" id="explain-concept">
                            💡 Spiega Concetto
                        </button>
                        <button class="tares-btn" id="show-connections">
                            🌌 Connessioni Cosmiche
                        </button>
                    </div>
                </div>
                
                <!-- Session controls -->
                <div class="session-controls">
                    <button class="session-btn" id="pause-session">
                        ⏸️ Pausa
                    </button>
                    <button class="session-btn" id="session-stats">
                        📊 Statistiche
                    </button>
                    <button class="session-btn" id="end-session">
                        🏁 Fine Sessione
                    </button>
                </div>
            </div>
        `;
    }
    
    /**
     * Carica dati delle carte
     */
    async loadCardData(artifact) {
        // Dati di esempio per brain rot / neuroscienze
        this.cardData = artifact.data.cards || this.getDefaultCards();
        this.totalCards = this.cardData.length;
        
        // Applica algoritmo spaced repetition
        this.cardData = this.adaptiveAlgorithm.sortCardsByPriority(
            this.cardData, 
            artifact.config.userProfile || {}
        );
    }
    
    /**
     * Carte di default per brain rot / neuroscienze
     */
    getDefaultCards() {
        return [
            {
                id: 'br_001',
                question: 'Che cos\'è il "brain rot" dal punto di vista neuroscientifico?',
                answer: 'Il brain rot è la degradazione delle funzioni cognitive dovuta a sovrastimolazione digitale, che compromette attenzione, memoria di lavoro e capacità di concentrazione prolungata.',
                difficulty: 'medium',
                category: 'brain-rot-basics',
                neuroInfo: 'Il sovraccarico informativo riduce la densità della materia grigia nelle aree prefrontali responsabili dell\'attenzione esecutiva.',
                cognitiveHint: 'Pensa agli effetti del multitasking digitale sul cervello',
                repetitionData: { interval: 1, easeFactor: 2.5, reviewCount: 0 }
            },
            {
                id: 'br_002',
                question: 'Quali sono i principali sintomi neuroeducativi del brain rot?',
                answer: 'Ridotta attenzione sostenuta, difficoltà nella lettura profonda, bisogno di stimolazione continua, diminuzione della memoria di lavoro e difficoltà nel pensiero critico.',
                difficulty: 'easy',
                category: 'symptoms',
                neuroInfo: 'Questi sintomi riflettono alterazioni nei circuiti dopaminergici e nella rete attentiva frontale-parietale.',
                cognitiveHint: 'Osserva come si comportano gli studenti con dispositivi digitali',
                repetitionData: { interval: 1, easeFactor: 2.5, reviewCount: 0 }
            },
            {
                id: 'br_003',
                question: 'Come la metodologia di "Digital Detox Cognitivo" aiuta il recupero?',
                answer: 'Attraverso pause programmate dai dispositivi, esercizi di attenzione sostenuta e graduale riesposizione controllata, stimola la neuroplasticità e ripristina i pattern attentivi naturali.',
                difficulty: 'hard',
                category: 'metodologie',
                neuroInfo: 'Il detox permette la ricostruzione delle connessioni sinaptiche nelle aree frontali e il riequilibrio dei neurotrasmettitori.',
                cognitiveHint: 'Considera come il cervello si adatta alla mancanza di stimoli digitali',
                repetitionData: { interval: 1, easeFactor: 2.5, reviewCount: 0 }
            },
            {
                id: 'br_004',
                question: 'Qual è il ruolo della neuroplasticità nel recupero dal brain rot?',
                answer: 'La neuroplasticità consente al cervello di formare nuove connessioni sinaptiche e riorganizzare i circuiti neurali danneggiati, permettendo il recupero delle funzioni cognitive compromesse.',
                difficulty: 'medium',
                category: 'neuroscience',
                neuroInfo: 'Gli esercizi cognitivi mirati stimolano la neurogeni e la sinaptogenesi nelle aree danneggiate.',
                cognitiveHint: 'Pensa alla capacità del cervello di modificarsi e adattarsi',
                repetitionData: { interval: 1, easeFactor: 2.5, reviewCount: 0 }
            },
            {
                id: 'br_005',
                question: 'Come valutare l\'efficacia delle metodologie anti-brain rot?',
                answer: 'Attraverso test neuropsicologici (attenzione, memoria), misurazioni comportamentali (tempo di lettura, focus), e biomarker (EEG, neuroimaging) per monitorare il recupero cognitivo.',
                difficulty: 'hard',
                category: 'assessment',
                neuroInfo: 'Le onde cerebrali alfa e theta sono indicatori chiave del miglioramento dell\'attenzione sostenuta.',
                cognitiveHint: 'Considera come misurare oggettivamente i cambiamenti cognitivi',
                repetitionData: { interval: 1, easeFactor: 2.5, reviewCount: 0 }
            }
        ];
    }
    
    /**
     * Inizializza comportamenti interattivi
     */
    initializeBehaviors(container, artifact) {
        // Flip carta
        const flipBtn = container.querySelector('#flip-card');
        flipBtn.addEventListener('click', () => {
            this.flipCard(container);
        });
        
        // Feedback buttons
        const feedbackBtns = container.querySelectorAll('.feedback-btn');
        feedbackBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const difficulty = e.currentTarget.dataset.difficulty;
                this.processFeedback(container, difficulty, artifact);
            });
        });
        
        // TARES integration buttons
        if (artifact.config.taresIntegration) {
            this.setupTARESButtons(container, artifact);
        }
        
        // Session controls
        this.setupSessionControls(container, artifact);
        
        // Keyboard shortcuts
        this.setupKeyboardShortcuts(container);
        
        // Timer
        this.startSessionTimer(container);
        
        // Cognitive load monitoring
        this.startCognitiveMonitoring(container);
    }
    
    /**
     * Mostra carta corrente
     */
    displayCurrentCard(container) {
        if (this.currentCardIndex >= this.cardData.length) {
            this.endSession(container);
            return;
        }
        
        const card = this.cardData[this.currentCardIndex];
        const cardElement = container.querySelector('#current-card');
        
        // Reset flip state
        cardElement.classList.remove('flipped');
        
        // Update content
        container.querySelector('#question-text').textContent = card.question;
        container.querySelector('#answer-text').textContent = card.answer;
        container.querySelector('#neuro-info').textContent = card.neuroInfo;
        container.querySelector('#cognitive-hint').textContent = card.cognitiveHint;
        
        // Update difficulty badge
        const difficultyBadge = container.querySelector('#difficulty-badge');
        difficultyBadge.textContent = this.getDifficultyEmoji(card.difficulty);
        difficultyBadge.className = `difficulty-indicator ${card.difficulty}`;
        
        // Update progress
        this.updateProgress(container);
        
        // Hide feedback panel
        container.querySelector('#feedback-panel').style.display = 'none';
        
        // Reset flip button
        const flipBtn = container.querySelector('#flip-card');
        flipBtn.innerHTML = '<span class="btn-icon">🔄</span><span class="btn-text">Mostra Risposta</span>';
        
        // Update cognitive load
        this.updateCognitiveLoad(container, card);
    }
    
    /**
     * Flip della carta
     */
    flipCard(container) {
        const cardElement = container.querySelector('#current-card');
        const flipBtn = container.querySelector('#flip-card');
        
        if (!cardElement.classList.contains('flipped')) {
            // Flip to back
            cardElement.classList.add('flipped');
            flipBtn.innerHTML = '<span class="btn-icon">❓</span><span class="btn-text">Nasconde Risposta</span>';
            
            // Show feedback panel
            setTimeout(() => {
                container.querySelector('#feedback-panel').style.display = 'block';
            }, 300);
            
        } else {
            // Flip to front
            cardElement.classList.remove('flipped');
            flipBtn.innerHTML = '<span class="btn-icon">🔄</span><span class="btn-text">Mostra Risposta</span>';
            
            // Hide feedback panel
            container.querySelector('#feedback-panel').style.display = 'none';
        }
    }
    
    /**
     * Processa feedback utente
     */
    processFeedback(container, difficulty, artifact) {
        const currentCard = this.cardData[this.currentCardIndex];
        
        // Update user stats
        this.updateUserStats(difficulty);
        
        // Update spaced repetition data
        this.adaptiveAlgorithm.updateCardData(currentCard, difficulty);
        
        // Update cognitive metrics
        this.updateCognitiveMetrics(container, difficulty);
        
        // Move to next card
        this.currentCardIndex++;
        
        // Show next card with animation
        setTimeout(() => {
            this.displayCurrentCard(container);
        }, 500);
        
        // Save progress
        this.saveProgress(artifact);
    }
    
    /**
     * Update statistiche utente
     */
    updateUserStats(difficulty) {
        const timeSpent = Date.now() - this.sessionStartTime;
        
        if (difficulty === 'easy' || difficulty === 'perfect') {
            this.userStats.correct++;
            this.userStats.streak++;
        } else {
            this.userStats.incorrect++;
            this.userStats.streak = 0;
        }
        
        this.userStats.averageTime = timeSpent / (this.currentCardIndex + 1);
    }
    
    /**
     * Update metriche cognitive
     */
    updateCognitiveMetrics(container, difficulty) {
        // Simula progresso neuroplasticità
        const progressBars = {
            'short-term': container.querySelector('#short-term-progress'),
            'consolidation': container.querySelector('#consolidation-progress'),
            'recovery': container.querySelector('#recovery-progress')
        };
        
        const progressIncrements = {
            'perfect': { shortTerm: 5, consolidation: 3, recovery: 4 },
            'easy': { shortTerm: 3, consolidation: 2, recovery: 2 },
            'medium': { shortTerm: 2, consolidation: 1, recovery: 1 },
            'hard': { shortTerm: 1, consolidation: 0, recovery: 0 }
        };
        
        const increments = progressIncrements[difficulty] || progressIncrements['medium'];
        
        // Update progress bars con animazione
        Object.keys(progressBars).forEach(key => {
            const bar = progressBars[key];
            const currentWidth = parseFloat(bar.style.width) || 0;
            const increment = increments[key.replace('-', '')] || 0;
            const newWidth = Math.min(currentWidth + increment, 100);
            
            bar.style.width = `${newWidth}%`;
        });
    }
    
    /**
     * Update carico cognitivo
     */
    updateCognitiveLoad(container, card) {
        // Simula analisi carico cognitivo basata su difficoltà e performance
        const loadLevel = this.calculateCognitiveLoad(card);
        const loadElement = container.querySelector('#load-level');
        const cognitiveStatus = container.querySelector('#cognitive-load');
        
        loadElement.textContent = loadLevel.text;
        cognitiveStatus.className = `status-indicator ${loadLevel.level}`;
        
        // Update focus level (simulated brain rot recovery metric)
        const focusLevel = Math.max(60, 100 - (this.userStats.incorrect * 5));
        container.querySelector('#focus-level').textContent = `${focusLevel}%`;
    }
    
    /**
     * Calcola carico cognitivo
     */
    calculateCognitiveLoad(card) {
        const difficulty = card.difficulty;
        const userPerformance = this.userStats.correct / (this.userStats.correct + this.userStats.incorrect + 1);
        
        if (difficulty === 'hard' && userPerformance < 0.6) {
            return { level: 'high', text: 'Alto' };
        } else if (difficulty === 'medium' || userPerformance < 0.8) {
            return { level: 'medium', text: 'Moderato' };
        } else {
            return { level: 'optimal', text: 'Ottimale' };
        }
    }
    
    /**
     * Setup integrazione TARES
     */
    setupTARESIntegration(container, artifact) {
        const taresPanel = container.querySelector('#tares-panel');
        taresPanel.style.display = 'block';
        
        // Messaggi TARES contestuali
        this.showTARESMessage(container, 
            "🤖 Ciao! Sono qui per aiutarti nell'apprendimento. Adatterò le carte in base al tuo progresso!"
        );
    }
    
    /**
     * Setup pulsanti TARES
     */
    setupTARESButtons(container, artifact) {
        // Adatta difficoltà
        container.querySelector('#adapt-difficulty').addEventListener('click', () => {
            this.adaptDifficulty(container, artifact);
        });
        
        // Spiega concetto
        container.querySelector('#explain-concept').addEventListener('click', () => {
            this.explainConcept(container);
        });
        
        // Connessioni cosmiche
        container.querySelector('#show-connections').addEventListener('click', () => {
            this.showCosmicConnections(container);
        });
    }
    
    /**
     * Mostra messaggio TARES
     */
    showTARESMessage(container, message) {
        const suggestionsPanel = container.querySelector('#tares-suggestions');
        suggestionsPanel.innerHTML = `
            <div class="tares-message">
                <div class="message-icon">🤖</div>
                <div class="message-text">${message}</div>
            </div>
        `;
    }
    
    /**
     * Adatta difficoltà con TARES
     */
    adaptDifficulty(container, artifact) {
        const currentCard = this.cardData[this.currentCardIndex];
        const userLevel = this.assessUserLevel();
        
        // Personalizza carta basata su profilo utente
        if (userLevel === 'beginner') {
            this.showTARESMessage(container, 
                "📚 Ho semplificato il concetto per te. Focalizzati sui punti chiave!");
        } else if (userLevel === 'advanced') {
            this.showTARESMessage(container, 
                "🚀 Sei pronto per approfondimenti! Ti aggiungo dettagli neuroscienti");
        }
        
        // Aggiorna visualizzazione carta
        this.updateCardForLevel(container, currentCard, userLevel);
    }
    
    /**
     * Spiega concetto con TARES
     */
    explainConcept(container) {
        const currentCard = this.cardData[this.currentCardIndex];
        const explanation = this.generateExplanation(currentCard);
        
        this.showTARESMessage(container, explanation);
    }
    
    /**
     * Connessioni cosmiche
     */
    showCosmicConnections(container) {
        const currentCard = this.cardData[this.currentCardIndex];
        const connections = this.generateCosmicConnections(currentCard);
        
        this.showTARESMessage(container, connections);
    }
    
    /**
     * Genera spiegazione
     */
    generateExplanation(card) {
        const explanations = {
            'brain-rot-basics': "🧠 Il brain rot è come un 'inceppamento' del sistema cognitivo. Immagina il cervello come un computer che rallenta per troppi programmi aperti!",
            'symptoms': "⚠️ I sintomi del brain rot sono segnali che il cervello invia per dire 'ho bisogno di una pausa!'. Come quando lo smartphone si surriscalda.",
            'metodologie': "🛠️ Le metodologie anti-brain rot sono come 'palestra per il cervello'. Allenano specifiche aree cognitive con esercizi mirati.",
            'neuroscience': "⚗️ La neuroplasticità è il 'superpotere' del cervello: riesce a rimodellarsi e riparare i danni. È la base di ogni apprendimento!",
            'assessment': "📊 Valutare i progressi è essenziale! Come un atleta monitora le performance, noi monitoriamo il recupero cognitivo."
        };
        
        return explanations[card.category] || "💡 Questo concetto si basa sui principi delle neuroscienze cognitive. Ogni dettaglio ha una base scientifica!";
    }
    
    /**
     * Genera connessioni cosmiche
     */
    generateCosmicConnections(card) {
        const connections = {
            'brain-rot-basics': "🌌 Come l'universo tende verso l'entropia, anche la mente senza struttura tende al caos. Ma come le stelle si formano dal gas disperso, possiamo riorganizzare il nostro focus!",
            'symptoms': "⭐ I sintomi del brain rot sono come le radiazioni che rivelano buchi neri invisibili: segnali che indicano qualcosa di profondo che sta cambiando nella nostra galassia mentale.",
            'metodologie': "🌟 Le metodologie sono come le leggi fisiche che governano la formazione delle galassie: principi universali che creano ordine dal caos cognitivo.",
            'neuroscience': "🔭 La neuroplasticità riflette la dinamica cosmica: come l'universo si espande e evolve, anche il cervello è in costante trasformazione e crescita.",
            'assessment': "🛸 Misurare il progresso cognitivo è come l'astronomia: osserviamo segnali distanti per comprendere fenomeni complessi e invisibili."
        };
        
        return connections[card.category] || "✨ Ogni concetto che apprendi è come una nuova stella nella costellazione della tua conoscenza!";
    }
    
    /**
     * Utility methods
     */
    getDifficultyEmoji(difficulty) {
        const emojis = {
            'easy': '🟢',
            'medium': '🟡', 
            'hard': '🔴',
            'expert': '🟣'
        };
        return emojis[difficulty] || '⚪';
    }
    
    assessUserLevel() {
        const performance = this.userStats.correct / (this.userStats.correct + this.userStats.incorrect + 1);
        if (performance > 0.8) return 'advanced';
        if (performance > 0.6) return 'intermediate';
        return 'beginner';
    }
    
    updateProgress(container) {
        container.querySelector('#cards-completed').textContent = this.currentCardIndex;
        container.querySelector('#total-cards').textContent = this.totalCards;
        container.querySelector('#current-streak').textContent = this.userStats.streak;
    }
    
    setupSessionControls(container, artifact) {
        // Implementa controlli di sessione
    }
    
    setupKeyboardShortcuts(container) {
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                this.flipCard(container);
            }
        });
    }
    
    startSessionTimer(container) {
        setInterval(() => {
            const elapsed = Math.floor((Date.now() - this.sessionStartTime) / 1000);
            const minutes = Math.floor(elapsed / 60);
            const seconds = elapsed % 60;
            container.querySelector('#session-time').textContent = 
                `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }, 1000);
    }
    
    startCognitiveMonitoring(container) {
        // Monitora pattern di risposta per rilevare affaticamento cognitivo
        setInterval(() => {
            this.assessCognitiveFatigue(container);
        }, 30000);
    }
    
    assessCognitiveFatigue(container) {
        // Logica per rilevare affaticamento e suggerire pause
        const sessionTime = (Date.now() - this.sessionStartTime) / 1000 / 60; // minuti
        
        if (sessionTime > 20 && this.userStats.streak < 2) {
            this.showTARESMessage(container, 
                "🛑 Il tuo cervello sembra affaticato. Ti consiglio una pausa di 5 minuti per ottimizzare l'apprendimento!"
            );
        }
    }
    
    saveProgress(artifact) {
        artifact.data.userStats = this.userStats;
        artifact.data.cardProgress = this.cardData.map(card => ({
            id: card.id,
            repetitionData: card.repetitionData
        }));
    }
    
    endSession(container) {
        this.showTARESMessage(container, 
            `🎉 Sessione completata! Hai processato ${this.currentCardIndex} carte con ${this.userStats.streak} di streak finale. Ottimo lavoro per la neuroplasticità!`
        );
    }
}

/**
 * Algoritmo Spaced Repetition per NeuroCards
 */
class SpacedRepetitionAlgorithm {
    
    sortCardsByPriority(cards, userProfile) {
        return cards.sort((a, b) => {
            const priorityA = this.calculatePriority(a, userProfile);
            const priorityB = this.calculatePriority(b, userProfile);
            return priorityB - priorityA; // Priorità più alta per prima
        });
    }
    
    calculatePriority(card, userProfile) {
        const rep = card.repetitionData;
        const daysSinceReview = this.daysSince(rep.lastReviewed);
        
        // Priorità basata su: tempo dall'ultima revisione, difficoltà, ease factor
        let priority = daysSinceReview * (1 / rep.easeFactor);
        
        // Boost per carte brain rot specifiche
        if (card.category.includes('brain-rot')) {
            priority *= 1.5;
        }
        
        return priority;
    }
    
    updateCardData(card, userDifficulty) {
        const rep = card.repetitionData;
        rep.reviewCount++;
        rep.lastReviewed = new Date().toISOString();
        
        // Aggiorna ease factor e intervallo basato su performance
        switch (userDifficulty) {
            case 'perfect':
                rep.easeFactor = Math.min(rep.easeFactor + 0.15, 3.0);
                rep.interval = Math.ceil(rep.interval * rep.easeFactor);
                break;
            case 'easy':
                rep.easeFactor = Math.min(rep.easeFactor + 0.1, 3.0);
                rep.interval = Math.ceil(rep.interval * rep.easeFactor);
                break;
            case 'medium':
                rep.interval = Math.ceil(rep.interval * rep.easeFactor);
                break;
            case 'hard':
                rep.easeFactor = Math.max(rep.easeFactor - 0.2, 1.3);
                rep.interval = Math.max(Math.ceil(rep.interval * 0.8), 1);
                break;
        }
    }
    
    daysSince(date) {
        if (!date) return 999; // Mai revisionato
        return Math.floor((Date.now() - new Date(date).getTime()) / (1000 * 60 * 60 * 24));
    }
}

// Export
window.NeuroCardsRenderer = NeuroCardsRenderer;
export default NeuroCardsRenderer;