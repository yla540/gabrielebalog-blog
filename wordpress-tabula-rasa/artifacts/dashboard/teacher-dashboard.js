/**
 * TARES Teacher Dashboard - JavaScript Controller
 * Sistema di gestione completo per artefatti educativi
 * Integrato con TARES per personalizzazione e analytics avanzati
 */

class TARESTeacherDashboard {
    constructor() {
        this.artifacts = new Map();
        this.students = new Map();
        this.analytics = new DashboardAnalytics();
        this.artifactEngine = null;
        this.taresIntegration = null;
        
        // Dashboard state
        this.currentView = 'overview';
        this.selectedStudent = null;
        this.selectedArtifact = null;
        
        // Configuration
        this.config = {
            realTimeUpdates: true,
            autoSave: true,
            notificationsEnabled: true,
            analyticsInterval: 30000, // 30 seconds
            maxRecentActivities: 50
        };
        
        this.init();
    }
    
    /**
     * Inizializza dashboard
     */
    async init() {
        try {
            console.log('📊 Initializing TARES Teacher Dashboard...');
            
            // Connetti con TARES Artifact Engine
            await this.connectToArtifactEngine();
            
            // Carica dati iniziali
            await this.loadInitialData();
            
            // Setup eventi UI
            this.bindUIEvents();
            
            // Avvia aggiornamenti real-time
            if (this.config.realTimeUpdates) {
                this.startRealTimeUpdates();
            }
            
            // Setup notifiche
            this.setupNotifications();
            
            console.log('✅ Teacher Dashboard initialized successfully');
            
        } catch (error) {
            console.error('❌ Failed to initialize dashboard:', error);
            this.showErrorNotification('Errore inizializzazione dashboard', error.message);
        }
    }
    
    /**
     * Connetti con TARES Artifact Engine
     */
    async connectToArtifactEngine() {
        if (typeof window.taresArtifactEngine !== 'undefined') {
            this.artifactEngine = window.taresArtifactEngine;
            console.log('🔗 Connected to TARES Artifact Engine');
        }
        
        if (typeof window.taresArtifactIntegration !== 'undefined') {
            this.taresIntegration = window.taresArtifactIntegration;
            console.log('🔗 Connected to TARES Integration');
        }
    }
    
    /**
     * Carica dati iniziali
     */
    async loadInitialData() {
        // Carica artefatti
        await this.loadArtifacts();
        
        // Carica studenti
        await this.loadStudents();
        
        // Carica analytics
        await this.loadAnalytics();
        
        // Update UI
        this.updateDashboardStats();
        this.updateRecentActivity();
    }
    
    /**
     * Carica artefatti esistenti
     */
    async loadArtifacts() {
        try {
            if (this.artifactEngine) {
                const artifactsList = this.artifactEngine.getArtifactsList();
                
                artifactsList.forEach(artifact => {
                    this.artifacts.set(artifact.id, {
                        ...artifact,
                        usage: this.generateUsageData(artifact),
                        performance: this.generatePerformanceData(artifact),
                        students: this.getArtifactStudents(artifact.id)
                    });
                });
            } else {
                // Mock data per demo
                this.loadMockArtifacts();
            }
            
            console.log(`📚 Loaded ${this.artifacts.size} artifacts`);
            
        } catch (error) {
            console.error('Failed to load artifacts:', error);
            this.loadMockArtifacts();
        }
    }
    
    /**
     * Carica studenti
     */
    async loadStudents() {
        try {
            // In produzione, questo caricherà da database/API
            const studentsData = await this.fetchStudentsData();
            
            studentsData.forEach(student => {
                this.students.set(student.id, {
                    ...student,
                    progress: this.calculateStudentProgress(student),
                    brainRotRecovery: this.assessBrainRotRecovery(student),
                    artifactUsage: this.getStudentArtifactUsage(student.id)
                });
            });
            
            console.log(`👥 Loaded ${this.students.size} students`);
            
        } catch (error) {
            console.error('Failed to load students:', error);
            this.loadMockStudents();
        }
    }
    
    /**
     * Carica analytics
     */
    async loadAnalytics() {
        await this.analytics.initialize();
        await this.analytics.loadHistoricalData();
    }
    
    /**
     * Crea nuovo artefatto
     */
    async createNewArtifact(type, config = {}) {
        try {
            if (!this.artifactEngine) {
                throw new Error('Artifact Engine not available');
            }
            
            // Configurazione di default per tipo
            const defaultConfig = this.getDefaultArtifactConfig(type);
            const finalConfig = { ...defaultConfig, ...config };
            
            // Crea artefatto
            const artifact = await this.artifactEngine.createArtifact(type, finalConfig);
            
            // Aggiungi al dashboard
            this.artifacts.set(artifact.id, {
                ...artifact,
                usage: { today: 0, week: 0, month: 0 },
                performance: { effectiveness: 0, completion: 0, satisfaction: 0 },
                students: []
            });
            
            // Update UI
            this.updateArtifactsGrid();
            this.updateDashboardStats();
            
            // Notifica successo
            this.showSuccessNotification('Artefatto Creato', `${artifact.name} è stato creato con successo!`);
            
            return artifact;
            
        } catch (error) {
            console.error('Failed to create artifact:', error);
            this.showErrorNotification('Errore Creazione', error.message);
            throw error;
        }
    }
    
    /**
     * Lancia artefatto per studenti
     */
    async launchArtifact(artifactId, targetStudents = null) {
        try {
            const artifact = this.artifacts.get(artifactId);
            if (!artifact) {
                throw new Error('Artifact not found');
            }
            
            // Determina studenti target
            const students = targetStudents || Array.from(this.students.keys());
            
            // Personalizza per ogni studente se TARES è disponibile
            const launches = [];
            for (const studentId of students) {
                const student = this.students.get(studentId);
                if (student && this.taresIntegration) {
                    const personalization = await this.taresIntegration.personalizeArtifact(
                        artifactId, 
                        artifact.type
                    );
                    launches.push({ studentId, personalization });
                } else {
                    launches.push({ studentId, personalization: null });
                }
            }
            
            // Traccia lancio
            this.analytics.trackArtifactLaunch(artifactId, students.length);
            
            // Update usage stats
            artifact.usage.today++;
            artifact.usage.week++;
            artifact.usage.month++;
            
            // Update UI
            this.updateArtifactsGrid();
            this.addRecentActivity({
                type: 'artifact_launched',
                artifactId: artifactId,
                artifactName: artifact.name,
                studentsCount: students.length,
                timestamp: Date.now()
            });
            
            // Notifica successo
            this.showSuccessNotification(
                'Artefatto Lanciato', 
                `${artifact.name} è stato lanciato per ${students.length} studenti`
            );
            
            return launches;
            
        } catch (error) {
            console.error('Failed to launch artifact:', error);
            this.showErrorNotification('Errore Lancio', error.message);
            throw error;
        }
    }
    
    /**
     * Visualizza analytics dettagliati
     */
    showDetailedAnalytics(artifactId = null) {
        const modal = this.createAnalyticsModal(artifactId);
        document.body.appendChild(modal);
        
        // Load and display data
        this.loadAnalyticsData(modal, artifactId);
    }
    
    /**
     * Esporta dati per reporting
     */
    async exportData(format = 'csv', scope = 'all') {
        try {
            const data = await this.gatherExportData(scope);
            const exported = await this.formatDataForExport(data, format);
            
            // Download file
            this.downloadFile(exported, `tares-dashboard-${scope}-${Date.now()}.${format}`);
            
            this.showSuccessNotification('Export Completato', `Dati esportati in formato ${format.toUpperCase()}`);
            
        } catch (error) {
            console.error('Export failed:', error);
            this.showErrorNotification('Errore Export', error.message);
        }
    }
    
    /**
     * Gestione studenti in difficoltà
     */
    identifyStrugglingStudents() {
        const struggling = [];
        
        for (const [studentId, student] of this.students) {
            if (this.isStudentStruggling(student)) {
                struggling.push({
                    ...student,
                    issues: this.identifyStudentIssues(student),
                    recommendations: this.generateStudentRecommendations(student)
                });
            }
        }
        
        return struggling;
    }
    
    /**
     * Genera report automatico
     */
    async generateAutomaticReport(type = 'weekly') {
        const reportData = {
            period: type,
            generated: new Date().toISOString(),
            artifacts: this.generateArtifactsReport(),
            students: this.generateStudentsReport(),
            performance: this.generatePerformanceReport(),
            recommendations: this.generateTeacherRecommendations()
        };
        
        // Crea visualizzazione report
        const reportModal = this.createReportModal(reportData);
        document.body.appendChild(reportModal);
        
        return reportData;
    }
    
    /**
     * Update real-time dashboard
     */
    startRealTimeUpdates() {
        setInterval(async () => {
            try {
                await this.updateRealTimeData();
            } catch (error) {
                console.warn('Real-time update failed:', error);
            }
        }, this.config.analyticsInterval);
    }
    
    async updateRealTimeData() {
        // Update artifact usage
        for (const [artifactId, artifact] of this.artifacts) {
            const latestUsage = await this.fetchLatestUsage(artifactId);
            if (latestUsage) {
                artifact.usage = latestUsage;
            }
        }
        
        // Update student progress
        for (const [studentId, student] of this.students) {
            const latestProgress = await this.fetchLatestProgress(studentId);
            if (latestProgress) {
                student.progress = latestProgress;
            }
        }
        
        // Update UI elements
        this.updateDashboardStats();
        this.updateStudentsTable();
    }
    
    /**
     * UI Event Bindings
     */
    bindUIEvents() {
        // Sidebar navigation
        document.querySelectorAll('.sidebar-menu a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const view = e.target.getAttribute('href').substring(1);
                this.switchView(view);
            });
        });
        
        // Artifact card actions
        document.addEventListener('click', (e) => {
            if (e.target.matches('.artifact-btn.primary')) {
                const card = e.target.closest('.artifact-card');
                const artifactId = card.dataset.artifactId;
                if (artifactId) {
                    this.launchArtifact(artifactId);
                }
            }
        });
        
        // Modal close events
        document.addEventListener('click', (e) => {
            if (e.target.matches('.modal-overlay') || e.target.matches('.modal-close')) {
                e.target.closest('.modal-overlay').remove();
            }
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch (e.key) {
                    case 'n':
                        e.preventDefault();
                        showCreateArtifactModal();
                        break;
                    case 'e':
                        e.preventDefault();
                        this.exportData();
                        break;
                    case 'r':
                        e.preventDefault();
                        this.generateAutomaticReport();
                        break;
                }
            }
        });
    }
    
    /**
     * Switch dashboard view
     */
    switchView(viewName) {
        // Update sidebar active state
        document.querySelectorAll('.sidebar-menu a').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`[href="#${viewName}"]`).classList.add('active');
        
        // Load view content
        this.loadViewContent(viewName);
        this.currentView = viewName;
    }
    
    async loadViewContent(viewName) {
        const contentBody = document.querySelector('.content-body');
        
        switch (viewName) {
            case 'overview':
                // Already loaded by default
                break;
            case 'neuro-cards':
                contentBody.innerHTML = await this.generateNeuroCardsView();
                break;
            case 'cognitive-writer':
                contentBody.innerHTML = await this.generateCognitiveWriterView();
                break;
            case 'brain-check':
                contentBody.innerHTML = await this.generateBrainCheckView();
                break;
            case 'students':
                contentBody.innerHTML = await this.generateStudentsView();
                break;
            case 'analytics':
                contentBody.innerHTML = await this.generateAnalyticsView();
                break;
            default:
                contentBody.innerHTML = `<div class="loading">Loading ${viewName}...</div>`;
        }
    }
    
    /**
     * Update methods
     */
    updateDashboardStats() {
        // Update stat cards
        document.querySelector('.stat-card:nth-child(1) .stat-value').textContent = this.artifacts.size;
        document.querySelector('.stat-card:nth-child(2) .stat-value').textContent = this.students.size;
        
        // Calculate brain rot recovery rate
        const recoveryRate = this.calculateAverageBrainRotRecovery();
        document.querySelector('.stat-card:nth-child(3) .stat-value').textContent = `${Math.round(recoveryRate)}%`;
        
        // Calculate methodology effectiveness
        const effectiveness = this.calculateMethodologyEffectiveness();
        document.querySelector('.stat-card:nth-child(4) .stat-value').textContent = `${Math.round(effectiveness)}%`;
    }
    
    updateArtifactsGrid() {
        // Implementation for updating artifacts grid
        console.log('🔄 Updating artifacts grid');
    }
    
    updateStudentsTable() {
        // Implementation for updating students table
        console.log('🔄 Updating students table');
    }
    
    updateRecentActivity() {
        const activities = this.analytics.getRecentActivities();
        // Implementation for updating activity feed
        console.log('🔄 Updating recent activity:', activities.length, 'items');
    }
    
    /**
     * Utility methods
     */
    getDefaultArtifactConfig(type) {
        const configs = {
            'neuro-cards': {
                name: 'NeuroCards Personalizzate',
                description: 'Flashcards neuroeducative per recupero brain rot',
                brainRotFeatures: true,
                taresIntegration: true
            },
            'cognitive-writer': {
                name: 'CognitiveWriter Avanzato',
                description: 'Editor intelligente per miglioramento scrittura',
                brainRotDetection: true,
                taresIntegration: true
            },
            'brain-check': {
                name: 'BrainCheck Assessment',
                description: 'Quiz adattivi per valutazione cognitiva',
                adaptiveQuestioning: true,
                taresIntegration: true
            }
        };
        
        return configs[type] || {};
    }
    
    generateUsageData(artifact) {
        return {
            today: Math.floor(Math.random() * 30),
            week: Math.floor(Math.random() * 200),
            month: Math.floor(Math.random() * 800)
        };
    }
    
    generatePerformanceData(artifact) {
        return {
            effectiveness: 60 + Math.random() * 35, // 60-95%
            completion: 70 + Math.random() * 25,   // 70-95%
            satisfaction: 65 + Math.random() * 30  // 65-95%
        };
    }
    
    calculateStudentProgress(student) {
        return {
            overall: 50 + Math.random() * 45, // 50-95%
            brainRotRecovery: 30 + Math.random() * 60, // 30-90%
            engagement: 40 + Math.random() * 50, // 40-90%
            improvement: -10 + Math.random() * 35 // -10% to +25%
        };
    }
    
    calculateAverageBrainRotRecovery() {
        let total = 0;
        let count = 0;
        
        for (const [_, student] of this.students) {
            total += student.progress?.brainRotRecovery || 0;
            count++;
        }
        
        return count > 0 ? total / count : 0;
    }
    
    calculateMethodologyEffectiveness() {
        let total = 0;
        let count = 0;
        
        for (const [_, artifact] of this.artifacts) {
            total += artifact.performance?.effectiveness || 0;
            count++;
        }
        
        return count > 0 ? total / count : 0;
    }
    
    isStudentStruggling(student) {
        return student.progress?.overall < 50 || 
               student.progress?.improvement < -5 ||
               student.progress?.engagement < 30;
    }
    
    /**
     * Notification system
     */
    setupNotifications() {
        this.notificationContainer = document.createElement('div');
        this.notificationContainer.id = 'notification-container';
        this.notificationContainer.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10001;
            max-width: 400px;
        `;
        document.body.appendChild(this.notificationContainer);
    }
    
    showSuccessNotification(title, message) {
        this.showNotification(title, message, 'success');
    }
    
    showErrorNotification(title, message) {
        this.showNotification(title, message, 'error');
    }
    
    showNotification(title, message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.style.cssText = `
            background: ${type === 'success' ? '#22c55e' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            margin-bottom: 10px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.3);
            animation: slideIn 0.3s ease;
        `;
        
        notification.innerHTML = `
            <div style="font-weight: 600; margin-bottom: 5px;">${title}</div>
            <div style="font-size: 0.9rem; opacity: 0.9;">${message}</div>
        `;
        
        this.notificationContainer.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 5000);
    }
    
    /**
     * Mock data for development
     */
    loadMockArtifacts() {
        const mockArtifacts = [
            {
                id: 'neuro-cards-1',
                type: 'neuro-cards',
                name: 'NeuroCards Neuroscienze',
                description: 'Flashcards per memorizzazione brain rot recovery',
                usage: { today: 23, week: 156, month: 678 },
                performance: { effectiveness: 84, completion: 91, satisfaction: 87 },
                students: ['student-1', 'student-2', 'student-3']
            },
            {
                id: 'cognitive-writer-1',
                type: 'cognitive-writer',
                name: 'CognitiveWriter Pro',
                description: 'Editor intelligente per miglioramento scrittura',
                usage: { today: 18, week: 134, month: 523 },
                performance: { effectiveness: 78, completion: 85, satisfaction: 82 },
                students: ['student-1', 'student-4', 'student-5']
            }
        ];
        
        mockArtifacts.forEach(artifact => {
            this.artifacts.set(artifact.id, artifact);
        });
    }
    
    loadMockStudents() {
        const mockStudents = [
            {
                id: 'student-1',
                name: 'Alice Martini',
                class: '3A',
                progress: { overall: 87, brainRotRecovery: 82, engagement: 91, improvement: 15 }
            },
            {
                id: 'student-2', 
                name: 'Luca Rossi',
                class: '3A',
                progress: { overall: 64, brainRotRecovery: 58, engagement: 67, improvement: 8 }
            },
            {
                id: 'student-3',
                name: 'Sofia Bianchi',
                class: '3B', 
                progress: { overall: 92, brainRotRecovery: 89, engagement: 95, improvement: 22 }
            },
            {
                id: 'student-4',
                name: 'Marco Neri',
                class: '3A',
                progress: { overall: 43, brainRotRecovery: 38, engagement: 45, improvement: -3 }
            }
        ];
        
        mockStudents.forEach(student => {
            this.students.set(student.id, student);
        });
    }
    
    async fetchStudentsData() {
        // Mock API call
        return new Promise(resolve => {
            setTimeout(() => {
                this.loadMockStudents();
                resolve(Array.from(this.students.values()));
            }, 100);
        });
    }
}

/**
 * Dashboard Analytics System
 */
class DashboardAnalytics {
    constructor() {
        this.data = {
            usage: new Map(),
            performance: new Map(),
            trends: new Map(),
            activities: []
        };
    }
    
    async initialize() {
        console.log('📊 Initializing Dashboard Analytics');
    }
    
    async loadHistoricalData() {
        // Load historical analytics data
        console.log('📈 Loading historical analytics data');
    }
    
    trackArtifactLaunch(artifactId, studentCount) {
        this.data.activities.push({
            type: 'artifact_launch',
            artifactId: artifactId,
            studentCount: studentCount,
            timestamp: Date.now()
        });
    }
    
    getRecentActivities() {
        return this.data.activities
            .sort((a, b) => b.timestamp - a.timestamp)
            .slice(0, 10);
    }
}

/**
 * Global functions for HTML event handlers
 */
window.teacherDashboard = null;

// Initialize dashboard when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.teacherDashboard = new TARESTeacherDashboard();
});

// Global functions for HTML buttons
function createNewArtifact() {
    showCreateArtifactModal();
}

function showCreateArtifactModal() {
    document.getElementById('create-artifact-modal').classList.add('active');
}

function hideCreateArtifactModal() {
    document.getElementById('create-artifact-modal').classList.remove('active');
}

function createArtifact(type) {
    hideCreateArtifactModal();
    
    if (window.teacherDashboard) {
        window.teacherDashboard.createNewArtifact(type);
    } else {
        alert(`Creating ${type} artifact... (Dashboard not ready)`);
    }
}

function showAnalytics() {
    if (window.teacherDashboard) {
        window.teacherDashboard.showDetailedAnalytics();
    }
}

// CSS for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .artifact-template:hover {
        border-color: #00ff88 !important;
        background: rgba(0, 255, 136, 0.1) !important;
    }
`;
document.head.appendChild(notificationStyles);