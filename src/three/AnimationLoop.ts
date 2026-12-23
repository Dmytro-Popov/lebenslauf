/**
 * AnimationLoop — тонкая обёртка над requestAnimationFrame.
 * Ответственность: старт/стоп и передача delta-времени.
 */
export class AnimationLoop {
  private frame = 0;
  private last = 0;
  private running = false;

  constructor(private readonly onFrame: (delta: number) => void) {}

  start(): void {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    const tick = (now: number) => {
      if (!this.running) return;
      const delta = Math.min((now - this.last) / 16.6667, 3); // в «кадрах» 60 FPS
      this.last = now;
      this.onFrame(delta);
      this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);
  }

  stop(): void {
    this.running = false;
    cancelAnimationFrame(this.frame);
  }
}
