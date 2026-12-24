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

  constructor(
    count: number,
    radius: number,
    color: string,
    accentColor: string,
    pixelSize: number,
  ) {
    this.positions = fibonacciSphere(count, radius);

    const buffer = new Float32Array(this.positions.length * 3);
    this.colors = new Float32Array(this.positions.length * 3);
    this.positions.forEach((p, i) => {
      buffer[i * 3] = p.x;
      buffer[i * 3 + 1] = p.y;
      buffer[i * 3 + 2] = p.z;
    });

    const geometry = new THREE.BufferGeometry();
    this.current = Float32Array.from(buffer);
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
      opacity: 0.78,
      sizeAttenuation: true,
      depthWrite: false,
    });

    this.object = new THREE.Points(geometry, material);
  }

  /**
   * Мягкое «расступание» точек от луча курсора.
   * ray передаётся в локальных координатах группы; null — возврат на место.
   */
  update(ray: THREE.Ray | null, options = { radius: 0.55, strength: 0.35 }): void {
    const { radius, strength } = options;
    const base = this.positions;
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
      this.current[i3] += (tx - this.current[i3]) * 0.12;
      this.current[i3 + 1] += (ty - this.current[i3 + 1]) * 0.12;
      this.current[i3 + 2] += (tz - this.current[i3 + 2]) * 0.12;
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
