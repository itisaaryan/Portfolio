import * as THREE from 'three';

export function setupLighting(scene, isLowEnd) {
  const hemiLight = new THREE.HemisphereLight(0xcfe4ff, 0x1e2c1b, 0.9);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff6e5, 2.2);
  sunLight.position.set(16, 26, 14);
  sunLight.castShadow = true;
  const shadowSize = isLowEnd ? 1024 : 2048;
  sunLight.shadow.mapSize.set(shadowSize, shadowSize);
  sunLight.shadow.camera.near = 2;
  sunLight.shadow.camera.far = 70;
  sunLight.shadow.camera.left = -22;
  sunLight.shadow.camera.right = 22;
  sunLight.shadow.camera.top = 18;
  sunLight.shadow.camera.bottom = -18;
  sunLight.shadow.bias = -0.0005;
  scene.add(sunLight);

  // Subtle rim light to sharpen glossy supercar body reflections
  const rimLight = new THREE.DirectionalLight(0x60a5fa, 0.85);
  rimLight.position.set(-18, 12, -16);
  scene.add(rimLight);

  const accentLight = new THREE.PointLight(0xff4d2e, 1.2, 28);
  accentLight.position.set(0, 4, 8);
  scene.add(accentLight);

  return { sunLight, rimLight, hemiLight };
}
