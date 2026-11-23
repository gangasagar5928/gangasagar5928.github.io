/**
 * COSMOS OS // TACTICAL ORBITAL HUD — JAVASCRIPT ENGINE
 * Portfolio of Aman Kumar Singh (@gangasagar5928)
 * Dual-interface interactive solar system & cyberpunk telemetry HUD
 */

(() => {
  'use strict';

  // =========================================================================
  // 1. CELESTIAL DOSSIER DATABASE (Missions & Orbiting Targets)
  // =========================================================================
  const CELESTIAL_DATA = {
    sun: {
      designation: 'CORE CELESTIAL BODY // CENTRAL STAR',
      title: 'Aman Kumar Singh (@gangasagar5928)',
      category: 'HARDWARE SECURITY & TACTICAL DSP LEAD',
      status: 'SYSTEM OPERATIONAL',
      visual: 'assets/projects/faujiniwas_logo.png', // Fallback or profile avatar
      visualType: 'contain',
      description: 'Electrical & Electronics Engineering student at Galgotias College of Engineering & Technology. Specializing in hardware-enforced fail-closed systems, anti-tamper cryptographic architectures (AES-256-GCM + RSA-OAEP), battlefield throat-acoustic noise cancellation (NIRDHVANI), and zero-RAM-cliff on-device AI inference pipelines. Founder of Fauji Niwas housing relocation infrastructure.',
      specs: [
        '2,150+ GitHub Commits',
        '217-Day Active Streak',
        'NCC Air Wing Flight Cadet ("AYE")',
        'B.Tech EEE @ Galgotias (AKTU)',
        'Founder: Fauji Niwas (9 Cantonments)',
        'Founder: ScrapMandi B2B'
      ],
      tags: ['C99 / C++', 'ESP32 FreeRTOS', 'Hardware Security', 'Fail-Closed Interlocks', 'TinyML', 'Flutter', 'Firebase'],
      repoUrl: 'https://github.com/gangasagar5928',
      liveUrl: 'about.html',
      liveText: 'Deep Dive About Me ↗'
    },
    p1: {
      designation: 'ORBIT 01 // INNER TACTICAL CORRIDOR',
      title: 'NIRDHVANI — Decoupled Throat-Acoustic ANC System',
      category: 'TACTICAL ACOUSTIC DSP & TINYML',
      status: 'HARDWARE PROTOTYPE TESTED',
      visual: 'assets/projects/nirdhvani_visual.jpg',
      visualType: 'cover',
      description: 'Engineered a throat-contact piezo transducer ANC system specifically for 120dB+ battlefield artillery noise. Features an NLMS adaptive filter executing on isolated ESP32 Core 1 paired with an on-chip TinyML neural network (8-in, 16-ReLU, 5-out) dynamically tuning filter step sizes to achieve zero divergence during transient muzzle blasts.',
      specs: [
        'BOM < ₹780 ($9.40)',
        '15+ Hour Battery Life',
        'Soft-Tanh Blast Limiter',
        'Geigel Double-Talk Detector',
        '120dB+ Noise Attenuation',
        'Zero Divergence Adaptation'
      ],
      tags: ['C / C++', 'ESP32 Dual-Core', 'FreeRTOS', 'TinyML', 'Adaptive DSP', 'NLMS Filter', 'ADC/DAC'],
      repoUrl: 'https://github.com/gangasagar5928/NIRDHVANI',
      liveUrl: null
    },
    p2: {
      designation: 'ORBIT 02 // SUBSEA HYDROACOUSTIC CORRIDOR',
      title: 'VARUNA-SDS — Software-Defined Sonar Payload',
      category: 'SUBSEA ACOUSTICS & AUV NAVIGATION',
      status: 'AUV INTEGRATION READY',
      visual: 'assets/projects/varuna_visual.jpg',
      visualType: 'cover',
      description: 'Software-defined hydroacoustic sonar payload engineered for Autonomous Underwater Vehicles (AUVs). Generates 10–100kHz Linear Frequency Modulated (LFM) chirp sweeps via DMA-driven DAC direct digital synthesis. Delivers 7.6 cm range resolution (50x resolution gain over fixed-frequency pingers) with real-time matched filtering.',
      specs: [
        '10–100kHz LFM Chirps',
        '7.6 cm Range Resolution',
        '50x Pinger Resolution Gain',
        'DMA-driven DAC Waveform',
        'Tukey / Hann Windowing',
        'UART Real-Time Telemetry'
      ],
      tags: ['STM32', 'ESP32', 'DMA / DAC', 'Signal Processing', 'Acoustic Physics', 'C++'],
      repoUrl: 'https://github.com/gangasagar5928/VARUNA-SDS',
      liveUrl: null
    },
    p3: {
      designation: 'ORBIT 03 // ATMOSPHERIC TELEMETRY CORRIDOR',
      title: 'SkyGuard AI — Weather Station Anomaly Engine',
      category: 'EDGE ML & ANOMALY DETECTION',
      status: 'PRODUCTION READY',
      visual: 'assets/projects/skyguard_logo.png',
      visualType: 'contain',
      description: 'Predictive maintenance and sensor failure anomaly detection engine for Automatic Weather Stations (AWS). Combines isolation forests, seasonal autoencoders, and statistical thresholding into a 5-in-1 hybrid pipeline synchronized with edge C99 firmware over low-overhead WebSockets.',
      specs: [
        '5-in-1 Hybrid ML Engine',
        'Edge C99 / ESP32 Core',
        'FastAPI WebSockets Streaming',
        'Predictive Sensor Diagnostics',
        'Sub-second Anomaly Alerts',
        'Low-bandwidth Edge Protocol'
      ],
      tags: ['Python 3.12', 'scikit-learn', 'ESP32 / C99', 'FastAPI', 'WebSockets', 'Predictive Maintenance'],
      repoUrl: 'https://github.com/Priyanshu9040/Skyguard-AI',
      liveUrl: null
    },
    p4: {
      designation: 'ORBIT 04 // NEURAL COGNITION CORRIDOR',
      title: 'Eloqui — 100% Offline AI Speaking Coach',
      category: 'ON-DEVICE AI & SPEECH PROCESSING',
      status: '100% OFFLINE ON ANDROID',
      visual: 'assets/projects/eloqui_logo.png',
      visualType: 'contain',
      description: 'Runs complete local generative LLM inference (llama.cpp), speech recognition (Whisper.cpp), and neural voice synthesis (Piper TTS) simultaneously on consumer Android hardware without cloud dependencies. Solved multi-model RAM cliffs using deterministic native C++ memory management.',
      specs: [
        'Peak RAM < 1.2GB Guaranteed',
        'Zero-RAM-Cliff Lifecycle',
        'llama.cpp + Whisper + Piper',
        'Native C++ FFI Bindings',
        '25 Passing Unit Tests',
        'IELTS / TOEFL Scoring Matrix'
      ],
      tags: ['Flutter / Dart', 'C++ Native FFI', 'llama.cpp GGUF', 'Whisper.cpp STT', 'Piper TTS', 'Android'],
      repoUrl: 'https://github.com/gangasagar5928/Eloqui',
      liveUrl: null
    },
    p5: {
      designation: 'ORBIT 05 // DEFENSE RELOCATION CORRIDOR',
      title: 'Fauji Niwas — Cantonment Relocation Network',
      category: 'ENCRYPTED MILITARY HOUSING PLATFORM',
      status: 'DEPLOYED & LIVE ON FIREBASE',
      visual: 'assets/projects/faujiniwas_logo.png',
      visualType: 'contain',
      description: 'Founder & Lead Architect. Secure, zero-brokerage relocation platform serving Indian Armed Forces personnel moving across 9 Cantonment zones throughout India. Engineered client-side hybrid cryptography (AES-256-GCM + RSA-OAEP) with zero-PII exposure on cloud backends, deployed on Firebase with granular security rules.',
      specs: [
        'AES-256-GCM + RSA-OAEP',
        '9 Cantonment Zones Across India',
        'Zero-PII Backend Exposure',
        'Firebase Hosting & Firestore',
        'RBAC Security Rules',
        'Zero Civilian Broker Fees'
      ],
      tags: ['React 18', 'Vite', 'Tailwind CSS', 'Firebase Firestore', 'Firebase Hosting', 'Client Cryptography'],
      repoUrl: 'https://github.com/gangasagar5928/faujiniwas',
      liveUrl: 'https://faujiniwas.web.app',
      liveText: 'Launch faujiniwas.web.app ↗'
    },
    p6: {
      designation: 'ORBIT 06 // B2B COMMERCIAL CORRIDOR',
      title: 'ScrapMandi — B2B Industrial Scrap Marketplace',
      category: 'FINTECH & INDUSTRIAL LOGISTICS',
      status: 'DEPLOYED & LIVE ON FIREBASE',
      visual: 'assets/projects/faujiniwas_logo.png', // Fallback
      visualType: 'contain',
      description: 'Founder & Full-Stack Engineer. Enterprise B2B scrap exchange marketplace connecting verified industrial suppliers with certified scrap processors. Integrates server-side Razorpay webhook validation, signed escrow releases, and cross-platform Flutter Android client.',
      specs: [
        '7,000+ Lines / 39 Components',
        'Razorpay Escrow Webhook Verification',
        '10 Collections with Strict RBAC',
        '3-ABI Flutter Android APK',
        'Client-side Image Compression',
        '7 Regional Languages + A11y'
      ],
      tags: ['React 18', 'Vite', 'Firebase Functions', 'Razorpay API', 'Flutter Android', 'Tailwind CSS'],
      repoUrl: 'https://github.com/gangasagar5928/ScrapMandi',
      liveUrl: 'https://scrapmandi.web.app',
      liveText: 'Launch scrapmandi.web.app ↗'
    },
    p7: {
      designation: 'ORBIT 07 // CELESTIAL EPHEMERIS CORRIDOR',
      title: 'Dharma Daily — Offline Astronomical Panchang',
      category: 'ASTRONOMICAL MATH & OFFLINE MOBILE',
      status: '100% OFFLINE ON ANDROID',
      visual: 'assets/projects/dharma_daily_logo.png',
      visualType: 'contain',
      description: 'High-precision offline Android application computing real-time Vedic astronomical coordinates (Tithi, Nakshatra, Yoga, Karana, Rahu Kaal) using mathematical trigonometric algorithms. Contains complete verified 360KB+ corpus of ancient texts without network queries.',
      specs: [
        '100% Offline Mobile Engine',
        '360KB+ Verified JSON Corpus',
        'Pure Astronomical Trigonometry',
        '700 Bhagavad Gita Verses',
        '4 Vedas & Yoga Sutras',
        'Zero Cloud Telemetry'
      ],
      tags: ['Flutter / Dart', 'Astronomical Algorithms', 'JSON Architecture', 'Android', 'Offline First'],
      repoUrl: 'https://github.com/gangasagar5928/Dharma-Daily',
      liveUrl: null
    },
    satellite: {
      designation: 'TELEMETRY BEACON // SUBSPACE RELAY',
      title: 'Subspace Transceiver & Communications Relay',
      category: 'DIRECT CONTACT & TRANSMISSION FREQUENCIES',
      status: 'TRANSMISSION CHANNELS OPEN',
      visual: 'assets/projects/faujiniwas_logo.png',
      visualType: 'contain',
      description: 'High-gain communications satellite maintaining continuous hailing frequencies. Connect directly for hardware security research, tactical defense engineering partnerships, and mission-critical consulting.',
      specs: [
        'Email: singhamankumar.5928@gmail.com',
        'WhatsApp: Contact on WhatsApp',
        'GitHub: github.com/gangasagar5928',
        'LinkedIn: linkedin.com/in/gangasagar5928',
        'Location: Greater Noida, UP 201310',
        'Status: Active & Available'
      ],
      tags: ['Direct Email', 'WhatsApp Instant', 'GitHub Repos', 'LinkedIn Profile', 'Subspace Beam'],
      repoUrl: 'https://github.com/gangasagar5928',
      liveUrl: 'mailto:singhamankumar.5928@gmail.com',
      liveText: 'Send Direct Email ↗'
    }
  };

  // =========================================================================
  // 2. SYNTHESIZED WEB AUDIO API FX ENGINE (No external MP3s needed)
  // =========================================================================
  class AudioEngine {
    constructor() {
      this.ctx = null;
      this.muted = localStorage.getItem('cosmos_audio_muted') === 'true';
      this.init();
    }

    init() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }

    ensureContext() {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    }

    toggleMute() {
      this.muted = !this.muted;
      localStorage.setItem('cosmos_audio_muted', this.muted);
      return this.muted;
    }

    playTone(freq, type = 'sine', duration = 0.08, gainVal = 0.08) {
      if (this.muted || !this.ctx) return;
      this.ensureContext();

      try {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

        gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start();
        osc.stop(this.ctx.currentTime + duration);
      } catch (e) {
        // Audio policy or inactive context
      }
    }

    playModeSwitch() {
      if (this.muted || !this.ctx) return;
      this.playTone(480, 'sine', 0.06, 0.06);
      setTimeout(() => this.playTone(720, 'sine', 0.08, 0.07), 60);
    }

    playInspect() {
      if (this.muted || !this.ctx) return;
      this.playTone(320, 'triangle', 0.12, 0.08);
      setTimeout(() => this.playTone(880, 'sine', 0.15, 0.07), 80);
    }

    playClick() {
      this.playTone(980, 'sine', 0.03, 0.04);
    }

    playSuccess() {
      if (this.muted || !this.ctx) return;
      this.playTone(523.25, 'sine', 0.08, 0.06);
      setTimeout(() => this.playTone(659.25, 'sine', 0.08, 0.06), 70);
      setTimeout(() => this.playTone(783.99, 'sine', 0.14, 0.07), 140);
    }
  }

  const audio = new AudioEngine();

  // =========================================================================
  // 3. AMBIENT STARFIELD CANVAS (Twinkling Depth Background)
  // =========================================================================
  const starfieldCanvas = document.getElementById('starfield-canvas');
  const starfieldCtx = starfieldCanvas ? starfieldCanvas.getContext('2d') : null;
  let stars = [];

  function initStarfield() {
    if (!starfieldCanvas || !starfieldCtx) return;
    const w = (starfieldCanvas.width = window.innerWidth);
    const h = (starfieldCanvas.height = window.innerHeight);

    const count = Math.min(Math.floor((w * h) / 7000), 220);
    stars = [];

    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        radius: Math.random() * 1.4 + 0.3,
        alpha: Math.random() * 0.7 + 0.2,
        twinkleSpeed: (Math.random() * 0.02 + 0.005) * (Math.random() > 0.5 ? 1 : -1),
        color: Math.random() > 0.8 ? '#38bdf8' : (Math.random() > 0.9 ? '#fbbf24' : '#ffffff')
      });
    }
  }

  function renderStarfield() {
    if (!starfieldCanvas || !starfieldCtx) return;
    const w = starfieldCanvas.width;
    const h = starfieldCanvas.height;

    starfieldCtx.clearRect(0, 0, w, h);

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.alpha += s.twinkleSpeed;
      if (s.alpha > 0.9 || s.alpha < 0.15) {
        s.twinkleSpeed = -s.twinkleSpeed;
      }

      starfieldCtx.beginPath();
      starfieldCtx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      starfieldCtx.fillStyle = s.color;
      starfieldCtx.globalAlpha = Math.max(0, Math.min(1, s.alpha));
      starfieldCtx.fill();
    }
    starfieldCtx.globalAlpha = 1.0;

    requestAnimationFrame(renderStarfield);
  }

  // =========================================================================
  // 4. INTERACTIVE COSMOS SOLAR SYSTEM CANVAS
  // =========================================================================
  const cosmosCanvas = document.getElementById('cosmos-canvas');
  const cosmosCtx = cosmosCanvas ? cosmosCanvas.getContext('2d') : null;
  const tooltip = document.getElementById('cosmos-tooltip');
  const tooltipOrbit = document.getElementById('tooltip-orbit');
  const tooltipName = document.getElementById('tooltip-name');
  const tooltipCat = document.getElementById('tooltip-cat');

  // Camera & Interaction State
  let cameraX = 0;
  let cameraY = 0;
  let targetCameraX = 0;
  let targetCameraY = 0;
  let zoom = 1.0;
  let targetZoom = 1.0;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let hoveredTarget = null;

  // Simulation Controls
  let isPaused = false;
  let speedMultiplier = 1.0;
  let globalTime = 0;

  // Celestial Bodies Model
  const PLANET_CONFIGS = [
    {
      id: 'p1',
      name: 'NIRDHVANI',
      orbit: 'ORBIT 01',
      category: 'Tactical Acoustic DSP',
      radius: 125,
      size: 13,
      speed: 0.022,
      angle: Math.random() * Math.PI * 2,
      color: '#f59e0b',
      glowColor: 'rgba(245, 158, 11, 0.45)',
      ring: false
    },
    {
      id: 'p2',
      name: 'VARUNA-SDS',
      orbit: 'ORBIT 02',
      category: 'Subsea Hydroacoustics',
      radius: 180,
      size: 15,
      speed: 0.017,
      angle: Math.random() * Math.PI * 2,
      color: '#00f0ff',
      glowColor: 'rgba(0, 240, 255, 0.45)',
      ring: true,
      ringColor: 'rgba(0, 240, 255, 0.25)'
    },
    {
      id: 'p3',
      name: 'SkyGuard AI',
      orbit: 'ORBIT 03',
      category: 'Weather Anomaly Engine',
      radius: 235,
      size: 18,
      speed: 0.013,
      angle: Math.random() * Math.PI * 2,
      color: '#10b981',
      glowColor: 'rgba(16, 185, 129, 0.45)',
      moon: true,
      moonRadius: 18,
      moonAngle: 0
    },
    {
      id: 'p4',
      name: 'Eloqui',
      orbit: 'ORBIT 04',
      category: 'Offline AI Speaking Coach',
      radius: 290,
      size: 16,
      speed: 0.010,
      angle: Math.random() * Math.PI * 2,
      color: '#a855f7',
      glowColor: 'rgba(168, 85, 247, 0.45)'
    },
    {
      id: 'p5',
      name: 'Fauji Niwas',
      orbit: 'ORBIT 05',
      category: 'Military Relocation Platform',
      radius: 350,
      size: 18,
      speed: 0.0075,
      angle: Math.random() * Math.PI * 2,
      color: '#ef4444',
      glowColor: 'rgba(239, 68, 68, 0.45)',
      shieldRing: true
    },
    {
      id: 'p6',
      name: 'ScrapMandi',
      orbit: 'ORBIT 06',
      category: 'B2B Scrap Marketplace',
      radius: 415,
      size: 22,
      speed: 0.0055,
      angle: Math.random() * Math.PI * 2,
      color: '#eab308',
      glowColor: 'rgba(234, 179, 8, 0.45)',
      saturnRings: true
    },
    {
      id: 'p7',
      name: 'Dharma Daily',
      orbit: 'ORBIT 07',
      category: 'Astronomical Panchang',
      radius: 475,
      size: 16,
      speed: 0.0040,
      angle: Math.random() * Math.PI * 2,
      color: '#3b82f6',
      glowColor: 'rgba(59, 130, 246, 0.45)'
    },
    {
      id: 'satellite',
      name: 'Subspace Relay',
      orbit: 'RELAY BEACON',
      category: 'Communications Transceiver',
      radius: 535,
      size: 9,
      speed: 0.0028,
      angle: Math.random() * Math.PI * 2,
      color: '#ffffff',
      glowColor: 'rgba(255, 255, 255, 0.6)',
      isSatellite: true
    }
  ];

  function resizeCosmosCanvas() {
    if (!cosmosCanvas || !cosmosCtx) return;
    cosmosCanvas.width = window.innerWidth;
    cosmosCanvas.height = window.innerHeight;
  }

  function renderCosmosSimulation() {
    if (!cosmosCanvas || !cosmosCtx) return;
    const w = cosmosCanvas.width;
    const h = cosmosCanvas.height;
    const cx = w / 2 + cameraX;
    const cy = h / 2 + cameraY;

    // Smooth camera lerp
    cameraX += (targetCameraX - cameraX) * 0.1;
    cameraY += (targetCameraY - cameraY) * 0.1;
    zoom += (targetZoom - zoom) * 0.1;

    cosmosCtx.clearRect(0, 0, w, h);
    cosmosCtx.save();

    // Apply Camera Transform
    cosmosCtx.translate(cx, cy);
    cosmosCtx.scale(zoom, zoom);

    // 1. Draw Orbit Lines
    for (const p of PLANET_CONFIGS) {
      const isHovered = hoveredTarget && hoveredTarget.id === p.id;
      cosmosCtx.beginPath();
      cosmosCtx.arc(0, 0, p.radius, 0, Math.PI * 2);
      cosmosCtx.strokeStyle = isHovered ? 'rgba(0, 240, 255, 0.7)' : 'rgba(56, 189, 248, 0.14)';
      cosmosCtx.lineWidth = isHovered ? 1.5 : 1;
      cosmosCtx.setLineDash(p.isSatellite ? [4, 6] : []);
      cosmosCtx.stroke();
      cosmosCtx.setLineDash([]);
    }

    // 2. Draw Central Star (Sun: Aman Kumar Singh)
    const sunPulse = Math.sin(globalTime * 0.03) * 3;
    const sunRadius = 34 + sunPulse;

    // Outer Solar Corona Flares
    const coronaGrad = cosmosCtx.createRadialGradient(0, 0, 10, 0, 0, sunRadius * 2.2);
    coronaGrad.addColorStop(0, 'rgba(251, 191, 36, 0.6)');
    coronaGrad.addColorStop(0.4, 'rgba(245, 158, 11, 0.25)');
    coronaGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
    cosmosCtx.beginPath();
    cosmosCtx.arc(0, 0, sunRadius * 2.2, 0, Math.PI * 2);
    cosmosCtx.fillStyle = coronaGrad;
    cosmosCtx.fill();

    // Solar Core
    const sunGrad = cosmosCtx.createRadialGradient(0, 0, 0, 0, 0, sunRadius);
    sunGrad.addColorStop(0, '#ffffff');
    sunGrad.addColorStop(0.3, '#fef08a');
    sunGrad.addColorStop(0.7, '#f59e0b');
    sunGrad.addColorStop(1, '#b45309');
    cosmosCtx.beginPath();
    cosmosCtx.arc(0, 0, sunRadius, 0, Math.PI * 2);
    cosmosCtx.fillStyle = sunGrad;
    cosmosCtx.shadowColor = '#f59e0b';
    cosmosCtx.shadowBlur = 24;
    cosmosCtx.fill();
    cosmosCtx.shadowBlur = 0;

    // Sun Label
    cosmosCtx.font = '600 11px "JetBrains Mono", monospace';
    cosmosCtx.fillStyle = '#fbbf24';
    cosmosCtx.textAlign = 'center';
    cosmosCtx.fillText('☀️ AMAN KUMAR SINGH', 0, sunRadius + 20);
    cosmosCtx.font = '500 9px "JetBrains Mono", monospace';
    cosmosCtx.fillStyle = '#94a3b8';
    cosmosCtx.fillText('CENTRAL STAR // BIO', 0, sunRadius + 32);

    // 3. Draw Orbiting Celestial Bodies
    for (const p of PLANET_CONFIGS) {
      if (!isPaused) {
        p.angle += p.speed * speedMultiplier;
      }

      const px = Math.cos(p.angle) * p.radius;
      const py = Math.sin(p.angle) * p.radius;
      p.currentX = px;
      p.currentY = py;

      const isHovered = hoveredTarget && hoveredTarget.id === p.id;
      const effectiveSize = isHovered ? p.size * 1.25 : p.size;

      // Glow Halo
      cosmosCtx.beginPath();
      cosmosCtx.arc(px, py, effectiveSize * 1.8, 0, Math.PI * 2);
      cosmosCtx.fillStyle = p.glowColor;
      cosmosCtx.fill();

      // Planet Sphere
      cosmosCtx.beginPath();
      cosmosCtx.arc(px, py, effectiveSize, 0, Math.PI * 2);
      cosmosCtx.fillStyle = p.color;
      cosmosCtx.shadowColor = p.color;
      cosmosCtx.shadowBlur = isHovered ? 18 : 10;
      cosmosCtx.fill();
      cosmosCtx.shadowBlur = 0;

      // Special Planetary Attributes
      if (p.saturnRings) {
        // ScrapMandi Saturn Rings
        cosmosCtx.beginPath();
        cosmosCtx.ellipse(px, py, effectiveSize * 2.3, effectiveSize * 0.75, -Math.PI / 6, 0, Math.PI * 2);
        cosmosCtx.strokeStyle = 'rgba(234, 179, 8, 0.65)';
        cosmosCtx.lineWidth = 3;
        cosmosCtx.stroke();
      }

      if (p.shieldRing) {
        // Fauji Niwas Defense Shield Ring
        cosmosCtx.beginPath();
        cosmosCtx.arc(px, py, effectiveSize * 1.6, 0, Math.PI * 2);
        cosmosCtx.strokeStyle = 'rgba(239, 68, 68, 0.4)';
        cosmosCtx.lineWidth = 1.5;
        cosmosCtx.setLineDash([3, 4]);
        cosmosCtx.stroke();
        cosmosCtx.setLineDash([]);
      }

      if (p.ring) {
        // VARUNA-SDS Sonar Concentric Rings
        cosmosCtx.beginPath();
        cosmosCtx.arc(px, py, effectiveSize * 1.6, 0, Math.PI * 2);
        cosmosCtx.strokeStyle = p.ringColor;
        cosmosCtx.lineWidth = 1.5;
        cosmosCtx.stroke();
      }

      if (p.moon) {
        // SkyGuard Orbiting Sensor Moon
        if (!isPaused) p.moonAngle += 0.05 * speedMultiplier;
        const mx = px + Math.cos(p.moonAngle) * p.moonRadius;
        const my = py + Math.sin(p.moonAngle) * p.moonRadius;
        cosmosCtx.beginPath();
        cosmosCtx.arc(mx, my, 3.5, 0, Math.PI * 2);
        cosmosCtx.fillStyle = '#6ee7b7';
        cosmosCtx.fill();
      }

      if (p.isSatellite) {
        // Subspace Relay Antenna Wings & Signal Strobe
        cosmosCtx.fillStyle = '#38bdf8';
        cosmosCtx.fillRect(px - 10, py - 1.5, 20, 3);
        const blink = Math.sin(globalTime * 0.1) > 0;
        if (blink) {
          cosmosCtx.beginPath();
          cosmosCtx.arc(px, py - 6, 2.5, 0, Math.PI * 2);
          cosmosCtx.fillStyle = '#ef4444';
          cosmosCtx.fill();
        }
      }

      // Planet Label
      cosmosCtx.font = '600 10px "JetBrains Mono", monospace';
      cosmosCtx.fillStyle = isHovered ? '#00f0ff' : '#f8fafc';
      cosmosCtx.textAlign = 'center';
      cosmosCtx.fillText(p.name, px, py + effectiveSize + 14);
    }

    cosmosCtx.restore();

    if (!isPaused) {
      globalTime++;
    }

    requestAnimationFrame(renderCosmosSimulation);
  }

  // =========================================================================
  // 5. HIT DETECTION, PANNING & ZOOMING FOR COSMOS CANVAS
  // =========================================================================
  function getCanvasMousePos(e) {
    const rect = cosmosCanvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  function getSimulationCoords(screenX, screenY) {
    const cx = cosmosCanvas.width / 2 + cameraX;
    const cy = cosmosCanvas.height / 2 + cameraY;
    return {
      x: (screenX - cx) / zoom,
      y: (screenY - cy) / zoom
    };
  }

  function findTargetAt(screenX, screenY) {
    const simPos = getSimulationCoords(screenX, screenY);

    // Check Sun first
    const distToSun = Math.hypot(simPos.x, simPos.y);
    if (distToSun <= 45) {
      return { id: 'sun', name: 'Aman Kumar Singh', orbit: 'CENTRAL STAR', category: 'Hardware Security & Tactical DSP' };
    }

    // Check Planets
    for (const p of PLANET_CONFIGS) {
      if (typeof p.currentX === 'number') {
        const dist = Math.hypot(simPos.x - p.currentX, simPos.y - p.currentY);
        if (dist <= p.size + 14) {
          return p;
        }
      }
    }
    return null;
  }

  if (cosmosCanvas) {
    cosmosCanvas.addEventListener('mousedown', (e) => {
      isDragging = true;
      dragStartX = e.clientX - cameraX;
      dragStartY = e.clientY - cameraY;
    });

    window.addEventListener('mousemove', (e) => {
      if (isDragging) {
        targetCameraX = e.clientX - dragStartX;
        targetCameraY = e.clientY - dragStartY;
        return;
      }

      if (!document.body.classList.contains('mode-cosmos')) return;

      const pos = getCanvasMousePos(e);
      const target = findTargetAt(pos.x, pos.y);

      if (target) {
        hoveredTarget = target;
        cosmosCanvas.style.cursor = 'pointer';
        if (tooltip && tooltipOrbit && tooltipName && tooltipCat) {
          tooltipOrbit.textContent = target.orbit || 'CELESTIAL BODY';
          tooltipName.textContent = target.name || 'UNKNOWN';
          tooltipCat.textContent = target.category || 'TELEMETRY';
          tooltip.style.left = `${pos.x}px`;
          tooltip.style.top = `${pos.y}px`;
          tooltip.classList.add('visible');
        }
      } else {
        hoveredTarget = null;
        cosmosCanvas.style.cursor = 'grab';
        if (tooltip) tooltip.classList.remove('visible');
      }
    });

    window.addEventListener('mouseup', () => {
      isDragging = false;
    });

    cosmosCanvas.addEventListener('click', (e) => {
      const pos = getCanvasMousePos(e);
      const target = findTargetAt(pos.x, pos.y);
      if (target) {
        openTelemetryDossier(target.id);
      }
    });

    cosmosCanvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.12 : -0.12;
      targetZoom = Math.max(0.4, Math.min(2.5, targetZoom + delta));
      updateTelemetryReadout();
    }, { passive: false });

    // Touch Support for Mobile
    let touchStartDist = 0;
    cosmosCanvas.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        isDragging = true;
        dragStartX = e.touches[0].clientX - cameraX;
        dragStartY = e.touches[0].clientY - cameraY;
      } else if (e.touches.length === 2) {
        isDragging = false;
        touchStartDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
      }
    }, { passive: true });

    cosmosCanvas.addEventListener('touchmove', (e) => {
      if (e.touches.length === 1 && isDragging) {
        targetCameraX = e.touches[0].clientX - dragStartX;
        targetCameraY = e.touches[0].clientY - dragStartY;
      } else if (e.touches.length === 2) {
        const currentDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        const diff = (currentDist - touchStartDist) * 0.005;
        targetZoom = Math.max(0.4, Math.min(2.5, targetZoom + diff));
        touchStartDist = currentDist;
        updateTelemetryReadout();
      }
    }, { passive: true });

    cosmosCanvas.addEventListener('touchend', (e) => {
      if (e.changedTouches.length === 1) {
        const pos = { x: e.changedTouches[0].clientX, y: e.changedTouches[0].clientY };
        const target = findTargetAt(pos.x, pos.y);
        if (target) {
          openTelemetryDossier(target.id);
        }
      }
      isDragging = false;
    });
  }

  // =========================================================================
  // 6. ORBITAL HUD CONTROLS (Pause, Speed, Zoom, Reset)
  // =========================================================================
  const playBtn = document.getElementById('orbit-play-btn');
  const playIcon = document.getElementById('orbit-play-icon');
  const speedBtns = document.querySelectorAll('.speed-btn');
  const zoomInBtn = document.getElementById('zoom-in-btn');
  const zoomOutBtn = document.getElementById('zoom-out-btn');
  const zoomResetBtn = document.getElementById('zoom-reset-btn');
  const telemetryText = document.getElementById('orbital-telemetry-text');

  function updateTelemetryReadout() {
    if (!telemetryText) return;
    const speedStr = `${speedMultiplier.toFixed(1)}x`;
    const zoomPct = `${Math.round(targetZoom * 100)}%`;
    const statusStr = isPaused ? 'PAUSED' : 'ACTIVE';
    telemetryText.textContent = `VELOCITY: ${speedStr} // ZOOM: ${zoomPct} // ORBITS: ${statusStr}`;
  }

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      isPaused = !isPaused;
      if (playIcon) playIcon.textContent = isPaused ? '▶' : '⏸';
      audio.playClick();
      updateTelemetryReadout();
    });
  }

  speedBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      speedBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      speedMultiplier = parseFloat(btn.dataset.speed || '1');
      audio.playClick();
      updateTelemetryReadout();
    });
  });

  if (zoomInBtn) {
    zoomInBtn.addEventListener('click', () => {
      targetZoom = Math.min(2.5, targetZoom + 0.25);
      audio.playClick();
      updateTelemetryReadout();
    });
  }

  if (zoomOutBtn) {
    zoomOutBtn.addEventListener('click', () => {
      targetZoom = Math.max(0.4, targetZoom - 0.25);
      audio.playClick();
      updateTelemetryReadout();
    });
  }

  if (zoomResetBtn) {
    zoomResetBtn.addEventListener('click', () => {
      targetCameraX = 0;
      targetCameraY = 0;
      targetZoom = 1.0;
      audio.playClick();
      updateTelemetryReadout();
    });
  }

  // Quick Jump Chips (Bottom Right Bar)
  const jumpChips = document.querySelectorAll('.jump-chip');
  jumpChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const targetId = chip.dataset.target;
      if (targetId) {
        openTelemetryDossier(targetId);
      }
    });
  });

  // =========================================================================
  // 7. VIEW MODE SWITCHER (Cosmos Mode vs Grid Mode & 'M' HotKey)
  // =========================================================================
  const btnModeCosmos = document.getElementById('btn-mode-cosmos');
  const btnModeGrid = document.getElementById('btn-mode-grid');
  const mobileBtnCosmos = document.getElementById('mobile-btn-cosmos');
  const mobileBtnGrid = document.getElementById('mobile-btn-grid');
  const heroLaunchCosmos = document.getElementById('hero-launch-cosmos');

  function setViewMode(mode) {
    if (mode === 'cosmos') {
      document.body.classList.remove('mode-grid');
      document.body.classList.add('mode-cosmos');

      if (btnModeCosmos) {
        btnModeCosmos.classList.add('active');
        btnModeCosmos.setAttribute('aria-checked', 'true');
      }
      if (btnModeGrid) {
        btnModeGrid.classList.remove('active');
        btnModeGrid.setAttribute('aria-checked', 'false');
      }
      if (mobileBtnCosmos) mobileBtnCosmos.classList.add('active');
      if (mobileBtnGrid) mobileBtnGrid.classList.remove('active');

      resizeCosmosCanvas();
      audio.playModeSwitch();
      localStorage.setItem('cosmos_view_mode', 'cosmos');
    } else {
      document.body.classList.remove('mode-cosmos');
      document.body.classList.add('mode-grid');

      if (btnModeGrid) {
        btnModeGrid.classList.add('active');
        btnModeGrid.setAttribute('aria-checked', 'true');
      }
      if (btnModeCosmos) {
        btnModeCosmos.classList.remove('active');
        btnModeCosmos.setAttribute('aria-checked', 'false');
      }
      if (mobileBtnGrid) mobileBtnGrid.classList.add('active');
      if (mobileBtnCosmos) mobileBtnCosmos.classList.remove('active');

      audio.playModeSwitch();
      localStorage.setItem('cosmos_view_mode', 'grid');
    }
  }

  if (btnModeCosmos) btnModeCosmos.addEventListener('click', () => setViewMode('cosmos'));
  if (btnModeGrid) btnModeGrid.addEventListener('click', () => setViewMode('grid'));
  if (mobileBtnCosmos) mobileBtnCosmos.addEventListener('click', () => { setViewMode('cosmos'); closeMobileNav(); });
  if (mobileBtnGrid) mobileBtnGrid.addEventListener('click', () => { setViewMode('grid'); closeMobileNav(); });
  if (heroLaunchCosmos) heroLaunchCosmos.addEventListener('click', () => setViewMode('cosmos'));

  // Global Keyboard HotKey 'M' to Toggle Mode
  window.addEventListener('keydown', (e) => {
    // Only toggle if not currently typing in a text field
    const activeEl = document.activeElement;
    const isInput = activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA' || activeEl.isContentEditable);
    if (!isInput && (e.key === 'm' || e.key === 'M')) {
      const isCurrentlyCosmos = document.body.classList.contains('mode-cosmos');
      setViewMode(isCurrentlyCosmos ? 'grid' : 'cosmos');
    }
  });

  // =========================================================================
  // 8. TELEMETRY DOSSIER DRAWER (Compliant with modern-web-guidance)
  // =========================================================================
  const drawer = document.getElementById('telemetry-drawer');
  const drawerOrbit = document.getElementById('drawer-orbit');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerImg = document.getElementById('drawer-img');
  const drawerVisualWrapper = document.getElementById('drawer-visual-wrapper');
  const drawerCat = document.getElementById('drawer-category');
  const drawerStatus = document.getElementById('drawer-status');
  const drawerDesc = document.getElementById('drawer-description');
  const drawerSpecs = document.getElementById('drawer-specs');
  const drawerTags = document.getElementById('drawer-tags');
  const drawerRepoBtn = document.getElementById('drawer-repo-btn');
  const drawerLiveBtn = document.getElementById('drawer-live-btn');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');

  function openTelemetryDossier(id) {
    const data = CELESTIAL_DATA[id];
    if (!data || !drawer) return;

    if (drawerOrbit) drawerOrbit.textContent = data.designation;
    if (drawerTitle) drawerTitle.textContent = data.title;
    if (drawerCat) drawerCat.textContent = data.category;
    if (drawerStatus) drawerStatus.textContent = data.status;
    if (drawerDesc) drawerDesc.textContent = data.description;

    if (drawerImg && drawerVisualWrapper) {
      if (data.visual) {
        drawerVisualWrapper.style.display = 'flex';
        drawerImg.src = data.visual;
        drawerImg.alt = data.title;
        drawerImg.style.objectFit = data.visualType || 'cover';
      } else {
        drawerVisualWrapper.style.display = 'none';
      }
    }

    // Populate Specifications
    if (drawerSpecs) {
      drawerSpecs.innerHTML = (data.specs || []).map(spec => `
        <div class="drawer-spec-item">✦ ${spec}</div>
      `).join('');
    }

    // Populate Technology Tags
    if (drawerTags) {
      drawerTags.innerHTML = (data.tags || []).map(tag => `
        <span class="drawer-tag-item">${tag}</span>
      `).join('');
    }

    // Actions
    if (drawerRepoBtn) {
      if (data.repoUrl) {
        drawerRepoBtn.style.display = 'inline-flex';
        drawerRepoBtn.href = data.repoUrl;
      } else {
        drawerRepoBtn.style.display = 'none';
      }
    }

    if (drawerLiveBtn) {
      if (data.liveUrl) {
        drawerLiveBtn.style.display = 'inline-flex';
        drawerLiveBtn.href = data.liveUrl;
        const btnSpan = drawerLiveBtn.querySelector('span');
        if (btnSpan) btnSpan.textContent = data.liveText || 'Launch Platform ↗';
      } else {
        drawerLiveBtn.style.display = 'none';
      }
    }

    // Open Modal via Native showModal()
    if (typeof drawer.showModal === 'function') {
      try {
        drawer.showModal();
      } catch (e) {
        drawer.setAttribute('open', '');
      }
    } else {
      drawer.setAttribute('open', '');
    }

    audio.playInspect();
  }

  function closeTelemetryDossier() {
    if (!drawer) return;
    if (typeof drawer.close === 'function') {
      drawer.close();
    } else {
      drawer.removeAttribute('open');
    }
    audio.playClick();
  }

  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', closeTelemetryDossier);
  }

  // Light dismiss fallback as recommended by modern-web-guidance
  if (drawer) {
    drawer.addEventListener('click', (e) => {
      const rect = drawer.getBoundingClientRect();
      const isInDialog = (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      );
      if (!isInDialog) {
        closeTelemetryDossier();
      }
    });

    drawer.addEventListener('cancel', () => {
      // Native Escape key handled automatically
    });
  }

  // Inspect buttons on grid cards
  const inspectBtns = document.querySelectorAll('.btn-inspect-dossier');
  inspectBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.target;
      if (targetId) openTelemetryDossier(targetId);
    });
  });

  // =========================================================================
  // 9. AUDIO TOGGLE BUTTON & TOAST NOTIFICATION
  // =========================================================================
  const audioToggleBtn = document.getElementById('btn-audio-toggle');
  const audioIcon = document.getElementById('audio-icon');

  function updateAudioButtonUI() {
    if (!audioIcon) return;
    audioIcon.textContent = audio.muted ? '🔇' : '🔊';
  }

  if (audioToggleBtn) {
    audioToggleBtn.addEventListener('click', () => {
      const isMuted = audio.toggleMute();
      updateAudioButtonUI();
      showToast(isMuted ? 'Audio effects muted' : 'Audio telemetry enabled');
    });
    updateAudioButtonUI();
  }

  const toast = document.getElementById('hud-toast');
  const toastMsg = document.getElementById('toast-message');
  let toastTimer = null;

  function showToast(message) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2500);
  }

  // =========================================================================
  // 10. COPY EMAIL & SUBSPACE TRANSMISSION BEAM
  // =========================================================================
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyBtnText = document.getElementById('copy-btn-text');
  const emailVal = 'singhamankumar.5928@gmail.com';

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(emailVal);
        if (copyBtnText) copyBtnText.textContent = 'COPIED!';
        audio.playSuccess();
        showToast('Subspace Email copied to clipboard');
        setTimeout(() => {
          if (copyBtnText) copyBtnText.textContent = 'Copy';
        }, 2200);
      } catch (err) {
        // Fallback
        showToast(`Frequency: ${emailVal}`);
      }
    });
  }

  // Subspace Transmission Form
  const transmissionForm = document.getElementById('transmission-form');
  const transmissionStatus = document.getElementById('transmission-status');

  if (transmissionForm) {
    transmissionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const callsign = document.getElementById('beam-callsign')?.value || '';
      const email = document.getElementById('beam-email')?.value || '';
      const objective = document.getElementById('beam-objective')?.value || '';
      const message = document.getElementById('beam-message')?.value || '';

      audio.playSuccess();
      if (transmissionStatus) {
        transmissionStatus.textContent = '✓ TRANSMISSION PACKET PREPARED // OPENING COMMS LINK...';
      }

      // Prepare mailto link fallback
      const subject = encodeURIComponent(`[COSMOS TRANSMISSION] ${objective} from ${callsign}`);
      const body = encodeURIComponent(`Callsign: ${callsign}\nSubspace Email: ${email}\nObjective: ${objective}\n\nTransmission:\n${message}`);
      
      setTimeout(() => {
        window.location.href = `mailto:singhamankumar.5928@gmail.com?subject=${subject}&body=${body}`;
      }, 600);
    });
  }

  // Back to Top button
  const backTopBtn = document.getElementById('footer-back-top');
  if (backTopBtn) {
    backTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (window.location.hash) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    });
  }

  // Smooth Section Navigation & URL Hash Cleaner (Eliminates #hash in Address Bar)
  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;

    const targetEl = document.querySelector(href);
    if (targetEl) {
      e.preventDefault();

      // If in Cosmos mode, switch to Grid mode first so section is visible
      if (document.body.classList.contains('mode-cosmos')) {
        setViewMode('grid');
      }

      const hudHeight = 72;
      const targetPos = targetEl.getBoundingClientRect().top + window.pageYOffset - hudHeight;
      window.scrollTo({
        top: Math.max(0, targetPos),
        behavior: 'smooth'
      });

      // Keep address bar clean without hash
      if (window.location.hash) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    }
  });

  // Strip initial hash on load if present, while honoring destination scroll
  function cleanInitialHash() {
    if (window.location.hash) {
      const hash = window.location.hash;
      const targetEl = document.querySelector(hash);
      history.replaceState(null, '', window.location.pathname + window.location.search);
      if (targetEl) {
        if (document.body.classList.contains('mode-cosmos')) {
          setViewMode('grid');
        }
        setTimeout(() => {
          const hudHeight = 72;
          const targetPos = targetEl.getBoundingClientRect().top + window.pageYOffset - hudHeight;
          window.scrollTo({ top: Math.max(0, targetPos), behavior: 'smooth' });
        }, 120);
      }
    }
  }

  window.addEventListener('hashchange', () => {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  });

  // Mobile Menu Drawer
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNavPanel = document.getElementById('mobile-nav-panel');
  const mobileNavClose = document.getElementById('mobile-nav-close');
  const mobileNavItems = document.querySelectorAll('.mobile-nav-item');

  function openMobileNav() {
    if (mobileNavPanel) {
      mobileNavPanel.classList.add('open');
      mobileNavPanel.setAttribute('aria-hidden', 'false');
    }
  }

  function closeMobileNav() {
    if (mobileNavPanel) {
      mobileNavPanel.classList.remove('open');
      mobileNavPanel.setAttribute('aria-hidden', 'true');
    }
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileNav);
  if (mobileNavClose) mobileNavClose.addEventListener('click', closeMobileNav);
  mobileNavItems.forEach(item => item.addEventListener('click', closeMobileNav));

  // =========================================================================
  // 11. GITHUB TELEMETRY & LIVE REPOSITORIES SYNC
  // =========================================================================
  const langColors = {
    'Python': '#3572A5',
    'TypeScript': '#3178c6',
    'JavaScript': '#f1e05a',
    'C++': '#f34b7d',
    'C': '#555555',
    'Dart': '#00B4AB',
    'HTML': '#e34c26'
  };

  const repoDescriptions = {
    'gangasagar5928.github.io': 'Cosmos OS portfolio website showcasing hardware security architectures and DSP pipelines.',
    'NIRDHVANI': 'Tactical dual-sensor adaptive noise cancellation for 120dB+ battlefield artillery noise using throat piezo.',
    'faujiniwas': 'Zero-brokerage relocation network for Indian Armed Forces personnel across 9 Cantonment zones.',
    'Eloqui': '100% offline AI speaking coach running Whisper STT + llama.cpp + Piper TTS via native C++ FFI.',
    'ScrapMandi': 'B2B scrap exchange marketplace connecting verified industrial vendors with Razorpay escrow verification.',
    'VARUNA-SDS': 'Software-Defined Subsea Acoustic Waveform Synthesizer with real-time DDS & LFM chirp modulation.',
    'Dharma-Daily': '100% offline Vedic Panchang & scriptures app with astronomical calculations and 360KB+ verified data.',
    'Skyguard-AI': 'Intelligent real-time anomaly detection & predictive maintenance for AWS weather stations.'
  };

  async function syncLiveGitHubData() {
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch('https://api.github.com/users/gangasagar5928'),
        fetch('https://api.github.com/users/gangasagar5928/repos?sort=updated&per_page=20')
      ]);

      if (userRes.ok) {
        const user = await userRes.json();
        const reposCountEl = document.getElementById('gh-repos-count');
        const repoCountTitle = document.getElementById('repo-count-title');
        if (reposCountEl) reposCountEl.textContent = user.public_repos || '14';
        if (repoCountTitle) repoCountTitle.textContent = (user.public_repos ? user.public_repos - 1 : '13');
      }

      if (reposRes.ok) {
        const repos = await reposRes.json();
        const container = document.getElementById('live-repos-container');
        if (container && Array.isArray(repos) && repos.length > 0) {
          const filtered = repos.filter(r => r.name !== 'gangasagar5928');
          container.innerHTML = filtered.map(r => {
            const color = langColors[r.language] || '#38bdf8';
            const desc = r.description || repoDescriptions[r.name] || 'Open-source engineering repository & system research.';
            return `
              <div class="repo-tile glass-hud-card">
                <div class="repo-tile-top">
                  <a href="${r.html_url}" target="_blank" rel="noreferrer" class="repo-tile-title">${r.name} ↗</a>
                  <span class="repo-star-pill">★ ${r.stargazers_count}</span>
                </div>
                <p class="repo-tile-desc">${desc}</p>
                <div class="repo-tile-meta">
                  <span class="repo-lang-dot" style="background:${color};"></span>
                  <span>${r.language || 'Embedded / Systems'}</span>
                </div>
              </div>
            `;
          }).join('');
        }
      }
    } catch (e) {
      console.log('GitHub API offline or rate-limited. Static fallback active.');
    }

    // Active Streak and Total Contributions API
    try {
      const contribsRes = await fetch('https://github-contributions-api.jogruber.de/v4/gangasagar5928');
      if (contribsRes.ok) {
        const data = await contribsRes.json();
        let total = 0;
        if (data.total) {
          total = Object.values(data.total).reduce((s, v) => s + v, 0);
        }

        let streak = 0;
        if (Array.isArray(data.contributions)) {
          const nowStr = new Date().toISOString().split('T')[0];
          let started = false;
          for (let i = data.contributions.length - 1; i >= 0; i--) {
            const item = data.contributions[i];
            if (item.date > nowStr) continue;
            if (item.count > 0) {
              started = true;
              streak++;
            } else {
              if (!started && item.date === nowStr) continue;
              break;
            }
          }
        }

        const contribsEl = document.getElementById('gh-contribs-count');
        const streakEl = document.getElementById('gh-streak-count');
        const streakLiveText = document.getElementById('streak-live-text');
        const heroStreakDisplay = document.getElementById('hero-streak-display');

        if (total > 0 && contribsEl) {
          contribsEl.textContent = `${total.toLocaleString()}+ Contributions`;
        }
        if (streak > 0) {
          if (streakEl) streakEl.textContent = `${streak}-Day Streak`;
          if (streakLiveText) streakLiveText.textContent = `${streak}-DAY ACTIVE STREAK`;
          if (heroStreakDisplay) heroStreakDisplay.textContent = `${streak} Days Active`;
        }
      }
    } catch (e) {
      console.log('Contributions telemetry sync fallback active.');
    }
  }

  // =========================================================================
  // 12. INITIALIZATION ROUTINE
  // =========================================================================
  function init() {
    window.addEventListener('resize', () => {
      initStarfield();
      resizeCosmosCanvas();
    }, { passive: true });

    initStarfield();
    renderStarfield();

    resizeCosmosCanvas();
    renderCosmosSimulation();

    // Check saved view mode preference (default: cosmos)
    const savedMode = localStorage.getItem('cosmos_view_mode') || 'cosmos';
    setViewMode(savedMode);

    cleanInitialHash();

    syncLiveGitHubData();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
