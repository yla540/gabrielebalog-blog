/**
 * TARES Intelligent Router System
 * Routes user conversations to appropriate content sections
 * Maintains context and provides smart navigation
 */

class TARESRouter {
    constructor() {
        this.contentSections = {
            osservatorio: {
                keywords: ['brain rot', 'cervello', 'neuroscienze', 'cognitiv', 'attenzione', 'memoria', 'ricerca'],
                url: 'https://gabrielebalog.com/osservatorio-brain-rot',
                description: 'Ricerche scientifiche su brain rot e neuroscienze cognitive',
                taresIntro: 'Ti porto nell\'Osservatorio Brain Rot, dove troverai le ultime ricerche scientifiche!'
            },
            
            metodologie: {
                keywords: ['insegna', 'metod', 'didatt', 'pedagog', 'lezione', 'student', 'scuola', 'educativ'],
                url: 'https://gabrielebalog.com/metodologie-innovative',
                description: 'Metodologie educative innovative basate su neuroscienze',
                taresIntro: 'Perfetto! Le Metodologie Innovative ti daranno strumenti concreti per l\'insegnamento.'
            },
            
            applicazioni: {
                keywords: ['cas', 'esemp', 'pratt', 'applic', 'esperie', 'risultat', 'studio'],
                url: 'https://gabrielebalog.com/applicazioni-pratiche',
                description: 'Casi studio e applicazioni pratiche delle metodologie',
                taresIntro: 'Ti mostro le Applicazioni Pratiche con casi reali e risultati tangibili!'
            },
            
            toolkit: {
                keywords: ['strument', 'tool', 'risor', 'material', 'download', 'guida', 'test'],
                url: 'https://gabrielebalog.com/toolkit-educativo',
                description: 'Strumenti pratici e risorse scaricabili per educatori',
                taresIntro: 'Eccellente! Nel Toolkit troverai strumenti pronti all\'uso per le tue esigenze.'
            },
            
            movimento: {
                keywords: ['comunit', 'network', 'gruppo', 'condivid', 'collabor', 'movimento', 'insieme'],
                url: 'https://gabrielebalog.com/movimento-educativo',
                description: 'Community di educatori e movimento per l\'innovazione didattica',
                taresIntro: 'Ti unisco al Movimento Educativo dove potrai connetterti con altri innovatori!'
            }
        };
        
        this.userIntent = {
            explore: ['esplor', 'naviga', 'guid', 'mostram', 'accompagna', 'tour'],
            learn: ['impar', 'studi', 'capir', 'approfond', 'scopr'],
            solve: ['problem', 'difficolt', 'aiut', 'soluz', 'risolv'],
            connect: ['contat', 'community', 'iscri', 'newsletter', 'collegarmi']
        };
        
        this.conversationHistory = [];
        this.currentContext = null;
        this.userProfile = this.initializeUserProfile();
    }
    
    /**
     * Analizza messaggio utente e determina la migliore azione
     */
    analyzeUserMessage(message, conversationHistory = []) {
        this.conversationHistory = conversationHistory;
        
        const analysis = {
            message: message.toLowerCase(),
            intent: this.detectIntent(message),
            section: this.detectContentSection(message),
            urgency: this.detectUrgency(message),
            level: this.estimateUserLevel(message),
            emotions: this.detectEmotions(message),
            confidence: 0
        };
        
        // Calcola confidence score
        analysis.confidence = this.calculateConfidence(analysis);
        
        return this.generateRouting(analysis);
    }
    
    /**
     * Rileva l'intent principale dell'utente
     */
    detectIntent(message) {
        const lowerMessage = message.toLowerCase();
        
        for (const [intent, keywords] of Object.entries(this.userIntent)) {
            for (const keyword of keywords) {
                if (lowerMessage.includes(keyword)) {
                    return intent;
                }
            }
        }
        
        // Intent di default basato su pattern
        if (lowerMessage.includes('?')) return 'learn';
        if (lowerMessage.includes('!')) return 'solve';
        
        return 'explore';
    }
    
    /**
     * Identifica la sezione di contenuto più rilevante
     */
    detectContentSection(message) {
        const lowerMessage = message.toLowerCase();
        let bestMatch = null;
        let maxScore = 0;
        
        for (const [section, data] of Object.entries(this.contentSections)) {
            let score = 0;
            
            for (const keyword of data.keywords) {
                if (lowerMessage.includes(keyword)) {
                    score += keyword.length; // Keywords più lunghi hanno più peso
                }
            }
            
            if (score > maxScore) {
                maxScore = score;
                bestMatch = section;
            }
        }
        
        return bestMatch;
    }
    
    /**
     * Rileva urgenza nella richiesta
     */
    detectUrgency(message) {
        const urgentWords = ['urgent', 'subito', 'immediat', 'veloce', 'presto', 'aiuto'];
        const lowerMessage = message.toLowerCase();
        
        return urgentWords.some(word => lowerMessage.includes(word)) ? 'high' : 'normal';
    }
    
    /**
     * Stima il livello dell'utente dal linguaggio
     */
    estimateUserLevel(message) {
        const words = message.split(' ');
        const avgWordLength = words.reduce((sum, word) => sum + word.length, 0) / words.length;
        const complexity = message.split(',').length; // Complessità sintattica
        
        if (avgWordLength > 6 && complexity > 2) return 'advanced';
        if (avgWordLength > 4 && complexity > 1) return 'intermediate';
        return 'beginner';
    }
    
    /**
     * Rileva emozioni nel messaggio
     */
    detectEmotions(message) {
        const emotions = {
            excitement: ['entusias', 'fantastico', 'incredibile', '!', 'wow'],
            confusion: ['confus', 'non capisco', '?', 'non so', 'help'],
            frustration: ['difficile', 'problem', 'non funziona', 'frustant'],
            curiosity: ['interessante', 'curioso', 'vorrei sapere', 'come']
        };
        
        const lowerMessage = message.toLowerCase();
        const detected = [];
        
        for (const [emotion, keywords] of Object.entries(emotions)) {
            if (keywords.some(keyword => lowerMessage.includes(keyword))) {
                detected.push(emotion);
            }
        }
        
        return detected;
    }
    
    /**
     * Calcola confidence score dell'analisi
     */
    calculateConfidence(analysis) {
        let confidence = 0.5; // Base confidence
        
        if (analysis.section) confidence += 0.3;
        if (analysis.intent !== 'explore') confidence += 0.2;
        if (analysis.emotions.length > 0) confidence += 0.1;
        
        return Math.min(confidence, 1.0);
    }
    
    /**
     * Genera routing e risposta basata sull'analisi
     */
    generateRouting(analysis) {
        const routing = {
            action: this.determineAction(analysis),
            response: this.generateResponse(analysis),
            navigation: this.generateNavigation(analysis),
            suggestions: this.generateSuggestions(analysis),
            metadata: {
                confidence: analysis.confidence,
                section: analysis.section,
                intent: analysis.intent,
                level: analysis.level
            }
        };
        
        return routing;
    }
    
    /**
     * Determina l'azione da intraprendere
     */
    determineAction(analysis) {
        if (analysis.section && analysis.confidence > 0.7) {
            return {
                type: 'redirect',
                target: this.contentSections[analysis.section].url,
                method: 'guided' // vs 'direct'
            };
        }
        
        if (analysis.intent === 'connect') {
            return {
                type: 'action',
                target: 'newsletter_signup',
                method: 'modal'
            };
        }
        
        return {
            type: 'conversation',
            target: 'clarification',
            method: 'question'
        };
    }
    
    /**
     * Genera risposta personalizzata
     */
    generateResponse(analysis) {
        if (analysis.section && analysis.confidence > 0.7) {
            const section = this.contentSections[analysis.section];
            return {
                text: section.taresIntro,
                type: 'navigation',
                tone: this.adaptTone(analysis.level, analysis.emotions)
            };
        }
        
        // Risposte basate su intent
        const intentResponses = {
            explore: "Perfetto! Ti guido io attraverso le risorse. Cosa ti incuriosisce di più?",
            learn: "Ottima domanda! Ti mostro le informazioni più adatte al tuo livello.",
            solve: "Capisco la tua difficoltà. Analizziamo insieme il problema e troviamo la soluzione.",
            connect: "Fantastico! Ti metto in contatto con la community educativa di Gabriele."
        };
        
        return {
            text: intentResponses[analysis.intent] || "Interessante! Dimmi di più, così posso aiutarti meglio.",
            type: 'clarification',
            tone: this.adaptTone(analysis.level, analysis.emotions)
        };
    }
    
    /**
     * Genera opzioni di navigazione
     */
    generateNavigation(analysis) {
        if (analysis.section) {
            return {
                primary: {
                    text: `Vai a ${this.contentSections[analysis.section].description}`,
                    url: this.contentSections[analysis.section].url,
                    type: 'guided_tour'
                },
                alternatives: this.getRelatedSections(analysis.section)
            };
        }
        
        return {
            primary: null,
            alternatives: Object.keys(this.contentSections).map(section => ({
                text: this.contentSections[section].description,
                url: this.contentSections[section].url,
                section: section
            }))
        };
    }
    
    /**
     * Genera suggerimenti per l'utente
     */
    generateSuggestions(analysis) {
        const suggestions = [];
        
        if (analysis.level === 'beginner') {
            suggestions.push({
                text: "Vuoi che inizi con le basi?",
                action: "start_basics"
            });
        }
        
        if (analysis.emotions.includes('confusion')) {
            suggestions.push({
                text: "Ti spiego passo passo!",
                action: "guided_explanation"
            });
        }
        
        if (analysis.emotions.includes('excitement')) {
            suggestions.push({
                text: "Esploriamo gli aspetti più avanzati!",
                action: "advanced_content"
            });
        }
        
        suggestions.push({
            text: "Fammi altre domande",
            action: "continue_conversation"
        });
        
        return suggestions;
    }
    
    /**
     * Adatta il tono della risposta
     */
    adaptTone(level, emotions) {
        let tone = 'friendly';
        
        if (level === 'advanced') tone = 'professional';
        if (level === 'beginner') tone = 'encouraging';
        
        if (emotions.includes('confusion')) tone = 'patient';
        if (emotions.includes('excitement')) tone = 'enthusiastic';
        if (emotions.includes('frustration')) tone = 'supportive';
        
        return tone;
    }
    
    /**
     * Trova sezioni correlate
     */
    getRelatedSections(currentSection) {
        const relations = {
            osservatorio: ['metodologie', 'applicazioni'],
            metodologie: ['toolkit', 'applicazioni'],
            applicazioni: ['osservatorio', 'metodologie'],
            toolkit: ['metodologie', 'movimento'],
            movimento: ['toolkit', 'applicazioni']
        };
        
        return (relations[currentSection] || []).map(section => ({
            text: this.contentSections[section].description,
            url: this.contentSections[section].url,
            section: section
        }));
    }
    
    /**
     * Inizializza profilo utente
     */
    initializeUserProfile() {
        return {
            level: 'unknown',
            interests: [],
            visitedSections: [],
            conversationCount: 0,
            preferredTone: 'friendly',
            lastVisit: new Date(),
            calibrationComplete: false
        };
    }
    
    /**
     * Aggiorna profilo utente basato su interazione
     */
    updateUserProfile(routing, userFeedback = null) {
        this.userProfile.conversationCount++;
        
        if (routing.metadata.section) {
            if (!this.userProfile.interests.includes(routing.metadata.section)) {
                this.userProfile.interests.push(routing.metadata.section);
            }
        }
        
        if (routing.metadata.level !== 'unknown') {
            this.userProfile.level = routing.metadata.level;
        }
        
        // Salva in localStorage per persistenza
        this.saveUserProfile();
        
        return this.userProfile;
    }
    
    /**
     * Salva profilo utente
     */
    saveUserProfile() {
        try {
            localStorage.setItem('tares_user_profile', JSON.stringify(this.userProfile));
        } catch (error) {
            console.warn('Cannot save user profile:', error);
        }
    }
    
    /**
     * Carica profilo utente
     */
    loadUserProfile() {
        try {
            const saved = localStorage.getItem('tares_user_profile');
            return saved ? JSON.parse(saved) : this.initializeUserProfile();
        } catch (error) {
            console.warn('Cannot load user profile:', error);
            return this.initializeUserProfile();
        }
    }
    
    /**
     * Genera URL intelligente con parametri TARES
     */
    generateTARESUrl(section, userProfile, context = null) {
        const baseUrl = this.contentSections[section].url;
        const params = new URLSearchParams({
            from: 'tares',
            level: userProfile.level,
            intent: context?.intent || 'explore',
            session: this.generateSessionId()
        });
        
        return `${baseUrl}?${params.toString()}`;
    }
    
    /**
     * Genera ID sessione unico
     */
    generateSessionId() {
        return 'tares_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
    }
}

// Esporta per uso globale
if (typeof window !== 'undefined') {
    window.TARESRouter = TARESRouter;
    window.taresRouter = new TARESRouter();
}

// Export per Node.js (se necessario)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TARESRouter;
}