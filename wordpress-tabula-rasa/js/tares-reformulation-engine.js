/**
 * TARES Advanced Reformulation Engine
 * Sistema di riformulazione intelligente e specifico per miglioramento comunicativo
 */

class TARESReformulationEngine {
    constructor() {
        this.reformulationPatterns = this.initializeReformulationPatterns();
        this.contextualSuggestions = this.initializeContextualSuggestions();
        this.improvementStrategies = this.initializeImprovementStrategies();
        this.personalityAdaptation = this.initializePersonalityAdaptation();
        this.userProfile = this.loadUserProfile();
    }
    
    /**
     * Analizza il messaggio e genera suggerimenti di riformulazione intelligenti
     */
    analyzeAndSuggest(userMessage, context = {}) {
        const analysis = this.performDeepAnalysis(userMessage);
        
        if (!this.needsReformulation(analysis)) {
            return this.generatePositiveFeedback(analysis);
        }
        
        const suggestions = this.generateIntelligentSuggestions(analysis, context);
        
        return {
            needsReformulation: true,
            originalMessage: userMessage,
            analysis: analysis,
            suggestions: suggestions,
            priority: this.calculatePriority(analysis),
            confidence: analysis.confidence,
            timestamp: Date.now()
        };
    }
    
    /**
     * Analisi approfondita del messaggio
     */
    performDeepAnalysis(message) {
        return {
            // Problemi strutturali
            fillerWords: this.detectFillerWords(message),
            vagueTerms: this.detectVagueTerms(message),
            uncertaintyMarkers: this.detectUncertaintyMarkers(message),
            repetitions: this.detectRepetitions(message),
            
            // Complessità linguistica
            sentenceLength: this.analyzeSentenceLength(message),
            vocabularyLevel: this.analyzeVocabularyLevel(message),
            grammarComplexity: this.analyzeGrammarComplexity(message),
            
            // Stile comunicativo
            tonality: this.analyzeTonality(message),
            clarity: this.assessClarity(message),
            engagement: this.assessEngagement(message),
            
            // Contesto emotivo
            sentiment: this.analyzeSentiment(message),
            confidenceLevel: this.detectConfidenceLevel(message),
            
            // Metriche globali
            overallScore: 0,
            confidence: 0,
            improvementAreas: []
        };
    }
    
    /**
     * Rileva riempitivi con contesto e frequenza
     */
    detectFillerWords(message) {
        const fillerPatterns = [
            { pattern: /\b(tipo|cioè|diciamo|ecco|insomma|boh|mah|ehm|uhm|mmm)\b/gi, weight: 1, category: 'hesitation' },
            { pattern: /\b(praticamente|sostanzialmente|fondamentalmente|più o meno|diciamo che)\b/gi, weight: 0.8, category: 'hedging' },
            { pattern: /\b(come dire|non so come spiegare|è difficile da dire|non trovo le parole)\b/gi, weight: 1.5, category: 'uncertainty' },
            { pattern: /\b(okay|ok|allora|quindi|poi|così)\b/gi, weight: 0.5, category: 'connective_overuse' }
        ];
        
        const detected = [];
        let totalWeight = 0;
        
        fillerPatterns.forEach(({ pattern, weight, category }) => {
            const matches = message.match(pattern);
            if (matches) {
                matches.forEach(match => {
                    detected.push({
                        word: match,
                        category: category,
                        weight: weight,
                        position: message.indexOf(match)
                    });
                    totalWeight += weight;
                });
            }
        });
        
        return {
            items: detected,
            count: detected.length,
            severity: this.calculateSeverity(totalWeight, message.split(/\s+/).length),
            categories: this.groupByCategory(detected)
        };
    }
    
    /**
     * Rileva termini vaghi con alternative specifiche
     */
    detectVagueTerms(message) {
        const vaguePatterns = [
            { 
                pattern: /\b(cosa|cose)\b/gi, 
                alternatives: ['elemento', 'aspetto', 'argomento', 'questione specifica'],
                context: 'object_reference'
            },
            { 
                pattern: /\b(roba|robba)\b/gi, 
                alternatives: ['materiale', 'contenuto', 'elemento', 'informazione'],
                context: 'informal_reference'
            },
            { 
                pattern: /\b(fatto|fatti)\b/gi, 
                alternatives: ['situazione', 'evento', 'circostanza', 'dato'],
                context: 'event_reference'
            },
            { 
                pattern: /\b(questione|faccenda)\b/gi, 
                alternatives: ['argomento', 'problema', 'tema', 'aspetto'],
                context: 'topic_reference'
            },
            { 
                pattern: /\b(un po\'|molto|tanto|parecchio)\b/gi, 
                alternatives: ['leggermente', 'considerevolmente', 'significativamente', 'in modo specifico'],
                context: 'quantifier'
            }
        ];
        
        const detected = [];
        
        vaguePatterns.forEach(({ pattern, alternatives, context }) => {
            const matches = message.match(pattern);
            if (matches) {
                matches.forEach(match => {
                    detected.push({
                        term: match,
                        alternatives: alternatives,
                        context: context,
                        position: message.indexOf(match),
                        severity: this.calculateVagueSeverity(match, message)
                    });
                });
            }
        });
        
        return {
            items: detected,
            count: detected.length,
            severity: detected.reduce((sum, item) => sum + item.severity, 0) / Math.max(detected.length, 1)
        };
    }
    
    /**
     * Rileva marcatori di incertezza
     */
    detectUncertaintyMarkers(message) {
        const uncertaintyPatterns = [
            {
                pattern: /\b(forse|magari|probabilmente|potrebbe essere|non sono sicuro|penso che|credo che)\b/gi,
                type: 'cognitive_uncertainty',
                impact: 'medium'
            },
            {
                pattern: /\b(non so|non riesco|non capisco|mi sfugge|è complicato)\b/gi,
                type: 'knowledge_gap',
                impact: 'high'
            },
            {
                pattern: /\?\?+|\.\.\.+/gi,
                type: 'structural_uncertainty',
                impact: 'low'
            }
        ];
        
        const detected = [];
        
        uncertaintyPatterns.forEach(({ pattern, type, impact }) => {
            const matches = message.match(pattern);
            if (matches) {
                matches.forEach(match => {
                    detected.push({
                        marker: match,
                        type: type,
                        impact: impact,
                        position: message.indexOf(match)
                    });
                });
            }
        });
        
        return {
            items: detected,
            count: detected.length,
            types: this.groupByType(detected),
            overallImpact: this.calculateUncertaintyImpact(detected)
        };
    }
    
    /**
     * Genera suggerimenti intelligenti basati sull'analisi
     */
    generateIntelligentSuggestions(analysis, context) {
        const suggestions = [];
        
        // Suggerimenti per riempitivi
        if (analysis.fillerWords.count > 0) {
            suggestions.push(...this.generateFillerSuggestions(analysis.fillerWords, context));
        }
        
        // Suggerimenti per termini vaghi
        if (analysis.vagueTerms.count > 0) {
            suggestions.push(...this.generateVagueSuggestions(analysis.vagueTerms, context));
        }
        
        // Suggerimenti per incertezza
        if (analysis.uncertaintyMarkers.count > 0) {
            suggestions.push(...this.generateUncertaintySuggestions(analysis.uncertaintyMarkers, context));
        }
        
        // Suggerimenti per struttura
        if (analysis.sentenceLength.needsImprovement) {
            suggestions.push(...this.generateStructureSuggestions(analysis.sentenceLength, context));
        }
        
        // Genera testo riformulato
        const reformulatedText = this.generateReformulatedText(analysis, suggestions, context);
        
        return {
            specific: suggestions,
            reformulatedText: reformulatedText,
            explanation: this.generateExplanation(suggestions),
            examples: this.generateExamples(suggestions),
            priority: this.prioritizeSuggestions(suggestions)
        };
    }
    
    /**
     * Genera suggerimenti specifici per riempitivi
     */
    generateFillerSuggestions(fillerData, context) {
        const suggestions = [];
        
        fillerData.categories.forEach((items, category) => {
            switch (category) {
                case 'hesitation':
                    suggestions.push({
                        type: 'filler_reduction',
                        category: 'hesitation',
                        issue: `Rilevati ${items.length} riempitivi di esitazione (${items.map(i => i.word).join(', ')})`,
                        solution: 'Prendi una pausa breve invece di usare riempitivi',
                        technique: 'Respira e organizza il pensiero prima di parlare',
                        example: {
                            before: 'Tipo, cioè, non so come dire...',
                            after: '[pausa] Voglio spiegare meglio questo concetto...'
                        },
                        priority: 'high'
                    });
                    break;
                    
                case 'hedging':
                    suggestions.push({
                        type: 'confidence_building',
                        category: 'hedging',
                        issue: `Uso eccessivo di attenuatori (${items.map(i => i.word).join(', ')})`,
                        solution: 'Esprimi le idee in modo più diretto e sicuro',
                        technique: 'Sostituisci attenuatori con affermazioni chiare',
                        example: {
                            before: 'Praticamente, sostanzialmente è così...',
                            after: 'La situazione è questa...'
                        },
                        priority: 'medium'
                    });
                    break;
                    
                case 'uncertainty':
                    suggestions.push({
                        type: 'uncertainty_transformation',
                        category: 'uncertainty',
                        issue: `Espressioni di incertezza linguistica (${items.map(i => i.word).join(', ')})`,
                        solution: 'Trasforma incertezza in curiosità produttiva',
                        technique: 'Riformula domande specifiche invece di esprimere confusione',
                        example: {
                            before: 'Non so come spiegare questa cosa...',
                            after: 'Voglio trovare le parole giuste per questo concetto. Posso dire che...'
                        },
                        priority: 'high'
                    });
                    break;
            }
        });
        
        return suggestions;
    }
    
    /**
     * Genera suggerimenti per termini vaghi
     */
    generateVagueSuggestions(vagueData, context) {
        return vagueData.items.map(item => ({
            type: 'specificity_improvement',
            category: 'vague_terms',
            issue: `"${item.term}" è troppo generico nel contesto`,
            solution: `Sostituisci con termini più specifici`,
            alternatives: item.alternatives,
            technique: 'Scegli la parola che descrive esattamente quello che intendi',
            example: {
                before: `...quella cosa...`,
                after: `...${item.alternatives[0]}...`
            },
            priority: item.severity > 0.7 ? 'high' : 'medium'
        }));
    }
    
    /**
     * Genera suggerimenti per marcatori di incertezza
     */
    generateUncertaintySuggestions(uncertaintyData, context) {
        const suggestions = [];
        
        uncertaintyData.types.forEach((items, type) => {
            switch (type) {
                case 'cognitive_uncertainty':
                    suggestions.push({
                        type: 'cognitive_reframing',
                        category: 'uncertainty',
                        issue: 'Esprimi dubbi in modo che indebolisce il messaggio',
                        solution: 'Trasforma dubbi in riflessioni ponderate',
                        technique: 'Usa "Sto considerando che..." invece di "Forse..."',
                        example: {
                            before: 'Forse potrebbe essere che...',
                            after: 'Una possibilità interessante è che...'
                        },
                        priority: 'medium'
                    });
                    break;
                    
                case 'knowledge_gap':
                    suggestions.push({
                        type: 'knowledge_gap_bridging',
                        category: 'learning',
                        issue: 'Lacune conoscitive espresse in modo passivo',
                        solution: 'Trasforma lacune in opportunità di apprendimento',
                        technique: 'Chiedi specificando cosa vuoi sapere',
                        example: {
                            before: 'Non so questa cosa...',
                            after: 'Vorrei capire meglio questo aspetto: ...'
                        },
                        priority: 'high'
                    });
                    break;
            }
        });
        
        return suggestions;
    }
    
    /**
     * Genera testo riformulato completo
     */
    generateReformulatedText(analysis, suggestions, context) {
        let reformulated = analysis.originalMessage || '';
        
        // Applica miglioramenti in ordine di priorità
        const prioritizedSuggestions = suggestions.specific.sort((a, b) => {
            const priorityOrder = { high: 3, medium: 2, low: 1 };
            return priorityOrder[b.priority] - priorityOrder[a.priority];
        });
        
        // Rimuovi riempitivi
        const fillerPatterns = /\b(tipo|cioè|diciamo|ecco|insomma|boh|mah|ehm|uhm)\b\s*/gi;
        reformulated = reformulated.replace(fillerPatterns, '');
        
        // Sostituisci termini vaghi con alternative specifiche
        analysis.vagueTerms.items.forEach(item => {
            const alternative = this.selectBestAlternative(item.alternatives, context);
            reformulated = reformulated.replace(new RegExp(`\\b${item.term}\\b`, 'gi'), alternative);
        });
        
        // Migliora struttura frasi se necessario
        if (analysis.sentenceLength.averageLength > 25) {
            reformulated = this.breakLongSentences(reformulated);
        }
        
        // Trasforma incertezza in curiosità
        reformulated = this.transformUncertaintyToCuriosity(reformulated);
        
        // Pulizia finale
        reformulated = this.finalCleanup(reformulated);
        
        return {
            text: reformulated,
            improvements: this.listImprovements(analysis.originalMessage, reformulated),
            confidence: this.calculateReformulationConfidence(analysis, reformulated)
        };
    }
    
    /**
     * Seleziona la migliore alternativa basata sul contesto
     */
    selectBestAlternative(alternatives, context) {
        // Logica per selezione intelligente basata su:
        // - Contesto della conversazione
        // - Livello linguistico utente
        // - Formalità richiesta
        
        if (context.formal) {
            return alternatives[alternatives.length - 1]; // Più formale
        } else if (context.simple) {
            return alternatives[0]; // Più semplice
        } else {
            return alternatives[Math.floor(alternatives.length / 2)]; // Intermedio
        }
    }
    
    /**
     * Trasforma espressioni di incertezza in curiosità produttiva
     */
    transformUncertaintyToCuriosity(text) {
        const transformations = [
            {
                pattern: /non so\s+(come dire|spiegare|esprimere)/gi,
                replacement: 'voglio trovare le parole giuste per'
            },
            {
                pattern: /è difficile da dire/gi,
                replacement: 'è un concetto che richiede attenzione'
            },
            {
                pattern: /non riesco a capire/gi,
                replacement: 'sto esplorando'
            },
            {
                pattern: /forse/gi,
                replacement: 'una possibilità è che'
            }
        ];
        
        let transformed = text;
        transformations.forEach(({ pattern, replacement }) => {
            transformed = transformed.replace(pattern, replacement);
        });
        
        return transformed;
    }
    
    /**
     * Genera spiegazione educativa dei miglioramenti
     */
    generateExplanation(suggestions) {
        const explanations = [];
        
        const groupedSuggestions = this.groupSuggestionsByType(suggestions.specific);
        
        Object.entries(groupedSuggestions).forEach(([type, items]) => {
            switch (type) {
                case 'filler_reduction':
                    explanations.push({
                        title: '🎯 Riduzione Riempitivi',
                        explanation: 'I riempitivi come "tipo", "cioè", "diciamo" interrompono il flusso del pensiero e rendono la comunicazione meno chiara. Eliminarli rende il messaggio più diretto ed efficace.',
                        benefit: 'Comunicazione più fluida e convincente',
                        technique: 'Pausa e riorganizza il pensiero invece di usare riempitivi'
                    });
                    break;
                    
                case 'specificity_improvement':
                    explanations.push({
                        title: '🔍 Maggiore Specificità',
                        explanation: 'Termini vaghi come "cosa", "roba", "fatto" non trasmettono informazioni precise. Sostituirli con parole specifiche rende la comunicazione più chiara e comprensibile.',
                        benefit: 'Messaggio più preciso e comprensibile',
                        technique: 'Scegli sempre la parola che descrive esattamente quello che intendi'
                    });
                    break;
                    
                case 'uncertainty_transformation':
                    explanations.push({
                        title: '💫 Da Incertezza a Curiosità',
                        explanation: 'Esprimere incertezza in modo passivo ("non so", "è difficile") può scoraggiare. Trasformarla in curiosità attiva crea opportunità di apprendimento e coinvolgimento.',
                        benefit: 'Atteggiamento più positivo e produttivo',
                        technique: 'Riformula le difficoltà come opportunità di esplorazione'
                    });
                    break;
            }
        });
        
        return explanations;
    }
    
    /**
     * Genera esempi pratici specifici
     */
    generateExamples(suggestions) {
        return suggestions.specific.map(suggestion => ({
            category: suggestion.category,
            before: suggestion.example.before,
            after: suggestion.example.after,
            explanation: `Perché funziona: ${this.explainExample(suggestion)}`
        }));
    }
    
    explainExample(suggestion) {
        const explanations = {
            'filler_reduction': 'Elimina interruzioni del flusso comunicativo',
            'specificity_improvement': 'Fornisce informazioni precise invece di generiche',
            'uncertainty_transformation': 'Trasforma passività in curiosità attiva',
            'confidence_building': 'Esprime idee in modo più sicuro e convincente'
        };
        
        return explanations[suggestion.type] || 'Migliora la chiarezza comunicativa';
    }
    
    /**
     * Metodi di utilità
     */
    needsReformulation(analysis) {
        const thresholds = {
            fillerWords: 2,
            vagueTerms: 1,
            uncertaintyMarkers: 1,
            overallClarityScore: 0.7
        };
        
        return analysis.fillerWords.count >= thresholds.fillerWords ||
               analysis.vagueTerms.count >= thresholds.vagueTerms ||
               analysis.uncertaintyMarkers.count >= thresholds.uncertaintyMarkers ||
               analysis.clarity < thresholds.overallClarityScore;
    }
    
    generatePositiveFeedback(analysis) {
        return {
            needsReformulation: false,
            feedback: 'Ottima comunicazione! Il tuo messaggio è chiaro e ben strutturato. 🌟',
            strengths: this.identifyStrengths(analysis),
            encouragement: this.generateEncouragement(analysis)
        };
    }
    
    // Metodi di analisi linguistica (implementazioni dettagliate)
    analyzeSentenceLength(message) {
        const sentences = message.split(/[.!?]+/).filter(s => s.trim());
        const lengths = sentences.map(s => s.split(/\s+/).length);
        const average = lengths.reduce((sum, len) => sum + len, 0) / lengths.length;
        
        return {
            count: sentences.length,
            lengths: lengths,
            averageLength: average,
            needsImprovement: average > 25 || average < 5
        };
    }
    
    analyzeVocabularyLevel(message) {
        // Implementazione analisi livello vocabolario
        const words = message.toLowerCase().split(/\s+/);
        const avgWordLength = words.reduce((sum, word) => sum + word.length, 0) / words.length;
        
        return {
            averageWordLength: avgWordLength,
            estimatedAge: this.estimateAgeFromVocabulary(words),
            complexity: avgWordLength > 6 ? 'high' : avgWordLength > 4 ? 'medium' : 'low'
        };
    }
    
    estimateAgeFromVocabulary(words) {
        // Algoritmo semplificato per esempio
        const avgLength = words.reduce((sum, word) => sum + word.length, 0) / words.length;
        if (avgLength < 4) return 6;
        if (avgLength < 5.5) return 8;
        if (avgLength < 7) return 12;
        return 15;
    }
    
    // Altri metodi di utilità...
    calculateSeverity(weight, wordCount) {
        const ratio = weight / wordCount;
        if (ratio > 0.15) return 'high';
        if (ratio > 0.08) return 'medium';
        return 'low';
    }
    
    groupByCategory(items) {
        const grouped = new Map();
        items.forEach(item => {
            if (!grouped.has(item.category)) {
                grouped.set(item.category, []);
            }
            grouped.get(item.category).push(item);
        });
        return grouped;
    }
    
    initializeReformulationPatterns() {
        return {
            // Patterns per riconoscimento problemi comuni
        };
    }
    
    initializeContextualSuggestions() {
        return {
            // Suggerimenti basati su contesto
        };
    }
    
    initializeImprovementStrategies() {
        return {
            // Strategie di miglioramento
        };
    }
    
    initializePersonalityAdaptation() {
        return {
            // Adattamento basato su personalità
        };
    }
    
    loadUserProfile() {
        // Carica profilo utente esistente
        return {};
    }
}

// Export per uso globale
if (typeof window !== 'undefined') {
    window.TARESReformulationEngine = TARESReformulationEngine;
    window.taresReformulation = new TARESReformulationEngine();
}