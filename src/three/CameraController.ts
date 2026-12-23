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
    this.camera.aspect = width / Math.max(1, height);
    // На узких экранах слегка отодвигаем камеру, чтобы сфера влезала целиком.
    const compensation = this.camera.aspect < 1 ? 1 / this.camera.aspect : 1;
    this.camera.position.z = this.distance * Math.min(compensation, 1.6);
    this.camera.updateProjectionMatrix();
  }
}
