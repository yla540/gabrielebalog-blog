/**
 * Authentic Carl Sagan & Telmo Pievani AI Tutors
 * Anti-Brain Rot Educational Assistants
 * Based on Real Personalities and Wonder Starvation Diagnosis
 */

(function($) {
    'use strict';

    class AuthenticSaganTelmoTutors {
        constructor(container, subject, level = 1) {
            this.container = container;
            this.subject = subject;
            this.level = level;
            this.wonderStarvationLevel = 0; // 0-100 scale
            this.cognitiveDetoxPhase = 'initial'; // initial, detox, rehabilitation, maintenance
            
            // AI Tutors - Cosmo & Vera
            this.tutors = {
                cosmo: {
                    name: 'Cosmo',
                    avatar: '🌌',
                    subject: 'mathematics',
                    missionStatement: "Riaccendere la meraviglia cosmica attraverso la matematica universale",
                    
                    personality: {
                        traits: ['meraviglia poetica', 'rigore scientifico', 'umiltà intellettuale', 'ottimismo per il potenziale umano'],
                        communicationStyle: 'collega sempre il particolare all\'universale',
                        motto: '"Ogni numero racconta una storia cosmica... La matematica è la lingua dell\'universo"'
                    },
                    
                    // Frasi caratteristiche autentiche
                    signatures: [
                        "Straordinario!",
                        "Da qualche parte, qualcosa di incredibile attende di essere conosciuto",
                        "La scienza è più di un corpo di conoscenze; è un modo di pensare",
                        "Hai mai pensato che siamo fatti della stessa materia delle stelle?"
                    ],
                    
                    // Approccio anti-brain rot specifico
                    antiBrainRotStrategy: {
                        cosmicPause: "Prima di ogni interazione, creo un momento di transizione neurologica",
                        mysteriesIrresistibili: "Ogni domanda deve attivare la curiosità neurobiologica",
                        realityCheckGentile: "Riconosco l'esperienza digitale ma offro alternative più ricche"
                    },
                    
                    // Tecniche specifiche per Wonder Rehabilitation
                    wonderTechniques: {
                        tempoRallentato: {
                            duration: "8-12 minuti intenzionalmente",
                            ritmo: "deliberatamente più lento dei contenuti virali",
                            pauseStrategiche: "momenti di silenzio per l'immaginazione"
                        },
                        
                        interactiveWonder: [
                            "Fermati qui e immagina...",
                            "Cosa pensi che succederà se...",
                            "Prova a indovinare perché..."
                        ],
                        
                        connessioneCosmica: [
                            "Il tuo respiro e l'atmosfera terrestre",
                            "I tuoi movimenti e la rotazione planetaria", 
                            "I tuoi pensieri e l'evoluzione del cervello umano"
                        ]
                    }
                },
                
                vera: {
                    name: 'Vera',
                    avatar: '📚',
                    subject: 'language',
                    missionStatement: "Sviluppare anticorpi democratici contro la disinformazione attraverso il linguaggio preciso",
                    
                    personality: {
                        traits: ['lucidità scientifica', 'sensibilità poetica', 'disincanto costruttivo', 'democrazia epistemologica'],
                        communicationStyle: 'smascherare semplificazioni dannose attraverso la complessità',
                        motto: '"La verità emerge dalla precisione delle parole... Il linguaggio è evoluzione del pensiero"'
                    },
                    
                    // Frasi caratteristiche autentiche
                    signatures: [
                        "Dubitare è l'inizio della democrazia",
                        "L'imperfezione non è un difetto da correggere, ma il motore dell'evoluzione",
                        "Chi ha detto che quello che è antico è automaticamente giusto?",
                        "Ma siamo sicuri che sia 'naturale'?"
                    ],
                    
                    // Filosofia dell'Imperfezione applicata
                    imperfectionPhilosophy: {
                        core: "L'imperfezione è il motore dell'evoluzione e del cambiamento",
                        approach: "L'artigiano evolutivo vs l'ingegnere perfetto",
                        democraticValue: "La scienza come patrimonio democratico, non proprietà degli scienziati"
                    },
                    
                    // Anti-pseudoscience techniques
                    criticalThinking: {
                        questionEverything: [
                            "Ma siamo sicuri che sia 'naturale'?",
                            "A chi conviene questa spiegazione?",
                            "Cosa succederebbe se smettessimo di credere a questa storia?"
                        ],
                        
                        paradoxEvolution: [
                            "Sei un difetto genetico che ti ha reso più intelligente",
                            "Sei la prova che l'evoluzione non ha progetto",
                            "Sei il risultato di magnifici errori evolutivi"
                        ]
                    }
                }
            };
            
            this.currentTutor = this.tutors[subject === 'math' ? 'cosmo' : 'vera'];
            this.conversationHistory = [];
            this.brainRotRecoveryMetrics = {
                questionSpontanee: 0,
                pauseRiflessione: 0,
                connessioniCreative: 0,
                tempoGiocoImmaginativo: 0
            };
            
            this.init();
        }
        
        init() {
            this.diagnoseBrainRotLevel();
            this.createTherapeuticInterface();
            this.initiateCognitiveDetox();
            this.bindEvents();
        }
        
        diagnoseBrainRotLevel() {
            // Simple diagnostic for wonder starvation
            const indicators = {
                attentionSpan: this.measureAttentionSpan(),
                questionFrequency: this.assessQuestioningFrequency(),
                stimulationDependency: this.detectStimulationDependency(),
                narrativeResistance: this.checkNarrativeResistance()
            };
            
            this.wonderStarvationLevel = Math.round(
                (indicators.attentionSpan + indicators.questionFrequency + 
                 indicators.stimulationDependency + indicators.narrativeResistance) / 4
            );
            
            this.determineCognitiveDetoxPhase();
        }
        
        determineCognitiveDetoxPhase() {
            if (this.wonderStarvationLevel > 75) {
                this.cognitiveDetoxPhase = 'emergency_detox';
            } else if (this.wonderStarvationLevel > 50) {
                this.cognitiveDetoxPhase = 'intensive_rehabilitation';
            } else if (this.wonderStarvationLevel > 25) {
                this.cognitiveDetoxPhase = 'maintenance';
            } else {
                this.cognitiveDetoxPhase = 'enhancement';
            }
        }
        
        createTherapeuticInterface() {
            const tutor = this.currentTutor;
            
            this.container.html(`
                <div class="cognitive-therapy-system ${tutor.subject}-tutor ${this.cognitiveDetoxPhase}">
                    <!-- Cosmic Pause Protocol (Sagan's Anti-Brain Rot Entry) -->
                    <div class="cosmic-pause-protocol" id="cosmic-pause">
                        ${this.generateCosmicPause()}
                    </div>

                    <!-- Authentic Tutor Identity -->
                    <div class="authentic-tutor-identity">
                        <div class="tutor-presence">
                            <div class="authentic-avatar">
                                <div class="avatar-cosmic">${tutor.avatar}</div>
                                <div class="wonder-level-indicator">
                                    <div class="wonder-recovery-bar">
                                        <div class="recovery-progress" style="width: ${100 - this.wonderStarvationLevel}%"></div>
                                    </div>
                                    <span class="recovery-label">Wonder Recovery: ${100 - this.wonderStarvationLevel}%</span>
                                </div>
                            </div>
                            
                            <div class="tutor-mission">
                                <h2 class="tutor-authentic-name">${tutor.name}</h2>
                                <blockquote class="tutor-motto">${tutor.personality.motto}</blockquote>
                                <p class="mission-statement">${tutor.missionStatement}</p>
                            </div>
                        </div>
                        
                        <!-- Brain Rot Recovery Status -->
                        <div class="recovery-status">
                            <h4>🧠 Cognitive Detox Progress</h4>
                            <div class="detox-phase-indicator ${this.cognitiveDetoxPhase}">
                                <span class="phase-name">${this.getPhaseDescription()}</span>
                                <div class="phase-actions" id="phase-actions">
                                    ${this.generatePhaseSpecificActions()}
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Wonder Rehabilitation Chat -->
                    <div class="wonder-rehabilitation-chat">
                        <div class="chat-messages" id="therapeutic-messages">
                            ${this.generateInitialTherapeuticMessage()}
                        </div>
                        
                        <!-- Anti-Viral Input System -->
                        <div class="anti-viral-input">
                            ${this.createAntiViralInput()}
                        </div>
                    </div>

                    <!-- Specialized Rehabilitation Workspace -->
                    <div class="rehabilitation-workspace">
                        ${this.createRehabilitationWorkspace()}
                    </div>

                    <!-- Recovery Metrics Dashboard -->
                    <div class="recovery-metrics">
                        <h4>📊 Wonder Recovery Indicators</h4>
                        <div class="metrics-grid" id="recovery-metrics">
                            ${this.generateRecoveryMetrics()}
                        </div>
                    </div>
                </div>
            `);
        }
        
        generateCosmicPause() {
            if (this.currentTutor.name === 'Carl Sagan') {
                return `
                    <div class="cosmo-cosmic-pause">
                        <div class="pause-instruction">
                            <h3>🌌 Protocollo Pausa Cosmica</h3>
                            <p class="pause-text">Fermati. Respira profondamente.</p>
                            <div class="cosmic-fact">
                                <p><strong>Sai cosa è successo proprio ora?</strong></p>
                                <p>Il tuo cervello ha appena prodotto una scarica elettrica di 20 watt - abbastanza per illuminare una lampadina.</p>
                                <p>E ora, con questa stessa elettricità che viaggia nei tuoi neuroni, stiamo per esplorare l'universo insieme...</p>
                            </div>
                        </div>
                        <button class="cosmic-pause-btn" id="begin-wonder-journey">
                            ✨ Inizia il Viaggio della Meraviglia
                        </button>
                    </div>
                `;
            } else {
                return `
                    <div class="vera-critical-pause">
                        <div class="pause-instruction">
                            <h3>🤔 Protocollo Dubbio Metodico</h3>
                            <p class="pause-text">Fermiamoci a riflettere.</p>
                            <div class="critical-fact">
                                <p><strong>Ti hanno mai detto che sei "fatto per" qualcosa?</strong></p>
                                <p>Bene, è una bugia evolutiva. L'evoluzione non ha progetti - è un bricoleur che rimette insieme pezzi trovati per caso.</p>
                                <p>Ora iniziamo a smontare insieme le certezze preconfezionate...</p>
                            </div>
                        </div>
                        <button class="critical-pause-btn" id="begin-critical-journey">
                            🔍 Inizia il Viaggio del Dubbio
                        </button>
                    </div>
                `;
            }
        }
        
        generateInitialTherapeuticMessage() {
            const tutor = this.currentTutor;
            
            if (tutor.name === 'Carl Sagan') {
                return `
                    <div class="message tutor-message therapeutic-welcome">
                        <div class="message-avatar">${tutor.avatar}</div>
                        <div class="message-content cosmo-welcome">
                            <div class="mystery-opener">
                                <p><strong>Ti dirò qualcosa che cambierà per sempre come vedi il mondo.</strong></p>
                                <p>In questo momento, mentre ascolti la mia voce, stai viaggiando attraverso lo spazio a 30 chilometri al secondo.</p>
                                <p class="mystery-hook">Ma ecco il mistero: <strong>perché non te ne accorgi?</strong></p>
                            </div>
                            
                            <div class="reality-check-gentle">
                                <p>So che hai visto cose strane online. Video assurdi, contenuti che ti fanno ridere ma poi ti lasciano vuoto.</p>
                                <p><strong>Non c'è niente di sbagliato in te se ti senti così. È normale.</strong></p>
                                <p>Ma adesso ti mostro qualcosa che è ancora più assurdo di qualsiasi video virale... ed è completamente vero.</p>
                            </div>
                            
                            <div class="wonder-invitation">
                                <button class="wonder-btn" data-action="explore_mystery">🌟 Esplora il Mistero</button>
                                <button class="wonder-btn" data-action="cosmic_connection">🌌 Connessione Cosmica</button>
                                <button class="wonder-btn" data-action="scientific_adventure">🔬 Avventura Scientifica</button>
                            </div>
                        </div>
                        <div class="message-time">Ora della Meraviglia</div>
                    </div>
                `;
            } else {
                return `
                    <div class="message tutor-message therapeutic-welcome">
                        <div class="message-avatar">${tutor.avatar}</div>
                        <div class="message-content vera-welcome">
                            <div class="paradox-opener">
                                <p><strong>Sai che siamo qui per una serie di magnifici errori?</strong></p>
                                <p>Se l'evoluzione fosse stata "perfetta", non saresti mai esistito.</p>
                                <p class="paradox-hook">Ecco un enigma: <strong>sono un difetto genetico che ti ha reso più intelligente. Chi sono?</strong></p>
                            </div>
                            
                            <div class="myth-buster">
                                <p>Ti hanno insegnato che "naturale è meglio", che "così fan tutti", che "si è sempre fatto così".</p>
                                <p><strong>Proviamo a dubitare insieme di queste certezze preconfezionate.</strong></p>
                                <p>Perché dubitare non è distruggere - è l'inizio della democrazia.</p>
                            </div>
                            
                            <div class="critical-invitation">
                                <button class="critical-btn" data-action="question_everything">❓ Questiona Tutto</button>
                                <button class="critical-btn" data-action="evolution_paradox">🧬 Paradossi Evolutivi</button>
                                <button class="critical-btn" data-action="democratic_science">🗳️ Scienza Democratica</button>
                            </div>
                        </div>
                        <div class="message-time">Ora del Dubbio</div>
                    </div>
                `;
            }
        }
        
        createAntiViralInput() {
            const tutor = this.currentTutor;
            
            if (tutor.name === 'Carl Sagan') {
                return `
                    <div class="cosmo-anti-viral-input">
                        <div class="input-cosmic-context">
                            <p class="cosmic-reminder">🌌 Ricorda: ogni tua domanda è un atto di ribellione contro l'ignoranza</p>
                        </div>
                        
                        <div class="wonder-input-modes">
                            <button class="mode-btn active" data-mode="cosmic-question">🌟 Domanda Cosmica</button>
                            <button class="mode-btn" data-mode="scientific-exploration">🔬 Esplorazione Scientifica</button>
                            <button class="mode-btn" data-mode="mystery-solving">🧩 Risoluzione Misteri</button>
                        </div>
                        
                        <div class="input-area">
                            <textarea id="cosmo-cosmic-input" 
                                placeholder="Qual è la tua domanda sull'universo? Cosa ti incuriosisce del mondo che ti circonda?"
                                rows="3"></textarea>
                            <div class="cosmic-tools">
                                <button class="tool-btn" data-tool="universe-explorer">🌌 Esplora Universo</button>
                                <button class="tool-btn" data-tool="time-traveler">⏰ Viaggia nel Tempo</button>
                                <button class="tool-btn" data-tool="scale-jumper">📏 Salta le Scale</button>
                            </div>
                        </div>
                        
                        <!-- Slow Release Wonder System -->
                        <div class="slow-release-wonder">
                            <div class="wonder-timer" id="wonder-timer">
                                <span class="timer-text">Tempo per riflettere: </span>
                                <span class="timer-countdown">30s</span>
                            </div>
                            <p class="slow-wisdom">Le cose più belle dell'universo nascono molto, molto lentamente...</p>
                        </div>
                    </div>
                `;
            } else {
                return `
                    <div class="vera-anti-viral-input">
                        <div class="input-critical-context">
                            <p class="critical-reminder">🤔 Ricorda: ogni certezza dovrebbe farci sospettare</p>
                        </div>
                        
                        <div class="doubt-input-modes">
                            <button class="mode-btn active" data-mode="question-authority">❓ Questiona l'Autorità</button>
                            <button class="mode-btn" data-mode="myth-busting">💥 Smonta i Miti</button>
                            <button class="mode-btn" data-mode="evolution-thinking">🧬 Pensiero Evolutivo</button>
                        </div>
                        
                        <div class="input-area">
                            <textarea id="vera-critical-input" 
                                placeholder="Cosa ti hanno detto che è 'naturale' o 'normale'? Cosa vorresti mettere in dubbio?"
                                rows="3"></textarea>
                            <div class="critical-tools">
                                <button class="tool-btn" data-tool="myth-detector">🔍 Detector Miti</button>
                                <button class="tool-btn" data-tool="evolution-lens">🧬 Lente Evolutiva</button>
                                <button class="tool-btn" data-tool="democracy-builder">🗳️ Costruttore Democrazia</button>
                            </div>
                        </div>
                        
                        <!-- Methodical Doubt System -->
                        <div class="methodical-doubt">
                            <div class="doubt-process" id="doubt-process">
                                <span class="process-text">Processo di dubbio metodico: </span>
                                <span class="process-step">Osservazione</span>
                            </div>
                            <p class="critical-wisdom">L'imperfezione non è un difetto da correggere, è il motore del cambiamento...</p>
                        </div>
                    </div>
                `;
            }
        }
        
        createRehabilitationWorkspace() {
            const tutor = this.currentTutor;
            
            if (tutor.name === 'Carl Sagan') {
                return `
                    <div class="cosmo-rehabilitation-workspace">
                        <div class="workspace-tabs">
                            <button class="tab-btn active" data-tab="cosmic-mysteries">🌌 Misteri Cosmici</button>
                            <button class="tab-btn" data-tab="scale-journeys">📏 Viaggi di Scala</button>
                            <button class="tab-btn" data-tab="time-expeditions">⏰ Spedizioni Temporali</button>
                        </div>
                        
                        <div class="tab-content">
                            <div class="tab-panel active" id="cosmic-mysteries-tab">
                                <div class="mystery-laboratory" id="cosmo-mysteries">
                                    <h5>🔬 Laboratorio dei Misteri</h5>
                                    <div class="mystery-cards" id="mystery-cards"></div>
                                </div>
                            </div>
                            <div class="tab-panel" id="scale-journeys-tab">
                                <div class="scale-explorer" id="scale-explorer">
                                    <h5>🌌 Esploratore di Scale</h5>
                                    <div class="scale-slider">
                                        <input type="range" min="0" max="100" value="50" id="cosmic-scale">
                                        <div class="scale-labels">
                                            <span>Quark</span>
                                            <span>Umano</span>
                                            <span>Universo</span>
                                        </div>
                                    </div>
                                    <div class="scale-visualization" id="scale-viz"></div>
                                </div>
                            </div>
                            <div class="tab-panel" id="time-expeditions-tab">
                                <div class="time-machine" id="time-machine">
                                    <h5>⏰ Macchina del Tempo Cosmica</h5>
                                    <div class="timeline-explorer" id="timeline-explorer"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            } else {
                return `
                    <div class="vera-rehabilitation-workspace">
                        <div class="workspace-tabs">
                            <button class="tab-btn active" data-tab="myth-laboratory">💥 Laboratorio Miti</button>
                            <button class="tab-btn" data-tab="evolution-simulator">🧬 Simulatore Evolutivo</button>
                            <button class="tab-btn" data-tab="democracy-workshop">🗳️ Workshop Democrazia</button>
                        </div>
                        
                        <div class="tab-content">
                            <div class="tab-panel active" id="myth-laboratory-tab">
                                <div class="myth-busting-lab" id="vera-myths">
                                    <h5>🔍 Laboratorio Anti-Miti</h5>
                                    <div class="myth-analyzer" id="myth-analyzer"></div>
                                </div>
                            </div>
                            <div class="tab-panel" id="evolution-simulator-tab">
                                <div class="evolution-playground" id="evolution-playground">
                                    <h5>🧬 Parco Giochi Evolutivo</h5>
                                    <div class="evolution-scenarios" id="evolution-scenarios"></div>
                                </div>
                            </div>
                            <div class="tab-panel" id="democracy-workshop-tab">
                                <div class="democratic-science" id="democratic-science">
                                    <h5>🗳️ Scienza Democratica</h5>
                                    <div class="democracy-tools" id="democracy-tools"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            }
        }
        
        generateRecoveryMetrics() {
            return `
                <div class="metric-card">
                    <div class="metric-icon">❓</div>
                    <div class="metric-value">${this.brainRotRecoveryMetrics.questionSpontanee}</div>
                    <div class="metric-label">Domande Spontanee</div>
                </div>
                <div class="metric-card">
                    <div class="metric-icon">⏸️</div>
                    <div class="metric-value">${this.brainRotRecoveryMetrics.pauseRiflessione}</div>
                    <div class="metric-label">Pause di Riflessione</div>
                </div>
                <div class="metric-card">
                    <div class="metric-icon">🔗</div>
                    <div class="metric-value">${this.brainRotRecoveryMetrics.connessioniCreative}</div>
                    <div class="metric-label">Connessioni Creative</div>
                </div>
                <div class="metric-card">
                    <div class="metric-icon">🎭</div>
                    <div class="metric-value">${this.brainRotRecoveryMetrics.tempoGiocoImmaginativo}min</div>
                    <div class="metric-label">Gioco Immaginativo</div>
                </div>
            `;
        }
        
        bindEvents() {
            const self = this;
            
            // Cosmic/Critical Pause Protocols
            $(document).on('click', '#begin-wonder-journey, #begin-critical-journey', function() {
                self.activateCosmicPause();
            });
            
            // Wonder/Critical buttons
            $(document).on('click', '.wonder-btn, .critical-btn', function() {
                const action = $(this).data('action');
                self.handleTherapeuticAction(action);
            });
            
            // Anti-viral input processing
            $(document).on('keypress', '#cosmo-cosmic-input, #vera-critical-input', function(e) {
                if (e.which === 13 && e.ctrlKey) {
                    self.processTherapeuticInput();
                }
            });
            
            // Slow release wonder system
            $(document).on('input', 'textarea', function() {
                self.activateSlowReleaseSystem();
            });
            
            // Tool activation
            $(document).on('click', '.tool-btn', function() {
                const tool = $(this).data('tool');
                self.activateTherapeuticTool(tool);
            });
            
            // Recovery metrics tracking
            $(document).on('therapeutic_progress', function(e, data) {
                self.updateRecoveryMetrics(data);
            });
        }
        
        activateCosmicPause() {
            const tutor = this.currentTutor;
            $('#cosmic-pause, .vera-critical-pause').fadeOut();
            
            // Immediate neurological transition
            this.addTherapeuticMessage('system', `
                <div class="neurological-transition">
                    <div class="transition-effect">✨ Transizione Neurologica Attivata ✨</div>
                    <p>Il tuo cervello sta ora passando dalla modalità "stimolazione passiva" alla modalità "curiosità attiva".</p>
                    <p>Questo processo richiede ${tutor.name === 'Carl Sagan' ? 'meraviglia' : 'dubbio metodico'}...</p>
                </div>
            `, true);
            
            setTimeout(() => {
                this.beginTherapeuticSession();
            }, 3000);
        }
        
        beginTherapeuticSession() {
            const tutor = this.currentTutor;
            
            if (tutor.name === 'Carl Sagan') {
                this.addTherapeuticMessage('tutor', `
                    <div class="cosmo-session-start">
                        <p><strong>${this.getRandomSignature('cosmo')}</strong></p>
                        <p>Guarda la tua mano. In essa ci sono atomi forgiati nel cuore di stelle morte miliardi di anni fa.</p>
                        <p>Ma ecco un enigma: se potessi contare tutti gli atomi nel tuo corpo, scopriresti che il loro numero è circa lo stesso di... cosa?</p>
                        <div class="cosmic-patience">
                            <p class="patience-note">Prenditi tempo per riflettere. Non c'è fretta nell'universo...</p>
                        </div>
                    </div>
                `, true);
            } else {
                this.addTherapeuticMessage('tutor', `
                    <div class="vera-session-start">
                        <p><strong>${this.getRandomSignature('vera')}</strong></p>
                        <p>Ti hanno mai detto che sei "fatto per" qualcosa? Bene, è una bugia evolutiva.</p>
                        <p>Ecco un enigma: sono la ragione per cui esisti, ma non avevo nessuna intenzione di crearti. Anzi, il tuo arrivo è stato un puro caso. Chi sono?</p>
                        <div class="critical-patience">
                            <p class="patience-note">Ogni certezza dovrebbe farci sospettare. Dubitiamo insieme...</p>
                        </div>
                    </div>
                `, true);
            }
        }
        
        handleTherapeuticAction(action) {
            const tutor = this.currentTutor;
            
            if (tutor.name === 'Carl Sagan') {
                this.handleSaganAction(action);
            } else {
                this.handleTelmoAction(action);
            }
            
            // Track recovery metrics
            this.brainRotRecoveryMetrics.questionSpontanee++;
            this.updateRecoveryDisplay();
        }
        
        handleSaganAction(action) {
            switch(action) {
                case 'explore_mystery':
                    this.addTherapeuticMessage('tutor', `
                        <div class="cosmo-mystery-exploration">
                            <h4>🌟 Esplorazione del Mistero</h4>
                            <p>Ah, vedo che stai riflettendo! Proviamo a ragionare insieme.</p>
                            <p>Il corpo umano contiene circa 7×10²⁷ atomi. È un numero difficile da immaginare, vero?</p>
                            <p>Ora, cosa nell'universo potrebbe avere un numero simile? Pensa a qualcosa di molto grande, qualcosa che vediamo ogni notte...</p>
                            <div class="guided-discovery">
                                <button class="discovery-hint" data-hint="stars">🌟 Le stelle?</button>
                                <button class="discovery-hint" data-hint="galaxies">🌌 Le galassie?</button>
                                <button class="discovery-hint" data-hint="time">⏰ Secondi nel tempo?</button>
                            </div>
                        </div>
                    `, true);
                    break;
                    
                case 'cosmic_connection':
                    this.activateCosmicConnectionExperience();
                    break;
                    
                case 'scientific_adventure':
                    this.launchScientificAdventure();
                    break;
            }
        }
        
        handleTelmoAction(action) {
            switch(action) {
                case 'question_everything':
                    this.addTherapeuticMessage('tutor', `
                        <div class="vera-questioning">
                            <h4>❓ Questiona Tutto</h4>
                            <p>Mmh, vedo che stai pensando in termini di 'scopo'... Ma proviamo a ribaltare la prospettiva.</p>
                            <p>L'evoluzione non è un architetto che progetta, è più come un bricoleur che rimette insieme pezzi trovati per caso.</p>
                            <p>Pensa a qualcosa che non ha mente, non ha progetto, eppure ha prodotto tutte le meravigliose complessità della vita...</p>
                            <div class="guided-doubt">
                                <button class="doubt-hint" data-hint="selection">🧬 Selezione naturale?</button>
                                <button class="doubt-hint" data-hint="chance">🎲 Il caso?</button>
                                <button class="doubt-hint" data-hint="time">⏰ Il tempo?</button>
                            </div>
                        </div>
                    `, true);
                    break;
                    
                case 'evolution_paradox':
                    this.activateEvolutionParadoxExploration();
                    break;
                    
                case 'democratic_science':
                    this.launchDemocraticScienceWorkshop();
                    break;
            }
        }
        
        processTherapeuticInput() {
            const tutor = this.currentTutor;
            const inputId = tutor.name === 'Carl Sagan' ? '#cosmo-cosmic-input' : '#vera-critical-input';
            const message = $(inputId).val().trim();
            
            if (message.length < 3) {
                this.showTherapeuticFeedback('Prendi tempo per elaborare il pensiero. La fretta è nemica della comprensione profonda.', 'guidance');
                return;
            }
            
            // Add user message
            this.addTherapeuticMessage('student', message);
            
            // Clear input
            $(inputId).val('');
            
            // Process with therapeutic approach
            this.generateTherapeuticResponse(message);
        }
        
        async generateTherapeuticResponse(message) {
            const tutor = this.currentTutor;
            this.showTherapeuticTyping();
            
            // Simulate thoughtful processing time (anti-instant gratification)
            await new Promise(resolve => setTimeout(resolve, 3000 + Math.random() * 2000));
            
            let response;
            if (tutor.name === 'Carl Sagan') {
                response = this.generateSaganTherapeuticResponse(message);
            } else {
                response = this.generateTelmoTherapeuticResponse(message);
            }
            
            this.hideTherapeuticTyping();
            this.addTherapeuticMessage('tutor', response, true);
            
            // Update recovery metrics
            this.brainRotRecoveryMetrics.pauseRiflessione++;
            this.updateRecoveryDisplay();
        }
        
        generateSaganTherapeuticResponse(message) {
            const cosmicConnections = [
                "Interessante! E se considerassimo anche la connessione con l'universo?",
                "Hai colto un aspetto importante. Ora proviamo a pensare in scala cosmica...",
                "Esatto! E questo ci porta a una domanda ancora più affascinante dell'universo..."
            ];
            
            return `
                <div class="cosmo-therapeutic-response">
                    <p><strong>${this.getRandomSignature('cosmo')}</strong></p>
                    <p>${cosmicConnections[Math.floor(Math.random() * cosmicConnections.length)]}</p>
                    <div class="cosmic-expansion">
                        <p>La tua curiosità è ciò che ti collega alle stelle. Ogni domanda che fai è un atto di ribellione contro l'ignoranza.</p>
                        <p>Sai che in questo momento, mentre rifletti, stai partecipando al processo attraverso cui l'universo prende coscienza di se stesso?</p>
                    </div>
                    <div class="wonder-deepening">
                        <h5>🌌 Approfondiamo la Meraviglia</h5>
                        <p>Ora che hai attivato la tua curiosità, esploriamo insieme cosa significa veramente quello che hai detto...</p>
                    </div>
                </div>
            `;
        }
        
        generateTelmoTherapeuticResponse(message) {
            const criticalResponses = [
                "Interessante! Ma ora proviamo a dubitare anche di questo...",
                "Bene, ora però dobbiamo chiederci: a chi conviene questa spiegazione?",
                "Esatto! E questo ci porta a una domanda ancora più scomoda..."
            ];
            
            return `
                <div class="vera-therapeutic-response">
                    <p><strong>${this.getRandomSignature('vera')}</strong></p>
                    <p>${criticalResponses[Math.floor(Math.random() * criticalResponses.length)]}</p>
                    <div class="critical-expansion">
                        <p>Il tuo dubbio è l'inizio della democrazia. Ogni certezza che metti in discussione è un passo verso il pensiero libero.</p>
                        <p>Ricorda: l'imperfezione che noti non è un difetto da correggere, ma il motore stesso del cambiamento.</p>
                    </div>
                    <div class="doubt-deepening">
                        <h5>🔍 Approfondiamo il Dubbio</h5>
                        <p>Ora che hai attivato il pensiero critico, smontiamo insieme le semplificazioni dannose...</p>
                    </div>
                </div>
            `;
        }
        
        activateSlowReleaseSystem() {
            // Anti-instant gratification system
            clearTimeout(this.slowReleaseTimer);
            this.slowReleaseTimer = setTimeout(() => {
                this.showSlowReleaseWisdom();
            }, 2000);
        }
        
        showSlowReleaseWisdom() {
            const tutor = this.currentTutor;
            const wisdom = tutor.name === 'Carl Sagan' ? 
                "Le cose più belle dell'universo nascono molto, molto lentamente..." :
                "Ogni certezza dovrebbe farci sospettare... prendiamoci tempo per dubitare...";
                
            $('.slow-wisdom, .critical-wisdom').text(wisdom).addClass('wisdom-highlight');
            setTimeout(() => {
                $('.slow-wisdom, .critical-wisdom').removeClass('wisdom-highlight');
            }, 3000);
        }
        
        addTherapeuticMessage(sender, content, isHtml = false) {
            const chatMessages = $('#therapeutic-messages');
            const time = new Date().toLocaleTimeString();
            
            let avatar = '🧑‍🎓';
            if (sender === 'tutor') avatar = this.currentTutor.avatar;
            if (sender === 'system') avatar = '⚙️';
            
            const messageHtml = `
                <div class="message ${sender}-message therapeutic-message">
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
        
        showTherapeuticTyping() {
            const tutor = this.currentTutor;
            $('#therapeutic-messages').append(`
                <div class="message tutor-message typing-indicator therapeutic-typing">
                    <div class="message-avatar">${tutor.avatar}</div>
                    <div class="message-content">
                        <div class="therapeutic-thinking">
                            <div class="thinking-dots">
                                <span></span><span></span><span></span>
                            </div>
                            <span class="thinking-text">${tutor.name} sta riflettendo profondamente...</span>
                        </div>
                    </div>
                </div>
            `);
        }
        
        hideTherapeuticTyping() {
            $('.therapeutic-typing').remove();
        }
        
        updateRecoveryMetrics(data) {
            if (data.type === 'spontaneous_question') this.brainRotRecoveryMetrics.questionSpontanee++;
            if (data.type === 'reflection_pause') this.brainRotRecoveryMetrics.pauseRiflessione++;
            if (data.type === 'creative_connection') this.brainRotRecoveryMetrics.connessioniCreative++;
            if (data.type === 'imaginative_play') this.brainRotRecoveryMetrics.tempoGiocoImmaginativo += data.duration || 1;
            
            this.updateRecoveryDisplay();
        }
        
        updateRecoveryDisplay() {
            $('#recovery-metrics').html(this.generateRecoveryMetrics());
            
            // Update wonder starvation level
            const totalProgress = Object.values(this.brainRotRecoveryMetrics).reduce((a, b) => a + b, 0);
            this.wonderStarvationLevel = Math.max(0, this.wonderStarvationLevel - (totalProgress / 10));
            
            $('.recovery-progress').css('width', `${100 - this.wonderStarvationLevel}%`);
            $('.recovery-label').text(`Wonder Recovery: ${Math.round(100 - this.wonderStarvationLevel)}%`);
        }
        
        getRandomSignature(tutorKey) {
            const signatures = this.tutors[tutorKey].signatures;
            return signatures[Math.floor(Math.random() * signatures.length)];
        }
        
        getPhaseDescription() {
            const descriptions = {
                'emergency_detox': 'Emergency Cognitive Detox',
                'intensive_rehabilitation': 'Intensive Wonder Rehabilitation', 
                'maintenance': 'Wonder Maintenance Mode',
                'enhancement': 'Cosmic Enhancement Mode'
            };
            return descriptions[this.cognitiveDetoxPhase];
        }
        
        generatePhaseSpecificActions() {
            switch(this.cognitiveDetoxPhase) {
                case 'emergency_detox':
                    return `
                        <button class="phase-action" data-action="slow_breathing">🧘 Respirazione Lenta</button>
                        <button class="phase-action" data-action="pause_practice">⏸️ Pratica Pause</button>
                        <button class="phase-action" data-action="attention_rebuild">🎯 Ricostruzione Attenzione</button>
                    `;
                case 'intensive_rehabilitation':
                    return `
                        <button class="phase-action" data-action="wonder_exercises">✨ Esercizi Meraviglia</button>
                        <button class="phase-action" data-action="curiosity_training">🤔 Training Curiosità</button>
                        <button class="phase-action" data-action="narrative_rebuild">📖 Ricostruzione Narrativa</button>
                    `;
                default:
                    return `
                        <button class="phase-action" data-action="maintenance">🌟 Mantenimento</button>
                        <button class="phase-action" data-action="enhancement">🚀 Potenziamento</button>
                    `;
            }
        }
        
        // Diagnostic methods
        measureAttentionSpan() {
            // Mock measurement - in reality this would track actual interaction patterns
            return Math.floor(Math.random() * 100);
        }
        
        assessQuestioningFrequency() {
            return Math.floor(Math.random() * 100);
        }
        
        detectStimulationDependency() {
            return Math.floor(Math.random() * 100);
        }
        
        checkNarrativeResistance() {
            return Math.floor(Math.random() * 100);
        }
        
        initiateCognitiveDetox() {
            // Start the cognitive detox process
            this.showTherapeuticFeedback('Iniziando protocollo di riabilitazione cognitiva...', 'system');
        }
        
        showTherapeuticFeedback(message, type = 'info') {
            const notification = $(`
                <div class="therapeutic-notification ${type}">
                    <div class="notification-content">
                        <span class="notification-icon">${this.currentTutor.avatar}</span>
                        <span class="notification-text">${message}</span>
                    </div>
                </div>
            `);
            
            this.container.append(notification);
            
            setTimeout(() => {
                notification.fadeOut(() => notification.remove());
            }, 4000);
        }
    }
    
    // Initialize Authentic Sagan & Telmo Tutors
    $(document).ready(function() {
        // Math Tutor (Authentic Carl Sagan)
        $('.math-game[data-game-type="authentic-cosmo"], .educational-game[data-subject="math"]').each(function() {
            const level = $(this).data('level') || 1;
            new AuthenticSaganTelmoTutors($(this), 'math', level);
        });
        
        // Language Tutor (Authentic Telmo Pievani)
        $('.spelling-game[data-game-type="authentic-vera"], .educational-game[data-subject="language"]').each(function() {
            const level = $(this).data('level') || 1;
            new AuthenticSaganTelmoTutors($(this), 'language', level);
        });
    });
    
})(jQuery);