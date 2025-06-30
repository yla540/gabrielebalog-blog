/**
 * TARES Artifact Engine
 * Sistema per integrare e personalizzare artefatti Claude per uso educativo
 * Ottimizzato per metodologie Gabriele Balog e lotta al brain rot
 */

class TARESArtifactEngine {
    constructor() {
        this.artifacts = new Map();
        this.templates = new Map();
        this.userProfiles = new Map();
        this.activeArtifacts = new Set();
        
        // Configurazione base
        this.config = {
            apiEndpoint: '/api/artifacts',
            storagePrefix: 'tares_artifact_',
            maxConcurrentArtifacts: 10,
            autoSave: true,
            analytics: true
        };
        
        // Registry artefatti disponibili
        this.artifactRegistry = {
            'neuro-cards': {
                name: 'NeuroCards',
                description: 'Flashcards neuroeducative per memorizzazione attiva',
                template: 'flashcards',
                category: 'memory',
                brainRotFocus: true,
                tarесIntegration: true
            },
            'cognitive-writer': {
                name: 'CognitiveWriter', 
                description: 'Editor intelligente per miglioramento qualità scrittura',
                template: 'writing-editor',
                category: 'communication',
                brainRotFocus: true,
                taresIntegration: true
            },
            'brain-check': {
                name: 'BrainCheck',
                description: 'Quiz adattivi per assessment cognitivo',
                template: 'quiz-builder',
                category: 'assessment',
                brainRotFocus: true,
                taresIntegration: true
            },
            'neuro-maps': {
                name: 'NeuroMaps',
                description: 'Mappe concettuali con connessioni neurocognitive',
                template: 'mind-maps',
                category: 'organization',
                brainRotFocus: false,
                taresIntegration: true
            },
            'method-presenter': {
                name: 'MethodPresenter',
                description: 'Presentazioni per metodologie innovative',
                template: 'presentation',
                category: 'teaching',
                brainRotFocus: false,
                taresIntegration: false
            }
        };
        
        this.init();
    }
    
    /**
     * Inizializza l'engine degli artefatti
     */
    async init() {
        try {
            console.log('🎨 Initializing TARES Artifact Engine...');
            
            // Carica templates
            await this.loadTemplates();
            
            // Inizializza storage
            this.initializeStorage();
            
            // Setup eventi
            this.bindEvents();
            
            // Carica artefatti salvati
            await this.loadSavedArtifacts();
            
            // Integrazione TARES
            this.integrateTARES();
            
            console.log('✅ TARES Artifact Engine initialized successfully');
            
        } catch (error) {
            console.error('❌ Failed to initialize Artifact Engine:', error);
            throw error;
        }
    }
    
    /**
     * Carica templates degli artefatti
     */
    async loadTemplates() {
        const templatePromises = Object.keys(this.artifactRegistry).map(async (artifactId) => {
            const artifact = this.artifactRegistry[artifactId];
            try {
                const template = await this.fetchTemplate(artifact.template);
                this.templates.set(artifactId, {
                    ...artifact,
                    template: template,
                    loaded: true,
                    loadedAt: new Date().toISOString()
                });
            } catch (error) {
                console.warn(`Failed to load template for ${artifactId}:`, error);
                this.templates.set(artifactId, {
                    ...artifact,
                    template: null,
                    loaded: false,
                    error: error.message
                });
            }
        });
        
        await Promise.all(templatePromises);
        console.log(`📂 Loaded ${this.templates.size} artifact templates`);
    }
    
    /**
     * Fetch template specifico
     */
    async fetchTemplate(templateName) {
        // Simulazione fetch - in produzione farebbe richiesta ai template Claude
        const templatePath = `/artifacts/templates/${templateName}/${templateName}.js`;
        
        try {
            const response = await fetch(templatePath);
            if (!response.ok) {
                throw new Error(`Template not found: ${templateName}`);
            }
            return await response.text();
        } catch (error) {
            // Fallback a template locale se disponibile
            return this.getLocalTemplate(templateName);
        }
    }
    
    /**
     * Template locali di fallback
     */
    getLocalTemplate(templateName) {
        const localTemplates = {
            'flashcards': this.getFlashcardsTemplate(),
            'writing-editor': this.getWritingEditorTemplate(),
            'quiz-builder': this.getQuizBuilderTemplate(),
            'mind-maps': this.getMindMapsTemplate(),
            'presentation': this.getPresentationTemplate()
        };
        
        return localTemplates[templateName] || null;
    }
    
    /**
     * Crea nuovo artefatto
     */
    async createArtifact(type, config = {}) {
        if (!this.templates.has(type)) {
            throw new Error(`Artifact type '${type}' not found`);
        }
        
        const template = this.templates.get(type);
        if (!template.loaded) {
            throw new Error(`Template for '${type}' not loaded`);
        }
        
        const artifactId = this.generateArtifactId(type);
        
        const artifact = {
            id: artifactId,
            type: type,
            name: config.name || template.name,
            description: config.description || template.description,
            config: {
                ...this.getDefaultConfig(type),
                ...config
            },
            data: {},
            metadata: {
                created: new Date().toISOString(),
                modified: new Date().toISOString(),
                creator: config.creator || 'anonymous',
                version: '1.0.0',
                taresIntegrated: template.taresIntegration
            },
            state: 'draft',
            analytics: {
                views: 0,
                interactions: 0,
                completions: 0,
                averageTime: 0
            }
        };
        
        // Personalizzazione per Gabriele
        if (template.brainRotFocus) {
            artifact.config.brainRotFeatures = this.getBrainRotFeatures(type);
        }
        
        if (template.taresIntegration) {
            artifact.config.taresIntegration = this.getTARESIntegrationConfig(type);
        }
        
        this.artifacts.set(artifactId, artifact);
        this.activeArtifacts.add(artifactId);
        
        // Auto-save
        if (this.config.autoSave) {
            await this.saveArtifact(artifactId);
        }
        
        // Analytics
        if (this.config.analytics) {
            this.trackEvent('artifact_created', { type, artifactId });
        }
        
        console.log(`🎨 Created artifact: ${artifactId} (${type})`);
        return artifact;
    }
    
    /**
     * Carica artefatto esistente
     */
    async loadArtifact(artifactId) {
        try {
            const savedData = localStorage.getItem(`${this.config.storagePrefix}${artifactId}`);
            if (!savedData) {
                throw new Error(`Artifact ${artifactId} not found`);
            }
            
            const artifact = JSON.parse(savedData);
            this.artifacts.set(artifactId, artifact);
            this.activeArtifacts.add(artifactId);
            
            // Update analytics
            artifact.analytics.views++;
            
            console.log(`📂 Loaded artifact: ${artifactId}`);
            return artifact;
            
        } catch (error) {
            console.error(`Failed to load artifact ${artifactId}:`, error);
            throw error;
        }
    }
    
    /**
     * Salva artefatto
     */
    async saveArtifact(artifactId) {
        const artifact = this.artifacts.get(artifactId);
        if (!artifact) {
            throw new Error(`Artifact ${artifactId} not found`);
        }
        
        artifact.metadata.modified = new Date().toISOString();
        
        try {
            localStorage.setItem(
                `${this.config.storagePrefix}${artifactId}`,
                JSON.stringify(artifact)
            );
            
            console.log(`💾 Saved artifact: ${artifactId}`);
            return true;
            
        } catch (error) {
            console.error(`Failed to save artifact ${artifactId}:`, error);
            throw error;
        }
    }
    
    /**
     * Renderizza artefatto nel DOM
     */
    async renderArtifact(artifactId, containerId) {
        const artifact = this.artifacts.get(artifactId);
        if (!artifact) {
            throw new Error(`Artifact ${artifactId} not found`);
        }
        
        const container = document.getElementById(containerId);
        if (!container) {
            throw new Error(`Container ${containerId} not found`);
        }
        
        const template = this.templates.get(artifact.type);
        const renderer = this.getRenderer(artifact.type);
        
        try {
            // Crea wrapper personalizzato
            const wrapper = this.createArtifactWrapper(artifact);
            
            // Renderizza contenuto specifico
            const content = await renderer.render(artifact, template);
            wrapper.appendChild(content);
            
            // Aggiungi controlli TARES se integrato
            if (artifact.config.taresIntegration) {
                const taresControls = this.createTARESControls(artifact);
                wrapper.appendChild(taresControls);
            }
            
            // Aggiungi al container
            container.innerHTML = '';
            container.appendChild(wrapper);
            
            // Inizializza comportamenti
            this.initializeArtifactBehaviors(artifactId, wrapper);
            
            // Analytics
            this.trackEvent('artifact_rendered', { artifactId, type: artifact.type });
            
            console.log(`🎨 Rendered artifact: ${artifactId}`);
            return wrapper;
            
        } catch (error) {
            console.error(`Failed to render artifact ${artifactId}:`, error);
            this.renderErrorState(container, error);
            throw error;
        }
    }
    
    /**
     * Crea wrapper per artefatto con stile TARES
     */
    createArtifactWrapper(artifact) {
        const wrapper = document.createElement('div');
        wrapper.className = 'tares-artifact-wrapper';
        wrapper.setAttribute('data-artifact-id', artifact.id);
        wrapper.setAttribute('data-artifact-type', artifact.type);
        
        wrapper.innerHTML = `
            <div class="tares-artifact-header">
                <div class="artifact-info">
                    <h3 class="artifact-title">${artifact.name}</h3>
                    <p class="artifact-description">${artifact.description}</p>
                </div>
                <div class="artifact-controls">
                    <button class="artifact-btn" onclick="taresArtifacts.toggleFullscreen('${artifact.id}')">
                        📱 Fullscreen
                    </button>
                    <button class="artifact-btn" onclick="taresArtifacts.shareArtifact('${artifact.id}')">
                        🔗 Share
                    </button>
                    <button class="artifact-btn" onclick="taresArtifacts.saveArtifact('${artifact.id}')">
                        💾 Save
                    </button>
                </div>
            </div>
            <div class="tares-artifact-content" id="artifact-content-${artifact.id}">
                <!-- Contenuto dell'artefatto viene inserito qui -->
            </div>
            <div class="tares-artifact-footer">
                <div class="artifact-stats">
                    <span>👁️ ${artifact.analytics.views} views</span>
                    <span>⚡ ${artifact.analytics.interactions} interactions</span>
                    ${artifact.config.brainRotFeatures ? '<span>🧠 Brain Rot Focus</span>' : ''}
                    ${artifact.config.taresIntegration ? '<span>🤖 TARES Enhanced</span>' : ''}
                </div>
                <div class="artifact-actions">
                    <button class="artifact-action-btn" onclick="taresArtifacts.duplicateArtifact('${artifact.id}')">
                        📋 Duplicate
                    </button>
                    <button class="artifact-action-btn" onclick="taresArtifacts.exportArtifact('${artifact.id}')">
                        📤 Export
                    </button>
                </div>
            </div>
        `;
        
        return wrapper;
    }
    
    /**
     * Crea controlli TARES specifici
     */
    createTARESControls(artifact) {
        const controls = document.createElement('div');
        controls.className = 'tares-integration-controls';
        
        const features = [];
        
        if (artifact.config.brainRotFeatures) {
            features.push(`
                <div class="tares-feature">
                    <label>🧠 Brain Rot Analysis</label>
                    <button onclick="taresArtifacts.runBrainRotAnalysis('${artifact.id}')">
                        Analyze Content
                    </button>
                </div>
            `);
        }
        
        if (artifact.config.taresIntegration?.personalizedContent) {
            features.push(`
                <div class="tares-feature">
                    <label>🎯 Personalization</label>
                    <button onclick="taresArtifacts.personalizeContent('${artifact.id}')">
                        Adapt to Profile
                    </button>
                </div>
            `);
        }
        
        if (artifact.config.taresIntegration?.cognitiveTracking) {
            features.push(`
                <div class="tares-feature">
                    <label>📊 Cognitive Tracking</label>
                    <button onclick="taresArtifacts.showCognitiveStats('${artifact.id}')">
                        View Progress
                    </button>
                </div>
            `);
        }
        
        controls.innerHTML = `
            <div class="tares-controls-header">
                <span class="tares-icon">🤖</span>
                <span>TARES Integration</span>
            </div>
            <div class="tares-controls-content">
                ${features.join('')}
            </div>
        `;
        
        return controls;
    }
    
    /**
     * Ottieni renderer per tipo artefatto
     */
    getRenderer(type) {
        const renderers = {
            'neuro-cards': new NeuroCardsRenderer(),
            'cognitive-writer': new CognitiveWriterRenderer(),
            'brain-check': new BrainCheckRenderer(),
            'neuro-maps': new NeuroMapsRenderer(),
            'method-presenter': new MethodPresenterRenderer()
        };
        
        return renderers[type] || new DefaultRenderer();
    }
    
    /**
     * Configurazione di default per tipo
     */
    getDefaultConfig(type) {
        const configs = {
            'neuro-cards': {
                cardStyle: 'neurocognitive',
                difficulty: 'adaptive',
                repetitionAlgorithm: 'spaced',
                brainRotFocus: true
            },
            'cognitive-writer': {
                analysisLevel: 'advanced',
                suggestionMode: 'gentle',
                brainRotDetection: true,
                taresIntegration: true
            },
            'brain-check': {
                questionType: 'adaptive',
                cognitiveAssessment: true,
                progressTracking: true,
                personalizedFeedback: true
            }
        };
        
        return configs[type] || {};
    }
    
    /**
     * Features specifiche brain rot per tipo
     */
    getBrainRotFeatures(type) {
        const features = {
            'neuro-cards': {
                cognitiveLoadAnalysis: true,
                attentionSpanOptimization: true,
                memoryRetentionTracking: true
            },
            'cognitive-writer': {
                complexityAnalysis: true,
                clarityScoring: true,
                brainRotPatternDetection: true
            },
            'brain-check': {
                cognitiveAssessment: true,
                brainRotSymptomDetection: true,
                recoveryProgressTracking: true
            }
        };
        
        return features[type] || {};
    }
    
    /**
     * Configurazione integrazione TARES
     */
    getTARESIntegrationConfig(type) {
        return {
            personalizedContent: true,
            adaptiveInterface: true,
            cognitiveTracking: true,
            conversationalHelp: true,
            userProfileIntegration: true
        };
    }
    
    /**
     * Template flashcards base
     */
    getFlashcardsTemplate() {
        return `
        <div class="neuro-cards-container">
            <div class="card-deck" id="card-deck">
                <!-- Cards generati dinamicamente -->
            </div>
            <div class="card-controls">
                <button class="card-btn difficult">Difficile</button>
                <button class="card-btn easy">Facile</button>
                <button class="card-btn flip">Gira Carta</button>
            </div>
            <div class="progress-bar">
                <div class="progress-fill"></div>
            </div>
        </div>
        `;
    }
    
    /**
     * Template writing editor base  
     */
    getWritingEditorTemplate() {
        return `
        <div class="cognitive-writer-container">
            <div class="editor-toolbar">
                <button class="tool-btn">B</button>
                <button class="tool-btn">I</button>
                <button class="tool-btn">🧠</button>
            </div>
            <div class="editor-content" contenteditable="true">
                Inizia a scrivere qui...
            </div>
            <div class="cognitive-analysis">
                <div class="analysis-metrics"></div>
                <div class="suggestions-panel"></div>
            </div>
        </div>
        `;
    }
    
    /**
     * Template quiz builder base
     */
    getQuizBuilderTemplate() {
        return `
        <div class="brain-check-container">
            <div class="quiz-header">
                <h3 class="quiz-title">Assessment Cognitivo</h3>
                <div class="quiz-progress"></div>
            </div>
            <div class="question-container">
                <!-- Domande generate dinamicamente -->
            </div>
            <div class="quiz-controls">
                <button class="quiz-btn prev">Precedente</button>
                <button class="quiz-btn next">Successiva</button>
                <button class="quiz-btn submit">Completa</button>
            </div>
        </div>
        `;
    }
    
    /**
     * Template mind maps base
     */
    getMindMapsTemplate() {
        return `
        <div class="neuro-maps-container">
            <div class="map-canvas" id="map-canvas">
                <!-- Mappa generata con D3.js o simile -->
            </div>
            <div class="map-tools">
                <button class="map-tool">+ Nodo</button>
                <button class="map-tool">🔗 Connetti</button>
                <button class="map-tool">🎨 Stile</button>
            </div>
        </div>
        `;
    }
    
    /**
     * Template presentation base
     */
    getPresentationTemplate() {
        return `
        <div class="method-presenter-container">
            <div class="slide-container">
                <div class="slide-content">
                    <!-- Slide content -->
                </div>
            </div>
            <div class="presentation-controls">
                <button class="pres-btn">⬅️</button>
                <span class="slide-counter">1 / 10</span>
                <button class="pres-btn">➡️</button>
            </div>
        </div>
        `;
    }
    
    /**
     * Genera ID unico per artefatto
     */
    generateArtifactId(type) {
        const timestamp = Date.now();
        const random = Math.random().toString(36).substr(2, 9);
        return `${type}_${timestamp}_${random}`;
    }
    
    /**
     * Inizializza storage
     */
    initializeStorage() {
        try {
            // Test localStorage availability
            localStorage.setItem('tares_test', 'test');
            localStorage.removeItem('tares_test');
        } catch (error) {
            console.warn('localStorage not available, using fallback storage');
            this.useMemoryStorage = true;
        }
    }
    
    /**
     * Carica artefatti salvati
     */
    async loadSavedArtifacts() {
        const savedKeys = Object.keys(localStorage).filter(key => 
            key.startsWith(this.config.storagePrefix)
        );
        
        for (const key of savedKeys) {
            try {
                const artifactId = key.replace(this.config.storagePrefix, '');
                await this.loadArtifact(artifactId);
            } catch (error) {
                console.warn(`Failed to load saved artifact from ${key}:`, error);
            }
        }
        
        console.log(`📂 Loaded ${savedKeys.length} saved artifacts`);
    }
    
    /**
     * Integrazione con TARES
     */
    integrateTARES() {
        if (typeof window.taresUnified !== 'undefined') {
            window.taresUnified.registerArtifactEngine(this);
            console.log('🤖 TARES integration activated');
        }
    }
    
    /**
     * Bind eventi globali
     */
    bindEvents() {
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'a') {
                e.preventDefault();
                this.showArtifactSelector();
            }
        });
        
        // Auto-save su window unload
        window.addEventListener('beforeunload', () => {
            if (this.config.autoSave) {
                this.saveAllArtifacts();
            }
        });
    }
    
    /**
     * Utility methods
     */
    trackEvent(event, data) {
        if (this.config.analytics && typeof gtag !== 'undefined') {
            gtag('event', event, {
                custom_parameter_artifact_engine: true,
                ...data
            });
        }
    }
    
    saveAllArtifacts() {
        for (const artifactId of this.activeArtifacts) {
            this.saveArtifact(artifactId);
        }
    }
    
    getArtifactsList() {
        return Array.from(this.artifacts.values());
    }
    
    getArtifactsByType(type) {
        return this.getArtifactsList().filter(artifact => artifact.type === type);
    }
    
    deleteArtifact(artifactId) {
        this.artifacts.delete(artifactId);
        this.activeArtifacts.delete(artifactId);
        localStorage.removeItem(`${this.config.storagePrefix}${artifactId}`);
    }
}

// Export per uso globale
if (typeof window !== 'undefined') {
    window.TARESArtifactEngine = TARESArtifactEngine;
}

export default TARESArtifactEngine;