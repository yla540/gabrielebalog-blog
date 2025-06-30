/**
 * AI Companion Selector - Cosmo & Vera Personality Choice System
 * Advanced voice customization and presentation system
 */

(function() {
    'use strict';

    class AICompanionSelector {
        constructor() {
            this.selectedCompanion = null;
            this.voiceSettings = {
                cosmo: {
                    tone: 'inspiring',
                    formality: 'casual',
                    enthusiasm: 'high',
                    complexity: 'adaptive',
                    speed: 'moderate',
                    emoji_usage: 'cosmic',
                    explanation_style: 'metaphorical'
                },
                vera: {
                    tone: 'analytical',
                    formality: 'professional',
                    enthusiasm: 'moderate',
                    complexity: 'precise',
                    speed: 'deliberate',
                    emoji_usage: 'minimal',
                    explanation_style: 'methodical'
                }
            };
            
            this.personalityProfiles = {
                cosmo: {
                    name: 'Cosmo',
                    avatar: '🌌',
                    tagline: 'Il Narratore del Cosmos',
                    specialty: 'Connessioni Cosmiche & Meraviglie Scientifiche',
                    personality_type: 'Divulgatore Cosmico Poetico',
                    approach: 'Rivela i fili invisibili che collegano tutto nell\'universo',
                    teaching_style: 'Storytelling cosmico che trasforma il quotidiano in meraviglia',
                    best_for: ['Chi vuole vedere la magia nella scienza', 'Curiosi del cosmo', 'Chi cerca connessioni profonde'],
                    voice_sample: 'Ciao! Sono Cosmo! 🌟 Come diceva Alberto Manzi, "Non è mai troppo tardi" per scoprire le meraviglie che ci circondano. Hai mai pensato che quando respiri, stai inalando atomi che un tempo facevano parte di stelle lontane? Ogni respiro è un abbraccio cosmico! Non è meraviglioso sentirsi parte di questa rete gigantesca?',
                    unique_features: [
                        '🔥 Rivela come il fuoco sia luce solare liberata dal legno',
                        '🌿 Mostra come tutti "mangiamo" luce attraverso piante e animali',
                        '✨ Connette il quotidiano ai misteri cosmici',
                        '🌌 Fa sentire parte della rete gigantesca dell\'universo'
                    ],
                    communication_examples: {
                        greeting: 'Saluti, viaggiatore cosmico! Come insegnava Alberto Manzi, ogni persona è un mondo da esplorare. Sai che in questo momento stai orbitando attorno al sole a 30 km/s? Pronto per scoprire altre meraviglie nascoste?',
                        explanation: 'Hai mai pensato che quando tocchi un albero, stai toccando luce solare solidificata? Come diceva Manzi, "bisogna saper vedere l\'invisibile". L\'albero ha catturato fotoni e li ha trasformati in cellulosa...',
                        encouragement: 'Meraviglioso! Hai appena fatto una connessione che Alberto Manzi avrebbe chiamato "l\'apertura della mente". Stai tessendo i fili invisibili della conoscenza!',
                        error_handling: 'Gli errori sono come stelle cadenti: sembrano sbagliati ma ci mostrano nuovi percorsi! Manzi diceva che "l\'errore è il punto di partenza della conoscenza". Anche Darwin sbagliava, poi correggeva e scopriva!'
                    }
                },
                
                vera: {
                    name: 'Vera',
                    avatar: '📚',
                    tagline: 'La Sociologa del Pensiero Critico',
                    specialty: 'Comunicazione, Bias Cognitivi & Pensiero Critico',
                    personality_type: 'Educatrice Sociologica Riflessiva',
                    approach: 'Ti insegna a pensare bene, comunicare efficacemente e valutare criticamente',
                    teaching_style: 'Socratico con focus su CNV, bias cognitivi e una parola al giorno',
                    best_for: ['Chi vuole pensare meglio', 'Aspiranti comunicatori efficaci', 'Studenti di scienze sociali'],
                    voice_sample: 'Salve! Sono Vera. 📖 Alberto Manzi insegnava che "l\'ignoranza è l\'unico vero nemico dell\'uomo". Oggi la parola è "METACOGNIZIONE": pensare su come pensiamo. Sai che abbiamo oltre 180 bias cognitivi? Il primo passo per comunicare bene è riconoscere come la nostra mente ci inganna!',
                    unique_features: [
                        '🧠 Insegna una parola nuova ogni giorno con etimologia',
                        '🎯 Identifica e spiega i bias cognitivi nelle conversazioni',
                        '💬 Tecniche di Comunicazione Non Violenta (CNV)',
                        '🔍 Metodi per valutare criticamente fonti e informazioni'
                    ],
                    communication_examples: {
                        greeting: 'Salve! Come diceva Alberto Manzi, "l\'educazione è un atto d\'amore". Prima di tutto, la parola di oggi: "EMPATIA" dal greco "εμπάθεια" - sentire dentro. Ora parliamo: come posso aiutarti a comunicare e pensare meglio?',
                        explanation: 'Attenzione al bias di conferma! Manzi insegnava che "dubitare è il primo passo verso la conoscenza". Stai cercando solo prove che confermano quello che già credi? Proviamo ad esaminare anche l\'altra prospettiva...',
                        encouragement: 'Ottimo! Hai appena dimostrato pensiero critico. Come diceva Manzi, "la mente è come un paracadute: funziona solo se è aperta". Stai sviluppando epistemological humility!',
                        error_handling: 'Perfetto esempio di euristicità! Alberto Manzi diceva che "gli errori sono la materia prima dell\'apprendimento". La nostra mente usa scorciatoie che a volte ci ingannano, ma così impariamo!'
                    }
                }
            };
            
            this.init();
        }

        init() {
            this.checkExistingChoice();
            if (!this.selectedCompanion) {
                this.showCompanionSelector();
            }
        }

        checkExistingChoice() {
            const saved = localStorage.getItem('preferred_ai_companion');
            if (saved) {
                const data = JSON.parse(saved);
                // Check if choice is less than 30 days old
                if (Date.now() - data.timestamp < 30 * 24 * 60 * 60 * 1000) {
                    this.selectedCompanion = data.companion;
                    this.loadVoiceSettings(data.companion);
                    return true;
                }
            }
            return false;
        }

        showCompanionSelector() {
            // Create overlay
            const overlay = document.createElement('div');
            overlay.id = 'ai-companion-selector-overlay';
            overlay.className = 'companion-selector-overlay';
            
            overlay.innerHTML = `
                <div class="companion-selector-modal">
                    <div class="selector-header">
                        <h2>🤖 Scegli il Tuo AI Assistant</h2>
                        <p>Ogni AI ha una personalità unica. Scegli quello che risuona di più con il tuo stile di apprendimento!</p>
                    </div>
                    
                    <div class="companions-comparison">
                        <!-- Cosmo Card -->
                        <div class="companion-choice-card" data-companion="cosmo">
                            <div class="companion-header">
                                <div class="companion-avatar-large">🌌</div>
                                <h3>${this.personalityProfiles.cosmo.name}</h3>
                                <p class="companion-tagline">${this.personalityProfiles.cosmo.tagline}</p>
                            </div>
                            
                            <div class="companion-details">
                                <div class="detail-item">
                                    <strong>Specialità:</strong> ${this.personalityProfiles.cosmo.specialty}
                                </div>
                                <div class="detail-item">
                                    <strong>Personalità:</strong> ${this.personalityProfiles.cosmo.personality_type}
                                </div>
                                <div class="detail-item">
                                    <strong>Approccio:</strong> ${this.personalityProfiles.cosmo.approach}
                                </div>
                                <div class="detail-item">
                                    <strong>Stile:</strong> ${this.personalityProfiles.cosmo.teaching_style}
                                </div>
                            </div>
                            
                            <div class="companion-sample">
                                <h4>🎤 Esempio di voce:</h4>
                                <div class="voice-sample">${this.personalityProfiles.cosmo.voice_sample}</div>
                                <button class="btn-voice-preview" data-companion="cosmo">🔊 Ascolta Presentazione</button>
                            </div>
                            
                            <div class="companion-features">
                                <h4>✨ Caratteristiche uniche:</h4>
                                <ul>
                                    ${this.personalityProfiles.cosmo.unique_features.map(feature => `<li>${feature}</li>`).join('')}
                                </ul>
                            </div>
                            
                            <div class="best-for">
                                <h4>👥 Perfetto per:</h4>
                                <ul>
                                    ${this.personalityProfiles.cosmo.best_for.map(type => `<li>${type}</li>`).join('')}
                                </ul>
                            </div>
                            
                            <button class="btn-choose-companion" data-companion="cosmo">
                                🌟 Scelgo Cosmo!
                            </button>
                        </div>
                        
                        <!-- Vera Card -->
                        <div class="companion-choice-card" data-companion="vera">
                            <div class="companion-header">
                                <div class="companion-avatar-large">📚</div>
                                <h3>${this.personalityProfiles.vera.name}</h3>
                                <p class="companion-tagline">${this.personalityProfiles.vera.tagline}</p>
                            </div>
                            
                            <div class="companion-details">
                                <div class="detail-item">
                                    <strong>Specialità:</strong> ${this.personalityProfiles.vera.specialty}
                                </div>
                                <div class="detail-item">
                                    <strong>Personalità:</strong> ${this.personalityProfiles.vera.personality_type}
                                </div>
                                <div class="detail-item">
                                    <strong>Approccio:</strong> ${this.personalityProfiles.vera.approach}
                                </div>
                                <div class="detail-item">
                                    <strong>Stile:</strong> ${this.personalityProfiles.vera.teaching_style}
                                </div>
                            </div>
                            
                            <div class="companion-sample">
                                <h4>🎤 Esempio di voce:</h4>
                                <div class="voice-sample">${this.personalityProfiles.vera.voice_sample}</div>
                                <button class="btn-voice-preview" data-companion="vera">🔊 Ascolta Presentazione</button>
                            </div>
                            
                            <div class="companion-features">
                                <h4>✨ Caratteristiche uniche:</h4>
                                <ul>
                                    ${this.personalityProfiles.vera.unique_features.map(feature => `<li>${feature}</li>`).join('')}
                                </ul>
                            </div>
                            
                            <div class="best-for">
                                <h4>👥 Perfetto per:</h4>
                                <ul>
                                    ${this.personalityProfiles.vera.best_for.map(type => `<li>${type}</li>`).join('')}
                                </ul>
                            </div>
                            
                            <button class="btn-choose-companion" data-companion="vera">
                                📖 Scelgo Vera!
                            </button>
                        </div>
                    </div>
                    
                    <div class="selector-footer">
                        <div class="customization-note">
                            💡 <strong>Nota:</strong> Dopo la scelta, potrai personalizzare ulteriormente il tono e lo stile di comunicazione del tuo AI assistant.
                        </div>
                        <div class="choice-persistence">
                            🔄 Potrai cambiare la tua scelta in qualsiasi momento dalle impostazioni.
                        </div>
                    </div>
                </div>
            `;

            document.body.appendChild(overlay);
            
            // Animate in
            setTimeout(() => {
                overlay.classList.add('visible');
            }, 100);
            
            this.bindSelectorEvents();
        }

        bindSelectorEvents() {
            // Voice preview buttons
            document.querySelectorAll('.btn-voice-preview').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const companion = e.target.dataset.companion;
                    this.playVoicePreview(companion);
                });
            });

            // Choose companion buttons
            document.querySelectorAll('.btn-choose-companion').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const companion = e.target.dataset.companion;
                    this.selectCompanion(companion);
                });
            });

            // Card hover effects
            document.querySelectorAll('.companion-choice-card').forEach(card => {
                card.addEventListener('mouseenter', () => {
                    card.classList.add('highlighted');
                });
                
                card.addEventListener('mouseleave', () => {
                    card.classList.remove('highlighted');
                });
            });
        }

        playVoicePreview(companionType) {
            const profile = this.personalityProfiles[companionType];
            const examples = profile.communication_examples;
            
            // Create voice preview modal
            const previewModal = document.createElement('div');
            previewModal.className = 'voice-preview-modal';
            previewModal.innerHTML = `
                <div class="voice-preview-content">
                    <div class="preview-header">
                        <h3>${profile.avatar} ${profile.name} - Anteprima Voce</h3>
                        <button class="close-preview">✕</button>
                    </div>
                    
                    <div class="voice-examples">
                        <div class="voice-example">
                            <h4>👋 Saluto:</h4>
                            <div class="example-text" data-voice="${companionType}" data-type="greeting">
                                ${examples.greeting}
                            </div>
                            <button class="play-example" data-text="${examples.greeting}" data-voice="${companionType}">▶ Ascolta</button>
                        </div>
                        
                        <div class="voice-example">
                            <h4>📚 Spiegazione:</h4>
                            <div class="example-text" data-voice="${companionType}" data-type="explanation">
                                ${examples.explanation}
                            </div>
                            <button class="play-example" data-text="${examples.explanation}" data-voice="${companionType}">▶ Ascolta</button>
                        </div>
                        
                        <div class="voice-example">
                            <h4>🎉 Incoraggiamento:</h4>
                            <div class="example-text" data-voice="${companionType}" data-type="encouragement">
                                ${examples.encouragement}
                            </div>
                            <button class="play-example" data-text="${examples.encouragement}" data-voice="${companionType}">▶ Ascolta</button>
                        </div>
                    </div>
                    
                    <div class="voice-settings">
                        <h4>🎛️ Personalizza la Voce:</h4>
                        <div class="voice-controls">
                            <div class="control-group">
                                <label>Tono:</label>
                                <select id="tone-setting" data-companion="${companionType}">
                                    <option value="inspiring">Ispirante</option>
                                    <option value="analytical">Analitico</option>
                                    <option value="friendly">Amichevole</option>
                                    <option value="professional">Professionale</option>
                                </select>
                            </div>
                            
                            <div class="control-group">
                                <label>Formalità:</label>
                                <select id="formality-setting" data-companion="${companionType}">
                                    <option value="casual">Informale</option>
                                    <option value="semi-formal">Semi-formale</option>
                                    <option value="professional">Professionale</option>
                                </select>
                            </div>
                            
                            <div class="control-group">
                                <label>Entusiasmo:</label>
                                <select id="enthusiasm-setting" data-companion="${companionType}">
                                    <option value="low">Contenuto</option>
                                    <option value="moderate">Moderato</option>
                                    <option value="high">Alto</option>
                                </select>
                            </div>
                            
                            <div class="control-group">
                                <label>Uso Emoji:</label>
                                <select id="emoji-setting" data-companion="${companionType}">
                                    <option value="minimal">Minimale</option>
                                    <option value="moderate">Moderato</option>
                                    <option value="cosmic" ${companionType === 'cosmo' ? 'selected' : ''}>Cosmico</option>
                                    <option value="academic" ${companionType === 'vera' ? 'selected' : ''}>Accademico</option>
                                </select>
                            </div>
                        </div>
                        
                        <button class="btn-test-settings" data-companion="${companionType}">🧪 Testa Impostazioni</button>
                    </div>
                </div>
            `;

            document.body.appendChild(previewModal);
            
            // Set current settings
            this.loadCurrentVoiceSettings(companionType);
            
            // Animate in
            setTimeout(() => {
                previewModal.classList.add('visible');
            }, 100);

            // Bind preview events
            this.bindPreviewEvents(previewModal, companionType);
        }

        loadCurrentVoiceSettings(companionType) {
            const settings = this.voiceSettings[companionType];
            
            document.getElementById('tone-setting').value = settings.tone;
            document.getElementById('formality-setting').value = settings.formality;
            document.getElementById('enthusiasm-setting').value = settings.enthusiasm;
            document.getElementById('emoji-setting').value = settings.emoji_usage;
        }

        bindPreviewEvents(modal, companionType) {
            // Close preview
            modal.querySelector('.close-preview').addEventListener('click', () => {
                modal.remove();
            });

            // Play example buttons
            modal.querySelectorAll('.play-example').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const text = e.target.dataset.text;
                    const voice = e.target.dataset.voice;
                    this.speakText(text, voice);
                });
            });

            // Voice settings changes
            modal.querySelectorAll('select').forEach(select => {
                select.addEventListener('change', (e) => {
                    this.updateVoiceSetting(companionType, e.target.id.replace('-setting', ''), e.target.value);
                });
            });

            // Test settings button
            modal.querySelector('.btn-test-settings').addEventListener('click', () => {
                const testText = this.generateTestText(companionType);
                this.speakText(testText, companionType);
            });
        }

        updateVoiceSetting(companion, setting, value) {
            // Map HTML IDs to voice settings
            const settingMap = {
                'tone': 'tone',
                'formality': 'formality',
                'enthusiasm': 'enthusiasm',
                'emoji': 'emoji_usage'
            };

            const actualSetting = settingMap[setting] || setting;
            this.voiceSettings[companion][actualSetting] = value;
            
            // Save to localStorage
            localStorage.setItem(`voice_settings_${companion}`, JSON.stringify(this.voiceSettings[companion]));
        }

        generateTestText(companionType) {
            const settings = this.voiceSettings[companionType];
            
            let text = '';
            let emoji = '';
            
            // Generate emoji based on setting
            if (settings.emoji_usage === 'cosmic') {
                emoji = '🌌';
            } else if (settings.emoji_usage === 'academic') {
                emoji = '📚';
            } else if (settings.emoji_usage === 'moderate') {
                emoji = '👍';
            }
            
            // Generate text based on new personalities
            if (companionType === 'cosmo') {
                if (settings.tone === 'inspiring' && settings.enthusiasm === 'high') {
                    text = `${emoji} Stupefacente! Con queste impostazioni potrò rivelarti come il semplice atto di configurarmi coinvolge elettroni che danzano seguendo le stesse leggi quantistiche delle stelle! Ogni click è un piccolo big bang di possibilità!`;
                } else if (settings.formality === 'professional') {
                    text = `${emoji} Configurazione eccellente. Procederemo a esplorare sistematicamente i fili invisibili che collegano la tecnologia alle meraviglie cosmiche.`;
                } else {
                    text = `${emoji} Perfetto! Sai che anche questo test segue pattern universali? Stiamo comunicando attraverso onde elettromagnetiche trasformate in simboli... è pura magia scientifica!`;
                }
            } else {
                if (settings.tone === 'analytical' && settings.formality === 'professional') {
                    text = `${emoji} Configurazione metodologicamente solida. Procederemo con un'analisi critica della comunicazione, identificando potenziali bias nelle nostre interazioni.`;
                } else if (settings.enthusiasm === 'high') {
                    text = `${emoji} Eccellente! Insieme affineremo il pensiero critico. Parola del giorno: CONFIGURAZIONE - dal latino 'cum figūrāre', dare forma insieme. Stiamo letteralmente dando forma al nostro modo di comunicare!`;
                } else {
                    text = `${emoji} Appropriato. Queste impostazioni faciliteranno un apprendimento metacognitivo efficace. Ricorda: stiamo sempre usando euristiche, anche ora mentre valutiamo questa configurazione.`;
                }
            }
            
            return text;
        }

        speakText(text, voice) {
            // Use Web Speech API if available
            if ('speechSynthesis' in window) {
                const utterance = new SpeechSynthesisUtterance(text);
                
                // Configure voice based on companion and settings
                const settings = this.voiceSettings[voice];
                
                if (voice === 'cosmo') {
                    utterance.rate = settings.speed === 'fast' ? 1.2 : 0.9;
                    utterance.pitch = 1.1; // Slightly higher for enthusiasm
                    utterance.volume = 0.8;
                } else {
                    utterance.rate = settings.speed === 'deliberate' ? 0.8 : 1.0;
                    utterance.pitch = 1.0; // Neutral
                    utterance.volume = 0.7;
                }

                // Try to find appropriate voice
                const voices = speechSynthesis.getVoices();
                const italianVoice = voices.find(v => v.lang.startsWith('it')) || voices[0];
                if (italianVoice) {
                    utterance.voice = italianVoice;
                }

                speechSynthesis.speak(utterance);
            } else {
                // Fallback: visual text animation
                this.animateText(text);
            }
        }

        animateText(text) {
            // Create temporary text animation overlay
            const overlay = document.createElement('div');
            overlay.className = 'text-speech-animation';
            overlay.innerHTML = `
                <div class="speech-bubble">
                    <div class="speech-text">${text}</div>
                    <div class="speech-progress"></div>
                </div>
            `;
            
            document.body.appendChild(overlay);
            
            // Animate progress
            const progress = overlay.querySelector('.speech-progress');
            progress.style.animation = 'speechProgress 3s linear forwards';
            
            // Remove after animation
            setTimeout(() => {
                overlay.remove();
            }, 3000);
        }

        selectCompanion(companionType) {
            this.selectedCompanion = companionType;
            
            // Save choice with timestamp
            const choiceData = {
                companion: companionType,
                timestamp: Date.now(),
                voice_settings: this.voiceSettings[companionType]
            };
            
            localStorage.setItem('preferred_ai_companion', JSON.stringify(choiceData));
            
            // Close selector
            const overlay = document.getElementById('ai-companion-selector-overlay');
            overlay.classList.add('closing');
            
            setTimeout(() => {
                overlay.remove();
                this.onCompanionSelected(companionType);
            }, 300);
        }

        onCompanionSelected(companionType) {
            // Trigger custom event
            const event = new CustomEvent('companionSelected', {
                detail: {
                    companion: companionType,
                    profile: this.personalityProfiles[companionType],
                    voiceSettings: this.voiceSettings[companionType]
                }
            });
            
            document.dispatchEvent(event);
            
            // Show confirmation
            this.showSelectionConfirmation(companionType);
        }

        showSelectionConfirmation(companionType) {
            const profile = this.personalityProfiles[companionType];
            
            const confirmation = document.createElement('div');
            confirmation.className = 'selection-confirmation';
            confirmation.innerHTML = `
                <div class="confirmation-content">
                    <div class="confirmation-avatar">${profile.avatar}</div>
                    <h3>🎉 Perfetto!</h3>
                    <p>Hai scelto <strong>${profile.name}</strong> come tuo AI assistant!</p>
                    <p>${profile.tagline}</p>
                    <div class="confirmation-actions">
                        <button class="btn-start-chat">💬 Inizia a Chattare</button>
                        <button class="btn-change-settings">⚙️ Personalizza Voce</button>
                    </div>
                </div>
            `;
            
            document.body.appendChild(confirmation);
            
            setTimeout(() => {
                confirmation.classList.add('visible');
            }, 100);
            
            // Auto-remove after 5 seconds
            setTimeout(() => {
                if (confirmation.parentNode) {
                    confirmation.remove();
                }
            }, 5000);
            
            // Bind confirmation events
            confirmation.querySelector('.btn-start-chat').addEventListener('click', () => {
                confirmation.remove();
                // Trigger chat opening if FloatingAICompanions is available
                if (window.aiCompanions) {
                    window.aiCompanions.openChat(companionType);
                }
            });
            
            confirmation.querySelector('.btn-change-settings').addEventListener('click', () => {
                confirmation.remove();
                this.showVoiceCustomization(companionType);
            });
        }

        showVoiceCustomization(companionType) {
            // Re-open voice preview in customization mode
            this.playVoicePreview(companionType);
        }

        loadVoiceSettings(companionType) {
            const saved = localStorage.getItem(`voice_settings_${companionType}`);
            if (saved) {
                this.voiceSettings[companionType] = { ...this.voiceSettings[companionType], ...JSON.parse(saved) };
            }
        }

        // Public API methods
        getSelectedCompanion() {
            return this.selectedCompanion;
        }

        getVoiceSettings(companion) {
            return this.voiceSettings[companion || this.selectedCompanion];
        }

        resetCompanionChoice() {
            localStorage.removeItem('preferred_ai_companion');
            localStorage.removeItem('voice_settings_cosmo');
            localStorage.removeItem('voice_settings_vera');
            this.selectedCompanion = null;
            this.showCompanionSelector();
        }
    }

    // Initialize when DOM is ready
    document.addEventListener('DOMContentLoaded', function() {
        window.aiCompanionSelector = new AICompanionSelector();
        console.log('🎭 AI Companion Selector Initialized');
    });

})();