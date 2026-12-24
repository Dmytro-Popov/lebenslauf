/**
 * CameraController — камера и её подстройка под размер контейнера.
 */
import * as THREE from "three";

export class CameraController {
  readonly camera: THREE.PerspectiveCamera;

  constructor(private readonly distance: number) {
    this.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    this.camera.position.set(0, 0, distance);
    this.camera.lookAt(0, 0, 0);
  }

  resize(width: number, height: number): void {
    const aspect = width / Math.max(1, height);
    this.camera.aspect = aspect;
    // Запас по вертикали и горизонтали, чтобы длинные подписи навыков
    // не обрезались у краёв canvas даже при hover и параллаксе.
    const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(this.camera.fov * 0.5));
    const minZForHeight = 2.42 / tanHalfFov;
    const minZForWidth = 3.08 / (tanHalfFov * Math.max(aspect, 0.5));
    this.camera.position.z = Math.max(this.distance, minZForHeight, minZForWidth);
    this.camera.updateProjectionMatrix();
  }
}
