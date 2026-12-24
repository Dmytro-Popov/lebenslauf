/**
 * ParticleSphere — облако точек на поверхности сферы.
 * Ответственность: только геометрия и материал точек (1 draw call).
 */
import * as THREE from "three";
import { fibonacciSphere } from "./Utils";

/** Круглый мягкий спрайт для точки — создаётся один раз. */
function createDotTexture(): THREE.Texture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.5, "rgba(255,255,255,1)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
  ctx.fill();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Детерминированный псевдослучайный генератор [0, 1). */
function hash01(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453123;
  return x - Math.floor(x);
}

const ASSEMBLY_DURATION_MS = 1650;

export class ParticleSphere {
  readonly positions: THREE.Vector3[];
  readonly object: THREE.Points;
  private readonly texture: THREE.Texture;
  private readonly current: Float32Array;
  private readonly colors: Float32Array;
  private readonly attribute: THREE.BufferAttribute;
  private readonly colorAttribute: THREE.BufferAttribute;
  private readonly tmp = new THREE.Vector3();
  private readonly closest = new THREE.Vector3();
  private readonly baseColorObj = new THREE.Color();
  private readonly accentColorObj = new THREE.Color();
  private readonly baseOpacity = 0.78;
  private settled = true;
  private introActive = false;
  private introStart: Float32Array | null = null;
  private introDelay: Float32Array | null = null;
  private introSwirl: Float32Array | null = null;

  constructor(
    count: number,
    radius: number,
    color: string,
    accentColor: string,
    pixelSize: number,
    intro = false,
  ) {
    this.positions = fibonacciSphere(count, radius);

    const buffer = new Float32Array(this.positions.length * 3);
    this.colors = new Float32Array(this.positions.length * 3);
    this.positions.forEach((p, i) => {
      buffer[i * 3] = p.x;
      buffer[i * 3 + 1] = p.y;
      buffer[i * 3 + 2] = p.z;
    });

    if (intro) {
      this.introStart = new Float32Array(this.positions.length * 3);
      this.introDelay = new Float32Array(this.positions.length);
      this.introSwirl = new Float32Array(this.positions.length);
      for (let i = 0; i < this.positions.length; i++) {
        const theta = hash01(i * 3 + 1) * Math.PI * 2;
        const phi = Math.acos(2 * hash01(i * 3 + 2) - 1);
        const r = 0.15 + hash01(i * 3 + 3) * 2.09;
        const sinPhi = Math.sin(phi);
        const i3 = i * 3;
        this.introStart[i3] = r * sinPhi * Math.cos(theta);
        this.introStart[i3 + 1] = r * Math.cos(phi);
        this.introStart[i3 + 2] = r * sinPhi * Math.sin(theta);
        this.introDelay[i] = hash01(i * 3 + 4) * 260;
        this.introSwirl[i] = (hash01(i * 3 + 5) - 0.5) * 2.6;
      }
      this.current = Float32Array.from(this.introStart);
      this.introActive = true;
      this.settled = false;
    } else {
      this.current = Float32Array.from(buffer);
    }

    const geometry = new THREE.BufferGeometry();
    this.attribute = new THREE.BufferAttribute(this.current, 3);
    this.attribute.setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute("position", this.attribute);

    this.colorAttribute = new THREE.BufferAttribute(this.colors, 3);
    geometry.setAttribute("color", this.colorAttribute);
    this.setColors(color, accentColor);

    this.texture = createDotTexture();
    const material = new THREE.PointsMaterial({
      color: 0xffffff,
      vertexColors: true,
      size: pixelSize,
      map: this.texture,
      transparent: true,
      opacity: intro ? 0 : this.baseOpacity,
      sizeAttenuation: true,
      depthWrite: false,
    });

    this.object = new THREE.Points(geometry, material);
  }

  /**
   * Сборка частиц из 3D-облака в форму сферы за ~580 мс.
   * Возвращает true, когда сборка полностью завершена.
   */
  updateAssembly(elapsedMs: number): boolean {
    if (!this.introActive || !this.introStart || !this.introDelay || !this.introSwirl) {
      return true;
    }

    const material = this.object.material as THREE.PointsMaterial;
    material.opacity = Math.min(1, elapsedMs / 240) * this.baseOpacity;

    if (elapsedMs >= ASSEMBLY_DURATION_MS) {
      this.finishIntro();
      return true;
    }

    const base = this.positions;
    for (let i = 0; i < base.length; i++) {
      const delay = this.introDelay[i];
      const u = Math.min(1, Math.max(0, (elapsedMs - delay) / (ASSEMBLY_DURATION_MS - delay)));
      const eased = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
      const inv = 1 - eased;

      const i3 = i * 3;
      const sx = this.introStart[i3];
      const sy = this.introStart[i3 + 1];
      const sz = this.introStart[i3 + 2];
      const p = base[i];

      const lx = sx + (p.x - sx) * eased;
      const ly = sy + (p.y - sy) * eased;
      const lz = sz + (p.z - sz) * eased;

      const angle = this.introSwirl[i] * inv * inv;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);

      this.current[i3] = lx * cos + lz * sin;
      this.current[i3 + 1] = ly;
      this.current[i3 + 2] = -lx * sin + lz * cos;
    }

    this.attribute.needsUpdate = true;
    return false;
  }

  /** Мгновенно завершает интро-сборку, фиксируя точки на поверхности сферы. */
  finishIntro(): void {
    const base = this.positions;
    for (let i = 0; i < base.length; i++) {
      const p = base[i];
      const i3 = i * 3;
      this.current[i3] = p.x;
      this.current[i3 + 1] = p.y;
      this.current[i3 + 2] = p.z;
    }
    this.attribute.needsUpdate = true;
    (this.object.material as THREE.PointsMaterial).opacity = this.baseOpacity;
    this.introActive = false;
    this.settled = true;
  }

  /**
   * Мягкое «расступание» точек от луча курсора.
   * ray передаётся в локальных координатах группы; null — возврат на место.
   */
  update(ray: THREE.Ray | null, options = { radius: 0.55, strength: 0.35 }): void {
    if (ray !== null) {
      this.settled = false;
    } else if (this.settled) {
      return;
    }

    const { radius, strength } = options;
    const base = this.positions;
    let moved = false;
    for (let i = 0; i < base.length; i++) {
      const p = base[i];
      let tx = p.x;
      let ty = p.y;
      let tz = p.z;

      if (ray) {
        ray.closestPointToPoint(p, this.closest);
        const distance = this.closest.distanceTo(p);
        if (distance < radius) {
          const falloff = 1 - distance / radius;
          this.tmp.copy(p).sub(this.closest);
          if (this.tmp.lengthSq() < 1e-6) this.tmp.copy(p).normalize();
          this.tmp.normalize().multiplyScalar(falloff * falloff * strength);
          tx += this.tmp.x;
          ty += this.tmp.y;
          tz += this.tmp.z;
        }
      }

      const i3 = i * 3;
      const dx = tx - this.current[i3];
      const dy = ty - this.current[i3 + 1];
      const dz = tz - this.current[i3 + 2];
      if (dx * dx + dy * dy + dz * dz > 1e-10) {
        moved = true;
      }
      this.current[i3] += dx * 0.12;
      this.current[i3 + 1] += dy * 0.12;
      this.current[i3 + 2] += dz * 0.12;
    }

    if (!moved && ray === null) {
      for (let i = 0; i < base.length; i++) {
        const p = base[i];
        const i3 = i * 3;
        this.current[i3] = p.x;
        this.current[i3 + 1] = p.y;
        this.current[i3 + 2] = p.z;
      }
      this.settled = true;
    }
    this.attribute.needsUpdate = true;
  }

  /** Обновляет базовый и акцентный цвета точек при смене темы (~10% акцентных). */
  setColors(color: string, accentColor: string): void {
    this.baseColorObj.set(color);
    this.accentColorObj.set(accentColor);
    for (let i = 0; i < this.positions.length; i++) {
      const c = i % 10 === 0 ? this.accentColorObj : this.baseColorObj;
      const i3 = i * 3;
      this.colors[i3] = c.r;
      this.colors[i3 + 1] = c.g;
      this.colors[i3 + 2] = c.b;
    }
    this.colorAttribute.needsUpdate = true;
  }

  dispose(): void {
    this.object.geometry.dispose();
    (this.object.material as THREE.Material).dispose();
    this.texture.dispose();
  }
}
