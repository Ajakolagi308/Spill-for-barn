// Spilldata og spillogikk for Magiske Spillverden
// 60+ spill for barn med jente-tema

// ========== SPILLDATA ==========
const gameData = [
    // ABC & BOKSTAVER (10 spill)
    { id: 'abc-1', category: 'abc', name: 'Finn Bokstaven', icon: '🔤', description: 'Trykk på riktig bokstav!', levels: 3 },
    { id: 'abc-2', category: 'abc', name: 'ABC-Rekkefølge', icon: '🅰️', description: 'Sett bokstavene i rekkefølge', levels: 3 },
    { id: 'abc-3', category: 'abc', name: 'Stor og Liten', icon: '🔠', description: 'Match stor og liten bokstav', levels: 3 },
    { id: 'abc-4', category: 'abc', name: 'Bokstav-Lyd', icon: '🔊', description: 'Hvilken bokstav starter ordet med?', levels: 3 },
    { id: 'abc-5', category: 'abc', name: 'Skriv Bokstaven', icon: '✏️', description: 'Skriv bokstaven du ser', levels: 3 },
    { id: 'abc-6', category: 'abc', name: 'Bokstav-Memory', icon: '🎴', description: 'Finn bokstav-parene', levels: 3 },
    { id: 'abc-7', category: 'abc', name: 'Manglende Bokstav', icon: '❓', description: 'Hvilken bokstav mangler?', levels: 3 },
    { id: 'abc-8', category: 'abc', name: 'Ordbygging', icon: '🏗️', description: 'Bygg enkle ord', levels: 3 },
    { id: 'abc-9', category: 'abc', name: 'Vokal-Jakt', icon: '🎯', description: 'Finn alle vokalene!', levels: 3 },
    { id: 'abc-10', category: 'abc', name: 'Bokstav-Ballong', icon: '🎈', description: 'Sprett ballonger med riktig bokstav', levels: 3 },

    // TALL & MATTE (10 spill)
    { id: 'math-1', category: 'math', name: 'Tell Dyrene', icon: '🐰', description: 'Hvor mange dyr ser du?', levels: 3 },
    { id: 'math-2', category: 'math', name: 'Tall-Rekkefølge', icon: '🔢', description: 'Sett tallene i rekkefølge', levels: 3 },
    { id: 'math-3', category: 'math', name: 'Pluss-Moro', icon: '➕', description: 'Enkle plusstykker', levels: 3 },
    { id: 'math-4', category: 'math', name: 'Minus-Magi', icon: '➖', description: 'Enkle minusstykker', levels: 3 },
    { id: 'math-5', category: 'math', name: 'Tall-Memory', icon: '🎴', description: 'Match tall og mengde', levels: 3 },
    { id: 'math-6', category: 'math', name: 'Større eller Mindre', icon: '⚖️', description: 'Hvilket tall er størst?', levels: 3 },
    { id: 'math-7', category: 'math', name: 'Manglende Tall', icon: '❓', description: 'Hvilket tall mangler?', levels: 3 },
    { id: 'math-8', category: 'math', name: 'Dobbelt Så Mange', icon: '✖️', description: 'Finn det dobbelte', levels: 3 },
    { id: 'math-9', category: 'math', name: 'Form-Telling', icon: '🔷', description: 'Tell formene', levels: 3 },
    { id: 'math-10', category: 'math', name: 'Mynt-Spill', icon: '🪙', description: 'Tell pengene', levels: 3 },

    // MEMORY & HUKOMMELSE (10 spill)
    { id: 'memory-1', category: 'memory', name: 'Dyre-Memory', icon: '🦋', description: 'Finn dyreparene', levels: 3 },
    { id: 'memory-2', category: 'memory', name: 'Frukt-Memory', icon: '🍓', description: 'Finn fruktparene', levels: 3 },
    { id: 'memory-3', category: 'memory', name: 'Blomster-Memory', icon: '🌸', description: 'Finn blomsterparene', levels: 3 },
    { id: 'memory-4', category: 'memory', name: 'Hva Forsvant?', icon: '👀', description: 'Husk hva som var der', levels: 3 },
    { id: 'memory-5', category: 'memory', name: 'Rekkefølge-Husk', icon: '📝', description: 'Husk rekkefølgen', levels: 3 },
    { id: 'memory-6', category: 'memory', name: 'Farge-Memory', icon: '🌈', description: 'Husk fargene', levels: 3 },
    { id: 'memory-7', category: 'memory', name: 'Lyd-Memory', icon: '🎵', description: 'Match lydene', levels: 3 },
    { id: 'memory-8', category: 'memory', name: 'Mønster-Husk', icon: '🔲', description: 'Kopier mønsteret', levels: 3 },
    { id: 'memory-9', category: 'memory', name: 'Emoji-Memory', icon: '😊', description: 'Finn emoji-parene', levels: 3 },
    { id: 'memory-10', category: 'memory', name: 'Prinsesse-Memory', icon: '👸', description: 'Finn prinsesseparene', levels: 3 },

    // PUSLESPILL & LOGIKK (10 spill)
    { id: 'puzzle-1', category: 'puzzle', name: 'Bilde-Puslespill', icon: '🧩', description: 'Sett sammen bildet', levels: 3 },
    { id: 'puzzle-2', category: 'puzzle', name: 'Hva Kommer Neste?', icon: '➡️', description: 'Fullfør mønsteret', levels: 3 },
    { id: 'puzzle-3', category: 'puzzle', name: 'Sorter Størrelse', icon: '📏', description: 'Minst til størst', levels: 3 },
    { id: 'puzzle-4', category: 'puzzle', name: 'Finn Skyggen', icon: '👤', description: 'Match formen med skyggen', levels: 3 },
    { id: 'puzzle-5', category: 'puzzle', name: 'Labyrint', icon: '🌀', description: 'Finn veien ut', levels: 3 },
    { id: 'puzzle-6', category: 'puzzle', name: 'Hva Hører Sammen?', icon: '🔗', description: 'Match tingene som hører sammen', levels: 3 },
    { id: 'puzzle-7', category: 'puzzle', name: 'Finn Feilen', icon: '🔍', description: 'Hva er feil i bildet?', levels: 3 },
    { id: 'puzzle-8', category: 'puzzle', name: 'Farge-Logikk', icon: '🎨', description: 'Hvilken farge passer?', levels: 3 },
    { id: 'puzzle-9', category: 'puzzle', name: 'Telle-Puslespill', icon: '🔢', description: 'Løs gåten med tall', levels: 3 },
    { id: 'puzzle-10', category: 'puzzle', name: 'Form-Puslespill', icon: '🔷', description: 'Hvilken form passer?', levels: 3 },

    // ACTION & REFLEKS (10 spill)
    { id: 'action-1', category: 'action', name: 'Fang Stjernene', icon: '⭐', description: 'Fang de fallende stjernene', levels: 3 },
    { id: 'action-2', category: 'action', name: 'Ballong-Pop', icon: '🎈', description: 'Sprett ballongene', levels: 3 },
    { id: 'action-3', category: 'action', name: 'Sommerfugl-Jakt', icon: '🦋', description: 'Fang sommerfuglene', levels: 3 },
    { id: 'action-4', category: 'action', name: 'Hoppe-Kanin', icon: '🐰', description: 'Hopp over hindringer', levels: 3 },
    { id: 'action-5', category: 'action', name: 'Frukt-Fangst', icon: '🍎', description: 'Samle fruktene', levels: 3 },
    { id: 'action-6', category: 'action', name: 'Regnbue-Løp', icon: '🌈', description: 'Løp på regnbuen', levels: 3 },
    { id: 'action-7', category: 'action', name: 'Boble-Sprett', icon: '🫧', description: 'Sprett alle boblene', levels: 3 },
    { id: 'action-8', category: 'action', name: 'Hjerter-Samler', icon: '💖', description: 'Samle hjertene', levels: 3 },
    { id: 'action-9', category: 'action', name: 'Godteri-Regn', icon: '🍬', description: 'Fang godteriet', levels: 3 },
    { id: 'action-10', category: 'action', name: 'Diamant-Jeger', icon: '💎', description: 'Finn diamantene', levels: 3 },

    // KREATIVT & MORO (10 spill)
    { id: 'creative-1', category: 'creative', name: 'Fargelegging', icon: '🖍️', description: 'Fargelegg fine bilder', levels: 3 },
    { id: 'creative-2', category: 'creative', name: 'Tegne-Tid', icon: '✏️', description: 'Tegn og skap', levels: 3 },
    { id: 'creative-3', category: 'creative', name: 'Musikk-Maker', icon: '🎹', description: 'Lag din egen melodi', levels: 3 },
    { id: 'creative-4', category: 'creative', name: 'Mønster-Kunst', icon: '🎨', description: 'Lag fine mønstre', levels: 3 },
    { id: 'creative-5', category: 'creative', name: 'Ansikt-Lager', icon: '😊', description: 'Lag morsomme ansikter', levels: 3 },
    { id: 'creative-6', category: 'creative', name: 'Klipp og Lim', icon: '✂️', description: 'Lag collage', levels: 3 },
    { id: 'creative-7', category: 'creative', name: 'Blomster-Bukett', icon: '💐', description: 'Lag en fin bukett', levels: 3 },
    { id: 'creative-8', category: 'creative', name: 'Kake-Dekorering', icon: '🎂', description: 'Dekorer kaken', levels: 3 },
    { id: 'creative-9', category: 'creative', name: 'Smykke-Design', icon: '📿', description: 'Lag fine smykker', levels: 3 },
    { id: 'creative-10', category: 'creative', name: 'Hage-Design', icon: '🌷', description: 'Design din drømmehage', levels: 3 },

    // ENHJØRNING & MAGI (10 spill)
    { id: 'unicorn-1', category: 'unicorn', name: 'Enhjørning-Løp', icon: '🦄', description: 'Ri på enhjørningen', levels: 3 },
    { id: 'unicorn-2', category: 'unicorn', name: 'Magi-Trylling', icon: '✨', description: 'Tryll med magi', levels: 3 },
    { id: 'unicorn-3', category: 'unicorn', name: 'Regnbue-Maling', icon: '🌈', description: 'Mal med regnbuefarger', levels: 3 },
    { id: 'unicorn-4', category: 'unicorn', name: 'Fe-Dans', icon: '🧚', description: 'Dans med feene', levels: 3 },
    { id: 'unicorn-5', category: 'unicorn', name: 'Tryllestav-Samling', icon: '🪄', description: 'Samle tryllestaver', levels: 3 },
    { id: 'unicorn-6', category: 'unicorn', name: 'Sky-Hopping', icon: '☁️', description: 'Hopp på skyene', levels: 3 },
    { id: 'unicorn-7', category: 'unicorn', name: 'Stjerne-Magi', icon: '🌟', description: 'Samle magiske stjerner', levels: 3 },
    { id: 'unicorn-8', category: 'unicorn', name: 'Enhjørning-Stell', icon: '🦄', description: 'Stell enhjørningen', levels: 3 },
    { id: 'unicorn-9', category: 'unicorn', name: 'Magisk Portal', icon: '🌀', description: 'Finn den magiske portalen', levels: 3 },
    { id: 'unicorn-10', category: 'unicorn', name: 'Krystall-Jakt', icon: '💎', description: 'Finn de magiske krystallene', levels: 3 },

    // BYGG & DESIGN (10 spill)
    { id: 'building-1', category: 'building', name: 'Drømmehus', icon: '🏠', description: 'Bygg ditt drømmehus', levels: 3 },
    { id: 'building-2', category: 'building', name: 'Slott-Byggeren', icon: '🏰', description: 'Bygg et prinsesseslott', levels: 3 },
    { id: 'building-3', category: 'building', name: 'Rom-Design', icon: '🛋️', description: 'Innred rommet', levels: 3 },
    { id: 'building-4', category: 'building', name: 'Tårn-Stable', icon: '🗼', description: 'Bygg det høyeste tårnet', levels: 3 },
    { id: 'building-5', category: 'building', name: 'Hage-Bygging', icon: '🌻', description: 'Bygg en vakker hage', levels: 3 },
    { id: 'building-6', category: 'building', name: 'Lekeplass', icon: '🎠', description: 'Design en lekeplass', levels: 3 },
    { id: 'building-7', category: 'building', name: 'Blomster-Butikk', icon: '🌸', description: 'Bygg en blomsterbutikk', levels: 3 },
    { id: 'building-8', category: 'building', name: 'Kafé-Design', icon: '☕', description: 'Lag din egen kafé', levels: 3 },
    { id: 'building-9', category: 'building', name: 'Treehouse', icon: '🌳', description: 'Bygg et trehus', levels: 3 },
    { id: 'building-10', category: 'building', name: 'By-Byggeren', icon: '🌆', description: 'Bygg en liten by', levels: 3 },

    // DUKKER & OMSORG (10 spill)
    { id: 'dolls-1', category: 'dolls', name: 'Dukke-Stell', icon: '👧', description: 'Ta vare på dukken', levels: 3 },
    { id: 'dolls-2', category: 'dolls', name: 'Kle På Dukken', icon: '👗', description: 'Velg fine klær', levels: 3 },
    { id: 'dolls-3', category: 'dolls', name: 'Mat-Tid', icon: '🍼', description: 'Gi dukken mat', levels: 3 },
    { id: 'dolls-4', category: 'dolls', name: 'Sove-Tid', icon: '😴', description: 'Legg dukken', levels: 3 },
    { id: 'dolls-5', category: 'dolls', name: 'Bade-Tid', icon: '🛁', description: 'Bade dukken', levels: 3 },
    { id: 'dolls-6', category: 'dolls', name: 'Dukke-Doktor', icon: '🩺', description: 'Hjelp dukken', levels: 3 },
    { id: 'dolls-7', category: 'dolls', name: 'Te-Selskap', icon: '🍵', description: 'Ha teselskap', levels: 3 },
    { id: 'dolls-8', category: 'dolls', name: 'Dukke-Frisør', icon: '💇', description: 'Style håret', levels: 3 },
    { id: 'dolls-9', category: 'dolls', name: 'Kjæledyr-Pass', icon: '🐱', description: 'Ta vare på kjæledyr', levels: 3 },
    { id: 'dolls-10', category: 'dolls', name: 'Baby-Pass', icon: '👶', description: 'Pass på babyen', levels: 3 },

    // TAKTIKK & STRATEGI (5 spill)
    { id: 'strategy-1', category: 'strategy', name: 'Tre På Rad', icon: '⭕', description: 'Vinn tre på rad', levels: 3 },
    { id: 'strategy-2', category: 'strategy', name: 'Brikke-Strategi', icon: '♟️', description: 'Flytt brikkene smart', levels: 3 },
    { id: 'strategy-3', category: 'strategy', name: 'Tank-Kommandør', icon: '🎖️', description: 'Led tankene dine', levels: 3 },
    { id: 'strategy-4', category: 'strategy', name: 'Borg-Forsvar', icon: '🏰', description: 'Forsvare slottet', levels: 3 },
    { id: 'strategy-5', category: 'strategy', name: 'Puslespill-Mester', icon: '🧠', description: 'Løs vanskelige puslespill', levels: 3 }
];

// ========== SPILLKLASSER ==========

// Basis spillklasse
class BaseGame {
    constructor(gameId, container) {
        this.gameId = gameId;
        this.container = container;
        this.score = 0;
        this.level = 1;
        this.maxLevel = 3;
        this.isPlaying = false;
        this.gameData = gameData.find(g => g.id === gameId);
    }

    start() {
        this.isPlaying = true;
        this.score = 0;
        this.updateDisplay();
        this.render();
    }

    updateDisplay() {
        document.getElementById('current-score').textContent = this.score;
        document.getElementById('current-level').textContent = this.level;
    }

    addScore(points) {
        this.score += points;
        this.updateDisplay();
        soundManager.playPoint();
    }

    win() {
        this.isPlaying = false;
        const stars = this.calculateStars();
        soundManager.playVictory();

        gameStorage.updateGameProgress(this.gameId, {
            score: this.score,
            level: this.level,
            stars: stars,
            category: this.gameData.category
        });

        showVictory(this.score, stars, this.level < this.maxLevel);
    }

    calculateStars() {
        if (this.score >= 300) return 3;
        if (this.score >= 200) return 2;
        if (this.score >= 100) return 1;
        return 0;
    }

    render() {
        // Overstyres av hver spillklasse
    }

    destroy() {
        this.isPlaying = false;
        this.container.innerHTML = '';
    }
}

// ========== MEMORY-SPILL ==========
class MemoryGame extends BaseGame {
    constructor(gameId, container, theme) {
        super(gameId, container);
        this.theme = theme;
        this.cards = [];
        this.flippedCards = [];
        this.matchedPairs = 0;
        this.moves = 0;
    }

    getThemeEmojis() {
        const themes = {
            animals: ['🐱', '🐶', '🐰', '🦋', '🐸', '🐼', '🦄', '🐨'],
            fruits: ['🍎', '🍓', '🍊', '🍋', '🍇', '🍉', '🍒', '🥝'],
            flowers: ['🌸', '🌺', '🌻', '🌷', '🌹', '💐', '🌼', '🏵️'],
            emojis: ['😊', '😍', '🥰', '😎', '🤩', '😇', '🥳', '😻'],
            princess: ['👸', '🏰', '👑', '💎', '🦄', '✨', '🌈', '🎀'],
            default: ['⭐', '💖', '🌈', '🦋', '🌸', '🎀', '💎', '🦄']
        };
        return themes[this.theme] || themes.default;
    }

    start() {
        super.start();
        this.matchedPairs = 0;
        this.moves = 0;
        this.flippedCards = [];

        const gridSizes = { 1: 4, 2: 6, 3: 8 };
        const pairCount = gridSizes[this.level] || 4;

        const emojis = this.getThemeEmojis().slice(0, pairCount);
        this.cards = [...emojis, ...emojis]
            .sort(() => Math.random() - 0.5)
            .map((emoji, index) => ({
                id: index,
                emoji: emoji,
                flipped: false,
                matched: false
            }));

        this.render();
    }

    render() {
        const cols = this.level === 1 ? 4 : (this.level === 2 ? 4 : 4);

        this.container.innerHTML = `
            <div class="game-instructions">
                <h3>🎴 ${this.gameData.name}</h3>
                <p>Finn alle parene! Trykk på kortene for å snu dem.</p>
            </div>
            <div class="memory-grid" style="grid-template-columns: repeat(${cols}, 80px);">
                ${this.cards.map(card => `
                    <div class="memory-card ${card.flipped ? 'flipped' : ''} ${card.matched ? 'matched' : ''}"
                         data-id="${card.id}">
                        ${card.flipped || card.matched ? card.emoji : '🌟'}
                    </div>
                `).join('')}
            </div>
            <p style="text-align: center; margin-top: 20px; font-size: 1.2rem;">
                Trekk: ${this.moves} | Par funnet: ${this.matchedPairs}/${this.cards.length/2}
            </p>
        `;

        this.container.querySelectorAll('.memory-card').forEach(card => {
            card.addEventListener('click', (e) => this.flipCard(e));
        });
    }

    flipCard(e) {
        if (!this.isPlaying) return;

        const cardElement = e.target;
        const cardId = parseInt(cardElement.dataset.id);
        const card = this.cards.find(c => c.id === cardId);

        if (!card || card.flipped || card.matched || this.flippedCards.length >= 2) return;

        card.flipped = true;
        this.flippedCards.push(card);
        soundManager.playFlip();
        this.render();

        if (this.flippedCards.length === 2) {
            this.moves++;
            this.checkMatch();
        }
    }

    checkMatch() {
        const [card1, card2] = this.flippedCards;

        setTimeout(() => {
            if (card1.emoji === card2.emoji) {
                card1.matched = true;
                card2.matched = true;
                this.matchedPairs++;
                this.addScore(50);
                soundManager.playMatch();

                if (this.matchedPairs === this.cards.length / 2) {
                    const bonusPoints = Math.max(0, 200 - this.moves * 5);
                    this.addScore(bonusPoints);
                    setTimeout(() => this.win(), 500);
                }
            } else {
                card1.flipped = false;
                card2.flipped = false;
                soundManager.playWrong();
            }

            this.flippedCards = [];
            this.render();
        }, 800);
    }
}

// ========== QUIZ-SPILL ==========
class QuizGame extends BaseGame {
    constructor(gameId, container, quizType) {
        super(gameId, container);
        this.quizType = quizType;
        this.currentQuestion = 0;
        this.questions = [];
    }

    generateQuestions() {
        const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const questions = [];
        const questionCount = 5 + (this.level * 2);

        for (let i = 0; i < questionCount; i++) {
            if (this.quizType === 'findLetter') {
                const targetLetter = alphabet[Math.floor(Math.random() * alphabet.length)];
                const options = [targetLetter];
                while (options.length < 4) {
                    const randomLetter = alphabet[Math.floor(Math.random() * alphabet.length)];
                    if (!options.includes(randomLetter)) options.push(randomLetter);
                }
                questions.push({
                    question: `Finn bokstaven: ${targetLetter}`,
                    options: options.sort(() => Math.random() - 0.5),
                    correct: targetLetter
                });
            } else if (this.quizType === 'counting') {
                const count = Math.floor(Math.random() * (5 + this.level * 2)) + 1;
                const emoji = ['🐰', '🌸', '⭐', '🦋', '💖'][Math.floor(Math.random() * 5)];
                const options = [count];
                while (options.length < 4) {
                    const num = Math.floor(Math.random() * 10) + 1;
                    if (!options.includes(num)) options.push(num);
                }
                questions.push({
                    question: emoji.repeat(count),
                    questionText: 'Hvor mange ser du?',
                    options: options.sort((a, b) => a - b),
                    correct: count
                });
            } else if (this.quizType === 'addition') {
                const a = Math.floor(Math.random() * (3 + this.level * 2)) + 1;
                const b = Math.floor(Math.random() * (3 + this.level * 2)) + 1;
                const correct = a + b;
                const options = [correct];
                while (options.length < 4) {
                    const num = Math.floor(Math.random() * 15) + 1;
                    if (!options.includes(num)) options.push(num);
                }
                questions.push({
                    question: `${a} + ${b} = ?`,
                    options: options.sort((a, b) => a - b),
                    correct: correct
                });
            } else if (this.quizType === 'subtraction') {
                const a = Math.floor(Math.random() * (5 + this.level * 2)) + 5;
                const b = Math.floor(Math.random() * a);
                const correct = a - b;
                const options = [correct];
                while (options.length < 4) {
                    const num = Math.floor(Math.random() * 10);
                    if (!options.includes(num)) options.push(num);
                }
                questions.push({
                    question: `${a} - ${b} = ?`,
                    options: options.sort((a, b) => a - b),
                    correct: correct
                });
            } else if (this.quizType === 'biggerSmaller') {
                const a = Math.floor(Math.random() * 10) + 1;
                let b = Math.floor(Math.random() * 10) + 1;
                while (b === a) b = Math.floor(Math.random() * 10) + 1;
                questions.push({
                    question: `Hvilket tall er størst?`,
                    options: [a, b],
                    correct: Math.max(a, b)
                });
            }
        }

        return questions;
    }

    start() {
        super.start();
        this.currentQuestion = 0;
        this.questions = this.generateQuestions();
        this.render();
    }

    render() {
        if (this.currentQuestion >= this.questions.length) {
            this.win();
            return;
        }

        const q = this.questions[this.currentQuestion];

        this.container.innerHTML = `
            <div class="quiz-container">
                <div class="progress-container">
                    <div class="progress-bar" style="width: ${(this.currentQuestion / this.questions.length) * 100}%">
                        ${this.currentQuestion + 1} / ${this.questions.length}
                    </div>
                </div>
                <div class="quiz-question">
                    ${q.questionText ? `<p>${q.questionText}</p>` : ''}
                    <p style="font-size: 2rem;">${q.question}</p>
                </div>
                <div class="quiz-options">
                    ${q.options.map(opt => `
                        <button class="quiz-option" data-answer="${opt}">${opt}</button>
                    `).join('')}
                </div>
            </div>
        `;

        this.container.querySelectorAll('.quiz-option').forEach(btn => {
            btn.addEventListener('click', (e) => this.answer(e));
        });
    }

    answer(e) {
        if (!this.isPlaying) return;

        const selected = e.target.dataset.answer;
        const q = this.questions[this.currentQuestion];
        const isCorrect = selected == q.correct;

        if (isCorrect) {
            e.target.classList.add('correct');
            this.addScore(20 + this.level * 10);
            soundManager.playCorrect();
        } else {
            e.target.classList.add('wrong');
            soundManager.playWrong();
            this.container.querySelector(`[data-answer="${q.correct}"]`).classList.add('correct');
        }

        setTimeout(() => {
            this.currentQuestion++;
            this.render();
        }, 1000);
    }
}

// ========== FANGESPILL ==========
class CatchGame extends BaseGame {
    constructor(gameId, container, theme) {
        super(gameId, container);
        this.theme = theme;
        this.items = [];
        this.catcherX = 50;
        this.timeLeft = 30;
        this.timer = null;
        this.spawnTimer = null;
        this.animationFrame = null;
    }

    getThemeItems() {
        const themes = {
            stars: { good: ['⭐', '🌟', '✨'], bad: ['💣'], catcher: '🧺' },
            balloons: { good: ['🎈', '🎈', '🎈'], bad: ['💥'], catcher: '📍' },
            butterflies: { good: ['🦋', '🦋', '🦋'], bad: ['🕷️'], catcher: '🥅' },
            fruits: { good: ['🍎', '🍓', '🍊', '🍇'], bad: ['🌵'], catcher: '🧺' },
            hearts: { good: ['💖', '💕', '❤️', '💗'], bad: ['💔'], catcher: '💝' },
            candy: { good: ['🍬', '🍭', '🍫', '🧁'], bad: ['🥦'], catcher: '🎀' },
            diamonds: { good: ['💎', '💎', '✨'], bad: ['🪨'], catcher: '👑' },
            bubbles: { good: ['🫧', '🫧', '⚪'], bad: [], catcher: '👆' }
        };
        return themes[this.theme] || themes.stars;
    }

    start() {
        super.start();
        this.items = [];
        this.catcherX = 50;
        this.timeLeft = 25 + this.level * 5;
        this.render();
        this.startGame();
    }

    render() {
        const themeItems = this.getThemeItems();

        this.container.innerHTML = `
            <div class="game-instructions">
                <h3>${this.gameData.icon} ${this.gameData.name}</h3>
                <p>Bruk musen eller piltaster for å fange!</p>
            </div>
            <div class="game-timer">⏱️ ${this.timeLeft}s</div>
            <div class="catch-game" id="catch-area">
                ${this.items.map((item, i) => `
                    <div class="catch-item" data-index="${i}" style="left: ${item.x}%; top: ${item.y}px; animation-duration: ${item.speed}s;">
                        ${item.emoji}
                    </div>
                `).join('')}
                <div class="catcher" style="left: calc(${this.catcherX}% - 25px);">
                    ${themeItems.catcher}
                </div>
            </div>
        `;

        // Legg til event listeners
        const catchArea = document.getElementById('catch-area');
        if (catchArea) {
            catchArea.addEventListener('mousemove', (e) => {
                const rect = catchArea.getBoundingClientRect();
                this.catcherX = ((e.clientX - rect.left) / rect.width) * 100;
                this.updateCatcher();
            });

            this.container.querySelectorAll('.catch-item').forEach(item => {
                item.addEventListener('click', (e) => this.catchItem(e));
            });
        }

        document.addEventListener('keydown', this.handleKeydown.bind(this));
    }

    handleKeydown(e) {
        if (!this.isPlaying) return;
        if (e.key === 'ArrowLeft') {
            this.catcherX = Math.max(0, this.catcherX - 5);
            this.updateCatcher();
        } else if (e.key === 'ArrowRight') {
            this.catcherX = Math.min(100, this.catcherX + 5);
            this.updateCatcher();
        }
    }

    updateCatcher() {
        const catcher = this.container.querySelector('.catcher');
        if (catcher) {
            catcher.style.left = `calc(${this.catcherX}% - 25px)`;
        }
        this.checkCatches();
    }

    startGame() {
        const themeItems = this.getThemeItems();

        // Spawn items
        this.spawnTimer = setInterval(() => {
            if (!this.isPlaying) return;

            const isGood = Math.random() > 0.15;
            const emojis = isGood ? themeItems.good : themeItems.bad;
            if (emojis.length === 0) return;

            this.items.push({
                emoji: emojis[Math.floor(Math.random() * emojis.length)],
                x: Math.random() * 90 + 5,
                y: -50,
                speed: 3 + Math.random() * 2 - this.level * 0.3,
                isGood: isGood
            });

            this.renderItems();
        }, 800 - this.level * 100);

        // Timer
        this.timer = setInterval(() => {
            this.timeLeft--;
            const timerEl = this.container.querySelector('.game-timer');
            if (timerEl) {
                timerEl.textContent = `⏱️ ${this.timeLeft}s`;
                if (this.timeLeft <= 5) timerEl.classList.add('warning');
            }

            if (this.timeLeft <= 0) {
                this.endGame();
            }
        }, 1000);

        // Animate items falling
        this.animateItems();
    }

    animateItems() {
        if (!this.isPlaying) return;

        this.items.forEach(item => {
            item.y += 3 + this.level;
        });

        // Remove items that fell off screen
        this.items = this.items.filter(item => item.y < 450);

        this.renderItems();
        this.checkCatches();

        this.animationFrame = requestAnimationFrame(() => this.animateItems());
    }

    renderItems() {
        const catchArea = document.getElementById('catch-area');
        if (!catchArea) return;

        const themeItems = this.getThemeItems();
        const itemsHtml = this.items.map((item, i) => `
            <div class="catch-item" data-index="${i}" style="left: ${item.x}%; top: ${item.y}px;">
                ${item.emoji}
            </div>
        `).join('');

        const catcher = catchArea.querySelector('.catcher');
        catchArea.innerHTML = itemsHtml + `
            <div class="catcher" style="left: calc(${this.catcherX}% - 25px);">
                ${themeItems.catcher}
            </div>
        `;

        this.container.querySelectorAll('.catch-item').forEach(item => {
            item.addEventListener('click', (e) => this.catchItem(e));
        });
    }

    checkCatches() {
        const toRemove = [];

        this.items.forEach((item, index) => {
            if (item.y >= 350 && item.y <= 400) {
                const distance = Math.abs(item.x - this.catcherX);
                if (distance < 15) {
                    if (item.isGood) {
                        this.addScore(10);
                        soundManager.playCatch();
                    } else {
                        this.score = Math.max(0, this.score - 20);
                        this.updateDisplay();
                        soundManager.playWrong();
                    }
                    toRemove.push(index);
                }
            }
        });

        this.items = this.items.filter((_, i) => !toRemove.includes(i));
    }

    catchItem(e) {
        const index = parseInt(e.target.dataset.index);
        const item = this.items[index];
        if (!item) return;

        if (item.isGood) {
            this.addScore(10);
            soundManager.playCatch();
        } else {
            this.score = Math.max(0, this.score - 20);
            this.updateDisplay();
            soundManager.playWrong();
        }

        this.items.splice(index, 1);
        this.renderItems();
    }

    endGame() {
        this.isPlaying = false;
        clearInterval(this.timer);
        clearInterval(this.spawnTimer);
        cancelAnimationFrame(this.animationFrame);
        document.removeEventListener('keydown', this.handleKeydown);
        this.win();
    }

    destroy() {
        clearInterval(this.timer);
        clearInterval(this.spawnTimer);
        cancelAnimationFrame(this.animationFrame);
        document.removeEventListener('keydown', this.handleKeydown);
        super.destroy();
    }
}

// ========== MØNSTER-SPILL ==========
class PatternGame extends BaseGame {
    constructor(gameId, container) {
        super(gameId, container);
        this.pattern = [];
        this.currentRound = 0;
    }

    start() {
        super.start();
        this.currentRound = 0;
        this.nextRound();
    }

    generatePattern() {
        const items = ['🔴', '🔵', '🟢', '🟡', '🟣', '🟠'];
        const length = 3 + this.level + this.currentRound;
        return Array.from({ length }, () => items[Math.floor(Math.random() * (4 + this.level))]);
    }

    nextRound() {
        this.pattern = this.generatePattern();
        const missingIndex = Math.floor(Math.random() * this.pattern.length);
        const correctAnswer = this.pattern[missingIndex];

        const displayPattern = [...this.pattern];
        displayPattern[missingIndex] = '❓';

        const options = [correctAnswer];
        const allItems = ['🔴', '🔵', '🟢', '🟡', '🟣', '🟠'];
        while (options.length < 4) {
            const item = allItems[Math.floor(Math.random() * allItems.length)];
            if (!options.includes(item)) options.push(item);
        }

        this.container.innerHTML = `
            <div class="quiz-container">
                <div class="game-instructions">
                    <h3>🔮 ${this.gameData.name}</h3>
                    <p>Hvilken farge mangler i mønsteret?</p>
                </div>
                <div class="progress-container">
                    <div class="progress-bar" style="width: ${(this.currentRound / (3 + this.level)) * 100}%">
                        Runde ${this.currentRound + 1}
                    </div>
                </div>
                <div class="quiz-question" style="font-size: 3rem; letter-spacing: 10px;">
                    ${displayPattern.join(' ')}
                </div>
                <div class="quiz-options">
                    ${options.sort(() => Math.random() - 0.5).map(opt => `
                        <button class="quiz-option" data-answer="${opt}" style="font-size: 2rem;">${opt}</button>
                    `).join('')}
                </div>
            </div>
        `;

        this.container.querySelectorAll('.quiz-option').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const selected = e.target.dataset.answer;
                if (selected === correctAnswer) {
                    e.target.classList.add('correct');
                    this.addScore(30);
                    soundManager.playCorrect();
                } else {
                    e.target.classList.add('wrong');
                    soundManager.playWrong();
                }

                setTimeout(() => {
                    this.currentRound++;
                    if (this.currentRound >= 3 + this.level) {
                        this.win();
                    } else {
                        this.nextRound();
                    }
                }, 800);
            });
        });
    }
}

// ========== SEKVENS-SPILL (Simon Says) ==========
class SequenceGame extends BaseGame {
    constructor(gameId, container) {
        super(gameId, container);
        this.sequence = [];
        this.playerSequence = [];
        this.isShowingSequence = false;
    }

    start() {
        super.start();
        this.sequence = [];
        this.playerSequence = [];
        this.addToSequence();
    }

    addToSequence() {
        const colors = ['🔴', '🔵', '🟢', '🟡'];
        this.sequence.push(colors[Math.floor(Math.random() * colors.length)]);
        this.showSequence();
    }

    showSequence() {
        this.isShowingSequence = true;
        this.render();

        let i = 0;
        const showNext = () => {
            if (i >= this.sequence.length) {
                this.isShowingSequence = false;
                this.playerSequence = [];
                this.render();
                return;
            }

            const color = this.sequence[i];
            this.highlightColor(color);
            soundManager.playTone(300 + i * 100, 0.3);

            setTimeout(() => {
                this.unhighlightAll();
                i++;
                setTimeout(showNext, 300);
            }, 500);
        };

        setTimeout(showNext, 500);
    }

    render() {
        this.container.innerHTML = `
            <div class="game-instructions">
                <h3>🧠 ${this.gameData.name}</h3>
                <p>${this.isShowingSequence ? 'Se på rekkefølgen!' : 'Din tur! Trykk på fargene i riktig rekkefølge.'}</p>
            </div>
            <p style="text-align: center; font-size: 1.3rem;">Sekvens lengde: ${this.sequence.length}</p>
            <div style="display: grid; grid-template-columns: repeat(2, 100px); gap: 20px; justify-content: center; margin: 40px 0;">
                <button class="color-btn sequence-btn" data-color="🔴" style="background: #ff6b6b; width: 100px; height: 100px; font-size: 2rem;">🔴</button>
                <button class="color-btn sequence-btn" data-color="🔵" style="background: #74b9ff; width: 100px; height: 100px; font-size: 2rem;">🔵</button>
                <button class="color-btn sequence-btn" data-color="🟢" style="background: #55efc4; width: 100px; height: 100px; font-size: 2rem;">🟢</button>
                <button class="color-btn sequence-btn" data-color="🟡" style="background: #ffeaa7; width: 100px; height: 100px; font-size: 2rem;">🟡</button>
            </div>
        `;

        if (!this.isShowingSequence) {
            this.container.querySelectorAll('.sequence-btn').forEach(btn => {
                btn.addEventListener('click', (e) => this.playerClick(e.target.dataset.color));
            });
        }
    }

    highlightColor(color) {
        const btn = this.container.querySelector(`[data-color="${color}"]`);
        if (btn) btn.style.transform = 'scale(1.2)';
    }

    unhighlightAll() {
        this.container.querySelectorAll('.sequence-btn').forEach(btn => {
            btn.style.transform = 'scale(1)';
        });
    }

    playerClick(color) {
        if (this.isShowingSequence) return;

        this.playerSequence.push(color);
        this.highlightColor(color);
        soundManager.playClick();

        setTimeout(() => this.unhighlightAll(), 200);

        const index = this.playerSequence.length - 1;
        if (this.playerSequence[index] !== this.sequence[index]) {
            soundManager.playWrong();
            this.win();
            return;
        }

        if (this.playerSequence.length === this.sequence.length) {
            this.addScore(this.sequence.length * 20);
            soundManager.playCorrect();

            if (this.sequence.length >= 5 + this.level * 2) {
                setTimeout(() => this.win(), 500);
            } else {
                setTimeout(() => this.addToSequence(), 1000);
            }
        }
    }
}

// ========== SORTERINGS-SPILL ==========
class SortingGame extends BaseGame {
    constructor(gameId, container, sortType) {
        super(gameId, container);
        this.sortType = sortType;
        this.items = [];
        this.currentRound = 0;
    }

    start() {
        super.start();
        this.currentRound = 0;
        this.nextRound();
    }

    nextRound() {
        const count = 4 + this.level;

        if (this.sortType === 'size') {
            const sizes = ['🔵', '🔵', '🔵', '🔵', '🔵'].map((emoji, i) => ({
                emoji: emoji,
                size: 1 + i * 0.3,
                value: i + 1
            })).slice(0, count);

            this.items = [...sizes].sort(() => Math.random() - 0.5);
            this.correctOrder = sizes.map(s => s.value);
        } else if (this.sortType === 'numbers') {
            const nums = Array.from({ length: count }, (_, i) => i + 1);
            this.items = nums.sort(() => Math.random() - 0.5).map(n => ({ value: n, display: n }));
            this.correctOrder = nums;
        }

        this.render();
    }

    render() {
        this.container.innerHTML = `
            <div class="game-instructions">
                <h3>📏 ${this.gameData.name}</h3>
                <p>Trykk på ${this.sortType === 'size' ? 'sirklene' : 'tallene'} i rekkefølge fra minst til størst!</p>
            </div>
            <div class="progress-container">
                <div class="progress-bar" style="width: ${(this.currentRound / (3 + this.level)) * 100}%">
                    Runde ${this.currentRound + 1}
                </div>
            </div>
            <div style="display: flex; gap: 20px; justify-content: center; flex-wrap: wrap; margin: 40px 0;">
                ${this.items.map((item, i) => `
                    <button class="sort-item" data-index="${i}" data-value="${item.value}"
                            style="font-size: ${this.sortType === 'size' ? item.size * 2 : 2}rem;
                                   width: ${this.sortType === 'size' ? item.size * 60 : 80}px;
                                   height: ${this.sortType === 'size' ? item.size * 60 : 80}px;
                                   background: var(--purple-light);
                                   border: 3px solid var(--purple);
                                   border-radius: 50%;
                                   cursor: pointer;
                                   transition: all 0.3s ease;">
                        ${this.sortType === 'size' ? item.emoji : item.display}
                    </button>
                `).join('')}
            </div>
            <div id="selected-order" style="text-align: center; font-size: 1.5rem; min-height: 50px;"></div>
        `;

        this.selectedOrder = [];
        this.container.querySelectorAll('.sort-item').forEach(btn => {
            btn.addEventListener('click', (e) => this.selectItem(e));
        });
    }

    selectItem(e) {
        const btn = e.target;
        const value = parseInt(btn.dataset.value);

        if (this.selectedOrder.includes(value)) return;

        this.selectedOrder.push(value);
        btn.style.background = 'var(--mint)';
        btn.style.pointerEvents = 'none';
        soundManager.playClick();

        const orderDisplay = document.getElementById('selected-order');
        orderDisplay.textContent = this.selectedOrder.join(' → ');

        if (this.selectedOrder.length === this.items.length) {
            const isCorrect = JSON.stringify(this.selectedOrder) === JSON.stringify(this.correctOrder);

            if (isCorrect) {
                this.addScore(50);
                soundManager.playCorrect();
            } else {
                soundManager.playWrong();
            }

            setTimeout(() => {
                this.currentRound++;
                if (this.currentRound >= 3 + this.level) {
                    this.win();
                } else {
                    this.nextRound();
                }
            }, 1000);
        }
    }
}

// ========== TRE PÅ RAD ==========
class TicTacToeGame extends BaseGame {
    constructor(gameId, container) {
        super(gameId, container);
        this.board = Array(9).fill(null);
        this.playerSymbol = '💖';
        this.computerSymbol = '⭐';
        this.isPlayerTurn = true;
    }

    start() {
        super.start();
        this.board = Array(9).fill(null);
        this.isPlayerTurn = true;
        this.render();
    }

    render() {
        this.container.innerHTML = `
            <div class="game-instructions">
                <h3>⭕ ${this.gameData.name}</h3>
                <p>Du er ${this.playerSymbol}. Få tre på rad!</p>
            </div>
            <div style="display: grid; grid-template-columns: repeat(3, 100px); gap: 10px; justify-content: center; margin: 30px 0;">
                ${this.board.map((cell, i) => `
                    <button class="ttt-cell" data-index="${i}"
                            style="width: 100px; height: 100px; font-size: 3rem;
                                   background: ${cell ? 'var(--purple-light)' : 'white'};
                                   border: 3px solid var(--purple);
                                   border-radius: 15px;
                                   cursor: ${cell ? 'default' : 'pointer'};">
                        ${cell || ''}
                    </button>
                `).join('')}
            </div>
            <p style="text-align: center; font-size: 1.2rem;">
                ${this.isPlayerTurn ? 'Din tur!' : 'Datamaskinen tenker...'}
            </p>
        `;

        this.container.querySelectorAll('.ttt-cell').forEach(cell => {
            cell.addEventListener('click', (e) => this.playerMove(e));
        });
    }

    playerMove(e) {
        if (!this.isPlayerTurn) return;

        const index = parseInt(e.target.dataset.index);
        if (this.board[index]) return;

        this.board[index] = this.playerSymbol;
        soundManager.playClick();
        this.isPlayerTurn = false;
        this.render();

        const winner = this.checkWinner();
        if (winner) {
            this.handleWinner(winner);
            return;
        }

        if (this.board.every(cell => cell)) {
            this.handleDraw();
            return;
        }

        setTimeout(() => this.computerMove(), 500);
    }

    computerMove() {
        const difficulty = this.level;
        let move;

        if (difficulty >= 2 && Math.random() > 0.3) {
            move = this.findBestMove();
        } else {
            const emptyCells = this.board.map((c, i) => c ? null : i).filter(i => i !== null);
            move = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        }

        if (move !== undefined) {
            this.board[move] = this.computerSymbol;
            soundManager.playClick();
        }

        this.isPlayerTurn = true;
        this.render();

        const winner = this.checkWinner();
        if (winner) {
            this.handleWinner(winner);
            return;
        }

        if (this.board.every(cell => cell)) {
            this.handleDraw();
        }
    }

    findBestMove() {
        // Sjekk om vi kan vinne
        for (let i = 0; i < 9; i++) {
            if (!this.board[i]) {
                this.board[i] = this.computerSymbol;
                if (this.checkWinner() === this.computerSymbol) {
                    this.board[i] = null;
                    return i;
                }
                this.board[i] = null;
            }
        }

        // Blokker spilleren
        for (let i = 0; i < 9; i++) {
            if (!this.board[i]) {
                this.board[i] = this.playerSymbol;
                if (this.checkWinner() === this.playerSymbol) {
                    this.board[i] = null;
                    return i;
                }
                this.board[i] = null;
            }
        }

        // Ta midten
        if (!this.board[4]) return 4;

        // Ta et hjørne
        const corners = [0, 2, 6, 8].filter(i => !this.board[i]);
        if (corners.length) return corners[Math.floor(Math.random() * corners.length)];

        // Ta en side
        const sides = [1, 3, 5, 7].filter(i => !this.board[i]);
        return sides[Math.floor(Math.random() * sides.length)];
    }

    checkWinner() {
        const lines = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];

        for (const [a, b, c] of lines) {
            if (this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c]) {
                return this.board[a];
            }
        }
        return null;
    }

    handleWinner(winner) {
        if (winner === this.playerSymbol) {
            this.addScore(100 + this.level * 50);
            soundManager.playVictory();
        } else {
            soundManager.playGameOver();
        }
        setTimeout(() => this.win(), 1500);
    }

    handleDraw() {
        this.addScore(25);
        setTimeout(() => this.win(), 1500);
    }
}

// ========== TEGNE-SPILL ==========
class DrawingGame extends BaseGame {
    constructor(gameId, container) {
        super(gameId, container);
        this.canvas = null;
        this.ctx = null;
        this.isDrawing = false;
        this.currentColor = '#FF69B4';
        this.brushSize = 5;
    }

    start() {
        super.start();
        this.score = 100; // Gir poeng bare for å tegne
        this.render();
        this.setupCanvas();
    }

    render() {
        const colors = ['#FF69B4', '#FF6B6B', '#FFA500', '#FFD700', '#55EFC4', '#74B9FF', '#A29BFE', '#000000', '#FFFFFF'];

        this.container.innerHTML = `
            <div class="game-instructions">
                <h3>🎨 ${this.gameData.name}</h3>
                <p>Tegn hva du vil! Bruk fargene nedenfor.</p>
            </div>
            <div class="color-palette">
                ${colors.map(color => `
                    <button class="color-btn ${color === this.currentColor ? 'active' : ''}"
                            data-color="${color}"
                            style="background: ${color}; ${color === '#FFFFFF' ? 'border: 2px solid #ccc;' : ''}">
                    </button>
                `).join('')}
            </div>
            <div class="brush-sizes">
                <button class="brush-btn ${this.brushSize === 3 ? 'active' : ''}" data-size="3">Liten</button>
                <button class="brush-btn ${this.brushSize === 8 ? 'active' : ''}" data-size="8">Medium</button>
                <button class="brush-btn ${this.brushSize === 15 ? 'active' : ''}" data-size="15">Stor</button>
                <button class="magic-btn secondary" id="clear-canvas" style="padding: 10px 20px; font-size: 1rem;">🗑️ Tøm</button>
            </div>
            <canvas id="drawing-canvas" class="drawing-canvas" width="600" height="350"></canvas>
            <div style="text-align: center; margin-top: 20px;">
                <button class="magic-btn" id="finish-drawing">✨ Ferdig!</button>
            </div>
        `;

        // Event listeners
        this.container.querySelectorAll('.color-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.currentColor = e.target.dataset.color;
                this.container.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
            });
        });

        this.container.querySelectorAll('.brush-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                if (e.target.dataset.size) {
                    this.brushSize = parseInt(e.target.dataset.size);
                    this.container.querySelectorAll('.brush-btn').forEach(b => b.classList.remove('active'));
                    e.target.classList.add('active');
                }
            });
        });

        document.getElementById('clear-canvas')?.addEventListener('click', () => {
            this.ctx.fillStyle = '#FFFFFF';
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        });

        document.getElementById('finish-drawing')?.addEventListener('click', () => {
            soundManager.playVictory();
            this.win();
        });
    }

    setupCanvas() {
        this.canvas = document.getElementById('drawing-canvas');
        this.ctx = this.canvas.getContext('2d');

        this.ctx.fillStyle = '#FFFFFF';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.lineCap = 'round';

        this.canvas.addEventListener('mousedown', (e) => this.startDrawing(e));
        this.canvas.addEventListener('mousemove', (e) => this.draw(e));
        this.canvas.addEventListener('mouseup', () => this.stopDrawing());
        this.canvas.addEventListener('mouseout', () => this.stopDrawing());

        // Touch support
        this.canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.startDrawing(e.touches[0]);
        });
        this.canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            this.draw(e.touches[0]);
        });
        this.canvas.addEventListener('touchend', () => this.stopDrawing());
    }

    startDrawing(e) {
        this.isDrawing = true;
        this.draw(e);
    }

    draw(e) {
        if (!this.isDrawing) return;

        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        this.ctx.strokeStyle = this.currentColor;
        this.ctx.lineWidth = this.brushSize;
        this.ctx.lineTo(x, y);
        this.ctx.stroke();
        this.ctx.beginPath();
        this.ctx.moveTo(x, y);
    }

    stopDrawing() {
        this.isDrawing = false;
        this.ctx.beginPath();
    }
}

// ========== BYGGESPILL ==========
class BuildingGame extends BaseGame {
    constructor(gameId, container, buildType) {
        super(gameId, container);
        this.buildType = buildType;
        this.placedItems = [];
        this.selectedItem = null;
    }

    getBuildingItems() {
        const items = {
            house: ['🏠', '🏡', '🚪', '🪟', '🌳', '🌷', '🌸', '☀️', '☁️', '🦋', '🐦', '🌈'],
            castle: ['🏰', '👸', '🤴', '👑', '🦄', '🐎', '🌹', '⚔️', '🛡️', '🏳️', '✨', '🌟'],
            garden: ['🌷', '🌸', '🌺', '🌻', '🌼', '🌹', '🌳', '🌲', '🦋', '🐝', '🐞', '💐'],
            room: ['🛋️', '🛏️', '🪑', '🖼️', '🪴', '🧸', '📚', '💡', '🎀', '🪞', '🕯️', '⏰'],
            playground: ['🎠', '🎢', '🎡', '⛲', '🌳', '🎈', '🎪', '🧸', '⚽', '🪁', '🌸', '☀️']
        };
        return items[this.buildType] || items.house;
    }

    start() {
        super.start();
        this.placedItems = [];
        this.selectedItem = null;
        this.score = 50; // Gir poeng for kreativitet
        this.render();
    }

    render() {
        const items = this.getBuildingItems();

        this.container.innerHTML = `
            <div class="game-instructions">
                <h3>🏗️ ${this.gameData.name}</h3>
                <p>Velg ting fra paletten og plasser dem i bildet!</p>
            </div>
            <div class="building-palette">
                ${items.map(item => `
                    <span class="palette-item" data-item="${item}">${item}</span>
                `).join('')}
            </div>
            <div class="building-area" id="building-area">
                ${this.placedItems.map((item, i) => `
                    <div class="building-item" data-index="${i}" style="left: ${item.x}px; top: ${item.y}px; font-size: ${item.size}rem;">
                        ${item.emoji}
                    </div>
                `).join('')}
            </div>
            <div style="text-align: center; margin-top: 15px;">
                <button class="magic-btn secondary" id="clear-building" style="margin-right: 10px;">🗑️ Start på nytt</button>
                <button class="magic-btn" id="finish-building">✨ Ferdig!</button>
            </div>
        `;

        // Velg item fra palette
        this.container.querySelectorAll('.palette-item').forEach(item => {
            item.addEventListener('click', (e) => {
                this.selectedItem = e.target.dataset.item;
                this.container.querySelectorAll('.palette-item').forEach(i => i.style.background = '');
                e.target.style.background = 'var(--pink-light)';
                soundManager.playClick();
            });
        });

        // Plasser item
        const buildArea = document.getElementById('building-area');
        buildArea?.addEventListener('click', (e) => {
            if (!this.selectedItem) return;
            if (e.target.classList.contains('building-item')) return;

            const rect = buildArea.getBoundingClientRect();
            const x = e.clientX - rect.left - 20;
            const y = e.clientY - rect.top - 20;

            this.placedItems.push({
                emoji: this.selectedItem,
                x: Math.max(0, Math.min(x, rect.width - 50)),
                y: Math.max(0, Math.min(y, rect.height - 50)),
                size: 2 + Math.random()
            });

            this.addScore(5);
            soundManager.playPop();
            this.render();
        });

        // Fjern item ved klikk
        this.container.querySelectorAll('.building-item').forEach(item => {
            item.addEventListener('dblclick', (e) => {
                const index = parseInt(e.target.dataset.index);
                this.placedItems.splice(index, 1);
                this.render();
            });
        });

        document.getElementById('clear-building')?.addEventListener('click', () => {
            this.placedItems = [];
            this.render();
        });

        document.getElementById('finish-building')?.addEventListener('click', () => {
            if (this.placedItems.length >= 5) {
                this.addScore(this.placedItems.length * 10);
            }
            soundManager.playVictory();
            this.win();
        });
    }
}

// ========== DUKKE-OMSORG ==========
class DollCareGame extends BaseGame {
    constructor(gameId, container, careType) {
        super(gameId, container);
        this.careType = careType;
        this.stats = {
            hunger: 50,
            happiness: 50,
            energy: 50
        };
        this.timer = null;
    }

    start() {
        super.start();
        this.stats = { hunger: 50, happiness: 50, energy: 50 };
        this.render();
        this.startTimer();
    }

    startTimer() {
        this.timer = setInterval(() => {
            this.stats.hunger = Math.max(0, this.stats.hunger - 2);
            this.stats.happiness = Math.max(0, this.stats.happiness - 1);
            this.stats.energy = Math.max(0, this.stats.energy - 1);
            this.updateStats();

            // Sjekk om alle stats er bra
            if (this.stats.hunger >= 80 && this.stats.happiness >= 80 && this.stats.energy >= 80) {
                this.addScore(50);
                soundManager.playHappy();
            }
        }, 2000);
    }

    render() {
        const dolls = ['👧', '👶', '🧸', '🐱', '🐶', '🦄'];
        const doll = dolls[Math.floor(Math.random() * dolls.length)];

        this.container.innerHTML = `
            <div class="game-instructions">
                <h3>💖 ${this.gameData.name}</h3>
                <p>Ta vare på ${doll}! Hold alle målerne høye!</p>
            </div>
            <div class="doll-container">
                <div class="doll-display">
                    <div class="doll-figure">${doll}</div>
                    <div class="doll-stats">
                        <div>🍎 Mat</div>
                        <div class="stat-bar">
                            <div class="stat-fill hunger" id="hunger-bar" style="width: ${this.stats.hunger}%"></div>
                        </div>
                        <div>😊 Glede</div>
                        <div class="stat-bar">
                            <div class="stat-fill happiness" id="happiness-bar" style="width: ${this.stats.happiness}%"></div>
                        </div>
                        <div>💤 Energi</div>
                        <div class="stat-bar">
                            <div class="stat-fill energy" id="energy-bar" style="width: ${this.stats.energy}%"></div>
                        </div>
                    </div>
                </div>
                <div class="doll-actions">
                    <button class="action-btn" data-action="feed">🍼<br>Mat</button>
                    <button class="action-btn" data-action="play">🎈<br>Lek</button>
                    <button class="action-btn" data-action="sleep">😴<br>Sov</button>
                    <button class="action-btn" data-action="love">💖<br>Klem</button>
                </div>
            </div>
            <div style="text-align: center; margin-top: 20px;">
                <button class="magic-btn" id="finish-care">✨ Ferdig med å passe!</button>
            </div>
        `;

        this.container.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.doAction(e.target.closest('.action-btn').dataset.action));
        });

        document.getElementById('finish-care')?.addEventListener('click', () => {
            clearInterval(this.timer);
            const avgStat = (this.stats.hunger + this.stats.happiness + this.stats.energy) / 3;
            this.addScore(Math.round(avgStat));
            this.win();
        });
    }

    doAction(action) {
        switch(action) {
            case 'feed':
                this.stats.hunger = Math.min(100, this.stats.hunger + 25);
                soundManager.playEat();
                break;
            case 'play':
                this.stats.happiness = Math.min(100, this.stats.happiness + 20);
                this.stats.energy = Math.max(0, this.stats.energy - 10);
                soundManager.playHappy();
                break;
            case 'sleep':
                this.stats.energy = Math.min(100, this.stats.energy + 30);
                soundManager.playClick();
                break;
            case 'love':
                this.stats.happiness = Math.min(100, this.stats.happiness + 15);
                soundManager.playMagic();
                break;
        }
        this.addScore(5);
        this.updateStats();
    }

    updateStats() {
        document.getElementById('hunger-bar')?.style.setProperty('width', `${this.stats.hunger}%`);
        document.getElementById('happiness-bar')?.style.setProperty('width', `${this.stats.happiness}%`);
        document.getElementById('energy-bar')?.style.setProperty('width', `${this.stats.energy}%`);
    }

    destroy() {
        clearInterval(this.timer);
        super.destroy();
    }
}

// ========== LABYRINT-SPILL ==========
class MazeGame extends BaseGame {
    constructor(gameId, container) {
        super(gameId, container);
        this.playerPos = { x: 0, y: 0 };
        this.goalPos = { x: 0, y: 0 };
        this.maze = [];
        this.moves = 0;
    }

    generateMaze() {
        const size = 5 + this.level * 2;
        this.maze = Array(size).fill(null).map(() => Array(size).fill(0));

        // Enkel labyrint - lag noen vegger
        for (let i = 0; i < size * this.level; i++) {
            const x = Math.floor(Math.random() * size);
            const y = Math.floor(Math.random() * size);
            if ((x !== 0 || y !== 0) && (x !== size-1 || y !== size-1)) {
                this.maze[y][x] = 1;
            }
        }

        this.playerPos = { x: 0, y: 0 };
        this.goalPos = { x: size - 1, y: size - 1 };
        this.maze[0][0] = 0;
        this.maze[size-1][size-1] = 0;
    }

    start() {
        super.start();
        this.moves = 0;
        this.generateMaze();
        this.render();
        document.addEventListener('keydown', this.handleKey.bind(this));
    }

    render() {
        const cellSize = Math.min(50, 300 / this.maze.length);

        this.container.innerHTML = `
            <div class="game-instructions">
                <h3>🌀 ${this.gameData.name}</h3>
                <p>Bruk piltastene eller trykk på rutene for å nå ⭐!</p>
            </div>
            <p style="text-align: center;">Trekk: ${this.moves}</p>
            <div style="display: grid; grid-template-columns: repeat(${this.maze.length}, ${cellSize}px); gap: 2px; justify-content: center; margin: 20px 0;">
                ${this.maze.map((row, y) => row.map((cell, x) => {
                    let content = '';
                    let bg = 'var(--purple-light)';

                    if (cell === 1) bg = 'var(--purple-dark)';
                    if (x === this.playerPos.x && y === this.playerPos.y) content = '🦄';
                    if (x === this.goalPos.x && y === this.goalPos.y) content = '⭐';

                    return `<div class="maze-cell" data-x="${x}" data-y="${y}"
                                style="width: ${cellSize}px; height: ${cellSize}px;
                                       background: ${bg}; display: flex;
                                       justify-content: center; align-items: center;
                                       font-size: ${cellSize * 0.6}px; cursor: pointer;
                                       border-radius: 5px;">
                                ${content}
                            </div>`;
                }).join('')).join('')}
            </div>
            <div style="display: flex; justify-content: center; gap: 10px; margin-top: 20px;">
                <button class="magic-btn secondary" data-dir="left">⬅️</button>
                <button class="magic-btn secondary" data-dir="up">⬆️</button>
                <button class="magic-btn secondary" data-dir="down">⬇️</button>
                <button class="magic-btn secondary" data-dir="right">➡️</button>
            </div>
        `;

        this.container.querySelectorAll('[data-dir]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const dir = e.target.dataset.dir;
                if (dir === 'up') this.move(0, -1);
                if (dir === 'down') this.move(0, 1);
                if (dir === 'left') this.move(-1, 0);
                if (dir === 'right') this.move(1, 0);
            });
        });
    }

    handleKey(e) {
        if (!this.isPlaying) return;

        switch(e.key) {
            case 'ArrowUp': this.move(0, -1); break;
            case 'ArrowDown': this.move(0, 1); break;
            case 'ArrowLeft': this.move(-1, 0); break;
            case 'ArrowRight': this.move(1, 0); break;
        }
    }

    move(dx, dy) {
        const newX = this.playerPos.x + dx;
        const newY = this.playerPos.y + dy;

        if (newX < 0 || newX >= this.maze.length || newY < 0 || newY >= this.maze.length) return;
        if (this.maze[newY][newX] === 1) {
            soundManager.playWrong();
            return;
        }

        this.playerPos = { x: newX, y: newY };
        this.moves++;
        soundManager.playClick();
        this.render();

        if (newX === this.goalPos.x && newY === this.goalPos.y) {
            const bonusPoints = Math.max(0, 200 - this.moves * 5);
            this.addScore(100 + bonusPoints);
            document.removeEventListener('keydown', this.handleKey);
            setTimeout(() => this.win(), 500);
        }
    }

    destroy() {
        document.removeEventListener('keydown', this.handleKey);
        super.destroy();
    }
}

// ========== MUSIKK-SPILL ==========
class MusicGame extends BaseGame {
    constructor(gameId, container) {
        super(gameId, container);
        this.notes = [];
    }

    start() {
        super.start();
        this.score = 50;
        this.render();
    }

    render() {
        const keys = [
            { note: 'C', freq: 261, color: '#FF6B6B' },
            { note: 'D', freq: 294, color: '#FFA500' },
            { note: 'E', freq: 329, color: '#FFD700' },
            { note: 'F', freq: 349, color: '#55EFC4' },
            { note: 'G', freq: 392, color: '#74B9FF' },
            { note: 'A', freq: 440, color: '#A29BFE' },
            { note: 'B', freq: 493, color: '#FF69B4' },
            { note: 'C2', freq: 523, color: '#FF6B6B' }
        ];

        this.container.innerHTML = `
            <div class="game-instructions">
                <h3>🎹 ${this.gameData.name}</h3>
                <p>Trykk på tangentene for å lage musikk!</p>
            </div>
            <div style="display: flex; justify-content: center; gap: 5px; margin: 40px 0;">
                ${keys.map(key => `
                    <button class="piano-key" data-freq="${key.freq}"
                            style="width: 60px; height: 180px; background: linear-gradient(180deg, ${key.color}, white);
                                   border: 2px solid var(--purple); border-radius: 0 0 10px 10px;
                                   font-size: 1.5rem; cursor: pointer; transition: all 0.1s;">
                        ${key.note}
                    </button>
                `).join('')}
            </div>
            <div style="text-align: center; margin-top: 20px;">
                <button class="magic-btn" id="finish-music">✨ Ferdig!</button>
            </div>
        `;

        this.container.querySelectorAll('.piano-key').forEach(key => {
            key.addEventListener('mousedown', (e) => {
                const freq = parseFloat(e.target.dataset.freq);
                soundManager.playTone(freq, 0.5);
                e.target.style.transform = 'scaleY(0.95)';
                this.addScore(2);
            });
            key.addEventListener('mouseup', (e) => {
                e.target.style.transform = 'scaleY(1)';
            });
            key.addEventListener('mouseleave', (e) => {
                e.target.style.transform = 'scaleY(1)';
            });
        });

        document.getElementById('finish-music')?.addEventListener('click', () => {
            soundManager.playVictory();
            this.win();
        });
    }
}

// ========== SPILL-FACTORY ==========
function createGame(gameId, container) {
    const game = gameData.find(g => g.id === gameId);
    if (!game) return null;

    // Map spill-ID til riktig spillklasse
    const gameMapping = {
        // Memory spill
        'memory-1': () => new MemoryGame(gameId, container, 'animals'),
        'memory-2': () => new MemoryGame(gameId, container, 'fruits'),
        'memory-3': () => new MemoryGame(gameId, container, 'flowers'),
        'memory-9': () => new MemoryGame(gameId, container, 'emojis'),
        'memory-10': () => new MemoryGame(gameId, container, 'princess'),
        'abc-6': () => new MemoryGame(gameId, container, 'default'),

        // Quiz spill
        'abc-1': () => new QuizGame(gameId, container, 'findLetter'),
        'abc-4': () => new QuizGame(gameId, container, 'findLetter'),
        'math-1': () => new QuizGame(gameId, container, 'counting'),
        'math-3': () => new QuizGame(gameId, container, 'addition'),
        'math-4': () => new QuizGame(gameId, container, 'subtraction'),
        'math-6': () => new QuizGame(gameId, container, 'biggerSmaller'),

        // Fangespill
        'action-1': () => new CatchGame(gameId, container, 'stars'),
        'action-2': () => new CatchGame(gameId, container, 'balloons'),
        'action-3': () => new CatchGame(gameId, container, 'butterflies'),
        'action-5': () => new CatchGame(gameId, container, 'fruits'),
        'action-7': () => new CatchGame(gameId, container, 'bubbles'),
        'action-8': () => new CatchGame(gameId, container, 'hearts'),
        'action-9': () => new CatchGame(gameId, container, 'candy'),
        'action-10': () => new CatchGame(gameId, container, 'diamonds'),
        'unicorn-7': () => new CatchGame(gameId, container, 'stars'),
        'unicorn-5': () => new CatchGame(gameId, container, 'stars'),
        'unicorn-10': () => new CatchGame(gameId, container, 'diamonds'),

        // Mønster
        'puzzle-2': () => new PatternGame(gameId, container),
        'memory-6': () => new PatternGame(gameId, container),
        'puzzle-8': () => new PatternGame(gameId, container),

        // Sekvens
        'memory-5': () => new SequenceGame(gameId, container),
        'memory-8': () => new SequenceGame(gameId, container),

        // Sortering
        'puzzle-3': () => new SortingGame(gameId, container, 'size'),
        'abc-2': () => new SortingGame(gameId, container, 'numbers'),
        'math-2': () => new SortingGame(gameId, container, 'numbers'),

        // Strategi
        'strategy-1': () => new TicTacToeGame(gameId, container),

        // Tegning
        'creative-1': () => new DrawingGame(gameId, container),
        'creative-2': () => new DrawingGame(gameId, container),
        'creative-4': () => new DrawingGame(gameId, container),
        'unicorn-3': () => new DrawingGame(gameId, container),

        // Bygging
        'building-1': () => new BuildingGame(gameId, container, 'house'),
        'building-2': () => new BuildingGame(gameId, container, 'castle'),
        'building-3': () => new BuildingGame(gameId, container, 'room'),
        'building-5': () => new BuildingGame(gameId, container, 'garden'),
        'building-6': () => new BuildingGame(gameId, container, 'playground'),
        'creative-7': () => new BuildingGame(gameId, container, 'garden'),
        'creative-10': () => new BuildingGame(gameId, container, 'garden'),

        // Dukke-omsorg
        'dolls-1': () => new DollCareGame(gameId, container, 'care'),
        'dolls-2': () => new DollCareGame(gameId, container, 'dress'),
        'dolls-3': () => new DollCareGame(gameId, container, 'feed'),
        'dolls-9': () => new DollCareGame(gameId, container, 'pet'),
        'dolls-10': () => new DollCareGame(gameId, container, 'baby'),
        'unicorn-8': () => new DollCareGame(gameId, container, 'unicorn'),

        // Labyrint
        'puzzle-5': () => new MazeGame(gameId, container),
        'unicorn-9': () => new MazeGame(gameId, container),

        // Musikk
        'creative-3': () => new MusicGame(gameId, container),
        'memory-7': () => new MusicGame(gameId, container)
    };

    // Hvis spesifikt spill finnes, bruk det
    if (gameMapping[gameId]) {
        return gameMapping[gameId]();
    }

    // Standard: velg basert på kategori
    switch(game.category) {
        case 'abc':
            return new QuizGame(gameId, container, 'findLetter');
        case 'math':
            return new QuizGame(gameId, container, 'counting');
        case 'memory':
            return new MemoryGame(gameId, container, 'default');
        case 'puzzle':
            return new PatternGame(gameId, container);
        case 'action':
            return new CatchGame(gameId, container, 'stars');
        case 'creative':
            return new DrawingGame(gameId, container);
        case 'unicorn':
            return new CatchGame(gameId, container, 'stars');
        case 'building':
            return new BuildingGame(gameId, container, 'house');
        case 'dolls':
            return new DollCareGame(gameId, container, 'care');
        case 'strategy':
            return new TicTacToeGame(gameId, container);
        default:
            return new QuizGame(gameId, container, 'counting');
    }
}

// Eksporter for bruk i main.js
window.gameData = gameData;
window.createGame = createGame;
