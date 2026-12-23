// Rich built-in Web Audio API Christmas medley:
// Deck the Halls → Jingle Bells → O Christmas Tree → We Wish You a Merry Christmas
// Includes celesta lead melody, warm bassline harmony, and subtle sleigh-bell shimmer!
(function () {
  const NOTE = {
    C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, Bb3: 233.08, B3: 246.94,
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.00, A4: 440.00, Bb4: 466.16, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, Fs5: 739.99, G5: 783.99, A5: 880.00, R: 0
  };

  // [leadNote, beats, bassNote, hasBell]
  const MELODY = [
    // 1. Deck the Halls (Upbeat & Festive)
    ['G5', 1.5, 'C3', 1], ['F5', 0.5, 'R', 0], ['E5', 1, 'C3', 1], ['D5', 1, 'G3', 0],
    ['C5', 1, 'C3', 1], ['D5', 1, 'G3', 0], ['E5', 1, 'C3', 1], ['C5', 1, 'E3', 0],
    ['D5', 0.5, 'G3', 1], ['E5', 0.5, 'R', 0], ['F5', 0.5, 'F3', 0], ['D5', 0.5, 'R', 0],
    ['E5', 1.5, 'C3', 1], ['D5', 0.5, 'G3', 0], ['C5', 1, 'C3', 1], ['B4', 1, 'G3', 0], ['C5', 2, 'C3', 1],
    ['R', 0.5, 'R', 0],

    ['G5', 1.5, 'C3', 1], ['F5', 0.5, 'R', 0], ['E5', 1, 'C3', 1], ['D5', 1, 'G3', 0],
    ['C5', 1, 'C3', 1], ['D5', 1, 'G3', 0], ['E5', 1, 'C3', 1], ['C5', 1, 'E3', 0],
    ['D5', 0.5, 'G3', 1], ['E5', 0.5, 'R', 0], ['F5', 0.5, 'F3', 0], ['D5', 0.5, 'R', 0],
    ['E5', 1.5, 'C3', 1], ['D5', 0.5, 'G3', 0], ['C5', 1, 'G3', 1], ['B4', 1, 'G3', 0], ['C5', 2, 'C3', 1],
    ['R', 1, 'R', 0],

    // 2. Jingle Bells Chorus (Bright Arcade Energy)
    ['E5', 1, 'C3', 1], ['E5', 1, 'G3', 1], ['E5', 2, 'C3', 1],
    ['E5', 1, 'C3', 1], ['E5', 1, 'G3', 1], ['E5', 2, 'C3', 1],
    ['E5', 1, 'C3', 1], ['G5', 1, 'G3', 0], ['C5', 1.5, 'C3', 1], ['D5', 0.5, 'G3', 0], ['E5', 4, 'C3', 1],
    ['F5', 1, 'F3', 1], ['F5', 1, 'C3', 0], ['F5', 1.5, 'F3', 1], ['F5', 0.5, 'C3', 0],
    ['F5', 1, 'F3', 1], ['E5', 1, 'C3', 0], ['E5', 1, 'C3', 1], ['E5', 0.5, 'G3', 0], ['E5', 0.5, 'R', 0],
    ['E5', 1, 'C3', 1], ['D5', 1, 'G3', 0], ['D5', 1, 'G3', 1], ['E5', 1, 'C3', 0], ['D5', 2, 'G3', 1], ['G5', 2, 'G3', 1],

    ['E5', 1, 'C3', 1], ['E5', 1, 'G3', 1], ['E5', 2, 'C3', 1],
    ['E5', 1, 'C3', 1], ['E5', 1, 'G3', 1], ['E5', 2, 'C3', 1],
    ['E5', 1, 'C3', 1], ['G5', 1, 'G3', 0], ['C5', 1.5, 'C3', 1], ['D5', 0.5, 'G3', 0], ['E5', 4, 'C3', 1],
    ['F5', 1, 'F3', 1], ['F5', 1, 'C3', 0], ['F5', 1.5, 'F3', 1], ['F5', 0.5, 'C3', 0],
    ['F5', 1, 'F3', 1], ['E5', 1, 'C3', 0], ['E5', 1, 'C3', 1], ['E5', 0.5, 'G3', 0], ['E5', 0.5, 'R', 0],
    ['G5', 1, 'G3', 1], ['G5', 1, 'G3', 0], ['F5', 1, 'F3', 1], ['D5', 1, 'G3', 0], ['C5', 3, 'C3', 1],
    ['R', 1, 'R', 0],

    // 3. O Christmas Tree (Cozy Luxury Mall Vibe)
    ['C4', 1, 'F3', 0], ['F4', 1.5, 'F3', 1], ['F4', 0.5, 'R', 0], ['F4', 1, 'F3', 0],
    ['G4', 1, 'C3', 0], ['A4', 1.5, 'F3', 1], ['A4', 0.5, 'R', 0], ['A4', 1, 'F3', 0],
    ['A4', 0.75, 'D3', 0], ['G4', 0.75, 'C3', 0], ['A4', 0.75, 'F3', 1], ['Bb4', 1, 'Bb3', 0],
    ['E4', 1, 'C3', 0], ['G4', 1, 'C3', 1], ['F4', 2, 'F3', 0], ['R', 0.75, 'R', 0],

    ['C4', 1, 'F3', 0], ['F4', 1.5, 'F3', 1], ['F4', 0.5, 'R', 0], ['F4', 1, 'F3', 0],
    ['G4', 1, 'C3', 0], ['A4', 1.5, 'F3', 1], ['A4', 0.5, 'R', 0], ['A4', 1, 'F3', 0],
    ['A4', 0.75, 'D3', 0], ['G4', 0.75, 'C3', 0], ['A4', 0.75, 'F3', 1], ['Bb4', 1, 'Bb3', 0],
    ['E4', 1, 'C3', 0], ['G4', 1, 'C3', 1], ['F4', 2.5, 'F3', 0], ['R', 1, 'R', 0],

    // 4. We Wish You a Merry Christmas (Festive Finale)
    ['D4', 1, 'G3', 1], ['G4', 1, 'G3', 0], ['G4', 0.5, 'R', 0], ['A4', 0.5, 'D3', 0], ['G4', 0.5, 'R', 0], ['Fs4', 0.5, 'D3', 0],
    ['E4', 1, 'C3', 1], ['E4', 1, 'C3', 0], ['E4', 1, 'C3', 0],
    ['A4', 1, 'D3', 1], ['A4', 0.5, 'R', 0], ['B4', 0.5, 'E3', 0], ['A4', 0.5, 'R', 0], ['G4', 0.5, 'D3', 0],
    ['Fs4', 1, 'D3', 1], ['D4', 1, 'D3', 0], ['D4', 1, 'D3', 0],
    ['B4', 1, 'G3', 1], ['B4', 0.5, 'R', 0], ['C5', 0.5, 'C3', 0], ['B4', 0.5, 'R', 0], ['A4', 0.5, 'D3', 0],
    ['G4', 1, 'E3', 1], ['E4', 1, 'C3', 0], ['D4', 0.5, 'D3', 0], ['D4', 0.5, 'R', 0],
    ['E4', 1, 'C3', 1], ['A4', 1, 'D3', 0], ['Fs4', 1, 'D3', 0], ['G4', 3, 'G3', 1],
    ['R', 1.2, 'R', 0]
  ];

  class ChristmasAudio {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.noiseBuffer = null;
      this.muted = false;
      this.playing = false;
      this.timerId = null;
      this.noteIndex = 0;
      this.tempoScale = 1;
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();
        this.master = this.ctx.createGain();
        this.master.gain.value = this.muted ? 0 : 0.42;
        this.master.connect(this.ctx.destination);
        this.createNoiseBuffer();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return true;
    }

    createNoiseBuffer() {
      if (!this.ctx) return;
      const sampleRate = this.ctx.sampleRate;
      const length = Math.floor(sampleRate * 0.14);
      const buffer = this.ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleRate * 0.04));
      }
      this.noiseBuffer = buffer;
    }

    setMuted(muted) {
      this.muted = muted;
      if (this.master && this.ctx) {
        this.master.gain.setTargetAtTime(muted ? 0 : 0.42, this.ctx.currentTime, 0.03);
      }
    }

    toggleMute() {
      this.setMuted(!this.muted);
      return this.muted;
    }

    setTempoScale(scale) {
      this.tempoScale = scale;
    }

    startMusic() {
      if (!this.ensureContext()) return;
      if (this.playing) return;
      this.playing = true;
      this.noteIndex = 0;
      this.scheduleNext();
    }

    stopMusic() {
      this.playing = false;
      if (this.timerId) {
        clearTimeout(this.timerId);
        this.timerId = null;
      }
    }

    scheduleNext() {
      if (!this.playing) return;
      const [leadKey, beats, bassKey, hasBell] = MELODY[this.noteIndex];
      const baseBeatMs = 240 / this.tempoScale;
      const durMs = beats * baseBeatMs;
      const durSec = durMs / 1000;

      if (!this.muted && this.ctx && this.ctx.state === 'running') {
        const leadFreq = NOTE[leadKey] || 0;
        if (leadFreq > 0) {
          this.playCelesta(leadFreq, durSec, 0.17);
        }

        const bassFreq = NOTE[bassKey] || 0;
        if (bassFreq > 0) {
          this.playWarmBass(bassFreq, Math.max(0.32, durSec * 1.15), 0.12);
        }

        if (hasBell) {
          this.playSleighBell(0.038);
        }
      }

      this.noteIndex = (this.noteIndex + 1) % MELODY.length;
      this.timerId = setTimeout(() => this.scheduleNext(), durMs);
    }

    playCelesta(freq, duration, volume) {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const over = this.ctx.createOscillator();
      const sparkle = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const overGain = this.ctx.createGain();
      const sparkleGain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      over.type = 'sine';
      over.frequency.setValueAtTime(freq * 2, now);
      sparkle.type = 'sine';
      sparkle.frequency.setValueAtTime(freq * 3, now);

      overGain.gain.value = 0.24;
      sparkleGain.gain.value = 0.06;

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.24, duration * 1.18));

      osc.connect(gain);
      over.connect(overGain);
      overGain.connect(gain);
      sparkle.connect(sparkleGain);
      sparkleGain.connect(gain);
      gain.connect(this.master);

      const stopAt = now + Math.max(0.28, duration * 1.25);
      osc.start(now);
      over.start(now);
      sparkle.start(now);
      osc.stop(stopAt);
      over.stop(stopAt);
      sparkle.stop(stopAt);
    }

    playWarmBass(freq, duration, volume) {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(340, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.028);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.25, duration));

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.master);

      osc.start(now);
      osc.stop(now + Math.max(0.28, duration + 0.04));
    }

    playSleighBell(volume) {
      if (!this.noiseBuffer) return;
      const now = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(6800, now);
      filter.Q.setValueAtTime(2.6, now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.master);

      src.start(now);
      src.stop(now + 0.14);
    }

    playSfx(type) {
      if (this.muted || !this.ensureContext()) return;
      const now = this.ctx.currentTime;

      if (type === 'pickup') {
        this.tone(520, 680, 0.07, 'sine', 0.16, now);
      } else if (type === 'success') {
        this.tone(523.25, 523.25, 0.08, 'triangle', 0.22, now);
        this.tone(659.25, 659.25, 0.09, 'triangle', 0.22, now + 0.06);
        this.tone(783.99, 783.99, 0.16, 'triangle', 0.24, now + 0.12);
      } else if (type === 'xmas') {
        this.tone(523.25, 523.25, 0.1, 'triangle', 0.24, now);
        this.tone(659.25, 659.25, 0.1, 'triangle', 0.24, now + 0.07);
        this.tone(783.99, 783.99, 0.12, 'triangle', 0.24, now + 0.14);
        this.tone(1046.5, 1046.5, 0.32, 'sine', 0.28, now + 0.21);
        this.playSleighBell(0.08);
      } else if (type === 'reject') {
        this.tone(190, 140, 0.14, 'sawtooth', 0.16, now);
        this.tone(150, 115, 0.14, 'sawtooth', 0.14, now + 0.12);
      } else if (type === 'pop') {
        this.tone(420, 610, 0.08, 'sine', 0.11, now);
      } else if (type === 'timeout') {
        this.tone(330, 210, 0.18, 'square', 0.08, now);
      } else if (type === 'finale') {
        this.playSleighBell(0.09);
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          setTimeout(() => {
            if (!this.muted && this.ctx && this.ctx.state === 'running') {
              this.playCelesta(f, 0.55, 0.22);
              this.playWarmBass(f / 4, 0.65, 0.1);
            }
          }, i * 110);
        });
      }
    }

    tone(fStart, fEnd, dur, type, vol, startAt) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(fStart, startAt);
      if (fEnd !== fStart) {
        osc.frequency.exponentialRampToValueAtTime(fEnd, startAt + dur);
      }
      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.linearRampToValueAtTime(vol, startAt + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + dur);
      osc.connect(gain);
      gain.connect(this.master);
      osc.start(startAt);
      osc.stop(startAt + dur + 0.02);
    }
  }

  window.GameAudio = new ChristmasAudio();
})();
