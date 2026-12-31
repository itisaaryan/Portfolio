import * as THREE from 'three';

export function createTrack(scene) {
  const trackGroup = new THREE.Group();

  // Wide green grass terrain surrounding the circuit
  const grassGeo = new THREE.PlaneGeometry(180, 120);
  const grassMat = new THREE.MeshStandardMaterial({
    color: 0x1e3a1f,
    roughness: 0.92,
    metalness: 0.02
  });
  const grass = new THREE.Mesh(grassGeo, grassMat);
  grass.rotation.x = -Math.PI / 2;
  grass.position.y = -0.08;
  grass.receiveShadow = true;
  trackGroup.add(grass);

  // Main asphalt road
  const roadGeo = new THREE.BoxGeometry(160, 0.14, 12);
  const roadMat = new THREE.MeshStandardMaterial({
    color: 0x1f2228,
    roughness: 0.72,
    metalness: 0.08
  });
  const road = new THREE.Mesh(roadGeo, roadMat);
  road.position.y = -0.05;
  road.receiveShadow = true;
  trackGroup.add(road);

  // Continuous white edge lines
  const edgeGeo = new THREE.BoxGeometry(160, 0.02, 0.18);
  const whiteMat = new THREE.MeshBasicMaterial({ color: 0xf4f4f5 });
  const topEdge = new THREE.Mesh(edgeGeo, whiteMat);
  topEdge.position.set(0, 0.025, -5.45);
  const botEdge = topEdge.clone();
  botEdge.position.z = 5.45;
  trackGroup.add(topEdge, botEdge);

  // Scrolling center dashed lines
  const dashes = new THREE.Group();
  const dashGeo = new THREE.BoxGeometry(2.6, 0.02, 0.16);
  for (let x = -50; x <= 50; x += 5.2) {
    const dash = new THREE.Mesh(dashGeo, whiteMat);
    dash.position.set(x, 0.025, 0);
    dashes.add(dash);
  }
  trackGroup.add(dashes);

  // Red/White racing curbs
  const curbs = new THREE.Group();
  const curbGeo = new THREE.BoxGeometry(2.0, 0.12, 0.55);
  const redCurbMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.5 });
  const whiteCurbMat = new THREE.MeshStandardMaterial({ color: 0xf4f4f5, roughness: 0.5 });
  for (let x = -50; x <= 50; x += 2.0) {
    const mat = Math.round(x / 2) % 2 === 0 ? redCurbMat : whiteCurbMat;
    const cTop = new THREE.Mesh(curbGeo, mat);
    cTop.position.set(x, 0.0, -6.15);
    cTop.receiveShadow = true;
    const cBot = cTop.clone();
    cBot.position.z = 6.15;
    curbs.add(cTop, cBot);
  }
  trackGroup.add(curbs);

  // Safety guardrails / barriers
  const railGeo = new THREE.BoxGeometry(160, 0.55, 0.28);
  const railMat = new THREE.MeshStandardMaterial({ color: 0x3f444e, metalness: 0.5, roughness: 0.35 });
  const topRail = new THREE.Mesh(railGeo, railMat);
  topRail.position.set(0, 0.52, -7.8);
  const botRail = topRail.clone();
  botRail.position.z = 7.8;
  trackGroup.add(topRail, botRail);

  // Trackside light poles for speed perception
  const poles = new THREE.Group();
  const poleGeo = new THREE.CylinderGeometry(0.08, 0.1, 4.5, 8);
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x52525b, metalness: 0.6, roughness: 0.35 });
  const lampGeo = new THREE.BoxGeometry(0.8, 0.15, 0.3);
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });
  for (let x = -48; x <= 48; x += 16) {
    const pTop = new THREE.Group();
    const shaft = new THREE.Mesh(poleGeo, poleMat);
    shaft.position.y = 2.25;
    const lamp = new THREE.Mesh(lampGeo, lampMat);
    lamp.position.set(0, 4.5, 0.5);
    pTop.add(shaft, lamp);
    pTop.position.set(x, 0, -8.3);
    poles.add(pTop);
  }
  trackGroup.add(poles);

  scene.add(trackGroup);

  return {
    trackGroup,
    update(dt, roadSpeed) {
      const shift = roadSpeed * dt;
      dashes.position.x -= shift;
      if (dashes.position.x <= -5.2) dashes.position.x += 5.2;

      curbs.position.x -= shift;
      if (curbs.position.x <= -4.0) curbs.position.x += 4.0;

      poles.position.x -= shift;
      if (poles.position.x <= -16) poles.position.x += 16;
    }
  };
}
