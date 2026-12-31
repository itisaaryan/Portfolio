import * as THREE from 'three';

/**
 * Builds a high-detail 3D procedural supercar with glossy clearcoat paint,
 * tinted canopy, aerodynamic splitter, rear GT wing, glowing LED lights,
 * brake calipers, and rotating alloy wheels.
 */
function buildSupercar({ paintColor, caliperColor, name }) {
  const car = new THREE.Group();
  car.name = name;

  const body = new THREE.Group();
  car.add(body);

  const paintMat = new THREE.MeshPhysicalMaterial({
    color: paintColor,
    metalness: 0.72,
    roughness: 0.18,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06
  });

  const carbonMat = new THREE.MeshStandardMaterial({
    color: 0x111317,
    roughness: 0.42,
    metalness: 0.35
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b1220,
    metalness: 0.85,
    roughness: 0.08,
    clearcoat: 1.0
  });

  // Main low-slung aerodynamic chassis
  const lowerChassis = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.56, 1.92), paintMat);
  lowerChassis.position.set(0, 0.56, 0);
  lowerChassis.castShadow = true;
  lowerChassis.receiveShadow = true;
  body.add(lowerChassis);

  // Front sculpted nose & splitter
  const frontNose = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.34, 1.82), paintMat);
  frontNose.position.set(1.92, 0.42, 0);
  frontNose.rotation.z = -0.18;
  frontNose.castShadow = true;
  body.add(frontNose);

  const splitter = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.08, 1.98), carbonMat);
  splitter.position.set(2.38, 0.24, 0);
  body.add(splitter);

  // Rear haunches / wide fenders
  const rearDeck = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.32, 1.96), paintMat);
  rearDeck.position.set(-1.32, 0.82, 0);
  rearDeck.castShadow = true;
  body.add(rearDeck);

  // Cockpit canopy
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.52, 1.48), glassMat);
  canopy.position.set(0.08, 1.02, 0);
  canopy.castShadow = true;
  body.add(canopy);

  // Side air intakes
  const intakeGeo = new THREE.BoxGeometry(0.95, 0.26, 0.14);
  const leftIntake = new THREE.Mesh(intakeGeo, carbonMat);
  leftIntake.position.set(-0.35, 0.58, 0.94);
  const rightIntake = leftIntake.clone();
  rightIntake.position.z = -0.94;
  body.add(leftIntake, rightIntake);

  // Rear diffuser
  const diffuser = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.22, 1.72), carbonMat);
  diffuser.position.set(-2.05, 0.34, 0);
  body.add(diffuser);

  // Aggressive GT Rear Wing Spoiler
  const pylonGeo = new THREE.BoxGeometry(0.22, 0.48, 0.1);
  const pLeft = new THREE.Mesh(pylonGeo, carbonMat);
  pLeft.position.set(-1.82, 1.08, 0.52);
  const pRight = pLeft.clone();
  pRight.position.z = -0.52;
  const wing = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.08, 2.02), paintMat);
  wing.position.set(-1.92, 1.32, 0);
  wing.rotation.z = 0.12;
  wing.castShadow = true;
  body.add(pLeft, pRight, wing);

  // LED Headlights
  const headMat = new THREE.MeshBasicMaterial({ color: 0xfefce8 });
  const hlGeo = new THREE.BoxGeometry(0.18, 0.1, 0.44);
  const hlLeft = new THREE.Mesh(hlGeo, headMat);
  hlLeft.position.set(2.5, 0.44, 0.62);
  const hlRight = hlLeft.clone();
  hlRight.position.z = -0.62;
  body.add(hlLeft, hlRight);

  // LED Lightbar Taillights
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xff2244 });
  const taillight = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.11, 1.72), tailMat);
  taillight.position.set(-2.12, 0.68, 0);
  body.add(taillight);

  // 4 Alloy Wheels with Brake Calipers
  const wheels = [];
  const tireGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.34, 24);
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x0e0f12, roughness: 0.85 });
  const rimGeo = new THREE.CylinderGeometry(0.27, 0.27, 0.36, 12);
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xd4d4d8, metalness: 0.88, roughness: 0.2 });
  const caliperMat = new THREE.MeshStandardMaterial({ color: caliperColor, roughness: 0.3 });

  const positions = [
    [1.36, 0.42, 0.94],
    [1.36, 0.42, -0.94],
    [-1.32, 0.42, 0.96],
    [-1.32, 0.42, -0.96]
  ];

  positions.forEach(([x, y, z]) => {
    const wheelGroup = new THREE.Group();
    const tire = new THREE.Mesh(tireGeo, tireMat);
    tire.rotation.x = Math.PI / 2;
    tire.castShadow = true;

    const rim = new THREE.Mesh(rimGeo, rimMat);
    rim.rotation.x = Math.PI / 2;

    const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.18, 0.38), caliperMat);
    caliper.position.set(-0.08, 0, 0);

    wheelGroup.add(tire, rim, caliper);
    wheelGroup.position.set(x, y, z);
    wheels.push(wheelGroup);
    car.add(wheelGroup);
  });

  car.userData = { body, wheels };
  return car;
}

export function createCars(scene) {
  const redCar = buildSupercar({
    paintColor: 0xdc2626,
    caliperColor: 0xfacc15,
    name: 'RedSupercar'
  });
  redCar.position.set(-2.5, 0, -2.0);
  scene.add(redCar);

  const orangeCar = buildSupercar({
    paintColor: 0xf97316,
    caliperColor: 0x38bdf8,
    name: 'OrangeSupercar'
  });
  orangeCar.position.set(-2.5, 0, 2.0);
  scene.add(orangeCar);

  return { redCar, orangeCar };
}
