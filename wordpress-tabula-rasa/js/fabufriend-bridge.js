/**
 * Fabufriend Bridge System
 * Integration between Gabriele Balog Educational Platform and Fabustory
 * Seamless AI Educational Assistant Experience
 */

(function($) {
    'use strict';

    class FabufriendBridge {
        constructor() {
            this.fabustoryEndpoint = 'https://fabustory.com/api/fabufriend';
            this.currentSession = null;
            this.userProfile = null;
            this.syncEnabled = false;
            
            // Cross-platform learning data
            this.learningData = {
                mathematics: {
                    currentLevel: 1,
                    completedExercises: [],
                    weakAreas: [],
                    strengths: [],
                    preferredLearningStyle: 'visual'
                },
                language: {
                    vocabularyLevel: 'intermediate',
                    learnedWords: new Set(),
                    writingStyle: 'descriptive',
                    grammarMastery: {},
                    readingComprehension: 'good'
                },
                crossPlatform: {
                    fabustoryProgress: {},
                    gabrielebalogProgress: {},
                    sharedAchievements: [],
                    crossReferences: []
                }
            };
            
            this.init();
        }
        
        init() {
            this.detectFabustoryConnection();
            this.createBridgeInterface();
            this.setupEventListeners();
            this.initializeSync();
        }
        
        detectFabustoryConnection() {
            // Check if user has Fabustory account/connection
            const fabustoryData = localStorage.getItem('fabustory_user_data');
            const urlParams = new URLSearchParams(window.location.search);
            const fabustoryRef = urlParams.get('fabustory_ref');
            
            if (fabustoryData || fabustoryRef) {
                this.syncEnabled = true;
                this.loadFabustoryProfile(fabustoryData || fabustoryRef);
            }
            
            this.showFabustoryIntegration();
        }
        
        createBridgeInterface() {
            // Add Fabufriend integration to existing AI tutor
            const bridgeHtml = `
                <div class="fabufriend-bridge" id="fabufriend-bridge">
                    <!-- Connection Status -->
                    <div class="connection-status ${this.syncEnabled ? 'connected' : 'disconnected'}">
                        <div class="status-indicator">
                            <span class="connection-dot"></span>
                            <span class="connection-text">
                                ${this.syncEnabled ? '🔗 Connesso a Fabustory' : '🔗 Collega a Fabustory'}
                            </span>
                        </div>
                        ${!this.syncEnabled ? this.createConnectionInvite() : this.createSyncStatus()}
                    </div>

                    <!-- Cross-Platform Features -->
                    ${this.syncEnabled ? this.createCrossPlatformFeatures() : ''}
                </div>
            `;
            
            // Insert after tutor header
            $('.tutor-header').after(bridgeHtml);
        }
        
        createConnectionInvite() {
            return `
                <div class="connection-invite">
                    <div class="invite-content">
                        <h4>🚀 Espandi la tua Esperienza Educativa!</h4>
                        <p>Collega il tuo account <strong>Fabustory</strong> per:</p>
                        <ul class="benefit-list">
                            <li>📚 Sincronizzare i progressi tra le piattaforme</li>
                            <li>🎯 Ricevere contenuti personalizzati basati sui tuoi interessi</li>
                            <li>🏆 Sbloccare achievement condivisi</li>
                            <li>🤖 Avere Fabufriend come assistente unificato</li>
                            <li>📖 Accedere a storie interactive personalizzate</li>
                        </ul>
                        <div class="connection-actions">
                            <button class="btn-fabustory connect-btn" id="connect-fabustory">
                                🔗 Connetti a Fabustory
                            </button>
                            <a href="https://fabustory.com/signup?ref=gabrielebalog" class="btn-secondary" target="_blank">
                                ✨ Crea Account Fabustory
                            </a>
                        </div>
                    </div>
                </div>
            `;
        }
        
        createSyncStatus() {
            return `
                <div class="sync-status">
                    <div class="sync-info">
                        <span class="user-info">👤 ${this.userProfile?.name || 'Utente Fabustory'}</span>
                        <span class="last-sync">🔄 Ultimo sync: ${this.getLastSyncTime()}</span>
                    </div>
                    <div class="sync-actions">
                        <button class="btn-small sync-now" id="sync-now">Sincronizza Ora</button>
                        <button class="btn-small settings-btn" id="sync-settings">⚙️</button>
                    </div>
                </div>
            `;
        }
        
        createCrossPlatformFeatures() {
            return `
                <div class="cross-platform-features">
                    <!-- Quick Fabustory Access -->
                    <div class="fabustory-quick-access">
                        <h5>📖 Le Tue Storie Fabustory</h5>
                        <div class="story-recommendations" id="story-recommendations">
                            ${this.generateStoryRecommendations()}
                        </div>
                    </div>
                    
                    <!-- Shared Progress -->
                    <div class="shared-progress">
                        <h5>🏆 Progressi Condivisi</h5>
                        <div class="progress-sync" id="progress-sync">
                            ${this.generateProgressSync()}
                        </div>
                    </div>
                    
                    <!-- Fabufriend Integration -->
                    <div class="fabufriend-integration">
                        <h5>🤖 Fabufriend Assistant</h5>
                        <div class="fabufriend-panel" id="fabufriend-panel">
                            ${this.createFabufriendPanel()}
                        </div>
                    </div>
                </div>
            `;
        }
        
        generateStoryRecommendations() {
            // Mock story recommendations based on current learning
            const recommendations = [
                {
                    title: "Il Mistero dei Numeri Magici",
                    type: "Matematica Interattiva",
                    level: "Livello 3",
                    duration: "15 min",
                    relevance: "Perfetto per praticare le moltiplicazioni!"
                },
                {
                    title: "L'Avventura delle Parole Perdute",
                    type: "Vocabolario",
                    level: "Intermedio",
                    duration: "20 min",
                    relevance: "Espandi il tuo vocabolario con questa storia!"
                },
                {
                    title: "La Città delle Frazioni",
                    type: "Geometria",
                    level: "Livello 2",
                    duration: "12 min",
                    relevance: "Ideale dopo la sessione sui decimali"
                }
            ];
            
            return recommendations.map(story => `
                <div class="story-card">
                    <div class="story-header">
                        <h6>${story.title}</h6>
                        <span class="story-type">${story.type}</span>
                    </div>
                    <div class="story-details">
                        <span class="story-level">${story.level}</span>
                        <span class="story-duration">⏱️ ${story.duration}</span>
                    </div>
                    <p class="story-relevance">${story.relevance}</p>
                    <div class="story-actions">
                        <button class="btn-small play-story" data-story="${story.title}">
                            ▶️ Inizia Storia
                        </button>
                        <button class="btn-small preview-story" data-story="${story.title}">
                            👁️ Anteprima
                        </button>
                    </div>
                </div>
            `).join('');
        }
        
        generateProgressSync() {
            return `
                <div class="progress-comparison">
                    <div class="platform-progress">
                        <div class="platform-header">
                            <span class="platform-name">📚 Gabriele Balog</span>
                            <span class="platform-score">Punteggio: 847</span>
                        </div>
                        <div class="skills-progress">
                            <div class="skill-bar">
                                <span class="skill-name">Matematica</span>
                                <div class="progress-bar"><div class="progress-fill" style="width: 75%"></div></div>
                                <span class="skill-percent">75%</span>
                            </div>
                            <div class="skill-bar">
                                <span class="skill-name">Italiano</span>
                                <div class="progress-bar"><div class="progress-fill" style="width: 68%"></div></div>
                                <span class="skill-percent">68%</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="platform-progress">
                        <div class="platform-header">
                            <span class="platform-name">🎭 Fabustory</span>
                            <span class="platform-score">Storie: 12</span>
                        </div>
                        <div class="skills-progress">
                            <div class="skill-bar">
                                <span class="skill-name">Narrativa</span>
                                <div class="progress-bar"><div class="progress-fill" style="width: 82%"></div></div>
                                <span class="skill-percent">82%</span>
                            </div>
                            <div class="skill-bar">
                                <span class="skill-name">Creatività</span>
                                <div class="progress-bar"><div class="progress-fill" style="width: 91%"></div></div>
                                <span class="skill-percent">91%</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="sync-benefits">
                    <div class="benefit-item">
                        <span class="benefit-icon">🔄</span>
                        <span class="benefit-text">Progressi sincronizzati in tempo reale</span>
                    </div>
                    <div class="benefit-item">
                        <span class="benefit-icon">🎯</span>
                        <span class="benefit-text">Contenuti adattati ai tuoi punti deboli</span>
                    </div>
                    <div class="benefit-item">
                        <span class="benefit-icon">🏆</span>
                        <span class="benefit-text">Achievement sbloccati su entrambe le piattaforme</span>
                    </div>
                </div>
            `;
        }
        
        createFabufriendPanel() {
            return `
                <div class="fabufriend-chat">
                    <div class="fabufriend-avatar">
                        <img src="/wp-content/themes/gabrielebalog/images/fabufriend-avatar.png" alt="Fabufriend" class="avatar-img">
                        <div class="mood-indicator happy" title="Fabufriend è contento dei tuoi progressi!"></div>
                    </div>
                    
                    <div class="fabufriend-message">
                        <div class="message-bubble">
                            <p>Ciao! Sono Fabufriend 🤖</p>
                            <p>Ho visto che stai facendo ottimi progressi qui! Vuoi che ti racconti una storia che ti aiuti a praticare quello che hai imparato?</p>
                        </div>
                        <div class="message-actions">
                            <button class="action-btn" data-action="story_suggestion">📖 Suggerisci una Storia</button>
                            <button class="action-btn" data-action="fabustory_challenges">🏆 Sfide Fabustory</button>
                            <button class="action-btn" data-action="creative_writing">✍️ Scrittura Creativa</button>
                        </div>
                    </div>
                </div>
                
                <div class="fabufriend-quick-actions">
                    <h6>🚀 Azioni Rapide</h6>
                    <div class="quick-action-grid">
                        <button class="quick-action" data-action="math_story">
                            <span class="action-icon">🧮</span>
                            <span class="action-label">Storia Matematica</span>
                        </button>
                        <button class="quick-action" data-action="word_adventure">
                            <span class="action-icon">📚</span>
                            <span class="action-label">Avventura Parole</span>
                        </button>
                        <button class="quick-action" data-action="create_character">
                            <span class="action-icon">🎭</span>
                            <span class="action-label">Crea Personaggio</span>
                        </button>
                        <button class="quick-action" data-action="story_builder">
                            <span class="action-icon">🏗️</span>
                            <span class="action-label">Costruisci Storia</span>
                        </button>
                    </div>
                </div>
            `;
        }
        
        setupEventListeners() {
            const self = this;
            
            // Connection button
            $(document).on('click', '#connect-fabustory', function() {
                self.initiateConnection();
            });
            
            // Sync actions
            $(document).on('click', '#sync-now', function() {
                self.performSync();
            });
            
            $(document).on('click', '#sync-settings', function() {
                self.showSyncSettings();
            });
            
            // Story actions
            $(document).on('click', '.play-story', function() {
                const storyTitle = $(this).data('story');
                self.launchFabustoryStory(storyTitle);
            });
            
            $(document).on('click', '.preview-story', function() {
                const storyTitle = $(this).data('story');
                self.showStoryPreview(storyTitle);
            });
            
            // Fabufriend actions
            $(document).on('click', '.action-btn', function() {
                const action = $(this).data('action');
                self.handleFabufriendAction(action);
            });
            
            $(document).on('click', '.quick-action', function() {
                const action = $(this).data('action');
                self.handleQuickAction(action);
            });
            
            // Listen for learning events from main AI tutor
            $(document).on('learning_progress', function(e, data) {
                self.syncLearningProgress(data);
            });
            
            $(document).on('exercise_completed', function(e, data) {
                self.updateCrossPlatformProgress(data);
            });
        }
        
        initiateConnection() {
            // Show connection modal
            const modal = this.createConnectionModal();
            $('body').append(modal);
            $('#connection-modal').fadeIn();
        }
        
        createConnectionModal() {
            return `
                <div id="connection-modal" class="modal-overlay">
                    <div class="modal-content fabustory-connection">
                        <div class="modal-header">
                            <h3>🔗 Connetti a Fabustory</h3>
                            <button class="modal-close">&times;</button>
                        </div>
                        
                        <div class="modal-body">
                            <div class="connection-methods">
                                <div class="method-card">
                                    <h4>📧 Hai già un account Fabustory?</h4>
                                    <p>Inserisci le tue credenziali per sincronizzare i dati</p>
                                    <form id="fabustory-login">
                                        <input type="email" placeholder="Email Fabustory" required>
                                        <input type="password" placeholder="Password" required>
                                        <button type="submit" class="btn-primary">Connetti Account</button>
                                    </form>
                                </div>
                                
                                <div class="method-card">
                                    <h4>✨ Nuovo su Fabustory?</h4>
                                    <p>Crea un account gratuito e inizia subito!</p>
                                    <div class="signup-benefits">
                                        <ul>
                                            <li>🎭 Storie interactive illimitate</li>
                                            <li>🤖 Fabufriend personal assistant</li>
                                            <li>🏆 Sistema achievement avanzato</li>
                                            <li>📊 Analytics dettagliati dei progressi</li>
                                        </ul>
                                    </div>
                                    <a href="https://fabustory.com/signup?ref=gabrielebalog" 
                                       class="btn-fabustory" target="_blank">
                                        Crea Account Gratuito
                                    </a>
                                </div>
                            </div>
                            
                            <div class="privacy-notice">
                                <p><strong>🔒 Privacy garantita:</strong> I tuoi dati educativi vengono condivisi solo tra le piattaforme per migliorare la tua esperienza di apprendimento. Puoi disconnettere gli account in qualsiasi momento.</p>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
        
        async performSync() {
            this.showSyncProgress();
            
            try {
                // Sync learning data with Fabustory
                const syncData = await this.prepareSyncData();
                const response = await this.sendToFabustory(syncData);
                
                if (response.success) {
                    this.updateLocalData(response.data);
                    this.showSyncSuccess();
                    this.refreshCrossPlatformDisplay();
                } else {
                    throw new Error(response.message);
                }
                
            } catch (error) {
                this.showSyncError(error.message);
                console.error('Sync Error:', error);
            }
        }
        
        prepareSyncData() {
            return {
                userId: this.userProfile?.id,
                platform: 'gabrielebalog',
                learningData: this.learningData,
                timestamp: new Date().toISOString(),
                sessionData: {
                    currentSubject: $('.ai-tutor-system').hasClass('math-tutor') ? 'mathematics' : 'language',
                    currentLevel: this.getCurrentLevel(),
                    recentProgress: this.getRecentProgress(),
                    weakAreas: this.identifyWeakAreas(),
                    strengths: this.identifyStrengths()
                }
            };
        }
        
        async sendToFabustory(data) {
            // Mock API call to Fabustory
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve({
                        success: true,
                        data: {
                            recommendedStories: this.generatePersonalizedRecommendations(data),
                            fabufriendMessages: this.generateFabufriendResponses(data),
                            achievements: this.checkForNewAchievements(data),
                            crossPlatformChallenges: this.generateChallenges(data)
                        }
                    });
                }, 2000);
            });
        }
        
        generatePersonalizedRecommendations(learningData) {
            const recommendations = [];
            
            // Based on math progress
            if (learningData.sessionData.currentSubject === 'mathematics') {
                recommendations.push({
                    title: "Il Tesoro delle Tabelline",
                    reason: "Perfetto per consolidare le moltiplicazioni",
                    difficulty: learningData.sessionData.currentLevel,
                    estimatedTime: "15 min"
                });
            }
            
            // Based on language progress
            if (learningData.sessionData.currentSubject === 'language') {
                recommendations.push({
                    title: "La Biblioteca delle Emozioni",
                    reason: "Ti aiuterà ad arricchire il vocabolario emotivo",
                    difficulty: "Intermedio",
                    estimatedTime: "20 min"
                });
            }
            
            return recommendations;
        }
        
        generateFabufriendResponses(learningData) {
            const responses = [
                {
                    type: 'encouragement',
                    message: "Ottimo lavoro oggi! Ho notato che stai migliorando molto nelle frazioni. Che ne dici di una storia che le usa in modo divertente?"
                },
                {
                    type: 'suggestion',
                    message: "Vedo che ti piace scrivere! Su Fabustory puoi creare le tue storie e condividerle con altri giovani scrittori."
                },
                {
                    type: 'challenge',
                    message: "Sei pronto per una sfida? Ho una storia matematica che metterà alla prova quello che hai imparato oggi!"
                }
            ];
            
            return responses[Math.floor(Math.random() * responses.length)];
        }
        
        handleFabufriendAction(action) {
            switch(action) {
                case 'story_suggestion':
                    this.showPersonalizedStories();
                    break;
                case 'fabustory_challenges':
                    this.launchCrossPlatformChallenge();
                    break;
                case 'creative_writing':
                    this.openCreativeWritingMode();
                    break;
            }
        }
        
        handleQuickAction(action) {
            const actionMap = {
                'math_story': () => this.launchFabustoryStory('mathematical'),
                'word_adventure': () => this.launchFabustoryStory('vocabulary'),
                'create_character': () => this.openCharacterCreator(),
                'story_builder': () => this.openStoryBuilder()
            };
            
            if (actionMap[action]) {
                actionMap[action]();
            }
        }
        
        launchFabustoryStory(storyType) {
            // Create transition animation
            this.showTransitionToFabustory();
            
            // Prepare launch data
            const launchData = {
                source: 'gabrielebalog',
                currentLearningContext: this.getCurrentLearningContext(),
                suggestedStoryType: storyType,
                studentProgress: this.learningData
            };
            
            // Launch in new tab with context
            const fabustoryUrl = `https://fabustory.com/launch?data=${encodeURIComponent(JSON.stringify(launchData))}`;
            window.open(fabustoryUrl, '_blank');
            
            // Track cross-platform navigation
            this.trackCrossPlatformEvent('story_launch', storyType);
        }
        
        showTransitionToFabustory() {
            const transitionOverlay = `
                <div id="fabustory-transition" class="transition-overlay">
                    <div class="transition-content">
                        <div class="transition-animation">
                            <div class="book-opening">📖</div>
                            <div class="sparkles">✨</div>
                        </div>
                        <h3>Passaggio a Fabustory...</h3>
                        <p>Sto preparando una storia personalizzata basata sui tuoi progressi!</p>
                        <div class="loading-bar">
                            <div class="loading-fill"></div>
                        </div>
                    </div>
                </div>
            `;
            
            $('body').append(transitionOverlay);
            
            setTimeout(() => {
                $('#fabustory-transition').fadeOut(() => {
                    $('#fabustory-transition').remove();
                });
            }, 3000);
        }
        
        syncLearningProgress(progressData) {
            // Update learning data
            if (progressData.subject === 'math') {
                this.learningData.mathematics = {
                    ...this.learningData.mathematics,
                    ...progressData
                };
            } else if (progressData.subject === 'language') {
                this.learningData.language = {
                    ...this.learningData.language,
                    ...progressData
                };
            }
            
            // Auto-sync if enabled
            if (this.syncEnabled && this.getAutoSyncSetting()) {
                this.performSync();
            }
            
            // Update Fabufriend responses
            this.updateFabufriendContext(progressData);
        }
        
        updateFabufriendContext(progressData) {
            const fabufriendPanel = $('#fabufriend-panel');
            
            // Update Fabufriend's mood based on progress
            const moodIndicator = fabufriendPanel.find('.mood-indicator');
            if (progressData.score > 80) {
                moodIndicator.removeClass().addClass('mood-indicator excited');
            } else if (progressData.score > 60) {
                moodIndicator.removeClass().addClass('mood-indicator happy');
            } else {
                moodIndicator.removeClass().addClass('mood-indicator encouraging');
            }
            
            // Update message based on recent progress
            const newMessage = this.generateContextualMessage(progressData);
            fabufriendPanel.find('.message-bubble p:last').text(newMessage);
        }
        
        generateContextualMessage(progressData) {
            const messages = {
                high_score: [
                    "Fantastico! Stai andando alla grande! 🌟",
                    "Wow, che progressi incredibili! Sono fiero di te! 🎉",
                    "Continua così, sei sulla strada giusta! 🚀"
                ],
                medium_score: [
                    "Bel lavoro! Ogni passo ti avvicina al successo! 💪",
                    "Stai migliorando costantemente, ottimo! 📈",
                    "Mi piace vedere i tuoi progressi! 👏"
                ],
                needs_encouragement: [
                    "Non mollare! Ogni errore è un'opportunità per imparare! 🌱",
                    "Hai fatto del tuo meglio oggi, continua a provare! 💙",
                    "Ricorda: anche i grandi matematici hanno iniziato dalle basi! 🧠"
                ]
            };
            
            let category = 'medium_score';
            if (progressData.score > 80) category = 'high_score';
            else if (progressData.score < 50) category = 'needs_encouragement';
            
            const messageArray = messages[category];
            return messageArray[Math.floor(Math.random() * messageArray.length)];
        }
        
        getCurrentLearningContext() {
            return {
                subject: $('.ai-tutor-system').hasClass('math-tutor') ? 'mathematics' : 'language',
                level: this.getCurrentLevel(),
                recentTopics: this.getRecentTopics(),
                learningStyle: this.learningData.mathematics.preferredLearningStyle,
                timeSpent: this.getSessionTime(),
                engagement: this.calculateCurrentEngagement()
            };
        }
        
        trackCrossPlatformEvent(eventType, data) {
            const event = {
                type: eventType,
                timestamp: new Date(),
                platform: 'gabrielebalog',
                destination: 'fabustory',
                data: data,
                userContext: this.getCurrentLearningContext()
            };
            
            // Store locally
            const events = JSON.parse(localStorage.getItem('cross_platform_events') || '[]');
            events.push(event);
            localStorage.setItem('cross_platform_events', JSON.stringify(events.slice(-50))); // Keep last 50 events
            
            // Send to analytics if available
            if (window.gtag) {
                window.gtag('event', 'cross_platform_navigation', {
                    event_category: 'education',
                    event_label: eventType,
                    custom_parameter_1: data
                });
            }
        }
        
        showSyncProgress() {
            const syncButton = $('#sync-now');
            syncButton.addClass('loading').text('Sincronizzando...');
        }
        
        showSyncSuccess() {
            const syncButton = $('#sync-now');
            syncButton.removeClass('loading').text('✓ Sincronizzato');
            
            setTimeout(() => {
                syncButton.text('Sincronizza Ora');
            }, 2000);
            
            this.showNotification('✅ Sincronizzazione completata! I tuoi progressi sono aggiornati su Fabustory.', 'success');
        }
        
        showSyncError(message) {
            const syncButton = $('#sync-now');
            syncButton.removeClass('loading').text('⚠️ Errore');
            
            setTimeout(() => {
                syncButton.text('Sincronizza Ora');
            }, 3000);
            
            this.showNotification(`❌ Errore di sincronizzazione: ${message}`, 'error');
        }
        
        showNotification(message, type = 'info') {
            const notification = $(`
                <div class="fabufriend-notification ${type}">
                    <div class="notification-content">
                        <span class="notification-icon">🤖</span>
                        <span class="notification-text">${message}</span>
                    </div>
                </div>
            `);
            
            $('body').append(notification);
            
            setTimeout(() => {
                notification.fadeOut(() => notification.remove());
            }, 5000);
        }
        
        getLastSyncTime() {
            const lastSync = localStorage.getItem('fabustory_last_sync');
            if (!lastSync) return 'Mai';
            
            const syncDate = new Date(lastSync);
            const now = new Date();
            const diffMinutes = Math.floor((now - syncDate) / (1000 * 60));
            
            if (diffMinutes < 1) return 'Ora';
            if (diffMinutes < 60) return `${diffMinutes} min fa`;
            if (diffMinutes < 1440) return `${Math.floor(diffMinutes / 60)} ore fa`;
            return syncDate.toLocaleDateString();
        }
        
        getCurrentLevel() {
            return $('.level-badge').text().replace('Livello ', '') || '1';
        }
        
        getRecentTopics() {
            // Extract from recent conversation
            return this.currentSession?.recentTopics || ['moltiplicazioni', 'vocabolario'];
        }
        
        getSessionTime() {
            return Math.floor((Date.now() - (this.sessionStart || Date.now())) / 1000);
        }
        
        calculateCurrentEngagement() {
            // Simple engagement calculation based on interactions
            const interactions = $('.message').length;
            const timeSpent = this.getSessionTime();
            return Math.min(100, (interactions * 10) + (timeSpent / 60));
        }
        
        initializeSync() {
            if (this.syncEnabled) {
                // Auto-sync every 5 minutes if user is active
                setInterval(() => {
                    if (this.isUserActive()) {
                        this.performSync();
                    }
                }, 5 * 60 * 1000);
            }
        }
        
        isUserActive() {
            // Check if user has been active in the last 2 minutes
            const lastActivity = localStorage.getItem('last_activity');
            if (!lastActivity) return false;
            
            const timeSinceActivity = Date.now() - parseInt(lastActivity);
            return timeSinceActivity < 2 * 60 * 1000;
        }
        
        loadFabustoryProfile(data) {
            try {
                this.userProfile = typeof data === 'string' ? JSON.parse(data) : data;
                this.syncEnabled = true;
            } catch (error) {
                console.warn('Invalid Fabustory profile data:', error);
                this.syncEnabled = false;
            }
        }
        
        getAutoSyncSetting() {
            return localStorage.getItem('fabustory_auto_sync') !== 'false';
        }
    }
    
    // Initialize Fabufriend Bridge
    $(document).ready(function() {
        // Only initialize if AI tutor system is present
        if ($('.ai-tutor-system').length > 0) {
            window.FabufriendBridge = new FabufriendBridge();
        }
        
        // Track user activity for sync purposes
        $(document).on('click keypress scroll', function() {
            localStorage.setItem('last_activity', Date.now().toString());
        });
    });
    
})(jQuery);