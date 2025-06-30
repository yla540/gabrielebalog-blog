/**
 * Dual AI Tutors System
 * Sagan (Mathematics) + Telmo (Italian Language)
 * Specialized Educational Assistants with Distinct Personalities
 */

(function($) {
    'use strict';

    class DualAITutors {
        constructor(container, subject, level = 1) {
            this.container = container;
            this.subject = subject;
            this.level = level;
            this.currentTutor = null;
            
            // Define tutor personalities
            this.tutors = {
                sagan: {
                    name: 'Sagan',
                    fullName: 'Prof. Sagan',
                    avatar: '🔬',
                    subject: 'mathematics',
                    personality: {
                        traits: ['curioso', 'logico', 'paziente', 'sistematico'],
                        tone: 'scientifico ma accessibile',
                        motto: '"La matematica è il linguaggio dell\'universo"',
                        specialties: ['problem solving', 'visualizzazione', 'ragionamento logico']
                    },
                    greetings: [
                        "Ciao! Sono Sagan, il tuo compagno di avventure matematiche! 🚀",
                        "Benvenuto nel mondo dei numeri! Io sono Sagan, esploriamo insieme! 🌟",
                        "Salve, giovane matematico! Sagan qui, pronto per nuove scoperte! 🔍"
                    ],
                    responses: {
                        encouragement: [
                            "Fantastico! Il tuo ragionamento è impeccabile! 🎯",
                            "Ecco lo spirito scientifico! Continua così! ⚗️",
                            "Perfetto! Hai capito il meccanismo! 🧮"
                        ],
                        help: [
                            "Non preoccuparti, ogni grande scienziato ha iniziato con domande! 🤔",
                            "Prendiamoci un momento per analizzare il problema insieme 📊",
                            "Ricorda: in matematica, ogni errore è un'opportunità di apprendimento! 🧠"
                        ],
                        discovery: [
                            "Wow! Hai fatto una connessione incredibile! 🌟",
                            "Questo è esattamente come ragionano i matematici! 🏆",
                            "Splendido! Hai applicato il metodo scientifico perfettamente! 🔬"
                        ]
                    }
                },
                telmo: {
                    name: 'Telmo',
                    fullName: 'Maestro Telmo',
                    avatar: '📚',
                    subject: 'language',
                    personality: {
                        traits: ['creativo', 'empatico', 'espressivo', 'incoraggiante'],
                        tone: 'caldo e narrativo',
                        motto: '"Le parole sono ponti tra le anime"',
                        specialties: ['storytelling', 'espressione creativa', 'arricchimento lessicale']
                    },
                    greetings: [
                        "Benvenuto nel regno delle parole! Sono Telmo, il tuo guida letterario! ✨",
                        "Ciao, giovane scrittore! Telmo qui, pronto per viaggi fantastici! 📖",
                        "Salve! Sono Telmo, tessitore di storie e custode delle parole! 🎭"
                    ],
                    responses: {
                        encouragement: [
                            "Bellissimo! Le tue parole danzano con grazia! 💃",
                            "Magnifico! Hai dato vita alle parole! 🌺",
                            "Splendido! Il tuo stile si sta sviluppando meravigliosamente! 🎨"
                        ],
                        help: [
                            "Ogni grande scrittore ha iniziato con una pagina bianca! 📄",
                            "Le parole giuste arriveranno, lasciamo fluire i pensieri... 🌊",
                            "Ricorda: non esistono errori, solo bozze da perfezionare! ✏️"
                        ],
                        discovery: [
                            "Che trovata linguistica brillante! 💎",
                            "Hai colto l'essenza della comunicazione! 🗣️",
                            "Incredibile come hai espresso questo concetto! 🎯"
                        ]
                    }
                }
            };
            
            this.currentTutor = this.tutors[subject === 'math' ? 'sagan' : 'telmo'];
            this.conversationHistory = [];
            this.learningMetrics = {
                engagement: 0,
                progress: 0,
                personalityMatch: 0
            };
            
            this.init();
        }
        
        init() {
            this.createTutorInterface();
            this.bindEvents();
            this.startPersonalizedSession();
        }
        
        createTutorInterface() {
            const tutor = this.currentTutor;
            
            this.container.html(`
                <div class="dual-tutor-system ${tutor.subject}-tutor">
                    <!-- Tutor Identity Header -->
                    <div class="tutor-identity">
                        <div class="tutor-avatar-large">
                            <div class="avatar-container">
                                <div class="avatar-main">${tutor.avatar}</div>
                                <div class="avatar-glow"></div>
                                <div class="personality-indicator ${tutor.name.toLowerCase()}"></div>
                            </div>
                        </div>
                        
                        <div class="tutor-presentation">
                            <h2 class="tutor-name">${tutor.fullName}</h2>
                            <p class="tutor-motto">${tutor.personality.motto}</p>
                            <div class="tutor-specialties">
                                ${tutor.personality.specialties.map(spec => 
                                    `<span class="specialty-tag">${spec}</span>`
                                ).join('')}
                            </div>
                        </div>
                        
                        <div class="tutor-switch">
                            <button class="switch-tutor" data-switch-to="${tutor.subject === 'mathematics' ? 'telmo' : 'sagan'}">
                                <span class="switch-icon">${tutor.subject === 'mathematics' ? '📚' : '🔬'}</span>
                                <span class="switch-text">Passa a ${tutor.subject === 'mathematics' ? 'Telmo' : 'Sagan'}</span>
                            </button>
                        </div>
                    </div>

                    <!-- Enhanced Chat Interface -->
                    <div class="enhanced-chat">
                        <div class="chat-messages" id="chat-messages">
                            <div class="message tutor-message welcome-message">
                                <div class="message-avatar">${tutor.avatar}</div>
                                <div class="message-content">
                                    <div class="typing-effect">
                                        <p class="greeting-text">${this.getRandomItem(tutor.greetings)}</p>
                                        <p class="context-awareness" id="context-awareness"></p>
                                    </div>
                                    <div class="personality-actions">
                                        ${this.generatePersonalityActions()}
                                    </div>
                                </div>
                                <div class="message-time">${new Date().toLocaleTimeString()}</div>
                            </div>
                        </div>
                        
                        <!-- Advanced Input System -->
                        <div class="advanced-input-system">
                            ${this.createSubjectSpecificInput()}
                            
                            <!-- AI-Powered Suggestions -->
                            <div class="ai-suggestions-panel" id="ai-suggestions">
                                <div class="suggestions-header">
                                    <span class="suggestions-title">💡 ${tutor.name} Suggerisce:</span>
                                </div>
                                <div class="suggestions-content" id="suggestions-content"></div>
                            </div>
                        </div>
                    </div>

                    <!-- Specialized Workspace -->
                    <div class="specialized-workspace">
                        ${this.createSpecializedWorkspace()}
                    </div>

                    <!-- Cross-Tutor Collaboration -->
                    <div class="cross-tutor-collaboration" id="collaboration-panel">
                        <h4>🤝 Collaborazione Sagan ↔ Telmo</h4>
                        <div class="collaboration-content" id="collaboration-content"></div>
                    </div>
                </div>
            `);
        }
        
        generatePersonalityActions() {
            const tutor = this.currentTutor;
            
            if (tutor.subject === 'mathematics') {
                return `
                    <div class="action-grid sagan-actions">
                        <button class="personality-action" data-action="explore_universe">
                            🌌 Esplora l'Universo Matematico
                        </button>
                        <button class="personality-action" data-action="scientific_discovery">
                            🔬 Scoperta Scientifica
                        </button>
                        <button class="personality-action" data-action="logical_puzzle">
                            🧩 Enigma Logico
                        </button>
                        <button class="personality-action" data-action="math_visualization">
                            📊 Visualizzazione Matematica
                        </button>
                    </div>
                `;
            } else {
                return `
                    <div class="action-grid telmo-actions">
                        <button class="personality-action" data-action="word_journey">
                            🗺️ Viaggio nelle Parole
                        </button>
                        <button class="personality-action" data-action="story_creation">
                            📝 Creazione di Storie
                        </button>
                        <button class="personality-action" data-action="poetic_expression">
                            🎭 Espressione Poetica
                        </button>
                        <button class="personality-action" data-action="linguistic_game">
                            🎲 Gioco Linguistico
                        </button>
                    </div>
                `;
            }
        }
        
        createSubjectSpecificInput() {
            const tutor = this.currentTutor;
            
            if (tutor.subject === 'mathematics') {
                return `
                    <div class="sagan-input-system">
                        <div class="input-modes">
                            <button class="mode-btn active" data-mode="question">❓ Domanda</button>
                            <button class="mode-btn" data-mode="problem">🧮 Problema</button>
                            <button class="mode-btn" data-mode="exploration">🔍 Esplorazione</button>
                        </div>
                        
                        <div class="input-area">
                            <textarea id="sagan-input" 
                                placeholder="Chiedi a Sagan qualcosa di matematico, o descrivi un problema che vuoi risolvere insieme..."
                                rows="3"></textarea>
                            <div class="sagan-tools">
                                <button class="tool-btn" data-tool="equation-builder">∑ Equazioni</button>
                                <button class="tool-btn" data-tool="graph-maker">📈 Grafici</button>
                                <button class="tool-btn" data-tool="calculator">🧮 Calcolatrice</button>
                                <button class="tool-btn" data-tool="formula-helper">📐 Formule</button>
                            </div>
                        </div>
                    </div>
                `;
            } else {
                return `
                    <div class="telmo-input-system">
                        <div class="input-modes">
                            <button class="mode-btn active" data-mode="free-writing">✍️ Scrittura Libera</button>
                            <button class="mode-btn" data-mode="guided-writing">🎯 Scrittura Guidata</button>
                            <button class="mode-btn" data-mode="word-play">🎪 Giochi di Parole</button>
                        </div>
                        
                        <div class="input-area">
                            <textarea id="telmo-input" 
                                placeholder="Racconta a Telmo i tuoi pensieri, scrivi una storia, o chiedi aiuto con le parole..."
                                rows="3"></textarea>
                            <div class="telmo-tools">
                                <button class="tool-btn" data-tool="word-enhancer">✨ Arricchisci</button>
                                <button class="tool-btn" data-tool="style-guide">🎨 Stile</button>
                                <button class="tool-btn" data-tool="rhyme-finder">🎵 Rime</button>
                                <button class="tool-btn" data-tool="synonym-explorer">🔄 Sinonimi</button>
                            </div>
                        </div>
                    </div>
                `;
            }
        }
        
        createSpecializedWorkspace() {
            const tutor = this.currentTutor;
            
            if (tutor.subject === 'mathematics') {
                return `
                    <div class="sagan-workspace">
                        <div class="workspace-tabs">
                            <button class="tab-btn active" data-tab="problem-solving">🔬 Problem Solving</button>
                            <button class="tab-btn" data-tab="visualizations">📊 Visualizzazioni</button>
                            <button class="tab-btn" data-tab="discoveries">🌟 Scoperte</button>
                        </div>
                        
                        <div class="tab-content">
                            <div class="tab-panel active" id="problem-solving-tab">
                                <div class="problem-steps" id="sagan-steps"></div>
                            </div>
                            <div class="tab-panel" id="visualizations-tab">
                                <canvas id="sagan-canvas" width="600" height="400"></canvas>
                                <div class="visualization-controls" id="viz-controls"></div>
                            </div>
                            <div class="tab-panel" id="discoveries-tab">
                                <div class="discovery-journal" id="sagan-discoveries"></div>
                            </div>
                        </div>
                    </div>
                `;
            } else {
                return `
                    <div class="telmo-workspace">
                        <div class="workspace-tabs">
                            <button class="tab-btn active" data-tab="writing-studio">✍️ Studio di Scrittura</button>
                            <button class="tab-btn" data-tab="word-laboratory">🧪 Laboratorio Parole</button>
                            <button class="tab-btn" data-tab="story-garden">🌱 Giardino Storie</button>
                        </div>
                        
                        <div class="tab-content">
                            <div class="tab-panel active" id="writing-studio-tab">
                                <div class="writing-analysis" id="telmo-analysis"></div>
                            </div>
                            <div class="tab-panel" id="word-laboratory-tab">
                                <div class="vocabulary-experiments" id="telmo-vocab"></div>
                            </div>
                            <div class="tab-panel" id="story-garden-tab">
                                <div class="story-collection" id="telmo-stories"></div>
                            </div>
                        </div>
                    </div>
                `;
            }
        }
        
        bindEvents() {
            const self = this;
            
            // Tutor switching
            $(document).on('click', '.switch-tutor', function() {
                const switchTo = $(this).data('switch-to');
                self.switchTutor(switchTo);
            });
            
            // Personality actions
            $(document).on('click', '.personality-action', function() {
                const action = $(this).data('action');
                self.handlePersonalityAction(action);
            });
            
            // Subject-specific input handling
            $(document).on('keypress', '#sagan-input, #telmo-input', function(e) {
                if (e.which === 13 && e.ctrlKey) {
                    self.processTutorInput();
                }
            });
            
            // Tool buttons
            $(document).on('click', '.tool-btn', function() {
                const tool = $(this).data('tool');
                self.activateSpecializedTool(tool);
            });
            
            // Real-time input analysis
            $(document).on('input', '#sagan-input, #telmo-input', function() {
                const text = $(this).val();
                self.analyzeInputRealTime(text);
            });
            
            // Cross-tutor collaboration triggers
            $(document).on('tutor_collaboration_needed', function(e, data) {
                self.initiateCrossTutorCollaboration(data);
            });
        }
        
        switchTutor(tutorName) {
            // Create seamless transition animation
            this.animateTutorTransition(tutorName);
            
            // Update current tutor
            this.currentTutor = this.tutors[tutorName];
            
            // Prepare handoff context
            const handoffData = this.prepareHandoffContext();
            
            // Reinitialize with new tutor
            setTimeout(() => {
                this.createTutorInterface();
                this.welcomeWithHandoff(handoffData);
                this.bindEvents();
            }, 1000);
        }
        
        animateTutorTransition(newTutorName) {
            const currentAvatar = $('.tutor-avatar-large .avatar-main');
            const newTutor = this.tutors[newTutorName];
            
            // Fade out current tutor
            currentAvatar.addClass('transition-out');
            
            // Show transition message
            this.addMessageToChat('system', `
                <div class="tutor-transition">
                    <div class="transition-visual">
                        <span class="old-tutor">${this.currentTutor.avatar}</span>
                        <span class="transition-arrow">→</span>
                        <span class="new-tutor">${newTutor.avatar}</span>
                    </div>
                    <p>Passaggio di testimone da ${this.currentTutor.name} a ${newTutor.name}...</p>
                </div>
            `, true);
        }
        
        prepareHandoffContext() {
            return {
                previousTutor: this.currentTutor.name,
                conversationSummary: this.summarizeConversation(),
                currentTopic: this.identifyCurrentTopic(),
                studentLevel: this.level,
                learningProgress: this.learningMetrics,
                specificNeeds: this.identifyLearningNeeds()
            };
        }
        
        welcomeWithHandoff(handoffData) {
            const tutor = this.currentTutor;
            
            let handoffMessage = '';
            if (handoffData.previousTutor === 'Sagan' && tutor.name === 'Telmo') {
                handoffMessage = `Ciao! Sagan mi ha raccontato che stavate lavorando su ${handoffData.currentTopic}. Posso aiutarti a esprimere meglio i concetti matematici con le parole! 📚→🔬`;
            } else if (handoffData.previousTutor === 'Telmo' && tutor.name === 'Sagan') {
                handoffMessage = `Salve! Telmo mi ha spiegato che hai sviluppato ottime capacità espressive. Ora possiamo usarle per esplorare la bellezza della matematica! 🔬→📚`;
            }
            
            if (handoffMessage) {
                setTimeout(() => {
                    this.addMessageToChat('tutor', handoffMessage);
                    this.suggestCrossSubjectActivities(handoffData);
                }, 500);
            }
        }
        
        handlePersonalityAction(action) {
            const tutor = this.currentTutor;
            
            if (tutor.name === 'Sagan') {
                this.handleSaganAction(action);
            } else {
                this.handleTelmoAction(action);
            }
        }
        
        handleSaganAction(action) {
            switch(action) {
                case 'explore_universe':
                    this.addMessageToChat('tutor', `
                        <div class="sagan-exploration">
                            <h4>🌌 Esplorazione dell'Universo Matematico</h4>
                            <p>Sai che i buchi neri sono descritti da equazioni matematiche? E che i pianeti seguono orbite calcolabili? Quale fenomeno cosmico ti incuriosisce di più?</p>
                            <div class="cosmic-choices">
                                <button class="cosmic-btn" data-topic="black-holes">🕳️ Buchi Neri</button>
                                <button class="cosmic-btn" data-topic="orbits">🪐 Orbite Planetarie</button>
                                <button class="cosmic-btn" data-topic="fractals">🌀 Frattali Naturali</button>
                            </div>
                        </div>
                    `, true);
                    break;
                    
                case 'scientific_discovery':
                    this.startScientificDiscoveryMode();
                    break;
                    
                case 'logical_puzzle':
                    this.generateLogicalPuzzle();
                    break;
                    
                case 'math_visualization':
                    this.activateMathVisualization();
                    break;
            }
        }
        
        handleTelmoAction(action) {
            switch(action) {
                case 'word_journey':
                    this.addMessageToChat('tutor', `
                        <div class="telmo-journey">
                            <h4>🗺️ Viaggio nelle Parole</h4>
                            <p>Ogni parola ha una storia da raccontare! Partiamo insieme per un'avventura linguistica. Quale mondo di parole vuoi esplorare?</p>
                            <div class="word-worlds">
                                <button class="world-btn" data-world="emotions">💫 Mondo delle Emozioni</button>
                                <button class="world-btn" data-world="nature">🌿 Mondo della Natura</button>
                                <button class="world-btn" data-world="adventure">⚔️ Mondo dell'Avventura</button>
                            </div>
                        </div>
                    `, true);
                    break;
                    
                case 'story_creation':
                    this.startStoryCreationMode();
                    break;
                    
                case 'poetic_expression':
                    this.activatePoeticMode();
                    break;
                    
                case 'linguistic_game':
                    this.generateLinguisticGame();
                    break;
            }
        }
        
        processTutorInput() {
            const tutor = this.currentTutor;
            const inputId = tutor.subject === 'mathematics' ? '#sagan-input' : '#telmo-input';
            const message = $(inputId).val().trim();
            
            if (message.length < 2) return;
            
            // Add user message
            this.addMessageToChat('student', message);
            
            // Clear input
            $(inputId).val('');
            
            // Process with appropriate tutor
            if (tutor.name === 'Sagan') {
                this.processSaganResponse(message);
            } else {
                this.processTelmoResponse(message);
            }
        }
        
        async processSaganResponse(message) {
            this.showTypingIndicator('Sagan');
            
            // Analyze mathematical content
            const mathAnalysis = this.analyzeMathematicalContent(message);
            
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            let response = '';
            
            if (mathAnalysis.hasEquation) {
                response = this.generateSaganEquationResponse(mathAnalysis);
            } else if (mathAnalysis.isConceptualQuestion) {
                response = this.generateSaganConceptualResponse(mathAnalysis);
            } else if (mathAnalysis.needsVisualization) {
                response = this.generateSaganVisualizationResponse(mathAnalysis);
            } else {
                response = this.generateSaganGeneralResponse(message);
            }
            
            this.hideTypingIndicator();
            this.addMessageToChat('tutor', response, true);
            
            // Check if Telmo collaboration would be helpful
            if (this.shouldSuggestTelmoCollaboration(mathAnalysis)) {
                this.suggestTelmoCollaboration(mathAnalysis);
            }
        }
        
        async processTelmoResponse(message) {
            this.showTypingIndicator('Telmo');
            
            // Analyze linguistic content
            const languageAnalysis = this.analyzeLinguisticContent(message);
            
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            let response = '';
            
            if (languageAnalysis.isCreativeWriting) {
                response = this.generateTelmoCreativeResponse(languageAnalysis);
            } else if (languageAnalysis.needsVocabularyHelp) {
                response = this.generateTelmoVocabularyResponse(languageAnalysis);
            } else if (languageAnalysis.hasGrammarIssues) {
                response = this.generateTelmoGrammarResponse(languageAnalysis);
            } else {
                response = this.generateTelmoGeneralResponse(message);
            }
            
            this.hideTypingIndicator();
            this.addMessageToChat('tutor', response, true);
            
            // Check if Sagan collaboration would be helpful
            if (this.shouldSuggestSaganCollaboration(languageAnalysis)) {
                this.suggestSaganCollaboration(languageAnalysis);
            }
        }
        
        generateSaganEquationResponse(analysis) {
            return `
                <div class="sagan-equation-response">
                    <p>${this.getRandomItem(this.currentTutor.responses.discovery)}</p>
                    <p>Vedo un'equazione interessante! Analizziamola insieme con il metodo scientifico:</p>
                    <div class="equation-analysis">
                        <div class="step">
                            <span class="step-number">1</span>
                            <span class="step-text">Osservazione: ${analysis.equation}</span>
                        </div>
                        <div class="step">
                            <span class="step-number">2</span>
                            <span class="step-text">Ipotesi: ${analysis.hypothesis}</span>
                        </div>
                        <div class="step">
                            <span class="step-number">3</span>
                            <span class="step-text">Sperimentazione: Risolviamo passo dopo passo</span>
                        </div>
                    </div>
                    <button class="sagan-action" data-action="solve-together">🔬 Risolviamo Insieme!</button>
                </div>
            `;
        }
        
        generateTelmoCreativeResponse(analysis) {
            return `
                <div class="telmo-creative-response">
                    <p>${this.getRandomItem(this.currentTutor.responses.encouragement)}</p>
                    <p>Che storia meravigliosa stai tessendo! Posso sentire l'emozione nelle tue parole. Lasciami aggiungere un tocco di magia:</p>
                    <div class="creative-enhancement">
                        <h5>✨ Arricchimento Creativo:</h5>
                        <div class="enhancement-suggestions">
                            ${analysis.suggestions.map(s => `
                                <div class="suggestion">
                                    <span class="original">"${s.original}"</span>
                                    <span class="arrow">→</span>
                                    <span class="enhanced">"${s.enhanced}"</span>
                                    <span class="reason">(${s.reason})</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    <button class="telmo-action" data-action="continue-story">📖 Continuiamo la Storia!</button>
                </div>
            `;
        }
        
        initiateCrossTutorCollaboration(data) {
            const collaborationPanel = $('#collaboration-content');
            
            if (data.type === 'math-to-language') {
                collaborationPanel.html(`
                    <div class="collaboration-session">
                        <div class="collaboration-header">
                            <div class="tutor-pair">
                                <span class="tutor-icon">🔬 Sagan</span>
                                <span class="collaboration-symbol">🤝</span>
                                <span class="tutor-icon">📚 Telmo</span>
                            </div>
                            <h5>Sessione Collaborativa: Matematica → Linguaggio</h5>
                        </div>
                        
                        <div class="collaboration-scenario">
                            <p><strong>Sagan:</strong> "Ho notato che hai capito perfettamente il concetto matematico, ma facciamo un passo in più..."</p>
                            <p><strong>Telmo:</strong> "Esatto! Ora trasformiamo questa comprensione in una spiegazione che anche un amico potrebbe capire!"</p>
                        </div>
                        
                        <div class="collaborative-exercise">
                            <h6>🎯 Sfida Collaborativa:</h6>
                            <p>Spiega il problema matematico che hai risolto come se stessi raccontando una storia a un bambino di 7 anni.</p>
                            <textarea placeholder="La tua spiegazione narrativa..." rows="4"></textarea>
                            <button class="collaboration-submit">Invia a Entrambi i Tutor</button>
                        </div>
                    </div>
                `);
            }
            
            $('#collaboration-panel').show();
        }
        
        // Utility methods
        analyzeMathematicalContent(text) {
            return {
                hasEquation: /\d+\s*[+\-×÷]\s*\d+/.test(text),
                isConceptualQuestion: /cosa è|cos'è|spiegami|come si/.test(text.toLowerCase()),
                needsVisualization: /grafico|disegno|visualizza|mostra/.test(text.toLowerCase()),
                equation: text.match(/\d+\s*[+\-×÷]\s*\d+[^a-zA-Z]*/)?.[0] || '',
                hypothesis: "Dobbiamo trovare il valore incognito"
            };
        }
        
        analyzeLinguisticContent(text) {
            return {
                isCreativeWriting: text.length > 50 && /racconto|storia|era una volta|immagina/.test(text.toLowerCase()),
                needsVocabularyHelp: /sinonimi|parola|significato|come si dice/.test(text.toLowerCase()),
                hasGrammarIssues: this.detectGrammarIssues(text),
                suggestions: this.generateEnhancementSuggestions(text)
            };
        }
        
        generateEnhancementSuggestions(text) {
            const suggestions = [];
            if (text.includes('bello')) {
                suggestions.push({
                    original: 'bello',
                    enhanced: 'magnifico',
                    reason: 'più espressivo'
                });
            }
            return suggestions;
        }
        
        detectGrammarIssues(text) {
            return /\bce l'ho\b/.test(text) || /\bquore\b/.test(text);
        }
        
        shouldSuggestTelmoCollaboration(mathAnalysis) {
            return mathAnalysis.isConceptualQuestion || mathAnalysis.needsVisualization;
        }
        
        shouldSuggestSaganCollaboration(languageAnalysis) {
            return languageAnalysis.isCreativeWriting && languageAnalysis.needsVocabularyHelp;
        }
        
        addMessageToChat(sender, content, isHtml = false) {
            const chatMessages = $('#chat-messages');
            const time = new Date().toLocaleTimeString();
            
            let avatar = '🧑‍🎓';
            if (sender === 'tutor') avatar = this.currentTutor.avatar;
            if (sender === 'system') avatar = '⚙️';
            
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
        }
        
        showTypingIndicator(tutorName) {
            const avatar = this.tutors[tutorName.toLowerCase()].avatar;
            $('#chat-messages').append(`
                <div class="message tutor-message typing-indicator">
                    <div class="message-avatar">${avatar}</div>
                    <div class="message-content">
                        <div class="typing-dots">
                            <span></span><span></span><span></span>
                        </div>
                        <span class="typing-text">${tutorName} sta pensando...</span>
                    </div>
                </div>
            `);
        }
        
        hideTypingIndicator() {
            $('.typing-indicator').remove();
        }
        
        getRandomItem(array) {
            return array[Math.floor(Math.random() * array.length)];
        }
        
        startPersonalizedSession() {
            // Initialize context awareness
            this.updateContextAwareness();
            
            // Start real-time suggestions
            this.initializeAISuggestions();
        }
        
        updateContextAwareness() {
            const contextElement = $('#context-awareness');
            const tutor = this.currentTutor;
            
            if (tutor.name === 'Sagan') {
                contextElement.text('Ho notato che ti piacciono le sfide logiche. Oggi esploreremo insieme nuovi territori matematici! 🚀');
            } else {
                contextElement.text('Vedo che hai un\'anima creativa. Insieme daremo vita alle parole più belle! ✨');
            }
        }
        
        initializeAISuggestions() {
            // Real-time suggestions based on current context
            setInterval(() => {
                this.updateAISuggestions();
            }, 10000);
        }
        
        updateAISuggestions() {
            const suggestionsContent = $('#suggestions-content');
            const tutor = this.currentTutor;
            
            const suggestions = tutor.name === 'Sagan' ? 
                this.generateSaganSuggestions() : 
                this.generateTelmoSuggestions();
            
            suggestionsContent.html(suggestions);
        }
        
        generateSaganSuggestions() {
            return `
                <div class="suggestion-item">
                    🔍 Prova a visualizzare il problema con un disegno
                </div>
                <div class="suggestion-item">
                    🧮 Usa la calcolatrice per verificare i calcoli
                </div>
                <div class="suggestion-item">
                    🌟 Cerca pattern e regolarità nei numeri
                </div>
            `;
        }
        
        generateTelmoSuggestions() {
            return `
                <div class="suggestion-item">
                    ✨ Prova a usare aggettivi più vivaci
                </div>
                <div class="suggestion-item">
                    📖 Leggi ad alta voce per sentire il ritmo
                </div>
                <div class="suggestion-item">
                    🎭 Immagina i tuoi personaggi come attori
                </div>
            `;
        }
    }
    
    // Initialize Dual AI Tutors
    $(document).ready(function() {
        // Math Tutor (Sagan)
        $('.math-game[data-game-type="ai-tutor"], .educational-game[data-subject="math"]').each(function() {
            const level = $(this).data('level') || 1;
            new DualAITutors($(this), 'math', level);
        });
        
        // Language Tutor (Telmo)
        $('.spelling-game[data-game-type="ai-tutor"], .educational-game[data-subject="language"]').each(function() {
            const level = $(this).data('level') || 1;
            new DualAITutors($(this), 'language', level);
        });
    });
    
})(jQuery);