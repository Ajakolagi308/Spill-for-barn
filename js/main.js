// Hovedkontroller for Magiske Spillverden

let currentGame = null;
let currentCategory = null;
let currentGameId = null;

// ========== INITIALISERING ==========
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    // Sjekk om bruker allerede har navn
    const savedName = gameStorage.getPlayerName();
    if (savedName && savedName !== 'Venn') {
        showMainMenu();
    }

    // Event listeners
    setupEventListeners();
    updateAllStars();
}

function setupEventListeners() {
    // Velkomstskjerm
    document.getElementById('start-btn')?.addEventListener('click', handleStart);
    document.getElementById('player-name')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleStart();
    });

    // Hovedmeny
    document.getElementById('change-name-btn')?.addEventListener('click', () => {
        showScreen('welcome-screen');
        document.getElementById('player-name').value = gameStorage.getPlayerName();
    });

    document.getElementById('highscore-btn')?.addEventListener('click', showHighscores);

    // Kategorikort
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            showGameList(category);
        });
    });

    // Navigasjon
    document.getElementById('back-to-menu')?.addEventListener('click', () => {
        showScreen('main-menu');
    });

    document.getElementById('back-to-list')?.addEventListener('click', () => {
        if (currentGame) {
            currentGame.destroy();
            currentGame = null;
        }
        showGameList(currentCategory);
    });

    // Modaler
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', closeModals);
    });

    // Seiers-knapper
    document.getElementById('play-again-btn')?.addEventListener('click', () => {
        closeModals();
        if (currentGameId) startGame(currentGameId);
    });

    document.getElementById('next-level-btn')?.addEventListener('click', () => {
        closeModals();
        if (currentGame && currentGame.level < currentGame.maxLevel) {
            currentGame.level++;
            currentGame.start();
        }
    });

    document.getElementById('back-to-games-btn')?.addEventListener('click', () => {
        closeModals();
        if (currentGame) currentGame.destroy();
        showGameList(currentCategory);
    });

    // Lydkontroller
    document.getElementById('music-toggle')?.addEventListener('click', (e) => {
        const enabled = soundManager.toggleMusic();
        e.target.classList.toggle('muted', !enabled);
        gameStorage.updateSettings({ musicEnabled: enabled });
    });

    document.getElementById('sound-toggle')?.addEventListener('click', (e) => {
        const enabled = soundManager.toggleSound();
        e.target.classList.toggle('muted', !enabled);
        gameStorage.updateSettings({ soundEnabled: enabled });
    });

    // Last lydinnstillinger
    const settings = gameStorage.getSettings();
    if (!settings.musicEnabled) {
        document.getElementById('music-toggle')?.classList.add('muted');
        soundManager.musicEnabled = false;
    }
    if (!settings.soundEnabled) {
        document.getElementById('sound-toggle')?.classList.add('muted');
        soundManager.soundEnabled = false;
    }
}

// ========== SKJERMHÅNDTERING ==========
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.add('hidden');
    });
    document.getElementById(screenId)?.classList.remove('hidden');
}

function handleStart() {
    const nameInput = document.getElementById('player-name');
    const name = nameInput.value.trim() || 'Venn';

    gameStorage.setPlayerName(name);
    soundManager.init();
    soundManager.playMagic();

    showMainMenu();
}

function showMainMenu() {
    showScreen('main-menu');
    const name = gameStorage.getPlayerName();
    document.getElementById('display-name').textContent = name;
    updateAllStars();

    // Start bakgrunnsmusikk
    if (soundManager.musicEnabled) {
        soundManager.playBackgroundMusic();
    }
}

function updateAllStars() {
    document.getElementById('total-stars').textContent = gameStorage.getTotalStars();

    // Oppdater kategoristjerner
    document.querySelectorAll('.earned-stars').forEach(el => {
        const category = el.dataset.category;
        if (category) {
            el.textContent = gameStorage.getCategoryStars(category);
        }
    });
}

// ========== SPILLISTE ==========
function showGameList(category) {
    currentCategory = category;
    showScreen('game-list');

    const categoryNames = {
        abc: '🔤 ABC & Bokstaver',
        math: '🔢 Tall & Matte',
        memory: '🧠 Memory & Hukommelse',
        puzzle: '🧩 Puslespill & Logikk',
        action: '🎮 Action & Refleks',
        creative: '🎨 Kreativt & Moro',
        unicorn: '🦄 Enhjørning & Magi',
        building: '🏰 Bygg & Design',
        dolls: '👧 Dukker & Omsorg',
        strategy: '🎯 Taktikk & Strategi'
    };

    document.getElementById('category-title').textContent = categoryNames[category] || category;
    document.getElementById('category-stars').textContent = gameStorage.getCategoryStars(category);

    const games = gameData.filter(g => g.category === category);
    const gamesGrid = document.getElementById('games-grid');

    gamesGrid.innerHTML = games.map((game, index) => {
        const progress = gameStorage.getGameProgress(game.id);
        const isUnlocked = index === 0 || gameStorage.getGameProgress(games[index - 1]?.id)?.starsEarned > 0;
        const stars = '⭐'.repeat(progress.starsEarned) + '☆'.repeat(3 - progress.starsEarned);

        return `
            <div class="game-card ${isUnlocked ? '' : 'locked'}" data-game-id="${game.id}" data-unlocked="${isUnlocked}">
                <span class="game-icon">${game.icon}</span>
                <h3>${game.name}</h3>
                <p class="game-description">${game.description}</p>
                <div class="game-stars">${stars}</div>
                ${progress.highScore > 0 ? `<p class="game-highscore">Beste: ${progress.highScore}</p>` : ''}
                ${!isUnlocked ? '<p style="color: #999;">🔒 Lås opp!</p>' : ''}
            </div>
        `;
    }).join('');

    // Event listeners for spillkort
    gamesGrid.querySelectorAll('.game-card').forEach(card => {
        card.addEventListener('click', () => {
            if (card.dataset.unlocked === 'true') {
                startGame(card.dataset.gameId);
            } else {
                soundManager.playWrong();
                showMessage('Spill det forrige spillet først for å låse opp dette! 🔓');
            }
        });
    });
}

// ========== SPILLSTART ==========
function startGame(gameId) {
    currentGameId = gameId;
    showScreen('game-screen');

    const gameInfo = gameData.find(g => g.id === gameId);
    document.getElementById('game-title').textContent = gameInfo?.name || 'Spill';

    const container = document.getElementById('game-container');
    container.innerHTML = '';

    // Hent lagret nivå
    const progress = gameStorage.getGameProgress(gameId);

    if (currentGame) {
        currentGame.destroy();
    }

    currentGame = createGame(gameId, container);
    if (currentGame) {
        currentGame.level = Math.min(progress.bestLevel, currentGame.maxLevel);
        soundManager.playClick();
        currentGame.start();
    }
}

// ========== SEIER ==========
function showVictory(score, stars, hasNextLevel) {
    const modal = document.getElementById('victory-modal');
    modal.classList.remove('hidden');

    document.getElementById('final-score').textContent = score;
    document.getElementById('stars-earned').textContent = '⭐'.repeat(stars) + '☆'.repeat(3 - stars);

    const messages = [
        'Du er fantastisk! 🌟',
        'Kjempebra jobbet! 💖',
        'Wow, så flink du er! ✨',
        'Du er en superstjerne! ⭐',
        'Magisk! Du klarte det! 🦄'
    ];
    document.getElementById('victory-message').textContent = messages[Math.floor(Math.random() * messages.length)];

    const nextLevelBtn = document.getElementById('next-level-btn');
    if (hasNextLevel) {
        nextLevelBtn.style.display = 'block';
    } else {
        nextLevelBtn.style.display = 'none';
    }

    updateAllStars();
}

// ========== TOPPLISTE ==========
function showHighscores() {
    const modal = document.getElementById('highscore-modal');
    modal.classList.remove('hidden');

    const allScores = gameStorage.getAllHighScores();
    const list = document.getElementById('highscore-list');

    if (allScores.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: #999;">Ingen highscores ennå! Spill noen spill for å komme på listen! 🎮</p>';
        return;
    }

    list.innerHTML = allScores.map((score, index) => {
        const game = gameData.find(g => g.id === score.gameId);
        let className = '';
        if (index === 0) className = 'gold';
        else if (index === 1) className = 'silver';
        else if (index === 2) className = 'bronze';

        return `
            <div class="highscore-item ${className}">
                <span>${index + 1}. ${score.name}</span>
                <span>${game?.icon || '🎮'} ${score.score} poeng</span>
            </div>
        `;
    }).join('');
}

// ========== HJELPEFUNKSJONER ==========
function closeModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.add('hidden');
    });
}

function showMessage(text) {
    // Enkel melding til bruker
    const existing = document.querySelector('.temp-message');
    if (existing) existing.remove();

    const msg = document.createElement('div');
    msg.className = 'temp-message';
    msg.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: white;
        padding: 20px 40px;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        z-index: 2000;
        font-size: 1.2rem;
        animation: slideDown 0.3s ease;
    `;
    msg.textContent = text;
    document.body.appendChild(msg);

    setTimeout(() => msg.remove(), 3000);
}

// Legg til CSS for animasjon
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from { transform: translateX(-50%) translateY(-100%); opacity: 0; }
        to { transform: translateX(-50%) translateY(0); opacity: 1; }
    }
`;
document.head.appendChild(style);

// Klikk utenfor modal for å lukke
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        closeModals();
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModals();
    }
});

console.log('🦄 Magiske Spillverden er lastet! 🦄');
