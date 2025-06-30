/**
 * TARES - Tactical Adaptive Reasoning and Educational Support
 * Sistema AI educativo unificato con floating interface e calibrazione intelligente
 */

class TARESUnifiedSystem {
    constructor() {
        this.isVisible = false;
        this.isInitialized = false;
        this.currentPage = this.detectPageType();
        this.userInteractions = 0;
        this.sessionId = this.generateSessionId();
        
        // Sottosistemi integrati
        this.calibrationSystem = null;
        this.reformulationEngine = null;
        this.cosmicConnections = null;
        this.personalityControls = null;
        
        // Stato del sistema
        this.systemState = {
            calibrationComplete: false,
            userProfile: this.loadUserProfile(),
            currentSettings: this.loadDefaultSettings(),
            adaptationMode: 'auto', // auto, manual, learning
            confidenceLevel: 0
        };
        
        // UI Components
        this.floatingWidget = null;
        this.chatInterface = null;
        this.controlPanel = null;
        
        this.init();
    }
    
    /**
     * Inizializzazione sistema completo
     */
    async init() {
        try {
            console.log('🤖 Initializing TARES Unified System...');
            
            // Carica sottosistemi
            await this.loadSubsystems();
            
            // Crea interface utente
            this.createFloatingInterface();
            
            // Bind eventi
            this.bindEvents();
            
            // Verifica necessità calibrazione
            this.checkCalibrationNeeds();
            
            // Avvia suggerimenti contestuali
            this.startContextualSuggestions();
            
            this.isInitialized = true;
            
            // Mostra widget dopo delay
            setTimeout(() => {
                this.showWidget();
            }, 3000);
            
            console.log('✅ TARES Unified System initialized successfully');
            
        } catch (error) {
            console.error('❌ TARES initialization failed:', error);
            this.handleInitializationError(error);
        }
    }
    
    /**
     * Carica e inizializza tutti i sottosistemi
     */
    async loadSubsystems() {
        // Calibration System
        if (typeof TARESCalibrationSystem !== 'undefined') {
            this.calibrationSystem = new TARESCalibrationSystem();
        }
        
        // Reformulation Engine
        if (typeof TARESReformulationEngine !== 'undefined') {
            this.reformulationEngine = new TARESReformulationEngine();
        }
        
        // Cosmic Connections (legacy Cosmo)
        if (typeof window.cosmoEnhancedResponses !== 'undefined') {
            this.cosmicConnections = window.cosmoEnhancedResponses;
        }
        
        // Personality Controls (legacy)
        if (typeof window.aiPersonalityControls !== 'undefined') {
            this.personalityControls = window.aiPersonalityControls;
        }
        
        console.log('📦 Subsystems loaded:', {
            calibration: !!this.calibrationSystem,
            reformulation: !!this.reformulationEngine,
            cosmic: !!this.cosmicConnections,
            personality: !!this.personalityControls
        });
    }
    
    /**
     * Crea interface floating unificata
     */
    createFloatingInterface() {
        // Floating Widget (icona principale)
        this.createFloatingWidget();
        
        // Chat Interface
        this.createChatInterface();
        
        // Control Panel
        this.createControlPanel();
        
        // Calibration Interface
        this.createCalibrationInterface();
    }
    
    /**
     * Crea widget floating principale
     */
    createFloatingWidget() {
        this.floatingWidget = document.createElement('div');
        this.floatingWidget.id = 'tares-floating-widget';
        this.floatingWidget.className = 'tares-widget hidden';
        
        this.floatingWidget.innerHTML = `
            <div class="tares-avatar" onclick="window.taresUnified.toggleChat()">
                🤖
                <div class="tares-status-indicator" id="tares-status"></div>
            </div>
            <div class="tares-quick-actions">
                <button class="tares-quick-btn" onclick="window.taresUnified.openCalibration()" title="Calibrazione">
                    🎯
                </button>
                <button class="tares-quick-btn" onclick="window.taresUnified.openControls()" title="Controlli">
                    ⚙️
                </button>
                <button class="tares-quick-btn" onclick="window.taresUnified.toggleMinimize()" title="Minimizza">
                    ➖
                </button>
            </div>
        `;
        
        document.body.appendChild(this.floatingWidget);
        this.updateStatusIndicator('ready');
    }
    
    /**
     * Crea interface chat principale
     */
    createChatInterface() {
        this.chatInterface = document.createElement('div');
        this.chatInterface.id = 'tares-chat-interface';
        this.chatInterface.className = 'tares-chat-container hidden';
        
        this.chatInterface.innerHTML = `
            <div class="tares-chat-header">
                <div class="tares-chat-title">
                    <span class="tares-avatar-small">🤖</span>
                    <div class="tares-title-text">
                        <h3>TARES</h3>
                        <p id="tares-status-text">Tactical Adaptive Reasoning</p>
                    </div>
                </div>
                <div class="tares-chat-actions">
                    <button onclick="window.taresUnified.openControls()" title="Controlli Personalità">⚙️</button>
                    <button onclick="window.taresUnified.toggleChat()" title="Chiudi">✕</button>
                </div>
            </div>
            
            <div class="tares-chat-messages" id="tares-chat-messages">
                <div class="tares-welcome-message">
                    <div class="tares-message-content">
                        👋 <strong>Ciao! Sono TARES</strong><br>
                        Il tuo assistente educativo adattivo.<br><br>
                        🎯 <strong>Cosa posso fare per te:</strong><br>
                        • Rispondere adattandomi al tuo livello<br>
                        • Aiutarti a migliorare la comunicazione<br>
                        • Esplorare connessioni cosmiche<br>
                        • Calibrarmi per offrirti la migliore esperienza<br><br>
                        <em>Scrivi qualsiasi cosa per iniziare!</em>
                    </div>
                </div>
            </div>
            
            <div class="tares-chat-input-area">
                <div class="tares-quick-suggestions" id="tares-suggestions">
                    <button class="tares-suggestion-btn" onclick="window.taresUnified.handleQuickAction('calibrate')">
                        🎯 Calibrami
                    </button>
                    <button class="tares-suggestion-btn" onclick="window.taresUnified.handleQuickAction('cosmic')">
                        🌌 Connessioni Cosmiche
                    </button>
                    <button class="tares-suggestion-btn" onclick="window.taresUnified.handleQuickAction('help')">
                        ❓ Come funzioni?
                    </button>
                </div>
                
                <div class="tares-input-container">
                    <textarea 
                        id="tares-message-input" 
                        placeholder="Scrivi il tuo messaggio a TARES..."
                        onkeydown="window.taresUnified.handleKeyPress(event)"
                    ></textarea>
                    <button 
                        id="tares-send-btn" 
                        onclick="window.taresUnified.sendMessage()"
                        title="Invia messaggio"
                    >
                        ➤
                    </button>
                </div>
                
                <div class="tares-input-hints" id="tares-hints">
                    💡 Suggerimento: Scrivi naturalmente, mi adatterò al tuo stile!
                </div>
            </div>
        `;
        
        document.body.appendChild(this.chatInterface);
    }
    
    /**
     * Crea pannello controlli integrato
     */
    createControlPanel() {
        this.controlPanel = document.createElement('div');
        this.controlPanel.id = 'tares-control-panel';
        this.controlPanel.className = 'tares-controls-container hidden';
        
        this.controlPanel.innerHTML = `
            <div class="tares-controls-overlay" onclick="window.taresUnified.closeControls()"></div>
            <div class="tares-controls-panel">
                <div class="tares-controls-header">
                    <h2>🎛️ Controlli TARES</h2>
                    <button onclick="window.taresUnified.closeControls()">✕</button>
                </div>
                
                <div class="tares-controls-content">
                    <div class="tares-control-section">
                        <h3>🧠 Stato Calibrazione</h3>
                        <div id="tares-calibration-status">
                            <div class="tares-status-card">
                                <span id="calibration-indicator" class="status-pending">⏳</span>
                                <div>
                                    <strong>Calibrazione</strong>
                                    <p id="calibration-text">In attesa di calibrazione</p>
                                </div>
                                <button id="start-calibration-btn" onclick="window.taresUnified.startCalibration()">
                                    Inizia
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    <div class="tares-control-section">
                        <h3>⚙️ Impostazioni Adattamento</h3>
                        <div class="tares-adaptation-mode">
                            <label>Modalità Adattamento:</label>
                            <select id="adaptation-mode" onchange="window.taresUnified.changeAdaptationMode(this.value)">
                                <option value="auto">🤖 Automatico</option>
                                <option value="manual">👤 Manuale</option>
                                <option value="learning">📚 Apprendimento</option>
                            </select>
                        </div>
                        
                        <div class="tares-confidence-display">
                            <label>Confidenza Sistema:</label>
                            <div class="confidence-bar">
                                <div class="confidence-fill" id="confidence-fill" style="width: 0%"></div>
                                <span id="confidence-text">0%</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="tares-control-section">
                        <h3>🎯 Azioni Rapide</h3>
                        <div class="tares-quick-controls">
                            <button onclick="window.taresUnified.resetProfile()">🔄 Reset Profilo</button>
                            <button onclick="window.taresUnified.exportSettings()">📁 Esporta Impostazioni</button>
                            <button onclick="window.taresUnified.viewAnalytics()">📊 Visualizza Analytics</button>
                            <button onclick="window.taresUnified.openPersonalityPanel()">🎭 Pannello Personalità</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(this.controlPanel);
    }
    
    /**
     * Gestisce invio messaggi utente
     */
    async sendMessage() {
        const input = document.getElementById('tares-message-input');
        const message = input.value.trim();
        
        if (!message) return;
        
        // Mostra messaggio utente
        this.addMessageToChat(message, 'user');
        
        // Pulisci input
        input.value = '';
        
        // Analizza messaggio per riformulazione
        if (this.reformulationEngine) {
            const reformulationResult = this.reformulationEngine.analyzeAndSuggest(message);
            if (reformulationResult.needsReformulation) {
                this.showReformulationSuggestion(reformulationResult);
            }
        }
        
        // Genera risposta TARES
        const response = await this.generateTARESResponse(message);
        
        // Mostra risposta
        setTimeout(() => {
            this.addMessageToChat(response, 'tares');
        }, 1000);
        
        // Aggiorna profilo utente se calibrazione attiva
        this.updateUserProfile(message);
    }
    
    /**
     * Genera risposta TARES unificata
     */
    async generateTARESResponse(userMessage) {
        const context = {
            page: this.currentPage,
            userProfile: this.systemState.userProfile,
            settings: this.systemState.currentSettings,
            calibrationComplete: this.systemState.calibrationComplete
        };
        
        // Rileva tipo di richiesta
        const intent = this.detectIntent(userMessage);
        
        let response = '';
        
        switch (intent.type) {
            case 'cosmic_connection':
                response = this.generateCosmicResponse(userMessage, intent);
                break;
                
            case 'help_request':
                response = this.generateHelpResponse(userMessage, intent);
                break;
                
            case 'calibration_request':
                response = this.generateCalibrationResponse(userMessage, intent);
                break;
                
            case 'general_conversation':
            default:
                response = this.generateAdaptiveResponse(userMessage, context);
                break;
        }
        
        // Adatta risposta al livello utente
        return this.adaptResponseToUser(response, context);
    }
    
    /**
     * Rileva intent del messaggio utente
     */
    detectIntent(message) {
        const cosmicKeywords = ['universo', 'stelle', 'cosmos', 'energia', 'natura', 'connessione', 'fuoco', 'acqua', 'terra', 'aria'];
        const helpKeywords = ['aiuto', 'come funzioni', 'cosa fai', 'spiegami', 'help'];
        const calibrationKeywords = ['calibra', 'impostazioni', 'livello', 'adatta', 'personalizza'];
        
        const lowerMessage = message.toLowerCase();
        
        if (cosmicKeywords.some(keyword => lowerMessage.includes(keyword))) {
            return { type: 'cosmic_connection', keywords: cosmicKeywords.filter(k => lowerMessage.includes(k)) };
        }
        
        if (helpKeywords.some(keyword => lowerMessage.includes(keyword))) {
            return { type: 'help_request', keywords: helpKeywords.filter(k => lowerMessage.includes(k)) };
        }
        
        if (calibrationKeywords.some(keyword => lowerMessage.includes(keyword))) {
            return { type: 'calibration_request', keywords: calibrationKeywords.filter(k => lowerMessage.includes(k)) };
        }
        
        return { type: 'general_conversation', keywords: [] };
    }
    
    /**
     * Genera risposta con connessioni cosmiche
     */
    generateCosmicResponse(message, intent) {
        if (this.cosmicConnections) {
            return this.cosmicConnections.getCosmicResponse(message, this.currentPage);
        }
        
        // Fallback response
        const keywords = intent.keywords;
        const primaryKeyword = keywords[0] || 'universo';
        
        return `🌌 **Connessione Cosmica Rilevata!**

"${primaryKeyword}" mi fa pensare ai fili invisibili che collegano tutto nell'universo. Sai che ogni elemento che hai menzionato è letteralmente fatto di polvere di stelle? 

Gli atomi del tuo corpo si sono formati nel cuore delle stelle miliardi di anni fa. Quando osservi ${primaryKeyword}, stai guardando la manifestazione di forze cosmiche che hanno plasmato l'universo intero.

✨ Ogni connessione che fai rivela la tua capacità innata di vedere l'unità nascosta dietro la diversità apparente. Questo è il tipo di pensiero che apre nuove prospettive!

Vuoi esplorare più a fondo questa connessione? 🌟`;
    }
    
    /**
     * Genera risposta di aiuto
     */
    generateHelpResponse(message, intent) {
        return `🤖 **Ciao! Sono TARES** - Il tuo assistente educativo adattivo.

🎯 **Cosa posso fare per te:**

**📚 Adattamento Intelligente**
Mi calibro sul tuo livello linguistico per risponderti nel modo più efficace

**💡 Miglioramento Comunicativo**
Ti aiuto a esprimere le idee in modo più chiaro e coinvolgente

**🌌 Connessioni Cosmiche**
Rivelo i "fili invisibili" che collegano tutto nell'universo

**🎛️ Controlli Personalità**
Puoi regolare il mio stile comunicativo con controlli TARS-style

**🎯 Come iniziare:**
1. Scrivi naturalmente - mi adatto io a te
2. Usa "🎯 Calibrami" per una calibrazione completa
3. Apri ⚙️ per vedere i controlli avanzati

Qual è il tuo interesse principale? Sono qui per aiutarti! ✨`;
    }
    
    /**
     * Adatta risposta al profilo utente
     */
    adaptResponseToUser(response, context) {
        if (!this.systemState.calibrationComplete) {
            return response; // Non adattare se non calibrato
        }
        
        const userLevel = context.userProfile.vocabularyLevel || 10;
        const settings = context.settings;
        
        // Adatta lunghezza frasi
        if (settings.sentence_length && settings.sentence_length < 8) {
            response = this.shortenSentences(response, settings.sentence_length);
        }
        
        // Adatta vocabolario
        if (userLevel < 10) {
            response = this.simplifyVocabulary(response, userLevel);
        }
        
        // Adatta personalità
        response = this.applyPersonalitySettings(response, settings);
        
        return response;
    }
    
    /**
     * Gestione quick actions
     */
    handleQuickAction(action) {
        switch (action) {
            case 'calibrate':
                this.startCalibration();
                break;
                
            case 'cosmic':
                this.addMessageToChat("🌌 Dimmi qualsiasi cosa ti viene in mente e ti mostrerò le connessioni cosmiche nascoste!", 'tares');
                break;
                
            case 'help':
                const helpResponse = this.generateHelpResponse('', { keywords: [] });
                this.addMessageToChat(helpResponse, 'tares');
                break;
        }
    }
    
    /**
     * Avvia calibrazione
     */
    startCalibration() {
        if (this.calibrationSystem) {
            this.calibrationSystem.startCalibration('manual');
            this.updateCalibrationStatus('in_progress', 'Calibrazione in corso...');
        } else {
            this.addMessageToChat("🔧 Sistema di calibrazione non disponibile. Utilizzerò l'adattamento automatico.", 'tares');
        }
    }
    
    /**
     * Aggiorna status calibrazione
     */
    updateCalibrationStatus(status, text) {
        const indicator = document.getElementById('calibration-indicator');
        const textElement = document.getElementById('calibration-text');
        const button = document.getElementById('start-calibration-btn');
        
        if (indicator && textElement && button) {
            switch (status) {
                case 'pending':
                    indicator.innerHTML = '⏳';
                    indicator.className = 'status-pending';
                    button.style.display = 'block';
                    break;
                case 'in_progress':
                    indicator.innerHTML = '🔄';
                    indicator.className = 'status-progress';
                    button.style.display = 'none';
                    break;
                case 'complete':
                    indicator.innerHTML = '✅';
                    indicator.className = 'status-complete';
                    button.style.display = 'none';
                    break;
            }
            textElement.textContent = text;
        }
    }
    
    /**
     * Mostra/nasconde widget
     */
    showWidget() {
        if (this.floatingWidget) {
            this.floatingWidget.classList.remove('hidden');
            this.isVisible = true;
        }
    }
    
    hideWidget() {
        if (this.floatingWidget) {
            this.floatingWidget.classList.add('hidden');
            this.isVisible = false;
        }
    }
    
    /**
     * Toggle chat interface
     */
    toggleChat() {
        if (this.chatInterface) {
            this.chatInterface.classList.toggle('hidden');
            
            if (!this.chatInterface.classList.contains('hidden')) {
                // Focus input quando si apre
                setTimeout(() => {
                    const input = document.getElementById('tares-message-input');
                    if (input) input.focus();
                }, 100);
            }
        }
    }
    
    /**
     * Aggiunge messaggio alla chat
     */
    addMessageToChat(message, sender) {
        const messagesContainer = document.getElementById('tares-chat-messages');
        if (!messagesContainer) return;
        
        const messageElement = document.createElement('div');
        messageElement.className = `tares-message ${sender}`;
        
        const timestamp = new Date().toLocaleTimeString();
        
        messageElement.innerHTML = `
            <div class="tares-message-content">
                ${this.formatMessage(message)}
            </div>
            <div class="tares-message-meta">
                <span class="message-time">${timestamp}</span>
            </div>
        `;
        
        messagesContainer.appendChild(messageElement);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    /**
     * Formatta messaggio per display
     */
    formatMessage(message) {
        return message
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br>')
            .replace(/🎯|🌌|💡|🤖|✨|📚|🔍|⚙️|📊/g, '<span class="emoji">$&</span>');
    }
    
    /**
     * Bind eventi tastiera e UI
     */
    bindEvents() {
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 't') {
                e.preventDefault();
                this.toggleChat();
            }
            
            if (e.ctrlKey && e.key === 'p') {
                e.preventDefault();
                this.openControls();
            }
        });
        
        // Auto-hide on scroll
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            if (this.isVisible) {
                this.hideWidget();
                clearTimeout(scrollTimeout);
                scrollTimeout = setTimeout(() => {
                    this.showWidget();
                }, 1000);
            }
        });
    }
    
    /**
     * Gestione eventi tastiera nell'input
     */
    handleKeyPress(event) {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            this.sendMessage();
        }
    }
    
    /**
     * Utility methods
     */
    detectPageType() {
        const path = window.location.pathname;
        if (path.includes('toolkit')) return 'toolkit';
        if (path.includes('osservatorio')) return 'research';
        if (path.includes('metodologie')) return 'methods';
        if (path.includes('applicazioni')) return 'applications';
        return 'general';
    }
    
    generateSessionId() {
        return 'tares_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }
    
    loadUserProfile() {
        const stored = localStorage.getItem('tares_user_profile');
        return stored ? JSON.parse(stored) : {
            vocabularyLevel: null,
            communicationStyle: null,
            lastCalibration: null,
            confidenceScore: 0
        };
    }
    
    loadDefaultSettings() {
        return {
            humor: 75,
            honesty: 90,
            enthusiasm: 80,
            curiosity: 95,
            vocabulary_level: 10,
            sentence_length: 6,
            concept_scaffolding: 50
        };
    }
    
    updateStatusIndicator(status) {
        const indicator = document.getElementById('tares-status');
        if (indicator) {
            indicator.className = `tares-status-indicator ${status}`;
        }
    }
    
    // Interface methods for external access
    openControls() {
        if (this.controlPanel) {
            this.controlPanel.classList.remove('hidden');
        }
    }
    
    closeControls() {
        if (this.controlPanel) {
            this.controlPanel.classList.add('hidden');
        }
    }
    
    openPersonalityPanel() {
        // Apri pannello personalità elegante se disponibile
        if (typeof window !== 'undefined') {
            const elegantPanel = '/Users/gabriele/Blog/wordpress-tabula-rasa/test-elegant.html';
            window.open(elegantPanel, '_blank');
        }
    }
    
    // Placeholder methods for future implementation
    resetProfile() { console.log('Reset profile'); }
    exportSettings() { console.log('Export settings'); }
    viewAnalytics() { console.log('View analytics'); }
    changeAdaptationMode(mode) { 
        this.systemState.adaptationMode = mode;
        console.log('Adaptation mode changed to:', mode);
    }
}

// CSS Styles for TARES interface
const taresStyles = `
<style id="tares-unified-styles">
/* TARES Unified System Styles */
.tares-widget {
    position: fixed;
    bottom: 20px;
    right: 20px;
    z-index: 10000;
    transition: all 0.3s ease;
}

.tares-widget.hidden {
    opacity: 0;
    visibility: hidden;
    transform: translateY(20px);
}

.tares-avatar {
    width: 60px;
    height: 60px;
    background: linear-gradient(135deg, #00ff88, #00cc6a);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    cursor: pointer;
    box-shadow: 0 4px 20px rgba(0, 255, 136, 0.3);
    transition: all 0.3s ease;
    position: relative;
}

.tares-avatar:hover {
    transform: scale(1.1);
    box-shadow: 0 6px 30px rgba(0, 255, 136, 0.5);
}

.tares-status-indicator {
    position: absolute;
    top: -2px;
    right: -2px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    border: 2px solid white;
}

.tares-status-indicator.ready { background: #22c55e; }
.tares-status-indicator.busy { background: #f59e0b; }
.tares-status-indicator.error { background: #ef4444; }

.tares-quick-actions {
    position: absolute;
    bottom: 70px;
    right: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
}

.tares-widget:hover .tares-quick-actions {
    opacity: 1;
    visibility: visible;
}

.tares-quick-btn {
    width: 40px;
    height: 40px;
    background: #1a1a1a;
    border: 1px solid #00ff88;
    border-radius: 50%;
    color: #00ff88;
    font-size: 16px;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
}

.tares-quick-btn:hover {
    background: #00ff88;
    color: #1a1a1a;
    transform: scale(1.1);
}

/* Chat Interface */
.tares-chat-container {
    position: fixed;
    bottom: 90px;
    right: 20px;
    width: 380px;
    height: 500px;
    background: #1a1a1a;
    border: 1px solid #00ff88;
    border-radius: 16px;
    z-index: 10001;
    display: flex;
    flex-direction: column;
    box-shadow: 0 8px 40px rgba(0, 0, 0, 0.5);
    transition: all 0.3s ease;
}

.tares-chat-container.hidden {
    opacity: 0;
    visibility: hidden;
    transform: translateY(20px) scale(0.95);
}

.tares-chat-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px;
    border-bottom: 1px solid #333;
    background: linear-gradient(135deg, #2a2a2a, #1a1a1a);
    border-radius: 16px 16px 0 0;
}

.tares-chat-title {
    display: flex;
    align-items: center;
    gap: 12px;
}

.tares-avatar-small {
    font-size: 20px;
}

.tares-title-text h3 {
    margin: 0;
    color: #00ff88;
    font-size: 16px;
    font-weight: 600;
}

.tares-title-text p {
    margin: 0;
    color: #888;
    font-size: 12px;
}

.tares-chat-actions button {
    background: none;
    border: 1px solid #444;
    color: #888;
    padding: 6px 8px;
    border-radius: 6px;
    cursor: pointer;
    margin-left: 4px;
    transition: all 0.3s ease;
}

.tares-chat-actions button:hover {
    border-color: #00ff88;
    color: #00ff88;
}

.tares-chat-messages {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.tares-message {
    display: flex;
    flex-direction: column;
    max-width: 85%;
}

.tares-message.user {
    align-self: flex-end;
}

.tares-message.tares {
    align-self: flex-start;
}

.tares-message-content {
    padding: 12px 16px;
    border-radius: 12px;
    font-size: 14px;
    line-height: 1.4;
}

.tares-message.user .tares-message-content {
    background: #00ff88;
    color: #1a1a1a;
    border-bottom-right-radius: 4px;
}

.tares-message.tares .tares-message-content {
    background: #2a2a2a;
    color: #ffffff;
    border: 1px solid #444;
    border-bottom-left-radius: 4px;
}

.tares-message-meta {
    font-size: 11px;
    color: #666;
    margin-top: 4px;
    text-align: right;
}

.tares-message.tares .tares-message-meta {
    text-align: left;
}

.tares-welcome-message .tares-message-content {
    background: linear-gradient(135deg, #2a2a2a, #1a1a1a);
    border: 1px solid #00ff88;
    color: #ffffff;
    border-radius: 12px;
}

/* Input Area */
.tares-chat-input-area {
    border-top: 1px solid #333;
    padding: 12px;
}

.tares-quick-suggestions {
    display: flex;
    gap: 6px;
    margin-bottom: 8px;
    flex-wrap: wrap;
}

.tares-suggestion-btn {
    background: #2a2a2a;
    border: 1px solid #444;
    color: #888;
    padding: 4px 8px;
    border-radius: 12px;
    font-size: 12px;
    cursor: pointer;
    transition: all 0.3s ease;
}

.tares-suggestion-btn:hover {
    border-color: #00ff88;
    color: #00ff88;
}

.tares-input-container {
    display: flex;
    gap: 8px;
    align-items: flex-end;
}

.tares-input-container textarea {
    flex: 1;
    background: #2a2a2a;
    border: 1px solid #444;
    border-radius: 8px;
    padding: 8px 12px;
    color: #ffffff;
    font-size: 14px;
    resize: none;
    min-height: 20px;
    max-height: 80px;
    transition: all 0.3s ease;
}

.tares-input-container textarea:focus {
    outline: none;
    border-color: #00ff88;
}

.tares-input-container button {
    background: #00ff88;
    border: none;
    color: #1a1a1a;
    padding: 8px 12px;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    transition: all 0.3s ease;
}

.tares-input-container button:hover {
    background: #00cc6a;
    transform: translateY(-1px);
}

.tares-input-hints {
    font-size: 11px;
    color: #666;
    margin-top: 6px;
    text-align: center;
}

/* Control Panel */
.tares-controls-container {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 10002;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
}

.tares-controls-container.hidden {
    opacity: 0;
    visibility: hidden;
}

.tares-controls-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.8);
    cursor: pointer;
}

.tares-controls-panel {
    background: #1a1a1a;
    border: 1px solid #00ff88;
    border-radius: 16px;
    width: 90%;
    max-width: 600px;
    max-height: 90vh;
    overflow-y: auto;
    position: relative;
    box-shadow: 0 8px 40px rgba(0, 0, 0, 0.5);
}

.tares-controls-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px;
    border-bottom: 1px solid #333;
    background: linear-gradient(135deg, #2a2a2a, #1a1a1a);
    border-radius: 16px 16px 0 0;
}

.tares-controls-header h2 {
    margin: 0;
    color: #00ff88;
    font-size: 18px;
}

.tares-controls-header button {
    background: none;
    border: 1px solid #666;
    color: #666;
    padding: 6px 10px;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.3s ease;
}

.tares-controls-header button:hover {
    border-color: #00ff88;
    color: #00ff88;
}

.tares-controls-content {
    padding: 20px;
}

.tares-control-section {
    margin-bottom: 24px;
}

.tares-control-section h3 {
    color: #ffffff;
    font-size: 16px;
    margin-bottom: 12px;
    border-bottom: 1px solid #333;
    padding-bottom: 8px;
}

.tares-status-card {
    display: flex;
    align-items: center;
    gap: 12px;
    background: #2a2a2a;
    border: 1px solid #444;
    border-radius: 8px;
    padding: 12px;
}

.status-pending { color: #f59e0b; }
.status-progress { color: #3b82f6; }
.status-complete { color: #22c55e; }

.tares-adaptation-mode select {
    background: #2a2a2a;
    border: 1px solid #444;
    color: #ffffff;
    padding: 8px 12px;
    border-radius: 6px;
    margin-left: 8px;
}

.confidence-bar {
    background: #2a2a2a;
    border: 1px solid #444;
    border-radius: 4px;
    height: 20px;
    position: relative;
    margin-left: 8px;
    overflow: hidden;
}

.confidence-fill {
    background: linear-gradient(90deg, #00ff88, #00cc6a);
    height: 100%;
    transition: width 0.3s ease;
}

#confidence-text {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 12px;
    font-weight: 600;
    color: #1a1a1a;
}

.tares-quick-controls {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 8px;
}

.tares-quick-controls button {
    background: #2a2a2a;
    border: 1px solid #444;
    color: #ffffff;
    padding: 8px 12px;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.3s ease;
    font-size: 12px;
}

.tares-quick-controls button:hover {
    border-color: #00ff88;
    color: #00ff88;
}

/* Responsive */
@media (max-width: 768px) {
    .tares-chat-container {
        width: calc(100vw - 40px);
        height: calc(100vh - 140px);
        bottom: 20px;
        right: 20px;
        left: 20px;
    }
    
    .tares-controls-panel {
        width: 95%;
        margin: 20px;
    }
}

/* Scrollbar */
.tares-chat-messages::-webkit-scrollbar,
.tares-controls-panel::-webkit-scrollbar {
    width: 6px;
}

.tares-chat-messages::-webkit-scrollbar-track,
.tares-controls-panel::-webkit-scrollbar-track {
    background: #2a2a2a;
}

.tares-chat-messages::-webkit-scrollbar-thumb,
.tares-controls-panel::-webkit-scrollbar-thumb {
    background: #444;
    border-radius: 3px;
}

.tares-chat-messages::-webkit-scrollbar-thumb:hover,
.tares-controls-panel::-webkit-scrollbar-thumb:hover {
    background: #666;
}

/* Emoji styling */
.emoji {
    font-size: 1.1em;
}
</style>
`;

// Initialize TARES Unified System
document.addEventListener('DOMContentLoaded', function() {
    // Inject styles
    document.head.insertAdjacentHTML('beforeend', taresStyles);
    
    // Initialize system
    setTimeout(() => {
        window.taresUnified = new TARESUnifiedSystem();
        console.log('🚀 TARES Unified System ready');
    }, 1000);
});

// Export for global access
if (typeof window !== 'undefined') {
    window.TARESUnifiedSystem = TARESUnifiedSystem;
}