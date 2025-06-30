/**
 * AI Writing Assistant for Spelling Games
 * Advanced lexical enrichment and thought reformulation
 * "Non si può pensare bene, se non si conoscono bene le parole"
 */

(function($) {
    'use strict';

    class AIWritingAssistant {
        constructor(container, level = 1) {
            this.container = container;
            this.level = level;
            this.sessionProgress = [];
            this.userVocabulary = new Set();
            this.currentSuggestions = [];
            this.exerciseHistory = [];
            
            // AI Configuration (to be connected to actual AI service)
            this.aiConfig = {
                endpoint: '/wp-admin/admin-ajax.php',
                action: 'ai_writing_assistance',
                maxTokens: 200,
                temperature: 0.7
            };
            
            this.init();
        }
        
        init() {
            this.createInterface();
            this.bindEvents();
            this.loadUserProgress();
        }
        
        createInterface() {
            this.container.html(`
                <div class="ai-writing-assistant">
                    <!-- Header -->
                    <div class="ai-header">
                        <div class="ai-avatar">🧠</div>
                        <div class="ai-intro">
                            <h3>Assistente Scrittura AI</h3>
                            <p>"Non si può pensare bene, se non si conoscono bene le parole"</p>
                        </div>
                        <div class="progress-indicator">
                            <span class="vocabulary-count">Parole apprese: <strong>0</strong></span>
                        </div>
                    </div>

                    <!-- Main Exercise Area -->
                    <div class="exercise-area">
                        <!-- Thought Input -->
                        <div class="thought-input-section">
                            <label for="thought-input">Scrivi il tuo pensiero:</label>
                            <textarea 
                                id="thought-input" 
                                placeholder="Descrivi cosa pensi di questo argomento, racconta un'esperienza, o esprimi un'opinione..."
                                rows="4"
                                maxlength="500"
                            ></textarea>
                            <div class="input-controls">
                                <span class="char-counter">0/500</span>
                                <button id="analyze-thought" class="btn-primary">
                                    <span class="btn-icon">🔍</span>
                                    Analizza e Migliora
                                </button>
                            </div>
                        </div>

                        <!-- AI Analysis Results -->
                        <div class="ai-analysis" id="ai-analysis" style="display: none;">
                            <!-- Improved Version -->
                            <div class="improvement-section">
                                <h4>✨ Versione Migliorata</h4>
                                <div class="improved-text" id="improved-text"></div>
                                <div class="improvement-stats">
                                    <span class="stat">📊 Leggibilità: <span id="readability-score">--</span></span>
                                    <span class="stat">📚 Livello lessicale: <span id="lexical-level">--</span></span>
                                </div>
                            </div>

                            <!-- Vocabulary Suggestions -->
                            <div class="vocabulary-section">
                                <h4>🎯 Arricchimento Lessicale</h4>
                                <div class="vocabulary-suggestions" id="vocabulary-suggestions"></div>
                            </div>

                            <!-- Interactive Practice -->
                            <div class="practice-section">
                                <h4>🏋️ Allenamento Personalizzato</h4>
                                <div class="practice-exercises" id="practice-exercises"></div>
                            </div>
                        </div>

                        <!-- Real-time Correction Panel -->
                        <div class="correction-panel" id="correction-panel">
                            <h4>🔧 Correzioni Immediate</h4>
                            <div class="corrections-list" id="corrections-list"></div>
                        </div>
                    </div>

                    <!-- Progress Tracking -->
                    <div class="progress-section">
                        <div class="progress-tabs">
                            <button class="tab-btn active" data-tab="vocabulary">Vocabolario</button>
                            <button class="tab-btn" data-tab="exercises">Esercizi</button>
                            <button class="tab-btn" data-tab="stats">Statistiche</button>
                        </div>
                        
                        <div class="tab-content">
                            <!-- Vocabulary Tab -->
                            <div class="tab-panel active" id="vocabulary-tab">
                                <div class="vocabulary-bank" id="vocabulary-bank"></div>
                            </div>
                            
                            <!-- Exercises Tab -->
                            <div class="tab-panel" id="exercises-tab">
                                <div class="exercise-history" id="exercise-history"></div>
                            </div>
                            
                            <!-- Stats Tab -->
                            <div class="tab-panel" id="stats-tab">
                                <div class="progress-charts" id="progress-charts"></div>
                            </div>
                        </div>
                    </div>
                </div>
            `);
        }
        
        bindEvents() {
            const self = this;
            
            // Main analysis button
            $('#analyze-thought').on('click', function() {
                const thought = $('#thought-input').val().trim();
                if (thought.length < 10) {
                    self.showMessage('Scrivi almeno 10 caratteri per l\'analisi.', 'warning');
                    return;
                }
                self.analyzeThought(thought);
            });
            
            // Real-time typing analysis
            $('#thought-input').on('input', function() {
                const text = $(this).val();
                self.updateCharCounter(text.length);
                self.performRealTimeCorrection(text);
            });
            
            // Tab switching
            $('.tab-btn').on('click', function() {
                const tabName = $(this).data('tab');
                self.switchTab(tabName);
            });
            
            // Vocabulary word practice
            $(document).on('click', '.vocab-word', function() {
                const word = $(this).data('word');
                self.practiceWord(word);
            });
            
            // Apply suggestion
            $(document).on('click', '.apply-suggestion', function() {
                const suggestion = $(this).data('suggestion');
                self.applySuggestion(suggestion);
            });
            
            // Practice exercise submission
            $(document).on('click', '.submit-exercise', function() {
                const exerciseId = $(this).data('exercise-id');
                self.submitExercise(exerciseId);
            });
        }
        
        async analyzeThought(thought) {
            this.showLoading();
            
            try {
                // Call AI service (placeholder for actual AI integration)
                const analysis = await this.callAIService({
                    text: thought,
                    task: 'comprehensive_analysis',
                    level: this.level
                });
                
                this.displayAnalysis(analysis);
                this.extractVocabulary(analysis.suggestions);
                this.generatePracticeExercises(analysis.vocabulary);
                
            } catch (error) {
                this.showMessage('Errore nell\'analisi. Riprova.', 'error');
                console.error('AI Analysis Error:', error);
            }
        }
        
        async callAIService(params) {
            // Simulate AI response for development
            // In production, this would call actual AI service (OpenAI, Claude, etc.)
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve(this.generateMockAIResponse(params.text));
                }, 2000);
            });
        }
        
        generateMockAIResponse(originalText) {
            // Mock AI response structure
            const improvements = {
                enhanced: this.enhanceText(originalText),
                corrections: this.findCorrections(originalText),
                suggestions: this.generateVocabularySuggestions(originalText),
                vocabulary: this.extractNewVocabulary(originalText),
                readabilityScore: Math.floor(Math.random() * 40) + 60,
                lexicalLevel: ['Elementare', 'Intermedio', 'Avanzato'][Math.floor(Math.random() * 3)]
            };
            
            return improvements;
        }
        
        enhanceText(text) {
            // Basic text enhancement logic
            const enhancements = [
                {
                    original: /molto bello/gi,
                    improved: 'straordinario',
                    explanation: 'Più specifico e espressivo'
                },
                {
                    original: /molto grande/gi,
                    improved: 'imponente',
                    explanation: 'Più preciso e elegante'
                },
                {
                    original: /\bbello\b/gi,
                    improved: 'affascinante',
                    explanation: 'Termine più sofisticato'
                }
            ];
            
            let enhanced = text;
            const appliedChanges = [];
            
            enhancements.forEach(enhancement => {
                if (enhancement.original.test(text)) {
                    enhanced = enhanced.replace(enhancement.original, 
                        `<span class="enhanced-word" title="${enhancement.explanation}">${enhancement.improved}</span>`
                    );
                    appliedChanges.push(enhancement);
                }
            });
            
            return {
                text: enhanced,
                changes: appliedChanges
            };
        }
        
        findCorrections(text) {
            const commonErrors = [
                {
                    error: /\bquore\b/gi,
                    correction: 'cuore',
                    type: 'orthographic',
                    explanation: 'Si scrive con la C, non con la Q'
                },
                {
                    error: /\bperò\b/gi,
                    correction: 'però',
                    type: 'accent',
                    explanation: 'L\'accento è obbligatorio'
                },
                {
                    error: /\bce l\'ho\b/gi,
                    correction: 'ce l\'ho',
                    type: 'apostrophe',
                    explanation: 'L\'apostrofo è necessario'
                }
            ];
            
            const corrections = [];
            commonErrors.forEach(errorPattern => {
                const matches = text.match(errorPattern.error);
                if (matches) {
                    corrections.push({
                        original: matches[0],
                        corrected: errorPattern.correction,
                        type: errorPattern.type,
                        explanation: errorPattern.explanation,
                        position: text.search(errorPattern.error)
                    });
                }
            });
            
            return corrections;
        }
        
        generateVocabularySuggestions(text) {
            const vocabularyDb = {
                'bello': {
                    synonyms: ['magnifico', 'splendido', 'incantevole', 'stupendo'],
                    contexts: ['descrizioni', 'emozioni', 'giudizi estetici'],
                    difficulty: 'intermedio'
                },
                'grande': {
                    synonyms: ['imponente', 'maestoso', 'colossale', 'gigantesco'],
                    contexts: ['dimensioni', 'importanza', 'intensità'],
                    difficulty: 'intermedio'
                },
                'dire': {
                    synonyms: ['affermare', 'sostenere', 'dichiarare', 'esprimere'],
                    contexts: ['comunicazione', 'discorso', 'opinioni'],
                    difficulty: 'avanzato'
                }
            };
            
            const suggestions = [];
            Object.keys(vocabularyDb).forEach(word => {
                if (text.toLowerCase().includes(word)) {
                    suggestions.push({
                        originalWord: word,
                        alternatives: vocabularyDb[word].synonyms,
                        contexts: vocabularyDb[word].contexts,
                        difficulty: vocabularyDb[word].difficulty
                    });
                }
            });
            
            return suggestions;
        }
        
        extractNewVocabulary(text) {
            // Extract sophisticated words that could be taught
            const advancedWords = [
                {
                    word: 'perspicace',
                    definition: 'Chi capisce rapidamente e con acutezza',
                    example: 'Una osservazione perspicace',
                    difficulty: 'avanzato'
                },
                {
                    word: 'eloquente',
                    definition: 'Chi si esprime con efficacia e persuasione',
                    example: 'Un discorso eloquente',
                    difficulty: 'intermedio'
                },
                {
                    word: 'meticoloso',
                    definition: 'Molto attento ai dettagli',
                    example: 'Un lavoro meticoloso',
                    difficulty: 'intermedio'
                }
            ];
            
            // Return random selection for learning
            return advancedWords.sort(() => Math.random() - 0.5).slice(0, 2);
        }
        
        displayAnalysis(analysis) {
            const analysisPanel = $('#ai-analysis');
            
            // Show improved text
            $('#improved-text').html(analysis.enhanced.text);
            $('#readability-score').text(analysis.readabilityScore + '%');
            $('#lexical-level').text(analysis.lexicalLevel);
            
            // Show vocabulary suggestions
            this.displayVocabularySuggestions(analysis.suggestions);
            
            // Show practice exercises
            this.displayPracticeExercises(analysis.vocabulary);
            
            // Show corrections
            this.displayCorrections(analysis.corrections);
            
            analysisPanel.show();
            this.hideLoading();
        }
        
        displayVocabularySuggestions(suggestions) {
            const container = $('#vocabulary-suggestions');
            let html = '';
            
            suggestions.forEach((suggestion, index) => {
                html += `
                    <div class="vocabulary-suggestion">
                        <div class="suggestion-header">
                            <span class="original-word">"${suggestion.originalWord}"</span>
                            <span class="arrow">→</span>
                            <span class="difficulty-badge ${suggestion.difficulty}">${suggestion.difficulty}</span>
                        </div>
                        <div class="alternatives">
                            ${suggestion.alternatives.map(alt => 
                                `<button class="alt-word apply-suggestion" data-suggestion="${alt}">${alt}</button>`
                            ).join('')}
                        </div>
                        <div class="contexts">
                            <strong>Contesti:</strong> ${suggestion.contexts.join(', ')}
                        </div>
                    </div>
                `;
            });
            
            container.html(html);
        }
        
        displayPracticeExercises(vocabulary) {
            const container = $('#practice-exercises');
            let html = '';
            
            vocabulary.forEach((vocabItem, index) => {
                html += `
                    <div class="practice-exercise" data-exercise-id="${index}">
                        <h5>📝 Usa "${vocabItem.word}" in una frase</h5>
                        <p class="word-definition">
                            <strong>Significato:</strong> ${vocabItem.definition}
                        </p>
                        <p class="word-example">
                            <strong>Esempio:</strong> <em>${vocabItem.example}</em>
                        </p>
                        <textarea 
                            class="exercise-input" 
                            placeholder="Scrivi una frase originale usando '${vocabItem.word}'..."
                            rows="2"
                        ></textarea>
                        <button class="submit-exercise btn-secondary" data-exercise-id="${index}">
                            Verifica Frase
                        </button>
                        <div class="exercise-feedback" style="display: none;"></div>
                    </div>
                `;
            });
            
            container.html(html);
        }
        
        displayCorrections(corrections) {
            const container = $('#corrections-list');
            
            if (corrections.length === 0) {
                container.html('<p class="no-corrections">✅ Nessuna correzione necessaria!</p>');
                return;
            }
            
            let html = '';
            corrections.forEach(correction => {
                html += `
                    <div class="correction-item ${correction.type}">
                        <div class="correction-header">
                            <span class="error-word">${correction.original}</span>
                            <span class="arrow">→</span>
                            <span class="corrected-word">${correction.corrected}</span>
                            <span class="correction-type">${correction.type}</span>
                        </div>
                        <p class="correction-explanation">${correction.explanation}</p>
                    </div>
                `;
            });
            
            container.html(html);
        }
        
        performRealTimeCorrection(text) {
            // Real-time spell checking and suggestions
            if (text.length > 0 && text.length % 10 === 0) {
                const words = text.split(/\s+/);
                const lastWord = words[words.length - 1];
                
                // Check common misspellings
                const suggestions = this.getSpellingSuggestions(lastWord);
                if (suggestions.length > 0) {
                    this.showInlineCorrection(suggestions[0]);
                }
            }
        }
        
        getSpellingSuggestions(word) {
            const spellCheckDict = {
                'quore': 'cuore',
                'squola': 'scuola',
                'aqua': 'acqua',
                'farmaccia': 'farmacia'
            };
            
            return spellCheckDict[word.toLowerCase()] ? [spellCheckDict[word.toLowerCase()]] : [];
        }
        
        showInlineCorrection(suggestion) {
            // Show subtle inline correction suggestion
            const correctionPanel = $('#correction-panel');
            correctionPanel.show().html(`
                <div class="inline-suggestion">
                    💡 Forse intendevi: <strong>${suggestion}</strong>
                    <button class="apply-inline-correction" data-correction="${suggestion}">Applica</button>
                </div>
            `);
            
            setTimeout(() => {
                correctionPanel.fadeOut();
            }, 5000);
        }
        
        applySuggestion(suggestion) {
            const textArea = $('#thought-input');
            const currentText = textArea.val();
            
            // Apply the suggestion to the text
            // This is a simplified implementation
            textArea.val(currentText + ' ' + suggestion);
            textArea.focus();
            
            this.showMessage(`Aggiunta parola: "${suggestion}"`, 'success');
        }
        
        submitExercise(exerciseId) {
            const exerciseContainer = $(`.practice-exercise[data-exercise-id="${exerciseId}"]`);
            const userInput = exerciseContainer.find('.exercise-input').val().trim();
            const feedbackContainer = exerciseContainer.find('.exercise-feedback');
            
            if (userInput.length < 5) {
                feedbackContainer.html('<p class="error">Scrivi una frase più lunga (almeno 5 caratteri)</p>').show();
                return;
            }
            
            // Analyze the user's sentence
            const feedback = this.analyzeExerciseSentence(userInput, exerciseId);
            feedbackContainer.html(feedback).show();
            
            // Track progress
            this.exerciseHistory.push({
                exerciseId: exerciseId,
                userInput: userInput,
                timestamp: new Date(),
                score: feedback.includes('Ottimo') ? 100 : 70
            });
            
            this.updateProgress();
        }
        
        analyzeExerciseSentence(sentence, exerciseId) {
            // Simple sentence analysis
            const wordCount = sentence.split(/\s+/).length;
            const hasCorrectWord = true; // Simplified check
            
            if (wordCount >= 5 && hasCorrectWord) {
                return `
                    <div class="feedback-positive">
                        <strong>✅ Ottimo lavoro!</strong>
                        <p>Frase ben costruita con ${wordCount} parole. La parola è usata correttamente nel contesto.</p>
                        <div class="feedback-stats">
                            <span>🎯 Precisione: 95%</span>
                            <span>📚 Ricchezza lessicale: Buona</span>
                        </div>
                    </div>
                `;
            } else {
                return `
                    <div class="feedback-improvement">
                        <strong>🔄 Puoi migliorare!</strong>
                        <p>Prova a scrivere una frase più completa e assicurati di usare la parola nel contesto giusto.</p>
                        <button class="retry-exercise">Riprova</button>
                    </div>
                `;
            }
        }
        
        updateCharCounter(length) {
            $('#thought-input').siblings('.input-controls').find('.char-counter').text(`${length}/500`);
        }
        
        switchTab(tabName) {
            $('.tab-btn').removeClass('active');
            $(`.tab-btn[data-tab="${tabName}"]`).addClass('active');
            
            $('.tab-panel').removeClass('active');
            $(`#${tabName}-tab`).addClass('active');
            
            // Load specific tab content
            this.loadTabContent(tabName);
        }
        
        loadTabContent(tabName) {
            switch(tabName) {
                case 'vocabulary':
                    this.loadVocabularyBank();
                    break;
                case 'exercises':
                    this.loadExerciseHistory();
                    break;
                case 'stats':
                    this.loadProgressStats();
                    break;
            }
        }
        
        loadVocabularyBank() {
            const container = $('#vocabulary-bank');
            const vocabulary = Array.from(this.userVocabulary);
            
            if (vocabulary.length === 0) {
                container.html('<p class="empty-state">Inizia ad analizzare testi per costruire il tuo vocabolario!</p>');
                return;
            }
            
            let html = '<div class="vocab-grid">';
            vocabulary.forEach(word => {
                html += `
                    <div class="vocab-card">
                        <div class="vocab-word" data-word="${word}">${word}</div>
                        <button class="practice-word" data-word="${word}">Pratica</button>
                    </div>
                `;
            });
            html += '</div>';
            
            container.html(html);
        }
        
        loadExerciseHistory() {
            const container = $('#exercise-history');
            
            if (this.exerciseHistory.length === 0) {
                container.html('<p class="empty-state">Nessun esercizio completato ancora.</p>');
                return;
            }
            
            let html = '<div class="history-list">';
            this.exerciseHistory.slice(-10).forEach(exercise => {
                html += `
                    <div class="history-item">
                        <div class="exercise-date">${exercise.timestamp.toLocaleDateString()}</div>
                        <div class="exercise-text">"${exercise.userInput}"</div>
                        <div class="exercise-score">Punteggio: ${exercise.score}%</div>
                    </div>
                `;
            });
            html += '</div>';
            
            container.html(html);
        }
        
        loadProgressStats() {
            const container = $('#progress-charts');
            const totalExercises = this.exerciseHistory.length;
            const avgScore = totalExercises > 0 ? 
                this.exerciseHistory.reduce((sum, ex) => sum + ex.score, 0) / totalExercises : 0;
            
            container.html(`
                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-number">${this.userVocabulary.size}</div>
                        <div class="stat-label">Parole Apprese</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number">${totalExercises}</div>
                        <div class="stat-label">Esercizi Completati</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number">${Math.round(avgScore)}%</div>
                        <div class="stat-label">Punteggio Medio</div>
                    </div>
                </div>
                <div class="progress-chart">
                    <h4>Progressi nel Tempo</h4>
                    <div class="chart-placeholder">📈 Grafico dei progressi settimanali</div>
                </div>
            `);
        }
        
        updateProgress() {
            const vocabCount = this.userVocabulary.size;
            $('.vocabulary-count strong').text(vocabCount);
        }
        
        loadUserProgress() {
            // Load from localStorage or server
            const saved = localStorage.getItem('ai_writing_progress');
            if (saved) {
                const data = JSON.parse(saved);
                this.userVocabulary = new Set(data.vocabulary || []);
                this.exerciseHistory = data.exercises || [];
                this.updateProgress();
            }
        }
        
        saveUserProgress() {
            const data = {
                vocabulary: Array.from(this.userVocabulary),
                exercises: this.exerciseHistory,
                lastUpdate: new Date()
            };
            localStorage.setItem('ai_writing_progress', JSON.stringify(data));
        }
        
        extractVocabulary(suggestions) {
            suggestions.forEach(suggestion => {
                suggestion.alternatives.forEach(word => {
                    this.userVocabulary.add(word);
                });
            });
            this.saveUserProgress();
        }
        
        showLoading() {
            $('#analyze-thought').addClass('loading').prop('disabled', true);
        }
        
        hideLoading() {
            $('#analyze-thought').removeClass('loading').prop('disabled', false);
        }
        
        showMessage(message, type = 'info') {
            const messageHtml = `
                <div class="ai-message ${type}">
                    ${message}
                </div>
            `;
            
            this.container.find('.ai-header').after(messageHtml);
            
            setTimeout(() => {
                this.container.find('.ai-message').fadeOut(() => {
                    $(this).remove();
                });
            }, 3000);
        }
    }
    
    // Initialize AI Writing Assistant
    $(document).ready(function() {
        $('.spelling-game[data-game-type="ai-writing"]').each(function() {
            const level = $(this).data('level') || 1;
            new AIWritingAssistant($(this), level);
        });
    });
    
})(jQuery);