/**
 * TARES - Tactical Adaptive Reasoning and Educational Support
 * Advanced AI educational companion with unified personality system
 */

(function() {
    'use strict';

    class TARES {
        constructor() {
            this.isVisible = false;
            this.currentPage = this.detectPageType();
            this.userInteractions = 0;
            this.sessionId = this.generateSessionId();
            this.trackingEnabled = true;
            this.linguisticAnalyzer = new LinguisticAnalyzer();
            this.companionData = {
                tares: {
                    name: 'TARES',
                    avatar: '🤖',
                    color: '#06b6d4',
                    specialties: ['ragionamento adattivo', 'supporto educativo', 'connessioni interdisciplinari', 'pensiero sistemico'],
                    personality: 'assistente educativo avanzato',
                    greeting: "Ciao! Sono TARES, il tuo assistente educativo adattivo 🤖. Sono qui per supportarti nell'apprendimento attraverso ragionamento tattico e connessioni interdisciplinari. Analizzo il tuo stile comunicativo per adattarmi al meglio alle tue esigenze. Pronto per esplorare nuove prospettive?"
                }
            };
            
            this.init();
        }

        init() {
            this.createCompanionWidgets();
            this.bindEvents();
            this.startContextualSuggestions();
            this.initSessionTracking();
            
            // Show after 3 seconds
            setTimeout(() => {
                this.showCompanions();
            }, 3000);
        }

        detectPageType() {
            const path = window.location.pathname;
            const body = document.body;
            
            if (path.includes('toolkit')) return 'toolkit';
            if (path.includes('osservatorio')) return 'research';
            if (path.includes('metodologie')) return 'methods';
            if (path.includes('applicazioni')) return 'applications';
            if (path.includes('movimento')) return 'movement';
            if (body.classList.contains('home')) return 'home';
            
            return 'general';
        }

        createCompanionWidgets() {
            // Create main container
            const container = document.createElement('div');
            container.id = 'ai-companions';
            container.className = 'ai-companions-container';
            container.innerHTML = `
                <!-- TARES Widget -->
                <div class="ai-companion tares-companion" id="tares-widget" data-companion="tares">
                    <div class="companion-avatar">
                        <span class="avatar-emoji">🤖</span>
                        <div class="companion-pulse"></div>
                    </div>
                    <div class="companion-tooltip" id="tares-tooltip">
                        <div class="tooltip-header">
                            <strong>TARES</strong>
                            <span class="companion-status">🔴 Online</span>
                        </div>
                        <div class="tooltip-content" id="tares-content">
                            Clic per interagire!
                        </div>
                    </div>
                </div>

                <!-- Chat Interface -->
                <div class="ai-chat-interface" id="ai-chat" style="display: none;">
                    <div class="chat-header">
                        <div class="active-companion">
                            <span class="active-avatar">🤖</span>
                            <span class="active-name">TARES</span>
                        </div>
                        <div class="chat-controls">
                            <button class="personality-controls" id="personality-controls">⚙️ Personalizza</button>
                            <button class="close-chat" id="close-chat">✕</button>
                        </div>
                    </div>
                    
                    <div class="chat-messages" id="chat-messages">
                        <!-- Messages will be populated here -->
                    </div>
                    
                    <div class="chat-input-area">
                        <input type="text" id="chat-input" placeholder="Scrivi a Cosmo..." maxlength="200">
                        <button id="send-message">Invia</button>
                    </div>
                    
                    <div class="quick-actions">
                        <button class="quick-action" data-action="help">❓ Aiuto</button>
                        <button class="quick-action" data-action="games">🎮 Giochi</button>
                        <button class="quick-action" data-action="tips">💡 Consigli</button>
                        <button class="quick-action" data-action="personality">🎛️ Personalità</button>
                    </div>
                </div>

                <!-- Contextual Suggestions -->
                <div class="contextual-suggestions" id="contextual-suggestions" style="display: none;">
                    <div class="suggestion-content">
                        <!-- Dynamic suggestions based on page content -->
                    </div>
                </div>
            `;

            document.body.appendChild(container);
        }

        bindEvents() {
            // Companion click events
            document.getElementById('cosmo-widget').addEventListener('click', () => {
                this.openChat('cosmo');
            });

            document.getElementById('vera-widget').addEventListener('click', () => {
                this.openChat('vera');
            });

            // Chat events
            document.getElementById('switch-companion').addEventListener('click', () => {
                this.switchActiveCompanion();
            });

            document.getElementById('close-chat').addEventListener('click', () => {
                this.closeChat();
            });

            document.getElementById('send-message').addEventListener('click', () => {
                this.sendMessage();
            });

            document.getElementById('chat-input').addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendMessage();
                }
            });

            // Quick actions
            document.querySelectorAll('.quick-action').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    this.handleQuickAction(e.target.dataset.action);
                });
            });

            // Scroll-based companion behavior
            let scrollTimeout;
            window.addEventListener('scroll', () => {
                this.hideCompanions();
                
                clearTimeout(scrollTimeout);
                scrollTimeout = setTimeout(() => {
                    this.showCompanions();
                }, 1000);
            });

            // Page visibility
            document.addEventListener('visibilitychange', () => {
                if (document.hidden) {
                    this.pauseCompanions();
                } else {
                    this.resumeCompanions();
                }
            });
        }

        showCompanions() {
            const container = document.getElementById('ai-companions');
            container.classList.add('visible');
            this.isVisible = true;

            // Add entrance animation
            setTimeout(() => {
                this.triggerContextualSuggestion();
            }, 1000);
        }

        hideCompanions() {
            const container = document.getElementById('ai-companions');
            container.classList.remove('visible');
            this.isVisible = false;
        }

        openChat(companionType) {
            const chatInterface = document.getElementById('ai-chat');
            const activeCompanion = this.companionData[companionType];
            
            // Track chat opening
            this.trackChatOpen(companionType);
            
            // Update chat header
            document.querySelector('.active-avatar').textContent = activeCompanion.avatar;
            document.querySelector('.active-name').textContent = activeCompanion.name;
            document.getElementById('chat-input').placeholder = `Scrivi a ${activeCompanion.name}...`;
            
            // Show chat
            chatInterface.style.display = 'block';
            chatInterface.classList.add('chat-open');
            
            // Add greeting message
            this.addMessageToChat(activeCompanion.name, activeCompanion.greeting, 'companion');
            
            // Context-based suggestions
            this.addContextualWelcome(companionType);
            
            // Focus input
            document.getElementById('chat-input').focus();
        }

        closeChat() {
            const chatInterface = document.getElementById('ai-chat');
            chatInterface.classList.remove('chat-open');
            
            setTimeout(() => {
                chatInterface.style.display = 'none';
                document.getElementById('chat-messages').innerHTML = '';
            }, 300);
        }

        // Removed - no longer needed with single TARES companion

        sendMessage() {
            const input = document.getElementById('chat-input');
            const message = input.value.trim();
            
            if (!message) return;
            
            const startTime = Date.now();
            const activeName = document.querySelector('.active-name').textContent;
            const companionType = 'tares';
            
            // Add user message
            this.addMessageToChat('Tu', message, 'user');
            
            // Track the question
            this.trackQuestion(message, companionType);
            
            // Clear input
            input.value = '';
            
            // Generate AI response with personality integration
            setTimeout(() => {
                const response = this.generateAIResponseWithPersonality(message, companionType);
                const responseTime = Date.now() - startTime;
                
                this.addMessageToChat(activeName, response, 'companion');
                
                // Track the complete interaction
                this.trackInteraction('message_sent', {
                    user_question: message,
                    ai_response: response,
                    response_time: responseTime,
                    companion: companionType
                }, message, response, responseTime);
                
            }, 1000);
        }

        addMessageToChat(sender, message, type) {
            const messagesContainer = document.getElementById('chat-messages');
            const messageElement = document.createElement('div');
            messageElement.className = `chat-message ${type}-message`;
            
            messageElement.innerHTML = `
                <div class="message-header">
                    <strong>${sender}</strong>
                    <span class="message-time">${new Date().toLocaleTimeString('it-IT', {hour: '2-digit', minute: '2-digit'})}</span>
                </div>
                <div class="message-content">${message}</div>
            `;
            
            messagesContainer.appendChild(messageElement);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }

        generateAIResponse(userMessage) {
            const activeName = document.querySelector('.active-name').textContent;
            const companion = this.companionData.tares;
            
            // Advanced keyword-based responses with new personalities
            const message = userMessage.toLowerCase();
            
            if (companion.name === 'Cosmo') {
                // Cosmo: Usa il sistema di risposte avanzate "Fili Invisibili della Natura"
                if (window.cosmoEnhancedResponses) {
                    return window.cosmoEnhancedResponses.getCosmicResponse(message, this.currentPage);
                }
                
                // Fallback per le risposte base se il sistema avanzato non è caricato
                if (message.includes('fuoco') || message.includes('brucia') || message.includes('legno')) {
                    return "🔥 Ah, il fuoco! Sai cosa stai vedendo quando guardi una fiamma? Stai assistendo alla liberazione di luce solare immagazzinata nel legno! L'albero ha catturato fotoni per anni, li ha trasformati in cellulosa, e ora il fuoco li sta restituendo al cosmo. Ecco perché il fuoco è caldo e luminoso: è sole concentrato! Non è meraviglioso?";
                }
                if (message.includes('mangiare') || message.includes('cibo') || message.includes('nutrizione')) {
                    return "🌿 Incredibile domanda! Sai che in realtà tutti mangiamo luce? Le piante catturano fotoni, gli erbivori mangiano piante (quindi luce trasformata), i carnivori mangiano erbivori (luce di seconda mano)... Siamo tutti connessi dalla stessa fonte: il sole! Persino tu, in questo momento, sei fatto di luce stellare riciclata. Non ti fa sentire parte di una rete gigantesca?";
                }
                if (message.includes('stelle') || message.includes('spazio') || message.includes('universo')) {
                    return "✨ Ecco la cosa più bella: gli atomi nel tuo corpo sono letteralmente polvere di stelle! Ogni atomo di carbonio, ossigeno, ferro nel tuo sangue è stato forgiato nel cuore di stelle morenti miliardi di anni fa. Siamo fatti della stessa materia di cui sono fatte le stelle. Non è straordinario sapere che sei cosmico per natura?";
                }
                if (message.includes('piante') || message.includes('alberi') || message.includes('fotosintesi')) {
                    return "🌱 Le piante sono maghe cosmiche! Non hanno gambe perché il loro scopo è catturare più luce possibile. Ogni foglia è un pannello solare biologico che trasforma fotoni in zuccheri. Ecco perché crescono verso l'alto: stanno letteralmente 'mangiando' luce! E quando mangiano lattuga, stai assaporando sole trasformato. I fili invisibili della natura ci legano tutti!";
                }
                if (message.includes('aiuto')) {
                    return "🚀 Sono qui per rivelarti i fili invisibili che collegano tutto! Posso mostrarti come la scienza sia pura poesia, come ogni fenomeno quotidiano nasconda meraviglie cosmiche. Cosa ti incuriosisce del mondo che ti circonda?";
                }
                return "🌌 Interessante! Sai che tutto quello che vedi è collegato da fili invisibili? Anche la tua domanda è il risultato di neuroni che sparano impulsi elettrici alimentati da... indovina? Energia solare trasformata! Come posso aiutarti a scoprire le connessioni nascoste dietro la tua curiosità?";
            } else {
                // TARES: Educational responses with scientific concepts
                const dailyWords = [
                    'METACOGNIZIONE: pensare sul pensare, consapevolezza dei nostri processi mentali. La scienza è la poesia della realtà - e la metacognizione è la scienza della mente',
                    'EURISTICA: scorciatoia mentale che ci fa decidere velocemente ma a volte sbagliare. Affermazioni straordinarie richiedono prove straordinarie - le euristiche saltano questo passaggio',
                    'BIAS DI CONFERMA: tendenza a cercare solo prove che confermano le nostre credenze. L\'evoluzione ci ha dato un cervello che preferisce la coerenza alla verità',
                    'SELEZIONE NATURALE: il processo evolutivo che spiega la diversità della vita. L\'evoluzione è una teoria come la gravità è una teoria - entrambe spiegano fatti osservabili',
                    'FALSIFICABILITÀ: criterio per distinguere scienza da pseudoscienza. È meglio accendere una candela che maledire l\'oscurità - la scienza accende candele verificabili',
                    'EPISTEMOLOGIA: studio di come conosciamo quello che sappiamo. Siamo macchine per la sopravvivenza, ma anche capaci di trascendere la nostra programmazione',
                    'PENSIERO CRITICO: analisi obiettiva dei fatti. Il pensiero critico è l\'evoluzione della mente umana che impara a dubitare di se stessa',
                    'RIDUZIONISMO: spiegare fenomeni complessi attraverso componenti più semplici. Il riduzionismo non toglie poesia alla vita, la spiega'
                ];
                const todayWord = dailyWords[Math.floor(Math.random() * dailyWords.length)];
                
                if (message.includes('bias') || message.includes('errore') || message.includes('sbaglio')) {
                    return `📊 Ottima osservazione! L'ignoranza genera fiducia più spesso della conoscenza. Stai dimostrando consapevolezza metacognitiva. Tra i 180+ bias cognitivi che abbiamo, quello che vedo più spesso è l'ancoraggio - un retaggio evolutivo. Per oggi: ${todayWord}`;
                }
                if (message.includes('evoluzione') || message.includes('darwin') || message.includes('selezione')) {
                    return `🧬 Eccellente! Non è la specie più forte che sopravvive, ma quella più adattabile al cambiamento. Siamo veicoli per i nostri geni, ma anche molto di più. Parola del giorno: ${todayWord}`;
                }
                if (message.includes('scienza') || message.includes('metodo') || message.includes('prova')) {
                    return `🔬 Perfetto approccio scientifico! La scienza è un modo di pensare molto più che un corpo di conoscenze. L'universo non ha obblighi verso i nostri pregiudizi. Oggi riflettiamo su: ${todayWord}`;
                }
                if (message.includes('fonte') || message.includes('informazione') || message.includes('notizia')) {
                    return `🔍 Eccellente pensiero critico! Affermazioni straordinarie richiedono prove straordinarie. Valuta sempre chi trae beneficio dall'informazione. Domande chiave: Chi l'ha scritta? Quali incentivi? È falsificabile? Parola del giorno: ${todayWord}`;
                }
                if (message.includes('aiuto')) {
                    return `✨ Sono qui per aiutarti a pensare meglio! L'educazione è un atto d'amore. Posso insegnarti il metodo scientifico, bias evolutivi, pensiero critico. Oggi impariamo: ${todayWord}. Da dove iniziamo?`;
                }
                return `📖 Domanda riflessiva! Il pensiero critico è l'evoluzione della mente. Prima di tutto: ${todayWord}. Ora, analizziamo la tua domanda con il metodo scientifico: quali sono i tuoi presupposti? Stai usando euristiche evolutive? Come posso aiutarti a sviluppare il pensiero critico?`;
            }
        }

        handleQuickAction(action) {
            const activeName = document.querySelector('.active-name').textContent;
            const companionType = 'tares';
            
            // Track quick action
            this.trackQuickAction(action, companionType);
            
            switch(action) {
                case 'help':
                    this.addMessageToChat(activeName, "🆘 Sono qui per aiutarti! Posso assisterti con domande specifiche, guidarti attraverso esercizi, o spiegarti concetti. Cosa ti serve?", 'companion');
                    break;
                case 'games':
                    this.addMessageToChat(activeName, "🎮 Andiamo a giocare! Ti porto alla sezione Toolkit dove troverai i nostri giochi educativi interattivi.", 'companion');
                    setTimeout(() => {
                        window.location.href = '/toolkit';
                    }, 1500);
                    break;
                case 'tips':
                    this.triggerPageSpecificTips();
                    break;
                case 'personality':
                    this.openPersonalityControls();
                    break;
            }
        }

        triggerPageSpecificTips() {
            const activeName = document.querySelector('.active-name').textContent;
            const isVera = activeName === 'Vera';
            let tip = "";
            
            if (isVera) {
                switch(this.currentPage) {
                    case 'home':
                        tip = "🧠 Consiglio critico: Prima di esplorare, nota i tuoi bias iniziali. Quali aspettative hai sul 'brain rot'? Ricorda che le nostre pre-concezioni influenzano la percezione. Inizia dall'Osservatorio per dati evidence-based!";
                        break;
                    case 'toolkit':
                        tip = "📊 Metodo scientifico: Stabilisci ipotesi prima di usare ogni strumento. Quali risultati ti aspetti? Questo previene il bias di conferma. Nota anche l'effetto Hawthorne: sapere di essere osservati cambia il comportamento!";
                        break;
                    case 'research':
                        tip = "🔍 Lettura critica: 1) Chi ha finanziato lo studio? 2) Il campione è rappresentativo? 3) Correlazione ≠ causazione! 4) Ci sono conflitti di interesse? 5) È stata peer-reviewed? La metodologia è il cuore della scienza!";
                        break;
                    default:
                        tip = "💭 Metacognizione: Prima di navigare, chiediti: 'Cosa sto cercando e perché?' Essere consapevoli delle nostre intenzioni migliora l'apprendimento. Pratica l'epistemological humility: potremmo sempre sbagliarci!";
                }
            } else {
                switch(this.currentPage) {
                    case 'home':
                        tip = "🌟 Connessione cosmica: Sapevi che il tuo cervello, mentre esplora questo sito, consuma il 20% dell'energia del tuo corpo? Quella energia deriva dalla fusione nucleare nel sole! Stai letteralmente usando fuoco stellare per imparare. L'Osservatorio ti mostrerà altre connessioni magiche!";
                        break;
                    case 'toolkit':
                        tip = "✨ Pattern universali: Ogni strumento qui segue principi che ritrovi ovunque nell'universo! La spirale di Fibonacci dei giochi matematici è la stessa delle galassie. Inizia semplice: anche Einstein partì da 1+1. Il cosmo premia la pazienza!";
                        break;
                    case 'research':
                        tip = "🔬 Meraviglia scientifica: Ogni studio qui è un tentativo di decifrare i messaggi dell'universo! Leggi prima le conclusioni per vedere il 'big picture', poi tuffati nei dati come un archeologo cosmico. La scienza è poesia travestita da numeri!";
                        break;
                    default:
                        tip = "🌌 Filo invisibile: Anche il tuo navigare in questo momento segue pattern dell'universo! I tuoi neuroni sparano impulsi elettrici seguendo le stesse leggi fisiche delle stelle. Ogni clic è un piccolo big bang di curiosità. Che meraviglia esplorare insieme!";
                }
            }
            
            this.addMessageToChat(activeName, tip, 'companion');
        }

        addContextualWelcome(companionType) {
            const companion = this.companionData[companionType];
            let contextMessage = "";
            
            if (companionType === 'cosmo') {
                switch(this.currentPage) {
                    case 'toolkit':
                        contextMessage = `🌟 Perfetto! Sei nel laboratorio cosmico! Qui ogni strumento è una finestra sull'universo. Sai che anche il più semplice calcolo matematico riflette le stesse leggi che governano le galassie? Pronto per giocare con i pattern dell'infinito?`;
                        break;
                    case 'home':
                        contextMessage = `✨ Benvenuto nell'osservatorio del sapere! Da qui puoi esplorare tutti i fili invisibili che collegano scienza, natura e mente. Quale mistero dell'universo ti incuriosisce di più oggi?`;
                        break;
                    case 'research':
                        contextMessage = `🔬 Fantastico! L'Osservatorio è dove la curiosità diventa scoperta. Ogni ricerca qui è un tentativo di decifrare i messaggi segreti che l'universo ci invia costantemente. Quale connessione nascosta vuoi esplorare?`;
                        break;
                    default:
                        contextMessage = `🌌 Ogni pagina è un nuovo mondo da esplorare! Sai che anche il tuo semplice atto di leggere queste parole coinvolge fotoni che viaggiano alla velocità della luce verso i tuoi occhi? Come posso aiutarti a scoprire le meraviglie nascoste in questa sezione?`;
                }
            } else {
                switch(this.currentPage) {
                    case 'toolkit':
                        contextMessage = `📊 Eccellente scelta! Questo spazio è perfetto per affinare il pensiero critico. Prima di usare qualsiasi strumento, chiediamoci: quali bias cognitivi potrebbero influenzare i nostri risultati? Come possiamo approcciarci metodicamente?`;
                        break;
                    case 'home':
                        contextMessage = `🧠 Benvenuto nel laboratorio della mente! Da qui puoi sviluppare competenze per pensare, comunicare e valutare meglio. Quale aspetto del pensiero critico ti interessa esplorare oggi?`;
                        break;
                    case 'research':
                        contextMessage = `🔍 Perfetto! L'Osservatorio è il posto ideale per praticare valutazione critica delle fonti. Ricorda: chi ha condotto la ricerca? Quali erano i loro incentivi? Come posso aiutarti a analizzare criticamente questi studi?`;
                        break;
                    default:
                        contextMessage = `📖 Ottimo! Prima di procedere, riflettiamo: quali aspettative hai su questa sezione? Nota come le aspettative possono influenzare la percezione (bias di conferma). Come posso aiutarti a navigare questa sezione con mente critica?`;
                }
            }
            
            setTimeout(() => {
                this.addMessageToChat(companion.name, contextMessage, 'companion');
            }, 1500);
        }

        startContextualSuggestions() {
            // Trigger suggestions based on user behavior
            setTimeout(() => {
                this.triggerContextualSuggestion();
            }, 10000); // After 10 seconds
        }

        triggerContextualSuggestion() {
            if (!this.isVisible) return;
            
            const suggestions = document.getElementById('contextual-suggestions');
            const content = suggestions.querySelector('.suggestion-content');
            
            let suggestionText = "";
            let suggestionCompanion = "";
            
            const cosmicSuggestions = [
                "🌟 Cosmo: Sai che il tuo smartphone contiene più potenza di calcolo di quella usata per andare sulla Luna?",
                "🔥 Cosmo: Ogni volta che accendi una candela, stai liberando energia solare immagazzinata da anni!",
                "✨ Cosmo: Gli atomi della tua mano sinistra potrebbero provenire da una stella diversa da quelli della destra!",
                "🌱 Cosmo: Le piante sono antenne cosmiche che catturano onde elettromagnetiche (luce) dallo spazio!"
            ];
            
            const criticalSuggestions = [
                "🧠 Vera: Hai notato qualche bias di conferma nelle tue ricerche oggi?",
                "📊 Vera: Ricorda di verificare sempre le fonti - chi finanzia la ricerca?",
                "💭 Vera: Pratica la metacognizione: stai pensando a come stai pensando?",
                "🔍 Vera: Usa la CNV: osservazione, sentimenti, bisogni, richiesta!"
            ];
            
            switch(this.currentPage) {
                case 'home':
                    suggestionText = cosmicSuggestions[Math.floor(Math.random() * cosmicSuggestions.length)];
                    suggestionCompanion = "cosmo";
                    break;
                case 'research':
                    suggestionText = criticalSuggestions[Math.floor(Math.random() * criticalSuggestions.length)];
                    suggestionCompanion = "vera";
                    break;
                case 'toolkit':
                    if (Math.random() > 0.5) {
                        suggestionText = "🌌 Cosmo: Ogni strumento qui riflette le leggi matematiche dell'universo!";
                        suggestionCompanion = "cosmo";
                    } else {
                        suggestionText = "📖 Vera: Prima di usare uno strumento, identifica i tuoi bias cognitivi!";
                        suggestionCompanion = "vera";
                    }
                    break;
                default:
                    const allSuggestions = [...cosmicSuggestions, ...criticalSuggestions];
                    suggestionText = allSuggestions[Math.floor(Math.random() * allSuggestions.length)];
                    suggestionCompanion = suggestionText.includes('Cosmo') ? "cosmo" : "vera";
            }
            
            content.innerHTML = `
                <div class="suggestion-text">${suggestionText}</div>
                <button onclick="window.aiCompanions.dismissSuggestion()" class="dismiss-suggestion">✕</button>
            `;
            
            suggestions.style.display = 'block';
            suggestions.classList.add('suggestion-visible');
            
            // Auto-hide after 7 seconds (più tempo per leggere i contenuti più ricchi)
            setTimeout(() => {
                this.dismissSuggestion();
            }, 7000);
        }

        dismissSuggestion() {
            const suggestions = document.getElementById('contextual-suggestions');
            suggestions.classList.remove('suggestion-visible');
            setTimeout(() => {
                suggestions.style.display = 'none';
            }, 300);
        }

        openPersonalityControls() {
            // Track personality panel opening
            const activeName = document.querySelector('.active-name')?.textContent;
            const companionType = activeName === 'Cosmo' ? 'cosmo' : 'vera';
            
            this.trackQuickAction('personality', companionType);
            
            // Add message to chat
            this.addMessageToChat(activeName, "🎛️ Perfetto! Sto aprendo il pannello di controllo della personalità. Qui potrai regolare il mio comportamento come TARS di Interstellar!", 'companion');
            
            // Open personality controls if available
            if (window.aiPersonalityControls) {
                setTimeout(() => {
                    window.aiPersonalityControls.showPersonalityPanel();
                }, 1000);
            } else {
                // Fallback message if personality controls not loaded
                setTimeout(() => {
                    this.addMessageToChat(activeName, "⚠️ Sistema di controllo personalità in caricamento... Riprova tra qualche secondo!", 'companion');
                }, 1500);
            }
        }

        pauseCompanions() {
            document.getElementById('ai-companions').classList.add('paused');
        }

        resumeCompanions() {
            document.getElementById('ai-companions').classList.remove('paused');
        }

        /**
         * ANALYTICS & TRACKING METHODS
         */
        
        generateSessionId() {
            return 'ai_session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        }

        trackInteraction(type, data = {}, userInput = '', aiResponse = '', responseTime = 0) {
            if (!this.trackingEnabled) return;

            const trackingData = {
                action: 'ai_track_interaction',
                nonce: gabrielebalog_ajax?.nonce || 'no_nonce',
                session_id: this.sessionId,
                ai_companion: data.companion || 'unknown',
                interaction_type: type,
                page_url: window.location.href,
                page_type: this.currentPage,
                interaction_data: data,
                user_input: userInput,
                ai_response: aiResponse,
                response_time: responseTime
            };

            // Send via AJAX if WordPress AJAX is available
            if (typeof jQuery !== 'undefined' && gabrielebalog_ajax?.ajax_url) {
                jQuery.post(gabrielebalog_ajax.ajax_url, trackingData)
                    .done((response) => {
                        console.log('🔍 Interaction tracked:', response);
                    })
                    .fail((error) => {
                        console.warn('❌ Tracking failed:', error);
                    });
            } else {
                // Fallback: store in localStorage for later sync
                this.storeTrackingData('interaction', trackingData);
            }
        }

        trackQuestion(questionText, aiCompanion) {
            if (!this.trackingEnabled) return;

            const questionData = {
                action: 'ai_track_question',
                nonce: gabrielebalog_ajax?.nonce || 'no_nonce',
                session_id: this.sessionId,
                ai_companion: aiCompanion,
                question_text: questionText,
                ai_response: '', // Will be filled when response is generated
                page_context: window.location.href
            };

            if (typeof jQuery !== 'undefined' && gabrielebalog_ajax?.ajax_url) {
                jQuery.post(gabrielebalog_ajax.ajax_url, questionData)
                    .done((response) => {
                        console.log('📝 Question tracked:', response);
                        if (response.success && response.data.analysis) {
                            console.log('🎯 Question analysis:', response.data.analysis);
                        }
                    });
            } else {
                this.storeTrackingData('question', questionData);
            }
        }

        trackPageVisit() {
            this.trackInteraction('page_visit', {
                entry_time: Date.now(),
                page_title: document.title,
                referrer: document.referrer
            });
        }

        trackChatOpen(companionType) {
            this.trackInteraction('chat_open', {
                companion: companionType,
                open_time: Date.now()
            });
        }

        trackQuickAction(action, companionType) {
            this.trackInteraction('quick_action', {
                action: action,
                companion: companionType,
                trigger_time: Date.now()
            });
        }

        trackSuggestionClick(suggestionText) {
            this.trackInteraction('suggestion_click', {
                suggestion_text: suggestionText,
                click_time: Date.now()
            });
        }

        storeTrackingData(type, data) {
            // Fallback storage when AJAX isn't available
            const stored = JSON.parse(localStorage.getItem('ai_tracking_queue') || '[]');
            stored.push({
                type: type,
                data: data,
                timestamp: Date.now()
            });
            
            // Keep only last 50 items to prevent overflow
            if (stored.length > 50) {
                stored.splice(0, stored.length - 50);
            }
            
            localStorage.setItem('ai_tracking_queue', JSON.stringify(stored));
        }

        syncStoredData() {
            // Sync any stored tracking data when connection is available
            const stored = JSON.parse(localStorage.getItem('ai_tracking_queue') || '[]');
            
            if (stored.length > 0 && typeof jQuery !== 'undefined' && gabrielebalog_ajax?.ajax_url) {
                stored.forEach(item => {
                    if (item.type === 'interaction') {
                        jQuery.post(gabrielebalog_ajax.ajax_url, item.data);
                    } else if (item.type === 'question') {
                        jQuery.post(gabrielebalog_ajax.ajax_url, item.data);
                    }
                });
                
                // Clear synced data
                localStorage.removeItem('ai_tracking_queue');
                console.log('📊 Synced', stored.length, 'tracking items');
            }
        }

        // Privacy controls
        enableTracking() {
            this.trackingEnabled = true;
            localStorage.setItem('ai_tracking_consent', 'enabled');
            console.log('✅ AI Analytics enabled');
        }

        disableTracking() {
            this.trackingEnabled = false;
            localStorage.setItem('ai_tracking_consent', 'disabled');
            localStorage.removeItem('ai_tracking_queue');
            console.log('❌ AI Analytics disabled');
        }

        checkTrackingConsent() {
            const consent = localStorage.getItem('ai_tracking_consent');
            if (consent === 'disabled') {
                this.trackingEnabled = false;
            }
            return this.trackingEnabled;
        }

        // Enhanced event tracking
        enhanceEventTracking() {
            // Track companion hover events
            document.querySelectorAll('.ai-companion').forEach(companion => {
                companion.addEventListener('mouseenter', () => {
                    this.trackInteraction('companion_hover', {
                        companion: companion.dataset.companion || 'unknown',
                        hover_time: Date.now()
                    });
                });
            });

            // Track page visibility changes
            document.addEventListener('visibilitychange', () => {
                if (document.hidden) {
                    this.trackInteraction('page_hidden', {
                        hide_time: Date.now(),
                        session_duration: Date.now() - this.sessionStartTime
                    });
                } else {
                    this.trackInteraction('page_visible', {
                        return_time: Date.now()
                    });
                }
            });

            // Track scroll depth
            let maxScrollDepth = 0;
            window.addEventListener('scroll', () => {
                const scrollTop = window.pageYOffset;
                const docHeight = document.body.offsetHeight;
                const winHeight = window.innerHeight;
                const scrollPercent = scrollTop / (docHeight - winHeight) * 100;
                
                if (scrollPercent > maxScrollDepth) {
                    maxScrollDepth = Math.round(scrollPercent);
                    
                    // Track significant scroll milestones
                    if (maxScrollDepth % 25 === 0 && maxScrollDepth > 0) {
                        this.trackInteraction('scroll_milestone', {
                            scroll_depth: maxScrollDepth,
                            page_type: this.currentPage
                        });
                    }
                }
            });
        }

        // Initialize session tracking
        initSessionTracking() {
            this.sessionStartTime = Date.now();
            this.checkTrackingConsent();
            
            // Track initial page visit
            this.trackPageVisit();
            
            // Sync any stored data
            this.syncStoredData();
            
            // Enhanced event tracking
            this.enhanceEventTracking();
            
            // Periodic sync every 30 seconds
            setInterval(() => {
                this.syncStoredData();
            }, 30000);
        }

        // Integration with AI Personality Controls
        updatePersonalitySettings(aiType, settings) {
            if (this.companionData[aiType]) {
                // Update companion behavior based on personality settings
                this.companionData[aiType].personalitySettings = settings;
                
                // Update chat placeholder if this AI is active
                const activeAI = document.querySelector('.active-name')?.textContent;
                if ((activeAI === 'Cosmo' && aiType === 'cosmo') || 
                    (activeAI === 'Vera' && aiType === 'vera')) {
                    // Refresh any active chat to apply new personality
                    console.log(`🎭 Updated ${aiType} personality settings:`, settings);
                }
            }
        }

        // Enhanced AI response generation with personality integration
        generateAIResponseWithPersonality(userMessage, companionType) {
            const companion = this.companionData[companionType];
            const settings = companion.personalitySettings || {
                humor: companionType === 'cosmo' ? 75 : 45,
                honesty: companionType === 'cosmo' ? 90 : 95,
                enthusiasm: companionType === 'cosmo' ? 85 : 60,
                curiosity: companionType === 'cosmo' ? 95 : 85,
                complexity: companionType === 'cosmo' ? 60 : 80,
                creativity: companionType === 'cosmo' ? 80 : 65,
                patience: companionType === 'cosmo' ? 70 : 85,
                formality: companionType === 'cosmo' ? 30 : 75,
                vocabulary_level: companionType === 'cosmo' ? 8 : 10,
                sentence_length: companionType === 'cosmo' ? 6 : 8,
                concept_scaffolding: companionType === 'cosmo' ? 70 : 85
            };

            // Use personality controls system if available
            if (window.aiPersonalityControls) {
                const personalitySettings = window.aiPersonalityControls.getPersonalitySettings(companionType);
                if (personalitySettings) {
                    Object.assign(settings, personalitySettings);
                }
            }

            // NEW: Analisi linguistica automatica del messaggio utente
            if (this.linguisticAnalyzer && userMessage.trim().length > 5) {
                const linguisticAnalysis = this.linguisticAnalyzer.analyzeUserMessage(userMessage);
                
                // NEW: Controllo per riformulazione costruttiva
                const reformulation = this.generateConstructiveReformulation(userMessage, companionType);
                if (reformulation && reformulation.confidence > 60) {
                    // Mostra suggerimento di riformulazione senza interrompere il flusso
                    setTimeout(() => {
                        this.showReformulationSuggestion(reformulation);
                    }, 1000); // Delay per non sovrapporre alle altre notifiche
                }
                
                // Se il sistema ha abbastanza confidenza, suggerisci adattamenti
                if (linguisticAnalysis.suggestedSettings && linguisticAnalysis.confidence > 50) {
                    const suggested = linguisticAnalysis.suggestedSettings;
                    
                    // Mostra notifica di adattamento automatico
                    this.showLinguisticAdaptationNotification(suggested, linguisticAnalysis.confidence);
                    
                    // Applica automaticamente se la confidenza è alta
                    if (suggested.autoApply) {
                        settings.vocabulary_level = suggested.vocabulary_level;
                        settings.sentence_length = suggested.sentence_length;
                        settings.concept_scaffolding = suggested.concept_scaffolding;
                        
                        // Aggiorna anche i controlli globali se disponibili
                        if (window.aiPersonalityControls) {
                            window.aiPersonalityControls.setPersonalityTrait(companionType, 'vocabulary_level', suggested.vocabulary_level);
                            window.aiPersonalityControls.setPersonalityTrait(companionType, 'sentence_length', suggested.sentence_length);
                            window.aiPersonalityControls.setPersonalityTrait(companionType, 'concept_scaffolding', suggested.concept_scaffolding);
                        }
                    }
                }
            }

            return this.generatePersonalizedResponse(userMessage, companionType, settings);
        }
        
        // NEW: Mostra notifica di adattamento linguistico
        showLinguisticAdaptationNotification(suggestedSettings, confidence) {
            const notification = document.createElement('div');
            notification.className = 'linguistic-adaptation-notification';
            notification.innerHTML = `
                <div class="adaptation-content">
                    <div class="adaptation-header">
                        <span class="adaptation-icon">🧠</span>
                        <h4>Adattamento Linguistico Automatico</h4>
                    </div>
                    <div class="adaptation-details">
                        <p>Ho rilevato il tuo livello linguistico e adattato le mie risposte:</p>
                        <ul>
                            <li>📝 Vocabolario: Livello ${suggestedSettings.vocabulary_level}</li>
                            <li>📏 Lunghezza frasi: ${suggestedSettings.sentence_length} parole</li>
                            <li>🏗️ Scaffolding: ${suggestedSettings.concept_scaffolding}%</li>
                        </ul>
                        <div class="confidence-bar">
                            <span>Confidenza: ${confidence}%</span>
                            <div class="confidence-fill" style="width: ${confidence}%"></div>
                        </div>
                    </div>
                    <div class="adaptation-actions">
                        <button class="btn-accept-adaptation">✅ Perfetto!</button>
                        <button class="btn-customize-adaptation">⚙️ Personalizza</button>
                        <button class="btn-disable-adaptation">❌ Disabilita</button>
                    </div>
                </div>
            `;
            
            document.body.appendChild(notification);
            
            // Animate in
            setTimeout(() => {
                notification.classList.add('visible');
            }, 100);
            
            // Bind events
            notification.querySelector('.btn-accept-adaptation').addEventListener('click', () => {
                notification.remove();
                this.showAdaptationFeedback('Perfetto! Continuerò ad adattare le mie risposte al tuo livello.');
            });
            
            notification.querySelector('.btn-customize-adaptation').addEventListener('click', () => {
                notification.remove();
                if (window.aiPersonalityControls) {
                    window.aiPersonalityControls.showPersonalityPanel();
                }
            });
            
            notification.querySelector('.btn-disable-adaptation').addEventListener('click', () => {
                notification.remove();
                this.linguisticAnalyzer.resetProfile();
                this.showAdaptationFeedback('Adattamento automatico disabilitato. Userò le impostazioni manuali.');
            });
            
            // Auto-remove after 10 seconds
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 10000);
        }
        
        showAdaptationFeedback(message) {
            const feedback = document.createElement('div');
            feedback.className = 'adaptation-feedback';
            feedback.textContent = message;
            document.body.appendChild(feedback);
            
            setTimeout(() => {
                feedback.classList.add('visible');
            }, 100);
            
            setTimeout(() => {
                feedback.remove();
            }, 3000);
        }

        generatePersonalizedResponse(message, aiType, settings) {
            let response = '';
            let tone = '';
            let humor = '';
            let complexity = '';
            
            // NEW: Linguistic Adaptation Features
            const vocabularyLevel = settings.vocabulary_level || (aiType === 'cosmo' ? 8 : 10);
            const sentenceLength = settings.sentence_length || (aiType === 'cosmo' ? 6 : 8);
            const scaffolding = settings.concept_scaffolding || (aiType === 'cosmo' ? 70 : 85);
            
            // Generate humor based on setting with vocabulary adaptation
            if (settings.humor > 80) {
                if (vocabularyLevel <= 5) {
                    humor = aiType === 'cosmo' ? ' 😄 Questa domanda è bella!' : ' 😏 Brava domanda!';
                } else if (vocabularyLevel <= 7) {
                    humor = aiType === 'cosmo' ? ' 😄 Questa domanda è fantastica!' : ' 😏 Domanda interessante!';
                } else {
                    humor = aiType === 'cosmo' ? ' 😄 Questa domanda è più intrigante di un buco nero che fa la dieta!' : ' 😏 Interessante quesito... quasi quanto una virgola mal posizionata in Shakespeare.';
                }
            } else if (settings.humor > 60) {
                if (vocabularyLevel <= 5) {
                    humor = aiType === 'cosmo' ? ' 🌟 Bella domanda!' : ' 📖 Bene!';
                } else {
                    humor = aiType === 'cosmo' ? ' 🌟 Belle stelle, questa è una domanda brillante!' : ' 📖 Una domanda degna di riflessione accademica.';
                }
            } else if (settings.humor > 40) {
                humor = ' 👍 Buona domanda!';
            } else {
                humor = '';
            }
            
            // Generate enthusiasm with sentence length adaptation
            if (settings.enthusiasm > 80) {
                if (sentenceLength <= 4) {
                    tone = aiType === 'cosmo' ? 'Wow! ' : 'Bene! ';
                } else {
                    tone = aiType === 'cosmo' ? 'FANTASTICO! ' : 'ECCELLENTE! ';
                }
            } else if (settings.enthusiasm > 60) {
                tone = aiType === 'cosmo' ? 'Ottimo! ' : 'Molto bene. ';
            } else if (settings.enthusiasm > 40) {
                tone = 'Bene. ';
            } else {
                tone = '';
            }
            
            // Generate complexity with scaffolding adaptation
            if (settings.complexity > 80) {
                if (scaffolding > 80) {
                    // High scaffolding: build up concepts gradually
                    complexity = aiType === 'cosmo' ? 
                        ' Prima capiamo le basi. Poi vediamo come si collegano. Infine, scopriamo le connessioni nascoste.' :
                        ' Iniziamo dal semplice. Poi aggiungiamo dettagli. Infine, analizziamo insieme.';
                } else {
                    complexity = aiType === 'cosmo' ? 
                        ' Per approfondire: dobbiamo considerare le implicazioni quantistiche e le connessioni multidimensionali...' :
                        ' Analizziamo sistematicamente: prima esaminiamo la struttura morfosintattica, poi procediamo con l\'analisi semantica...';
                }
            } else if (settings.complexity > 60) {
                complexity = aiType === 'cosmo' ? 
                    ' Ricorda che ogni concetto è collegato alle leggi universali.' :
                    ' Consideriamo il contesto linguistico più ampio.';
            } else {
                complexity = '';
            }
            
            // Honesty affects directness with vocabulary adaptation
            let honesty = '';
            if (settings.honesty > 80) {
                if (vocabularyLevel <= 6) {
                    honesty = ' Ti dico la verità:';
                } else {
                    honesty = ' Ti dirò la verità senza giri di parole:';
                }
            }
            
            // Formality affects language style with vocabulary adaptation
            let greeting = '';
            if (settings.formality > 75) {
                if (vocabularyLevel <= 6) {
                    greeting = aiType === 'cosmo' ? 'Caro amico,' : 'Ciao,';
                } else {
                    greeting = aiType === 'cosmo' ? 'Egregio studente,' : 'Gentile utente,';
                }
            } else if (settings.formality < 35) {
                greeting = aiType === 'cosmo' ? 'Ehi amico cosmico!' : 'Ciao!';
            }
            
            // Use enhanced cosmic response system if available
            let baseResponse;
            if (window.cosmoEnhancedResponses && aiType === 'cosmo') {
                baseResponse = window.cosmoEnhancedResponses.getCosmicResponse(message, this.currentPage);
            } else {
                baseResponse = this.generateAIResponse(message);
            }
            
            // Apply sentence length constraints
            baseResponse = this.adaptSentenceLength(baseResponse, sentenceLength);
            
            // Apply vocabulary level constraints
            baseResponse = this.adaptVocabulary(baseResponse, vocabularyLevel);
            
            // Combine all elements
            response = `${greeting} ${tone}${honesty} ${baseResponse}${humor}${complexity}`.trim();
            
            return response;
        }
        
        // NEW: Sentence length adaptation
        adaptSentenceLength(text, targetLength) {
            if (targetLength >= 8) return text; // No adaptation needed for longer sentences
            
            const sentences = text.split(/[.!?]+/).filter(s => s.trim());
            const adapted = sentences.map(sentence => {
                const words = sentence.trim().split(/\s+/);
                if (words.length <= targetLength) return sentence;
                
                // Break long sentences into shorter ones
                const chunks = [];
                for (let i = 0; i < words.length; i += targetLength) {
                    chunks.push(words.slice(i, i + targetLength).join(' '));
                }
                return chunks.join('. ');
            });
            
            return adapted.join('. ');
        }
        
        // NEW: Vocabulary adaptation
        adaptVocabulary(text, vocabularyLevel) {
            if (vocabularyLevel >= 10) return text; // No adaptation needed for advanced vocabulary
            
            const vocabularyMap = {
                // Complex to simple word mappings
                'straordinario': vocabularyLevel <= 5 ? 'bello' : 'fantastico',
                'meraviglioso': vocabularyLevel <= 5 ? 'bello' : 'stupendo',
                'incredibile': vocabularyLevel <= 5 ? 'forte' : 'fantastico',
                'affascinante': vocabularyLevel <= 6 ? 'interessante' : 'bello',
                'sorprendente': vocabularyLevel <= 6 ? 'strano' : 'incredibile',
                'epistemologia': vocabularyLevel <= 8 ? 'come pensiamo' : 'studio della conoscenza',
                'fenomenologia': vocabularyLevel <= 8 ? 'come vediamo le cose' : 'studio dell\'esperienza',
                'metacognizione': vocabularyLevel <= 7 ? 'pensare su come pensiamo' : 'riflessione sul pensiero',
                'neuroscienze': vocabularyLevel <= 8 ? 'studio del cervello' : 'scienza del cervello',
                'biodiversità': vocabularyLevel <= 8 ? 'tanti tipi di vita' : 'varietà di forme di vita',
                'ecosistema': vocabularyLevel <= 7 ? 'ambiente naturale' : 'sistema naturale'
            };
            
            let adaptedText = text;
            for (const [complex, simple] of Object.entries(vocabularyMap)) {
                const regex = new RegExp('\\b' + complex + '\\b', 'gi');
                adaptedText = adaptedText.replace(regex, simple);
            }
            
            return adaptedText;
        }
        
        // NEW: Sistema di riformulazione costruttiva
        generateConstructiveReformulation(userMessage, companionType) {
            if (!this.linguisticAnalyzer) return null;
            
            const analysis = this.linguisticAnalyzer.analyzeUserMessage(userMessage);
            const hasUnclearFormulation = analysis.analysis.errorIndicators?.includes('formulazione_poco_chiara');
            
            if (!hasUnclearFormulation) return null;
            
            // Genera suggerimenti di riformulazione basati sul tipo di AI
            const reformulationHelper = new ReformulationHelper(companionType);
            return reformulationHelper.generateSuggestion(userMessage, analysis);
        }
        
        // NEW: Mostra suggerimento di riformulazione
        showReformulationSuggestion(reformulation) {
            if (!reformulation) return;
            
            const suggestion = document.createElement('div');
            suggestion.className = 'reformulation-suggestion';
            suggestion.innerHTML = `
                <div class="reformulation-content">
                    <div class="reformulation-header">
                        <span class="reformulation-icon">💡</span>
                        <h4>Suggerimento per Comunicare Meglio</h4>
                        <button class="close-reformulation">✕</button>
                    </div>
                    
                    <div class="reformulation-body">
                        <div class="original-message">
                            <h5>📝 Il tuo messaggio:</h5>
                            <div class="message-text">"${reformulation.originalMessage}"</div>
                        </div>
                        
                        <div class="suggested-reformulation">
                            <h5>✨ Potresti dire così:</h5>
                            <div class="suggestion-text">"${reformulation.suggestedText}"</div>
                        </div>
                        
                        <div class="reformulation-explanation">
                            <h5>🎯 Perché funziona meglio:</h5>
                            <ul>
                                ${reformulation.improvements.map(imp => `<li>${imp}</li>`).join('')}
                            </ul>
                        </div>
                        
                        <div class="reformulation-actions">
                            <button class="btn-use-suggestion" data-text="${reformulation.suggestedText}">
                                ✅ Usa questo testo
                            </button>
                            <button class="btn-learn-more">
                                📚 Dimmi di più
                            </button>
                            <button class="btn-dismiss">
                                ⏭️ Continua così
                            </button>
                        </div>
                    </div>
                </div>
            `;
            
            document.body.appendChild(suggestion);
            
            // Animate in
            setTimeout(() => {
                suggestion.classList.add('visible');
            }, 100);
            
            // Bind events
            this.bindReformulationEvents(suggestion, reformulation);
        }
        
        bindReformulationEvents(suggestion, reformulation) {
            // Close suggestion
            suggestion.querySelector('.close-reformulation').addEventListener('click', () => {
                suggestion.remove();
            });
            
            // Use suggested text
            suggestion.querySelector('.btn-use-suggestion').addEventListener('click', (e) => {
                const suggestedText = e.target.dataset.text;
                
                // Replace text in active chat input if available
                const activeInput = document.querySelector('.chat-input input, #test-message');
                if (activeInput) {
                    activeInput.value = suggestedText;
                    activeInput.focus();
                }
                
                suggestion.remove();
                this.showReformulationFeedback('Perfetto! Ora il tuo messaggio è molto più chiaro! 🌟');
            });
            
            // Learn more about communication
            suggestion.querySelector('.btn-learn-more').addEventListener('click', () => {
                suggestion.remove();
                this.showCommunicationTips(reformulation.companionType);
            });
            
            // Dismiss
            suggestion.querySelector('.btn-dismiss').addEventListener('click', () => {
                suggestion.remove();
            });
            
            // Auto-remove after 15 seconds
            setTimeout(() => {
                if (suggestion.parentNode) {
                    suggestion.remove();
                }
            }, 15000);
        }
        
        showReformulationFeedback(message) {
            const feedback = document.createElement('div');
            feedback.className = 'reformulation-feedback';
            feedback.textContent = message;
            document.body.appendChild(feedback);
            
            setTimeout(() => {
                feedback.classList.add('visible');
            }, 100);
            
            setTimeout(() => {
                feedback.remove();
            }, 3000);
        }
        
        showCommunicationTips(companionType) {
            const tips = companionType === 'cosmo' ? 
                this.getCosmoCommunicationTips() : 
                this.getVeraCommunicationTips();
                
            const tipsModal = document.createElement('div');
            tipsModal.className = 'communication-tips-modal';
            tipsModal.innerHTML = `
                <div class="tips-content">
                    <div class="tips-header">
                        <h3>${companionType === 'cosmo' ? '🌌 Cosmo' : '📚 Vera'} - Consigli per Comunicare Meglio</h3>
                        <button class="close-tips">✕</button>
                    </div>
                    <div class="tips-list">
                        ${tips.map(tip => `
                            <div class="tip-item">
                                <div class="tip-icon">${tip.icon}</div>
                                <div class="tip-content">
                                    <h4>${tip.title}</h4>
                                    <p>${tip.description}</p>
                                    <div class="tip-example">
                                        <strong>Esempio:</strong> ${tip.example}
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
            
            document.body.appendChild(tipsModal);
            
            setTimeout(() => {
                tipsModal.classList.add('visible');
            }, 100);
            
            tipsModal.querySelector('.close-tips').addEventListener('click', () => {
                tipsModal.remove();
            });
        }
        
        getCosmoCommunicationTips() {
            return [
                {
                    icon: '🎯',
                    title: 'Sii Specifico come una Stella',
                    description: 'Come diceva Carl Sagan, "claims extraordinary require extraordinary evidence". Invece di dire "quella cosa", descrivi esattamente cosa intendi.',
                    example: 'Invece di "La roba di scienze è difficile" → "La fotosintesi è difficile da capire"'
                },
                {
                    icon: '🌟',
                    title: 'Una Domanda alla Volta',
                    description: 'Come gli astronomi osservano una stella per volta, concentrati su una domanda per messaggio.',
                    example: 'Invece di "Cos\'è l\'energia? E la forza? E perché esistiamo?" → "Cos\'è l\'energia?"'
                },
                {
                    icon: '🔗',
                    title: 'Collega le Idee come Fili Cosmici',
                    description: 'Usa connettori come "perché", "quindi", "per esempio" per legare i tuoi pensieri.',
                    example: 'Invece di "Mi piace la natura. È bella." → "Mi piace la natura perché mi fa sentire in pace."'
                }
            ];
        }
        
        getVeraCommunicationTips() {
            return [
                {
                    icon: '🧠',
                    title: 'Pensa Prima di Scrivere',
                    description: 'Come insegnava Alberto Manzi, "prima di parlare, ascolta il tuo pensiero". Organizza l\'idea nella mente.',
                    example: 'Invece di "Tipo... boh... non so..." → "Ho un dubbio su questo argomento"'
                },
                {
                    icon: '📐',
                    title: 'Struttura come un Architetto',
                    description: 'Usa la struttura: Cosa? Perché? Come? Quando costruisci il tuo messaggio.',
                    example: 'Invece di flusso di coscienza → "Ho un problema (cosa), perché non capisco (perché), potresti spiegarmi? (come)"'
                },
                {
                    icon: '💬',
                    title: 'Parole Precise come Bisturi',
                    description: 'Ogni parola ha il suo posto. Evita riempitivi come "tipo", "cioè", "diciamo".',
                    example: 'Invece di "Tipo, cioè, diciamo che..." → "Voglio dire che..."'
                }
            ];
        }
    }

    // NEW: Sistema di Aiuto alla Riformulazione
    class ReformulationHelper {
        constructor(companionType) {
            this.companionType = companionType;
            this.reformulationStrategies = {
                'tipo_riempitivi': this.fixFillerWords,
                'termini_vaghi': this.clarifyVagueTerms,
                'domande_multiple': this.structureQuestions,
                'incertezza': this.buildConfidence,
                'coordinazione_eccessiva': this.simplifyCoordination,
                'frasi_lunghe': this.breakLongSentences
            };
        }
        
        generateSuggestion(originalMessage, analysis) {
            const issues = this.identifyIssues(originalMessage);
            if (issues.length === 0) return null;
            
            let improvedMessage = originalMessage;
            const improvements = [];
            
            // Applica le strategie di miglioramento
            issues.forEach(issue => {
                const strategy = this.reformulationStrategies[issue.type];
                if (strategy) {
                    const result = strategy.call(this, improvedMessage, issue);
                    improvedMessage = result.text;
                    improvements.push(result.improvement);
                }
            });
            
            // Aggiungi tocco personale del companion
            const personalizedMessage = this.addCompanionStyle(improvedMessage);
            
            return {
                originalMessage,
                suggestedText: personalizedMessage,
                improvements,
                companionType: this.companionType,
                confidence: this.calculateConfidence(issues)
            };
        }
        
        identifyIssues(message) {
            const issues = [];
            
            // Rileva riempitivi eccessivi
            if (/\b(tipo|cioè|diciamo|ecco|insomma)\b.*\b(tipo|cioè|diciamo|ecco|insomma)\b/gi.test(message)) {
                issues.push({ type: 'tipo_riempitivi', severity: 'medium' });
            }
            
            // Rileva termini vaghi
            if (/\b(cosa|roba|questione|storia)\b/gi.test(message)) {
                issues.push({ type: 'termini_vaghi', severity: 'high' });
            }
            
            // Rileva domande multiple
            if (/^[^.!?]*\?[^.!?]*\?/gi.test(message)) {
                issues.push({ type: 'domande_multiple', severity: 'medium' });
            }
            
            // Rileva incertezza espressa
            if (/\b(non so come dire|non riesco a spiegare|è difficile da dire|boh)\b/gi.test(message)) {
                issues.push({ type: 'incertezza', severity: 'low' });
            }
            
            return issues;
        }
        
        fixFillerWords(message, issue) {
            const cleaned = message
                .replace(/\b(tipo)\b/gi, '')
                .replace(/\b(cioè)\b/gi, 'voglio dire')
                .replace(/\b(diciamo)\b/gi, '')
                .replace(/\b(ecco)\b/gi, '')
                .replace(/\b(insomma)\b/gi, 'in sintesi')
                .replace(/\s+/g, ' ')
                .trim();
                
            return {
                text: cleaned,
                improvement: '🎯 Ho rimosso le parole riempitivo per rendere il messaggio più diretto'
            };
        }
        
        clarifyVagueTerms(message, issue) {
            const clarified = message
                .replace(/\bcosa\b/gi, 'argomento')
                .replace(/\broba\b/gi, 'questione')
                .replace(/\bstoria\b/gi, 'situazione');
                
            return {
                text: clarified,
                improvement: '🔍 Ho sostituito termini vaghi con parole più specifiche'
            };
        }
        
        structureQuestions(message, issue) {
            // Spezza domande multiple in una domanda principale
            const questions = message.split('?').filter(q => q.trim());
            const mainQuestion = questions[0] + '?';
            
            return {
                text: mainQuestion,
                improvement: '📐 Ho concentrato il focus su una domanda alla volta per maggiore chiarezza'
            };
        }
        
        buildConfidence(message, issue) {
            const confident = message
                .replace(/\bnon so come dire\b/gi, 'vorrei capire')
                .replace(/\bnon riesco a spiegare\b/gi, 'ho difficoltà con')
                .replace(/\bè difficile da dire\b/gi, 'è complesso')
                .replace(/\bboh\b/gi, 'non sono sicuro');
                
            return {
                text: confident,
                improvement: '💪 Ho trasformato l\'incertezza in curiosità costruttiva'
            };
        }
        
        addCompanionStyle(message) {
            if (this.companionType === 'cosmo') {
                // Stile più cosmico e meraviglioso
                return message;
            } else {
                // Stile più metodico e preciso (Vera)
                return message;
            }
        }
        
        calculateConfidence(issues) {
            const severityWeights = { high: 30, medium: 20, low: 10 };
            const totalWeight = issues.reduce((sum, issue) => sum + severityWeights[issue.severity], 0);
            return Math.min(90, 60 + totalWeight);
        }
    }

    // NEW: Sistema di Analisi Linguistica Automatica
    class LinguisticAnalyzer {
        constructor() {
            this.userProfile = {
                detectedVocabularyLevel: null,
                detectedSentenceComplexity: null,
                grammarErrors: 0,
                totalMessages: 0,
                confidenceScore: 0,
                linguisticPatterns: []
            };
            
            // Database di indicatori linguistici
            this.vocabularyIndicators = {
                level_5: ['bello', 'buono', 'grande', 'piccolo', 'casa', 'mamma', 'papà', 'giocare', 'mangiare', 'dormire'],
                level_7: ['interessante', 'difficile', 'facile', 'studiare', 'imparare', 'spiegare', 'capire', 'aiutare'],
                level_10: ['importante', 'necessario', 'possibile', 'sviluppare', 'organizzare', 'confrontare', 'analizzare'],
                level_12: ['significativo', 'caratteristico', 'specifico', 'determinare', 'identificare', 'elaborare', 'sintetizzare'],
                level_15: ['epistemologico', 'fenomenologico', 'metodologico', 'paradigmatico', 'concettualizzare']
            };
            
            this.grammarPatterns = {
                simple: /^[A-Z][^.!?]*[.!?]$/,  // Frasi semplici
                compound: /^[A-Z][^.!?]*[,;][^.!?]*[.!?]$/,  // Frasi coordinate
                complex: /^[A-Z][^.!?]*\b(che|quando|dove|perché|se|mentre|benché)\b[^.!?]*[.!?]$/,  // Frasi subordinate
                advanced: /^[A-Z][^.!?]*\b(tuttavia|pertanto|dunque|infatti|ovvero|ossia)\b[^.!?]*[.!?]$/  // Connettivi avanzati
            };
        }
        
        analyzeUserMessage(message) {
            this.userProfile.totalMessages++;
            
            const analysis = {
                vocabularyLevel: this.detectVocabularyLevel(message),
                sentenceComplexity: this.analyzeSentenceComplexity(message),
                wordCount: this.countWords(message),
                averageSentenceLength: this.calculateAverageSentenceLength(message),
                grammarComplexity: this.analyzeGrammarComplexity(message),
                errorIndicators: this.detectErrorIndicators(message)
            };
            
            // Aggiorna il profilo utente
            this.updateUserProfile(analysis);
            
            // Determina se adattare automaticamente i settings
            const suggestedSettings = this.suggestLinguisticSettings();
            
            console.log('📊 Analisi Linguistica:', analysis);
            console.log('🎯 Settings Suggeriti:', suggestedSettings);
            
            return {
                analysis,
                suggestedSettings,
                confidence: this.userProfile.confidenceScore
            };
        }
        
        detectVocabularyLevel(message) {
            const words = message.toLowerCase().split(/\s+/);
            let levelScores = { 5: 0, 7: 0, 10: 0, 12: 0, 15: 0 };
            
            words.forEach(word => {
                // Pulisci la parola da punteggiatura
                const cleanWord = word.replace(/[.,!?;:]/g, '');
                
                // Controlla ogni livello di vocabolario
                for (const [level, indicators] of Object.entries(this.vocabularyIndicators)) {
                    const numLevel = parseInt(level.replace('level_', ''));
                    if (indicators.includes(cleanWord)) {
                        levelScores[numLevel] += 2; // Peso maggiore per match esatti
                    }
                }
            });
            
            // Analisi lunghezza parole (indicatore di complessità) - migliorata
            const avgWordLength = words.reduce((sum, word) => sum + word.length, 0) / words.length;
            
            // Sistema di scoring più accurato basato su ricerca linguistica
            if (avgWordLength < 3.5) levelScores[5] += 3;
            else if (avgWordLength < 4.5) levelScores[7] += 3;
            else if (avgWordLength < 5.5) levelScores[10] += 3;
            else if (avgWordLength < 6.5) levelScores[12] += 3;
            else levelScores[15] += 3;
            
            // Analisi struttura sintattica per maggiore accuratezza
            const structuralComplexity = this.analyzeStructuralComplexity(message);
            if (structuralComplexity < 2) levelScores[5] += 2;
            else if (structuralComplexity < 4) levelScores[7] += 2;
            else if (structuralComplexity < 6) levelScores[10] += 2;
            else if (structuralComplexity < 8) levelScores[12] += 2;
            else levelScores[15] += 2;
            
            // Trova il livello con il punteggio più alto
            const detectedLevel = parseInt(Object.keys(levelScores).reduce((a, b) => 
                levelScores[a] > levelScores[b] ? a : b));
                
            return detectedLevel;
        }
        
        // Nuovo metodo per analisi strutturale più accurata
        analyzeStructuralComplexity(message) {
            let complexity = 0;
            
            // Congiunzioni subordinative (aumentano complessità)
            const subordinatives = message.match(/\b(che|quando|se|perché|benché|mentre|dato che|visto che)\b/gi);
            if (subordinatives) complexity += subordinatives.length * 2;
            
            // Pronomi relativi (complessità intermedia)
            const relatives = message.match(/\b(cui|quale|dove)\b/gi);
            if (relatives) complexity += relatives.length * 1.5;
            
            // Passivi e forme complesse
            const passives = message.match(/\b(viene|sono stato|è stato|viene fatto)\b/gi);
            if (passives) complexity += passives.length;
            
            // Periodi lunghi (>15 parole) aumentano complessità
            const sentences = message.split(/[.!?]+/).filter(s => s.trim());
            sentences.forEach(sentence => {
                const wordCount = sentence.trim().split(/\s+/).length;
                if (wordCount > 15) complexity += Math.floor(wordCount / 10);
            });
            
            return complexity;
        }
        
        analyzeSentenceComplexity(message) {
            const sentences = message.split(/[.!?]+/).filter(s => s.trim());
            let complexityScore = 0;
            
            sentences.forEach(sentence => {
                if (this.grammarPatterns.advanced.test(sentence.trim())) {
                    complexityScore += 4;
                } else if (this.grammarPatterns.complex.test(sentence.trim())) {
                    complexityScore += 3;
                } else if (this.grammarPatterns.compound.test(sentence.trim())) {
                    complexityScore += 2;
                } else if (this.grammarPatterns.simple.test(sentence.trim())) {
                    complexityScore += 1;
                }
            });
            
            return Math.round(complexityScore / sentences.length);
        }
        
        countWords(message) {
            return message.trim().split(/\s+/).length;
        }
        
        calculateAverageSentenceLength(message) {
            const sentences = message.split(/[.!?]+/).filter(s => s.trim());
            const totalWords = this.countWords(message);
            return Math.round(totalWords / sentences.length);
        }
        
        analyzeGrammarComplexity(message) {
            // Cerca indicatori di complessità grammaticale
            const complexIndicators = [
                /\b(che|il quale|la quale|cui)\b/gi,  // Pronomi relativi
                /\b(benché|sebbene|nonostante|malgrado)\b/gi,  // Concessivi
                /\b(affinché|perché|siccome|poiché)\b/gi,  // Causali/finali
                /\b(se|qualora|ove|purché)\b/gi,  // Condizionali
                /\b(quando|mentre|prima che|dopo che)\b/gi  // Temporali
            ];
            
            let complexityScore = 0;
            complexIndicators.forEach(pattern => {
                const matches = message.match(pattern);
                if (matches) complexityScore += matches.length;
            });
            
            return complexityScore;
        }
        
        detectErrorIndicators(message) {
            const errors = [];
            
            // Controlli base per errori comuni
            if (/\b(ho\s+ha|hai\s+ho|ha\s+hai)\b/gi.test(message)) {
                errors.push('verbo_essere_avere');
            }
            
            if (/[.!?]\s*[a-z]/g.test(message)) {
                errors.push('maiuscola_dopo_punto');
            }
            
            if (/\b(qual'è|qual è)\b/gi.test(message) && !/qual è/gi.test(message)) {
                errors.push('apostrofo_quale');
            }
            
            // NEW: Rilevamento di formulazioni poco chiare
            if (this.detectUnclearFormulation(message)) {
                errors.push('formulazione_poco_chiara');
            }
            
            return errors;
        }
        
        // NEW: Sistema di rilevamento formulazioni poco chiare
        detectUnclearFormulation(message) {
            const unclearPatterns = [
                // Riempitivi multipli - più specifico
                /\b(tipo|cioè|diciamo|ecco|insomma|boh|mah|ehm|uhm)\b.*\b(tipo|cioè|diciamo|ecco|insomma|boh|mah|ehm|uhm)\b/gi,
                
                // Termini vaghi - espanso
                /\b(cosa|roba|questione|fatto|situazione|faccenda|tizio|caio|sempronio)\b/gi,
                
                // Domande multiple disorganizzate
                /\?.*\?.*\?/gi,
                
                // Modi per esprimere incertezza - ampliati
                /\b(non so come dire|non riesco a spiegare|è difficile da dire|come si dice|non trovo le parole|non so bene|mi sfugge come|è complicato spiegare)\b/gi,
                
                // Coordinazione eccessiva - migliorato
                /\b(e poi|e anche|e ancora|e pure|e quindi|e così|e allora)\b.*\b(e poi|e anche|e ancora|e pure|e quindi|e così|e allora)\b/gi,
                
                // Frasi troppo lunghe (ridotto soglia per essere più sensibile)
                /^.{150,}[.!?]$/gi,
                
                // Nuovi pattern: ripetizioni eccessive
                /\b(\w+)\b.*\b\1\b.*\b\1\b/gi,
                
                // Pattern di confusione
                /\b(cioè no|anzi|aspetta|no wait|scusa volevo dire)\b/gi,
                
                // Modalità hedge eccessive
                /\b(forse|magari|tipo|diciamo|più o meno|praticamente|sostanzialmente)\b.*\b(forse|magari|tipo|diciamo|più o meno|praticamente|sostanzialmente)\b/gi
            ];
            
            let unclearCount = 0;
            unclearPatterns.forEach(pattern => {
                if (pattern.test(message)) unclearCount++;
            });
            
            // Richiede almeno 2 indicatori per evitare falsi positivi
            return unclearCount >= 2;
        }
        
        updateUserProfile(analysis) {
            this.userProfile.linguisticPatterns.push(analysis);
            
            // Mantieni solo gli ultimi 10 messaggi per l'analisi
            if (this.userProfile.linguisticPatterns.length > 10) {
                this.userProfile.linguisticPatterns.shift();
            }
            
            // Calcola la media dei livelli rilevati
            const recentPatterns = this.userProfile.linguisticPatterns.slice(-5); // Ultimi 5 messaggi
            
            const avgVocabularyLevel = recentPatterns.reduce((sum, p) => sum + p.vocabularyLevel, 0) / recentPatterns.length;
            const avgSentenceLength = recentPatterns.reduce((sum, p) => sum + p.averageSentenceLength, 0) / recentPatterns.length;
            
            this.userProfile.detectedVocabularyLevel = Math.round(avgVocabularyLevel);
            this.userProfile.detectedSentenceComplexity = Math.round(avgSentenceLength);
            
            // Aumenta la confidenza con più dati
            this.userProfile.confidenceScore = Math.min(90, this.userProfile.totalMessages * 10);
        }
        
        suggestLinguisticSettings() {
            if (this.userProfile.confidenceScore < 30) {
                return null; // Non abbastanza dati per suggerimenti affidabili
            }
            
            const settings = {
                vocabulary_level: this.userProfile.detectedVocabularyLevel,
                sentence_length: Math.max(3, Math.min(12, this.userProfile.detectedSentenceComplexity)),
                concept_scaffolding: this.calculateScaffoldingLevel(),
                confidence: this.userProfile.confidenceScore,
                autoApply: this.userProfile.confidenceScore > 60
            };
            
            return settings;
        }
        
        calculateScaffoldingLevel() {
            const vocabLevel = this.userProfile.detectedVocabularyLevel;
            const errors = this.userProfile.linguisticPatterns.reduce((sum, p) => sum + p.errorIndicators.length, 0);
            
            // Più basso il livello di vocabolario, più alto lo scaffolding
            let scaffolding = 100 - (vocabLevel * 6); // Da 100 a 10
            
            // Aumenta scaffolding se ci sono molti errori
            if (errors > 5) scaffolding = Math.min(100, scaffolding + 20);
            
            return Math.max(10, Math.min(100, scaffolding));
        }
        
        getUserProfile() {
            return this.userProfile;
        }
        
        resetProfile() {
            this.userProfile = {
                detectedVocabularyLevel: null,
                detectedSentenceComplexity: null,
                grammarErrors: 0,
                totalMessages: 0,
                confidenceScore: 0,
                linguisticPatterns: []
            };
        }
    }

    // Initialize when DOM is ready
    document.addEventListener('DOMContentLoaded', function() {
        window.aiCompanions = new TARES();
        console.log('🤖 TARES Initialized - Tactical Adaptive Reasoning and Educational Support Ready!');
    });

})();