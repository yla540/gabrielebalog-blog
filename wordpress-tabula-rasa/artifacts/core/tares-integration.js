/**
 * TARES Artifacts Integration
 * Sistema per integrare gli artefatti educativi con l'ecosistema TARES
 * Gestisce personalizzazione, analytics e interazioni intelligenti
 */

class TARESArtifactIntegration {
    constructor() {
        this.artifactEngine = null;
        this.taresCore = null;
        this.userProfile = null;
        this.activeIntegrations = new Map();
        this.analyticsCollector = new ArtifactAnalyticsCollector();
        this.personalizer = new ArtifactPersonalizer();
        this.conversationalBridge = new ConversationalBridge();
        
        // Integration config
        this.config = {
            realTimeSync: true,
            personalizedSuggestions: true,
            conversationalHelp: true,
            crossArtifactLearning: true,
            progressTracking: true,
            adaptiveContent: true
        };
        
        this.init();
    }
    
    /**
     * Inizializza integrazione TARES-Artifacts
     */
    async init() {
        try {
            console.log('🔗 Initializing TARES Artifact Integration...');
            
            // Connetti con TARES core
            await this.connectToTARES();
            
            // Inizializza personalizer
            await this.personalizer.initialize();
            
            // Setup analytics
            this.analyticsCollector.initialize();
            
            // Setup conversational bridge
            this.conversationalBridge.initialize();
            
            // Bind eventi cross-system
            this.bindCrossSystemEvents();
            
            console.log('✅ TARES Artifact Integration ready');
            
        } catch (error) {
            console.error('❌ Failed to initialize TARES integration:', error);
        }
    }
    
    /**
     * Connetti con TARES core system
     */
    async connectToTARES() {
        if (typeof window.taresUnified !== 'undefined') {
            this.taresCore = window.taresUnified;
            this.userProfile = this.taresCore.userProfile;
            
            // Register integration with TARES
            this.taresCore.registerIntegration('artifacts', this);
            
            console.log('🤖 Connected to TARES Core System');
        } else {
            console.warn('⚠️ TARES Core not available, running in standalone mode');
        }
    }
    
    /**
     * Personalizza artefatto basato su profilo TARES
     */
    async personalizeArtifact(artifactId, artifactType) {
        if (!this.userProfile) return null;
        
        const personalization = {
            id: artifactId,
            type: artifactType,
            userLevel: this.userProfile.level,
            preferences: this.userProfile.preferences,
            adaptations: {}
        };
        
        // Personalizzazione per tipo di artefatto
        switch (artifactType) {
            case 'neuro-cards':
                personalization.adaptations = await this.personalizeNeuroCards();
                break;
            case 'cognitive-writer':
                personalization.adaptations = await this.personalizeCognitiveWriter();
                break;
            case 'brain-check':
                personalization.adaptations = await this.personalizeBrainCheck();
                break;
            default:
                personalization.adaptations = await this.getGenericPersonalization();
        }
        
        // Salva personalizzazione
        this.activeIntegrations.set(artifactId, personalization);
        
        return personalization;
    }
    
    /**
     * Personalizzazione per NeuroCards
     */
    async personalizeNeuroCards() {
        const userLevel = this.userProfile?.level || 'intermediate';
        const cognitivePreferences = this.userProfile?.cognitivePreferences || {};
        
        return {
            // Algoritmo spaced repetition personalizzato
            spacedRepetition: {
                initialInterval: this.getInitialInterval(userLevel),
                easeFactor: this.getEaseFactor(userLevel),
                difficultyThreshold: this.getDifficultyThreshold(userLevel)
            },
            
            // Contenuti adattati
            contentAdaptation: {
                vocabularyLevel: this.mapLevelToVocabulary(userLevel),
                conceptComplexity: this.mapLevelToComplexity(userLevel),
                explanationStyle: cognitivePreferences.explanationStyle || 'detailed'
            },
            
            // Visual preferences
            visualAdaptation: {
                cardStyle: cognitivePreferences.visualStyle || 'neurocognitive',
                colorScheme: this.getColorSchemeForBrainRot(),
                animationLevel: cognitivePreferences.animationPreference || 'moderate'
            },
            
            // Cognitive load management
            cognitiveLoad: {
                sessionLength: this.getOptimalSessionLength(userLevel),
                breakFrequency: this.getBreakFrequency(userLevel),
                difficultyRamping: this.getDifficultyRamping(userLevel)
            }
        };
    }
    
    /**
     * Personalizzazione per CognitiveWriter
     */
    async personalizeCognitiveWriter() {
        const writingLevel = this.userProfile?.writingLevel || 'intermediate';
        const brainRotSensitivity = this.userProfile?.brainRotSensitivity || 'medium';
        
        return {
            // Analisi personalizzata
            analysisSettings: {
                brainRotSensitivity: brainRotSensitivity,
                suggestionStyle: this.userProfile?.suggestionStyle || 'gentle',
                focusAreas: this.userProfile?.writingFocusAreas || ['clarity', 'structure'],
                complexityTarget: this.mapWritingLevelToComplexity(writingLevel)
            },
            
            // Suggerimenti adattivi
            suggestionAdaptation: {
                frequencyLevel: this.getSuggestionFrequency(writingLevel),
                explanationDetail: this.getExplanationDetail(writingLevel),
                exampleProvision: true,
                alternativeOffering: writingLevel !== 'beginner'
            },
            
            // TARES conversational integration
            conversationalSupport: {
                proactiveHelp: true,
                contextualTips: true,
                encouragementLevel: this.getEncouragementLevel(writingLevel),
                cosmicConnections: this.userProfile?.cosmicConnectionsEnabled || false
            }
        };
    }
    
    /**
     * Personalizzazione per BrainCheck
     */
    async personalizeBrainCheck() {
        const cognitiveLevel = this.assessUserCognitiveLevel();
        
        return {
            // Adaptive questioning
            questionAdaptation: {
                difficultyProgression: this.getQuestionProgression(cognitiveLevel),
                questionTypes: this.getPreferredQuestionTypes(),
                timingAdaptation: this.getTimingAdaptation(cognitiveLevel),
                hintSystem: this.getHintSystemConfig(cognitiveLevel)
            },
            
            // Feedback personalization
            feedbackStyle: {
                encouragementLevel: 'high',
                explanationDepth: cognitiveLevel === 'advanced' ? 'detailed' : 'simplified',
                visualFeedback: true,
                progressVisualization: 'comprehensive'
            },
            
            // Brain rot recovery tracking
            recoveryTracking: {
                baselineAssessment: true,
                progressMetrics: ['attention', 'memory', 'clarity', 'focus'],
                recoveryGoals: this.getRecoveryGoals(),
                interventionSuggestions: true
            }
        };
    }
    
    /**
     * Gestisce interazioni conversazionali con artefatti
     */
    async handleConversationalInteraction(artifactId, userMessage, context) {
        const integration = this.activeIntegrations.get(artifactId);
        if (!integration) return null;
        
        try {
            // Analizza intent del messaggio
            const intent = await this.conversationalBridge.analyzeIntent(userMessage, context);
            
            // Genera risposta personalizzata
            const response = await this.conversationalBridge.generateResponse(
                intent, 
                integration, 
                context
            );
            
            // Track interaction
            this.analyticsCollector.trackConversationalInteraction(
                artifactId, 
                userMessage, 
                response, 
                intent
            );
            
            return response;
            
        } catch (error) {
            console.error('Failed to handle conversational interaction:', error);
            return this.getErrorResponse(error);
        }
    }
    
    /**
     * Sincronizza progresso tra artefatti
     */
    async syncProgressAcrossArtifacts(sourceArtifactId, progressData) {
        if (!this.config.crossArtifactLearning) return;
        
        try {
            // Analizza tipo di progresso
            const progressType = this.analyzeProgressType(progressData);
            
            // Identifica artefatti correlati
            const relatedArtifacts = this.findRelatedArtifacts(sourceArtifactId, progressType);
            
            // Applica insights cross-artifact
            for (const artifactId of relatedArtifacts) {
                await this.applyProgressInsights(artifactId, progressData, progressType);
            }
            
            console.log(`📊 Synced progress from ${sourceArtifactId} to ${relatedArtifacts.length} related artifacts`);
            
        } catch (error) {
            console.error('Failed to sync progress across artifacts:', error);
        }
    }
    
    /**
     * Genera suggerimenti intelligenti cross-artifact
     */
    async generateCrossArtifactSuggestions(currentArtifactId) {
        const suggestions = [];
        const currentIntegration = this.activeIntegrations.get(currentArtifactId);
        
        if (!currentIntegration) return suggestions;
        
        // Analizza pattern di utilizzo
        const usagePatterns = this.analyticsCollector.getUserUsagePatterns();
        
        // Suggerimenti basati su complementarità
        const complementaryArtifacts = this.findComplementaryArtifacts(
            currentIntegration.type, 
            usagePatterns
        );
        
        complementaryArtifacts.forEach(artifact => {
            suggestions.push({
                type: 'cross_artifact',
                artifactType: artifact.type,
                title: artifact.suggestionTitle,
                description: artifact.suggestionDescription,
                benefit: artifact.expectedBenefit,
                confidence: artifact.confidence
            });
        });
        
        return suggestions;
    }
    
    /**
     * Adatta difficoltà basata su performance globale
     */
    async adaptDifficultyGlobally(performanceData) {
        const globalPerformance = this.analyticsCollector.calculateGlobalPerformance();
        const adaptationStrategy = this.calculateAdaptationStrategy(globalPerformance);
        
        // Applica adattamenti a tutti gli artefatti attivi
        for (const [artifactId, integration] of this.activeIntegrations) {
            await this.applyDifficultyAdaptation(artifactId, adaptationStrategy);
        }
    }
    
    /**
     * Crea dashboard di progresso unificato
     */
    async createUnifiedProgressDashboard() {
        const allProgress = new Map();
        
        // Raccogli dati da tutti gli artefatti
        for (const [artifactId, integration] of this.activeIntegrations) {
            const artifactProgress = await this.getArtifactProgress(artifactId);
            allProgress.set(artifactId, artifactProgress);
        }
        
        // Calcola metriche aggregate
        const aggregateMetrics = this.calculateAggregateMetrics(allProgress);
        
        // Genera insights pedagogici
        const pedagogicalInsights = this.generatePedagogicalInsights(aggregateMetrics);
        
        return {
            individualProgress: allProgress,
            aggregateMetrics: aggregateMetrics,
            pedagogicalInsights: pedagogicalInsights,
            recommendations: await this.generateUnifiedRecommendations(aggregateMetrics),
            brainRotRecoveryStatus: this.assessBrainRotRecoveryStatus(aggregateMetrics)
        };
    }
    
    /**
     * Utility methods per personalizzazione
     */
    
    getInitialInterval(userLevel) {
        const intervals = {
            beginner: 1,    // 1 giorno
            intermediate: 2, // 2 giorni  
            advanced: 3     // 3 giorni
        };
        return intervals[userLevel] || 2;
    }
    
    getEaseFactor(userLevel) {
        const factors = {
            beginner: 2.2,
            intermediate: 2.5,
            advanced: 2.8
        };
        return factors[userLevel] || 2.5;
    }
    
    getDifficultyThreshold(userLevel) {
        const thresholds = {
            beginner: 0.6,   // 60% success rate to increase difficulty
            intermediate: 0.7, // 70%
            advanced: 0.8     // 80%
        };
        return thresholds[userLevel] || 0.7;
    }
    
    mapLevelToVocabulary(level) {
        const mapping = {
            beginner: 'elementary',
            intermediate: 'high_school', 
            advanced: 'university'
        };
        return mapping[level] || 'high_school';
    }
    
    mapLevelToComplexity(level) {
        const mapping = {
            beginner: 'low',
            intermediate: 'medium',
            advanced: 'high'
        };
        return mapping[level] || 'medium';
    }
    
    getColorSchemeForBrainRot() {
        return {
            primary: '#00ff88',      // TARES green
            secondary: '#00cc6a',    // Darker green
            warning: '#f59e0b',      // Amber for attention issues
            danger: '#ef4444',       // Red for brain rot patterns
            success: '#22c55e',      // Green for improvements
            neural: '#8b5cf6'        // Purple for neuroplasticity
        };
    }
    
    getOptimalSessionLength(userLevel) {
        const lengths = {
            beginner: 15,      // 15 minuti
            intermediate: 25,  // 25 minuti
            advanced: 40       // 40 minuti
        };
        return lengths[userLevel] || 25;
    }
    
    assessUserCognitiveLevel() {
        if (!this.userProfile) return 'intermediate';
        
        const factors = [
            this.userProfile.attentionSpan || 50,
            this.userProfile.memoryRetention || 50,
            this.userProfile.processingSpeed || 50,
            this.userProfile.cognitiveFlexibility || 50
        ];
        
        const average = factors.reduce((sum, factor) => sum + factor, 0) / factors.length;
        
        if (average >= 70) return 'advanced';
        if (average >= 40) return 'intermediate';
        return 'beginner';
    }
    
    /**
     * Bind eventi cross-system
     */
    bindCrossSystemEvents() {
        // Eventi TARES → Artifacts
        if (this.taresCore) {
            this.taresCore.on('user_profile_updated', (profile) => {
                this.updateAllPersonalizations(profile);
            });
            
            this.taresCore.on('calibration_completed', (results) => {
                this.applyCalibrationResults(results);
            });
            
            this.taresCore.on('conversation_context_changed', (context) => {
                this.updateConversationalContext(context);
            });
        }
        
        // Eventi Artifacts → TARES
        document.addEventListener('artifact_progress_updated', (event) => {
            this.reportProgressToTARES(event.detail);
        });
        
        document.addEventListener('artifact_interaction', (event) => {
            this.reportInteractionToTARES(event.detail);
        });
    }
    
    /**
     * Report progresso a TARES
     */
    reportProgressToTARES(progressData) {
        if (this.taresCore) {
            this.taresCore.updateUserProgress('artifacts', progressData);
        }
    }
    
    /**
     * Report interazione a TARES
     */
    reportInteractionToTARES(interactionData) {
        if (this.taresCore) {
            this.taresCore.logInteraction('artifact', interactionData);
        }
    }
    
    /**
     * Update personalizzazioni quando cambia profilo utente
     */
    async updateAllPersonalizations(newProfile) {
        this.userProfile = newProfile;
        
        for (const [artifactId, integration] of this.activeIntegrations) {
            const newPersonalization = await this.personalizeArtifact(artifactId, integration.type);
            this.activeIntegrations.set(artifactId, newPersonalization);
            
            // Notify artifact of updated personalization
            this.notifyArtifactPersonalizationUpdate(artifactId, newPersonalization);
        }
    }
    
    /**
     * Applica risultati calibrazione TARES
     */
    applyCalibrationResults(calibrationResults) {
        // Update user profile based on calibration
        if (calibrationResults.linguisticLevel) {
            this.userProfile.linguisticLevel = calibrationResults.linguisticLevel;
        }
        
        if (calibrationResults.cognitiveProfile) {
            this.userProfile.cognitiveProfile = calibrationResults.cognitiveProfile;
        }
        
        // Trigger re-personalization
        this.updateAllPersonalizations(this.userProfile);
    }
    
    /**
     * Notifica artefatto di aggiornamento personalizzazione
     */
    notifyArtifactPersonalizationUpdate(artifactId, personalization) {
        const event = new CustomEvent('tares_personalization_updated', {
            detail: {
                artifactId: artifactId,
                personalization: personalization
            }
        });
        
        document.dispatchEvent(event);
    }
    
    /**
     * Genera personalizzazione generica
     */
    async getGenericPersonalization() {
        return {
            userLevel: this.userProfile?.level || 'intermediate',
            preferences: this.userProfile?.preferences || {},
            adaptiveSettings: {
                difficulty: 'adaptive',
                pacing: 'user_controlled',
                feedback: 'immediate',
                encouragement: 'moderate'
            }
        };
    }
    
    getErrorResponse(error) {
        return {
            type: 'error',
            message: 'Mi dispiace, ho riscontrato un problema. Potresti riprovare?',
            suggestion: 'Prova a riformulare la richiesta o contatta il supporto se il problema persiste.',
            recovery_actions: ['retry', 'contact_support']
        };
    }
}

/**
 * Artifact Analytics Collector
 */
class ArtifactAnalyticsCollector {
    
    initialize() {
        this.analyticsData = {
            interactions: [],
            progress: new Map(),
            performance: new Map(),
            patterns: new Map()
        };
        
        this.sessionStart = Date.now();
    }
    
    trackConversationalInteraction(artifactId, userMessage, response, intent) {
        const interaction = {
            timestamp: Date.now(),
            artifactId: artifactId,
            type: 'conversational',
            userMessage: userMessage,
            response: response,
            intent: intent,
            sessionTime: Date.now() - this.sessionStart
        };
        
        this.analyticsData.interactions.push(interaction);
        this.updatePatterns(artifactId, 'conversational', interaction);
    }
    
    getUserUsagePatterns() {
        const patterns = {
            mostUsedArtifacts: this.getMostUsedArtifacts(),
            preferredInteractionStyle: this.getPreferredInteractionStyle(),
            learningVelocity: this.calculateLearningVelocity(),
            difficultyPreference: this.analyzeDifficultyPreference(),
            sessionPatterns: this.analyzeSessionPatterns()
        };
        
        return patterns;
    }
    
    calculateGlobalPerformance() {
        let totalCorrect = 0;
        let totalAttempts = 0;
        let totalTime = 0;
        let cognitiveImprovement = 0;
        
        for (const [artifactId, performance] of this.analyticsData.performance) {
            totalCorrect += performance.correct || 0;
            totalAttempts += performance.attempts || 0;
            totalTime += performance.totalTime || 0;
            cognitiveImprovement += performance.cognitiveImprovement || 0;
        }
        
        return {
            accuracy: totalAttempts > 0 ? totalCorrect / totalAttempts : 0,
            averageTime: totalAttempts > 0 ? totalTime / totalAttempts : 0,
            cognitiveImprovement: cognitiveImprovement / this.analyticsData.performance.size,
            totalSessions: this.analyticsData.performance.size,
            engagementLevel: this.calculateEngagementLevel()
        };
    }
    
    getMostUsedArtifacts() {
        const usage = {};
        this.analyticsData.interactions.forEach(interaction => {
            usage[interaction.artifactId] = (usage[interaction.artifactId] || 0) + 1;
        });
        
        return Object.entries(usage)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 5)
            .map(([artifactId, count]) => ({ artifactId, count }));
    }
    
    calculateEngagementLevel() {
        const totalInteractions = this.analyticsData.interactions.length;
        const sessionDuration = (Date.now() - this.sessionStart) / 1000 / 60; // minutes
        
        if (sessionDuration === 0) return 0;
        
        const interactionsPerMinute = totalInteractions / sessionDuration;
        
        // Normalize to 0-100 scale
        return Math.min(interactionsPerMinute * 10, 100);
    }
    
    updatePatterns(artifactId, type, data) {
        const key = `${artifactId}_${type}`;
        
        if (!this.analyticsData.patterns.has(key)) {
            this.analyticsData.patterns.set(key, []);
        }
        
        this.analyticsData.patterns.get(key).push(data);
        
        // Keep only last 100 patterns per key
        const patterns = this.analyticsData.patterns.get(key);
        if (patterns.length > 100) {
            patterns.splice(0, patterns.length - 100);
        }
    }
}

/**
 * Artifact Personalizer
 */
class ArtifactPersonalizer {
    
    async initialize() {
        this.personalizationRules = await this.loadPersonalizationRules();
        this.userSegments = this.defineUserSegments();
    }
    
    loadPersonalizationRules() {
        return {
            cognitive_load: {
                low: { session_length: 'extended', difficulty_ramp: 'gradual' },
                medium: { session_length: 'standard', difficulty_ramp: 'moderate' },
                high: { session_length: 'short', difficulty_ramp: 'minimal' }
            },
            learning_style: {
                visual: { prefer_diagrams: true, color_coding: true },
                auditory: { prefer_explanations: true, sound_feedback: true },
                kinesthetic: { prefer_interaction: true, gamification: true }
            },
            brain_rot_level: {
                low: { complexity: 'standard', focus_aids: 'minimal' },
                medium: { complexity: 'reduced', focus_aids: 'moderate' },
                high: { complexity: 'simplified', focus_aids: 'extensive' }
            }
        };
    }
    
    defineUserSegments() {
        return {
            'struggling_learner': {
                criteria: { performance: '<50%', engagement: '<30%' },
                adaptations: { difficulty: 'reduce', support: 'increase', encouragement: 'high' }
            },
            'advanced_learner': {
                criteria: { performance: '>80%', engagement: '>70%' },
                adaptations: { difficulty: 'increase', complexity: 'advanced', autonomy: 'high' }
            },
            'brain_rot_recovery': {
                criteria: { brain_rot_score: '>60%', attention_span: '<15min' },
                adaptations: { sessions: 'short', breaks: 'frequent', stimulation: 'reduced' }
            }
        };
    }
}

/**
 * Conversational Bridge
 */
class ConversationalBridge {
    
    initialize() {
        this.intentPatterns = this.loadIntentPatterns();
        this.responseTemplates = this.loadResponseTemplates();
    }
    
    async analyzeIntent(message, context) {
        const lowerMessage = message.toLowerCase();
        
        // Intent recognition patterns
        for (const [intent, patterns] of Object.entries(this.intentPatterns)) {
            for (const pattern of patterns) {
                if (lowerMessage.includes(pattern)) {
                    return {
                        primary: intent,
                        confidence: this.calculateIntentConfidence(lowerMessage, patterns),
                        context: context
                    };
                }
            }
        }
        
        return { primary: 'general_help', confidence: 0.5, context: context };
    }
    
    async generateResponse(intent, integration, context) {
        const templateKey = `${intent.primary}_${integration.type}`;
        const template = this.responseTemplates[templateKey] || this.responseTemplates['default'];
        
        return this.personalizTemplate(template, integration, context);
    }
    
    loadIntentPatterns() {
        return {
            'help': ['aiuto', 'help', 'non capisco', 'come', 'cosa'],
            'explain': ['spiega', 'explain', 'perché', 'come funziona'],
            'difficulty': ['difficile', 'hard', 'easy', 'facile', 'troppo'],
            'progress': ['progresso', 'progress', 'migliorato', 'results'],
            'suggestion': ['consiglio', 'suggestion', 'suggerisci', 'recommend'],
            'cosmic': ['cosmico', 'cosmic', 'universo', 'connession', 'stelle']
        };
    }
    
    loadResponseTemplates() {
        return {
            'help_neuro-cards': "🧠 Ti aiuto con le NeuroCards! Cosa ti serve? Posso spiegare l'algoritmo di ripetizione, suggerire strategie di memorizzazione o adattare la difficoltà al tuo livello.",
            'help_cognitive-writer': "✍️ Sono qui per migliorare la tua scrittura! Posso analizzare il testo per chiarezza, rilevare pattern brain rot o suggerire riformulazioni più efficaci.",
            'explain_brain-rot': "🧠 Il brain rot è come un 'cortocircuito' cognitivo causato da sovrastimolazione digitale. Riduce attenzione e chiarezza mentale, ma è reversibile con le giuste strategie!",
            'cosmic_any': "🌌 Ogni apprendimento è come la formazione di nuove stelle nel cosmo della tua mente! Le connessioni neurali seguono pattern universali di crescita e organizzazione.",
            'default': "🤖 Sono qui per accompagnarti nell'apprendimento! Dimmi cosa ti serve e personalizzerò l'esperienza per te."
        };
    }
    
    personalizTemplate(template, integration, context) {
        let personalized = template;
        
        // Add user-specific adaptations
        if (integration.userLevel === 'beginner') {
            personalized += " Procederemo con calma, passo dopo passo! 🌱";
        } else if (integration.userLevel === 'advanced') {
            personalized += " Possiamo approfondire gli aspetti più complessi se ti interessa! 🚀";
        }
        
        return personalized;
    }
    
    calculateIntentConfidence(message, patterns) {
        const matchedPatterns = patterns.filter(pattern => message.includes(pattern));
        return Math.min(matchedPatterns.length / patterns.length + 0.3, 1.0);
    }
}

// Export per uso globale
if (typeof window !== 'undefined') {
    window.TARESArtifactIntegration = TARESArtifactIntegration;
}

export default TARESArtifactIntegration;