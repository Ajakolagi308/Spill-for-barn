// Lagringssystem for Magiske Spillverden
// Bruker localStorage for å lagre brukerdata og highscores

class GameStorage {
    constructor() {
        this.storageKey = 'magiskeSpillverden';
        this.data = this.load();
    }

    // Last inn data fra localStorage
    load() {
        try {
            const saved = localStorage.getItem(this.storageKey);
            if (saved) {
                return JSON.parse(saved);
            }
        } catch (e) {
            console.log('Kunne ikke laste lagret data');
        }

        // Standard data
        return {
            playerName: '',
            totalStars: 0,
            categoryStars: {
                abc: 0,
                math: 0,
                memory: 0,
                puzzle: 0,
                action: 0,
                creative: 0,
                unicorn: 0,
                building: 0,
                dolls: 0,
                strategy: 0
            },
            gameProgress: {},
            highscores: {},
            achievements: [],
            settings: {
                musicEnabled: true,
                soundEnabled: true
            }
        };
    }

    // Lagre data til localStorage
    save() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.data));
        } catch (e) {
            console.log('Kunne ikke lagre data');
        }
    }

    // Hent spillernavn
    getPlayerName() {
        return this.data.playerName || 'Venn';
    }

    // Sett spillernavn
    setPlayerName(name) {
        this.data.playerName = name;
        this.save();
    }

    // Hent totale stjerner
    getTotalStars() {
        return this.data.totalStars || 0;
    }

    // Legg til stjerner
    addStars(amount, category) {
        this.data.totalStars = (this.data.totalStars || 0) + amount;
        if (category && this.data.categoryStars[category] !== undefined) {
            this.data.categoryStars[category] += amount;
        }
        this.save();
    }

    // Hent stjerner for kategori
    getCategoryStars(category) {
        return this.data.categoryStars[category] || 0;
    }

    // Hent spillframgang
    getGameProgress(gameId) {
        return this.data.gameProgress[gameId] || {
            highScore: 0,
            bestLevel: 1,
            starsEarned: 0,
            timesPlayed: 0,
            completed: false
        };
    }

    // Oppdater spillframgang
    updateGameProgress(gameId, progress) {
        if (!this.data.gameProgress[gameId]) {
            this.data.gameProgress[gameId] = {
                highScore: 0,
                bestLevel: 1,
                starsEarned: 0,
                timesPlayed: 0,
                completed: false
            };
        }

        const current = this.data.gameProgress[gameId];

        // Oppdater bare hvis bedre
        if (progress.score && progress.score > current.highScore) {
            current.highScore = progress.score;
        }
        if (progress.level && progress.level > current.bestLevel) {
            current.bestLevel = progress.level;
        }
        if (progress.stars && progress.stars > current.starsEarned) {
            const newStars = progress.stars - current.starsEarned;
            if (newStars > 0 && progress.category) {
                this.addStars(newStars, progress.category);
            }
            current.starsEarned = progress.stars;
        }
        if (progress.completed) {
            current.completed = true;
        }

        current.timesPlayed++;
        this.save();

        return current;
    }

    // Hent highscore for et spill
    getHighScore(gameId) {
        const progress = this.getGameProgress(gameId);
        return progress.highScore;
    }

    // Lagre highscore
    saveHighScore(gameId, score, playerName = null) {
        const name = playerName || this.getPlayerName();

        if (!this.data.highscores[gameId]) {
            this.data.highscores[gameId] = [];
        }

        // Legg til ny score
        this.data.highscores[gameId].push({
            name: name,
            score: score,
            date: new Date().toISOString()
        });

        // Sorter og behold topp 10
        this.data.highscores[gameId].sort((a, b) => b.score - a.score);
        this.data.highscores[gameId] = this.data.highscores[gameId].slice(0, 10);

        this.save();
    }

    // Hent toppliste for et spill
    getHighScores(gameId) {
        return this.data.highscores[gameId] || [];
    }

    // Hent alle highscores (global toppliste)
    getAllHighScores() {
        const allScores = [];

        Object.keys(this.data.highscores).forEach(gameId => {
            this.data.highscores[gameId].forEach(score => {
                allScores.push({
                    ...score,
                    gameId: gameId
                });
            });
        });

        allScores.sort((a, b) => b.score - a.score);
        return allScores.slice(0, 20);
    }

    // Sjekk om spill er låst opp
    isGameUnlocked(gameId, category) {
        // Første spill i hver kategori er alltid åpent
        const games = gameData.filter(g => g.category === category);
        const gameIndex = games.findIndex(g => g.id === gameId);

        if (gameIndex === 0) return true;

        // Andre spill krever at forrige er fullført
        const prevGame = games[gameIndex - 1];
        if (prevGame) {
            const progress = this.getGameProgress(prevGame.id);
            return progress.starsEarned > 0;
        }

        return true;
    }

    // Legg til achievement
    addAchievement(achievementId) {
        if (!this.data.achievements.includes(achievementId)) {
            this.data.achievements.push(achievementId);
            this.save();
            return true;
        }
        return false;
    }

    // Sjekk om achievement er oppnådd
    hasAchievement(achievementId) {
        return this.data.achievements.includes(achievementId);
    }

    // Hent innstillinger
    getSettings() {
        return this.data.settings;
    }

    // Oppdater innstillinger
    updateSettings(settings) {
        this.data.settings = { ...this.data.settings, ...settings };
        this.save();
    }

    // Nullstill alt
    reset() {
        localStorage.removeItem(this.storageKey);
        this.data = this.load();
    }
}

// Global lagringsinstans
const gameStorage = new GameStorage();
