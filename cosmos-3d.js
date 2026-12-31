/**
 * COSMOS OS // 3D WEBGL SOLAR SYSTEM ENGINE (Three.js + GLSL Shaders)
 * Real 3D Stardust, Volumetric Plasma Sun with Heatwaves, & Randomized 3D Orbital Planes
 */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const canvas = document.getElementById('cosmos-canvas');
const labelsLayer = document.getElementById('cosmos-labels');
const tooltip = document.getElementById('cosmos-tooltip');
const tooltipOrbit = document.getElementById('tooltip-orbit');
const tooltipName = document.getElementById('tooltip-name');
const tooltipCat = document.getElementById('tooltip-cat');
const telemetryText = document.getElementById('orbital-telemetry-text');

if (canvas) {
  initCosmos3D();
}

function initCosmos3D() {
  // =========================================================================
  // 1. RENDERER, SCENE, CAMERA & POST-PROCESSING
  // =========================================================================
  const width = window.innerWidth;
  const height = window.innerHeight;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
    alpha: false
  });
  renderer.setSize(width, height, false);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x02040a, 1);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x02040b, 0.0014);

  const camera = new THREE.PerspectiveCamera(48, width / height, 0.25, 1600);
  const DEFAULT_CAM_POS = new THREE.Vector3(0, 56, 134);
  const DEFAULT_TARGET = new THREE.Vector3(0, -6, 0);
  camera.position.copy(DEFAULT_CAM_POS);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.055;
  controls.minDistance = 16;
  controls.maxDistance = 280;
  controls.rotateSpeed = 0.72;
  controls.zoomSpeed = 0.9;
  controls.panSpeed = 0.7;
  controls.target.copy(DEFAULT_TARGET);

  const composer = new EffectComposer(renderer);
  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(width, height),
    0.92,
    0.58,
    0.52
  );
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  // =========================================================================
  // 2. LIGHTING (Solar Point Light + Deep Space Ambient Fill)
  // =========================================================================
  const sunLight = new THREE.PointLight(0xffb85c, 4.6, 500, 0.32);
  sunLight.position.set(0, 0, 0);
  scene.add(sunLight);

  const ambientLight = new THREE.AmbientLight(0x283655, 0.75);
  scene.add(ambientLight);

  const hemiLight = new THREE.HemisphereLight(0x38bdf8, 0x090d1a, 0.45);
  scene.add(hemiLight);

  // =========================================================================
  // 3. GLSL NOISE CHUNK & REAL 3D STARFIELD + VOLUMETRIC STARDUST
  // =========================================================================
  const SIMPLEX_GLSL = `
    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
    vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

    float snoise(vec3 v) {
      const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
      const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
      vec3 i  = floor(v + dot(v, C.yyy));
      vec3 x0 = v - i + dot(i, C.xxx);
      vec3 g = step(x0.yzx, x0.xyz);
      vec3 l = 1.0 - g;
      vec3 i1 = min(g.xyz, l.zxy);
      vec3 i2 = max(g.xyz, l.zxy);
      vec3 x1 = x0 - i1 + C.xxx;
      vec3 x2 = x0 - i2 + C.yyy;
      vec3 x3 = x0 - D.yyy;
      i = mod289(i);
      vec4 p = permute(permute(permute(
        i.z + vec4(0.0, i1.z, i2.z, 1.0))
        + i.y + vec4(0.0, i1.y, i2.y, 1.0))
        + i.x + vec4(0.0, i1.x, i2.x, 1.0));
      float n_ = 0.142857142857;
      vec3 ns = n_ * D.wyz - D.xzx;
      vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
      vec4 x_ = floor(j * ns.z);
      vec4 y_ = floor(j - 7.0 * x_);
      vec4 x = x_ * ns.x + ns.yyyy;
      vec4 y = y_ * ns.x + ns.yyyy;
      vec4 h = 1.0 - abs(x) - abs(y);
      vec4 b0 = vec4(x.xy, y.xy);
      vec4 b1 = vec4(x.zw, y.zw);
      vec4 s0 = floor(b0) * 2.0 + 1.0;
      vec4 s1 = floor(b1) * 2.0 + 1.0;
      vec4 sh = -step(h, vec4(0.0));
      vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
      vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
      vec3 p0 = vec3(a0.xy, h.x);
      vec3 p1 = vec3(a0.zw, h.y);
      vec3 p2 = vec3(a1.xy, h.z);
      vec3 p3 = vec3(a1.zw, h.w);
      vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
      p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
      vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
      m = m * m;
      return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
    }

    float fbm(vec3 p) {
      float val = 0.0;
      float amp = 0.5;
      float freq = 1.0;
      for (int i = 0; i < 5; i++) {
        val += amp * snoise(p * freq);
        freq *= 2.05;
        amp *= 0.5;
      }
      return val;
    }
  `;

  // 3a. Deep Spherical 3D Stars
  function createDeepStarfield() {
    const count = 3400;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);

    const palette = [
      new THREE.Color('#e0f2fe'),
      new THREE.Color('#bae6fd'),
      new THREE.Color('#ffffff'),
      new THREE.Color('#fef3c7'),
      new THREE.Color('#fde68a'),
      new THREE.Color('#ddd6fe')
    ];

    for (let i = 0; i < count; i++) {
      const r = 260 + Math.random() * 520;
      const u = Math.random();
      const v = Math.random();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      sizes[i] = 1.2 + Math.pow(Math.random(), 2.2) * 4.2;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: renderer.getPixelRatio() }
      },
      vertexShader: `
        attribute float aSize;
        attribute float aPhase;
        varying vec3 vColor;
        varying float vTwinkle;
        uniform float uTime;
        uniform float uPixelRatio;
        void main() {
          vColor = color;
          vTwinkle = 0.65 + 0.35 * sin(uTime * 1.8 + aPhase);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uPixelRatio * (340.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vTwinkle;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float glow = exp(-d * 6.5);
          float core = smoothstep(0.28, 0.0, d);
          gl_FragColor = vec4(vColor * (0.7 + core * 0.6), (glow * 0.75 + core * 0.5) * vTwinkle);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true
    });

    const points = new THREE.Points(geo, mat);
    scene.add(points);
    return { points, mat };
  }

  // 3b. Real Volumetric 3D Stardust & Galactic Nebula Motes
  function createStardustField() {
    const count = 2800;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const seeds = new Float32Array(count);

    const cWarm = new THREE.Color('#f59e0b');
    const cCyan = new THREE.Color('#38bdf8');
    const cViolet = new THREE.Color('#8b5cf6');
    const cTeal = new THREE.Color('#14b8a6');
    const cDeep = new THREE.Color('#6366f1');

    for (let i = 0; i < count; i++) {
      const arm = i % 3;
      const radius = 15 + Math.pow(Math.random(), 0.78) * 185;
      const spinAngle = radius * 0.048 + arm * ((Math.PI * 2) / 3) + (Math.random() - 0.5) * 1.45;
      const spreadY = (Math.random() - 0.5) * (18 + radius * 0.28);

      positions[i * 3] = Math.cos(spinAngle) * radius + (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = spreadY;
      positions[i * 3 + 2] = Math.sin(spinAngle) * radius + (Math.random() - 0.5) * 16;

      let c;
      if (radius < 38) {
        c = cWarm.clone().lerp(cCyan, Math.random() * 0.55);
      } else {
        const pick = Math.random();
        if (pick < 0.35) c = cCyan.clone();
        else if (pick < 0.6) c = cViolet.clone();
        else if (pick < 0.82) c = cTeal.clone();
        else c = cDeep.clone();
      }
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      sizes[i] = 2.2 + Math.random() * 6.5;
      seeds[i] = Math.random() * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: renderer.getPixelRatio() }
      },
      vertexShader: `
        attribute float aSize;
        attribute float aSeed;
        varying vec3 vColor;
        varying float vAlpha;
        uniform float uTime;
        uniform float uPixelRatio;
        void main() {
          vColor = color;
          vec3 pos = position;
          float angle = uTime * 0.025 + aSeed * 0.05;
          pos.y += sin(uTime * 0.45 + aSeed) * 1.4;
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          float dist = -mvPosition.z;
          vAlpha = smoothstep(260.0, 45.0, dist) * (0.35 + 0.3 * sin(uTime * 0.9 + aSeed * 3.0));
          gl_PointSize = aSize * uPixelRatio * (190.0 / max(dist, 12.0));
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float soft = exp(-d * 5.2) * (1.0 - smoothstep(0.35, 0.5, d));
          gl_FragColor = vec4(vColor, soft * vAlpha * 0.85);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true
    });

    const stardust = new THREE.Points(geo, mat);
    scene.add(stardust);
    return { stardust, mat };
  }

  // 3c. Fine Cosmic Micro-Dust Belt (Orbiting Flecks)
  function createAsteroidDustBelt() {
    const count = 850;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const r = 24 + Math.random() * 68;
      const a = Math.random() * Math.PI * 2;
      const tilt = (Math.random() - 0.5) * 26;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = tilt;
      positions[i * 3 + 2] = Math.sin(a) * r;

      const shade = 0.55 + Math.random() * 0.45;
      colors[i * 3] = 0.65 * shade;
      colors[i * 3 + 1] = 0.82 * shade;
      colors[i * 3 + 2] = 1.0 * shade;
      sizes[i] = 0.9 + Math.random() * 1.9;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uPixelRatio: { value: renderer.getPixelRatio() }
      },
      vertexShader: `
        attribute float aSize;
        varying vec3 vColor;
        uniform float uPixelRatio;
        void main() {
          vColor = color;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uPixelRatio * (150.0 / max(-mvPosition.z, 10.0));
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          gl_FragColor = vec4(vColor, (1.0 - d * 2.0) * 0.68);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true
    });

    const belt = new THREE.Points(geo, mat);
    scene.add(belt);
    return belt;
  }

  const deepStars = createDeepStarfield();
  const stardustField = createStardustField();
  const dustBelt = createAsteroidDustBelt();

  // =========================================================================
  // 4. THE SUN — VOLUMETRIC PLASMA, HEATWAVES, CORONA & PROMINENCE FLARES
  // =========================================================================
  const sunGroup = new THREE.Group();
  scene.add(sunGroup);

  const SUN_RADIUS = 5.6;

  // 4a. Animated 3D Plasma Photosphere
  const sunPhotosphereMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 }
    },
    vertexShader: `
      ${SIMPLEX_GLSL}
      varying vec3 vNormal;
      varying vec3 vLocalPos;
      varying vec3 vViewDir;
      uniform float uTime;
      void main() {
        vec3 p = position * 0.42 + vec3(uTime * 0.16, uTime * 0.11, -uTime * 0.13);
        float disp = fbm(p) * 0.24;
        vec3 displaced = position + normal * disp;
        vLocalPos = position;
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      ${SIMPLEX_GLSL}
      varying vec3 vNormal;
      varying vec3 vLocalPos;
      varying vec3 vViewDir;
      uniform float uTime;

      void main() {
        vec3 q = vLocalPos * 0.55 + vec3(uTime * 0.18, -uTime * 0.14, uTime * 0.12);
        float n1 = fbm(q);
        float n2 = fbm(q * 2.1 - vec3(uTime * 0.28));
        float plasma = clamp(0.55 + 0.5 * n1 + 0.28 * n2, 0.0, 1.0);

        vec3 darkSpot = vec3(0.52, 0.11, 0.02);
        vec3 moltenOrange = vec3(0.98, 0.42, 0.04);
        vec3 solarGold = vec3(1.0, 0.78, 0.18);
        vec3 whiteHot = vec3(1.35, 1.25, 0.95);

        vec3 col = mix(darkSpot, moltenOrange, smoothstep(0.12, 0.45, plasma));
        col = mix(col, solarGold, smoothstep(0.45, 0.76, plasma));
        col = mix(col, whiteHot, smoothstep(0.76, 0.98, plasma));

        float fresnel = pow(1.0 - max(dot(vNormal, vViewDir), 0.0), 2.2);
        col += vec3(1.1, 0.45, 0.08) * fresnel * 0.95;

        gl_FragColor = vec4(col, 1.0);
      }
    `
  });

  const sunMesh = new THREE.Mesh(
    new THREE.SphereGeometry(SUN_RADIUS, 64, 64),
    sunPhotosphereMat
  );
  sunMesh.userData = {
    id: 'sun',
    name: 'Aman Kumar Singh',
    orbit: 'CORE STAR // ABOUT ME',
    category: 'Embedded Systems, Security & Full-Stack Engineer'
  };
  sunGroup.add(sunMesh);

  const sunHitMesh = new THREE.Mesh(
    new THREE.SphereGeometry(SUN_RADIUS * 1.05, 24, 24),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false })
  );
  sunHitMesh.userData = sunMesh.userData;
  sunGroup.add(sunHitMesh);

  // 4a-bis. Billboarded Circular Portrait Core inside Sun Photosphere
  const sunTexLoader = new THREE.TextureLoader();
  const sunPortraitTex = sunTexLoader.load('assets/aman_portrait.png');
  sunPortraitTex.colorSpace = THREE.SRGBColorSpace;

  const sunPortraitGroup = new THREE.Group();
  const sunPortraitBackdrop = new THREE.Mesh(
    new THREE.CircleGeometry(SUN_RADIUS * 0.72, 48),
    new THREE.MeshBasicMaterial({ color: 0x090b12, transparent: true, opacity: 0.82, depthWrite: false })
  );
  sunPortraitBackdrop.position.z = SUN_RADIUS * 1.03;
  sunPortraitBackdrop.renderOrder = 2;
  sunPortraitGroup.add(sunPortraitBackdrop);

  const sunPortraitMesh = new THREE.Mesh(
    new THREE.CircleGeometry(SUN_RADIUS * 0.69, 48),
    new THREE.MeshBasicMaterial({ map: sunPortraitTex, color: 0xc2bab0, transparent: true, depthWrite: false })
  );
  sunPortraitMesh.position.z = SUN_RADIUS * 1.05;
  sunPortraitMesh.renderOrder = 3;
  sunPortraitMesh.userData = sunMesh.userData;
  sunPortraitGroup.add(sunPortraitMesh);

  const sunPortraitFrame = new THREE.Mesh(
    new THREE.TorusGeometry(SUN_RADIUS * 0.70, 0.13, 16, 64),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b, toneMapped: false })
  );
  sunPortraitFrame.position.z = SUN_RADIUS * 1.05;
  sunPortraitFrame.renderOrder = 4;
  sunPortraitGroup.add(sunPortraitFrame);
  sunGroup.add(sunPortraitGroup);

  // 4b. Sun Heatwave Chromosphere Shimmer Shell
  const heatwaveShellMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 }
    },
    vertexShader: `
      ${SIMPLEX_GLSL}
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vPos;
      uniform float uTime;
      void main() {
        float wave = sin(position.y * 2.6 - uTime * 4.2) * cos(position.x * 2.3 + uTime * 3.1) * 0.18;
        float turb = snoise(position * 0.8 + vec3(0.0, -uTime * 0.9, 0.0)) * 0.22;
        vec3 displaced = position + normal * (wave + turb);
        vPos = displaced;
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      ${SIMPLEX_GLSL}
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vPos;
      uniform float uTime;
      void main() {
        float rim = pow(1.0 - abs(dot(vNormal, vViewDir)), 2.4);
        float ripple = 0.5 + 0.5 * sin(vPos.y * 6.0 - uTime * 6.5 + snoise(vPos * 1.1 + uTime * 0.8) * 3.2);
        vec3 heatCol = mix(vec3(1.0, 0.32, 0.04), vec3(1.2, 0.82, 0.28), ripple);
        gl_FragColor = vec4(heatCol, rim * (0.45 + 0.4 * ripple));
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide
  });

  const heatwaveShell = new THREE.Mesh(
    new THREE.SphereGeometry(SUN_RADIUS * 1.19, 64, 64),
    heatwaveShellMat
  );
  sunGroup.add(heatwaveShell);

  // 4c. Expanding Radial Sun Heatwaves Billboard Shader (Visible Shimmering Thermal Pulses)
  const heatwaveCoronaMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec2 vUv;
      uniform float uTime;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise2d(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        vec2 centered = (vUv - 0.5) * 2.0;
        float r = length(centered);
        if (r > 1.0) discard;

        float angle = atan(centered.y, centered.x);

        // Soft volumetric solar corona
        float corona = exp(-r * 3.8) * 0.95;

        // Angular solar rays
        float rays = 0.5 + 0.5 * sin(angle * 11.0 + uTime * 0.7) * cos(angle * 7.0 - uTime * 0.45);
        float rayGlow = exp(-r * 4.6) * rays * 0.35;

        // Expanding distorted thermal heatwave rings radiating out from sun limb
        float distortedR = r + 0.028 * sin(angle * 9.0 + uTime * 3.4) + 0.022 * noise2d(vec2(angle * 3.5, r * 8.0 - uTime * 1.8));
        float wave1 = smoothstep(0.045, 0.0, abs(fract(distortedR * 3.2 - uTime * 0.42) - 0.5));
        float waveMask = smoothstep(0.26, 0.42, r) * (1.0 - smoothstep(0.58, 0.98, r));
        float heatwaves = wave1 * waveMask * 0.42;

        vec3 col = mix(vec3(1.0, 0.38, 0.05), vec3(1.0, 0.85, 0.35), exp(-r * 2.4));
        col += vec3(1.0, 0.52, 0.14) * heatwaves;

        float alpha = clamp(corona + rayGlow + heatwaves, 0.0, 1.0) * (1.0 - smoothstep(0.82, 1.0, r));
        gl_FragColor = vec4(col, alpha * 0.85);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });

  const heatwavePlane = new THREE.Mesh(
    new THREE.PlaneGeometry(SUN_RADIUS * 6.4, SUN_RADIUS * 6.4),
    heatwaveCoronaMat
  );
  sunGroup.add(heatwavePlane);

  // 4d. 3D Magnetic Solar Prominence Loops
  const prominenceMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec2 vUv;
      uniform float uTime;
      void main() {
        float archFade = sin(vUv.x * 3.14159);
        float pulse = 0.55 + 0.45 * sin(vUv.x * 16.0 - uTime * 5.0);
        vec3 col = mix(vec3(1.0, 0.3, 0.04), vec3(1.25, 0.88, 0.35), pulse);
        gl_FragColor = vec4(col, archFade * pulse * 0.78);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });

  for (let i = 0; i < 4; i++) {
    const phi = (i / 4) * Math.PI * 2 + 0.4;
    const lat = (i % 2 === 0 ? 1 : -1) * (0.28 + i * 0.12);
    const pStart = new THREE.Vector3().setFromSphericalCoords(SUN_RADIUS * 0.96, Math.PI / 2 - lat, phi);
    const pMid = new THREE.Vector3().setFromSphericalCoords(SUN_RADIUS * 1.44, Math.PI / 2 - lat - 0.18, phi + 0.22);
    const pEnd = new THREE.Vector3().setFromSphericalCoords(SUN_RADIUS * 0.96, Math.PI / 2 - lat, phi + 0.44);
    const curve = new THREE.QuadraticBezierCurve3(pStart, pMid, pEnd);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.11, 8, false), prominenceMat);
    sunGroup.add(tube);
  }

  // =========================================================================
  // 5. PROCEDURAL PLANET TEXTURE GENERATOR (Zero external texture latency)
  // =========================================================================
  function createPlanetTexture(primaryHex, secondaryHex, style = 'banded') {
    const w = 512;
    const h = 256;
    const texCanvas = document.createElement('canvas');
    texCanvas.width = w;
    texCanvas.height = h;
    const c = texCanvas.getContext('2d');

    const grad = c.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, secondaryHex);
    grad.addColorStop(0.5, primaryHex);
    grad.addColorStop(1, secondaryHex);
    c.fillStyle = grad;
    c.fillRect(0, 0, w, h);

    if (style === 'banded') {
      for (let y = 0; y < h; y += 3) {
        const wave = Math.sin(y * 0.11) * 0.5 + 0.5;
        c.fillStyle = wave > 0.5 ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.18)';
        c.fillRect(0, y, w, 2 + Math.random() * 4);
      }
      // Subtle storm ovals
      for (let s = 0; s < 5; s++) {
        c.beginPath();
        c.ellipse(Math.random() * w, 45 + Math.random() * (h - 90), 18 + Math.random() * 24, 7 + Math.random() * 8, 0, 0, Math.PI * 2);
        c.fillStyle = 'rgba(255,255,255,0.16)';
        c.fill();
      }
    } else if (style === 'terrestrial') {
      for (let k = 0; k < 42; k++) {
        c.beginPath();
        c.arc(Math.random() * w, Math.random() * h, 10 + Math.random() * 34, 0, Math.PI * 2);
        c.fillStyle = k % 2 === 0 ? 'rgba(255,255,255,0.15)' : 'rgba(0,12,24,0.22)';
        c.fill();
      }
      // Cloud wisps
      c.fillStyle = 'rgba(255,255,255,0.14)';
      for (let k = 0; k < 18; k++) {
        c.fillRect(Math.random() * w, Math.random() * h, 45 + Math.random() * 80, 4);
      }
    } else if (style === 'volcanic') {
      c.fillStyle = 'rgba(10,4,2,0.55)';
      c.fillRect(0, 0, w, h);
      for (let k = 0; k < 35; k++) {
        c.beginPath();
        c.moveTo(Math.random() * w, Math.random() * h);
        c.bezierCurveTo(Math.random() * w, Math.random() * h, Math.random() * w, Math.random() * h, Math.random() * w, Math.random() * h);
        c.strokeStyle = primaryHex;
        c.lineWidth = 1.5 + Math.random() * 2.5;
        c.stroke();
      }
    } else {
      // Tech / Crystalline facets
      for (let k = 0; k < 55; k++) {
        c.fillStyle = k % 2 === 0 ? 'rgba(255,255,255,0.11)' : 'rgba(0,0,0,0.22)';
        c.fillRect(Math.random() * w, Math.random() * h, 20 + Math.random() * 60, 2 + Math.random() * 14);
      }
    }

    const texture = new THREE.CanvasTexture(texCanvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = THREE.RepeatWrapping;
    return texture;
  }

  function createAtmosphereMesh(radius, colorHex) {
    const atmoMat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(colorHex) }
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          float rim = pow(1.0 - max(dot(vNormal, vViewDir), 0.0), 3.0);
          gl_FragColor = vec4(uColor, rim * 0.72);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.FrontSide
    });
    return new THREE.Mesh(new THREE.SphereGeometry(radius * 1.18, 32, 32), atmoMat);
  }

  // =========================================================================
  // 6. ALL GITHUB PROJECTS AS 3D PLANETS ON RANDOMIZED 3D ORBITS
  // =========================================================================
  const PLANET_SPECS = [
    {
      id: 'p1', name: 'NIRDHVANI', orbit: 'PROJECT 01 // AUDIO DSP',
      category: 'Throat-Mic ANC & TinyML', radius: 13.5, size: 1.45, speed: 0.42,
      color: '#f59e0b', color2: '#7c2d12', style: 'volcanic',
      tiltX: 0.16, tiltZ: -0.14, direction: 1
    },
    {
      id: 'p2', name: 'VARUNA-SDS', orbit: 'PROJECT 02 // SUBSEA SONAR',
      category: 'STM32 10-100kHz Chirp Sonar', radius: 18.0, size: 1.65, speed: 0.35,
      color: '#00f0ff', color2: '#0369a1', style: 'terrestrial',
      tiltX: -0.24, tiltZ: 0.18, direction: -1, ring: true, ringColor: '#00f0ff'
    },
    {
      id: 'p3', name: 'SkyGuard AI', orbit: 'PROJECT 03 // IOT & ML',
      category: 'Weather Sensor Anomaly Engine', radius: 22.8, size: 1.85, speed: 0.29,
      color: '#10b981', color2: '#064e3b', style: 'terrestrial',
      tiltX: 0.29, tiltZ: 0.21, direction: 1, moon: true
    },
    {
      id: 'p4', name: 'ZOG-AI (RadZero)', orbit: 'PROJECT 04 // SPACECRAFT AI',
      category: 'Radiation Fault-Tolerant Runtime', radius: 27.5, size: 1.9, speed: 0.24,
      color: '#fb7185', color2: '#4c0519', style: 'tech',
      tiltX: -0.36, tiltZ: -0.22, direction: -1, shieldRing: true
    },
    {
      id: 'p5', name: 'Eloqui', orbit: 'PROJECT 05 // OFFLINE AI',
      category: 'llama.cpp + Whisper + Piper FFI', radius: 32.5, size: 1.7, speed: 0.20,
      color: '#a855f7', color2: '#3b0764', style: 'tech',
      tiltX: 0.41, tiltZ: -0.15, direction: 1
    },
    {
      id: 'p6', name: 'Fauji Niwas', orbit: 'PROJECT 06 // DEFENSE PWA',
      category: '62+ Cantonments Encrypted Network', radius: 37.8, size: 2.05, speed: 0.17,
      color: '#ef4444', color2: '#7f1d1d', style: 'banded',
      tiltX: -0.19, tiltZ: 0.38, direction: -1, geodesicShield: true
    },
    {
      id: 'p7', name: 'ScrapMandi', orbit: 'PROJECT 07 // B2B EXCHANGE',
      category: 'Razorpay Escrow & Flutter App', radius: 43.5, size: 2.45, speed: 0.145,
      color: '#eab308', color2: '#713f12', style: 'banded',
      tiltX: 0.26, tiltZ: -0.31, direction: 1, saturnRings: true
    },
    {
      id: 'p8', name: 'Dharma Daily', orbit: 'PROJECT 08 // OFFLINE MOBILE',
      category: '455-Day Drik Panchang & Scriptures', radius: 49.0, size: 1.75, speed: 0.125,
      color: '#3b82f6', color2: '#1e3a8a', style: 'terrestrial',
      tiltX: -0.44, tiltZ: 0.12, direction: -1
    },
    {
      id: 'p9', name: 'CampusMate AI', orbit: 'PROJECT 09 // UAGENTS TWIN',
      category: 'Fetch.ai ACP 0.3.0 Student Twin', radius: 54.2, size: 1.65, speed: 0.11,
      color: '#38bdf8', color2: '#312e81', style: 'tech',
      tiltX: 0.34, tiltZ: 0.33, direction: 1, moon: true
    },
    {
      id: 'p10', name: 'GEI Portal', orbit: 'PROJECT 10 // CAMPUS PWA',
      category: '21-Club Resource & Event System', radius: 59.5, size: 1.6, speed: 0.095,
      color: '#22d3ee', color2: '#164e63', style: 'tech',
      tiltX: -0.28, tiltZ: -0.39, direction: -1
    },
    {
      id: 'p11', name: 'Scriptus PR', orbit: 'PROJECT 11 // NEXT.JS WEB',
      category: 'GCET PR Club Cloudflare Site', radius: 64.8, size: 1.5, speed: 0.085,
      color: '#fb923c', color2: '#7c2d12', style: 'banded',
      tiltX: 0.48, tiltZ: -0.21, direction: 1
    },
    {
      id: 'p12', name: 'Agastya Battery', orbit: 'PROJECT 12 // ENERGY HARVEST',
      category: 'Earthen Non-Lithium Primary Cell', radius: 70.0, size: 1.65, speed: 0.075,
      color: '#d97706', color2: '#451a03', style: 'terrestrial',
      tiltX: -0.15, tiltZ: 0.46, direction: -1
    },
    {
      id: 'p13', name: 'Arghatta IoT', orbit: 'PROJECT 13 // HYDROKINETIC',
      category: 'Water Wheel + Piṅgala (7,4) FEC', radius: 75.2, size: 1.6, speed: 0.066,
      color: '#2dd4bf', color2: '#134e4a', style: 'terrestrial',
      tiltX: 0.37, tiltZ: 0.27, direction: 1
    },
    {
      id: 'p14', name: 'Pancha-Mahabhuta', orbit: 'PROJECT 14 // BIO-SOLAR',
      category: 'MFC + PV Supercap Microgrid', radius: 80.5, size: 1.75, speed: 0.058,
      color: '#4ade80', color2: '#14532d', style: 'banded',
      tiltX: -0.49, tiltZ: -0.18, direction: -1
    },
    {
      id: 'p15', name: 'Surya Siddhanta', orbit: 'PROJECT 15 // SOLAR TRACKER',
      category: 'Sensorless Dual-Axis PV Tracker', radius: 85.8, size: 1.7, speed: 0.052,
      color: '#fbbf24', color2: '#92400e', style: 'banded',
      tiltX: 0.21, tiltZ: -0.44, direction: 1, ring: true, ringColor: '#fbbf24'
    },
    {
      id: 'p16', name: 'Vedic Spire', orbit: 'PROJECT 16 // HIGH VOLTAGE',
      category: 'Impulse Surge & Earth Grids', radius: 91.2, size: 1.55, speed: 0.046,
      color: '#f43f5e', color2: '#4c0519', style: 'volcanic',
      tiltX: -0.33, tiltZ: 0.36, direction: -1
    },
    {
      id: 'p17', name: 'FrostCapsule', orbit: 'PROJECT 17 // AUDIO & AGSL SHADERS',
      category: 'Android Sound Analytics & Shaders', radius: 95.8, size: 1.5, speed: 0.043,
      color: '#ff5e7e', color2: '#4c0519', style: 'ice',
      tiltX: 0.28, tiltZ: -0.34, direction: 1, ring: true, ringColor: '#ff5e7e'
    },
    {
      id: 'satellite', name: 'Contact Me', orbit: 'RELAY // CONTACT & LINKS',
      category: 'Email, WhatsApp, GitHub & LinkedIn', radius: 101.2, size: 1.25, speed: 0.040,
      color: '#ffffff', color2: '#38bdf8', style: 'tech',
      tiltX: 0.52, tiltZ: 0.24, direction: 1, isSatellite: true
    }
  ];

  const clickableMeshes = [sunMesh, sunHitMesh, sunPortraitMesh];
  const planets = [];

  function build3DPlanet(spec) {
    // Randomize 3D plane yaw & initial orbital angle so movements span all directions in 3D space
    const yaw = Math.random() * Math.PI * 2;
    const tiltJitterX = spec.tiltX + (Math.random() - 0.5) * 0.16;
    const tiltJitterZ = spec.tiltZ + (Math.random() - 0.5) * 0.16;
    const eccentricity = 0.04 + Math.random() * 0.10;
    const semiMajor = spec.radius;
    const semiMinor = semiMajor * Math.sqrt(1 - eccentricity * eccentricity);

    const orbitGroup = new THREE.Group();
    orbitGroup.rotation.set(tiltJitterX, yaw, tiltJitterZ);
    scene.add(orbitGroup);

    // Subtle 3D elliptical orbit path
    const orbitPts = [];
    const segs = 128;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      orbitPts.push(new THREE.Vector3(Math.cos(a) * semiMajor, 0, Math.sin(a) * semiMinor));
    }
    const orbitGeo = new THREE.BufferGeometry().setFromPoints(orbitPts);
    const orbitMat = new THREE.LineBasicMaterial({
      color: spec.isSatellite ? 0x38bdf8 : new THREE.Color(spec.color),
      transparent: true,
      opacity: 0.16
    });
    const orbitLine = new THREE.LineLoop(orbitGeo, orbitMat);
    orbitGroup.add(orbitLine);

    // Planet Container (moves along elliptical 3D path)
    const bodyContainer = new THREE.Group();
    orbitGroup.add(bodyContainer);

    let mainMesh;
    let moonGroup = null;
    let shieldMesh = null;
    let strobeMesh = null;

    if (spec.isSatellite) {
      // 3D Subspace Comms Satellite
      const bus = new THREE.Mesh(
        new THREE.BoxGeometry(1.4, 1.0, 1.4),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.25 })
      );
      bodyContainer.add(bus);

      const wingMat = new THREE.MeshStandardMaterial({
        color: 0x0284c7,
        emissive: 0x0369a1,
        emissiveIntensity: 0.55,
        metalness: 0.7,
        roughness: 0.2
      });
      const wingL = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.08, 1.1), wingMat);
      wingL.position.x = -2.4;
      const wingR = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.08, 1.1), wingMat);
      wingR.position.x = 2.4;
      bodyContainer.add(wingL, wingR);

      const dish = new THREE.Mesh(
        new THREE.ConeGeometry(0.75, 0.5, 16, 1, true),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.8, roughness: 0.2, side: THREE.DoubleSide })
      );
      dish.position.y = 0.75;
      dish.rotation.x = Math.PI;
      bodyContainer.add(dish);

      strobeMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0xef4444 })
      );
      strobeMesh.position.y = 1.15;
      bodyContainer.add(strobeMesh);

      mainMesh = bus;
    } else {
      const tex = createPlanetTexture(spec.color, spec.color2, spec.style);
      const planetMat = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: spec.style === 'tech' ? 0.35 : 0.68,
        metalness: spec.style === 'tech' ? 0.35 : 0.1,
        emissive: new THREE.Color(spec.color),
        emissiveIntensity: 0.14
      });
      mainMesh = new THREE.Mesh(new THREE.SphereGeometry(spec.size, 36, 36), planetMat);
      mainMesh.rotation.z = (Math.random() - 0.5) * 0.45;
      bodyContainer.add(mainMesh);

      // Atmospheric Fresnel Rim Glow
      bodyContainer.add(createAtmosphereMesh(spec.size, spec.color));

      if (spec.saturnRings) {
        const ringGeo = new THREE.RingGeometry(spec.size * 1.4, spec.size * 2.35, 64);
        const ringMat = new THREE.MeshBasicMaterial({
          color: 0xfacc15,
          transparent: true,
          opacity: 0.58,
          side: THREE.DoubleSide
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI / 2.4;
        ringMesh.rotation.y = 0.25;
        bodyContainer.add(ringMesh);
      }

      if (spec.ring) {
        const rGeo = new THREE.TorusGeometry(spec.size * 1.55, 0.055, 12, 64);
        const rMat = new THREE.MeshBasicMaterial({
          color: new THREE.Color(spec.ringColor || spec.color),
          transparent: true,
          opacity: 0.65
        });
        const rMesh = new THREE.Mesh(rGeo, rMat);
        rMesh.rotation.x = Math.PI / 2.1;
        bodyContainer.add(rMesh);
      }

      if (spec.geodesicShield || spec.shieldRing) {
        shieldMesh = new THREE.Mesh(
          new THREE.IcosahedronGeometry(spec.size * 1.42, 1),
          new THREE.MeshBasicMaterial({
            color: new THREE.Color(spec.color),
            wireframe: true,
            transparent: true,
            opacity: 0.34
          })
        );
        bodyContainer.add(shieldMesh);
      }

      if (spec.moon) {
        moonGroup = new THREE.Group();
        const moonMesh = new THREE.Mesh(
          new THREE.SphereGeometry(spec.size * 0.26, 16, 16),
          new THREE.MeshStandardMaterial({ color: 0x99f6e4, emissive: 0x14b8a6, emissiveIntensity: 0.3 })
        );
        moonMesh.position.x = spec.size * 2.05;
        moonGroup.add(moonMesh);
        moonGroup.rotation.z = (Math.random() - 0.5) * 0.6;
        bodyContainer.add(moonGroup);
      }
    }

    // Invisible raycast hit-sphere sized cleanly around planet
    const hitMesh = new THREE.Mesh(
      new THREE.SphereGeometry(Math.max(spec.size * 1.48, 2.2), 16, 16),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false })
    );
    const metaData = {
      id: spec.id,
      name: spec.name,
      orbit: spec.orbit,
      category: spec.category
    };
    hitMesh.userData = metaData;
    mainMesh.userData = metaData;
    bodyContainer.add(hitMesh);
    clickableMeshes.push(mainMesh, hitMesh);

    // Floating 3D-projected HTML Label (also clickable)
    let labelEl = null;
    if (labelsLayer) {
      labelEl = document.createElement('div');
      labelEl.className = 'planet-3d-label';
      labelEl.setAttribute('role', 'button');
      labelEl.setAttribute('tabindex', '0');
      labelEl.setAttribute('title', `Open ${spec.name}`);
      labelEl.innerHTML = `<span class="planet-dot" style="background:${spec.color};box-shadow:0 0 8px ${spec.color};"></span><span>${spec.name}</span>`;
      labelEl.addEventListener('pointerenter', () => {
        hoveredId = spec.id;
      });
      labelEl.addEventListener('pointerleave', () => {
        if (hoveredId === spec.id) hoveredId = null;
      });
      labelEl.addEventListener('click', (e) => {
        e.stopPropagation();
        if (typeof window.openTelemetryDossier === 'function') {
          window.openTelemetryDossier(spec.id);
        }
      });
      labelsLayer.appendChild(labelEl);
    }

    const direction = Math.random() > 0.45 ? 1 : -1;
    const speedJitter = spec.speed * (0.88 + Math.random() * 0.28);

    return {
      spec,
      orbitGroup,
      orbitMat,
      bodyContainer,
      mainMesh,
      hitMesh,
      moonGroup,
      shieldMesh,
      strobeMesh,
      labelEl,
      semiMajor,
      semiMinor,
      angle: Math.random() * Math.PI * 2,
      direction,
      speed: speedJitter,
      spinSpeed: (0.35 + Math.random() * 0.65) * (Math.random() > 0.5 ? 1 : -1)
    };
  }

  // Sun HTML label (also clickable)
  let sunLabelEl = null;
  if (labelsLayer) {
    sunLabelEl = document.createElement('div');
    sunLabelEl.className = 'planet-3d-label sun-label';
    sunLabelEl.setAttribute('role', 'button');
    sunLabelEl.setAttribute('tabindex', '0');
    sunLabelEl.setAttribute('title', 'About Aman Kumar Singh');
    sunLabelEl.innerHTML = `<span class="planet-dot" style="background:#fbbf24;box-shadow:0 0 10px #fbbf24;"></span><span>AMAN KUMAR SINGH</span>`;
    sunLabelEl.addEventListener('pointerenter', () => {
      hoveredId = 'sun';
    });
    sunLabelEl.addEventListener('pointerleave', () => {
      if (hoveredId === 'sun') hoveredId = null;
    });
    sunLabelEl.addEventListener('click', (e) => {
      e.stopPropagation();
      if (typeof window.openTelemetryDossier === 'function') {
        window.openTelemetryDossier('sun');
      }
    });
    labelsLayer.appendChild(sunLabelEl);
  }

  for (const spec of PLANET_SPECS) {
    planets.push(build3DPlanet(spec));
  }

  // =========================================================================
  // 7. RAYCASTING, HOVER TOOLTIP & CLICK-TO-OPEN DOSSIER
  // =========================================================================
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2(-99, -99);
  let hoveredId = null;
  let downPos = { x: 0, y: 0 };

  function updatePointer(e) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function pickPlanetAt(e) {
    const localPos = updatePointer(e);
    camera.updateMatrixWorld();
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(clickableMeshes, false);
    return { localPos, hit: hits.length > 0 ? hits[0].object.userData : null };
  }

  function triggerOpenDossier(id) {
    if (!id || typeof window.openTelemetryDossier !== 'function') return;
    // Defer past the current pointer/OrbitControls event frame so showModal()
    // never marks #cosmos-canvas inert before OrbitControls finishes pointerup.
    setTimeout(() => {
      window.openTelemetryDossier(id);
    }, 0);
  }

  renderer.domElement.addEventListener('pointerdown', (e) => {
    downPos = { x: e.clientX, y: e.clientY };
  });

  renderer.domElement.addEventListener('pointermove', (e) => {
    if (!document.body.classList.contains('mode-cosmos')) return;
    const { localPos, hit } = pickPlanetAt(e);

    if (hit) {
      hoveredId = hit.id;
      renderer.domElement.style.cursor = 'pointer';
      if (tooltip && tooltipOrbit && tooltipName && tooltipCat) {
        tooltipOrbit.textContent = hit.orbit;
        tooltipName.textContent = hit.name;
        tooltipCat.textContent = hit.category;
        tooltip.style.left = `${localPos.x}px`;
        tooltip.style.top = `${localPos.y}px`;
        tooltip.classList.add('visible');
      }
    } else {
      hoveredId = null;
      renderer.domElement.style.cursor = 'grab';
      if (tooltip) tooltip.classList.remove('visible');
    }
  });

  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!document.body.classList.contains('mode-cosmos')) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const distMoved = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
    if (distMoved > 12) return;

    const { hit } = pickPlanetAt(e);
    if (hit) {
      triggerOpenDossier(hit.id);
    }
  });

  // Pause OrbitControls while dossier modal is open and restore cleanly on close
  window.addEventListener('cosmos:dossier', (e) => {
    const isOpen = Boolean(e.detail && e.detail.open);
    controls.enabled = !isOpen;
    if (!isOpen) {
      hoveredId = null;
      if (tooltip) tooltip.classList.remove('visible');
      renderer.domElement.style.cursor = 'grab';
    }
  });

  // =========================================================================
  // 8. HUD CONTROLS INTEGRATION (Pause, Speed, Zoom, Reset, Mode Events)
  // =========================================================================
  let isPaused = false;
  let speedMultiplier = 1.0;
  let simTime = 0;
  let cameraTransition = null;

  const playBtn = document.getElementById('orbit-play-btn');
  const playIcon = document.getElementById('orbit-play-icon');
  const speedBtns = document.querySelectorAll('.speed-btn');
  const zoomInBtn = document.getElementById('zoom-in-btn');
  const zoomOutBtn = document.getElementById('zoom-out-btn');
  const zoomResetBtn = document.getElementById('zoom-reset-btn');

  function updateTelemetryHUD() {
    if (!telemetryText) return;
    const dist = camera.position.distanceTo(controls.target);
    const zoomPct = Math.round((128 / Math.max(dist, 16)) * 100);
    const statusStr = isPaused ? 'PAUSED' : '3D ACTIVE';
    telemetryText.textContent = `SPEED: ${speedMultiplier.toFixed(1)}x // ZOOM: ${zoomPct}% // ${statusStr}`;
  }

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      isPaused = !isPaused;
      if (playIcon) playIcon.textContent = isPaused ? '▶' : '⏸';
      updateTelemetryHUD();
    });
  }

  speedBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      speedBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      speedMultiplier = parseFloat(btn.dataset.speed || '1');
      updateTelemetryHUD();
    });
  });

  function dollyCamera(factor) {
    const offset = camera.position.clone().sub(controls.target);
    const newLen = THREE.MathUtils.clamp(offset.length() * factor, controls.minDistance, controls.maxDistance);
    offset.setLength(newLen);
    camera.position.copy(controls.target).add(offset);
    updateTelemetryHUD();
  }

  if (zoomInBtn) zoomInBtn.addEventListener('click', () => dollyCamera(0.78));
  if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => dollyCamera(1.25));
  if (zoomResetBtn) {
    zoomResetBtn.addEventListener('click', () => {
      cameraTransition = {
        pos: DEFAULT_CAM_POS.clone(),
        target: DEFAULT_TARGET.clone()
      };
    });
  }

  controls.addEventListener('change', updateTelemetryHUD);
  controls.addEventListener('start', () => {
    cameraTransition = null;
  });

  // =========================================================================
  // 9. RESIZE & ANIMATION LOOP
  // =========================================================================
  function handleResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    bloomPass.setSize(w, h);
    deepStars.mat.uniforms.uPixelRatio.value = renderer.getPixelRatio();
    stardustField.mat.uniforms.uPixelRatio.value = renderer.getPixelRatio();
  }

  window.addEventListener('resize', handleResize, { passive: true });
  window.addEventListener('cosmos:mode', (e) => {
    if (e.detail && e.detail.mode === 'cosmos') {
      handleResize();
    }
  });

  const clock = new THREE.Clock();
  const projVec = new THREE.Vector3();

  function projectLabel(worldPos, el, isHovered) {
    if (!el) return;
    projVec.copy(worldPos).project(camera);
    if (projVec.z > 1 || projVec.z < -1) {
      el.style.opacity = '0';
      return;
    }
    const x = (projVec.x * 0.5 + 0.5) * window.innerWidth;
    const y = (-projVec.y * 0.5 + 0.5) * window.innerHeight;
    const dist = camera.position.distanceTo(worldPos);
    const fade = THREE.MathUtils.clamp(1.25 - dist / 240, 0.35, 1);

    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, 14px)`;
    el.style.opacity = isHovered ? '1' : String(fade.toFixed(2));
    el.style.zIndex = String(isHovered ? 999 : Math.max(1, Math.round(500 - dist)));
    el.classList.toggle('is-hovered', Boolean(isHovered));
  }

  function animate() {
    requestAnimationFrame(animate);
    if (!document.body.classList.contains('mode-cosmos')) return;

    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.getElapsedTime();

    if (!isPaused) {
      simTime += dt * speedMultiplier;
      stardustField.stardust.rotation.y += dt * 0.012 * speedMultiplier;
      dustBelt.rotation.y -= dt * 0.018 * speedMultiplier;
    }

    // Update Sun Shaders & Heatwaves
    sunPhotosphereMat.uniforms.uTime.value = elapsed;
    heatwaveShellMat.uniforms.uTime.value = elapsed;
    heatwaveCoronaMat.uniforms.uTime.value = elapsed;
    prominenceMat.uniforms.uTime.value = elapsed;
    deepStars.mat.uniforms.uTime.value = elapsed;
    stardustField.mat.uniforms.uTime.value = elapsed;

    // Billboard solar heatwaves, corona & Sun portrait toward camera
    heatwavePlane.quaternion.copy(camera.quaternion);
    sunPortraitGroup.quaternion.copy(camera.quaternion);
    sunMesh.rotation.y += dt * 0.06;

    // Update Planets (Random 3D directions, inclinations, self-spin & labels)
    const worldPos = new THREE.Vector3();
    for (const p of planets) {
      if (!isPaused) {
        p.angle += p.speed * p.direction * dt * speedMultiplier;
        p.mainMesh.rotation.y += p.spinSpeed * dt * speedMultiplier;
        if (p.moonGroup) p.moonGroup.rotation.y += 1.4 * dt * speedMultiplier;
        if (p.shieldMesh) {
          p.shieldMesh.rotation.y -= 0.45 * dt * speedMultiplier;
          p.shieldMesh.rotation.x += 0.25 * dt * speedMultiplier;
        }
      }

      if (p.strobeMesh) {
        p.strobeMesh.visible = Math.sin(elapsed * 6.0) > 0;
      }

      p.bodyContainer.position.set(
        Math.cos(p.angle) * p.semiMajor,
        Math.sin(p.angle * 2.0) * 0.65,
        Math.sin(p.angle) * p.semiMinor
      );

      const isHovered = hoveredId === p.spec.id;
      p.orbitMat.opacity = isHovered ? 0.72 : 0.16;
      const targetScale = isHovered ? 1.24 : 1.0;
      p.bodyContainer.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);

      p.bodyContainer.getWorldPosition(worldPos);
      worldPos.y -= p.spec.size * 1.15;
      projectLabel(worldPos, p.labelEl, isHovered);
    }

    // Sun label projection
    projectLabel(new THREE.Vector3(0, -SUN_RADIUS * 1.45, 0), sunLabelEl, hoveredId === 'sun');

    // Smooth Reset Camera Transition
    if (cameraTransition) {
      camera.position.lerp(cameraTransition.pos, 0.08);
      controls.target.lerp(cameraTransition.target, 0.08);
      if (camera.position.distanceTo(cameraTransition.pos) < 0.25) {
        cameraTransition = null;
      }
    }

    controls.update();
    composer.render();
  }

  updateTelemetryHUD();
  animate();
}
