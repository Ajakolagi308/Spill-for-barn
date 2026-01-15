// Lyd- og musikksystem for Magiske Spillverden

class SoundManager {
    constructor() {
        this.musicEnabled = true;
        this.soundEnabled = true;
        this.audioContext = null;
        this.currentMusic = null;
        this.volume = 0.5;

        // Prøv å opprette AudioContext
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.log('Web Audio API ikke støttet');
        }
    }

    // Initialiser lyd etter brukerinteraksjon
    init() {
        if (this.audioContext && this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }
    }

    // Spill en tone med gitt frekvens og varighet
    playTone(frequency, duration = 0.2, type = 'sine') {
        if (!this.soundEnabled || !this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = type;

        gainNode.gain.setValueAtTime(this.volume * 0.3, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration);
    }

    // Klikk-lyd
    playClick() {
        this.playTone(800, 0.1, 'sine');
    }

    // Riktig svar
    playCorrect() {
        if (!this.soundEnabled || !this.audioContext) return;

        // Spill en glad melodi
        setTimeout(() => this.playTone(523, 0.15), 0);    // C
        setTimeout(() => this.playTone(659, 0.15), 100);  // E
        setTimeout(() => this.playTone(784, 0.2), 200);   // G
    }

    // Feil svar
    playWrong() {
        if (!this.soundEnabled || !this.audioContext) return;

        this.playTone(200, 0.3, 'sawtooth');
    }

    // Seier / Gratulerer
    playVictory() {
        if (!this.soundEnabled || !this.audioContext) return;

        // Fanfare-melodi
        const notes = [523, 523, 523, 659, 784, 659, 784, 1047];
        const durations = [0.15, 0.15, 0.15, 0.15, 0.3, 0.15, 0.15, 0.4];

        let time = 0;
        notes.forEach((note, i) => {
            setTimeout(() => this.playTone(note, durations[i]), time);
            time += durations[i] * 600;
        });
    }

    // Stjerne opptjent
    playStar() {
        if (!this.soundEnabled || !this.audioContext) return;

        this.playTone(1047, 0.1);
        setTimeout(() => this.playTone(1319, 0.15), 100);
    }

    // Poeng
    playPoint() {
        this.playTone(880, 0.08);
    }

    // Match i memory
    playMatch() {
        if (!this.soundEnabled || !this.audioContext) return;

        this.playTone(659, 0.1);
        setTimeout(() => this.playTone(784, 0.1), 80);
        setTimeout(() => this.playTone(1047, 0.15), 160);
    }

    // Flip kort
    playFlip() {
        this.playTone(440, 0.05, 'triangle');
    }

    // Hopp-lyd
    playJump() {
        if (!this.soundEnabled || !this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.setValueAtTime(300, this.audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(600, this.audioContext.currentTime + 0.15);

        gainNode.gain.setValueAtTime(this.volume * 0.3, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.15);

        oscillator.start();
        oscillator.stop(this.audioContext.currentTime + 0.15);
    }

    // Fang noe
    playCatch() {
        this.playTone(600, 0.1, 'triangle');
    }

    // Pop-lyd
    playPop() {
        if (!this.soundEnabled || !this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.setValueAtTime(400, this.audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(100, this.audioContext.currentTime + 0.1);

        gainNode.gain.setValueAtTime(this.volume * 0.4, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);

        oscillator.start();
        oscillator.stop(this.audioContext.currentTime + 0.1);
    }

    // Nivå opp
    playLevelUp() {
        if (!this.soundEnabled || !this.audioContext) return;

        const notes = [523, 659, 784, 1047, 1319, 1568];
        notes.forEach((note, i) => {
            setTimeout(() => this.playTone(note, 0.15), i * 100);
        });
    }

    // Nedtelling
    playCountdown() {
        this.playTone(440, 0.2);
    }

    // Game over
    playGameOver() {
        if (!this.soundEnabled || !this.audioContext) return;

        setTimeout(() => this.playTone(392, 0.3), 0);
        setTimeout(() => this.playTone(330, 0.3), 300);
        setTimeout(() => this.playTone(262, 0.5), 600);
    }

    // Magisk lyd (for enhjørning-spill)
    playMagic() {
        if (!this.soundEnabled || !this.audioContext) return;

        const notes = [523, 784, 1047, 1319, 1568, 1319, 1047, 784];
        notes.forEach((note, i) => {
            setTimeout(() => this.playTone(note, 0.1, 'sine'), i * 60);
        });
    }

    // Spis mat-lyd
    playEat() {
        if (!this.soundEnabled || !this.audioContext) return;

        this.playTone(300, 0.08);
        setTimeout(() => this.playTone(350, 0.08), 80);
    }

    // Glad lyd
    playHappy() {
        if (!this.soundEnabled || !this.audioContext) return;

        this.playTone(523, 0.1);
        setTimeout(() => this.playTone(659, 0.1), 100);
        setTimeout(() => this.playTone(784, 0.1), 200);
        setTimeout(() => this.playTone(659, 0.1), 300);
    }

    // Bakgrunnsmusikk - enkel generert melodi
    playBackgroundMusic() {
        if (!this.musicEnabled || !this.audioContext) return;

        // Stopp eksisterende musikk
        this.stopMusic();

        // Enkel barnevennlig melodi som repeterer
        const melody = [
            { note: 523, duration: 0.4 },  // C
            { note: 587, duration: 0.4 },  // D
            { note: 659, duration: 0.4 },  // E
            { note: 523, duration: 0.4 },  // C
            { note: 523, duration: 0.4 },  // C
            { note: 587, duration: 0.4 },  // D
            { note: 659, duration: 0.4 },  // E
            { note: 523, duration: 0.4 },  // C
            { note: 659, duration: 0.4 },  // E
            { note: 698, duration: 0.4 },  // F
            { note: 784, duration: 0.8 },  // G
            { note: 659, duration: 0.4 },  // E
            { note: 698, duration: 0.4 },  // F
            { note: 784, duration: 0.8 },  // G
        ];

        let noteIndex = 0;

        const playNextNote = () => {
            if (!this.musicEnabled) return;

            const { note, duration } = melody[noteIndex];

            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);

            oscillator.frequency.value = note;
            oscillator.type = 'sine';

            const noteVolume = this.volume * 0.15; // Lav volum for bakgrunnsmusikk
            gainNode.gain.setValueAtTime(noteVolume, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration * 0.9);

            oscillator.start();
            oscillator.stop(this.audioContext.currentTime + duration);

            noteIndex = (noteIndex + 1) % melody.length;

            this.currentMusic = setTimeout(playNextNote, duration * 500);
        };

        playNextNote();
    }

    // Stopp bakgrunnsmusikk
    stopMusic() {
        if (this.currentMusic) {
            clearTimeout(this.currentMusic);
            this.currentMusic = null;
        }
    }

    // Toggle musikk
    toggleMusic() {
        this.musicEnabled = !this.musicEnabled;
        if (this.musicEnabled) {
            this.playBackgroundMusic();
        } else {
            this.stopMusic();
        }
        return this.musicEnabled;
    }

    // Toggle lyd
    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        return this.soundEnabled;
    }
}

// Global lydmanager
const soundManager = new SoundManager();
