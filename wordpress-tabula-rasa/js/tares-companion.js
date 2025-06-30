/**
 * TARES Companion System
 * Provides guided navigation and contextual assistance throughout gabrielebalog.com
 * Acts as modern Clippy for educational content
 */

class TARESCompanion {
    constructor() {
        this.isActive = false;
        this.currentPage = this.detectCurrentPage();
        this.userProfile = this.loadUserProfile();
        this.guidanceMode = 'auto'; // auto, on-demand, hidden
        this.conversationHistory = [];
        
        // Companion UI elements
        this.widget = null;
        this.bubble = null;
        this.isVisible = false;
        
        // Page-specific guidance
        this.pageGuidance = {
            osservatorio: {
                welcome: "🧠 Benvenuto nell'Osservatorio Brain Rot! Qui trovi le ultime ricerche scientifiche.",
                keyPoints: [
                    "Definizione scientifica del brain rot",
                    "Meccanismi neurologici coinvolti", 
                    "Studi recenti e statistiche",
                    "Correlazioni con tecnologie digitali"
                ],
                suggestions: [
                    "Inizia dalla definizione di base",
                    "Salta ai dati più recenti",
                    "Esplora le correlazioni",
                    "Vai alle soluzioni pratiche"
                ]
            },
            
            metodologie: {
                welcome: "🎯 Metodologie Innovative per combattere il brain rot!",
                keyPoints: [
                    "Approcci basati su neuroscienze",
                    "Tecniche di attenzione e focus",
                    "Strategie di memory training",
                    "Metodologie per diverse età"
                ],
                suggestions: [
                    "Trova metodologie per la tua età",
                    "Esplora tecniche di concentrazione",
                    "Scopri approcci neuroscientifici",
                    "Vai agli esempi pratici"
                ]
            },
            
            applicazioni: {
                welcome: "📊 Applicazioni Pratiche con risultati reali!",
                keyPoints: [
                    "Casi studio documentati",
                    "Risultati misurabili",
                    "Testimonianze di educatori",
                    "Implementazioni scolastiche"
                ],
                suggestions: [
                    "Vedi i casi più simili al tuo",
                    "Esplora i risultati quantitativi",
                    "Leggi le testimonianze",
                    "Scarica i template"
                ]
            },
            
            toolkit: {
                welcome: "🛠️ Toolkit Educativo con strumenti pronti all'uso!",
                keyPoints: [
                    "Test diagnostici validati",
                    "Schede operative scaricabili",
                    "Protocolli di intervento",
                    "Strumenti di valutazione"
                ],
                suggestions: [
                    "Inizia con i test diagnostici",
                    "Scarica le schede operative",
                    "Usa i protocolli guidati",
                    "Implementa le valutazioni"
                ]
            },
            
            movimento: {
                welcome: "🌟 Movimento Educativo - Unisciti alla community!",
                keyPoints: [
                    "Community di educatori innovatori",
                    "Condivisione di esperienze",
                    "Eventi e webinar",
                    "Collaborazioni e progetti"
                ],
                suggestions: [
                    "Iscriviti alla newsletter",
                    "Partecipa ai webinar",
                    "Condividi la tua esperienza",
                    "Proponi collaborazioni"
                ]
            }
        };
        
        this.init();
    }
    
    /**
     * Inizializza il companion system
     */
    init() {
        // Verifica se siamo in modalità TARES
        const urlParams = new URLSearchParams(window.location.search);
        const fromTARES = urlParams.get('from') === 'tares';
        
        if (fromTARES) {
            this.userProfile.level = urlParams.get('level') || 'unknown';
            this.userProfile.intent = urlParams.get('intent') || 'explore';
            this.userProfile.sessionId = urlParams.get('session');
            this.guidanceMode = 'auto';
        }
        
        // Crea interfaccia companion
        this.createCompanionInterface();
        
        // Bind eventi
        this.bindEvents();
        
        // Avvia guidance se necessario
        if (this.guidanceMode === 'auto') {
            setTimeout(() => {
                this.startPageGuidance();
            }, 2000);
        }
        
        console.log('🤖 TARES Companion initialized for:', this.currentPage);
    }
    
    /**
     * Crea interfaccia del companion
     */
    createCompanionInterface() {
        // Widget principale
        this.widget = document.createElement('div');
        this.widget.id = 'tares-companion-widget';
        this.widget.innerHTML = `
            <div class="tares-companion-button" id="tares-companion-btn">
                <span class="tares-avatar">🤖</span>
                <span class="tares-indicator"></span>
            </div>
        `;
        
        // Bubble di conversazione
        this.bubble = document.createElement('div');
        this.bubble.id = 'tares-companion-bubble';
        this.bubble.className = 'tares-bubble hidden';
        
        // Stili CSS
        this.addCompanionStyles();
        
        // Aggiungi al DOM
        document.body.appendChild(this.widget);
        document.body.appendChild(this.bubble);
    }
    
    /**
     * Aggiungi stili CSS per il companion
     */
    addCompanionStyles() {
        const style = document.createElement('style');
        style.textContent = `
            #tares-companion-widget {
                position: fixed;
                bottom: 20px;
                right: 20px;
                z-index: 10000;
                cursor: pointer;
                transition: all 0.3s ease;
            }
            
            .tares-companion-button {
                width: 60px;
                height: 60px;
                background: linear-gradient(135deg, #00ff88, #00cc6a);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: 0 4px 20px rgba(0, 255, 136, 0.3);
                position: relative;
                animation: gentle-pulse 3s infinite ease-in-out;
            }
            
            .tares-companion-button:hover {
                transform: scale(1.1);
                box-shadow: 0 6px 25px rgba(0, 255, 136, 0.5);
            }
            
            .tares-avatar {
                font-size: 24px;
                user-select: none;
            }
            
            .tares-indicator {
                position: absolute;
                top: -2px;
                right: -2px;
                width: 16px;
                height: 16px;
                background: #ff4444;
                border-radius: 50%;
                border: 2px solid white;
                display: none;
            }
            
            .tares-indicator.active {
                display: block;
            }
            
            @keyframes gentle-pulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.05); }
            }
            
            .tares-bubble {
                position: fixed;
                bottom: 90px;
                right: 20px;
                width: 320px;
                max-width: calc(100vw - 40px);
                background: rgba(26, 26, 26, 0.95);
                border: 1px solid #333;
                border-radius: 20px;
                padding: 20px;
                z-index: 9999;
                backdrop-filter: blur(10px);
                box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
                transition: all 0.3s ease;
                color: white;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            }
            
            .tares-bubble.hidden {
                opacity: 0;
                transform: translateY(20px);
                pointer-events: none;
            }
            
            .tares-bubble.visible {
                opacity: 1;
                transform: translateY(0);
                pointer-events: all;
            }
            
            .tares-bubble-header {
                display: flex;
                align-items: center;
                gap: 10px;
                margin-bottom: 15px;
                font-weight: 600;
                color: #00ff88;
            }
            
            .tares-bubble-content {
                font-size: 14px;
                line-height: 1.5;
                margin-bottom: 15px;
            }
            
            .tares-bubble-actions {
                display: flex;
                gap: 8px;
                flex-wrap: wrap;
            }
            
            .tares-action-btn {
                background: #333;
                border: 1px solid #555;
                color: white;
                padding: 6px 12px;
                border-radius: 15px;
                font-size: 12px;
                cursor: pointer;
                transition: all 0.2s ease;
            }
            
            .tares-action-btn:hover {
                background: #00ff88;
                color: #1a1a1a;
                border-color: #00ff88;
            }
            
            .tares-close-btn {
                position: absolute;
                top: 10px;
                right: 10px;
                background: none;
                border: none;
                color: #888;
                cursor: pointer;
                font-size: 18px;
                width: 20px;
                height: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .tares-close-btn:hover {
                color: #00ff88;
            }
            
            @media (max-width: 480px) {
                .tares-bubble {
                    width: calc(100vw - 20px);
                    right: 10px;
                    bottom: 90px;
                }
                
                #tares-companion-widget {
                    bottom: 10px;
                    right: 10px;
                }
            }
        `;
        
        document.head.appendChild(style);
    }
    
    /**
     * Bind eventi per il companion
     */
    bindEvents() {
        // Click sul widget
        document.getElementById('tares-companion-btn').addEventListener('click', () => {
            this.toggleBubble();
        });
        
        // Scroll handling
        window.addEventListener('scroll', () => {
            this.handleScroll();
        });
        
        // Resize handling
        window.addEventListener('resize', () => {
            this.handleResize();
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'h') { // Ctrl+H for Help
                e.preventDefault();
                this.showHelp();
            }
        });
    }
    
    /**
     * Avvia guidance per la pagina corrente
     */
    startPageGuidance() {
        const guidance = this.pageGuidance[this.currentPage];
        if (!guidance) return;
        
        // Attiva indicator
        this.activateIndicator();
        
        // Mostra welcome message dopo breve delay
        setTimeout(() => {
            this.showGuidanceMessage(guidance.welcome, guidance.suggestions);
        }, 1000);
    }
    
    /**
     * Mostra messaggio di guidance
     */
    showGuidanceMessage(message, actions = []) {
        this.bubble.innerHTML = `
            <button class="tares-close-btn" onclick="window.taresCompanion.hideBubble()">×</button>
            <div class="tares-bubble-header">
                <span>🤖</span>
                <span>TARES Companion</span>
            </div>
            <div class="tares-bubble-content">
                ${message}
            </div>
            <div class="tares-bubble-actions">
                ${actions.map(action => `
                    <button class="tares-action-btn" onclick="window.taresCompanion.handleAction('${action}')">
                        ${action}
                    </button>
                `).join('')}
                <button class="tares-action-btn" onclick="window.taresCompanion.showFullGuidance()">
                    📋 Guida Completa
                </button>
            </div>
        `;
        
        this.showBubble();
    }
    
    /**
     * Mostra guidance completa per la pagina
     */
    showFullGuidance() {
        const guidance = this.pageGuidance[this.currentPage];
        if (!guidance) return;
        
        this.bubble.innerHTML = `
            <button class="tares-close-btn" onclick="window.taresCompanion.hideBubble()">×</button>
            <div class="tares-bubble-header">
                <span>📋</span>
                <span>Guida Completa</span>
            </div>
            <div class="tares-bubble-content">
                <strong>Punti Chiave:</strong><br>
                ${guidance.keyPoints.map(point => `• ${point}`).join('<br>')}
                <br><br>
                <strong>Cosa puoi fare:</strong><br>
                ${guidance.suggestions.map(suggestion => `• ${suggestion}`).join('<br>')}
            </div>
            <div class="tares-bubble-actions">
                <button class="tares-action-btn" onclick="window.taresCompanion.scrollToSection('top')">
                    ⬆️ Vai all'inizio
                </button>
                <button class="tares-action-btn" onclick="window.taresCompanion.highlightKeyContent()">
                    🔍 Evidenzia Contenuti
                </button>
                <button class="tares-action-btn" onclick="window.taresCompanion.showNavigationHelp()">
                    🧭 Navigazione
                </button>
            </div>
        `;
    }
    
    /**
     * Gestisce azioni del companion
     */
    handleAction(action) {
        console.log('TARES Companion action:', action);
        
        // Analizza l'azione e esegue il comportamento appropriato
        if (action.includes('età')) {
            this.showAgeSpecificContent();
        } else if (action.includes('base') || action.includes('definizione')) {
            this.scrollToSection('basics');
        } else if (action.includes('dati') || action.includes('statistiche')) {
            this.scrollToSection('data');
        } else if (action.includes('avanzat')) {
            this.scrollToSection('advanced');
        } else if (action.includes('pratico') || action.includes('esempi')) {
            this.navigateToSection('applicazioni');
        } else if (action.includes('tool') || action.includes('strument')) {
            this.navigateToSection('toolkit');
        } else {
            this.showContextualHelp(action);
        }
        
        // Nascondi bubble dopo l'azione
        setTimeout(() => {
            this.hideBubble();
        }, 500);
    }
    
    /**
     * Mostra contenuto specifico per età
     */
    showAgeSpecificContent() {
        const level = this.userProfile.level;
        let message = '';
        
        switch (level) {
            case 'beginner':
                message = "🎯 Perfetto! Ti mostro i contenuti più semplici e accessibili.";
                break;
            case 'intermediate':
                message = "📚 Ottimo! Hai un buon livello, ti guido ai contenuti intermedi.";
                break;
            case 'advanced':
                message = "🚀 Eccellente! Vai direttamente ai contenuti avanzati e alle ricerche.";
                break;
            default:
                message = "🤔 Fammi capire il tuo livello per consigliarti meglio!";
        }
        
        this.showGuidanceMessage(message, ['Contenuti Base', 'Contenuti Intermedi', 'Contenuti Avanzati']);
    }
    
    /**
     * Scorri a una sezione specifica
     */
    scrollToSection(sectionId) {
        const element = document.getElementById(sectionId) || 
                       document.querySelector(`[data-section="${sectionId}"]`) ||
                       document.querySelector('h1, h2, h3');
        
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            this.highlightElement(element);
        }
    }
    
    /**
     * Naviga a una sezione diversa
     */
    navigateToSection(section) {
        const baseUrl = window.location.origin;
        const sectionUrls = {
            osservatorio: '/osservatorio-brain-rot',
            metodologie: '/metodologie-innovative', 
            applicazioni: '/applicazioni-pratiche',
            toolkit: '/toolkit-educativo',
            movimento: '/movimento-educativo'
        };
        
        const url = sectionUrls[section];
        if (url) {
            window.location.href = `${baseUrl}${url}?from=tares&level=${this.userProfile.level}&session=${this.userProfile.sessionId}`;
        }
    }
    
    /**
     * Evidenzia elementi chiave della pagina
     */
    highlightKeyContent() {
        const keyElements = document.querySelectorAll('h1, h2, h3, .highlight, .important, .key-point');
        
        keyElements.forEach((element, index) => {
            setTimeout(() => {
                this.highlightElement(element, 2000);
            }, index * 300);
        });
        
        this.showGuidanceMessage("🔍 Contenuti chiave evidenziati! Scorri la pagina per vederli.", ['Rimuovi Evidenziazioni']);
    }
    
    /**
     * Evidenzia un elemento specifico
     */
    highlightElement(element, duration = 3000) {
        const originalStyle = element.style.cssText;
        
        element.style.cssText += `
            background: rgba(0, 255, 136, 0.2) !important;
            border: 2px solid #00ff88 !important;
            border-radius: 8px !important;
            padding: 10px !important;
            transition: all 0.3s ease !important;
        `;
        
        setTimeout(() => {
            element.style.cssText = originalStyle;
        }, duration);
    }
    
    /**
     * Mostra help per la navigazione
     */
    showNavigationHelp() {
        this.bubble.innerHTML = `
            <button class="tares-close-btn" onclick="window.taresCompanion.hideBubble()">×</button>
            <div class="tares-bubble-header">
                <span>🧭</span>
                <span>Aiuto Navigazione</span>
            </div>
            <div class="tares-bubble-content">
                <strong>Scorciatoie Utili:</strong><br>
                • <kbd>Ctrl+H</kbd> - Mostra questo aiuto<br>
                • <kbd>Ctrl+T</kbd> - Torna a TARES Gateway<br>
                • <kbd>Ctrl+F</kbd> - Cerca nella pagina<br>
                <br>
                <strong>Navigazione Veloce:</strong><br>
                • Click sui titoli per navigare<br>
                • Usa il menu in alto per le sezioni<br>
                • Scorri con mouse wheel o frecce<br>
            </div>
            <div class="tares-bubble-actions">
                <button class="tares-action-btn" onclick="window.taresCompanion.showSiteMap()">
                    🗺️ Mappa Sito
                </button>
                <button class="tares-action-btn" onclick="window.taresCompanion.goToGateway()">
                    🤖 TARES Gateway
                </button>
            </div>
        `;
    }
    
    /**
     * Mostra mappa del sito
     */
    showSiteMap() {
        const sections = Object.keys(this.pageGuidance).map(key => {
            const guidance = this.pageGuidance[key];
            return `
                <div style="margin: 10px 0; padding: 8px; background: #333; border-radius: 6px; cursor: pointer;" 
                     onclick="window.taresCompanion.navigateToSection('${key}')">
                    <strong>${key.charAt(0).toUpperCase() + key.slice(1)}</strong><br>
                    <small>${guidance.keyPoints[0]}</small>
                </div>
            `;
        }).join('');
        
        this.bubble.innerHTML = `
            <button class="tares-close-btn" onclick="window.taresCompanion.hideBubble()">×</button>
            <div class="tares-bubble-header">
                <span>🗺️</span>
                <span>Mappa del Sito</span>
            </div>
            <div class="tares-bubble-content">
                ${sections}
            </div>
        `;
    }
    
    /**
     * Torna al TARES Gateway
     */
    goToGateway() {
        if (confirm('Vuoi tornare al TARES Gateway?')) {
            window.location.href = `${window.location.origin}/tares-gateway.html`;
        }
    }
    
    /**
     * Toggle visibility del bubble
     */
    toggleBubble() {
        if (this.isVisible) {
            this.hideBubble();
        } else {
            this.showBubble();
        }
    }
    
    /**
     * Mostra bubble
     */
    showBubble() {
        this.bubble.classList.remove('hidden');
        this.bubble.classList.add('visible');
        this.isVisible = true;
        this.deactivateIndicator();
    }
    
    /**
     * Nascondi bubble
     */
    hideBubble() {
        this.bubble.classList.remove('visible');
        this.bubble.classList.add('hidden');
        this.isVisible = false;
    }
    
    /**
     * Attiva indicator per attenzione
     */
    activateIndicator() {
        const indicator = document.querySelector('.tares-indicator');
        if (indicator) {
            indicator.classList.add('active');
        }
    }
    
    /**
     * Disattiva indicator
     */
    deactivateIndicator() {
        const indicator = document.querySelector('.tares-indicator');
        if (indicator) {
            indicator.classList.remove('active');
        }
    }
    
    /**
     * Gestisce scroll per auto-hide
     */
    handleScroll() {
        if (this.isVisible) {
            // Auto-hide bubble durante scroll rapido
            clearTimeout(this.scrollTimeout);
            this.scrollTimeout = setTimeout(() => {
                // Bubble rimane visibile
            }, 100);
        }
    }
    
    /**
     * Gestisce resize per responsive
     */
    handleResize() {
        // Adjust bubble position on resize
        if (window.innerWidth < 480) {
            this.bubble.style.width = 'calc(100vw - 20px)';
            this.bubble.style.right = '10px';
        } else {
            this.bubble.style.width = '320px';
            this.bubble.style.right = '20px';
        }
    }
    
    /**
     * Rileva pagina corrente
     */
    detectCurrentPage() {
        const path = window.location.pathname;
        
        if (path.includes('osservatorio')) return 'osservatorio';
        if (path.includes('metodologie')) return 'metodologie';
        if (path.includes('applicazioni')) return 'applicazioni';
        if (path.includes('toolkit')) return 'toolkit';
        if (path.includes('movimento')) return 'movimento';
        
        return 'home';
    }
    
    /**
     * Carica profilo utente
     */
    loadUserProfile() {
        try {
            const saved = localStorage.getItem('tares_user_profile');
            return saved ? JSON.parse(saved) : this.initializeUserProfile();
        } catch (error) {
            return this.initializeUserProfile();
        }
    }
    
    /**
     * Inizializza profilo utente
     */
    initializeUserProfile() {
        return {
            level: 'unknown',
            intent: 'explore',
            sessionId: null,
            preferences: {
                guidance: 'auto',
                notifications: true
            }
        };
    }
}

// Inizializza companion quando DOM è pronto
document.addEventListener('DOMContentLoaded', () => {
    window.taresCompanion = new TARESCompanion();
});

// Export per uso esterno
if (typeof window !== 'undefined') {
    window.TARESCompanion = TARESCompanion;
}