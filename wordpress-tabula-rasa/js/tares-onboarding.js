/**
 * TARES Progressive Onboarding System
 * Guides users through TARES capabilities with contextual tutorials
 * Adapts to user pace and learning style
 */

class TARESOnboarding {
    constructor() {
        this.isActive = false;
        this.currentStep = 0;
        this.userProgress = this.loadUserProgress();
        this.onboardingComplete = this.userProgress.completed || false;
        this.adaptiveMode = true; // Adapts to user behavior
        
        // Onboarding steps
        this.steps = [
            {
                id: 'welcome',
                title: '👋 Benvenuto in TARES!',
                content: 'Sono il tuo compagno AI educativo intelligente. Ti accompagnerò nell\'esplorazione di gabrielebalog.com.',
                actions: ['Iniziamo!', 'Salta tutorial'],
                trigger: 'auto',
                duration: 5000,
                adaptive: false
            },
            {
                id: 'conversation',
                title: '💬 Parla con me!',
                content: 'Puoi scrivermi qualsiasi cosa: domande, curiosità, o semplicemente quello che stai pensando.',
                actions: ['Prova a scrivermi qualcosa', 'Mostra esempi'],
                trigger: 'input_focus',
                duration: 'user_controlled',
                adaptive: true
            },
            {
                id: 'calibration',
                title: '🎯 Calibrazione Intelligente',
                content: 'Mentre parliamo, analizzo il tuo stile comunicativo per adattarmi perfettamente a te!',
                actions: ['Interessante!', 'Come funziona?'],
                trigger: 'first_message',
                duration: 'user_controlled',
                adaptive: true
            },
            {
                id: 'navigation',
                title: '🧭 Navigazione Guidata',
                content: 'Ti guido attraverso i contenuti di Gabriele basandomi sui tuoi interessi e livello.',
                actions: ['Mostra le sezioni', 'Vai ai contenuti'],
                trigger: 'interest_detected',
                duration: 'user_controlled',
                adaptive: true
            },
            {
                id: 'companion',
                title: '🤖 Compagno Permanente',
                content: 'Anche nel sito tradizionale, resto con te come companion. Puoi chiamarmi sempre!',
                actions: ['Perfetto!', 'Personalizza TARES'],
                trigger: 'navigation_intent',
                duration: 'user_controlled',
                adaptive: true
            },
            {
                id: 'features',
                title: '✨ Funzionalità Avanzate',
                content: 'Scopri le mie capacità: riformulazione testi, connessioni cosmiche, controlli personalità.',
                actions: ['Esplora funzionalità', 'Inizia l\'esperienza'],
                trigger: 'advanced_interest',
                duration: 'user_controlled',
                adaptive: true
            }
        ];
        
        // Overlay elements
        this.overlay = null;
        this.tooltip = null;
        this.spotlight = null;
        
        this.init();
    }
    
    /**
     * Inizializza sistema di onboarding
     */
    init() {
        if (this.onboardingComplete && !this.shouldRepeatOnboarding()) {
            console.log('🎓 TARES Onboarding: User already completed');
            return;
        }
        
        this.createOnboardingElements();
        this.bindEvents();
        
        // Avvia onboarding automatico dopo breve delay
        setTimeout(() => {
            this.startOnboarding();
        }, 4000);
        
        console.log('🎓 TARES Onboarding System initialized');
    }
    
    /**
     * Crea elementi UI per onboarding
     */
    createOnboardingElements() {
        // Overlay principale
        this.overlay = document.createElement('div');
        this.overlay.id = 'tares-onboarding-overlay';
        this.overlay.className = 'tares-onboarding-overlay hidden';
        
        // Tooltip per spiegazioni
        this.tooltip = document.createElement('div');
        this.tooltip.id = 'tares-onboarding-tooltip';
        this.tooltip.className = 'tares-onboarding-tooltip hidden';
        
        // Spotlight per evidenziare elementi
        this.spotlight = document.createElement('div');
        this.spotlight.id = 'tares-onboarding-spotlight';
        this.spotlight.className = 'tares-onboarding-spotlight hidden';
        
        // Aggiungi stili
        this.addOnboardingStyles();
        
        // Aggiungi al DOM
        document.body.appendChild(this.overlay);
        document.body.appendChild(this.tooltip);
        document.body.appendChild(this.spotlight);
    }
    
    /**
     * Aggiungi stili CSS per onboarding
     */
    addOnboardingStyles() {
        const style = document.createElement('style');
        style.id = 'tares-onboarding-styles';
        style.textContent = `
            .tares-onboarding-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
                opacity: 0;
                transition: opacity 0.5s ease;
                backdrop-filter: blur(5px);
            }
            
            .tares-onboarding-overlay.visible {
                opacity: 1;
            }
            
            .tares-onboarding-overlay.hidden {
                opacity: 0;
                pointer-events: none;
            }
            
            .tares-onboarding-modal {
                background: linear-gradient(135deg, #1a1a1a, #2a2a2a);
                border: 2px solid #00ff88;
                border-radius: 20px;
                padding: 40px;
                max-width: 500px;
                width: 90%;
                color: white;
                text-align: center;
                position: relative;
                transform: scale(0.8);
                transition: transform 0.3s ease;
                box-shadow: 0 20px 60px rgba(0, 255, 136, 0.3);
            }
            
            .tares-onboarding-overlay.visible .tares-onboarding-modal {
                transform: scale(1);
            }
            
            .tares-onboarding-header {
                margin-bottom: 20px;
            }
            
            .tares-onboarding-header h3 {
                margin: 0;
                font-size: 1.8rem;
                color: #00ff88;
                margin-bottom: 10px;
            }
            
            .tares-onboarding-content {
                font-size: 1.1rem;
                line-height: 1.6;
                margin-bottom: 30px;
                color: #cccccc;
            }
            
            .tares-onboarding-actions {
                display: flex;
                gap: 15px;
                justify-content: center;
                flex-wrap: wrap;
            }
            
            .tares-onboarding-btn {
                background: linear-gradient(135deg, #00ff88, #00cc6a);
                color: #1a1a1a;
                border: none;
                padding: 12px 24px;
                border-radius: 25px;
                cursor: pointer;
                font-weight: 600;
                font-size: 1rem;
                transition: all 0.3s ease;
            }
            
            .tares-onboarding-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 8px 25px rgba(0, 255, 136, 0.5);
            }
            
            .tares-onboarding-btn.secondary {
                background: transparent;
                color: white;
                border: 1px solid #555;
            }
            
            .tares-onboarding-btn.secondary:hover {
                background: #333;
                border-color: #00ff88;
            }
            
            .tares-onboarding-progress {
                position: absolute;
                bottom: -30px;
                left: 50%;
                transform: translateX(-50%);
                display: flex;
                gap: 8px;
            }
            
            .tares-progress-dot {
                width: 10px;
                height: 10px;
                border-radius: 50%;
                background: #333;
                transition: background 0.3s ease;
            }
            
            .tares-progress-dot.active {
                background: #00ff88;
            }
            
            .tares-progress-dot.completed {
                background: #00cc6a;
            }
            
            .tares-onboarding-tooltip {
                position: absolute;
                z-index: 10001;
                background: rgba(26, 26, 26, 0.95);
                border: 1px solid #00ff88;
                border-radius: 15px;
                padding: 15px 20px;
                color: white;
                font-size: 14px;
                max-width: 250px;
                opacity: 0;
                transform: translateY(10px);
                transition: all 0.3s ease;
                backdrop-filter: blur(10px);
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            }
            
            .tares-onboarding-tooltip.visible {
                opacity: 1;
                transform: translateY(0);
            }
            
            .tares-onboarding-tooltip::before {
                content: '';
                position: absolute;
                bottom: -8px;
                left: 50%;
                transform: translateX(-50%);
                width: 0;
                height: 0;
                border-left: 8px solid transparent;
                border-right: 8px solid transparent;
                border-top: 8px solid #00ff88;
            }
            
            .tares-onboarding-spotlight {
                position: absolute;
                z-index: 9999;
                border: 3px solid #00ff88;
                border-radius: 10px;
                background: rgba(0, 255, 136, 0.1);
                pointer-events: none;
                opacity: 0;
                transition: all 0.5s ease;
                animation: spotlight-pulse 2s infinite ease-in-out;
            }
            
            .tares-onboarding-spotlight.visible {
                opacity: 1;
            }
            
            @keyframes spotlight-pulse {
                0%, 100% { 
                    box-shadow: 0 0 20px rgba(0, 255, 136, 0.5);
                    transform: scale(1);
                }
                50% { 
                    box-shadow: 0 0 40px rgba(0, 255, 136, 0.8);
                    transform: scale(1.02);
                }
            }
            
            .tares-onboarding-skip {
                position: absolute;
                top: 15px;
                right: 15px;
                background: none;
                border: none;
                color: #888;
                cursor: pointer;
                font-size: 18px;
                width: 25px;
                height: 25px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: all 0.3s ease;
            }
            
            .tares-onboarding-skip:hover {
                background: #333;
                color: #00ff88;
            }
            
            @media (max-width: 480px) {
                .tares-onboarding-modal {
                    padding: 25px;
                    margin: 20px;
                }
                
                .tares-onboarding-actions {
                    flex-direction: column;
                }
                
                .tares-onboarding-btn {
                    width: 100%;
                }
            }
        `;
        
        document.head.appendChild(style);
    }
    
    /**
     * Avvia processo di onboarding
     */
    startOnboarding() {
        if (this.isActive) return;
        
        this.isActive = true;
        this.currentStep = 0;
        this.showStep(this.steps[0]);
        
        console.log('🎓 Starting TARES onboarding');
    }
    
    /**
     * Mostra step specifico
     */
    showStep(step) {
        const modal = this.createStepModal(step);
        this.overlay.innerHTML = '';
        this.overlay.appendChild(modal);
        
        this.overlay.classList.remove('hidden');
        this.overlay.classList.add('visible');
        
        // Spotlight su elementi specifici se necessario
        this.showSpotlightForStep(step);
        
        // Auto-advance per alcuni step
        if (step.duration !== 'user_controlled') {
            setTimeout(() => {
                if (step.id === this.steps[this.currentStep]?.id) {
                    this.nextStep();
                }
            }, step.duration);
        }
    }
    
    /**
     * Crea modal per step
     */
    createStepModal(step) {
        const modal = document.createElement('div');
        modal.className = 'tares-onboarding-modal';
        
        modal.innerHTML = `
            <button class="tares-onboarding-skip" onclick="window.taresOnboarding.skipOnboarding()">×</button>
            
            <div class="tares-onboarding-header">
                <h3>${step.title}</h3>
            </div>
            
            <div class="tares-onboarding-content">
                ${step.content}
            </div>
            
            <div class="tares-onboarding-actions">
                ${step.actions.map((action, index) => `
                    <button class="tares-onboarding-btn ${index > 0 ? 'secondary' : ''}" 
                            onclick="window.taresOnboarding.handleStepAction('${step.id}', '${action}', ${index})">
                        ${action}
                    </button>
                `).join('')}
            </div>
            
            <div class="tares-onboarding-progress">
                ${this.steps.map((s, index) => `
                    <div class="tares-progress-dot ${
                        index < this.currentStep ? 'completed' : 
                        index === this.currentStep ? 'active' : ''
                    }"></div>
                `).join('')}
            </div>
        `;
        
        return modal;
    }
    
    /**
     * Gestisce azioni degli step
     */
    handleStepAction(stepId, action, actionIndex) {
        const step = this.steps.find(s => s.id === stepId);
        
        // Salva scelta utente
        this.userProgress.choices = this.userProgress.choices || {};
        this.userProgress.choices[stepId] = { action, actionIndex, timestamp: Date.now() };
        
        // Comportamenti specifici per azione
        switch (action) {
            case 'Salta tutorial':
                this.skipOnboarding();
                return;
                
            case 'Iniziamo!':
                this.nextStep();
                break;
                
            case 'Mostra esempi':
                this.showExamples();
                break;
                
            case 'Come funziona?':
                this.showCalibrationDetails();
                break;
                
            case 'Mostra le sezioni':
                this.showSiteMap();
                break;
                
            case 'Personalizza TARES':
                this.showPersonalizationOptions();
                break;
                
            case 'Esplora funzionalità':
                this.showAdvancedFeatures();
                break;
                
            case 'Inizia l\'esperienza':
                this.completeOnboarding();
                break;
                
            default:
                this.nextStep();
        }
        
        this.saveUserProgress();
    }
    
    /**
     * Prossimo step
     */
    nextStep() {
        this.currentStep++;
        
        if (this.currentStep >= this.steps.length) {
            this.completeOnboarding();
            return;
        }
        
        const nextStep = this.steps[this.currentStep];
        
        // Verifica se step dovrebbe essere saltato in base al comportamento adattivo
        if (this.shouldSkipStep(nextStep)) {
            this.nextStep();
            return;
        }
        
        this.showStep(nextStep);
    }
    
    /**
     * Verifica se saltare step (comportamento adattivo)
     */
    shouldSkipStep(step) {
        if (!step.adaptive) return false;
        
        // Logic per skip basata su comportamento utente
        const userChoices = this.userProgress.choices || {};
        
        if (step.id === 'calibration' && userChoices.conversation?.action === 'Salta tutorial') {
            return true;
        }
        
        return false;
    }
    
    /**
     * Mostra esempi di conversazione
     */
    showExamples() {
        this.showTooltip(
            document.getElementById('chatInput'),
            `Prova a scrivere cose come:<br>
            • "Aiutami con il brain rot"<br>
            • "Metodologie per bambini"<br>
            • "Strumenti per insegnanti"<br>
            • "Accompagnami nel sito"`
        );
        
        setTimeout(() => {
            this.nextStep();
        }, 5000);
    }
    
    /**
     * Mostra dettagli calibrazione
     */
    showCalibrationDetails() {
        this.showTooltip(
            document.querySelector('.tares-avatar'),
            `La calibrazione analizza:<br>
            • Il tuo vocabolario<br>
            • La complessità delle frasi<br>
            • I tuoi interessi<br>
            • Il tuo stile comunicativo<br><br>
            Tutto in modo naturale e trasparente!`
        );
        
        setTimeout(() => {
            this.nextStep();
        }, 6000);
    }
    
    /**
     * Mostra mappa del sito
     */
    showSiteMap() {
        const sections = [
            '🧠 Osservatorio Brain Rot',
            '🎯 Metodologie Innovative', 
            '📊 Applicazioni Pratiche',
            '🛠️ Toolkit Educativo',
            '🌟 Movimento Educativo'
        ];
        
        this.showTooltip(
            document.querySelector('.quick-actions'),
            `Sezioni principali:<br>${sections.map(s => `• ${s}`).join('<br>')}`
        );
        
        setTimeout(() => {
            this.nextStep();
        }, 5000);
    }
    
    /**
     * Mostra opzioni personalizzazione
     */
    showPersonalizationOptions() {
        this.showTooltip(
            document.querySelector('.navigation-options'),
            `Puoi personalizzare:<br>
            • Livello di formalità<br>
            • Complessità linguistica<br>
            • Stile di risposta<br>
            • Tipo di contenuti<br><br>
            Usa "⚙️ Personalizza" per accedere!`
        );
        
        setTimeout(() => {
            this.nextStep();
        }, 6000);
    }
    
    /**
     * Mostra funzionalità avanzate
     */
    showAdvancedFeatures() {
        const features = [
            '💡 Riformulazione intelligente testi',
            '🌌 Connessioni cosmiche',
            '🎛️ Controlli personalità avanzati',
            '📊 Analytics di apprendimento',
            '🔄 Adattamento continuo'
        ];
        
        this.showTooltip(
            document.querySelector('.tares-avatar'),
            `Funzionalità avanzate:<br>${features.map(f => `• ${f}`).join('<br>')}`
        );
        
        setTimeout(() => {
            this.nextStep();
        }, 7000);
    }
    
    /**
     * Mostra tooltip
     */
    showTooltip(element, content) {
        if (!element) return;
        
        const rect = element.getBoundingClientRect();
        
        this.tooltip.innerHTML = content;
        this.tooltip.style.top = `${rect.bottom + 15}px`;
        this.tooltip.style.left = `${rect.left + rect.width/2}px`;
        this.tooltip.style.transform = 'translateX(-50%)';
        
        this.tooltip.classList.remove('hidden');
        this.tooltip.classList.add('visible');
        
        // Spotlight sull'elemento
        this.showSpotlight(element);
    }
    
    /**
     * Mostra spotlight su elemento
     */
    showSpotlight(element) {
        if (!element) return;
        
        const rect = element.getBoundingClientRect();
        
        this.spotlight.style.top = `${rect.top - 5}px`;
        this.spotlight.style.left = `${rect.left - 5}px`;
        this.spotlight.style.width = `${rect.width + 10}px`;
        this.spotlight.style.height = `${rect.height + 10}px`;
        
        this.spotlight.classList.remove('hidden');
        this.spotlight.classList.add('visible');
    }
    
    /**
     * Nasconde tooltip e spotlight
     */
    hideTooltipAndSpotlight() {
        this.tooltip.classList.remove('visible');
        this.tooltip.classList.add('hidden');
        
        this.spotlight.classList.remove('visible');
        this.spotlight.classList.add('hidden');
    }
    
    /**
     * Mostra spotlight per step specifico
     */
    showSpotlightForStep(step) {
        const elementMap = {
            'conversation': '#chatInput',
            'navigation': '.quick-actions',
            'companion': '.navigation-options'
        };
        
        const selector = elementMap[step.id];
        if (selector) {
            const element = document.querySelector(selector);
            if (element) {
                setTimeout(() => {
                    this.showSpotlight(element);
                }, 500);
            }
        }
    }
    
    /**
     * Completa onboarding
     */
    completeOnboarding() {
        this.isActive = false;
        this.onboardingComplete = true;
        this.userProgress.completed = true;
        this.userProgress.completedAt = new Date().toISOString();
        
        this.hideOnboarding();
        this.saveUserProgress();
        
        // Messaggio di completamento
        setTimeout(() => {
            if (window.gateway) {
                window.gateway.addMessage('tares', 
                    '🎉 Perfetto! Ora conosci tutte le mie funzionalità. Sono pronto per aiutarti nell\'esplorazione di gabrielebalog.com! Cosa ti incuriosisce di più?'
                );
            }
        }, 1000);
        
        console.log('🎓 TARES Onboarding completed');
    }
    
    /**
     * Salta onboarding
     */
    skipOnboarding() {
        this.isActive = false;
        this.userProgress.skipped = true;
        this.userProgress.skippedAt = new Date().toISOString();
        
        this.hideOnboarding();
        this.saveUserProgress();
        
        console.log('🎓 TARES Onboarding skipped');
    }
    
    /**
     * Nasconde onboarding
     */
    hideOnboarding() {
        this.overlay.classList.remove('visible');
        this.overlay.classList.add('hidden');
        this.hideTooltipAndSpotlight();
    }
    
    /**
     * Bind eventi
     */
    bindEvents() {
        // Trigger per step specifici
        document.addEventListener('focus', (e) => {
            if (e.target.id === 'chatInput' && this.isActive) {
                this.triggerStepIfActive('conversation');
            }
        });
        
        // Primo messaggio
        document.addEventListener('taresFirstMessage', () => {
            this.triggerStepIfActive('calibration');
        });
        
        // Interesse rilevato
        document.addEventListener('taresInterestDetected', () => {
            this.triggerStepIfActive('navigation');
        });
    }
    
    /**
     * Trigger step se attivo
     */
    triggerStepIfActive(stepId) {
        if (!this.isActive) return;
        
        const step = this.steps.find(s => s.id === stepId);
        if (step && this.steps[this.currentStep]?.id === stepId) {
            // Step già mostrato, procedi al prossimo
            setTimeout(() => {
                this.nextStep();
            }, 2000);
        }
    }
    
    /**
     * Verifica se ripetere onboarding
     */
    shouldRepeatOnboarding() {
        const lastCompleted = this.userProgress.completedAt;
        if (!lastCompleted) return true;
        
        const daysSinceCompleted = (Date.now() - new Date(lastCompleted).getTime()) / (1000 * 60 * 60 * 24);
        return daysSinceCompleted > 30; // Ripeti dopo 30 giorni
    }
    
    /**
     * Carica progresso utente
     */
    loadUserProgress() {
        try {
            const saved = localStorage.getItem('tares_onboarding_progress');
            return saved ? JSON.parse(saved) : {};
        } catch (error) {
            console.warn('Cannot load onboarding progress:', error);
            return {};
        }
    }
    
    /**
     * Salva progresso utente
     */
    saveUserProgress() {
        try {
            localStorage.setItem('tares_onboarding_progress', JSON.stringify(this.userProgress));
        } catch (error) {
            console.warn('Cannot save onboarding progress:', error);
        }
    }
    
    /**
     * Reset onboarding (per testing)
     */
    resetOnboarding() {
        this.userProgress = {};
        this.onboardingComplete = false;
        this.currentStep = 0;
        this.saveUserProgress();
        console.log('🎓 TARES Onboarding reset');
    }
}

// Inizializza quando DOM è pronto
document.addEventListener('DOMContentLoaded', () => {
    // Delay per permettere inizializzazione di altri sistemi
    setTimeout(() => {
        window.taresOnboarding = new TARESOnboarding();
    }, 1000);
});

// Export per uso esterno
if (typeof window !== 'undefined') {
    window.TARESOnboarding = TARESOnboarding;
}