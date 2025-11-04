// Audio utility functions for alarm sounds

export class AlarmSound {
  private audioContext: AudioContext | null = null;
  private oscillator: OscillatorNode | null = null;
  private gainNode: GainNode | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  // Play default alarm sound (beeping pattern)
  playDefaultAlarm(volume: number = 0.5) {
    if (!this.audioContext) return;

    this.stop(); // Stop any existing sound

    this.oscillator = this.audioContext.createOscillator();
    this.gainNode = this.audioContext.createGain();

    this.oscillator.connect(this.gainNode);
    this.gainNode.connect(this.audioContext.destination);

    this.oscillator.frequency.value = 880; // A5 note
    this.gainNode.gain.value = volume;

    this.oscillator.start();

    // Create beeping pattern
    const now = this.audioContext.currentTime;
    for (let i = 0; i < 5; i++) {
      this.gainNode.gain.setValueAtTime(volume, now + i * 0.5);
      this.gainNode.gain.setValueAtTime(0, now + i * 0.5 + 0.2);
    }

    setTimeout(() => this.stop(), 2500);
  }

  // Play chime sound (more pleasant)
  playChime(volume: number = 0.5) {
    if (!this.audioContext) return;

    this.stop();

    const frequencies = [523.25, 659.25, 783.99]; // C, E, G
    const now = this.audioContext.currentTime;

    frequencies.forEach((freq, index) => {
      const osc = this.audioContext!.createOscillator();
      const gain = this.audioContext!.createGain();

      osc.connect(gain);
      gain.connect(this.audioContext!.destination);

      osc.frequency.value = freq;
      osc.type = 'sine';

      gain.gain.setValueAtTime(0, now + index * 0.3);
      gain.gain.linearRampToValueAtTime(volume, now + index * 0.3 + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.01, now + index * 0.3 + 1);

      osc.start(now + index * 0.3);
      osc.stop(now + index * 0.3 + 1);
    });
  }

  // Play bell sound (for school bells)
  playSchoolBell(volume: number = 0.5) {
    if (!this.audioContext) return;

    this.stop();

    const frequencies = [698.46, 830.61]; // F5, G#5
    const now = this.audioContext.currentTime;

    frequencies.forEach((freq, index) => {
      const osc = this.audioContext!.createOscillator();
      const gain = this.audioContext!.createGain();

      osc.connect(gain);
      gain.connect(this.audioContext!.destination);

      osc.frequency.value = freq;
      osc.type = 'sine';

      const startTime = now + index * 1;
      gain.gain.setValueAtTime(volume * 0.8, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + 2);

      osc.start(startTime);
      osc.stop(startTime + 2);
    });
  }

  // Play notification sound (short and sweet)
  playNotification(volume: number = 0.5) {
    if (!this.audioContext) return;

    this.stop();

    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();

    osc.connect(gain);
    gain.connect(this.audioContext.destination);

    osc.frequency.value = 1046.50; // C6
    osc.type = 'sine';

    const now = this.audioContext.currentTime;
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

    osc.start(now);
    osc.stop(now + 0.3);
  }

  // Play custom uploaded audio
  async playCustomAudio(audioFile: File, volume: number = 0.5) {
    if (!this.audioContext) return;

    try {
      const arrayBuffer = await audioFile.arrayBuffer();
      const audioBuffer = await this.audioContext.decodeAudioData(arrayBuffer);

      this.stop();

      const source = this.audioContext.createBufferSource();
      this.gainNode = this.audioContext.createGain();

      source.buffer = audioBuffer;
      source.connect(this.gainNode);
      this.gainNode.connect(this.audioContext.destination);

      this.gainNode.gain.value = volume;
      source.start(0);
    } catch (error) {
      console.error('Error playing custom audio:', error);
    }
  }

  stop() {
    if (this.oscillator) {
      try {
        this.oscillator.stop();
      } catch (e) {
        // Oscillator already stopped
      }
      this.oscillator = null;
    }
    if (this.gainNode) {
      this.gainNode = null;
    }
  }
}

export const alarmSound = new AlarmSound();
