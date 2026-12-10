import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RotateCw, Maximize2, Compass } from 'lucide-react';

const CASE_MATERIALS = {
  steel: { color: 0xd6dbe2, metalness: 0.94, roughness: 0.18 },
  gold: { color: 0xe0b95b, metalness: 0.96, roughness: 0.16 },
  roseGold: { color: 0xd89b78, metalness: 0.95, roughness: 0.17 },
  titanium: { color: 0x8f969e, metalness: 0.88, roughness: 0.34 },
  blackSteel: { color: 0x202328, metalness: 0.85, roughness: 0.28 },
  carbon: { color: 0x1a1c20, metalness: 0.35, roughness: 0.55 },
};

const CAMERA_PRESETS = [
  { id: 'showcase', label: '3/4 View', pos: [1.8, 0.9, 4.6] },
  { id: 'front', label: 'Dial', pos: [0, 0, 4.9] },
  { id: 'profile', label: 'Profile', pos: [4.7, 0.3, 1.1] },
  { id: 'caseback', label: 'Caseback', pos: [0.3, 0.2, -4.8] },
];

function createDialTexture(watch, spec) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  const cx = 512;
  const cy = 512;
  const radius = 490;

  // Base sunburst / enamel dial gradient
  const grad = ctx.createRadialGradient(cx - 80, cy - 100, 30, cx, cy, radius);
  grad.addColorStop(0, lightenHex(spec.dialColor, 22));
  grad.addColorStop(0.55, spec.dialColor);
  grad.addColorStop(1, darkenHex(spec.dialColor, 35));

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fill();

  const isLightDial = getLuminance(spec.dialColor) > 0.55;
  const inkColor = isLightDial ? '#161618' : '#f4efe6';
  const mutedInk = isLightDial ? 'rgba(22,22,24,0.55)' : 'rgba(244,239,230,0.5)';

  // Outer minute track
  for (let i = 0; i < 60; i++) {
    const angle = (i * Math.PI) / 30 - Math.PI / 2;
    const isHour = i % 5 === 0;
    const r1 = isHour ? 442 : 454;
    const r2 = 472;
    ctx.strokeStyle = isHour ? inkColor : mutedInk;
    ctx.lineWidth = isHour ? 5 : 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r1);
    ctx.lineTo(cx + Math.cos(angle) * r2, cy + Math.sin(angle) * r2);
    ctx.stroke();
  }

  // GMT 24-hour inner ring
  if (spec.dialType === 'gmt') {
    ctx.font = '600 22px sans-serif';
    ctx.fillStyle = mutedInk;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let h = 2; h <= 24; h += 2) {
      const angle = ((h / 24) * Math.PI * 2) - Math.PI / 2;
      ctx.fillText(String(h), cx + Math.cos(angle) * 320, cy + Math.sin(angle) * 320);
    }
  }

  // Chronograph sub-dials
  if (spec.dialType === 'chronograph') {
    const subPositions = [
      { x: cx - 165, y: cy + 10, label: '60' },
      { x: cx + 165, y: cy + 10, label: '30' },
      { x: cx, y: cy + 175, label: '12' },
    ];
    subPositions.forEach((sub) => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(sub.x, sub.y, 102, 0, Math.PI * 2);
      ctx.fillStyle = isLightDial ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.05)';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = spec.accentColor || '#c2a05d';
      ctx.stroke();

      for (let t = 0; t < 12; t++) {
        const a = (t * Math.PI) / 6;
        ctx.strokeStyle = mutedInk;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sub.x + Math.cos(a) * 80, sub.y + Math.sin(a) * 80);
        ctx.lineTo(sub.x + Math.cos(a) * 95, sub.y + Math.sin(a) * 95);
        ctx.stroke();
      }

      // Sub-dial mini hand
      ctx.strokeStyle = spec.accentColor || inkColor;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(sub.x, sub.y);
      ctx.lineTo(sub.x + 48, sub.y - 42);
      ctx.stroke();
      ctx.restore();
    });
  }

  // Brand signature & Ref
  ctx.fillStyle = inkColor;
  ctx.textAlign = 'center';
  ctx.font = '700 34px Georgia, serif';
  ctx.fillText(watch.brand.toUpperCase(), cx, cy - 175);

  ctx.fillStyle = spec.accentColor || '#c2a05d';
  ctx.font = '600 18px sans-serif';
  ctx.fillText('GENÈVE • CHRONOMÈTRE', cx, cy - 135);

  ctx.fillStyle = mutedInk;
  ctx.font = '500 18px monospace';
  const bottomY = spec.dialType === 'chronograph' ? cy - 95 : cy + 190;
  ctx.fillText(watch.ref || 'SWISS MADE', cx, bottomY);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function createBezelTexture(spec) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  const cx = 512;
  const cy = 512;

  ctx.fillStyle = spec.bezelColor || '#141414';
  ctx.fillRect(0, 0, 1024, 1024);

  const isLight = getLuminance(spec.bezelColor || '#141414') > 0.55;
  const markColor = isLight ? '#18181b' : '#f5f0e6';

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (spec.bezelStyle === 'diver') {
    for (let i = 0; i < 60; i++) {
      const angle = (i * Math.PI) / 30 - Math.PI / 2;
      const rIn = 408;
      const rOut = i % 5 === 0 ? 452 : 434;
      ctx.strokeStyle = markColor;
      ctx.lineWidth = i % 5 === 0 ? 5 : 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * rIn, cy + Math.sin(angle) * rIn);
      ctx.lineTo(cx + Math.cos(angle) * rOut, cy + Math.sin(angle) * rOut);
      ctx.stroke();

      if (i > 0 && i % 10 === 0) {
        ctx.save();
        ctx.translate(cx + Math.cos(angle) * 468, cy + Math.sin(angle) * 468);
        ctx.rotate(angle + Math.PI / 2);
        ctx.fillStyle = markColor;
        ctx.font = '700 32px sans-serif';
        ctx.fillText(String(i), 0, 0);
        ctx.restore();
      }
    }
    // Luminous pearl at 12
    ctx.fillStyle = '#d4f5dd';
    ctx.beginPath();
    ctx.arc(cx, cy - 455, 14, 0, Math.PI * 2);
    ctx.fill();
  } else if (spec.bezelStyle === 'tachymeter') {
    const marks = [
      { deg: 0, text: 'TACHY' },
      { deg: 35, text: '400' },
      { deg: 60, text: '300' },
      { deg: 90, text: '240' },
      { deg: 120, text: '200' },
      { deg: 165, text: '160' },
      { deg: 210, text: '130' },
      { deg: 255, text: '110' },
      { deg: 300, text: '90' },
      { deg: 335, text: '75' },
    ];
    marks.forEach((m) => {
      const a = ((m.deg - 90) * Math.PI) / 180;
      ctx.save();
      ctx.translate(cx + Math.cos(a) * 452, cy + Math.sin(a) * 452);
      ctx.rotate(a + Math.PI / 2);
      ctx.fillStyle = markColor;
      ctx.font = '700 22px monospace';
      ctx.fillText(m.text, 0, 0);
      ctx.restore();
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function getLuminance(hex) {
  const c = (hex || '#111111').replace('#', '');
  const r = parseInt(c.substring(0, 2), 16) / 255;
  const g = parseInt(c.substring(2, 4), 16) / 255;
  const b = parseInt(c.substring(4, 6), 16) / 255;
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

function lightenHex(hex, amt) {
  return adjustHex(hex, amt);
}

function darkenHex(hex, amt) {
  return adjustHex(hex, -amt);
}

function adjustHex(hex, amt) {
  const clean = (hex || '#111111').replace('#', '');
  const num = parseInt(clean, 16);
  const r = Math.min(255, Math.max(0, (num >> 16) + amt));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00ff) + amt));
  const b = Math.min(255, Math.max(0, (num & 0x0000ff) + amt));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

function createGearMesh(radius, teeth, thickness, material) {
  const shape = new THREE.Shape();
  const outerR = radius;
  const innerR = radius * 0.84;
  const step = (Math.PI * 2) / teeth;

  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.25;
    const a2 = a0 + step * 0.55;
    const a3 = a0 + step * 0.8;

    if (i === 0) shape.moveTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
    else shape.lineTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);

    shape.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR);
    shape.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    shape.lineTo(Math.cos(a3) * innerR, Math.sin(a3) * innerR);
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, radius * 0.28, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false });
  geo.center();
  return new THREE.Mesh(geo, material);
}

export default function Watch3DViewer({ watch }) {
  const mountRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const targetCamPosRef = useRef(null);

  const [autoRotate, setAutoRotate] = useState(true);
  const [activePreset, setActivePreset] = useState('showcase');

  const autoRotateRef = useRef(autoRotate);
  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  const handlePresetClick = (preset) => {
    setActivePreset(preset.id);
    setAutoRotate(false);
    targetCamPosRef.current = new THREE.Vector3(...preset.pos);
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !watch) return;

    const spec = watch.spec3d || {
      caseShape: 'round',
      caseMaterial: 'steel',
      bezelStyle: 'smooth',
      bezelColor: '#cfd5dd',
      dialColor: '#11151c',
      dialType: 'classic',
      strapType: 'bracelet',
      strapColor: '#cfd5dd',
      accentColor: '#c2a05d',
    };

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 380;

    // Scene & Renderer
    const scene = new THREE.Scene();
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Studio Environment for authentic metallic reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    // Camera & OrbitControls
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(1.8, 0.9, 4.6);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.1;
    controls.maxDistance = 8.2;
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 1.8;
    controlsRef.current = controls;

    controls.addEventListener('start', () => {
      targetCamPosRef.current = null;
    });

    // Studio Lights
    const keyLight = new THREE.DirectionalLight(0xfff5e4, 2.2);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc2a05d, 1.5);
    rimLight.position.set(-5, 2, -4);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xffffff, 1.1, 18);
    fillLight.position.set(-3, -2, 5);
    scene.add(fillLight);

    // Build Watch Root Group
    const watchGroup = new THREE.Group();
    scene.add(watchGroup);

    const casePreset = CASE_MATERIALS[spec.caseMaterial] || CASE_MATERIALS.steel;
    const caseMat = new THREE.MeshStandardMaterial({
      color: casePreset.color,
      metalness: casePreset.metalness,
      roughness: casePreset.roughness,
    });

    const accentMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(spec.accentColor || '#c2a05d'),
      metalness: 0.9,
      roughness: 0.2,
    });

    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x2a2d34,
      metalness: 0.85,
      roughness: 0.3,
    });

    const isOctagonal = spec.caseShape === 'octagonal';
    const radialSegs = isOctagonal ? 8 : 64;

    // 1. Midcase
    const midCaseGeo = new THREE.CylinderGeometry(1.18, 1.16, 0.34, radialSegs);
    midCaseGeo.rotateX(Math.PI / 2);
    if (isOctagonal) midCaseGeo.rotateZ(Math.PI / 8);
    const midCase = new THREE.Mesh(midCaseGeo, caseMat);
    watchGroup.add(midCase);

    // 2. Bezel
    const bezelOuterR = 1.17;
    const bezelInnerR = 0.95;
    const bezelShape = new THREE.Shape();
    if (isOctagonal) {
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + Math.PI / 8;
        const x = Math.cos(a) * bezelOuterR;
        const y = Math.sin(a) * bezelOuterR;
        if (i === 0) bezelShape.moveTo(x, y);
        else bezelShape.lineTo(x, y);
      }
      bezelShape.closePath();
    } else {
      bezelShape.absarc(0, 0, bezelOuterR, 0, Math.PI * 2, false);
    }
    const bezelHole = new THREE.Path();
    bezelHole.absarc(0, 0, bezelInnerR, 0, Math.PI * 2, true);
    bezelShape.holes.push(bezelHole);

    const bezelGeo = new THREE.ExtrudeGeometry(bezelShape, {
      depth: 0.1,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 3,
      curveSegments: 64,
    });
    bezelGeo.translate(0, 0, 0.15);

    const hasBezelPrint = spec.bezelStyle === 'diver' || spec.bezelStyle === 'tachymeter';
    let bezelTex = null;
    let bezelMat;
    if (hasBezelPrint) {
      bezelTex = createBezelTexture(spec);
      const bezelRingGeo = new THREE.RingGeometry(bezelInnerR, bezelOuterR - 0.02, 64);
      const bezelRingMat = new THREE.MeshStandardMaterial({
        map: bezelTex,
        metalness: 0.4,
        roughness: 0.25,
      });
      const bezelInsert = new THREE.Mesh(bezelRingGeo, bezelRingMat);
      bezelInsert.position.z = 0.282;
      watchGroup.add(bezelInsert);

      bezelMat = caseMat;
    } else {
      bezelMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(spec.bezelColor || casePreset.color),
        metalness: casePreset.metalness,
        roughness: Math.max(0.1, casePreset.roughness - 0.05),
      });
    }
    const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
    watchGroup.add(bezelMesh);

    // Octagonal Screws or Fluted/Diver Notches
    if (spec.bezelStyle === 'octagonal' || isOctagonal) {
      const screwGeo = new THREE.CylinderGeometry(0.038, 0.038, 0.04, 6);
      screwGeo.rotateX(Math.PI / 2);
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + Math.PI / 8;
        const screw = new THREE.Mesh(screwGeo, caseMat);
        screw.position.set(Math.cos(a) * 1.06, Math.sin(a) * 1.06, 0.265);
        watchGroup.add(screw);
      }
    } else if (spec.bezelStyle === 'fluted' || spec.bezelStyle === 'diver') {
      const notchCount = spec.bezelStyle === 'fluted' ? 48 : 36;
      const notchGeo = new THREE.BoxGeometry(0.03, 0.06, 0.12);
      for (let i = 0; i < notchCount; i++) {
        const a = (i * Math.PI * 2) / notchCount;
        const notch = new THREE.Mesh(notchGeo, caseMat);
        notch.position.set(Math.cos(a) * 1.18, Math.sin(a) * 1.18, 0.2);
        notch.rotation.z = a;
        watchGroup.add(notch);
      }
    }

    // 3. Dial & Skeleton Gears
    const dialTex = createDialTexture(watch, spec);
    const dialGeo = new THREE.CircleGeometry(0.95, 64);
    const dialMat = new THREE.MeshStandardMaterial({
      map: dialTex,
      metalness: 0.35,
      roughness: 0.38,
      transparent: spec.dialType === 'skeleton',
      opacity: spec.dialType === 'skeleton' ? 0.38 : 1,
    });
    const dialMesh = new THREE.Mesh(dialGeo, dialMat);
    dialMesh.position.z = 0.14;
    watchGroup.add(dialMesh);

    const animatedGears = [];
    if (spec.dialType === 'skeleton') {
      const gearGoldMat = new THREE.MeshStandardMaterial({
        color: 0xd4af37,
        metalness: 0.94,
        roughness: 0.2,
      });
      const gearSteelMat = new THREE.MeshStandardMaterial({
        color: 0xbac2cc,
        metalness: 0.92,
        roughness: 0.22,
      });

      const g1 = createGearMesh(0.32, 18, 0.03, gearGoldMat);
      g1.position.set(-0.22, 0.18, 0.09);
      const g2 = createGearMesh(0.24, 14, 0.03, gearSteelMat);
      g2.position.set(0.26, -0.15, 0.1);
      const g3 = createGearMesh(0.19, 12, 0.03, gearGoldMat);
      g3.position.set(-0.18, -0.32, 0.11);

      watchGroup.add(g1, g2, g3);
      animatedGears.push(
        { mesh: g1, speed: 0.6 },
        { mesh: g2, speed: -0.9 },
        { mesh: g3, speed: 1.3 }
      );
    }

    // 4. Applied 3D Hour Indices
    const markerGeo = new THREE.BoxGeometry(0.045, 0.14, 0.025);
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      const marker = new THREE.Mesh(markerGeo, i === 0 ? accentMat : caseMat);
      const r = 0.81;
      marker.position.set(Math.sin(a) * r, Math.cos(a) * r, 0.165);
      marker.rotation.z = -a;
      watchGroup.add(marker);
    }

    // 5. Watch Hands (Real-Time)
    const hourPivot = new THREE.Group();
    hourPivot.position.z = 0.19;
    const hourHandGeo = new THREE.BoxGeometry(0.055, 0.48, 0.015);
    hourHandGeo.translate(0, 0.18, 0);
    const hourHand = new THREE.Mesh(hourHandGeo, caseMat);
    hourPivot.add(hourHand);
    watchGroup.add(hourPivot);

    const minPivot = new THREE.Group();
    minPivot.position.z = 0.21;
    const minHandGeo = new THREE.BoxGeometry(0.04, 0.72, 0.014);
    minHandGeo.translate(0, 0.28, 0);
    const minHand = new THREE.Mesh(minHandGeo, caseMat);
    minPivot.add(minHand);
    watchGroup.add(minPivot);

    const secPivot = new THREE.Group();
    secPivot.position.z = 0.23;
    const secHandGeo = new THREE.BoxGeometry(0.018, 0.86, 0.01);
    secHandGeo.translate(0, 0.26, 0);
    const secHand = new THREE.Mesh(secHandGeo, accentMat);
    secPivot.add(secHand);
    watchGroup.add(secPivot);

    let gmtPivot = null;
    if (spec.dialType === 'gmt') {
      gmtPivot = new THREE.Group();
      gmtPivot.position.z = 0.20;
      const gmtGeo = new THREE.BoxGeometry(0.026, 0.65, 0.012);
      gmtGeo.translate(0, 0.25, 0);
      const gmtHand = new THREE.Mesh(gmtGeo, accentMat);
      gmtPivot.add(gmtHand);
      watchGroup.add(gmtPivot);
    }

    // Center Pinion Cap
    const pinionGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.05, 24);
    pinionGeo.rotateX(Math.PI / 2);
    const pinion = new THREE.Mesh(pinionGeo, accentMat);
    pinion.position.z = 0.23;
    watchGroup.add(pinion);

    // 6. Front Sapphire Crystal
    const crystalGeo = new THREE.CylinderGeometry(0.95, 0.95, 0.025, 64);
    crystalGeo.rotateX(Math.PI / 2);
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.14,
      roughness: 0.03,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 0.95,
    });
    const crystal = new THREE.Mesh(crystalGeo, crystalMat);
    crystal.position.z = 0.275;
    watchGroup.add(crystal);

    // 7. Exhibition Sapphire Caseback + Oscillating Rotor
    const backRingGeo = new THREE.RingGeometry(0.82, 1.14, radialSegs);
    backRingGeo.rotateY(Math.PI);
    const backRing = new THREE.Mesh(backRingGeo, caseMat);
    backRing.position.z = -0.175;
    watchGroup.add(backRing);

    const backPlateGeo = new THREE.CircleGeometry(0.82, 48);
    backPlateGeo.rotateY(Math.PI);
    const backPlate = new THREE.Mesh(backPlateGeo, darkMetalMat);
    backPlate.position.z = -0.14;
    watchGroup.add(backPlate);

    const backGear1 = createGearMesh(0.26, 16, 0.025, accentMat);
    backGear1.position.set(0.22, 0.2, -0.155);
    const backGear2 = createGearMesh(0.2, 12, 0.025, caseMat);
    backGear2.position.set(-0.24, -0.18, -0.155);
    watchGroup.add(backGear1, backGear2);
    animatedGears.push({ mesh: backGear1, speed: -0.7 }, { mesh: backGear2, speed: 1.0 });

    const rotorPivot = new THREE.Group();
    rotorPivot.position.z = -0.168;
    const rotorShape = new THREE.Shape();
    rotorShape.absarc(0, 0, 0.72, -Math.PI * 0.35, Math.PI * 0.35, false);
    rotorShape.absarc(0, 0, 0.16, Math.PI * 0.35, -Math.PI * 0.35, true);
    rotorShape.closePath();
    const rotorGeo = new THREE.ExtrudeGeometry(rotorShape, { depth: 0.02, bevelEnabled: false });
    const rotorMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.95,
      roughness: 0.18,
    });
    const rotorMesh = new THREE.Mesh(rotorGeo, rotorMat);
    rotorPivot.add(rotorMesh);
    watchGroup.add(rotorPivot);

    // 8. Crown & Chronograph Pushers
    const crownGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.16, 20);
    crownGeo.rotateZ(Math.PI / 2);
    const crown = new THREE.Mesh(crownGeo, caseMat);
    crown.position.set(1.24, 0, 0);
    watchGroup.add(crown);

    if (spec.dialType === 'chronograph') {
      const pusherGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.14, 16);
      pusherGeo.rotateZ(Math.PI / 2);
      const pTop = new THREE.Mesh(pusherGeo, caseMat);
      pTop.position.set(1.16, 0.46, 0);
      pTop.rotation.z = 0.36;
      const pBot = new THREE.Mesh(pusherGeo, caseMat);
      pBot.position.set(1.16, -0.46, 0);
      pBot.rotation.z = -0.36;
      watchGroup.add(pTop, pBot);
    }

    // 9. Lugs & Articulated Bracelet / Strap
    const lugGeo = new THREE.BoxGeometry(0.24, 0.38, 0.24);
    const lugPositions = [
      [-0.56, 1.15, -0.02],
      [0.56, 1.15, -0.02],
      [-0.56, -1.15, -0.02],
      [0.56, -1.15, -0.02],
    ];
    lugPositions.forEach(([lx, ly, lz]) => {
      const lug = new THREE.Mesh(lugGeo, caseMat);
      lug.position.set(lx, ly, lz);
      watchGroup.add(lug);
    });

    const isStrapMetal = spec.strapType === 'bracelet';
    const strapMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(spec.strapColor || '#2a1a12'),
      metalness: isStrapMetal ? 0.92 : 0.12,
      roughness: isStrapMetal ? 0.22 : 0.78,
    });

    const linkCount = 8;
    for (const dir of [1, -1]) {
      for (let i = 0; i < linkCount; i++) {
        const t = i / linkCount;
        const y = dir * (1.26 + Math.sin(t * Math.PI * 0.48) * 1.15);
        const z = -0.04 - (1 - Math.cos(t * Math.PI * 0.55)) * 1.15;
        const rotX = dir * t * 1.15;
        const w = 0.92 - t * 0.14;

        if (isStrapMetal) {
          const linkGeo = new THREE.BoxGeometry(w, 0.22, 0.11);
          const link = new THREE.Mesh(linkGeo, strapMat);
          link.position.set(0, y, z);
          link.rotation.x = rotX;
          watchGroup.add(link);
        } else {
          const segGeo = new THREE.BoxGeometry(w, 0.24, 0.09);
          const seg = new THREE.Mesh(segGeo, strapMat);
          seg.position.set(0, y, z);
          seg.rotation.x = rotX;
          watchGroup.add(seg);
        }
      }
    }

    // Resize Observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    // Animation Loop
    let frameId;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const dt = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Real-time ticking hands
      const now = new Date();
      const ms = now.getMilliseconds();
      const sec = now.getSeconds() + ms / 1000;
      const min = now.getMinutes() + sec / 60;
      const hr = (now.getHours() % 12) + min / 60;

      secPivot.rotation.z = -(sec / 60) * Math.PI * 2;
      minPivot.rotation.z = -(min / 60) * Math.PI * 2;
      hourPivot.rotation.z = -(hr / 12) * Math.PI * 2;
      if (gmtPivot) {
        gmtPivot.rotation.z = -((now.getHours() + min / 60) / 24) * Math.PI * 2;
      }

      // Skeleton & Caseback mechanical motion
      animatedGears.forEach((g) => {
        g.mesh.rotation.z += g.speed * dt;
      });
      rotorPivot.rotation.z = Math.sin(elapsed * 0.9) * 0.8 + elapsed * 0.25;

      // Smooth camera preset transition
      if (targetCamPosRef.current) {
        camera.position.lerp(targetCamPosRef.current, 0.08);
        if (camera.position.distanceTo(targetCamPosRef.current) < 0.03) {
          targetCamPosRef.current = null;
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      controls.dispose();
      if (bezelTex) bezelTex.dispose();
      dialTex.dispose();
      envRT.dispose();
      pmremGenerator.dispose();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, [watch]);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: '360px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* WebGL Canvas Mount */}
      <div
        ref={mountRef}
        style={{
          width: '100%',
          height: '100%',
          minHeight: '340px',
          cursor: 'grab',
        }}
      />

      {/* Top Left Interactive Hint */}
      <div
        style={{
          position: 'absolute',
          top: '0.85rem',
          left: '0.85rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          padding: '0.35rem 0.7rem',
          borderRadius: '999px',
          backgroundColor: 'rgba(10, 10, 10, 0.72)',
          border: '1px solid rgba(194, 160, 93, 0.28)',
          backdropFilter: 'blur(8px)',
          fontSize: '0.65rem',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: 'var(--accent-gold-light)',
          pointerEvents: 'none',
        }}
      >
        <Compass size={12} style={{ color: 'var(--accent-gold)' }} />
        Drag 360° • Scroll Zoom
      </div>

      {/* Top Right Auto-Rotate Toggle */}
      <button
        type="button"
        onClick={() => setAutoRotate((prev) => !prev)}
        title={autoRotate ? 'Pause 3D Rotation' : 'Resume 3D Rotation'}
        style={{
          position: 'absolute',
          top: '0.85rem',
          right: '0.85rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.35rem',
          padding: '0.35rem 0.7rem',
          borderRadius: '999px',
          backgroundColor: autoRotate ? 'rgba(194, 160, 93, 0.18)' : 'rgba(10, 10, 10, 0.72)',
          border: `1px solid ${autoRotate ? 'var(--accent-gold)' : 'rgba(255,255,255,0.1)'}`,
          color: autoRotate ? 'var(--accent-gold-light)' : 'var(--text-secondary)',
          fontSize: '0.65rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          transition: 'all 0.25s',
        }}
      >
        <RotateCw size={12} />
        {autoRotate ? 'Auto' : 'Paused'}
      </button>

      {/* Bottom Camera Angle Presets */}
      <div
        style={{
          position: 'absolute',
          bottom: '0.85rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.35rem',
          padding: '0.3rem',
          borderRadius: '999px',
          backgroundColor: 'rgba(10, 10, 10, 0.78)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(10px)',
          zIndex: 5,
        }}
      >
        {CAMERA_PRESETS.map((preset) => {
          const isActive = activePreset === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => handlePresetClick(preset)}
              style={{
                padding: '0.32rem 0.65rem',
                borderRadius: '999px',
                fontSize: '0.65rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                fontWeight: 600,
                backgroundColor: isActive ? 'var(--accent-gold)' : 'transparent',
                color: isActive ? '#050505' : 'var(--text-secondary)',
                transition: 'all 0.2s',
                whiteSpace: 'nowrap',
              }}
            >
              {preset.label}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => {
            setActivePreset('showcase');
            setAutoRotate(true);
            targetCamPosRef.current = new THREE.Vector3(...CAMERA_PRESETS[0].pos);
          }}
          title="Reset View"
          style={{
            padding: '0.32rem 0.5rem',
            borderRadius: '999px',
            color: 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <Maximize2 size={12} />
        </button>
      </div>
    </div>
  );
}
