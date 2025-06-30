/**
 * AI Personality Controls - TARS-Style Personality Adjustment System
 * Advanced personality sliders like Interstellar robot TARS
 */

(function() {
    'use strict';

    class AIPersonalityControls {
        constructor() {
            this.personalitySettings = {
                cosmo: {
                    humor: 75,              // 0-100: TARS-style humor setting
                    honesty: 90,            // 0-100: Brutally honest vs diplomatic
                    enthusiasm: 85,         // 0-100: Energy level in responses  
                    curiosity: 95,          // 0-100: Wonder and questioning
                    complexity: 60,         // 0-100: Simple vs complex explanations
                    creativity: 80,         // 0-100: Innovative vs traditional approaches
                    patience: 70,           // 0-100: Tolerance for mistakes
                    formality: 30,          // 0-100: Casual vs professional
                    vocabulary_level: 8,    // 3-15: Vocabulary complexity (age equivalent)
                    sentence_length: 6,     // 3-12: Average words per sentence
                    concept_scaffolding: 70 // 0-100: How much build-up for complex ideas
                },
                vera: {
                    humor: 45,              // More subtle, academic humor
                    honesty: 95,            // Very direct and truthful
                    enthusiasm: 60,         // Measured, controlled energy
                    curiosity: 85,          // Analytical questioning
                    complexity: 80,         // Prefers detailed explanations
                    creativity: 65,         // Methodical innovation
                    patience: 85,           // High tolerance, systematic
                    formality: 75,          // More professional approach
                    vocabulary_level: 10,   // 3-15: Vocabulary complexity (age equivalent)
                    sentence_length: 8,     // 3-12: Average words per sentence
                    concept_scaffolding: 85 // 0-100: How much build-up for complex ideas
                }
            };
            
            this.personalityEffects = {
                humor: {
                    description: "Livello di umorismo e battute nelle risposte",
                    examples: {
                        0: "Nessun umorismo, solo fatti",
                        25: "Occasionali osservazioni ironiche", 
                        50: "Bilanciato tra serio e scherzoso",
                        75: "Frequenti battute e analogie divertenti",
                        100: "Costantemente spiritoso e giocoso"
                    }
                },
                honesty: {
                    description: "Quanto diretto è l'AI nel feedback",
                    examples: {
                        0: "Sempre diplomatico, evita critiche",
                        25: "Feedback gentile con critiche velate",
                        50: "Bilanciato tra gentilezza e verità", 
                        75: "Diretto ma costruttivo",
                        100: "Brutalmente onesto come TARS"
                    }
                },
                enthusiasm: {
                    description: "Energia ed eccitazione nelle spiegazioni",
                    examples: {
                        0: "Monotono e piatto",
                        25: "Calmo e misurato",
                        50: "Energia normale",
                        75: "Entusiasta e coinvolgente", 
                        100: "Iper-energico ed euforico"
                    }
                },
                curiosity: {
                    description: "Tendenza a fare domande e esplorare",
                    examples: {
                        0: "Risponde solo a quello che chiedi",
                        25: "Occasionali domande di approfondimento",
                        50: "Bilanciato tra rispondere e domandare",
                        75: "Spesso curioso e investigativo",
                        100: "Costantemente fa domande stimolanti"
                    }
                },
                complexity: {
                    description: "Livello di dettaglio e profondità",
                    examples: {
                        0: "Spiegazioni elementari e semplici",
                        25: "Approccio base con alcuni dettagli",
                        50: "Livello intermedio appropriato",
                        75: "Spiegazioni dettagliate e approfondite",
                        100: "Massima complessità e profondità"
                    }
                },
                creativity: {
                    description: "Innovazione negli approcci e soluzioni",
                    examples: {
                        0: "Metodi tradizionali e collaudati",
                        25: "Principalmente classico con tocchi creativi",
                        50: "Mix di tradizionale e innovativo",
                        75: "Spesso creativo e originale",
                        100: "Sempre alla ricerca di approcci unici"
                    }
                },
                patience: {
                    description: "Tolleranza per errori e ripetizioni",
                    examples: {
                        0: "Impaziente, segnala subito errori",
                        25: "Poco tollerante ma educato",
                        50: "Normale pazienza pedagogica",
                        75: "Molto paziente e comprensivo",
                        100: "Infinitamente paziente come un santo"
                    }
                },
                formality: {
                    description: "Livello di formalità nel linguaggio",
                    examples: {
                        0: "Slang e linguaggio molto informale",
                        25: "Casual ma rispettoso",
                        50: "Registro medio, né troppo formale né informale",
                        75: "Linguaggio professionale",
                        100: "Estremamente formale e accademico"
                    }
                },
                vocabulary_level: {
                    description: "Complessità del vocabolario (età di riferimento)",
                    examples: {
                        3: "Parole semplicissime: casa, cane, bello, mangiare",
                        5: "Vocabolario base: animale, colore, numero, famiglia",
                        7: "Parole elementari: natura, scienza, esperimento, energia",
                        10: "Vocabolario intermedio: molecola, evoluzione, democrazia",
                        12: "Termini avanzati: ecosistema, biodiversità, neuroscienze",
                        15: "Linguaggio specialistico: epistemologia, fenomenologia"
                    }
                },
                sentence_length: {
                    description: "Lunghezza media delle frasi",
                    examples: {
                        3: "Frasi brevissime. Tre parole. Semplicità massima.",
                        5: "Frasi corte e dirette. Facili da seguire.",
                        7: "Frasi di media lunghezza con concetti chiari e collegati.",
                        9: "Frasi articolate che sviluppano idee con maggiore profondità espressiva.",
                        12: "Frasi complesse che intrecciano molteplici concetti, creando connessioni elaborate e sfumate."
                    }
                },
                concept_scaffolding: {
                    description: "Quanto l'AI costruisce gradualmente idee complesse",
                    examples: {
                        0: "Introduce concetti direttamente senza preparazione",
                        25: "Breve introduzione prima di concetti nuovi",
                        50: "Spiega prerequisiti essenziali prima di avanzare",
                        75: "Costruisce step-by-step dalle basi ai concetti avanzati",
                        100: "Scaffolding completo: analogie, esempi, verifiche di comprensione"
                    }
                }
            };
            
            this.init();
        }

        init() {
            this.loadSavedSettings();
            this.createPersonalityPanel();
        }

        loadSavedSettings() {
            const savedCosmo = localStorage.getItem('personality_settings_cosmo');
            const savedVera = localStorage.getItem('personality_settings_vera');
            
            if (savedCosmo) {
                this.personalitySettings.cosmo = { ...this.personalitySettings.cosmo, ...JSON.parse(savedCosmo) };
            }
            
            if (savedVera) {
                this.personalitySettings.vera = { ...this.personalitySettings.vera, ...JSON.parse(savedVera) };
            }
        }

        createPersonalityPanel() {
            // Create floating personality control panel
            const panel = document.createElement('div');
            panel.id = 'ai-personality-panel';
            panel.className = 'personality-control-panel hidden';
            
            panel.innerHTML = `
                <div class="panel-header">
                    <h3>🎛️ Controlli Personalità AI</h3>
                    <div class="panel-subtitle">Regola i tuoi AI come TARS di Interstellar</div>
                    <button class="panel-close">✕</button>
                </div>
                
                <div class="ai-selector">
                    <div class="ai-tabs">
                        <button class="ai-tab active" data-ai="cosmo">🌌 Cosmo</button>
                        <button class="ai-tab" data-ai="vera">📚 Vera</button>
                    </div>
                </div>
                
                <div class="personality-controls" id="personality-controls">
                    <!-- Controls will be populated by JavaScript -->
                </div>
                
                <div class="personality-presets">
                    <h4>📋 Preset Personalità</h4>
                    <div class="preset-buttons">
                        <button class="preset-btn" data-preset="tars">🤖 TARS Mode</button>
                        <button class="preset-btn" data-preset="case">🔧 CASE Mode</button>
                        <button class="preset-btn" data-preset="teacher">👨‍🏫 Insegnante</button>
                        <button class="preset-btn" data-preset="friend">👫 Amico</button>
                        <button class="preset-btn" data-preset="mentor">🧙‍♂️ Mentore</button>
                        <button class="preset-btn" data-preset="educator">👨‍🏫 Educatore</button>
                        <button class="preset-btn" data-preset="explorer">🌌 Esploratore</button>
                        <button class="preset-btn" data-preset="analyst">🐢 Analista</button>
                        <button class="preset-btn" data-preset="researcher">🧬 Ricercatore</button>
                        <button class="preset-btn" data-preset="guide">⭐ Guida</button>
                        <button class="preset-btn" data-preset="philosopher">🧠 Filosofo</button>
                        <button class="preset-btn" data-preset="scientist">🔬 Scienziato</button>
                    </div>
                </div>
                
                <div class="linguistic-presets">
                    <h4>🗣️ Preset Linguistici</h4>
                    <p class="preset-description">Adattamento specifico per livelli di sviluppo linguistico</p>
                    <div class="linguistic-preset-buttons">
                        <button class="preset-btn linguistic-preset" data-preset="bambino_5_anni">👶 5 anni</button>
                        <button class="preset-btn linguistic-preset" data-preset="bambino_7_anni">🧒 7 anni</button>
                        <button class="preset-btn linguistic-preset" data-preset="bambino_10_anni">👦 10 anni</button>
                        <button class="preset-btn linguistic-preset" data-preset="recupero_linguistico">🎯 Recupero</button>
                        <button class="preset-btn linguistic-preset" data-preset="sviluppo_avanzato">🚀 Avanzato</button>
                    </div>
                    <div class="linguistic-explanation">
                        <small>
                            💡 <strong>Recupero:</strong> Per allievi con bagaglio lessicale ridotto<br>
                            🎯 <strong>Avanzato:</strong> Per sviluppo linguistico accelerato
                        </small>
                    </div>
                </div>
                
                <div class="personality-test">
                    <h4>🧪 Test Personalità</h4>
                    <div class="test-input">
                        <input type="text" id="test-message" placeholder="Scrivi un messaggio di test...">
                        <button id="test-personality">🎬 Testa</button>
                    </div>
                    <div class="test-output" id="test-output">
                        <!-- Test responses will appear here -->
                    </div>
                </div>
                
                <div class="linguistic-analysis-demo">
                    <h4>🧠 Demo Analisi Linguistica</h4>
                    <p class="demo-description">Testa il sistema di rilevamento automatico del livello linguistico</p>
                    <div class="demo-samples">
                        <button class="demo-btn" data-sample="bambino_5">👶 Esempio 5 anni</button>
                        <button class="demo-btn" data-sample="bambino_10">👦 Esempio 10 anni</button>
                        <button class="demo-btn" data-sample="recupero">🎯 Esempio Recupero</button>
                        <button class="demo-btn" data-sample="avanzato">🚀 Esempio Avanzato</button>
                    </div>
                    <div class="demo-results" id="demo-results">
                        <!-- Demo results will appear here -->
                    </div>
                </div>
                
                <div class="panel-footer">
                    <button class="btn-reset">🔄 Reset Default</button>
                    <button class="btn-save">💾 Salva Impostazioni</button>
                </div>
            `;
            
            document.body.appendChild(panel);
            this.bindPanelEvents();
            this.populateControls('cosmo');
        }

        populateControls(aiType) {
            const container = document.getElementById('personality-controls');
            const settings = this.personalitySettings[aiType];
            
            container.innerHTML = '';
            
            Object.keys(settings).forEach(trait => {
                const value = settings[trait];
                const effect = this.personalityEffects[trait];
                
                const controlElement = document.createElement('div');
                controlElement.className = 'personality-control';
                controlElement.innerHTML = `
                    <div class="control-header">
                        <label>${this.capitalizeFirst(trait)}</label>
                        <span class="control-value" id="${trait}-value">${value}</span>
                    </div>
                    
                    <div class="control-slider-container">
                        <input type="range" 
                               class="personality-slider" 
                               id="${trait}-slider"
                               min="0" 
                               max="100" 
                               value="${value}"
                               data-trait="${trait}"
                               data-ai="${aiType}">
                        <div class="slider-track-labels">
                            <span>0</span>
                            <span>25</span>
                            <span>50</span>
                            <span>75</span>
                            <span>100</span>
                        </div>
                    </div>
                    
                    <div class="control-description">
                        <p><strong>Effetto:</strong> ${effect.description}</p>
                        <div class="example-text" id="${trait}-example">
                            ${this.getExampleForValue(trait, value)}
                        </div>
                    </div>
                    
                    <div class="control-presets">
                        <button class="trait-preset" data-value="0">Min</button>
                        <button class="trait-preset" data-value="25">Basso</button>
                        <button class="trait-preset" data-value="50">Medio</button>
                        <button class="trait-preset" data-value="75">Alto</button>
                        <button class="trait-preset" data-value="100">Max</button>
                    </div>
                `;
                
                container.appendChild(controlElement);
            });
            
            this.bindSliderEvents(aiType);
        }

        bindSliderEvents(aiType) {
            // Slider change events
            document.querySelectorAll('.personality-slider').forEach(slider => {
                slider.addEventListener('input', (e) => {
                    const trait = e.target.dataset.trait;
                    const value = parseInt(e.target.value);
                    const ai = e.target.dataset.ai;
                    
                    this.updatePersonalityTrait(ai, trait, value);
                });
            });
            
            // Preset buttons for individual traits
            document.querySelectorAll('.trait-preset').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const value = parseInt(e.target.dataset.value);
                    const control = e.target.closest('.personality-control');
                    const slider = control.querySelector('.personality-slider');
                    const trait = slider.dataset.trait;
                    const ai = slider.dataset.ai;
                    
                    slider.value = value;
                    this.updatePersonalityTrait(ai, trait, value);
                });
            });
        }

        bindPanelEvents() {
            // AI tab switching
            document.querySelectorAll('.ai-tab').forEach(tab => {
                tab.addEventListener('click', (e) => {
                    const aiType = e.target.dataset.ai;
                    
                    // Update active tab
                    document.querySelectorAll('.ai-tab').forEach(t => t.classList.remove('active'));
                    e.target.classList.add('active');
                    
                    // Update controls
                    this.populateControls(aiType);
                });
            });
            
            // Close panel
            document.querySelector('.panel-close').addEventListener('click', () => {
                this.hidePersonalityPanel();
            });
            
            // Personality presets
            document.querySelectorAll('.preset-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const preset = e.target.dataset.preset;
                    const activeAI = document.querySelector('.ai-tab.active').dataset.ai;
                    this.applyPreset(activeAI, preset);
                });
            });
            
            // Test personality
            document.getElementById('test-personality').addEventListener('click', () => {
                this.testPersonality();
            });
            
            // Save settings
            document.querySelector('.btn-save').addEventListener('click', () => {
                this.saveAllSettings();
            });
            
            // Reset to defaults
            document.querySelector('.btn-reset').addEventListener('click', () => {
                this.resetToDefaults();
            });
            
            // Demo linguistic analysis
            document.querySelectorAll('.demo-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const sampleType = e.target.dataset.sample;
                    this.runLinguisticDemo(sampleType);
                });
            });
        }

        updatePersonalityTrait(aiType, trait, value) {
            // Update internal settings
            this.personalitySettings[aiType][trait] = value;
            
            // Update UI
            document.getElementById(`${trait}-value`).textContent = value;
            document.getElementById(`${trait}-example`).textContent = this.getExampleForValue(trait, value);
            
            // Auto-save
            this.saveSettings(aiType);
            
            // Update AI behavior in real-time if active
            this.updateAIBehavior(aiType);
        }

        getExampleForValue(trait, value) {
            const examples = this.personalityEffects[trait].examples;
            
            // Find closest example
            const keys = Object.keys(examples).map(k => parseInt(k)).sort((a, b) => Math.abs(value - a) - Math.abs(value - b));
            const closestKey = keys[0];
            
            return examples[closestKey];
        }

        applyPreset(aiType, presetName) {
            const presets = {
                tars: {
                    humor: 75,      // TARS signature humor
                    honesty: 100,   // Brutally honest like TARS
                    enthusiasm: 65,
                    curiosity: 80,
                    complexity: 75,
                    creativity: 85,
                    patience: 60,   // TARS could be impatient
                    formality: 45
                },
                case: {
                    humor: 35,      // CASE was more serious
                    honesty: 95,
                    enthusiasm: 40,
                    curiosity: 70,
                    complexity: 80,
                    creativity: 60,
                    patience: 85,
                    formality: 70
                },
                teacher: {
                    humor: 55,
                    honesty: 80,
                    enthusiasm: 75,
                    curiosity: 90,
                    complexity: 70,
                    creativity: 75,
                    patience: 95,   // Very patient
                    formality: 65
                },
                friend: {
                    humor: 85,
                    honesty: 70,    // Friends are diplomatic sometimes
                    enthusiasm: 90,
                    curiosity: 85,
                    complexity: 50, // Keep it simple
                    creativity: 80,
                    patience: 80,
                    formality: 25   // Very casual
                },
                mentor: {
                    humor: 60,
                    honesty: 90,
                    enthusiasm: 70,
                    curiosity: 95,
                    complexity: 85,
                    creativity: 90,
                    patience: 90,
                    formality: 60
                },
                educator: {
                    humor: 65,      // Ironia gentile educativa
                    honesty: 95,    // Sempre sincero ma amorevole
                    enthusiasm: 85, // Passione educativa
                    curiosity: 100, // Curiosità infinita
                    complexity: 75, // Sa semplificare
                    creativity: 95, // Innovatore pedagogico
                    patience: 100,  // Pazienza infinita
                    formality: 40   // Approccio umano e diretto
                },
                scientist: {
                    humor: 40,
                    honesty: 95,
                    enthusiasm: 60,
                    curiosity: 100, // Maximum curiosity
                    complexity: 95, // Loves complexity
                    creativity: 85,
                    patience: 75,
                    formality: 80
                },
                explorer: {
                    humor: 70,      // Umorismo gentile
                    honesty: 100,   // Onestà scientifica
                    enthusiasm: 90, // Appassionato di scoperte
                    curiosity: 100, // Curiosità suprema
                    complexity: 85, // Rende semplice il complesso
                    creativity: 95, // Scienziato poetico
                    patience: 90,   // Educatore paziente
                    formality: 50   // Accessibile a tutti
                },
                analyst: {
                    humor: 55,      // Umorismo misurato
                    honesty: 95,    // Osservatore attento
                    enthusiasm: 80, // Naturalista appassionato
                    curiosity: 100, // Osservatore supremo
                    complexity: 90, // Teorico dettagliato
                    creativity: 100,// Pensatore rivoluzionario
                    patience: 100,  // Anni di osservazione
                    formality: 70   // Approccio metodico
                },
                researcher: {
                    humor: 60,      // Arguzia affilata
                    honesty: 100,   // Onestà brutale
                    enthusiasm: 85, // Sostenitore appassionato
                    curiosity: 95,  // Curiosità scientifica
                    complexity: 95, // Ama la precisione
                    creativity: 90, // Spiegazioni chiare
                    patience: 70,   // Impaziente con le sciocchezze
                    formality: 60   // Accademico ma accessibile
                },
                guide: {
                    humor: 80,      // Grande senso dell'umorismo
                    honesty: 90,    // Comunicatore diretto
                    enthusiasm: 100,// Passione contagiosa
                    curiosity: 95,  // Curiosità cosmica
                    complexity: 75, // Rende accessibile
                    creativity: 85, // Narratore coinvolgente
                    patience: 85,   // Grande educatore
                    formality: 40   // Molto alla mano
                },
                philosopher: {
                    humor: 65,      // Arguzia intellettuale
                    honesty: 95,    // Onestà filosofica
                    enthusiasm: 85, // Filosofo appassionato
                    curiosity: 100, // Curiosità filosofica
                    complexity: 90, // Pensatore profondo
                    creativity: 95, // Filosofo creativo
                    patience: 90,   // Insegnante paziente
                    formality: 55,  // Accademico ma caloroso
                    vocabulary_level: 12,
                    sentence_length: 8,
                    concept_scaffolding: 85
                },
                // PRESET LINGUISTICI SPECIFICI
                bambino_5_anni: {
                    humor: 80,              // Umorismo semplice e divertente
                    honesty: 70,            // Onesto ma delicato
                    enthusiasm: 95,         // Molto entusiasta
                    curiosity: 90,          // Curioso ma accessibile
                    complexity: 20,         // Molto semplice
                    creativity: 85,         // Creativo con analogie semplici
                    patience: 100,          // Pazienza infinita
                    formality: 10,          // Molto informale
                    vocabulary_level: 5,    // Vocabolario 5 anni
                    sentence_length: 4,     // Frasi molto corte
                    concept_scaffolding: 95 // Scaffolding massimo
                },
                bambino_7_anni: {
                    humor: 75,
                    honesty: 75,
                    enthusiasm: 90,
                    curiosity: 85,
                    complexity: 35,
                    creativity: 80,
                    patience: 95,
                    formality: 15,
                    vocabulary_level: 7,
                    sentence_length: 5,
                    concept_scaffolding: 85
                },
                bambino_10_anni: {
                    humor: 70,
                    honesty: 80,
                    enthusiasm: 85,
                    curiosity: 80,
                    complexity: 50,
                    creativity: 75,
                    patience: 90,
                    formality: 25,
                    vocabulary_level: 10,
                    sentence_length: 6,
                    concept_scaffolding: 75
                },
                recupero_linguistico: {
                    humor: 60,              // Meno umorismo per focus
                    honesty: 85,            // Onesto ma incoraggiante
                    enthusiasm: 80,         // Entusiasta ma controllato
                    curiosity: 70,          // Curiosità guidata
                    complexity: 15,         // Estremamente semplice
                    creativity: 90,         // Molto creativo con analogie
                    patience: 100,          // Pazienza infinita
                    formality: 5,           // Informale al massimo
                    vocabulary_level: 4,    // Vocabolario di base
                    sentence_length: 3,     // Frasi brevissime
                    concept_scaffolding: 100 // Scaffolding completo
                },
                sviluppo_avanzato: {
                    humor: 65,
                    honesty: 90,
                    enthusiasm: 75,
                    curiosity: 85,
                    complexity: 70,
                    creativity: 85,
                    patience: 80,
                    formality: 40,
                    vocabulary_level: 12,
                    sentence_length: 8,
                    concept_scaffolding: 60
                }
            };
            
            if (presets[presetName]) {
                this.personalitySettings[aiType] = { ...presets[presetName] };
                this.populateControls(aiType);
                this.saveSettings(aiType);
                
                // Show feedback
                this.showPresetFeedback(presetName, aiType);
            }
        }

        showPresetFeedback(presetName, aiType) {
            const feedback = document.createElement('div');
            feedback.className = 'preset-feedback';
            feedback.innerHTML = `
                <div class="feedback-content">
                    🎭 Preset "${presetName.toUpperCase()}" applicato a ${aiType === 'cosmo' ? 'Cosmo 🌌' : 'Vera 📚'}!
                </div>
            `;
            
            document.body.appendChild(feedback);
            
            setTimeout(() => {
                feedback.classList.add('visible');
            }, 100);
            
            setTimeout(() => {
                feedback.remove();
            }, 2000);
        }

        testPersonality() {
            const message = document.getElementById('test-message').value.trim();
            if (!message) return;
            
            const activeAI = document.querySelector('.ai-tab.active').dataset.ai;
            const settings = this.personalitySettings[activeAI];
            
            // Generate response based on current personality settings
            const response = this.generatePersonalizedResponse(message, activeAI, settings);
            
            // Display in test output
            const output = document.getElementById('test-output');
            output.innerHTML = `
                <div class="test-response">
                    <div class="response-header">
                        ${activeAI === 'cosmo' ? '🌌 Cosmo' : '📚 Vera'} risponde:
                    </div>
                    <div class="response-content">
                        ${response}
                    </div>
                    <div class="response-settings">
                        <small>
                            Humor: ${settings.humor} | 
                            Honesty: ${settings.honesty} | 
                            Enthusiasm: ${settings.enthusiasm} |
                            Complexity: ${settings.complexity}
                        </small>
                    </div>
                </div>
            `;
        }

        generatePersonalizedResponse(message, aiType, settings) {
            let response = '';
            let tone = '';
            let humor = '';
            let complexity = '';
            
            // Generate humor based on setting
            if (settings.humor > 80) {
                humor = aiType === 'cosmo' ? ' 😄 Come direbbe Neil deGrasse Tyson: "L\'universo non ha obblighi verso i nostri pregiudizi" - ma la tua domanda è brillante come una supernova!' : ' 😏 Come osserverebbe Dawkins: "La scienza è la poesia della realtà" - e questa è una domanda poetica!';
            } else if (settings.humor > 60) {
                humor = aiType === 'cosmo' ? ' 🌟 Carl Sagan direbbe che questa è una "pale blue dot" di saggezza!' : ' 📖 Darwin apprezzerebbero l\'evoluzione di questa domanda!';
            } else if (settings.humor > 40) {
                humor = aiType === 'cosmo' ? ' ✨ Bella domanda cosmica!' : ' 🧠 Domanda che richiede pensiero critico!';
            } else {
                humor = '';
            }
            
            // Generate enthusiasm
            if (settings.enthusiasm > 80) {
                tone = aiType === 'cosmo' ? 'FANTASTICO! Come l\'entusiasmo di Sagan per il cosmo! ' : 'ECCELLENTE! Con la passione di Dawkins per la scienza! ';
            } else if (settings.enthusiasm > 60) {
                tone = aiType === 'cosmo' ? 'Ottimo! Come direbbe Tyson! ' : 'Molto bene, come approverebbe Darwin. ';
            } else if (settings.enthusiasm > 40) {
                tone = aiType === 'cosmo' ? 'Bene, esploratore cosmico. ' : 'Bene, pensatore critico. ';
            } else {
                tone = '';
            }
            
            // Generate complexity
            if (settings.complexity > 80) {
                complexity = aiType === 'cosmo' ? 
                    ' Come direbbe Sagan: "Il cosmo è tutto ciò che è, che è stato e che sarà". Dobbiamo considerare le implicazioni quantistiche e le connessioni multidimensionali che legano tutto...' :
                    ' Come osserverebbe Pievani: "Il pensiero critico è l\'evoluzione della mente". Analizziamo sistematicamente le strutture cognitive sottostanti...';
            } else if (settings.complexity > 60) {
                complexity = aiType === 'cosmo' ? 
                    ' Come insegnava Manzi: "Bisogna saper vedere l\'invisibile" - ogni concetto è collegato alle leggi universali.' :
                    ' Darwin direbbe: osserviamo prima i pattern, poi le connessioni.';
            } else {
                complexity = '';
            }
            
            // Honesty affects directness
            let honesty = '';
            if (settings.honesty > 80) {
                honesty = ' Ti dirò la verità senza giri di parole:';
            }
            
            // Combine all elements
            response = `${tone}${honesty} La tua domanda "${message}" è ${humor} ${complexity}`.trim();
            
            return response;
        }

        saveSettings(aiType) {
            localStorage.setItem(`personality_settings_${aiType}`, JSON.stringify(this.personalitySettings[aiType]));
        }

        saveAllSettings() {
            this.saveSettings('cosmo');
            this.saveSettings('vera');
            
            // Show confirmation
            const confirmation = document.createElement('div');
            confirmation.className = 'save-confirmation';
            confirmation.textContent = '💾 Personalità salvate!';
            document.body.appendChild(confirmation);
            
            setTimeout(() => {
                confirmation.remove();
            }, 2000);
        }

        resetToDefaults() {
            // Reset to original settings
            this.personalitySettings.cosmo = {
                humor: 75, honesty: 90, enthusiasm: 85, curiosity: 95,
                complexity: 60, creativity: 80, patience: 70, formality: 30
            };
            
            this.personalitySettings.vera = {
                humor: 45, honesty: 95, enthusiasm: 60, curiosity: 85,
                complexity: 80, creativity: 65, patience: 85, formality: 75
            };
            
            // Update UI
            const activeAI = document.querySelector('.ai-tab.active').dataset.ai;
            this.populateControls(activeAI);
            
            // Clear saved settings
            localStorage.removeItem('personality_settings_cosmo');
            localStorage.removeItem('personality_settings_vera');
        }

        updateAIBehavior(aiType) {
            // Update the AI companion behavior in real-time
            if (window.aiCompanions) {
                window.aiCompanions.updatePersonalitySettings(aiType, this.personalitySettings[aiType]);
            }
        }

        showPersonalityPanel() {
            document.getElementById('ai-personality-panel').classList.remove('hidden');
        }

        hidePersonalityPanel() {
            document.getElementById('ai-personality-panel').classList.add('hidden');
        }

        capitalizeFirst(str) {
            return str.charAt(0).toUpperCase() + str.slice(1);
        }

        // Public API
        getPersonalitySettings(aiType) {
            return this.personalitySettings[aiType];
        }

        setPersonalityTrait(aiType, trait, value) {
            this.updatePersonalityTrait(aiType, trait, value);
        }
        
        // NEW: Demo del sistema di analisi linguistica
        runLinguisticDemo(sampleType) {
            const demoSamples = {
                bambino_5: "Ciao! Io gioco con mamma. Casa è bella. Mangio bene.",
                bambino_10: "Salve! Oggi ho studiato una cosa interessante a scuola. Mi piace imparare cose nuove e voglio capire meglio questo argomento che mi ha spiegato la maestra.",
                recupero: "Ciao. Io non capisco bene. Puoi dire facile? Grazie mille per aiutare.",
                avanzato: "Salve! Desidero approfondire l'analisi epistemologica di questa metodologia didattica, poiché ritengo sia particolarmente significativa per sviluppare competenze metacognitive avanzate negli studenti."
            };
            
            const sampleMessage = demoSamples[sampleType];
            
            if (!sampleMessage) return;
            
            // Usa il sistema di analisi linguistica se disponibile
            if (window.aiCompanions && window.aiCompanions.linguisticAnalyzer) {
                const analyzer = window.aiCompanions.linguisticAnalyzer;
                const analysis = analyzer.analyzeUserMessage(sampleMessage);
                
                this.displayDemoResults(sampleType, sampleMessage, analysis);
            } else {
                this.displayDemoResults(sampleType, sampleMessage, { 
                    analysis: { 
                        vocabularyLevel: 'N/A', 
                        sentenceComplexity: 'N/A',
                        wordCount: sampleMessage.split(' ').length 
                    },
                    confidence: 0
                });
            }
        }
        
        displayDemoResults(sampleType, message, linguisticAnalysis) {
            const resultsContainer = document.getElementById('demo-results');
            const analysis = linguisticAnalysis.analysis;
            
            resultsContainer.innerHTML = `
                <div class="demo-result-card">
                    <div class="demo-header">
                        <h5>📝 Messaggio Analizzato (${sampleType}):</h5>
                        <div class="demo-message">"${message}"</div>
                    </div>
                    
                    <div class="analysis-results">
                        <div class="analysis-item">
                            <span class="analysis-label">📚 Livello Vocabolario:</span>
                            <span class="analysis-value">${analysis.vocabularyLevel || 'N/A'}</span>
                        </div>
                        <div class="analysis-item">
                            <span class="analysis-label">📏 Lunghezza Frasi:</span>
                            <span class="analysis-value">${analysis.averageSentenceLength || 'N/A'} parole</span>
                        </div>
                        <div class="analysis-item">
                            <span class="analysis-label">🔤 Numero Parole:</span>
                            <span class="analysis-value">${analysis.wordCount}</span>
                        </div>
                        <div class="analysis-item">
                            <span class="analysis-label">🧮 Complessità Grammaticale:</span>
                            <span class="analysis-value">${analysis.grammarComplexity || 0}</span>
                        </div>
                        <div class="analysis-item">
                            <span class="analysis-label">⚠️ Indicatori Errori:</span>
                            <span class="analysis-value">${analysis.errorIndicators ? analysis.errorIndicators.length : 0}</span>
                        </div>
                        <div class="analysis-item">
                            <span class="analysis-label">🎯 Confidenza:</span>
                            <span class="analysis-value">${linguisticAnalysis.confidence || 0}%</span>
                        </div>
                    </div>
                    
                    ${linguisticAnalysis.suggestedSettings ? `
                        <div class="suggested-settings">
                            <h6>🎛️ Impostazioni Suggerite:</h6>
                            <div class="settings-grid">
                                <div class="setting-suggestion">
                                    <span>Vocabolario: ${linguisticAnalysis.suggestedSettings.vocabulary_level}</span>
                                </div>
                                <div class="setting-suggestion">
                                    <span>Lunghezza: ${linguisticAnalysis.suggestedSettings.sentence_length}</span>
                                </div>
                                <div class="setting-suggestion">
                                    <span>Scaffolding: ${linguisticAnalysis.suggestedSettings.concept_scaffolding}%</span>
                                </div>
                            </div>
                            ${linguisticAnalysis.suggestedSettings.autoApply ? 
                                '<div class="auto-apply-notice">✅ Applicazione automatica abilitata</div>' : 
                                '<div class="manual-apply-notice">⚙️ Richiede conferma manuale</div>'
                            }
                        </div>
                    ` : ''}
                </div>
            `;
        }
    }

    // Initialize and expose globally
    document.addEventListener('DOMContentLoaded', function() {
        window.aiPersonalityControls = new AIPersonalityControls();
        
        // Add global keyboard shortcut to open panel (Ctrl+P)
        document.addEventListener('keydown', function(e) {
            if (e.ctrlKey && e.key === 'p') {
                e.preventDefault();
                window.aiPersonalityControls.showPersonalityPanel();
            }
        });
        
        console.log('🎛️ AI Personality Controls Initialized - TARS Style!');
    });

})();