/**
 * Educational Games Framework
 * Mathematics and Spelling Interactive Tools
 * For Gabriele Balog WordPress Theme
 */

(function($) {
    'use strict';

    // Game Engine Core
    class EducationalGameEngine {
        constructor(container, gameType, level = 1) {
            this.container = container;
            this.gameType = gameType;
            this.level = parseInt(level);
            this.score = 0;
            this.attempts = 0;
            this.startTime = Date.now();
            this.currentProblem = null;
            this.isActive = false;
            
            this.init();
        }
        
        init() {
            this.createGameInterface();
            this.startGame();
        }
        
        createGameInterface() {
            this.container.html(`
                <div class="game-header">
                    <div class="game-progress">
                        <div class="score-display">Punteggio: <span id="score">0</span></div>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: 0%"></div>
                        </div>
                    </div>
                </div>
                <div class="game-content" id="game-content"></div>
                <div class="game-feedback" id="game-feedback"></div>
            `);
        }
        
        startGame() {
            this.isActive = true;
            this.generateProblem();
        }
        
        generateProblem() {
            switch(this.gameType) {
                case 'amici-del-10':
                    this.generateAmiciDel10();
                    break;
                case 'scomposizioni':
                    this.generateScomposizioni();
                    break;
                case 'passaggi-decina':
                    this.generatePassaggiDecina();
                    break;
                case 'stima':
                    this.generateStima();
                    break;
                case 'moltiplicazioni':
                    this.generateMoltiplicazioni();
                    break;
                case 'espressioni':
                    this.generateEspressioni();
                    break;
                case 'costruttore-parole':
                    this.generateCostruttoreParole();
                    break;
                case 'correzioni':
                    this.generateCorrezioni();
                    break;
                case 'dettato':
                    this.generateDettato();
                    break;
                case 'fonemi':
                    this.generateFonemi();
                    break;
            }
        }
        
        // Math Games Implementation
        generateAmiciDel10() {
            const targetNumber = Math.min(10, 5 + this.level);
            const firstNumber = Math.floor(Math.random() * targetNumber) + 1;
            const correctAnswer = targetNumber - firstNumber;
            
            this.currentProblem = {
                question: `Quanto fa ${firstNumber} + ? = ${targetNumber}`,
                correctAnswer: correctAnswer,
                type: 'number-input'
            };
            
            this.renderMathProblem();
        }
        
        generateScomposizioni() {
            const baseNumber = Math.min(20, 5 + (this.level * 3));
            const parts = this.level + 1; // Number of addends
            const decomposition = this.generateRandomDecomposition(baseNumber, parts);
            
            this.currentProblem = {
                question: `Scomponi ${baseNumber} in ${parts} addendi`,
                correctAnswer: decomposition,
                baseNumber: baseNumber,
                parts: parts,
                type: 'decomposition'
            };
            
            this.renderDecompositionProblem();
        }
        
        generatePassaggiDecina() {
            const operations = [
                { op: '+', range: [6, 9] },
                { op: '-', range: [11, 19] }
            ];
            
            const selectedOp = operations[Math.floor(Math.random() * operations.length)];
            const num1 = Math.floor(Math.random() * (selectedOp.range[1] - selectedOp.range[0] + 1)) + selectedOp.range[0];
            
            let num2, correctAnswer;
            if (selectedOp.op === '+') {
                num2 = Math.floor(Math.random() * 8) + 2; // 2-9
                correctAnswer = num1 + num2;
            } else {
                num2 = Math.floor(Math.random() * (num1 - 1)) + 1;
                correctAnswer = num1 - num2;
            }
            
            this.currentProblem = {
                question: `${num1} ${selectedOp.op} ${num2} = ?`,
                correctAnswer: correctAnswer,
                type: 'number-input'
            };
            
            this.renderMathProblem();
        }
        
        generateStima() {
            const items = [
                { name: 'mele in un cestino', min: 8, max: 15 },
                { name: 'bambini in classe', min: 20, max: 30 },
                { name: 'pagine in un libro', min: 50, max: 200 },
                { name: 'stelle visibili', min: 100, max: 1000 }
            ];
            
            const item = items[Math.min(this.level - 1, items.length - 1)];
            const actualNumber = Math.floor(Math.random() * (item.max - item.min + 1)) + item.min;
            const tolerance = Math.ceil(actualNumber * 0.2); // 20% tolerance
            
            this.currentProblem = {
                question: `Stima quante ${item.name} ci sono`,
                correctAnswer: actualNumber,
                tolerance: tolerance,
                type: 'estimation'
            };
            
            this.renderEstimationProblem();
        }
        
        generateMoltiplicazioni() {
            const maxFactor = Math.min(12, 2 + this.level);
            const factor1 = Math.floor(Math.random() * maxFactor) + 1;
            const factor2 = Math.floor(Math.random() * maxFactor) + 1;
            const correctAnswer = factor1 * factor2;
            
            this.currentProblem = {
                question: `${factor1} × ${factor2} = ?`,
                correctAnswer: correctAnswer,
                type: 'number-input'
            };
            
            this.renderMathProblem();
        }
        
        generateEspressioni() {
            const operations = ['+', '-', '×', '÷'];
            const complexity = Math.min(this.level, 4);
            
            let expression, correctAnswer;
            
            switch(complexity) {
                case 1:
                    // Simple: 2 + 3 × 4
                    const a = Math.floor(Math.random() * 9) + 1;
                    const b = Math.floor(Math.random() * 9) + 1;
                    const c = Math.floor(Math.random() * 9) + 1;
                    expression = `${a} + ${b} × ${c}`;
                    correctAnswer = a + (b * c);
                    break;
                    
                case 2:
                    // Medium: (4 + 2) × 3
                    const d = Math.floor(Math.random() * 5) + 2;
                    const e = Math.floor(Math.random() * 5) + 2;
                    const f = Math.floor(Math.random() * 5) + 2;
                    expression = `(${d} + ${e}) × ${f}`;
                    correctAnswer = (d + e) * f;
                    break;
                    
                default:
                    // Complex: 2 × (3 + 4) - 5
                    const g = Math.floor(Math.random() * 4) + 2;
                    const h = Math.floor(Math.random() * 4) + 2;
                    const i = Math.floor(Math.random() * 4) + 2;
                    const j = Math.floor(Math.random() * 5) + 1;
                    expression = `${g} × (${h} + ${i}) - ${j}`;
                    correctAnswer = g * (h + i) - j;
            }
            
            this.currentProblem = {
                question: `Calcola: ${expression}`,
                correctAnswer: correctAnswer,
                type: 'number-input'
            };
            
            this.renderMathProblem();
        }
        
        // Spelling Games Implementation
        generateCostruttoreParole() {
            const wordLists = [
                ['CASA', 'SOLE', 'MARE', 'LUNA'], // Level 1: 4 letters
                ['SCUOLA', 'GIALLO', 'ROSSO', 'VERDE'], // Level 2: 6 letters
                ['COMPUTER', 'TELEFONO', 'QUADERNO', 'BIBLIOTECA'], // Level 3: 8+ letters
            ];
            
            const words = wordLists[Math.min(this.level - 1, wordLists.length - 1)];
            const targetWord = words[Math.floor(Math.random() * words.length)];
            
            this.currentProblem = {
                question: `Costruisci la parola`,
                correctAnswer: targetWord,
                type: 'word-builder'
            };
            
            this.renderWordBuilderProblem();
        }
        
        generateCorrezioni() {
            const commonErrors = [
                { wrong: 'QUORE', correct: 'CUORE' },
                { wrong: 'SQUOLA', correct: 'SCUOLA' },
                { wrong: 'AQUA', correct: 'ACQUA' },
                { wrong: 'FARMACIA', correct: 'FARMACIA' }, // Correct as distractor
                { wrong: 'GIORNALE', correct: 'GIORNALE' }, // Correct as distractor
            ];
            
            const problem = commonErrors[Math.floor(Math.random() * commonErrors.length)];
            
            this.currentProblem = {
                question: `Correggi se necessario: "${problem.wrong}"`,
                correctAnswer: problem.correct,
                wrongWord: problem.wrong,
                type: 'correction'
            };
            
            this.renderCorrectionProblem();
        }
        
        generateDettato() {
            const sentences = [
                'Il gatto dorme sul divano.',
                'Maria mangia una mela rossa.',
                'Oggi piove e fa freddo.',
                'I bambini giocano nel parco.'
            ];
            
            const sentence = sentences[Math.floor(Math.random() * sentences.length)];
            
            this.currentProblem = {
                question: 'Ascolta e scrivi la frase',
                correctAnswer: sentence.toUpperCase(),
                audio: sentence,
                type: 'dictation'
            };
            
            this.renderDictationProblem();
        }
        
        generateFonemi() {
            const phonemeGroups = [
                { sound: 'CA-CO-CU', words: ['CASA', 'CODA', 'CUBO'] },
                { sound: 'GA-GO-GU', words: ['GATTO', 'GOLA', 'GUFO'] },
                { sound: 'GIA-GIO-GIU', words: ['GIALLO', 'GIOCO', 'GIUSEPPE'] }
            ];
            
            const group = phonemeGroups[Math.floor(Math.random() * phonemeGroups.length)];
            const correctWord = group.words[Math.floor(Math.random() * group.words.length)];
            
            // Add distractors
            const allWords = phonemeGroups.flatMap(g => g.words);
            const distractors = allWords.filter(w => !group.words.includes(w))
                                     .sort(() => Math.random() - 0.5)
                                     .slice(0, 2);
            
            const options = [correctWord, ...distractors].sort(() => Math.random() - 0.5);
            
            this.currentProblem = {
                question: `Quale parola contiene il suono "${group.sound}"?`,
                correctAnswer: correctWord,
                options: options,
                type: 'phoneme-match'
            };
            
            this.renderPhonemeProblem();
        }
        
        // Rendering Methods
        renderMathProblem() {
            const content = this.container.find('#game-content');
            content.html(`
                <div class="math-problem">${this.currentProblem.question}</div>
                <div class="answer-input">
                    <input type="number" id="answer-input" placeholder="Inserisci la risposta" />
                    <button id="submit-answer" class="btn-primary">Conferma</button>
                </div>
            `);
            
            this.bindAnswerEvents();
        }
        
        renderDecompositionProblem() {
            const content = this.container.find('#game-content');
            const { baseNumber, parts } = this.currentProblem;
            
            let inputs = '';
            for (let i = 0; i < parts; i++) {
                inputs += `<input type="number" class="decomp-input" data-index="${i}" min="0" max="${baseNumber}" /> ${i < parts - 1 ? '+' : '='}`;
            }
            inputs += ` ${baseNumber}`;
            
            content.html(`
                <div class="math-problem">${this.currentProblem.question}</div>
                <div class="decomposition-inputs">${inputs}</div>
                <button id="submit-decomposition" class="btn-primary">Verifica</button>
            `);
            
            this.bindDecompositionEvents();
        }
        
        renderEstimationProblem() {
            const content = this.container.find('#game-content');
            const { correctAnswer, tolerance } = this.currentProblem;
            
            content.html(`
                <div class="estimation-problem">
                    <div class="math-problem">${this.currentProblem.question}</div>
                    <div class="estimation-visual">
                        <div class="items-container" id="items-container"></div>
                    </div>
                    <div class="answer-input">
                        <input type="number" id="estimate-input" placeholder="La tua stima" />
                        <button id="submit-estimate" class="btn-primary">Stima!</button>
                    </div>
                </div>
            `);
            
            this.generateEstimationVisual();
            this.bindEstimationEvents();
        }
        
        renderWordBuilderProblem() {
            const content = this.container.find('#game-content');
            const word = this.currentProblem.correctAnswer;
            
            let slots = '';
            for (let i = 0; i < word.length; i++) {
                slots += `<div class="letter-slot" data-index="${i}"></div>`;
            }
            
            // Scramble letters
            const letters = word.split('').sort(() => Math.random() - 0.5);
            let letterButtons = '';
            letters.forEach((letter, index) => {
                letterButtons += `<button class="letter-btn" data-letter="${letter}">${letter}</button>`;
            });
            
            content.html(`
                <div class="word-builder-problem">
                    <div class="game-title">Costruisci la parola</div>
                    <div class="word-builder">${slots}</div>
                    <div class="letter-options">${letterButtons}</div>
                    <button id="clear-word" class="btn-secondary">Ricomincia</button>
                </div>
            `);
            
            this.bindWordBuilderEvents();
        }
        
        renderCorrectionProblem() {
            const content = this.container.find('#game-content');
            const { wrongWord, correctAnswer } = this.currentProblem;
            
            content.html(`
                <div class="correction-problem">
                    <div class="math-problem">${this.currentProblem.question}</div>
                    <div class="correction-input">
                        <input type="text" id="correction-input" value="${wrongWord}" />
                        <button id="submit-correction" class="btn-primary">Conferma</button>
                    </div>
                </div>
            `);
            
            this.bindCorrectionEvents();
        }
        
        renderDictationProblem() {
            const content = this.container.find('#game-content');
            
            content.html(`
                <div class="dictation-problem">
                    <div class="math-problem">${this.currentProblem.question}</div>
                    <div class="audio-controls">
                        <button id="play-audio" class="btn-secondary">🔊 Ascolta</button>
                        <button id="replay-audio" class="btn-secondary">🔁 Riascolta</button>
                    </div>
                    <div class="dictation-input">
                        <textarea id="dictation-text" placeholder="Scrivi quello che hai sentito..."></textarea>
                        <button id="submit-dictation" class="btn-primary">Conferma</button>
                    </div>
                </div>
            `);
            
            this.bindDictationEvents();
        }
        
        renderPhonemeProblem() {
            const content = this.container.find('#game-content');
            const { options } = this.currentProblem;
            
            let optionButtons = '';
            options.forEach(option => {
                optionButtons += `<button class="phoneme-option" data-word="${option}">${option}</button>`;
            });
            
            content.html(`
                <div class="phoneme-problem">
                    <div class="math-problem">${this.currentProblem.question}</div>
                    <div class="phoneme-options">${optionButtons}</div>
                </div>
            `);
            
            this.bindPhonemeEvents();
        }
        
        // Event Binding Methods
        bindAnswerEvents() {
            const self = this;
            
            $('#submit-answer').on('click', function() {
                const answer = parseInt($('#answer-input').val());
                self.checkAnswer(answer);
            });
            
            $('#answer-input').on('keypress', function(e) {
                if (e.which === 13) { // Enter key
                    $('#submit-answer').click();
                }
            });
        }
        
        bindDecompositionEvents() {
            const self = this;
            
            $('#submit-decomposition').on('click', function() {
                const answers = [];
                $('.decomp-input').each(function() {
                    answers.push(parseInt($(this).val()) || 0);
                });
                self.checkDecomposition(answers);
            });
        }
        
        bindEstimationEvents() {
            const self = this;
            
            $('#submit-estimate').on('click', function() {
                const estimate = parseInt($('#estimate-input').val());
                self.checkEstimation(estimate);
            });
        }
        
        bindWordBuilderEvents() {
            const self = this;
            let currentIndex = 0;
            
            $('.letter-btn').on('click', function() {
                const letter = $(this).data('letter');
                const slot = $(`.letter-slot[data-index="${currentIndex}"]`);
                
                if (slot.length && currentIndex < self.currentProblem.correctAnswer.length) {
                    slot.text(letter).addClass('filled');
                    $(this).prop('disabled', true);
                    currentIndex++;
                    
                    if (currentIndex >= self.currentProblem.correctAnswer.length) {
                        self.checkWordBuilder();
                    }
                }
            });
            
            $('#clear-word').on('click', function() {
                $('.letter-slot').text('').removeClass('filled');
                $('.letter-btn').prop('disabled', false);
                currentIndex = 0;
            });
        }
        
        bindCorrectionEvents() {
            const self = this;
            
            $('#submit-correction').on('click', function() {
                const correction = $('#correction-input').val().toUpperCase();
                self.checkCorrection(correction);
            });
        }
        
        bindDictationEvents() {
            const self = this;
            
            $('#play-audio, #replay-audio').on('click', function() {
                self.speakText(self.currentProblem.audio);
            });
            
            $('#submit-dictation').on('click', function() {
                const text = $('#dictation-text').val().toUpperCase();
                self.checkDictation(text);
            });
        }
        
        bindPhonemeEvents() {
            const self = this;
            
            $('.phoneme-option').on('click', function() {
                const word = $(this).data('word');
                self.checkPhoneme(word);
            });
        }
        
        // Answer Checking Methods
        checkAnswer(answer) {
            const isCorrect = answer === this.currentProblem.correctAnswer;
            this.processAnswer(isCorrect);
        }
        
        checkDecomposition(answers) {
            const sum = answers.reduce((a, b) => a + b, 0);
            const isCorrect = sum === this.currentProblem.baseNumber && 
                             answers.every(num => num > 0);
            this.processAnswer(isCorrect);
        }
        
        checkEstimation(estimate) {
            const { correctAnswer, tolerance } = this.currentProblem;
            const isCorrect = Math.abs(estimate - correctAnswer) <= tolerance;
            this.processAnswer(isCorrect, `Il numero esatto era ${correctAnswer}`);
        }
        
        checkWordBuilder() {
            const builtWord = $('.letter-slot').map(function() {
                return $(this).text();
            }).get().join('');
            
            const isCorrect = builtWord === this.currentProblem.correctAnswer;
            this.processAnswer(isCorrect);
        }
        
        checkCorrection(correction) {
            const isCorrect = correction === this.currentProblem.correctAnswer;
            this.processAnswer(isCorrect);
        }
        
        checkDictation(text) {
            const normalizedText = text.replace(/[.,!?]/g, '').trim();
            const normalizedAnswer = this.currentProblem.correctAnswer.replace(/[.,!?]/g, '').trim();
            const isCorrect = normalizedText === normalizedAnswer;
            this.processAnswer(isCorrect);
        }
        
        checkPhoneme(word) {
            const isCorrect = word === this.currentProblem.correctAnswer;
            this.processAnswer(isCorrect);
        }
        
        // Game Logic Methods
        processAnswer(isCorrect, additionalInfo = '') {
            this.attempts++;
            
            if (isCorrect) {
                this.score += this.calculateScore();
                this.showFeedback('success', 'Corretto! Ottimo lavoro!', additionalInfo);
                this.updateScore();
                
                setTimeout(() => {
                    this.generateProblem();
                }, 2000);
            } else {
                this.showFeedback('error', 'Non corretto. Riprova!', additionalInfo);
            }
            
            this.saveProgress();
        }
        
        calculateScore() {
            const baseScore = 10;
            const levelMultiplier = this.level;
            const speedBonus = Math.max(0, 20 - Math.floor((Date.now() - this.startTime) / 1000));
            
            return baseScore * levelMultiplier + speedBonus;
        }
        
        showFeedback(type, message, additionalInfo = '') {
            const feedback = this.container.find('#game-feedback');
            const fullMessage = additionalInfo ? `${message} ${additionalInfo}` : message;
            
            feedback.html(`
                <div class="${type}-message">
                    ${fullMessage}
                </div>
            `).show();
            
            setTimeout(() => {
                feedback.fadeOut();
            }, 3000);
        }
        
        updateScore() {
            this.container.find('#score').text(this.score);
            const progress = Math.min((this.attempts / 10) * 100, 100);
            this.container.find('.progress-fill').css('width', progress + '%');
        }
        
        generateRandomDecomposition(number, parts) {
            const result = [];
            let remaining = number;
            
            for (let i = 0; i < parts - 1; i++) {
                const max = remaining - (parts - i - 1);
                const value = Math.floor(Math.random() * max) + 1;
                result.push(value);
                remaining -= value;
            }
            
            result.push(remaining);
            return result.sort(() => Math.random() - 0.5);
        }
        
        generateEstimationVisual() {
            const container = $('#items-container');
            const itemCount = this.currentProblem.correctAnswer;
            
            // Create visual representation (dots, shapes, etc.)
            for (let i = 0; i < itemCount; i++) {
                const item = $('<div class="estimation-item"></div>');
                item.css({
                    width: '8px',
                    height: '8px',
                    backgroundColor: '#3b82f6',
                    borderRadius: '50%',
                    display: 'inline-block',
                    margin: '2px'
                });
                container.append(item);
            }
        }
        
        speakText(text) {
            if ('speechSynthesis' in window) {
                const utterance = new SpeechSynthesisUtterance(text);
                utterance.lang = 'it-IT';
                utterance.rate = 0.8;
                speechSynthesis.speak(utterance);
            } else {
                alert('Audio non supportato dal browser. Testo: ' + text);
            }
        }
        
        saveProgress() {
            const progressData = {
                game_id: this.gameType,
                score: this.score,
                completion_time: Date.now() - this.startTime,
                level: this.level,
                attempts: this.attempts
            };
            
            // Send to WordPress via AJAX
            $.post(gabrielebalog_ajax.ajax_url, {
                action: 'save_game_progress',
                nonce: gabrielebalog_ajax.nonce,
                ...progressData
            });
        }
    }
    
    // Initialize Games on Page Load
    $(document).ready(function() {
        $('.educational-game').each(function() {
            const gameType = $(this).data('game-type');
            const level = $(this).data('level') || 1;
            const container = $(this);
            
            new EducationalGameEngine(container, gameType, level);
        });
        
        // Intersection Observer for animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);
        
        document.querySelectorAll('.fade-in').forEach(el => {
            observer.observe(el);
        });
    });
    
})(jQuery);