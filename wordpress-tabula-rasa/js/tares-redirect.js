/**
 * TARES Intelligent Redirect System
 * Handles smart transitions between TARES Gateway and traditional website
 * Maintains user context and preferences
 */

class TARESRedirect {
    constructor() {
        this.userPreferences = this.loadUserPreferences();
        this.redirectHistory = [];
        this.currentMode = this.detectCurrentMode();
        this.transitionInProgress = false;
        
        // Redirect patterns
        this.redirectPatterns = {
            // Da TARES Gateway a sezioni specifiche
            gateway_to_site: {
                trigger: 'user_request',
                preserveContext: true,
                showTransition: true,
                returnOption: true
            },
            
            // Da sito tradizionale a TARES Gateway
            site_to_gateway: {
                trigger: 'user_choice',
                preserveContext: true,
                showTransition: true,
                rememberChoice: true
            },
            
            // Redirect automatici basati su comportamento
            auto_redirect: {
                trigger: 'behavior_analysis',
                preserveContext: true,
                showTransition: false,
                gentle: true
            }
        };
        
        this.init();
    }
    
    /**
     * Inizializza sistema di redirect
     */
    init() {
        this.bindEvents();
        this.checkAutoRedirectConditions();
        this.setupRedirectListeners();
        
        console.log('🔄 TARES Redirect System initialized');
    }
    
    /**
     * Bind eventi per il sistema di redirect
     */
    bindEvents() {
        // Intercetta click su link "Sito Tradizionale"
        document.addEventListener('click', (e) => {
            if (e.target.matches('[data-redirect="traditional"]') || 
                e.target.closest('[data-redirect="traditional"]')) {
                e.preventDefault();
                this.redirectToTraditionalSite();
            }
            
            if (e.target.matches('[data-redirect="gateway"]') || 
                e.target.closest('[data-redirect="gateway"]')) {
                e.preventDefault();
                this.redirectToGateway();
            }
        });
        
        // Monitora tempo di permanenza per suggerimenti intelligenti
        this.startBehaviorTracking();
    }
    
    /**
     * Redirect intelligente al sito tradizionale
     */
    redirectToTraditionalSite(section = null, context = {}) {
        if (this.transitionInProgress) return;
        
        // Salva contesto corrente
        const currentContext = {
            source: 'tares_gateway',
            userProfile: this.getUserProfile(),
            conversationHistory: this.getConversationHistory(),
            timestamp: new Date().toISOString(),
            targetSection: section,
            ...context
        };
        
        // Determina URL di destinazione
        let targetUrl = this.buildTraditionalSiteUrl(section, currentContext);
        
        // Mostra transizione se necessario
        if (this.shouldShowTransition(currentContext)) {
            this.showTransitionInterface(targetUrl, currentContext);
        } else {
            this.executeRedirect(targetUrl, currentContext);
        }
    }
    
    /**
     * Redirect al TARES Gateway
     */
    redirectToGateway(preserveContext = true) {
        if (this.transitionInProgress) return;
        
        const currentContext = {
            source: 'traditional_site',
            currentPage: window.location.pathname,
            userProfile: this.getUserProfile(),
            timestamp: new Date().toISOString(),
            preserveContext
        };
        
        const gatewayUrl = this.buildGatewayUrl(currentContext);
        
        if (this.shouldShowTransition(currentContext)) {
            this.showGatewayTransition(gatewayUrl, currentContext);
        } else {
            this.executeRedirect(gatewayUrl, currentContext);
        }
    }
    
    /**
     * Costruisce URL per sito tradizionale con parametri TARES
     */
    buildTraditionalSiteUrl(section, context) {
        const baseUrl = window.location.origin;
        let path = '/';
        
        // Mappa sezioni TARES a URL del sito
        const sectionMap = {
            'brain_rot': '/osservatorio-brain-rot',
            'metodologie': '/metodologie-innovative',
            'applicazioni': '/applicazioni-pratiche',
            'toolkit': '/toolkit-educativo',
            'movimento': '/movimento-educativo',
            'osservatorio': '/osservatorio-brain-rot'
        };
        
        if (section && sectionMap[section]) {
            path = sectionMap[section];
        }
        
        // Parametri per mantenere contesto TARES
        const params = new URLSearchParams({
            from: 'tares',
            level: context.userProfile?.level || 'unknown',
            session: context.userProfile?.sessionId || this.generateSessionId(),
            mode: 'guided', // vs 'free'
            companion: 'active'
        });
        
        // Aggiungi context specifico se presente
        if (context.intent) params.set('intent', context.intent);
        if (context.targetSection) params.set('target', context.targetSection);
        
        return `${baseUrl}${path}?${params.toString()}`;
    }
    
    /**
     * Costruisce URL per TARES Gateway
     */
    buildGatewayUrl(context) {
        const baseUrl = window.location.origin;
        const gatewayPath = '/tares-gateway.html';
        
        const params = new URLSearchParams({
            return: 'true',
            source: context.currentPage,
            timestamp: context.timestamp
        });
        
        if (context.preserveContext) {
            params.set('context', 'preserved');
        }
        
        return `${baseUrl}${gatewayPath}?${params.toString()}`;
    }
    
    /**
     * Mostra interfaccia di transizione
     */
    showTransitionInterface(targetUrl, context) {
        this.transitionInProgress = true;
        
        // Crea overlay di transizione
        const overlay = document.createElement('div');
        overlay.id = 'tares-transition-overlay';
        overlay.innerHTML = `
            <div class="tares-transition-modal">
                <div class="tares-transition-header">
                    <span class="tares-transition-icon">🌐</span>
                    <h3>Passaggio al Sito Tradizionale</h3>
                </div>
                <div class="tares-transition-content">
                    <p>Stai per passare alla versione tradizionale di gabrielebalog.com.</p>
                    <p><strong>Il tuo compagno TARES ti seguirà</strong> e potrai tornare al Gateway in qualsiasi momento!</p>
                    
                    <div class="tares-transition-features">
                        <div class="feature">
                            <span>🤖</span> Companion AI sempre disponibile
                        </div>
                        <div class="feature">
                            <span>📚</span> Contenuti adattati al tuo livello
                        </div>
                        <div class="feature">
                            <span>🔄</span> Ritorno al Gateway quando vuoi
                        </div>
                    </div>
                </div>
                <div class="tares-transition-actions">
                    <button class="tares-btn-secondary" onclick="window.taresRedirect.cancelTransition()">
                        Rimani nel Gateway
                    </button>
                    <button class="tares-btn-primary" onclick="window.taresRedirect.proceedToSite('${targetUrl}')">
                        Vai al Sito →
                    </button>
                </div>
                <div class="tares-transition-options">
                    <label>
                        <input type="checkbox" id="remember-choice"> 
                        Ricorda questa scelta per il futuro
                    </label>
                </div>
            </div>
        `;
        
        // Aggiungi stili per transizione
        this.addTransitionStyles();
        
        // Aggiungi al DOM
        document.body.appendChild(overlay);
        
        // Animazione di entrata
        setTimeout(() => {
            overlay.classList.add('visible');
        }, 100);
    }
    
    /**
     * Mostra transizione verso Gateway
     */
    showGatewayTransition(gatewayUrl, context) {
        this.transitionInProgress = true;
        
        const overlay = document.createElement('div');
        overlay.id = 'tares-transition-overlay';
        overlay.innerHTML = `
            <div class="tares-transition-modal">
                <div class="tares-transition-header">
                    <span class="tares-transition-icon">🤖</span>
                    <h3>Ritorno al TARES Gateway</h3>
                </div>
                <div class="tares-transition-content">
                    <p>Vuoi tornare all'esperienza conversazionale TARES?</p>
                    <p><strong>Il tuo progresso e contesto saranno preservati!</strong></p>
                    
                    <div class="tares-transition-features">
                        <div class="feature">
                            <span>💬</span> Interfaccia conversazionale
                        </div>
                        <div class="feature">
                            <span>🎯</span> Navigazione guidata intelligente
                        </div>
                        <div class="feature">
                            <span>🌟</span> Esperienza personalizzata
                        </div>
                    </div>
                </div>
                <div class="tares-transition-actions">
                    <button class="tares-btn-secondary" onclick="window.taresRedirect.cancelTransition()">
                        Rimani qui
                    </button>
                    <button class="tares-btn-primary" onclick="window.taresRedirect.proceedToGateway('${gatewayUrl}')">
                        Torna a TARES →
                    </button>
                </div>
            </div>
        `;
        
        this.addTransitionStyles();
        document.body.appendChild(overlay);
        
        setTimeout(() => {
            overlay.classList.add('visible');
        }, 100);
    }
    
    /**
     * Aggiungi stili per interfaccia di transizione
     */
    addTransitionStyles() {
        if (document.getElementById('tares-transition-styles')) return;
        
        const style = document.createElement('style');
        style.id = 'tares-transition-styles';
        style.textContent = `
            #tares-transition-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                backdrop-filter: blur(10px);
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
                opacity: 0;
                transition: opacity 0.3s ease;
            }
            
            #tares-transition-overlay.visible {
                opacity: 1;
            }
            
            .tares-transition-modal {
                background: linear-gradient(135deg, #1a1a1a, #2a2a2a);
                border: 1px solid #333;
                border-radius: 20px;
                padding: 40px;
                max-width: 500px;
                width: 90%;
                color: white;
                text-align: center;
                transform: translateY(30px);
                transition: transform 0.3s ease;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
            }
            
            #tares-transition-overlay.visible .tares-transition-modal {
                transform: translateY(0);
            }
            
            .tares-transition-header {
                margin-bottom: 20px;
            }
            
            .tares-transition-icon {
                font-size: 3rem;
                display: block;
                margin-bottom: 15px;
            }
            
            .tares-transition-header h3 {
                margin: 0;
                font-size: 1.5rem;
                color: #00ff88;
            }
            
            .tares-transition-content p {
                margin: 15px 0;
                line-height: 1.6;
                font-size: 1rem;
            }
            
            .tares-transition-features {
                margin: 25px 0;
                display: grid;
                gap: 15px;
            }
            
            .feature {
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 10px;
                background: rgba(0, 255, 136, 0.1);
                border-radius: 10px;
                font-size: 0.9rem;
            }
            
            .feature span {
                font-size: 1.2rem;
            }
            
            .tares-transition-actions {
                display: flex;
                gap: 15px;
                margin-top: 30px;
                justify-content: center;
            }
            
            .tares-btn-primary, .tares-btn-secondary {
                padding: 12px 24px;
                border-radius: 25px;
                border: none;
                font-size: 1rem;
                cursor: pointer;
                transition: all 0.3s ease;
                font-weight: 600;
            }
            
            .tares-btn-primary {
                background: linear-gradient(135deg, #00ff88, #00cc6a);
                color: #1a1a1a;
            }
            
            .tares-btn-primary:hover {
                transform: translateY(-2px);
                box-shadow: 0 8px 25px rgba(0, 255, 136, 0.4);
            }
            
            .tares-btn-secondary {
                background: transparent;
                color: white;
                border: 1px solid #555;
            }
            
            .tares-btn-secondary:hover {
                background: #333;
                border-color: #00ff88;
            }
            
            .tares-transition-options {
                margin-top: 20px;
                font-size: 0.9rem;
                color: #ccc;
            }
            
            .tares-transition-options label {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
                cursor: pointer;
            }
            
            .tares-transition-options input[type="checkbox"] {
                accent-color: #00ff88;
            }
            
            @media (max-width: 480px) {
                .tares-transition-modal {
                    padding: 25px;
                    margin: 20px;
                }
                
                .tares-transition-actions {
                    flex-direction: column;
                }
                
                .tares-btn-primary, .tares-btn-secondary {
                    width: 100%;
                }
            }
        `;
        
        document.head.appendChild(style);
    }
    
    /**
     * Procedi al sito tradizionale
     */
    proceedToSite(targetUrl) {
        // Salva preferenza se richiesto
        const rememberChoice = document.getElementById('remember-choice')?.checked;
        if (rememberChoice) {
            this.saveUserPreference('defaultMode', 'traditional');
        }
        
        this.executeRedirect(targetUrl, { source: 'transition_modal' });
    }
    
    /**
     * Procedi al Gateway
     */
    proceedToGateway(gatewayUrl) {
        this.executeRedirect(gatewayUrl, { source: 'transition_modal' });
    }
    
    /**
     * Cancella transizione
     */
    cancelTransition() {
        const overlay = document.getElementById('tares-transition-overlay');
        if (overlay) {
            overlay.classList.remove('visible');
            setTimeout(() => {
                overlay.remove();
            }, 300);
        }
        
        this.transitionInProgress = false;
    }
    
    /**
     * Esegui redirect effettivo
     */
    executeRedirect(url, context) {
        // Salva contesto nel localStorage per continuità
        this.saveRedirectContext(context);
        
        // Aggiungi a history
        this.redirectHistory.push({
            timestamp: new Date().toISOString(),
            from: window.location.href,
            to: url,
            context: context
        });
        
        // Mostra loading se necessario
        this.showRedirectLoading();
        
        // Redirect con breve delay per UX
        setTimeout(() => {
            window.location.href = url;
        }, 500);
    }
    
    /**
     * Mostra loading durante redirect
     */
    showRedirectLoading() {
        const loader = document.createElement('div');
        loader.id = 'tares-redirect-loader';
        loader.innerHTML = `
            <div class="loader-content">
                <div class="loader-spinner">🤖</div>
                <p>Preparando la tua esperienza personalizzata...</p>
            </div>
        `;
        
        const loaderStyle = document.createElement('style');
        loaderStyle.textContent = `
            #tares-redirect-loader {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                z-index: 10001;
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
            }
            
            .loader-content {
                text-align: center;
            }
            
            .loader-spinner {
                font-size: 4rem;
                animation: loader-spin 2s linear infinite;
                margin-bottom: 20px;
            }
            
            @keyframes loader-spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        `;
        
        document.head.appendChild(loaderStyle);
        document.body.appendChild(loader);
    }
    
    /**
     * Verifica condizioni per auto-redirect
     */
    checkAutoRedirectConditions() {
        const userPrefs = this.userPreferences;
        const urlParams = new URLSearchParams(window.location.search);
        
        // Auto-redirect basato su preferenze salvate
        if (userPrefs.defaultMode === 'traditional' && this.currentMode === 'gateway') {
            setTimeout(() => {
                this.suggestModeSwitch('traditional');
            }, 5000);
        }
        
        // Auto-redirect basato su parametri URL
        if (urlParams.get('auto_redirect') === 'traditional') {
            this.redirectToTraditionalSite(urlParams.get('section'));
        }
    }
    
    /**
     * Suggerisci cambio modalità
     */
    suggestModeSwitch(suggestedMode) {
        const suggestion = document.createElement('div');
        suggestion.id = 'tares-mode-suggestion';
        suggestion.innerHTML = `
            <div class="suggestion-content">
                <span class="suggestion-icon">${suggestedMode === 'traditional' ? '🌐' : '🤖'}</span>
                <span class="suggestion-text">
                    Sembra che preferisci la modalità ${suggestedMode === 'traditional' ? 'tradizionale' : 'TARES'}. 
                    Vuoi passare?
                </span>
                <div class="suggestion-actions">
                    <button onclick="window.taresRedirect.acceptSuggestion('${suggestedMode}')">Sì</button>
                    <button onclick="window.taresRedirect.dismissSuggestion()">No</button>
                </div>
            </div>
        `;
        
        // Stili per suggestion
        const suggestionStyle = document.createElement('style');
        suggestionStyle.textContent = `
            #tares-mode-suggestion {
                position: fixed;
                bottom: 20px;
                left: 50%;
                transform: translateX(-50%);
                background: #1a1a1a;
                border: 1px solid #00ff88;
                border-radius: 15px;
                padding: 15px 20px;
                color: white;
                z-index: 9999;
                animation: suggestion-slide-up 0.5s ease;
                max-width: 400px;
                text-align: center;
            }
            
            @keyframes suggestion-slide-up {
                from { transform: translateX(-50%) translateY(100px); opacity: 0; }
                to { transform: translateX(-50%) translateY(0); opacity: 1; }
            }
            
            .suggestion-content {
                display: flex;
                align-items: center;
                gap: 10px;
                flex-wrap: wrap;
                justify-content: center;
            }
            
            .suggestion-actions {
                display: flex;
                gap: 10px;
            }
            
            .suggestion-actions button {
                background: #00ff88;
                color: #1a1a1a;
                border: none;
                padding: 5px 15px;
                border-radius: 10px;
                cursor: pointer;
                font-size: 0.9rem;
            }
            
            .suggestion-actions button:hover {
                background: #00cc6a;
            }
        `;
        
        document.head.appendChild(suggestionStyle);
        document.body.appendChild(suggestion);
        
        // Auto-dismiss dopo 10 secondi
        setTimeout(() => {
            this.dismissSuggestion();
        }, 10000);
    }
    
    /**
     * Accetta suggerimento di cambio modalità
     */
    acceptSuggestion(mode) {
        this.dismissSuggestion();
        
        if (mode === 'traditional') {
            this.redirectToTraditionalSite();
        } else {
            this.redirectToGateway();
        }
    }
    
    /**
     * Dismissi suggerimento
     */
    dismissSuggestion() {
        const suggestion = document.getElementById('tares-mode-suggestion');
        if (suggestion) {
            suggestion.style.animation = 'suggestion-slide-down 0.5s ease';
            setTimeout(() => {
                suggestion.remove();
            }, 500);
        }
    }
    
    /**
     * Setup listeners per redirect
     */
    setupRedirectListeners() {
        // Listener per parametri URL
        window.addEventListener('popstate', () => {
            this.handleBackNavigation();
        });
        
        // Listener per messaggi cross-window
        window.addEventListener('message', (event) => {
            if (event.data.type === 'tares_redirect') {
                this.handleRedirectMessage(event.data);
            }
        });
    }
    
    /**
     * Gestisce navigazione indietro
     */
    handleBackNavigation() {
        // Implementa logica per gestire back button
        // mantenendo contesto TARES
    }
    
    /**
     * Monitoring comportamento utente
     */
    startBehaviorTracking() {
        let timeOnPage = 0;
        let interactions = 0;
        
        const tracker = setInterval(() => {
            timeOnPage += 1;
            
            // Analisi comportamento per suggerimenti intelligenti
            if (timeOnPage > 30 && interactions < 2 && this.currentMode === 'traditional') {
                // Utente non interagisce molto - suggerisci TARES
                this.suggestModeSwitch('gateway');
                clearInterval(tracker);
            }
        }, 1000);
        
        // Track interactions
        document.addEventListener('click', () => {
            interactions++;
        });
    }
    
    /**
     * Utilities
     */
    shouldShowTransition(context) {
        return !this.userPreferences.skipTransitions;
    }
    
    detectCurrentMode() {
        if (window.location.pathname.includes('tares-gateway')) return 'gateway';
        return 'traditional';
    }
    
    getUserProfile() {
        try {
            return JSON.parse(localStorage.getItem('tares_user_profile')) || {};
        } catch {
            return {};
        }
    }
    
    getConversationHistory() {
        try {
            return JSON.parse(localStorage.getItem('tares_conversation_history')) || [];
        } catch {
            return [];
        }
    }
    
    saveRedirectContext(context) {
        localStorage.setItem('tares_redirect_context', JSON.stringify(context));
    }
    
    loadUserPreferences() {
        try {
            return JSON.parse(localStorage.getItem('tares_user_preferences')) || {};
        } catch {
            return {};
        }
    }
    
    saveUserPreference(key, value) {
        const prefs = this.loadUserPreferences();
        prefs[key] = value;
        localStorage.setItem('tares_user_preferences', JSON.stringify(prefs));
        this.userPreferences = prefs;
    }
    
    generateSessionId() {
        return 'redirect_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
    }
}

// Inizializza sistema quando DOM è pronto
document.addEventListener('DOMContentLoaded', () => {
    window.taresRedirect = new TARESRedirect();
});

// Export per uso esterno
if (typeof window !== 'undefined') {
    window.TARESRedirect = TARESRedirect;
}