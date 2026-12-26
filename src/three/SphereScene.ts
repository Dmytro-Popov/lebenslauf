/**
 * SphereScene — оркестратор: собирает камеру, точки, линии, слова и ввод.
 * Каждый подкомпонент отвечает только за себя (SRP), сцена их связывает.
 */
import * as THREE from "three";
import { AnimationLoop } from "./AnimationLoop";
import { CameraController } from "./CameraController";
import { MouseController } from "./MouseController";
import { ParticleSphere } from "./ParticleSphere";
import { SkillsManager } from "./SkillsManager";
import { lerp, themeColor } from "./Utils";

export interface SphereSceneOptions {
  container: HTMLElement;
  skills: string[];
  intro?: boolean;
  onAssemblyComplete?: () => void;
  onSkillClick?: (skill: string) => void;
}

const RADIUS = 2;

export class SphereScene {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly group = new THREE.Group();
  private readonly cameraController: CameraController;
  private readonly particles: ParticleSphere;
  private readonly skills: SkillsManager;
  private readonly mouse: MouseController;
  private readonly loop: AnimationLoop;
  private readonly resizeObserver: ResizeObserver;
  private readonly visibilityObserver: IntersectionObserver;
  private readonly themeObserver: MutationObserver;
  private readonly reducedMotionQuery: MediaQueryList;
  private prefersReducedMotion: boolean;
  private introActive: boolean;
  private introElapsedMs = 0;
  private assemblyNotified = false;
  private readonly onAssemblyComplete?: () => void;
  private isVisible = true;
  private readonly container: HTMLElement;
  private readonly raycaster = new THREE.Raycaster();
  private readonly localRay = new THREE.Ray();
  private readonly tmpQuat = new THREE.Quaternion();
  private readonly tmpMat4 = new THREE.Matrix4();
  private readonly axisX = new THREE.Vector3(1, 0, 0);
  private readonly axisY = new THREE.Vector3(0, 1, 0);

  constructor(options: SphereSceneOptions) {
    this.container = options.container;

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const pointCount = isMobile ? 400 : 1200;
    const pointSize = isMobile ? 0.05 : 0.042;

    const dotColor = themeColor("--foreground", "#eef2f7");
    const accentColor = themeColor("--primary", "#fa6e3e");

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearAlpha(0);
    this.container.appendChild(this.renderer.domElement);
    this.renderer.domElement.style.display = "block";
    this.renderer.domElement.style.width = "100%";
    this.renderer.domElement.style.height = "100%";
    this.renderer.domElement.style.touchAction = window.matchMedia("(pointer: coarse)").matches
      ? "pan-y"
      : "none";
    this.renderer.domElement.style.cursor = "grab";

    this.cameraController = new CameraController(RADIUS * 2.82);

    this.reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.prefersReducedMotion = this.reducedMotionQuery.matches;
    this.introActive = Boolean(options.intro) && !this.prefersReducedMotion;
    this.onAssemblyComplete = options.onAssemblyComplete;

    this.particles = new ParticleSphere(
      pointCount,
      RADIUS,
      dotColor,
      accentColor,
      pointSize,
      this.introActive,
    );
    this.skills = new SkillsManager({
      skills: options.skills,
      radius: RADIUS,
      color: dotColor,
      accentColor,
      onSkillClick: options.onSkillClick,
    });
    if (this.introActive) {
      this.skills.setIntroVisibility(0);
    }

    this.group.add(this.particles.object, this.skills.object);
    this.scene.add(this.group);

    this.mouse = new MouseController(this.container, {
      onClick: () => this.skills.handleClick(),
    });

    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(this.container);
    this.resize();

    this.themeObserver = new MutationObserver(() => this.updateThemeColors());
    this.themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    this.reducedMotionQuery.addEventListener("change", this.handleReducedMotionChange);

    this.loop = new AnimationLoop((delta) => this.render(delta));

    this.visibilityObserver = new IntersectionObserver(
      (entries) => {
        this.isVisible = entries[0]?.isIntersecting ?? true;
        this.syncLoopState();
      },
      { threshold: 0.01 },
    );
    this.visibilityObserver.observe(this.container);
    document.addEventListener("visibilitychange", this.handleVisibilityChange);

    this.syncLoopState();
  }

  private handleVisibilityChange = (): void => {
    this.syncLoopState();
  };

  private syncLoopState(): void {
    if (this.isVisible && !document.hidden) this.loop.start();
    else this.loop.stop();
  }

  private handleReducedMotionChange = (event: MediaQueryListEvent): void => {
    this.prefersReducedMotion = event.matches;
    if (this.prefersReducedMotion && this.introActive) {
      this.skipIntro();
    }
  };

  /** Мгновенно завершает интро-сборку и проявление подписей. */
  skipIntro(): void {
    this.introActive = false;
    this.particles.finishIntro();
    this.skills.setIntroVisibility(1);
  }

  private updateThemeColors(): void {
    const dotColor = themeColor("--foreground", "#eef2f7");
    const accentColor = themeColor("--primary", "#fa6e3e");
    this.particles.setColors(dotColor, accentColor);
    this.skills.setColors(dotColor, accentColor);
  }

  private resize(): void {
    const { clientWidth: width, clientHeight: height } = this.container;
    if (!width || !height) return;
    this.renderer.setSize(width, height, false);
    this.cameraController.resize(width, height);
  }

  /** Поворот вокруг оси в мировых координатах (экранных), а не локальных. */
  private rotateWorld(axis: THREE.Vector3, angle: number): void {
    if (!angle) return;
    this.tmpQuat.setFromAxisAngle(axis, angle);
    this.group.quaternion.premultiply(this.tmpQuat);
  }

  private render(delta: number): void {
    this.mouse.update();

    if (this.introActive) {
      const dtMs = delta * 16.6667;
      this.introElapsedMs += dtMs;

      const boost = Math.max(0, 1 - this.introElapsedMs / 1850);
      this.rotateWorld(this.axisY, (0.0012 + 0.003 * boost * boost) * delta);
      this.rotateWorld(this.axisX, 0.00012 * delta);

      this.group.position.x = lerp(this.group.position.x, 0, 0.12);
      this.group.position.y = lerp(this.group.position.y, 0, 0.12);
      this.scene.rotation.x = lerp(this.scene.rotation.x, 0, 0.12);
      this.scene.rotation.y = lerp(this.scene.rotation.y, 0, 0.12);

      this.skills.clearPointer();
      this.renderer.domElement.style.cursor = "default";

      this.group.updateWorldMatrix(true, false);

      const assembled = this.particles.updateAssembly(this.introElapsedMs);
      if (assembled) {
        if (!this.assemblyNotified) {
          this.assemblyNotified = true;
          this.onAssemblyComplete?.();
        }
        this.particles.update(null);
      }

      const t = THREE.MathUtils.clamp((this.introElapsedMs - 1700) / 1150, 0, 1);
      this.skills.setIntroVisibility(1 - Math.pow(1 - t, 3));

      this.skills.update();
      this.renderer.render(this.scene, this.cameraController.camera);

      if (this.introElapsedMs >= 2950) {
        this.introActive = false;
        this.skills.setIntroVisibility(1);
      }
      return;
    }

    const dragging = this.mouse.isDragging;

    // Вращаем кватернионами в мировых осях экрана — иначе при перевороте
    // сферы (rotation.x > 90°) горизонтальное вращение инвертируется.
    if (dragging) {
      this.rotateWorld(this.axisY, this.mouse.dragDelta.x);
      this.rotateWorld(this.axisX, this.mouse.dragDelta.y);
      this.mouse.dragDelta.set(0, 0);
    } else if (!this.prefersReducedMotion) {
      // Медленное «дорогое» вращение.
      this.rotateWorld(this.axisY, 0.0012 * delta);
      this.rotateWorld(this.axisX, 0.00012 * delta);
    }

    // Мягкий параллакс: сфера лишь слегка наклоняется за курсором.
    // Во время drag и при prefers-reduced-motion параллакс отключаем.
    const disableTilt = dragging || this.prefersReducedMotion;
    const targetTiltX = disableTilt ? 0 : -this.mouse.smooth.y * 0.22;
    const targetTiltY = disableTilt ? 0 : this.mouse.smooth.x * 0.22;
    this.group.position.x = lerp(this.group.position.x, targetTiltY * 0.15, 0.05);
    this.group.position.y = lerp(this.group.position.y, -targetTiltX * 0.15, 0.05);
    this.scene.rotation.x = lerp(this.scene.rotation.x, targetTiltX, 0.06);
    this.scene.rotation.y = lerp(this.scene.rotation.y, targetTiltY, 0.06);

    const hovering = this.mouse.isActive
      ? this.skills.updatePointer(this.mouse.pointer, this.cameraController.camera)
      : (this.skills.clearPointer(), false);
    this.renderer.domElement.style.cursor = dragging ? "grabbing" : hovering ? "pointer" : "grab";

    // Обновляем мировую матрицу перед расчётом луча и глубины (depth-fade) слов.
    this.group.updateWorldMatrix(true, false);

    // Точки расступаются от луча курсора (луч переводим в локальные координаты группы).
    if (this.mouse.isActive) {
      this.raycaster.setFromCamera(this.mouse.pointer, this.cameraController.camera);
      this.localRay
        .copy(this.raycaster.ray)
        .applyMatrix4(this.tmpMat4.copy(this.group.matrixWorld).invert());
      this.particles.update(this.localRay);
    } else {
      this.particles.update(null);
    }

    this.skills.update();
    this.renderer.render(this.scene, this.cameraController.camera);
  }

  dispose(): void {
    this.loop.stop();
    this.resizeObserver.disconnect();
    this.visibilityObserver.disconnect();
    this.themeObserver.disconnect();
    document.removeEventListener("visibilitychange", this.handleVisibilityChange);
    this.reducedMotionQuery.removeEventListener("change", this.handleReducedMotionChange);
    this.mouse.dispose();
    this.particles.dispose();
    this.skills.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
