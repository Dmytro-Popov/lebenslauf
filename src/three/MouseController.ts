/**
 * MouseController — нормализованные координаты указателя, параллакс и drag-to-rotate.
 * Ответственность: только ввод, никакой отрисовки.
 */
import * as THREE from "three";
import { lerp } from "./Utils";

export class MouseController {
  /** Нормализованные координаты (-1..1) для raycaster. */
  readonly pointer = new THREE.Vector2(0, 0);
  /** Сглаженное значение для наклона сферы. */
  readonly smooth = new THREE.Vector2(0, 0);
  /** Накопленный drag-дельта (в радианах) за текущий кадр. */
  readonly dragDelta = new THREE.Vector2(0, 0);
  private target = new THREE.Vector2(0, 0);
  private active = false;
  private dragging = false;
  private activePointerId: number | null = null;
  private touchDragDecided: "pending" | "horizontal" | "vertical" = "pending";
  private lastX = 0;
  private lastY = 0;
  private startX = 0;
  private startY = 0;
  private dragTotal = 0;
  private suppressClick = false;

  constructor(
    private readonly element: HTMLElement,
    private readonly handlers: { onClick: () => void },
  ) {
    element.addEventListener("pointermove", this.handleMove);
    element.addEventListener("pointerleave", this.handleLeave);
    element.addEventListener("pointerdown", this.handleDown);
    element.addEventListener("pointerup", this.handleUp);
    element.addEventListener("pointercancel", this.handleUp);
    element.addEventListener("click", this.handleClick);
  }

  private handleDown = (event: PointerEvent): void => {
    if (this.dragging) return;
    const rect = this.element.getBoundingClientRect();
    const width = rect.width || 1;
    const height = rect.height || 1;
    const x = ((event.clientX - rect.left) / width) * 2 - 1;
    const y = -(((event.clientY - rect.top) / height) * 2 - 1);
    this.pointer.set(x, y);
    this.target.set(x, y);
    this.active = true;
    this.activePointerId = event.pointerId;
    this.lastX = event.clientX;
    this.lastY = event.clientY;
    this.startX = event.clientX;
    this.startY = event.clientY;
    this.dragTotal = 0;
    this.suppressClick = false;

    // On touch devices, avoid capturing immediately so vertical swipes scroll the page.
    if (event.pointerType === "touch") {
      this.touchDragDecided = "pending";
      this.dragging = false;
      return;
    }

    this.touchDragDecided = "horizontal";
    this.dragging = true;
    try {
      this.element.setPointerCapture(event.pointerId);
    } catch {
      // ignore
    }
  };

  private handleUp = (event: PointerEvent): void => {
    if (this.activePointerId !== null && event.pointerId !== this.activePointerId) return;
    this.dragging = false;
    this.activePointerId = null;
    this.touchDragDecided = "pending";
    try {
      if (this.element.hasPointerCapture(event.pointerId)) {
        this.element.releasePointerCapture(event.pointerId);
      }
    } catch {
      // ignore
    }
  };

  private handleMove = (event: PointerEvent): void => {
    if (this.activePointerId !== null && event.pointerId !== this.activePointerId) {
      return;
    }

    if (event.pointerType === "touch" && this.activePointerId === event.pointerId) {
      if (this.touchDragDecided === "pending") {
        const totalDx = Math.abs(event.clientX - this.startX);
        const totalDy = Math.abs(event.clientY - this.startY);
        if (totalDx + totalDy < 8) return;
        if (totalDx > totalDy * 1.25) {
          this.touchDragDecided = "horizontal";
          this.dragging = true;
          try {
            this.element.setPointerCapture(event.pointerId);
          } catch {
            // ignore
          }
        } else {
          this.touchDragDecided = "vertical";
          this.suppressClick = true;
          return;
        }
      } else if (this.touchDragDecided === "vertical") {
        return;
      }
    }

    const rect = this.element.getBoundingClientRect();
    const width = rect.width || 1;
    const height = rect.height || 1;
    const x = ((event.clientX - rect.left) / width) * 2 - 1;
    const y = -(((event.clientY - rect.top) / height) * 2 - 1);
    this.pointer.set(x, y);
    this.target.set(x, y);
    this.active = true;

    if (this.dragging) {
      const dx = event.clientX - this.lastX;
      const dy = event.clientY - this.lastY;
      this.lastX = event.clientX;
      this.lastY = event.clientY;
      this.dragTotal += Math.abs(dx) + Math.abs(dy);
      if (this.dragTotal > 8) this.suppressClick = true;

      // Полный проход по ширине/высоте контейнера = 180° вращения сферы.
      this.dragDelta.x += (dx / width) * Math.PI;
      this.dragDelta.y += (dy / height) * Math.PI;
    }
  };

  private handleLeave = (): void => {
    if (this.dragging) return;
    this.target.set(0, 0);
    this.pointer.set(10, 10); // уводим луч за пределы сцены
    this.active = false;
  };

  private handleClick = (): void => {
    if (this.active && !this.suppressClick) this.handlers.onClick();
  };

  get isActive(): boolean {
    return this.active;
  }

  get isDragging(): boolean {
    return this.dragging;
  }

  /** Плавная интерполяция — без резких движений. */
  update(): void {
    this.smooth.set(
      lerp(this.smooth.x, this.target.x, 0.045),
      lerp(this.smooth.y, this.target.y, 0.045),
    );
  }

  dispose(): void {
    this.element.removeEventListener("pointermove", this.handleMove);
    this.element.removeEventListener("pointerleave", this.handleLeave);
    this.element.removeEventListener("pointerdown", this.handleDown);
    this.element.removeEventListener("pointerup", this.handleUp);
    this.element.removeEventListener("pointercancel", this.handleUp);
    this.element.removeEventListener("click", this.handleClick);
  }
}
