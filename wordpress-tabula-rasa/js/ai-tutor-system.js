/**
 * AI Tutor System - Universal Educational Assistant
 * Mathematics + Language Learning Combined
 * Adaptive, Personalized, 1:1 Immediate Feedback
 */

(function($) {
    'use strict';

    class AITutorSystem {
        constructor(container, subject = 'math', level = 1) {
            this.container = container;
            this.subject = subject; // 'math' or 'language'
            this.level = level;
            this.studentProfile = {
                strengths: [],
                weaknesses: [],
                learningStyle: 'visual', // visual, auditory, kinesthetic
                progressHistory: [],
                currentStreak: 0,
                totalScore: 0
            };
            
            // AI Configuration
            this.aiConfig = {
                personality: this.subject === 'math' ? 'supportive_math_teacher' : 'encouraging_language_coach',
                adaptiveLevel: true,
                personalizedFeedback: true,
                encouragementSystem: true
            };
            
            this.currentConversation = [];
            this.exerciseQueue = [];
            this.realTimeHelp = true;
            
            this.init();
        }
        
        init() {
            this.createTutorInterface();
            this.loadStudentProfile();
            this.bindEvents();
            this.startTutorSession();
        }
        
        createTutorInterface() {
            const tutorPersonality = this.getTutorPersonality();
            
            this.container.html(`
                <div class="ai-tutor-system ${this.subject}-tutor">
                    <!-- Tutor Header -->
                    <div class="tutor-header">
                        <div class="tutor-avatar">
                            <div class="avatar-image">${tutorPersonality.avatar}</div>
                            <div class="status-indicator online"></div>
                        </div>
                        <div class="tutor-info">
                            <h3>${tutorPersonality.name}</h3>
                            <p class="tutor-specialty">${tutorPersonality.specialty}</p>
                            <div class="session-info">
                                <span class="level-badge">Livello ${this.level}</span>
                                <span class="streak">🔥 ${this.studentProfile.currentStreak} giorni</span>
                            </div>
                        </div>
                        <div class="tutor-controls">
                            <button class="help-btn" title="Aiuto immediato">❓</button>
                            <button class="settings-btn" title="Impostazioni">⚙️</button>
                        </div>
                    </div>

                    <!-- Chat Interface -->
                    <div class="chat-interface">
                        <div class="chat-messages" id="chat-messages">
                            <!-- Initial tutor message -->
                            <div class="message tutor-message">
                                <div class="message-avatar">${tutorPersonality.avatar}</div>
                                <div class="message-content">
                                    <p>${tutorPersonality.greeting}</p>
                                    <div class="suggested-actions">
                                        ${this.getSuggestedActions().map(action => 
                                            `<button class="action-btn" data-action="${action.type}">${action.label}</button>`
                                        ).join('')}
                                    </div>
                                </div>
                                <div class="message-time">${new Date().toLocaleTimeString()}</div>
                            </div>
                        </div>
                        
                        <!-- Input Area -->
                        <div class="chat-input-area">
                            <div class="input-with-ai">
                                ${this.subject === 'math' ? this.createMathInput() : this.createLanguageInput()}
                                <div class="ai-suggestions" id="ai-suggestions"></div>
                            </div>
                            <div class="input-controls">
                                <button class="voice-input-btn" title="Input vocale">🎤</button>
                                <button class="camera-btn" title="Fotografia problema">📷</button>
                                <button class="send-btn" id="send-message">Invia</button>
                            </div>
                        </div>
                    </div>

                    <!-- Interactive Workspace -->
                    <div class="interactive-workspace" id="workspace">
                        ${this.subject === 'math' ? this.createMathWorkspace() : this.createLanguageWorkspace()}
                    </div>

                    <!-- Progress Panel -->
                    <div class="progress-panel">
                        <div class="panel-tabs">
                            <button class="tab-btn active" data-tab="progress">Progressi</button>
                            <button class="tab-btn" data-tab="hints">Suggerimenti</button>
                            <button class="tab-btn" data-tab="practice">Pratica</button>
                        </div>
                        
                        <div class="tab-content">
                            <div class="tab-panel active" id="progress-tab">
                                <div class="progress-overview" id="progress-overview"></div>
                            </div>
                            <div class="tab-panel" id="hints-tab">
                                <div class="contextual-hints" id="contextual-hints"></div>
                            </div>
                            <div class="tab-panel" id="practice-tab">
                                <div class="adaptive-practice" id="adaptive-practice"></div>
                            </div>
                        </div>
                    </div>
                </div>
            `);
        }
        
        getTutorPersonality() {
            if (this.subject === 'math') {
                return {
                    name: 'Prof. Euclide',
                    avatar: '🧮',
                    specialty: 'Tutor di Matematica Personalizzato',
                    greeting: 'Ciao! Sono qui per aiutarti con la matematica. Dimmi, su cosa vuoi lavorare oggi? Posso spiegarti concetti, risolvere problemi insieme o creare esercizi su misura per te!',
                    personality: 'paziente, incoraggiante, logico'
                };
            } else {
                return {
                    name: 'Maestra Linguista',
                    avatar: '📚',
                    specialty: 'Tutor di Italiano e Scrittura',
                    greeting: 'Benvenuto! Sono la tua assistente per migliorare l\'italiano. Posso aiutarti con ortografia, grammatica, arricchimento del vocabolario e scrittura creativa. Cosa ti interessa di più oggi?',
                    personality: 'creativa, supportiva, esperta in comunicazione'
                };
            }
        }
        
        getSuggestedActions() {
            if (this.subject === 'math') {
                return [
                    { type: 'new_problem', label: '🔢 Nuovo Problema' },
                    { type: 'explain_concept', label: '💡 Spiegami un Concetto' },
                    { type: 'practice_weak', label: '💪 Pratica Punti Deboli' },
                    { type: 'challenge', label: '🏆 Sfida Difficile' }
                ];
            } else {
                return [
                    { type: 'improve_text', label: '✨ Migliora il mio Testo' },
                    { type: 'learn_words', label: '📖 Nuove Parole' },
                    { type: 'grammar_help', label: '✏️ Aiuto Grammatica' },
                    { type: 'creative_writing', label: '🎨 Scrittura Creativa' }
                ];
            }
        }
        
        createMathInput() {
            return `
                <div class="math-input-system">
                    <div class="input-modes">
                        <button class="mode-btn active" data-mode="text">✏️ Testo</button>
                        <button class="mode-btn" data-mode="equation">🧮 Equazione</button>
                        <button class="mode-btn" data-mode="drawing">✍️ Disegno</button>
                    </div>
                    
                    <div class="input-area" id="math-input-area">
                        <!-- Text Mode -->
                        <div class="input-mode active" data-mode="text">
                            <textarea id="math-text-input" 
                                placeholder="Descrivi il tuo problema di matematica o fai una domanda..."
                                rows="3"></textarea>
                        </div>
                        
                        <!-- Equation Mode -->
                        <div class="input-mode" data-mode="equation">
                            <div class="equation-builder" id="equation-builder">
                                <div class="equation-input" contenteditable="true" id="equation-input"
                                     placeholder="2x + 5 = 13"></div>
                                <div class="math-symbols">
                                    <button class="symbol-btn" data-symbol="+">+</button>
                                    <button class="symbol-btn" data-symbol="-">−</button>
                                    <button class="symbol-btn" data-symbol="×">×</button>
                                    <button class="symbol-btn" data-symbol="÷">÷</button>
                                    <button class="symbol-btn" data-symbol="=">=</button>
                                    <button class="symbol-btn" data-symbol="²">x²</button>
                                    <button class="symbol-btn" data-symbol="√">√</button>
                                    <button class="symbol-btn" data-symbol="∞">∞</button>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Drawing Mode -->
                        <div class="input-mode" data-mode="drawing">
                            <canvas id="math-drawing-canvas" width="400" height="200"></canvas>
                            <div class="drawing-tools">
                                <button class="tool-btn active" data-tool="pen">✏️</button>
                                <button class="tool-btn" data-tool="eraser">🧹</button>
                                <button class="tool-btn" data-tool="clear">🗑️</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
        
        createLanguageInput() {
            return `
                <div class="language-input-system">
                    <div class="input-modes">
                        <button class="mode-btn active" data-mode="free">💭 Libero</button>
                        <button class="mode-btn" data-mode="guided">🎯 Guidato</button>
                        <button class="mode-btn" data-mode="correction">🔍 Correzione</button>
                    </div>
                    
                    <div class="input-area" id="language-input-area">
                        <!-- Free Writing Mode -->
                        <div class="input-mode active" data-mode="free">
                            <textarea id="language-text-input" 
                                placeholder="Scrivi i tuoi pensieri, racconta una storia, o esprimi un'opinione..."
                                rows="4"></textarea>
                            <div class="writing-stats">
                                <span class="char-count">0 caratteri</span>
                                <span class="word-count">0 parole</span>
                                <span class="reading-level">Livello: --</span>
                            </div>
                        </div>
                        
                        <!-- Guided Writing Mode -->
                        <div class="input-mode" data-mode="guided">
                            <div class="writing-prompts" id="writing-prompts">
                                <h4>Scegli un argomento:</h4>
                                <div class="prompt-cards">
                                    <div class="prompt-card" data-prompt="describe">
                                        <span class="prompt-icon">🖼️</span>
                                        <span class="prompt-text">Descrivi la tua stanza</span>
                                    </div>
                                    <div class="prompt-card" data-prompt="opinion">
                                        <span class="prompt-icon">💭</span>
                                        <span class="prompt-text">La tua opinione sui social</span>
                                    </div>
                                    <div class="prompt-card" data-prompt="story">
                                        <span class="prompt-icon">📖</span>
                                        <span class="prompt-text">Racconta un ricordo</span>
                                    </div>
                                </div>
                            </div>
                            <textarea id="guided-text-input" 
                                placeholder="Il tutor ti guiderà nella scrittura..."
                                rows="4"></textarea>
                        </div>
                        
                        <!-- Correction Mode -->
                        <div class="input-mode" data-mode="correction">
                            <textarea id="correction-text-input" 
                                placeholder="Incolla un testo che vuoi far correggere e migliorare..."
                                rows="4"></textarea>
                            <div class="correction-options">
                                <label><input type="checkbox" checked> Ortografia</label>
                                <label><input type="checkbox" checked> Grammatica</label>
                                <label><input type="checkbox" checked> Stile</label>
                                <label><input type="checkbox"> Arricchimento lessicale</label>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
        
        createMathWorkspace() {
            return `
                <div class="math-workspace">
                    <!-- Step-by-step solution area -->
                    <div class="solution-steps" id="solution-steps">
                        <h4>📝 Risoluzione Passo-Passo</h4>
                        <div class="steps-container" id="steps-container"></div>
                    </div>
                    
                    <!-- Visual tools -->
                    <div class="visual-tools">
                        <div class="tool-section">
                            <h5>🎯 Strumenti Visivi</h5>
                            <button class="tool-btn" data-tool="number-line">Linea dei Numeri</button>
                            <button class="tool-btn" data-tool="fraction-bars">Barre delle Frazioni</button>
                            <button class="tool-btn" data-tool="graph">Grafico</button>
                            <button class="tool-btn" data-tool="shapes">Forme Geometriche</button>
                        </div>
                        <div class="visual-area" id="visual-area"></div>
                    </div>
                    
                    <!-- Practice problems -->
                    <div class="similar-problems">
                        <h5>🔄 Problemi Simili</h5>
                        <div class="problems-list" id="similar-problems-list"></div>
                    </div>
                </div>
            `;
        }
        
        createLanguageWorkspace() {
            return `
                <div class="language-workspace">
                    <!-- Text analysis -->
                    <div class="text-analysis" id="text-analysis">
                        <h4>📊 Analisi del Testo</h4>
                        <div class="analysis-results" id="analysis-results"></div>
                    </div>
                    
                    <!-- Vocabulary builder -->
                    <div class="vocabulary-builder">
                        <h5>📚 Costruttore di Vocabolario</h5>
                        <div class="word-suggestions" id="word-suggestions"></div>
                        <div class="word-games" id="word-games"></div>
                    </div>
                    
                    <!-- Writing exercises -->
                    <div class="writing-exercises">
                        <h5>✍️ Esercizi di Scrittura</h5>
                        <div class="exercise-list" id="writing-exercise-list"></div>
                    </div>
                </div>
            `;
        }
        
        bindEvents() {
            const self = this;
            
            // Send message
            $('#send-message').on('click', function() {
                self.sendMessage();
            });
            
            // Enter key to send
            $(document).on('keypress', 'textarea, input', function(e) {
                if (e.which === 13 && e.ctrlKey) {
                    self.sendMessage();
                }
            });
            
            // Suggested actions
            $(document).on('click', '.action-btn', function() {
                const action = $(this).data('action');
                self.handleSuggestedAction(action);
            });
            
            // Input mode switching
            $(document).on('click', '.mode-btn', function() {
                const mode = $(this).data('mode');
                self.switchInputMode(mode);
            });
            
            // Math symbols
            $(document).on('click', '.symbol-btn', function() {
                const symbol = $(this).data('symbol');
                self.insertMathSymbol(symbol);
            });
            
            // Real-time input analysis
            $(document).on('input', 'textarea', function() {
                self.analyzeInputRealTime($(this).val());
            });
            
            // Tool buttons
            $(document).on('click', '.tool-btn', function() {
                const tool = $(this).data('tool');
                self.activateTool(tool);
            });
            
            // Tab switching
            $(document).on('click', '.tab-btn', function() {
                const tab = $(this).data('tab');
                self.switchTab(tab);
            });
            
            // Voice input
            $('.voice-input-btn').on('click', function() {
                self.startVoiceInput();
            });
            
            // Camera input
            $('.camera-btn').on('click', function() {
                self.startCameraInput();
            });
            
            // Help button
            $('.help-btn').on('click', function() {
                self.showContextualHelp();
            });
        }
        
        sendMessage() {
            const activeMode = $('.input-mode.active').data('mode');
            let message = '';
            
            if (this.subject === 'math') {
                switch(activeMode) {
                    case 'text':
                        message = $('#math-text-input').val().trim();
                        break;
                    case 'equation':
                        message = $('#equation-input').text().trim();
                        break;
                    case 'drawing':
                        message = '[Disegno matematico]';
                        break;
                }
            } else {
                switch(activeMode) {
                    case 'free':
                        message = $('#language-text-input').val().trim();
                        break;
                    case 'guided':
                        message = $('#guided-text-input').val().trim();
                        break;
                    case 'correction':
                        message = $('#correction-text-input').val().trim();
                        break;
                }
            }
            
            if (message.length < 2) {
                this.showNotification('Scrivi un messaggio più lungo per ricevere aiuto migliore.', 'warning');
                return;
            }
            
            this.addMessageToChat('student', message);
            this.clearInput();
            this.processTutorResponse(message, activeMode);
        }
        
        addMessageToChat(sender, content, isHtml = false) {
            const chatMessages = $('#chat-messages');
            const time = new Date().toLocaleTimeString();
            const avatar = sender === 'student' ? '🧑‍🎓' : this.getTutorPersonality().avatar;
            
            const messageHtml = `
                <div class="message ${sender}-message">
                    <div class="message-avatar">${avatar}</div>
                    <div class="message-content">
                        ${isHtml ? content : `<p>${content}</p>`}
                    </div>
                    <div class="message-time">${time}</div>
                </div>
            `;
            
            chatMessages.append(messageHtml);
            chatMessages.scrollTop(chatMessages[0].scrollHeight);
            
            // Add to conversation history
            this.currentConversation.push({
                sender: sender,
                content: content,
                timestamp: new Date(),
                mode: $('.input-mode.active').data('mode')
            });
        }
        
        async processTutorResponse(message, mode) {
            this.showTypingIndicator();
            
            try {
                // Simulate AI processing time
                await new Promise(resolve => setTimeout(resolve, 1500));
                
                const response = await this.generateTutorResponse(message, mode);
                this.hideTypingIndicator();
                this.addMessageToChat('tutor', response.content, true);
                
                // Update workspace with additional tools/exercises
                if (response.workspaceUpdate) {
                    this.updateWorkspace(response.workspaceUpdate);
                }
                
                // Track student progress
                this.updateStudentProgress(message, response);
                
            } catch (error) {
                this.hideTypingIndicator();
                this.addMessageToChat('tutor', 'Mi dispiace, ho avuto un problema tecnico. Puoi riprovare?');
                console.error('Tutor Response Error:', error);
            }
        }
        
        async generateTutorResponse(message, mode) {
            // Simulate intelligent AI response based on subject and mode
            if (this.subject === 'math') {
                return this.generateMathTutorResponse(message, mode);
            } else {
                return this.generateLanguageTutorResponse(message, mode);
            }
        }
        
        generateMathTutorResponse(message, mode) {
            // Analyze the math problem/question
            const analysis = this.analyzeMathInput(message);
            
            let response = {
                content: '',
                workspaceUpdate: null
            };
            
            if (analysis.type === 'equation') {
                response.content = `
                    <p>Perfetto! Vedo che vuoi risolvere: <strong>${analysis.equation}</strong></p>
                    <p>Risolviamolo insieme passo dopo passo:</p>
                    <div class="step-by-step">
                        ${this.generateStepByStepSolution(analysis.equation)}
                    </div>
                    <div class="tutor-question">
                        <p>🤔 Quale passaggio trovi più difficile? Posso spiegarlo in modo diverso!</p>
                    </div>
                `;
                
                response.workspaceUpdate = {
                    type: 'solution_steps',
                    equation: analysis.equation,
                    steps: this.getEquationSteps(analysis.equation)
                };
                
            } else if (analysis.type === 'concept_question') {
                response.content = `
                    <p>Ottima domanda! ${analysis.concept} è un concetto importante.</p>
                    <div class="concept-explanation">
                        ${this.generateConceptExplanation(analysis.concept)}
                    </div>
                    <div class="practice-suggestion">
                        <p>💡 Vuoi provare alcuni esercizi su ${analysis.concept}?</p>
                        <button class="action-btn" data-action="practice_${analysis.concept}">Sì, facciamo pratica!</button>
                    </div>
                `;
                
            } else {
                response.content = `
                    <p>Ho capito che vuoi aiuto con: <em>"${message}"</em></p>
                    <p>Lasciami pensare al modo migliore per spiegartelo...</p>
                    <div class="helpful-suggestions">
                        <p>Nel frattempo, posso aiutarti con:</p>
                        <ul>
                            <li>📝 Spiegazione passo-passo di problemi</li>
                            <li>🎯 Esercizi personalizzati sul tuo livello</li>
                            <li>🖼️ Visualizzazioni per capire meglio</li>
                            <li>🏆 Sfide divertenti per migliorare</li>
                        </ul>
                    </div>
                `;
            }
            
            return response;
        }
        
        generateLanguageTutorResponse(message, mode) {
            let response = {
                content: '',
                workspaceUpdate: null
            };
            
            if (mode === 'correction') {
                const corrections = this.analyzeTextForCorrections(message);
                response.content = `
                    <p>Ho analizzato il tuo testo! Ecco cosa ho trovato:</p>
                    <div class="correction-results">
                        ${this.formatCorrectionResults(corrections)}
                    </div>
                    <div class="improvement-suggestions">
                        <h5>💡 Suggerimenti per migliorare:</h5>
                        ${this.generateImprovementSuggestions(message)}
                    </div>
                `;
                
            } else if (mode === 'guided') {
                response.content = `
                    <p>Ottimo inizio! Mi piace come hai iniziato a scrivere.</p>
                    <div class="writing-guidance">
                        <p>Per rendere il tuo testo ancora più interessante, prova a:</p>
                        <ul>
                            <li>🎨 Aggiungere più dettagli descrittivi</li>
                            <li>🔗 Collegare le idee con parole di transizione</li>
                            <li>💭 Esprimere le tue emozioni riguardo al tema</li>
                        </ul>
                    </div>
                    <div class="next-prompt">
                        <p>Continua scrivendo... cosa è successo dopo?</p>
                    </div>
                `;
                
            } else {
                const analysis = this.analyzeLanguageText(message);
                response.content = `
                    <p>Bel lavoro! Ho notato che il tuo stile di scrittura è ${analysis.style}.</p>
                    <div class="text-analysis-feedback">
                        <div class="strength">
                            <strong>💪 Punti di forza:</strong>
                            <ul>${analysis.strengths.map(s => `<li>${s}</li>`).join('')}</ul>
                        </div>
                        <div class="vocabulary-enhancement">
                            <strong>📚 Parole che potresti imparare:</strong>
                            ${this.generateVocabularyEnhancement(message)}
                        </div>
                    </div>
                `;
                
                response.workspaceUpdate = {
                    type: 'text_analysis',
                    analysis: analysis
                };
            }
            
            return response;
        }
        
        analyzeMathInput(input) {
            // Simple pattern recognition for math problems
            if (/\d+\s*[+\-×÷]\s*\d+\s*=\s*\d+/.test(input)) {
                return {
                    type: 'equation',
                    equation: input.match(/\d+\s*[+\-×÷]\s*\d+\s*=\s*\d+/)[0]
                };
            } else if (/cosa è|cos'è|spiegami|come si/.test(input.toLowerCase())) {
                return {
                    type: 'concept_question',
                    concept: this.extractMathConcept(input)
                };
            } else {
                return {
                    type: 'general_help',
                    topic: 'mathematics'
                };
            }
        }
        
        generateStepByStepSolution(equation) {
            // Mock step-by-step solution
            return `
                <div class="solution-step">
                    <div class="step-number">1</div>
                    <div class="step-content">
                        <p>Iniziamo dall'equazione: <code>${equation}</code></p>
                        <p class="step-explanation">Identifichiamo cosa dobbiamo trovare.</p>
                    </div>
                </div>
                <div class="solution-step">
                    <div class="step-number">2</div>
                    <div class="step-content">
                        <p>Isoliamo la variabile spostandola da un lato</p>
                        <p class="step-explanation">Ricorda: quello che fai da una parte, devi farlo anche dall'altra!</p>
                    </div>
                </div>
                <div class="solution-step">
                    <div class="step-number">3</div>
                    <div class="step-content">
                        <p>Calcoliamo il risultato finale</p>
                        <p class="step-explanation">Verifichiamo sempre sostituendo il valore trovato!</p>
                    </div>
                </div>
            `;
        }
        
        generateConceptExplanation(concept) {
            const explanations = {
                'frazioni': `
                    <p>Le frazioni rappresentano parti di un intero! 🍕</p>
                    <div class="visual-example">
                        <p>Immagina una pizza divisa in 4 fette. Se ne mangi 1, hai mangiato 1/4 della pizza!</p>
                        <div class="fraction-visual">🍕 = 4/4 → 🍕🍕🍕 = 3/4 (dopo averne mangiata una)</div>
                    </div>
                `,
                'moltiplicazioni': `
                    <p>La moltiplicazione è un modo veloce di fare addizioni ripetute! ⚡</p>
                    <div class="visual-example">
                        <p>3 × 4 significa: 3 + 3 + 3 + 3 = 12</p>
                        <div class="multiplication-visual">🟦🟦🟦 + 🟦🟦🟦 + 🟦🟦🟦 + 🟦🟦🟦 = 12 quadrati</div>
                    </div>
                `,
                'default': `
                    <p>Questo è un concetto importante in matematica!</p>
                    <p>Fammi sapere se vuoi approfondire qualche aspetto specifico.</p>
                `
            };
            
            return explanations[concept] || explanations['default'];
        }
        
        analyzeTextForCorrections(text) {
            // Mock text analysis for corrections
            return {
                spelling: [
                    { error: 'quore', correction: 'cuore', position: 10 },
                    { error: 'perche', correction: 'perché', position: 45 }
                ],
                grammar: [
                    { error: 'Gli studenti sono andati a casa loro', correction: 'Gli studenti sono andati a casa', explanation: 'Pronome ridondante' }
                ],
                style: [
                    { suggestion: 'Varia la lunghezza delle frasi', reason: 'Migliora il ritmo del testo' }
                ]
            };
        }
        
        formatCorrectionResults(corrections) {
            let html = '';
            
            if (corrections.spelling.length > 0) {
                html += '<div class="correction-category spelling"><h6>✏️ Ortografia</h6><ul>';
                corrections.spelling.forEach(item => {
                    html += `<li><span class="error">${item.error}</span> → <span class="correction">${item.correction}</span></li>`;
                });
                html += '</ul></div>';
            }
            
            if (corrections.grammar.length > 0) {
                html += '<div class="correction-category grammar"><h6>📝 Grammatica</h6><ul>';
                corrections.grammar.forEach(item => {
                    html += `<li><span class="error">${item.error}</span><br><span class="correction">${item.correction}</span><br><em>${item.explanation}</em></li>`;
                });
                html += '</ul></div>';
            }
            
            return html || '<p class="no-errors">✅ Ottimo! Non ho trovato errori evidenti!</p>';
        }
        
        generateVocabularyEnhancement(text) {
            const suggestions = [
                { word: 'bello', alternatives: ['magnifico', 'splendido', 'incantevole'], context: 'Più espressivo' },
                { word: 'dire', alternatives: ['affermare', 'sostenere', 'dichiarare'], context: 'Più formale' }
            ];
            
            return suggestions.map(s => `
                <div class="vocab-suggestion">
                    <span class="original">"${s.word}"</span> → 
                    ${s.alternatives.map(alt => `<span class="alternative">${alt}</span>`).join(', ')}
                    <em>(${s.context})</em>
                </div>
            `).join('');
        }
        
        showTypingIndicator() {
            const chatMessages = $('#chat-messages');
            chatMessages.append(`
                <div class="message tutor-message typing-indicator">
                    <div class="message-avatar">${this.getTutorPersonality().avatar}</div>
                    <div class="message-content">
                        <div class="typing-dots">
                            <span></span><span></span><span></span>
                        </div>
                    </div>
                </div>
            `);
            chatMessages.scrollTop(chatMessages[0].scrollHeight);
        }
        
        hideTypingIndicator() {
            $('.typing-indicator').remove();
        }
        
        clearInput() {
            $('.input-mode.active textarea, .input-mode.active input').val('');
            $('#equation-input').text('');
        }
        
        switchInputMode(mode) {
            $('.mode-btn').removeClass('active');
            $(`.mode-btn[data-mode="${mode}"]`).addClass('active');
            
            $('.input-mode').removeClass('active');
            $(`.input-mode[data-mode="${mode}"]`).addClass('active');
        }
        
        insertMathSymbol(symbol) {
            const equationInput = $('#equation-input');
            const currentText = equationInput.text();
            equationInput.text(currentText + symbol);
            equationInput.focus();
        }
        
        analyzeInputRealTime(text) {
            if (text.length > 10 && text.length % 20 === 0) {
                this.showRealTimeSuggestions(text);
            }
        }
        
        showRealTimeSuggestions(text) {
            const suggestions = $('#ai-suggestions');
            
            if (this.subject === 'math') {
                suggestions.html(`
                    <div class="real-time-suggestion">
                        💡 Suggerimento: Prova a disegnare il problema per visualizzarlo meglio!
                    </div>
                `).show();
            } else {
                suggestions.html(`
                    <div class="real-time-suggestion">
                        📚 Suggerimento: Hai usato la parola "bello" 3 volte. Prova con "magnifico" o "splendido"!
                    </div>
                `).show();
            }
            
            setTimeout(() => suggestions.fadeOut(), 5000);
        }
        
        updateStudentProgress(input, response) {
            this.studentProfile.progressHistory.push({
                timestamp: new Date(),
                input: input,
                subject: this.subject,
                level: this.level,
                engagement: this.calculateEngagement(input, response)
            });
            
            this.saveStudentProfile();
            this.updateProgressDisplay();
        }
        
        calculateEngagement(input, response) {
            // Simple engagement calculation
            const inputLength = input.length;
            const hasQuestions = input.includes('?');
            const usesAdvancedWords = input.split(' ').length > 10;
            
            return Math.min(100, inputLength / 2 + (hasQuestions ? 20 : 0) + (usesAdvancedWords ? 30 : 0));
        }
        
        updateProgressDisplay() {
            const progressOverview = $('#progress-overview');
            const totalSessions = this.studentProfile.progressHistory.length;
            const avgEngagement = totalSessions > 0 ? 
                this.studentProfile.progressHistory.reduce((sum, session) => sum + session.engagement, 0) / totalSessions : 0;
            
            progressOverview.html(`
                <div class="progress-stats">
                    <div class="stat-card">
                        <div class="stat-number">${totalSessions}</div>
                        <div class="stat-label">Sessioni Completate</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number">${Math.round(avgEngagement)}%</div>
                        <div class="stat-label">Coinvolgimento Medio</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number">${this.studentProfile.currentStreak}</div>
                        <div class="stat-label">Giorni Consecutivi</div>
                    </div>
                </div>
                <div class="progress-chart">
                    <h5>📈 Progressi nell'Ultima Settimana</h5>
                    <div class="chart-placeholder">Grafico dei progressi (da implementare)</div>
                </div>
            `);
        }
        
        loadStudentProfile() {
            const saved = localStorage.getItem(`ai_tutor_profile_${this.subject}`);
            if (saved) {
                this.studentProfile = { ...this.studentProfile, ...JSON.parse(saved) };
            }
        }
        
        saveStudentProfile() {
            localStorage.setItem(`ai_tutor_profile_${this.subject}`, JSON.stringify(this.studentProfile));
        }
        
        startTutorSession() {
            // Initialize session with personalized greeting
            this.updateProgressDisplay();
            this.showContextualHelp();
        }
        
        showContextualHelp() {
            const hints = $('#contextual-hints');
            hints.html(`
                <div class="help-section">
                    <h5>🎯 Suggerimenti per Oggi</h5>
                    <ul class="help-list">
                        <li>💬 Fai domande specifiche per ricevere aiuto migliore</li>
                        <li>🎨 Usa il mode disegno per problemi di geometria</li>
                        <li>🔊 Prova l'input vocale se preferisci parlare</li>
                        <li>📸 Fotografa problemi dai libri per aiuto immediato</li>
                    </ul>
                </div>
            `);
        }
        
        showNotification(message, type = 'info') {
            const notification = $(`
                <div class="tutor-notification ${type}">
                    ${message}
                </div>
            `);
            
            this.container.append(notification);
            
            setTimeout(() => {
                notification.fadeOut(() => notification.remove());
            }, 3000);
        }
    }
    
    // Initialize AI Tutor System
    $(document).ready(function() {
        // Math Tutor
        $('.math-game[data-game-type="ai-tutor"]').each(function() {
            const level = $(this).data('level') || 1;
            new AITutorSystem($(this), 'math', level);
        });
        
        // Language Tutor
        $('.spelling-game[data-game-type="ai-tutor"]').each(function() {
            const level = $(this).data('level') || 1;
            new AITutorSystem($(this), 'language', level);
        });
    });
    
})(jQuery);