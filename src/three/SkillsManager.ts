/**
 * SkillsManager — слова-навыки на поверхности сферы.
 * Ответственность: создание спрайтов с текстом, hover и клик (raycast).
 * Спрайты всегда повёрнуты к камере, поэтому текст остаётся читаемым.
 */
import * as THREE from "three";
import { fibonacciSphere, lerp } from "./Utils";

export interface SkillsOptions {
  skills: string[];
  radius: number;
  color: string;
  accentColor: string;
  onSkillClick?: (skill: string) => void;
}

interface SkillSprite {
  label: string;
  sprite: THREE.Sprite;
  baseScale: THREE.Vector2;
  hoverAmount: number;
}

/** Рисует текст в canvas-текстуру (белым — цвет задаётся материалом). */
function createLabelTexture(text: string): { texture: THREE.Texture; aspect: number } {
  const fontSize = 96;
  const padding = 32;
  const canvas = document.createElement("canvas");
  const measureCtx = canvas.getContext("2d")!;
  measureCtx.font = `600 ${fontSize}px Geist, system-ui, sans-serif`;
  const width = Math.ceil(measureCtx.measureText(text).width) + padding * 2;
  const height = fontSize + padding * 2;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d")!;
  ctx.font = `600 ${fontSize}px Geist, system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(text, width / 2, height / 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return { texture, aspect: width / height };
}

export class SkillsManager {
  readonly object = new THREE.Group();
  private readonly items: SkillSprite[] = [];
  private readonly raycaster = new THREE.Raycaster();
  private readonly baseColor: THREE.Color;
  private readonly accentColor: THREE.Color;
  private hovered: SkillSprite | null = null;
  private readonly onSkillClick?: (skill: string) => void;

  constructor(options: SkillsOptions) {
    this.baseColor = new THREE.Color(options.color);
    this.accentColor = new THREE.Color(options.accentColor);
    this.onSkillClick = options.onSkillClick;

    // Слова размещаются по тому же равномерному распределению, но чуть выше
    // поверхности, чтобы не «тонуть» в точках.
    const anchors = fibonacciSphere(options.skills.length, options.radius * 1.05);

    options.skills.forEach((label, i) => {
      const { texture, aspect } = createLabelTexture(label);
      const material = new THREE.SpriteMaterial({
        map: texture,
        color: this.baseColor.clone(),
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(material);
      const height = options.radius * 0.12;
      const baseScale = new THREE.Vector2(height * aspect, height);
      sprite.scale.set(baseScale.x, baseScale.y, 1);
      sprite.position.copy(anchors[i]);
      sprite.userData.skill = label;
      this.object.add(sprite);
      this.items.push({ label, sprite, baseScale, hoverAmount: 0 });
    });
  }

  /** Обновляет hover по нормализованным координатам указателя. */
  updatePointer(pointer: THREE.Vector2, camera: THREE.Camera): boolean {
    this.raycaster.setFromCamera(pointer, camera);
    const hits = this.raycaster.intersectObjects(this.object.children, false);
    this.hovered = hits.length
      ? (this.items.find((item) => item.sprite === hits[0].object) ?? null)
      : null;
    return this.hovered !== null;
  }

  clearPointer(): void {
    this.hovered = null;
  }

  /** Плавная анимация hover-состояний. Без аллокаций в кадре. */
  update(): void {
    for (const item of this.items) {
      const target = item === this.hovered ? 1 : 0;
      item.hoverAmount = lerp(item.hoverAmount, target, 0.12);
      const scale = 1 + item.hoverAmount * 0.45;
      item.sprite.scale.set(item.baseScale.x * scale, item.baseScale.y * scale, 1);
      const material = item.sprite.material as THREE.SpriteMaterial;
      material.color.copy(this.baseColor).lerp(this.accentColor, item.hoverAmount);
      material.opacity = 0.85 + item.hoverAmount * 0.15;
      // Лёгкое «свечение»: активное слово выносится поверх остальных.
      material.depthTest = item.hoverAmount < 0.5;
    }
  }

  handleClick(): void {
    if (this.hovered && this.onSkillClick) this.onSkillClick(this.hovered.label);
  }

  /** Обновляет цвета слов и акцента при смене темы. */
  setColors(color: string, accentColor: string): void {
    this.baseColor.set(color);
    this.accentColor.set(accentColor);
  }

  dispose(): void {
    for (const item of this.items) {
      const material = item.sprite.material as THREE.SpriteMaterial;
      material.map?.dispose();
      material.dispose();
    }
  }
}
