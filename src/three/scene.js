import * as THREE from 'three';

export function createSceneAndRenderer(canvas) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0c1018);
  scene.fog = new THREE.FogExp2(0x0c1018, 0.0115);

  const isLowEnd =
    window.innerWidth < 768 ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !isLowEnd,
    powerPreference: 'high-performance'
  });

  const maxDPR = isLowEnd ? 1.5 : 2;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDPR));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = isLowEnd ? THREE.BasicShadowMap : THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  return { scene, renderer, isLowEnd };
}
