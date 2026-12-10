import * as THREE from 'three';

export function init3DScene(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  // Scene setup
  const scene = new THREE.Scene();

  // Camera setup
  const camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.set(0, 0, 15);

  // Renderer setup
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: "high-performance"
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  container.appendChild(renderer.domElement);

  // Lighting setup for luxury glass renders
  const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
  scene.add(ambientLight);

  const mainSun = new THREE.DirectionalLight(0xfff8ea, 2.5);
  mainSun.position.set(10, 15, 10);
  scene.add(mainSun);

  const fillGreen = new THREE.PointLight(0x6c8e74, 2, 20);
  fillGreen.position.set(-8, -5, 5);
  scene.add(fillGreen);

  const warmTeal = new THREE.PointLight(0x2dd4bf, 1.5, 25);
  warmTeal.position.set(8, 8, 2);
  scene.add(warmTeal);

  // Group for floating elements
  const floatingGroup = new THREE.Group();
  scene.add(floatingGroup);

  // 1. Procedural Homeopathic Glass Bottle Builder
  function createGlassBottle() {
    const bottleGroup = new THREE.Group();

    // Glass Body
    const bodyGeo = new THREE.CylinderGeometry(0.8, 0.85, 2.2, 32);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x98bca4,
      metalness: 0.1,
      roughness: 0.1,
      transmission: 0.9, // glass translucency
      ior: 1.5,
      transparent: true,
      opacity: 0.85,
      reflectivity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1
    });
    const body = new THREE.Mesh(bodyGeo, glassMat);
    bottleGroup.add(body);

    // Golden Cap
    const capGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.5, 32);
    const capMat = new THREE.MeshStandardMaterial({
      color: 0xd4c3ac,
      metalness: 0.8,
      roughness: 0.2
    });
    const cap = new THREE.Mesh(capGeo, capMat);
    cap.position.y = 1.35;
    bottleGroup.add(cap);

    // Label on bottle
    const labelGeo = new THREE.CylinderGeometry(0.81, 0.86, 1.2, 32, 1, true, Math.PI * 0.25, Math.PI * 1.5);
    const labelMat = new THREE.MeshStandardMaterial({
      color: 0xfcfdfa,
      roughness: 0.3,
      side: THREE.DoubleSide
    });
    const label = new THREE.Mesh(labelGeo, labelMat);
    label.position.y = -0.1;
    bottleGroup.add(label);

    return bottleGroup;
  }

  // Create several floating bottles
  const bottles = [];
  const bottlePositions = [
    { x: -7, y: 3, z: -2, rotSpeed: 0.005, floatAmp: 0.4 },
    { x: 7.5, y: -2.5, z: -1, rotSpeed: -0.004, floatAmp: 0.5 },
    { x: -5.5, y: -4, z: -4, rotSpeed: 0.006, floatAmp: 0.3 },
    { x: 6.5, y: 4.5, z: -5, rotSpeed: -0.003, floatAmp: 0.6 }
  ];

  bottlePositions.forEach((pos, i) => {
    const bottle = createGlassBottle();
    bottle.position.set(pos.x, pos.y, pos.z);
    bottle.rotation.set(Math.PI * 0.15, Math.PI * 0.2, Math.PI * 0.1);
    bottle.scale.setScalar(0.95 + i * 0.1);
    floatingGroup.add(bottle);
    bottles.push({ mesh: bottle, initialY: pos.y, pos });
  });

  // 2. White Homeopathic Sweet Pills (Pellets)
  const pelletsGroup = new THREE.Group();
  const pelletGeo = new THREE.SphereGeometry(0.12, 16, 16);
  const pelletMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.2,
    metalness: 0.05
  });

  const pelletCount = 45;
  const pellets = [];
  for (let i = 0; i < pelletCount; i++) {
    const pellet = new THREE.Mesh(pelletGeo, pelletMat);
    const x = (Math.random() - 0.5) * 20;
    const y = (Math.random() - 0.5) * 16;
    const z = (Math.random() - 0.5) * 10 - 2;
    pellet.position.set(x, y, z);
    const scale = 0.6 + Math.random() * 0.8;
    pellet.scale.setScalar(scale);

    pelletsGroup.add(pellet);
    pellets.push({
      mesh: pellet,
      initialY: y,
      speed: 0.005 + Math.random() * 0.01,
      wobbleSpeed: Math.random() * 0.03
    });
  }
  floatingGroup.add(pelletsGroup);

  // 3. Floating Organic Botanical Leaf Particles
  const leafCount = 20;
  const leafGroup = new THREE.Group();
  
  // Custom Leaf Shape
  const leafShape = new THREE.Shape();
  leafShape.moveTo(0, 0);
  leafShape.quadraticCurveTo(0.2, 0.4, 0, 0.8);
  leafShape.quadraticCurveTo(-0.2, 0.4, 0, 0);
  
  const extrudeSettings = { depth: 0.02, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: 0.02, bevelThickness: 0.02 };
  const leafGeo = new THREE.ExtrudeGeometry(leafShape, extrudeSettings);
  const leafMat = new THREE.MeshStandardMaterial({
    color: 0x8fa994,
    roughness: 0.4,
    metalness: 0.1,
    side: THREE.DoubleSide
  });

  const leaves = [];
  for (let i = 0; i < leafCount; i++) {
    const leaf = new THREE.Mesh(leafGeo, leafMat);
    leaf.position.set(
      (Math.random() - 0.5) * 22,
      (Math.random() - 0.5) * 18,
      (Math.random() - 0.5) * 8 - 1
    );
    leaf.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
    leaf.scale.setScalar(0.7 + Math.random() * 0.8);
    leafGroup.add(leaf);
    leaves.push({
      mesh: leaf,
      initialY: leaf.position.y,
      rotX: (Math.random() - 0.5) * 0.02,
      rotY: (Math.random() - 0.5) * 0.02,
      speed: 0.003 + Math.random() * 0.005
    });
  }
  floatingGroup.add(leafGroup);

  // Mouse interaction state
  const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
  
  window.addEventListener('mousemove', (e) => {
    mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouse.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
  });

  let scrollY = window.scrollY;
  window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
  });

  // Animation Loop
  let clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();

    // Smooth mouse lerp
    mouse.x += (mouse.targetX - mouse.x) * 0.05;
    mouse.y += (mouse.targetY - mouse.y) * 0.05;

    // Camera micro movement based on mouse
    camera.position.x = mouse.x * 0.8;
    camera.position.y = mouse.y * 0.5;
    camera.lookAt(0, 0, 0);

    // Scroll parallax effect
    floatingGroup.position.y = (scrollY * 0.003);
    floatingGroup.rotation.y = (scrollY * 0.0005);

    // Animate Bottles
    bottles.forEach((b) => {
      b.mesh.rotation.y += b.pos.rotSpeed;
      b.mesh.rotation.z = Math.sin(elapsedTime * 0.5 + b.pos.x) * 0.1;
      b.mesh.position.y = b.initialY + Math.sin(elapsedTime * 0.8 + b.pos.x) * b.pos.floatAmp;
    });

    // Animate Pellets
    pellets.forEach((p) => {
      p.mesh.position.y = p.initialY + Math.sin(elapsedTime * 1.5 + p.mesh.position.x) * 0.3;
      p.mesh.rotation.x += 0.01;
      p.mesh.rotation.y += 0.01;
    });

    // Animate Leaves
    leaves.forEach((l) => {
      l.mesh.rotation.x += l.rotX;
      l.mesh.rotation.y += l.rotY;
      l.mesh.position.y = l.initialY + Math.cos(elapsedTime * 0.7 + l.mesh.position.x) * 0.4;
    });

    renderer.render(scene, camera);
  }

  animate();

  // Resize handler
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}
