export class AudioPlayer {
  private audio: HTMLAudioElement;
  private onPlayCallback?: () => void;
  private onPauseCallback?: () => void;
  private onEndCallback?: () => void;
  private onTimeUpdateCallback?: (currentTime: number, duration: number) => void;

  constructor() {
    this.audio = new Audio();
    this.setupListeners();
  }

  private setupListeners() {
    this.audio.addEventListener('play', () => this.onPlayCallback?.());
    this.audio.addEventListener('pause', () => this.onPauseCallback?.());
    this.audio.addEventListener('ended', () => this.onEndCallback?.());
    this.audio.addEventListener('timeupdate', () => {
      this.onTimeUpdateCallback?.(this.audio.currentTime, this.audio.duration);
    });
  }

  public getAudioElement(): HTMLAudioElement {
    return this.audio;
  }

  public loadAudio(url: string) {
    let src = url;
    if (url && !url.startsWith('http') && !url.startsWith('file://')) {
      src = `file:///${url.replace(/\\/g, '/')}`;
    }
    this.audio.src = src;
    this.audio.load();
  }

  public play() {
    this.audio.play().catch((error) => {
      console.warn('No se puede reproducir archivo:', error);
      this.onPlayCallback?.();
    });
  }

  public pause() {
    this.audio.pause();
  }

  public stop() {
  this.audio.pause();
  this.audio.currentTime = 0;
  this.audio.src = '';
  this.audio.load();
}

  public setVolume(volume: number) {
    this.audio.volume = Math.max(0, Math.min(1, volume));
  }

  public getCurrentTime() {
    return this.audio.currentTime;
  }

  public getDuration() {
    return this.audio.duration || 0;
  }

  public isPlaying() {
    return !this.audio.paused;
  }

  public onPlay(callback: () => void) { this.onPlayCallback = callback; }
  public onPause(callback: () => void) { this.onPauseCallback = callback; }
  public onEnd(callback: () => void) { this.onEndCallback = callback; }
  public onTimeUpdate(callback: (currentTime: number, duration: number) => void) {
    this.onTimeUpdateCallback = callback;
  }
}

export const audioPlayer = new AudioPlayer();