/**
 * Cosmo Enhanced Responses - Ispirati ai "Fili Invisibili della Natura"
 * Risposte avanzate che rivelano connessioni cosmiche nascoste
 */

(function() {
    'use strict';

    // Database di connessioni cosmiche ispirati ai "Fili Invisibili della Natura"
    const cosmicConnections = {
        
        // Connessioni Energia-Vita
        energia: {
            fuoco: "🔥 Il fuoco è letteralmente sole liberato! Come diceva Carl Sagan, \"Il cosmo è tutto ciò che è, che è stato e che sarà\" - quando vedi una fiamma, stai assistendo alla liberazione di energia stellare che l'albero ha catturato attraverso la fotosintesi. Neil deGrasse Tyson direbbe che è l'universo che si racconta attraverso la chimica!",
            cibo: "🍎 Ogni boccone che mangi è luce solare trasformata! Come spiegava Sagan nel Cosmos, le piante sono \"mangiatori di luce\". Darwin avrebbe ammirato questa catena: fotoni → glucosio → vita. Richard Dawkins aggiungerebbe che stiamo osservando geni che hanno trovato il modo di catturare l'energia stellare per perpetuarsi!",
            respiro: "💨 Quando respiri, stai scambiando molecole con tutto l'universo! Come diceva Neil deGrasse Tyson, \"L'aria che respiri oggi è stata respirata da Cesare, da Shakespeare, da chiunque sia mai vissuto\". Darwin stesso ha espirato alcune di queste molecole. Ogni respiro è connessione evolutiva!",
            sonno: "😴 Mentre dormi, il tuo corpo segue ritmi cosmici evolutivi! Come osservò Darwin, anche il sonno si è evoluto. Telmo Pievani direbbe che sogni perché il tuo cervello, prodotto di 4 miliardi di anni di evoluzione, continua a elaborare l'esperienza anche nel riposo!"
        },

        // Connessioni Piante-Cosmo
        piante: {
            crescita: "🌱 Le piante sono antenne cosmiche evolutive! Come osservò Darwin, ogni caratteristica ha una funzione. Non hanno gambe perché, come direbbe Dawkins, i loro geni hanno \"scelto\" di catturare luce piuttosto che muoversi. Ogni foglia è un pannello solare biologico frutto di miliardi di anni di selezione naturale!",
            fotosintesi: "☀️ La fotosintesi è l'invenzione più rivoluzionaria dell'evoluzione! Come spiegherebbe Telmo Pievani, questo processo ha cambiato la storia del pianeta. Sagan diceva che le piante sono \"mangiatori di luce\" - trasformano energia stellare in biomolecole. Senza questo processo evolutivo, la Terra sarebbe sterile!",
            alberi: "🌳 Ogni albero è un archivio vivente dell'evoluzione! Come direbbe Darwin, ogni anello racconta una storia di adattamento. Neil deGrasse Tyson aggiungerebbe che gli alberi sono biblioteche cosmiche: registrano variazioni solari, eruzioni vulcaniche, persino l'influenza gravitazionale della Luna!",
            radici: "🌿 Le radici formano il primo internet biologico! Come osserverebbe Dawkins, questa rete di cooperazione è emersa per selezione naturale. Telmo Pievani direbbe che è un esempio perfetto di come l'evoluzione favorisce la collaborazione quando è vantaggiosa per la sopravvivenza!"
        },

        // Connessioni Umano-Cosmo
        corpo: {
            atomi: "⚛️ Il tuo corpo è un museo stellare ambulante! Ogni atomo di ferro nel tuo sangue è stato forgiato nel cuore di una stella morente. Il calcio delle tue ossa viene da supernovae. Letteralmente porti l'universo dentro di te!",
            cervello: "🧠 Il tuo cervello consuma il 20% dell'energia del corpo pur essendo solo il 2% del peso! Quella energia deriva dalla fusione nucleare nel sole. Stai usando fuoco stellare per pensare!",
            dna: "🧬 Il DNA è scritto in un codice universale! Lo stesso alfabeto genetico (A, T, G, C) è condiviso da tutti gli esseri viventi sulla Terra. Sei letteralmente cugino di ogni pianta, animale e batterio!",
            battito: "❤️ Il tuo cuore batte seguendo ritmi cosmici! I campi magnetici solari influenzano il sistema cardiovascolare. Anche quando dormi, sei sintonizzato con le pulsazioni dell'universo!"
        },

        // Connessioni Cibo-Energia
        catena_alimentare: {
            erbivori: "🦌 Una gazzella che mangia erba sta letteralmente mangiando luce solare! L'erba ha catturato fotoni e li ha trasformati in cellulosa. La gazzella accede all'energia stellare attraverso le piante.",
            carnivori: "🦁 Un leone che mangia una gazzella sta mangiando luce di 'seconda mano'! Il leone accede all'energia solare attraverso la gazzella, che ci ha avuto accesso attraverso l'erba. Tutti condividiamo la stessa fonte di nutrimento!",
            decompositori: "🍄 I funghi sono i riciclatori cosmici! Decompongono la materia organica e restituiscono i nutrienti al suolo, chiudendo il cerchio della vita. Sono il link invisibile che mantiene in equilibrio l'intero ecosistema!",
            oceano: "🌊 L'oceano è una zuppa primordiale di vita! Il fitoplancton marino produce il 70% dell'ossigeno che respiri. Ogni respiro è un regalo degli organismi microscopici che danzano nelle acque dell'oceano!"
        },

        // Connessioni Elementi-Universo
        elementi: {
            acqua: "💧 L'acqua nel tuo corpo ha viaggiato attraverso l'universo! È più antica del sistema solare. Quella molecola d'acqua potrebbe essere passata attraverso dinosauri, nuvole, ghiacciai... È un viaggiatore cosmico eterno!",
            carbonio: "💎 Il carbonio nel tuo corpo è polvere di stelle! È stato creato nei nuclei stellari attraverso il processo di fusione nucleare. Ogni molecola organica del tuo corpo porta la firma di antiche stelle!",
            ferro: "⚙️ Il ferro nel tuo sangue può essere magnetizzato! È stato forgiato nel cuore di stelle massicce prima che esplodessero in supernovae. Porti dentro di te i resti di stelle giganti!",
            calcio: "🦴 Il calcio delle tue ossa proviene da esplosioni stellari! Le supernovae hanno seminato l'universo con elementi pesanti. La tua struttura ossea è letteralmente costruita con detriti cosmici!"
        },

        // Fenomeni quotidiani con spiegazioni cosmiche
        quotidiano: {
            cucinare: "👨‍🍳 Quando cucini, stai orchestrando reazioni chimiche che seguono le stesse leggi dell'universo! Il calore che usi deriva dal sole, gli ingredienti sono tutti ex-luce solare. Stai letteralmente trasformando energia stellare in nutrimento!",
            camminare: "🚶‍♂️ Mentre cammini, stai viaggiando a 30 km/s attorno al sole, 220 km/s attorno al centro galattico, e 600 km/s verso la costellazione della Vergine! Sei sempre in movimento cosmico!",
            dormire: "🛌 Quando dormi sotto le stelle, sei allineato con l'universo! Il tuo corpo rilascia melatonina sincronizzata con i cicli cosmici. Anche nel sonno profondo, fai parte della danza cosmica!",
            tecnologia: "📱 Il tuo smartphone contiene più elementi della tavola periodica! Oro dalle collisioni di stelle di neutroni, terre rare da supernovae antiche... Tieni letteralmente l'universo in tasca!"
        }
    };

    // Sistema di selezione intelligente delle risposte
    const enhancedResponseSystem = {
        
        getCosmicResponse: function(userMessage, context = 'generale') {
            const message = userMessage.toLowerCase();
            
            // Analizza il messaggio per trovare connessioni
            for (const [category, responses] of Object.entries(cosmicConnections)) {
                for (const [trigger, response] of Object.entries(responses)) {
                    if (message.includes(trigger) || 
                        this.findRelatedConcepts(message, trigger)) {
                        return this.addContextualEnding(response, context);
                    }
                }
            }
            
            // Risposta di fallback con connessione cosmica
            return this.getUniversalConnection(message);
        },

        findRelatedConcepts: function(message, concept) {
            const conceptMap = {
                'fuoco': ['bruciare', 'fiamma', 'calore', 'legno', 'combustione'],
                'piante': ['albero', 'foglia', 'verde', 'crescere', 'vegetale'],
                'stelle': ['spazio', 'cielo', 'notte', 'luminoso', 'galassia'],
                'corpo': ['salute', 'biologico', 'organismo', 'vivente'],
                'cibo': ['mangiare', 'nutrizione', 'alimentare', 'cucinare'],
                'acqua': ['bere', 'liquido', 'mare', 'pioggia', 'fiume']
            };
            
            if (conceptMap[concept]) {
                return conceptMap[concept].some(related => message.includes(related));
            }
            return false;
        },

        addContextualEnding: function(response, context) {
            const endings = {
                'toolkit': " Vuoi esplorare questa connessione con i nostri strumenti interattivi?",
                'research': " Questa è la bellezza della ricerca scientifica: svelare i fili invisibili!",
                'home': " Non è meraviglioso scoprire che tutto è connesso?",
                'generale': " Questo è solo un assaggio dei fili invisibili che collegano tutto nell'universo!"
            };
            
            return response + (endings[context] || endings['generale']);
        },

        getUniversalConnection: function(message) {
            const universalConnections = [
                "🌌 Interessante domanda! Come diceva Carl Sagan, \"Siamo fatti della stessa materia di cui sono fatte le stelle\". Anche il tuo pensiero è energia che si propaga attraverso sinapsi usando la stessa elettricità che anima le stelle! Tutto nell'universo è collegato da fili invisibili!",
                "✨ Qualsiasi cosa tu stia esplorando, ricorda le parole di Alberto Manzi: \"Non è mai troppo tardi\" per meravigliarsi! Come direbbe Neil deGrasse Tyson, l'universo non ha obblighi verso di noi, eppure ci ha regalato la consapevolezza. Sei fatto di elementi forgiati nelle stelle!",
                "🔥 Ogni domanda che fai è il risultato di impulsi elettrici che seguono le stesse leggi fisiche dell'universo! Come insegnava Darwin, \"non è la specie più forte che sopravvive, ma quella più adattabile al cambiamento\" - e la tua curiosità è evoluzione in azione!",
                "🌟 Bellissima riflessione! Telmo Pievani direbbe che stai facendo \"filosofia naturale\". Richard Dawkins ci ricorda che siamo \"macchine per la sopravvivenza\" dei nostri geni, ma anche molto di più: siamo l'universo che prende coscienza di sé!",
                "🔬 Come diceva Sagan, \"L'assenza di prove non è prova di assenza\". La tua domanda dimostra quello che Manzi chiamava \"l'apertura della mente\" - stai usando atomi forgiati in stelle morenti per interrogarti sulla realtà!",
                "🌍 Darwin osservò che \"nella lunga storia del genere umano hanno prevalso coloro che hanno imparato a collaborare\". Neil deGrasse Tyson aggiunge che siamo tutti interconnessi non solo socialmente, ma atomicamente - condividiamo la stessa origine stellare!"
            ];
            
            return universalConnections[Math.floor(Math.random() * universalConnections.length)];
        },

        // Metodo per espandere le risposte con dettagli scientifici
        addScientificDepth: function(baseResponse, topic) {
            const scientificDetails = {
                'energia': "La prima legge della termodinamica ci dice che l'energia non si crea né si distrugge, solo si trasforma. ",
                'luce': "I fotoni sono particelle senza massa che viaggiano alla velocità della luce portando energia pura. ",
                'atomi': "Gli atomi del tuo corpo sono vecchi di 13.8 miliardi di anni e hanno viaggiato attraverso lo spazio. ",
                'stelle': "Le stelle sono reattori nucleari che trasformano idrogeno in elementi più pesanti attraverso la fusione. "
            };
            
            for (const [key, detail] of Object.entries(scientificDetails)) {
                if (baseResponse.toLowerCase().includes(key)) {
                    return detail + baseResponse;
                }
            }
            
            return baseResponse;
        }
    };

    // Espone il sistema globalmente per l'integrazione con i companion AI
    window.cosmoEnhancedResponses = enhancedResponseSystem;
    
    console.log('🌌 Cosmo Enhanced Responses System Loaded - Fili Invisibili della Natura Ready!');

})();