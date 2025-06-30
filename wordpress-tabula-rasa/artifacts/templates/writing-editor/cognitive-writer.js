/**
 * CognitiveWriter - Editor Intelligente per Miglioramento Scrittura
 * Sistema avanzato per rilevare e correggere pattern brain rot nella scrittura
 * Integrato con metodologie Gabriele Balog e sistema TARES
 */

class CognitiveWriterRenderer {
    constructor() {
        this.analysisEngine = new CognitiveAnalysisEngine();
        this.brainRotDetector = new BrainRotPatternDetector();
        this.suggestionSystem = new IntelligentSuggestionSystem();
        this.userProfile = this.loadUserProfile();
        this.realtimeAnalysis = true;
        this.analysisDelay = 1000; // ms
        this.analysisTimer = null;
        this.currentDocument = {
            text: '',
            analysis: {},
            suggestions: [],
            cognitiveMetrics: {}
        };
    }
    
    /**
     * Renderizza CognitiveWriter
     */
    async render(artifact, template) {
        const container = document.createElement('div');
        container.className = 'cognitive-writer-system';
        container.innerHTML = this.getCognitiveWriterHTML(artifact);
        
        // Inizializza componenti
        await this.initializeComponents(container, artifact);
        
        // Setup comportamenti
        this.initializeBehaviors(container, artifact);
        
        // Setup integrazione TARES
        if (artifact.config.taresIntegration) {
            this.setupTARESIntegration(container, artifact);
        }
        
        // Carica documento se presente
        if (artifact.data.document) {
            this.loadDocument(container, artifact.data.document);
        }
        
        return container;
    }
    
    /**
     * HTML structure per CognitiveWriter
     */
    getCognitiveWriterHTML(artifact) {
        return `
            <div class="cognitive-writer-container">
                <!-- Header con metriche cognitive -->
                <div class="cognitive-header">
                    <div class="cognitive-metrics">
                        <div class="metric-item">
                            <span class="metric-icon">🧠</span>
                            <span class="metric-label">Carico Cognitivo</span>
                            <span class="metric-value" id="cognitive-load">Basso</span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-icon">⚡</span>
                            <span class="metric-label">Brain Rot Level</span>
                            <span class="metric-value" id="brain-rot-level">0%</span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-icon">📊</span>
                            <span class="metric-label">Chiarezza</span>
                            <span class="metric-value" id="clarity-score">85%</span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-icon">🎯</span>
                            <span class="metric-label">Focus</span>
                            <span class="metric-value" id="focus-indicator">Alto</span>
                        </div>
                    </div>
                    <div class="writer-controls">
                        <button class="control-btn" id="analysis-toggle">
                            <span class="btn-icon">🔍</span>
                            <span class="btn-text">Analisi Real-time</span>
                        </button>
                        <button class="control-btn" id="brain-rot-scan">
                            <span class="btn-icon">🧠</span>
                            <span class="btn-text">Scan Brain Rot</span>
                        </button>
                        <button class="control-btn" id="tares-assist">
                            <span class="btn-icon">🤖</span>
                            <span class="btn-text">TARES Assistant</span>
                        </button>
                    </div>
                </div>
                
                <!-- Editor principale -->
                <div class="writer-main">
                    <div class="editor-section">
                        <!-- Toolbar -->
                        <div class="editor-toolbar">
                            <div class="format-tools">
                                <button class="tool-btn" data-command="bold">
                                    <strong>B</strong>
                                </button>
                                <button class="tool-btn" data-command="italic">
                                    <em>I</em>
                                </button>
                                <button class="tool-btn" data-command="underline">
                                    <u>U</u>
                                </button>
                                <div class="tool-separator"></div>
                                <button class="tool-btn cognitive-tool" id="simplify-text">
                                    🔄 Semplifica
                                </button>
                                <button class="tool-btn cognitive-tool" id="enhance-clarity">
                                    ✨ Chiarezza
                                </button>
                                <button class="tool-btn cognitive-tool" id="reduce-complexity">
                                    📉 Riduci Complessità
                                </button>
                            </div>
                            <div class="analysis-tools">
                                <button class="analysis-btn" id="word-count">
                                    <span id="word-count-display">0 parole</span>
                                </button>
                                <button class="analysis-btn" id="reading-time">
                                    <span id="reading-time-display">0 min</span>
                                </button>
                                <button class="analysis-btn" id="complexity-level">
                                    <span id="complexity-display">Semplice</span>
                                </button>
                            </div>
                        </div>
                        
                        <!-- Area di scrittura -->
                        <div class="editor-area">
                            <div class="editor-content" 
                                 contenteditable="true" 
                                 id="cognitive-editor"
                                 placeholder="Inizia a scrivere qui... CognitiveWriter analizzerà il tuo testo in tempo reale per migliorare chiarezza e rilevare pattern brain rot.">
                            </div>
                            <div class="editor-overlay" id="analysis-overlay">
                                <!-- Evidenziazioni e annotazioni dinamiche -->
                            </div>
                        </div>
                    </div>
                    
                    <!-- Pannello analisi laterale -->
                    <div class="analysis-panel" id="analysis-panel">
                        <!-- Brain Rot Detection -->
                        <div class="analysis-section brain-rot-detection">
                            <div class="section-header">
                                <h3>🧠 Rilevamento Brain Rot</h3>
                                <span class="section-status" id="brain-rot-status">Scansione...</span>
                            </div>
                            <div class="section-content" id="brain-rot-results">
                                <div class="detection-metric">
                                    <label>Pattern Problematici</label>
                                    <div class="metric-bar">
                                        <div class="metric-fill" id="problematic-patterns" style="width: 0%"></div>
                                    </div>
                                    <span class="metric-text">0 rilevati</span>
                                </div>
                                <div class="detection-metric">
                                    <label>Complessità Eccessiva</label>
                                    <div class="metric-bar">
                                        <div class="metric-fill" id="complexity-excess" style="width: 0%"></div>
                                    </div>
                                    <span class="metric-text">Ottimale</span>
                                </div>
                                <div class="detection-metric">
                                    <label>Frammentazione Idee</label>
                                    <div class="metric-bar">
                                        <div class="metric-fill" id="idea-fragmentation" style="width: 0%"></div>
                                    </div>
                                    <span class="metric-text">Coerente</span>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Suggerimenti Intelligenti -->
                        <div class="analysis-section suggestions">
                            <div class="section-header">
                                <h3>💡 Suggerimenti Intelligenti</h3>
                                <span class="section-status" id="suggestions-count">0</span>
                            </div>
                            <div class="section-content" id="suggestions-list">
                                <!-- Suggerimenti generati dinamicamente -->
                            </div>
                        </div>
                        
                        <!-- Analisi Linguistica -->
                        <div class="analysis-section linguistic-analysis">
                            <div class="section-header">
                                <h3>📊 Analisi Linguistica</h3>
                                <button class="section-toggle" id="toggle-linguistic">▼</button>
                            </div>
                            <div class="section-content" id="linguistic-content">
                                <div class="linguistic-metric">
                                    <label>Lunghezza Media Frasi</label>
                                    <span class="metric-value" id="avg-sentence-length">0 parole</span>
                                    <div class="metric-indicator" id="sentence-length-indicator"></div>
                                </div>
                                <div class="linguistic-metric">
                                    <label>Varietà Lessicale</label>
                                    <span class="metric-value" id="lexical-diversity">0%</span>
                                    <div class="metric-indicator" id="diversity-indicator"></div>
                                </div>
                                <div class="linguistic-metric">
                                    <label>Indice Leggibilità</label>
                                    <span class="metric-value" id="readability-index">0</span>
                                    <div class="metric-indicator" id="readability-indicator"></div>
                                </div>
                                <div class="linguistic-metric">
                                    <label>Densità Concettuale</label>
                                    <span class="metric-value" id="concept-density">Bassa</span>
                                    <div class="metric-indicator" id="density-indicator"></div>
                                </div>
                            </div>
                        </div>
                        
                        <!-- TARES Integration -->
                        <div class="analysis-section tares-integration" id="tares-section" style="display: none;">
                            <div class="section-header">
                                <h3>🤖 TARES Cognitive Assistant</h3>
                                <span class="section-status">Attivo</span>
                            </div>
                            <div class="section-content">
                                <div class="tares-chat" id="tares-chat">
                                    <div class="chat-messages" id="tares-messages">
                                        <!-- Messaggi TARES -->
                                    </div>
                                    <div class="chat-input">
                                        <input type="text" 
                                               id="tares-input" 
                                               placeholder="Chiedi a TARES consigli sulla scrittura...">
                                        <button id="tares-send">📤</button>
                                    </div>
                                </div>
                                <div class="tares-quick-actions">
                                    <button class="tares-action" id="personalize-suggestions">
                                        🎯 Personalizza Suggerimenti
                                    </button>
                                    <button class="tares-action" id="explain-analysis">
                                        💭 Spiega Analisi
                                    </button>
                                    <button class="tares-action" id="cosmic-connections">
                                        🌌 Connessioni Cosmiche
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Footer con statistiche sessione -->
                <div class="cognitive-footer">
                    <div class="session-stats">
                        <span class="stat-item">
                            <span class="stat-icon">⏱️</span>
                            <span class="stat-value" id="session-time">00:00</span>
                        </span>
                        <span class="stat-item">
                            <span class="stat-icon">📝</span>
                            <span class="stat-value" id="words-typed">0 parole scritte</span>
                        </span>
                        <span class="stat-item">
                            <span class="stat-icon">🎯</span>
                            <span class="stat-value" id="improvements-made">0 miglioramenti</span>
                        </span>
                        <span class="stat-item">
                            <span class="stat-icon">🧠</span>
                            <span class="stat-value" id="cognitive-improvement">+0% chiarezza</span>
                        </span>
                    </div>
                    <div class="footer-actions">
                        <button class="footer-btn" id="export-document">
                            📤 Esporta
                        </button>
                        <button class="footer-btn" id="save-progress">
                            💾 Salva Progresso
                        </button>
                        <button class="footer-btn" id="share-analysis">
                            🔗 Condividi Analisi
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
    
    /**
     * Inizializza componenti
     */
    async initializeComponents(container, artifact) {
        // Carica user profile per personalizzazione
        await this.loadUserProfile();
        
        // Inizializza motori di analisi
        this.analysisEngine.initialize(this.userProfile);
        this.brainRotDetector.initialize();
        this.suggestionSystem.initialize();
        
        // Setup editor
        this.setupEditor(container);
        
        console.log('🖊️ CognitiveWriter components initialized');
    }
    
    /**
     * Inizializza comportamenti
     */
    initializeBehaviors(container, artifact) {
        const editor = container.querySelector('#cognitive-editor');
        
        // Real-time analysis on typing
        editor.addEventListener('input', (e) => {
            this.scheduleAnalysis(container);
            this.updateBasicMetrics(container);
        });
        
        // Toolbar actions
        this.setupToolbarActions(container);
        
        // Analysis controls
        this.setupAnalysisControls(container);
        
        // Keyboard shortcuts
        this.setupKeyboardShortcuts(container);
        
        // Session tracking
        this.startSessionTracking(container);
        
        // Auto-save
        this.setupAutoSave(container, artifact);
    }
    
    /**
     * Setup editor avanzato
     */
    setupEditor(container) {
        const editor = container.querySelector('#cognitive-editor');
        
        // Custom placeholder behavior
        editor.addEventListener('focus', () => {
            if (editor.textContent.trim() === '') {
                editor.innerHTML = '';
            }
        });
        
        // Prevent paste of formatted content 
        editor.addEventListener('paste', (e) => {
            e.preventDefault();
            const text = e.clipboardData.getData('text/plain');
            document.execCommand('insertText', false, text);
        });
        
        // Track selection for contextual suggestions
        editor.addEventListener('selectionchange', () => {
            this.handleSelectionChange(container);
        });
    }
    
    /**
     * Analisi programmata (debounced)
     */
    scheduleAnalysis(container) {
        clearTimeout(this.analysisTimer);
        
        if (this.realtimeAnalysis) {
            this.analysisTimer = setTimeout(() => {
                this.performFullAnalysis(container);
            }, this.analysisDelay);
        }
    }
    
    /**
     * Analisi completa del testo
     */
    async performFullAnalysis(container) {
        const editor = container.querySelector('#cognitive-editor');
        const text = editor.textContent;
        
        if (!text.trim()) {
            this.resetAnalysis(container);
            return;
        }
        
        try {
            // Analisi cognitive di base
            const cognitiveAnalysis = await this.analysisEngine.analyzeCognitive(text);
            
            // Rilevamento brain rot
            const brainRotAnalysis = await this.brainRotDetector.detectPatterns(text);
            
            // Analisi linguistica
            const linguisticAnalysis = await this.analysisEngine.analyzeLinguistic(text);
            
            // Generazione suggerimenti
            const suggestions = await this.suggestionSystem.generateSuggestions(
                text, 
                cognitiveAnalysis, 
                brainRotAnalysis, 
                this.userProfile
            );
            
            // Update UI
            this.updateAnalysisResults(container, {
                cognitive: cognitiveAnalysis,
                brainRot: brainRotAnalysis,
                linguistic: linguisticAnalysis,
                suggestions: suggestions
            });
            
            // Store results
            this.currentDocument.text = text;
            this.currentDocument.analysis = {
                cognitive: cognitiveAnalysis,
                brainRot: brainRotAnalysis,
                linguistic: linguisticAnalysis
            };
            this.currentDocument.suggestions = suggestions;
            
        } catch (error) {
            console.error('Analysis failed:', error);
            this.showAnalysisError(container, error);
        }
    }
    
    /**
     * Update risultati analisi nell'UI
     */
    updateAnalysisResults(container, results) {
        // Update header metrics
        this.updateHeaderMetrics(container, results);
        
        // Update brain rot detection
        this.updateBrainRotResults(container, results.brainRot);
        
        // Update suggestions
        this.updateSuggestionsList(container, results.suggestions);
        
        // Update linguistic analysis
        this.updateLinguisticAnalysis(container, results.linguistic);
        
        // Update editor overlay with highlights
        this.updateEditorHighlights(container, results);
    }
    
    /**
     * Update metriche header
     */
    updateHeaderMetrics(container, results) {
        const cognitiveLoad = this.calculateCognitiveLoad(results);
        const brainRotLevel = results.brainRot.overallScore;
        const clarityScore = results.cognitive.clarityScore;
        const focusLevel = results.cognitive.focusLevel;
        
        container.querySelector('#cognitive-load').textContent = cognitiveLoad.label;
        container.querySelector('#brain-rot-level').textContent = `${Math.round(brainRotLevel)}%`;
        container.querySelector('#clarity-score').textContent = `${Math.round(clarityScore)}%`;
        container.querySelector('#focus-indicator').textContent = focusLevel;
        
        // Color coding
        this.updateMetricColors(container, {
            cognitiveLoad: cognitiveLoad.level,
            brainRotLevel: brainRotLevel,
            clarityScore: clarityScore,
            focusLevel: focusLevel
        });
    }
    
    /**
     * Update risultati brain rot
     */
    updateBrainRotResults(container, brainRotData) {
        const problematicPatterns = brainRotData.problematicPatterns.length;
        const complexityExcess = brainRotData.complexityExcess;
        const ideaFragmentation = brainRotData.ideaFragmentation;
        
        // Update progress bars
        container.querySelector('#problematic-patterns').style.width = `${Math.min(problematicPatterns * 10, 100)}%`;
        container.querySelector('#complexity-excess').style.width = `${complexityExcess}%`;
        container.querySelector('#idea-fragmentation').style.width = `${ideaFragmentation}%`;
        
        // Update text
        container.querySelector('#problematic-patterns').nextElementSibling.textContent = 
            `${problematicPatterns} rilevati`;
        container.querySelector('#complexity-excess').nextElementSibling.textContent = 
            complexityExcess > 70 ? 'Eccessiva' : complexityExcess > 40 ? 'Moderata' : 'Ottimale';
        container.querySelector('#idea-fragmentation').nextElementSibling.textContent = 
            ideaFragmentation > 60 ? 'Frammentato' : 'Coerente';
    }
    
    /**
     * Update lista suggerimenti
     */
    updateSuggestionsList(container, suggestions) {
        const suggestionsList = container.querySelector('#suggestions-list');
        container.querySelector('#suggestions-count').textContent = suggestions.length;
        
        if (suggestions.length === 0) {
            suggestionsList.innerHTML = `
                <div class="no-suggestions">
                    <span class="no-suggestions-icon">✅</span>
                    <span class="no-suggestions-text">Ottimo! Non ho rilevato problemi nel tuo testo.</span>
                </div>
            `;
            return;
        }
        
        suggestionsList.innerHTML = suggestions.map(suggestion => `
            <div class="suggestion-item ${suggestion.priority}" data-suggestion-id="${suggestion.id}">
                <div class="suggestion-header">
                    <span class="suggestion-type">${this.getSuggestionIcon(suggestion.type)}</span>
                    <span class="suggestion-title">${suggestion.title}</span>
                    <span class="suggestion-priority">${suggestion.priority}</span>
                </div>
                <div class="suggestion-content">
                    <p class="suggestion-description">${suggestion.description}</p>
                    ${suggestion.example ? `
                        <div class="suggestion-example">
                            <div class="example-before">
                                <label>Prima:</label>
                                <span>${suggestion.example.before}</span>
                            </div>
                            <div class="example-after">
                                <label>Dopo:</label>
                                <span>${suggestion.example.after}</span>
                            </div>
                        </div>
                    ` : ''}
                </div>
                <div class="suggestion-actions">
                    <button class="suggestion-btn apply" onclick="cognitiveWriter.applySuggestion('${suggestion.id}')">
                        ✅ Applica
                    </button>
                    <button class="suggestion-btn dismiss" onclick="cognitiveWriter.dismissSuggestion('${suggestion.id}')">
                        ❌ Ignora
                    </button>
                    <button class="suggestion-btn explain" onclick="cognitiveWriter.explainSuggestion('${suggestion.id}')">
                        💡 Spiega
                    </button>
                </div>
            </div>
        `).join('');
    }
    
    /**
     * Setup integrazione TARES
     */
    setupTARESIntegration(container, artifact) {
        const taresSection = container.querySelector('#tares-section');
        taresSection.style.display = 'block';
        
        // Messaggio di benvenuto TARES
        this.addTARESMessage(container, 
            "🤖 Ciao! Sono qui per aiutarti a migliorare la tua scrittura. Scriverò insieme a te analizzando il testo per chiarezza e rilevando pattern brain rot!"
        );
        
        // Setup chat TARES
        this.setupTARESChat(container);
        
        // Setup quick actions
        this.setupTARESQuickActions(container);
    }
    
    /**
     * Setup chat TARES
     */
    setupTARESChat(container) {
        const taresInput = container.querySelector('#tares-input');
        const taresSend = container.querySelector('#tares-send');
        
        const sendMessage = () => {
            const message = taresInput.value.trim();
            if (message) {
                this.addTARESMessage(container, message, 'user');
                this.processTARESMessage(container, message);
                taresInput.value = '';
            }
        };
        
        taresSend.addEventListener('click', sendMessage);
        taresInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    /**
     * Aggiungi messaggio TARES
     */
    addTARESMessage(container, message, sender = 'tares') {
        const messagesContainer = container.querySelector('#tares-messages');
        const messageElement = document.createElement('div');
        messageElement.className = `tares-message ${sender}`;
        
        messageElement.innerHTML = `
            <div class="message-avatar">${sender === 'tares' ? '🤖' : '👤'}</div>
            <div class="message-content">${message}</div>
            <div class="message-time">${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
        `;
        
        messagesContainer.appendChild(messageElement);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    /**
     * Processa messaggio TARES
     */
    async processTARESMessage(container, message) {
        // Simula thinking
        this.addTARESMessage(container, "🤔 Sto analizzando...", 'tares');
        
        setTimeout(() => {
            // Remove thinking message
            const messages = container.querySelector('#tares-messages');
            messages.removeChild(messages.lastChild);
            
            // Generate response
            const response = this.generateTARESResponse(message);
            this.addTARESMessage(container, response, 'tares');
        }, 1500);
    }
    
    /**
     * Genera risposta TARES
     */
    generateTARESResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        if (lowerMessage.includes('chiar') || lowerMessage.includes('semplic')) {
            return "💡 Per migliorare la chiarezza, prova a: 1) Usare frasi più brevi (max 20 parole), 2) Evitare termini tecnici senza spiegazione, 3) Strutturare il discorso con connettori logici. Vuoi che analizzi una frase specifica?";
        }
        
        if (lowerMessage.includes('brain rot') || lowerMessage.includes('concentra')) {
            return "🧠 Il brain rot si manifesta nella scrittura con: frammentazione delle idee, uso eccessivo di filler words, strutture sintattiche caotiche. Ti consiglio di fare pause regolari e rileggere ogni paragrafo per mantenere la coerenza.";
        }
        
        if (lowerMessage.includes('sugger') || lowerMessage.includes('consigl')) {
            return "🎯 Ecco alcuni consigli personalizzati per il tuo stile: inizia con un'idea per paragrafo, usa la regola '1 idea = 1 frase principale + dettagli', e applica la tecnica del 'reverse outlining' per verificare la logica del testo.";
        }
        
        if (lowerMessage.includes('cosmic') || lowerMessage.includes('connession')) {
            return "🌌 Ogni parola che scrivi è come una stella che si forma nella nebulosa delle tue idee! La chiarezza nasce dall'ordine cosmico: come le galassie seguono leggi fisiche, anche il tuo testo segue leggi cognitive che guidano il lettore attraverso l'universo del tuo pensiero.";
        }
        
        return "🤖 Interessante! Sto analizzando il contesto del tuo testo per offrirti suggerimenti personalizzati. Nel frattempo, continua a scrivere - il feedback migliorerà con più contenuto da analizzare!";
    }
    
    /**
     * Utility methods
     */
    getSuggestionIcon(type) {
        const icons = {
            'clarity': '💡',
            'brain-rot': '🧠',
            'complexity': '📉',
            'structure': '🏗️',
            'vocabulary': '📚',
            'flow': '🌊'
        };
        return icons[type] || '💭';
    }
    
    calculateCognitiveLoad(results) {
        const load = (
            results.cognitive.complexityScore * 0.4 +
            results.brainRot.overallScore * 0.3 +
            (100 - results.cognitive.clarityScore) * 0.3
        );
        
        if (load > 70) return { level: 'high', label: 'Alto' };
        if (load > 40) return { level: 'medium', label: 'Moderato' };
        return { level: 'low', label: 'Basso' };
    }
    
    updateBasicMetrics(container) {
        const editor = container.querySelector('#cognitive-editor');
        const text = editor.textContent;
        const words = text.trim().split(/\s+/).filter(word => word.length > 0);
        const readingTime = Math.ceil(words.length / 200); // 200 wpm average
        
        container.querySelector('#word-count-display').textContent = `${words.length} parole`;
        container.querySelector('#reading-time-display').textContent = `${readingTime} min`;
        container.querySelector('#words-typed').textContent = `${words.length} parole scritte`;
    }
    
    setupToolbarActions(container) {
        // Format buttons
        container.querySelectorAll('.tool-btn[data-command]').forEach(btn => {
            btn.addEventListener('click', () => {
                const command = btn.dataset.command;
                document.execCommand(command, false, null);
            });
        });
        
        // Cognitive tools
        container.querySelector('#simplify-text').addEventListener('click', () => {
            this.simplifySelectedText(container);
        });
        
        container.querySelector('#enhance-clarity').addEventListener('click', () => {
            this.enhanceClarity(container);
        });
        
        container.querySelector('#reduce-complexity').addEventListener('click', () => {
            this.reduceComplexity(container);
        });
    }
    
    setupAnalysisControls(container) {
        container.querySelector('#analysis-toggle').addEventListener('click', () => {
            this.toggleRealtimeAnalysis(container);
        });
        
        container.querySelector('#brain-rot-scan').addEventListener('click', () => {
            this.performBrainRotScan(container);
        });
        
        container.querySelector('#tares-assist').addEventListener('click', () => {
            this.toggleTARESPanel(container);
        });
    }
    
    loadUserProfile() {
        try {
            const saved = localStorage.getItem('cognitive_writer_profile');
            return saved ? JSON.parse(saved) : this.getDefaultProfile();
        } catch {
            return this.getDefaultProfile();
        }
    }
    
    getDefaultProfile() {
        return {
            writingLevel: 'intermediate',
            preferredComplexity: 'medium',
            brainRotSensitivity: 'high',
            suggestionStyle: 'gentle',
            focusAreas: ['clarity', 'structure'],
            personalizedFeedback: true
        };
    }
}

/**
 * Cognitive Analysis Engine
 */
class CognitiveAnalysisEngine {
    
    initialize(userProfile) {
        this.userProfile = userProfile;
        this.analysisCache = new Map();
    }
    
    async analyzeCognitive(text) {
        const sentences = this.splitIntoSentences(text);
        const words = this.splitIntoWords(text);
        
        return {
            complexityScore: this.calculateComplexityScore(sentences, words),
            clarityScore: this.calculateClarityScore(text),
            focusLevel: this.assessFocusLevel(text),
            cognitiveLoad: this.estimateCognitiveLoad(text),
            readabilityIndex: this.calculateReadabilityIndex(sentences, words)
        };
    }
    
    async analyzeLinguistic(text) {
        const sentences = this.splitIntoSentences(text);
        const words = this.splitIntoWords(text);
        
        return {
            avgSentenceLength: this.calculateAvgSentenceLength(sentences),
            lexicalDiversity: this.calculateLexicalDiversity(words),
            readabilityIndex: this.calculateReadabilityIndex(sentences, words),
            conceptDensity: this.assessConceptDensity(text)
        };
    }
    
    // Implementation methods...
    splitIntoSentences(text) {
        return text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    }
    
    splitIntoWords(text) {
        return text.toLowerCase().match(/\b\w+\b/g) || [];
    }
    
    calculateComplexityScore(sentences, words) {
        const avgSentenceLength = sentences.reduce((sum, s) => sum + s.split(/\s+/).length, 0) / sentences.length;
        const longWords = words.filter(w => w.length > 6).length;
        const complexity = (avgSentenceLength * 2 + (longWords / words.length) * 100) / 3;
        return Math.min(complexity, 100);
    }
    
    calculateClarityScore(text) {
        // Simplified clarity scoring
        const fillerWords = (text.match(/\b(um|uh|like|you know|actually|basically)\b/gi) || []).length;
        const unclearPhrases = (text.match(/\b(thing|stuff|whatever|kinda|sorta)\b/gi) || []).length;
        const wordCount = text.split(/\s+/).length;
        
        const clarityDeductions = ((fillerWords + unclearPhrases) / wordCount) * 100;
        return Math.max(100 - clarityDeductions * 5, 0);
    }
    
    assessFocusLevel(text) {
        const topicConsistency = this.analyzTopicConsistency(text);
        if (topicConsistency > 0.8) return 'Alto';
        if (topicConsistency > 0.6) return 'Medio';
        return 'Basso';
    }
    
    analyzTopicConsistency(text) {
        // Simplified topic consistency analysis
        return 0.75; // Placeholder
    }
    
    estimateCognitiveLoad(text) {
        // Estimate based on complexity and clarity
        return 'Moderato'; // Placeholder
    }
    
    calculateReadabilityIndex(sentences, words) {
        // Flesch Reading Ease approximation
        const avgSentenceLength = sentences.reduce((sum, s) => sum + s.split(/\s+/).length, 0) / sentences.length;
        const avgSyllables = words.reduce((sum, w) => sum + this.countSyllables(w), 0) / words.length;
        
        return 206.835 - (1.015 * avgSentenceLength) - (84.6 * avgSyllables);
    }
    
    countSyllables(word) {
        // Simplified syllable counting
        return Math.max(1, word.match(/[aeiouy]+/gi)?.length || 1);
    }
    
    calculateAvgSentenceLength(sentences) {
        const totalWords = sentences.reduce((sum, s) => sum + s.split(/\s+/).length, 0);
        return totalWords / sentences.length;
    }
    
    calculateLexicalDiversity(words) {
        const uniqueWords = new Set(words).size;
        return (uniqueWords / words.length) * 100;
    }
    
    assessConceptDensity(text) {
        // Placeholder for concept density analysis
        return 'Media';
    }
}

/**
 * Brain Rot Pattern Detector
 */
class BrainRotPatternDetector {
    
    initialize() {
        this.brainRotPatterns = {
            fillerWords: /\b(like|literally|basically|actually|you know|I mean|kinda|sorta)\b/gi,
            vagueTerms: /\b(thing|stuff|whatever|things|everything|nothing|something)\b/gi,
            uncertaintyMarkers: /\b(maybe|perhaps|I think|I guess|probably|possibly)\b/gi,
            repetitiveStructures: /\b(\w+)\s+\1\b/gi,
            fragmentedThoughts: /\b(and|but|so|then)\s*[,.]?\s*(and|but|so|then)\b/gi
        };
    }
    
    async detectPatterns(text) {
        const problematicPatterns = [];
        let overallScore = 0;
        
        // Detect each pattern type
        for (const [patternType, regex] of Object.entries(this.brainRotPatterns)) {
            const matches = text.match(regex) || [];
            if (matches.length > 0) {
                problematicPatterns.push({
                    type: patternType,
                    count: matches.length,
                    examples: matches.slice(0, 3), // First 3 examples
                    severity: this.calculateSeverity(patternType, matches.length, text.length)
                });
            }
        }
        
        // Calculate overall brain rot score
        overallScore = this.calculateOverallScore(problematicPatterns, text);
        
        return {
            overallScore,
            problematicPatterns,
            complexityExcess: this.assessComplexityExcess(text),
            ideaFragmentation: this.assessIdeaFragmentation(text),
            recommendations: this.generateRecommendations(problematicPatterns)
        };
    }
    
    calculateSeverity(patternType, count, textLength) {
        const density = count / (textLength / 100); // per 100 characters
        
        const severityThresholds = {
            fillerWords: { low: 1, medium: 3, high: 5 },
            vagueTerms: { low: 1, medium: 2, high: 4 },
            uncertaintyMarkers: { low: 2, medium: 4, high: 6 },
            repetitiveStructures: { low: 1, medium: 2, high: 3 },
            fragmentedThoughts: { low: 1, medium: 2, high: 4 }
        };
        
        const thresholds = severityThresholds[patternType] || { low: 1, medium: 2, high: 3 };
        
        if (density >= thresholds.high) return 'high';
        if (density >= thresholds.medium) return 'medium';
        if (density >= thresholds.low) return 'low';
        return 'minimal';
    }
    
    calculateOverallScore(patterns, text) {
        let totalScore = 0;
        const weights = {
            fillerWords: 1.5,
            vagueTerms: 2.0,
            uncertaintyMarkers: 1.2,
            repetitiveStructures: 1.8,
            fragmentedThoughts: 2.2
        };
        
        patterns.forEach(pattern => {
            const weight = weights[pattern.type] || 1;
            const severityMultiplier = { minimal: 0.5, low: 1, medium: 2, high: 3 }[pattern.severity];
            totalScore += pattern.count * weight * severityMultiplier;
        });
        
        // Normalize to 0-100 scale
        const maxPossibleScore = text.length / 10; // Rough estimation
        return Math.min((totalScore / maxPossibleScore) * 100, 100);
    }
    
    assessComplexityExcess(text) {
        // Simplified complexity assessment
        const longSentences = text.split(/[.!?]/).filter(s => s.split(/\s+/).length > 25).length;
        const totalSentences = text.split(/[.!?]/).length;
        return (longSentences / totalSentences) * 100;
    }
    
    assessIdeaFragmentation(text) {
        // Assess topic jumps and lack of coherence
        const paragraphs = text.split(/\n\s*\n/);
        let fragmentationScore = 0;
        
        paragraphs.forEach(paragraph => {
            const sentences = paragraph.split(/[.!?]/);
            const topicJumps = this.detectTopicJumps(sentences);
            fragmentationScore += topicJumps;
        });
        
        return Math.min((fragmentationScore / paragraphs.length) * 25, 100);
    }
    
    detectTopicJumps(sentences) {
        // Simplified topic jump detection
        let jumps = 0;
        for (let i = 1; i < sentences.length; i++) {
            if (this.calculateSemanticSimilarity(sentences[i-1], sentences[i]) < 0.3) {
                jumps++;
            }
        }
        return jumps;
    }
    
    calculateSemanticSimilarity(sentence1, sentence2) {
        // Very simplified semantic similarity
        const words1 = new Set(sentence1.toLowerCase().split(/\s+/));
        const words2 = new Set(sentence2.toLowerCase().split(/\s+/));
        const intersection = new Set([...words1].filter(x => words2.has(x)));
        const union = new Set([...words1, ...words2]);
        return intersection.size / union.size;
    }
    
    generateRecommendations(patterns) {
        const recommendations = [];
        
        patterns.forEach(pattern => {
            switch (pattern.type) {
                case 'fillerWords':
                    recommendations.push("Riduci l'uso di parole di riempimento. Rileggi il testo e rimuovi parole non essenziali.");
                    break;
                case 'vagueTerms':
                    recommendations.push("Sostituisci i termini vaghi con descrizioni specifiche e concrete.");
                    break;
                case 'uncertaintyMarkers':
                    recommendations.push("Esprimi le idee con maggiore sicurezza, utilizzando affermazioni dirette.");
                    break;
                case 'repetitiveStructures':
                    recommendations.push("Varia la struttura delle frasi per rendere il testo più interessante.");
                    break;
                case 'fragmentedThoughts':
                    recommendations.push("Organizza meglio le idee, un concetto per frase.");
                    break;
            }
        });
        
        return recommendations;
    }
}

/**
 * Intelligent Suggestion System
 */
class IntelligentSuggestionSystem {
    
    initialize() {
        this.suggestionTypes = [
            'clarity',
            'brain-rot',
            'complexity',
            'structure',
            'vocabulary',
            'flow'
        ];
    }
    
    async generateSuggestions(text, cognitiveAnalysis, brainRotAnalysis, userProfile) {
        const suggestions = [];
        
        // Generate suggestions based on analysis results
        suggestions.push(...this.generateClaritySuggestions(text, cognitiveAnalysis));
        suggestions.push(...this.generateBrainRotSuggestions(text, brainRotAnalysis));
        suggestions.push(...this.generateComplexitySuggestions(text, cognitiveAnalysis));
        suggestions.push(...this.generateStructureSuggestions(text));
        
        // Prioritize suggestions based on user profile
        return this.prioritizeSuggestions(suggestions, userProfile);
    }
    
    generateClaritySuggestions(text, analysis) {
        const suggestions = [];
        
        if (analysis.clarityScore < 70) {
            suggestions.push({
                id: 'clarity_' + Date.now(),
                type: 'clarity',
                priority: 'high',
                title: 'Migliora la Chiarezza',
                description: 'Il testo contiene espressioni poco chiare che potrebbero confondere il lettore.',
                example: {
                    before: 'Quella cosa che abbiamo visto prima...',
                    after: 'Il metodo di analisi cognitiva descritto nel paragrafo precedente...'
                },
                action: 'replace',
                confidence: 0.8
            });
        }
        
        return suggestions;
    }
    
    generateBrainRotSuggestions(text, analysis) {
        const suggestions = [];
        
        analysis.problematicPatterns.forEach(pattern => {
            if (pattern.severity === 'high' || pattern.severity === 'medium') {
                suggestions.push({
                    id: 'brain_rot_' + pattern.type + '_' + Date.now(),
                    type: 'brain-rot',
                    priority: pattern.severity === 'high' ? 'high' : 'medium',
                    title: `Riduci ${this.getPatternName(pattern.type)}`,
                    description: `Rilevati ${pattern.count} esempi di ${this.getPatternName(pattern.type)} che indicano pattern brain rot.`,
                    example: pattern.examples[0] ? {
                        before: pattern.examples[0],
                        after: this.getSuggestionExample(pattern.type, pattern.examples[0])
                    } : null,
                    action: 'highlight',
                    confidence: 0.9
                });
            }
        });
        
        return suggestions;
    }
    
    generateComplexitySuggestions(text, analysis) {
        const suggestions = [];
        
        if (analysis.complexityScore > 80) {
            suggestions.push({
                id: 'complexity_' + Date.now(),
                type: 'complexity',
                priority: 'medium',
                title: 'Riduci la Complessità',
                description: 'Il testo è molto complesso. Considera di spezzare le frasi lunghe.',
                action: 'restructure',
                confidence: 0.7
            });
        }
        
        return suggestions;
    }
    
    generateStructureSuggestions(text) {
        const suggestions = [];
        const paragraphs = text.split(/\n\s*\n/);
        
        if (paragraphs.length === 1 && text.length > 500) {
            suggestions.push({
                id: 'structure_' + Date.now(),
                type: 'structure',
                priority: 'medium',
                title: 'Migliora la Struttura',
                description: 'Il testo è un unico blocco. Considera di dividerlo in paragrafi.',
                action: 'restructure',
                confidence: 0.8
            });
        }
        
        return suggestions;
    }
    
    prioritizeSuggestions(suggestions, userProfile) {
        // Sort by priority and user preferences
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        
        return suggestions
            .sort((a, b) => {
                // Primary sort: priority
                const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
                if (priorityDiff !== 0) return priorityDiff;
                
                // Secondary sort: user focus areas
                const aInFocus = userProfile.focusAreas?.includes(a.type) ? 1 : 0;
                const bInFocus = userProfile.focusAreas?.includes(b.type) ? 1 : 0;
                return bInFocus - aInFocus;
            })
            .slice(0, 10); // Limit to top 10 suggestions
    }
    
    getPatternName(patternType) {
        const names = {
            fillerWords: 'parole di riempimento',
            vagueTerms: 'termini vaghi',
            uncertaintyMarkers: 'espressioni di incertezza',
            repetitiveStructures: 'strutture ripetitive',
            fragmentedThoughts: 'pensieri frammentati'
        };
        return names[patternType] || patternType;
    }
    
    getSuggestionExample(patternType, example) {
        // Generate improvement examples for brain rot patterns
        const examples = {
            fillerWords: example.replace(/\b(like|literally|basically|actually)\b/gi, ''),
            vagueTerms: example.replace(/\bthing\b/gi, 'concetto').replace(/\bstuff\b/gi, 'elementi'),
            uncertaintyMarkers: example.replace(/\bI think\b/gi, '').replace(/\bmaybe\b/gi, ''),
            repetitiveStructures: example,
            fragmentedThoughts: example.replace(/\band\s+and\b/gi, 'e')
        };
        
        return examples[patternType] || example;
    }
}

// Export
window.CognitiveWriterRenderer = CognitiveWriterRenderer;
export default CognitiveWriterRenderer;