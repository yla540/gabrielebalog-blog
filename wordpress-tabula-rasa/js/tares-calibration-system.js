/**
 * TARES Calibration System - Intelligent Vocabulary & Communication Assessment
 * Sistema di calibrazione intelligente per rilevamento livello comunicativo utente
 */

class TARESCalibrationSystem {
    constructor() {
        this.calibrationState = {
            isActive: false,
            phase: 'introduction', // introduction, vocabulary, conversation, analysis, complete
            questionsAsked: 0,
            userResponses: [],
            detectedLevel: null,
            confidence: 0,
            startTime: null,
            sessionData: {
                vocabularyUsed: [],
                sentenceComplexity: [],
                errorPatterns: [],
                communicationStyle: {}
            }
        };
        
        this.calibrationQuestions = this.initializeCalibrationQuestions();
        this.conversationStarters = this.initializeConversationStarters();
        this.analysisEngine = new LinguisticAnalysisEngine();
    }
    
    /**
     * Inizializza il sistema di calibrazione con presentazione all'utente
     */
    startCalibration(userTrigger = 'manual') {
        this.calibrationState.isActive = true;
        this.calibrationState.phase = 'introduction';
        this.calibrationState.startTime = Date.now();
        
        const introMessage = this.generateIntroductionMessage(userTrigger);
        this.displayCalibrationMessage(introMessage, 'introduction');
        
        // Avvia timer per passaggio automatico alla fase vocabolario
        setTimeout(() => {
            this.beginVocabularyCalibration();
        }, 3000);
    }
    
    /**
     * Genera messaggio di introduzione personalizzato
     */
    generateIntroductionMessage(trigger) {
        const messages = {
            manual: `🤖 **Ciao! Sono TARES** - Il tuo assistente educativo adattivo.
            
            Per offrirti un'esperienza ottimale, ho bisogno di **calibrarmi** sul tuo stile comunicativo. 
            
            ✨ **Perché è importante?**
            - Ti risponderò usando il vocabolario più adatto a te
            - Adatterò la complessità delle spiegazioni
            - Migliorerò progressivamente la comunicazione
            
            🎯 **Cosa faremo insieme:**
            - Alcune domande divertenti per conoscere il tuo vocabolario
            - Una breve conversazione naturale
            - Calibrazione automatica e invisibile
            
            **Ci vogliono solo 2-3 minuti!** Sei pronto/a? 🚀`,
            
            automatic: `👋 **Ciao! Sono TARES** e mi sono appena attivato per te!
            
            Ho notato che è la nostra prima conversazione, quindi vorrei **conoscerti meglio** per comunicare nel modo perfetto per te.
            
            🔬 **Calibrazione Intelligente Attiva**
            Ti farò alcune domande interessanti per capire il tuo stile comunicativo e adattarmi di conseguenza.
            
            Pronto/a per una breve chat di conoscenza? ⭐`,
            
            lowConfidence: `🤔 **Recalibrazione Necessaria**
            
            Ho notato che le mie risposte potrebbero non essere perfettamente adatte al tuo livello comunicativo.
            
            Facciamo una **rapida recalibrazione** per migliorare la nostra comunicazione? 
            
            Ti prometto che sarà veloce e interessante! 🎯`
        };
        
        return messages[trigger] || messages.manual;
    }
    
    /**
     * Inizializza le domande strategiche per calibrazione vocabolario
     */
    initializeCalibrationQuestions() {
        return [
            {
                id: 'hobby_description',
                question: "🎨 **Parlami del tuo hobby preferito!** Cosa ti piace fare nel tempo libero e perché?",
                expectedVocab: ['livello_base', 'livello_intermedio', 'livello_avanzato'],
                analysisTarget: ['vocabulary_richness', 'sentence_structure', 'concept_expression'],
                followUp: "Interessante! E cosa ti ha fatto appassionare a questa attività?"
            },
            {
                id: 'problem_solving',
                question: "🧩 **Situazione immaginaria:** Se dovessi spiegare a un amico come preparare la tua ricetta preferita, come glielo spiegheresti?",
                expectedVocab: ['procedural_language', 'descriptive_terms', 'sequential_thinking'],
                analysisTarget: ['instruction_clarity', 'logical_sequence', 'detail_level'],
                followUp: "Ottimo! E se quell'amico non è molto bravo in cucina, cambieresti qualcosa nella spiegazione?"
            },
            {
                id: 'opinion_expression',
                question: "💭 **La tua opinione:** Cosa pensi sia la cosa più importante che hai imparato nell'ultimo anno?",
                expectedVocab: ['abstract_concepts', 'personal_reflection', 'value_expression'],
                analysisTarget: ['abstract_thinking', 'self_reflection', 'opinion_articulation'],
                followUp: "Molto profondo! Come applichi questa conoscenza nella vita di tutti i giorni?"
            },
            {
                id: 'curiosity_exploration',
                question: "🌟 **Esploriamo la tua curiosità:** Se potessi fare una domanda a qualsiasi esperto al mondo, cosa chiederesti e perché?",
                expectedVocab: ['question_formulation', 'curiosity_expression', 'knowledge_seeking'],
                analysisTarget: ['question_quality', 'intellectual_curiosity', 'reasoning_depth'],
                followUp: "Fantastica domanda! Cosa ti aspetteresti di scoprire con quella risposta?"
            },
            {
                id: 'creative_thinking',
                question: "🚀 **Creatività in azione:** Se dovessi inventare un oggetto che risolve un problema quotidiano, cosa inventeresti?",
                expectedVocab: ['creative_language', 'problem_identification', 'solution_description'],
                analysisTarget: ['creativity_expression', 'problem_solving_approach', 'innovation_thinking'],
                followUp: "Geniale! Come funzionerebbe nel dettaglio?"
            }
        ];
    }
    
    /**
     * Inizializza conversazioni casual per calibrazione nascosta
     */
    initializeConversationStarters() {
        return [
            {
                topic: 'daily_life',
                starter: "💬 **Chiacchieriamo un po'!** Com'è andata la tua giornata oggi? Raccontami qualcosa di interessante che è successo!",
                followUps: [
                    "Davvero? E come ti sei sentito/a in quella situazione?",
                    "Interessante! Cosa pensi farai domani di diverso?",
                    "Mi incuriosisce questo dettaglio, puoi dirmi di più?"
                ]
            },
            {
                topic: 'preferences',
                starter: "🎵 **Scopriamo i tuoi gusti!** Qual è l'ultima cosa che ti ha fatto sorridere o divertire? Film, libro, video, canzone...",
                followUps: [
                    "Che cosa ti è piaciuto di più di quella cosa?",
                    "Lo consiglieresti ad altri? Perché?",
                    "Ti ricorda qualcos'altro che hai apprezzato?"
                ]
            },
            {
                topic: 'learning',
                starter: "🧠 **Momento di curiosità!** C'è qualcosa che vorresti imparare o capire meglio? Anche la cosa più strana o divertente!",
                followUps: [
                    "Cosa ti incuriosisce di più di quell'argomento?",
                    "Hai mai provato ad approfondirlo? Com'è andata?",
                    "Se potessi impararlo subito, come lo useresti?"
                ]
            }
        ];
    }
    
    /**
     * Inizia la fase di calibrazione vocabolario
     */
    beginVocabularyCalibration() {
        this.calibrationState.phase = 'vocabulary';
        
        const firstQuestion = this.selectOptimalQuestion();
        this.displayCalibrationMessage(firstQuestion.question, 'question');
        
        // Prepara il sistema per ricevere la risposta
        this.waitForUserResponse(firstQuestion);
    }
    
    /**
     * Seleziona la domanda ottimale basata su quello che già sappiamo
     */
    selectOptimalQuestion() {
        const availableQuestions = this.calibrationQuestions.filter(q => 
            !this.calibrationState.userResponses.some(r => r.questionId === q.id)
        );
        
        // Logica di selezione intelligente
        if (this.calibrationState.questionsAsked === 0) {
            // Prima domanda: hobby (più naturale e coinvolgente)
            return availableQuestions.find(q => q.id === 'hobby_description') || availableQuestions[0];
        }
        
        // Domande successive basate sui risultati precedenti
        const lastAnalysis = this.getLastAnalysis();
        if (lastAnalysis && lastAnalysis.confidence < 60) {
            // Se confidence bassa, scegli domanda che esplora meglio il vocabolario
            return availableQuestions.find(q => q.id === 'problem_solving') || availableQuestions[0];
        }
        
        return availableQuestions[0];
    }
    
    /**
     * Gestisce la risposta dell'utente
     */
    processUserResponse(userMessage, currentQuestion) {
        // Analisi linguistica approfondita
        const analysis = this.analysisEngine.deepAnalysis(userMessage, currentQuestion.analysisTarget);
        
        // Salva la risposta con metadati
        const responseData = {
            questionId: currentQuestion.id,
            userMessage: userMessage,
            timestamp: Date.now(),
            analysis: analysis,
            questionType: currentQuestion.analysisTarget,
            wordCount: userMessage.split(/\s+/).length,
            sentiment: this.detectSentiment(userMessage)
        };
        
        this.calibrationState.userResponses.push(responseData);
        this.calibrationState.questionsAsked++;
        
        // Aggiorna sessione data
        this.updateSessionData(analysis);
        
        // Genera follow-up o procedi
        if (this.shouldAskFollowUp(analysis)) {
            this.askFollowUpQuestion(currentQuestion, analysis);
        } else if (this.shouldContinueCalibration()) {
            this.proceedToNextQuestion();
        } else {
            this.beginConversationCalibration();
        }
    }
    
    /**
     * Determina se fare una domanda di follow-up
     */
    shouldAskFollowUp(analysis) {
        return analysis.confidence < 70 || analysis.vocabularyLevel === 'uncertain';
    }
    
    /**
     * Pone domanda di follow-up per chiarire
     */
    askFollowUpQuestion(originalQuestion, analysis) {
        const followUp = this.generateIntelligentFollowUp(originalQuestion, analysis);
        this.displayCalibrationMessage(followUp, 'followup');
        
        // Aspetta risposta per follow-up
        this.waitForUserResponse({
            ...originalQuestion,
            isFollowUp: true,
            originalAnalysis: analysis
        });
    }
    
    /**
     * Genera follow-up intelligente basato sull'analisi
     */
    generateIntelligentFollowUp(question, analysis) {
        if (analysis.vocabularyLevel === 'low') {
            return `😊 Interessante! ${question.followUp} Prenditi pure il tempo che vuoi per rispondere.`;
        } else if (analysis.confidence < 50) {
            return `🤔 ${question.followUp} Mi aiuta a capirti meglio!`;
        } else {
            return question.followUp;
        }
    }
    
    /**
     * Inizia la fase di conversazione casual (calibrazione nascosta)
     */
    beginConversationCalibration() {
        this.calibrationState.phase = 'conversation';
        
        const announcement = `✨ **Perfetto!** Ora facciamo una **chiacchierata naturale** per finalizzare la calibrazione.
        
        Non ci sono domande giuste o sbagliate - parla come ti viene più naturale! 😊`;
        
        this.displayCalibrationMessage(announcement, 'transition');
        
        setTimeout(() => {
            const conversation = this.selectConversationStarter();
            this.displayCalibrationMessage(conversation.starter, 'conversation');
            this.currentConversation = conversation;
        }, 2000);
    }
    
    /**
     * Seleziona starter conversazione appropriato
     */
    selectConversationStarter() {
        const currentLevel = this.calculateCurrentLevel();
        
        if (currentLevel <= 8) {
            return this.conversationStarters.find(c => c.topic === 'daily_life');
        } else if (currentLevel <= 12) {
            return this.conversationStarters.find(c => c.topic === 'preferences');
        } else {
            return this.conversationStarters.find(c => c.topic === 'learning');
        }
    }
    
    /**
     * Calcola livello corrente basato su risposte finora
     */
    calculateCurrentLevel() {
        if (this.calibrationState.userResponses.length === 0) return 10;
        
        const analyses = this.calibrationState.userResponses.map(r => r.analysis);
        const avgVocabularyLevel = analyses.reduce((sum, a) => sum + (a.vocabularyAge || 10), 0) / analyses.length;
        
        return Math.round(avgVocabularyLevel);
    }
    
    /**
     * Procede all'analisi finale e completamento
     */
    completeCalibration() {
        this.calibrationState.phase = 'analysis';
        
        // Analisi completa di tutte le risposte
        const finalAnalysis = this.generateFinalAnalysis();
        
        // Aggiorna il profilo utente globale
        this.updateUserProfile(finalAnalysis);
        
        this.calibrationState.phase = 'complete';
        this.calibrationState.isActive = false;
        
        // Mostra risultati all'utente
        this.displayCalibrationResults(finalAnalysis);
        
        return finalAnalysis;
    }
    
    /**
     * Genera analisi finale completa
     */
    generateFinalAnalysis() {
        const responses = this.calibrationState.userResponses;
        
        const analysis = {
            vocabularyLevel: this.calculateFinalVocabularyLevel(responses),
            communicationStyle: this.analyzeCommunicationStyle(responses),
            preferredComplexity: this.calculatePreferredComplexity(responses),
            learningStyle: this.identifyLearningStyle(responses),
            interests: this.extractInterests(responses),
            confidence: this.calculateOverallConfidence(responses),
            adaptationSettings: null,
            calibrationTime: Date.now() - this.calibrationState.startTime
        };
        
        // Genera impostazioni di adattamento ottimali
        analysis.adaptationSettings = this.generateOptimalSettings(analysis);
        
        return analysis;
    }
    
    /**
     * Calcola livello vocabolario finale con alta precisione
     */
    calculateFinalVocabularyLevel(responses) {
        const vocabularyIndicators = responses.map(r => ({
            avgWordLength: r.analysis.avgWordLength || 5,
            complexWords: r.analysis.complexWords || 0,
            abstractConcepts: r.analysis.abstractConcepts || 0,
            technicalTerms: r.analysis.technicalTerms || 0,
            sentenceStructure: r.analysis.sentenceComplexity || 1
        }));
        
        // Algoritmo sofisticato per calcolo livello
        let totalScore = 0;
        let weightSum = 0;
        
        vocabularyIndicators.forEach((indicator, index) => {
            const weight = index < 2 ? 2 : 1; // Primi due pesi doppi
            
            let indicatorScore = 0;
            
            // Word length contribution
            if (indicator.avgWordLength < 4) indicatorScore += 5;
            else if (indicator.avgWordLength < 5.5) indicatorScore += 7;
            else if (indicator.avgWordLength < 7) indicatorScore += 10;
            else if (indicator.avgWordLength < 8.5) indicatorScore += 12;
            else indicatorScore += 15;
            
            // Complex words bonus
            indicatorScore += Math.min(indicator.complexWords * 0.5, 3);
            
            // Abstract concepts bonus
            indicatorScore += Math.min(indicator.abstractConcepts * 0.8, 4);
            
            // Technical terms bonus
            indicatorScore += Math.min(indicator.technicalTerms * 1.2, 5);
            
            // Sentence structure multiplier
            indicatorScore *= (1 + indicator.sentenceStructure * 0.1);
            
            totalScore += indicatorScore * weight;
            weightSum += weight;
        });
        
        return Math.round(totalScore / weightSum);
    }
    
    /**
     * Mostra i risultati della calibrazione all'utente
     */
    displayCalibrationResults(analysis) {
        const resultsMessage = `🎉 **Calibrazione Completata con Successo!**
        
        📊 **I tuoi risultati:**
        🧠 **Livello Comunicativo:** ${analysis.vocabularyLevel} anni
        🎭 **Stile:** ${analysis.communicationStyle.primary}
        📚 **Complessità Preferita:** ${analysis.preferredComplexity}
        🎯 **Stile di Apprendimento:** ${analysis.learningStyle}
        ⭐ **Confidenza Analisi:** ${analysis.confidence}%
        
        ✨ **TARES ora si adatterà automaticamente per:**
        - Usare il vocabolario perfetto per te
        - Spiegare con la complessità giusta
        - Comunicare nel tuo stile preferito
        
        🚀 **Pronti per iniziare?** La tua esperienza sarà personalizzata al 100%!`;
        
        this.displayCalibrationMessage(resultsMessage, 'results');
        
        // Attiva le impostazioni ottimali
        this.applyOptimalSettings(analysis.adaptationSettings);
    }
    
    /**
     * Applica le impostazioni ottimali a TARES
     */
    applyOptimalSettings(settings) {
        if (window.aiPersonalityControls) {
            window.aiPersonalityControls.applySettings(settings);
        }
        
        // Trigger evento per altri componenti
        window.dispatchEvent(new CustomEvent('taresCalibrationComplete', {
            detail: { settings, timestamp: Date.now() }
        }));
    }
    
    /**
     * Mostra messaggio di calibrazione con UI appropriata
     */
    displayCalibrationMessage(message, type) {
        // Implementazione UI per mostrare i messaggi
        const messageContainer = this.getOrCreateMessageContainer();
        
        const messageElement = document.createElement('div');
        messageElement.className = `calibration-message ${type}`;
        messageElement.innerHTML = `
            <div class="message-content">
                ${this.formatMessage(message)}
            </div>
            <div class="message-meta">
                <span class="message-type">${this.getTypeLabel(type)}</span>
                <span class="message-time">${new Date().toLocaleTimeString()}</span>
            </div>
        `;
        
        messageContainer.appendChild(messageElement);
        
        // Auto-scroll
        messageContainer.scrollTop = messageContainer.scrollHeight;
        
        // Se è una domanda, prepara input per risposta
        if (type === 'question' || type === 'followup' || type === 'conversation') {
            this.showResponseInput();
        }
    }
    
    /**
     * Utility methods
     */
    getOrCreateMessageContainer() {
        let container = document.getElementById('tares-calibration-chat');
        if (!container) {
            container = document.createElement('div');
            container.id = 'tares-calibration-chat';
            container.className = 'tares-calibration-container';
            document.body.appendChild(container);
        }
        return container;
    }
    
    formatMessage(message) {
        return message.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                     .replace(/\n/g, '<br>');
    }
    
    getTypeLabel(type) {
        const labels = {
            introduction: '🤖 TARES',
            question: '❓ Calibrazione',
            followup: '🔍 Approfondimento',
            conversation: '💬 Chat',
            transition: '⚡ Sistema',
            results: '📊 Risultati'
        };
        return labels[type] || 'TARES';
    }
    
    showResponseInput() {
        // Implementazione input per risposta utente
        const container = this.getOrCreateMessageContainer();
        
        let inputContainer = document.getElementById('calibration-input-container');
        if (inputContainer) {
            inputContainer.remove();
        }
        
        inputContainer = document.createElement('div');
        inputContainer.id = 'calibration-input-container';
        inputContainer.innerHTML = `
            <div class="calibration-input-area">
                <textarea id="calibration-user-input" placeholder="Scrivi la tua risposta qui..."></textarea>
                <button id="calibration-send-btn" onclick="taresCalibration.submitResponse()">Invia</button>
            </div>
        `;
        
        container.appendChild(inputContainer);
        
        // Focus automatico
        document.getElementById('calibration-user-input').focus();
    }
    
    /**
     * Metodo pubblico per submit risposta
     */
    submitResponse() {
        const input = document.getElementById('calibration-user-input');
        const response = input.value.trim();
        
        if (!response) return;
        
        // Mostra risposta utente
        this.displayUserMessage(response);
        
        // Processa la risposta
        if (this.calibrationState.phase === 'vocabulary') {
            const currentQuestion = this.getCurrentQuestion();
            this.processUserResponse(response, currentQuestion);
        } else if (this.calibrationState.phase === 'conversation') {
            this.processConversationResponse(response);
        }
        
        // Pulisci input
        input.value = '';
        
        // Rimuovi input se calibrazione completata
        if (!this.calibrationState.isActive) {
            document.getElementById('calibration-input-container')?.remove();
        }
    }
    
    displayUserMessage(message) {
        const messageContainer = this.getOrCreateMessageContainer();
        const messageElement = document.createElement('div');
        messageElement.className = 'calibration-message user';
        messageElement.innerHTML = `
            <div class="message-content">${message}</div>
            <div class="message-meta">
                <span class="message-type">👤 Tu</span>
                <span class="message-time">${new Date().toLocaleTimeString()}</span>
            </div>
        `;
        messageContainer.appendChild(messageElement);
    }
}

/**
 * Engine di analisi linguistica avanzata
 */
class LinguisticAnalysisEngine {
    constructor() {
        this.vocabularyDatabase = this.initializeVocabularyDatabase();
        this.syntaxPatterns = this.initializeSyntaxPatterns();
    }
    
    deepAnalysis(text, targets) {
        const analysis = {
            text: text,
            timestamp: Date.now(),
            wordCount: this.countWords(text),
            avgWordLength: this.calculateAvgWordLength(text),
            sentenceCount: this.countSentences(text),
            vocabularyAge: this.estimateVocabularyAge(text),
            complexWords: this.countComplexWords(text),
            abstractConcepts: this.countAbstractConcepts(text),
            technicalTerms: this.countTechnicalTerms(text),
            sentenceComplexity: this.analyzeSentenceComplexity(text),
            errorPatterns: this.detectErrorPatterns(text),
            communicationStyle: this.analyzeCommunicationStyle(text),
            confidence: 0
        };
        
        // Calcola confidence basato su completezza analisi
        analysis.confidence = this.calculateAnalysisConfidence(analysis);
        
        return analysis;
    }
    
    initializeVocabularyDatabase() {
        return {
            age_5: ['bello', 'casa', 'mamma', 'papà', 'gioco', 'amico', 'mangiare', 'dormire', 'giocare'],
            age_7: ['divertente', 'importante', 'facile', 'difficile', 'interessante', 'veloce', 'lento'],
            age_10: ['fantastico', 'incredibile', 'complesso', 'scientifico', 'esperienza', 'avventura'],
            age_12: ['straordinario', 'affascinante', 'fenomenale', 'significativo', 'metodologia'],
            age_15: ['epistemologia', 'metacognizione', 'neuroscienze', 'paradigma', 'intrinseco']
        };
    }
    
    estimateVocabularyAge(text) {
        const words = text.toLowerCase().split(/\s+/);
        const scores = { 5: 0, 7: 0, 10: 0, 12: 0, 15: 0 };
        
        words.forEach(word => {
            Object.entries(this.vocabularyDatabase).forEach(([ageKey, vocabulary]) => {
                const age = parseInt(ageKey.replace('age_', ''));
                if (vocabulary.includes(word)) {
                    scores[age] += 2;
                }
            });
        });
        
        // Analisi lunghezza parole
        const avgLength = words.reduce((sum, word) => sum + word.length, 0) / words.length;
        if (avgLength < 4) scores[5] += 3;
        else if (avgLength < 5.5) scores[7] += 3;
        else if (avgLength < 7) scores[10] += 3;
        else if (avgLength < 8.5) scores[12] += 3;
        else scores[15] += 3;
        
        return parseInt(Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b));
    }
    
    // Altri metodi di analisi...
    countWords(text) {
        return text.trim().split(/\s+/).length;
    }
    
    calculateAvgWordLength(text) {
        const words = text.split(/\s+/);
        return words.reduce((sum, word) => sum + word.length, 0) / words.length;
    }
    
    countSentences(text) {
        return text.split(/[.!?]+/).filter(s => s.trim()).length;
    }
    
    calculateAnalysisConfidence(analysis) {
        let confidence = 50; // Base confidence
        
        if (analysis.wordCount >= 10) confidence += 20;
        if (analysis.wordCount >= 20) confidence += 15;
        if (analysis.sentenceCount >= 2) confidence += 10;
        if (analysis.vocabularyAge) confidence += 5;
        
        return Math.min(confidence, 95);
    }
}

// Inizializzazione globale
if (typeof window !== 'undefined') {
    window.taresCalibration = new TARESCalibrationSystem();
    
    // Auto-start calibrazione se nuovo utente
    document.addEventListener('DOMContentLoaded', function() {
        // Controlla se calibrazione necessaria
        const lastCalibration = localStorage.getItem('tares_last_calibration');
        if (!lastCalibration || Date.now() - parseInt(lastCalibration) > 7 * 24 * 60 * 60 * 1000) {
            // Se più di 7 giorni o mai calibrato
            setTimeout(() => {
                if (confirm('🤖 TARES vuole calibrarsi per offrire la migliore esperienza. Iniziare ora?')) {
                    window.taresCalibration.startCalibration('automatic');
                }
            }, 3000);
        }
    });
}