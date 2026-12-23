/**
 * Utils — чистые вспомогательные функции (без побочных эффектов и зависимостей
 * от сцены). Единственная ответственность: математика и работа с цветом.
 */
import * as THREE from "three";

/** Линейная интерполяция. */
export function lerp(from: number, to: number, t: number): number {
  return from + (to - from) * t;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Fibonacci Sphere — равномерное распределение точек по поверхности сферы
 * без скоплений у полюсов.
 */
export function fibonacciSphere(count: number, radius: number): THREE.Vector3[] {
  const points: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5)); // золотой угол

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / Math.max(1, count - 1)) * 2; // от 1 до -1
    const ringRadius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    points.push(
      new THREE.Vector3(
        Math.cos(theta) * ringRadius * radius,
        y * radius,
        Math.sin(theta) * ringRadius * radius,
      ),
    );
  }
  return points;
}

/**
 * Приводит любое валидное CSS-значение цвета (включая oklch из дизайн-системы)
 * к hex-строке, понятной Three.js. Использует canvas как разрешатель цвета.
 */
export function resolveCssColor(value: string, fallback: string): string {
  if (typeof document === "undefined") return fallback;
  const input = value.trim();
  if (!input) return fallback;
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return fallback;
    ctx.fillStyle = "#000000";
    ctx.fillStyle = input;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
    return `#${[r, g, b].map((c) => c.toString(16).padStart(2, "0")).join("")}`;
  } catch {
    return fallback;
  }
}

/** Читает CSS-переменную темы и превращает её в hex. */
export function themeColor(variable: string, fallback: string): string {
  if (typeof window === "undefined") return fallback;
  const raw = getComputedStyle(document.documentElement).getPropertyValue(variable);
  return resolveCssColor(raw, fallback);
}
