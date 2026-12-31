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
      designation: 'CANDIDATE PROFILE // OVERVIEW',
      title: 'Aman Kumar Singh (@gangasagar5928)',
      category: 'EMBEDDED SYSTEMS, SECURITY & FULL-STACK ENGINEER',
      status: 'OPEN TO INTERNSHIPS & ROLES',
      visual: 'assets/aman_portrait.png',
      visualType: 'cover',
      description: 'Electrical & Electronics Engineering student at Galgotias College of Engineering & Technology. I build reliable embedded hardware, real-time audio and sonar signal processing, offline mobile AI apps, and full-stack web platforms. Founder of Fauji Niwas and ScrapMandi.',
      specs: [
        '2,585+ GitHub Commits',
        '284-Day Active Streak',
        'NCC Air Wing ("AYE" Grade)',
        'B.Tech EEE @ Galgotias (AKTU)',
        'Founder: Fauji Niwas (62+ Cantonments)',
        'Founder: ScrapMandi B2B'
      ],
      tags: ['C99 / C++', 'ESP32 FreeRTOS', 'Hardware Security', 'Audio & Sonar DSP', 'TinyML', 'Flutter', 'Firebase'],
      repoUrl: 'https://github.com/gangasagar5928',
      liveUrl: 'about.html',
      liveText: 'Full About Page ↗'
    },
    p1: {
      designation: 'PROJECT 01 // AUDIO DSP',
      title: 'NIRDHVANI — Throat-Mic Active Noise Cancellation',
      category: 'REAL-TIME AUDIO PROCESSING & TINYML',
      status: 'PROTOTYPE BUILT & TESTED',
      visual: 'assets/projects/nirdhvani_visual.jpg',
      visualType: 'cover',
      description: 'Built a low-cost throat-contact piezo headset that isolates clear speech in 120dB+ high-noise environments. Runs an adaptive noise cancellation filter on dual-core ESP32 firmware with a lightweight TinyML model tuning filter convergence in real time.',
      specs: [
        'BOM < ₹780 (~$9.40)',
        '15+ Hour Battery Life',
        'Impulse Noise Limiter',
        'Voice Activity Detector',
        '120dB+ Noise Attenuation',
        'Real-Time ESP32 Core 1'
      ],
      tags: ['C / C++', 'ESP32 Dual-Core', 'FreeRTOS', 'TinyML', 'Audio DSP', 'NLMS Filter', 'ADC/DAC'],
      repoUrl: 'https://github.com/gangasagar5928/NIRDHVANI',
      liveUrl: null
    },
    p2: {
      designation: 'PROJECT 02 // UNDERWATER SONAR',
      title: 'VARUNA-SDS — Underwater Sonar System',
      category: 'EMBEDDED SIGNAL PROCESSING',
      status: 'HARDWARE PROTOTYPE',
      visual: 'assets/projects/varuna_visual.jpg',
      visualType: 'cover',
      description: 'Software-defined sonar built for autonomous underwater robots using STM32 DMA-driven DAC signal sweeps (10–100kHz). Achieves 7.6 cm distance accuracy—50x sharper than standard fixed-frequency pingers—with real-time matched filtering.',
      specs: [
        '10–100kHz Signal Sweeps',
        '7.6 cm Range Accuracy',
        '50x Higher Resolution',
        'DMA Hardware Output',
        'Tukey / Hann Windowing',
        'UART Data Streaming'
      ],
      tags: ['STM32', 'ESP32', 'DMA / DAC', 'Signal Processing', 'Embedded C++'],
      repoUrl: 'https://github.com/gangasagar5928/VARUNA-SDS',
      liveUrl: null
    },
    p3: {
      designation: 'PROJECT 03 // IOT & ML',
      title: 'SkyGuard AI — Weather Sensor Monitoring',
      category: 'IOT ANOMALY DETECTION & ML',
      status: 'PRODUCTION READY',
      visual: 'assets/projects/skyguard_logo.png',
      visualType: 'contain',
      description: 'Detects faulty readings and predicts maintenance needs for automated weather stations in real time. Pairs a 5-model machine learning backend (FastAPI + WebSockets) with lightweight C99 firmware on ESP32 sensors.',
      specs: [
        '5-Model ML Pipeline',
        'C99 / ESP32 Firmware',
        'FastAPI WebSockets',
        'Predictive Maintenance',
        'Sub-Second Alerts',
        'Low-Bandwidth IoT'
      ],
      tags: ['Python 3.12', 'scikit-learn', 'ESP32 / C99', 'FastAPI', 'WebSockets'],
      repoUrl: 'https://github.com/Priyanshu9040/Skyguard-AI',
      liveUrl: null
    },
    p4: {
      designation: 'PROJECT 04 // SPACECRAFT AI',
      title: 'ZOG-AI (RadZero) — Spacecraft ADCS Runtime',
      category: 'IN-SITU RADIATION FAULT-TOLERANT AI',
      status: '52/52 TESTS PASSING • <1MS HEALING',
      visual: 'assets/projects/zog_ai_logo.png',
      visualType: 'contain',
      description: 'An automatic immune system and emergency brake for COTS edge AI in aerospace ADCS. Protects against cosmic-ray SEU bit-flips using tiered activation invariants, rigid-body kinematic gating, and concurrency-safe CUDA memory healing in <1ms without system reboots.',
      specs: [
        '<1ms CUDA Healing',
        'Zero-Reboot Recovery',
        '52/52 Passing Tests',
        '100.0% Process Uptime',
        'Kinematic Safety Gating',
        'Tiered Activation Invariants'
      ],
      tags: ['Python', 'PyTorch / CUDA', 'Aerospace ADCS', 'SEU Mitigation', 'Fault Containment'],
      repoUrl: 'https://github.com/gangasagar5928/ZOG-AI',
      liveUrl: null
    },
    p5: {
      designation: 'PROJECT 05 // ON-DEVICE AI',
      title: 'Eloqui — 100% Offline AI Speaking Coach',
      category: 'MOBILE APP & ON-DEVICE AI',
      status: '100% OFFLINE • 46/46 TESTS',
      visual: 'assets/projects/eloqui_logo.png',
      visualType: 'contain',
      description: 'Android IELTS/TOEFL/PTE/DET speaking practice app running speech-to-text (Whisper), a local LLM (llama.cpp), and voice synthesis (Piper TTS) completely offline via native C++ FFI. Managed model loading to keep peak RAM under 1.2GB without crashes.',
      specs: [
        'Peak RAM < 1.2GB',
        'Zero Cloud API Costs',
        'llama.cpp + Whisper + Piper',
        'Native C++ FFI Bindings',
        '46 Passing Unit Tests',
        '100% Offline on Android'
      ],
      tags: ['Flutter / Dart', 'C++ Native FFI', 'llama.cpp', 'Whisper.cpp', 'Piper TTS', 'Android'],
      repoUrl: 'https://github.com/gangasagar5928/Eloqui',
      liveUrl: null
    },
    p6: {
      designation: 'PROJECT 06 // WEB PLATFORM',
      title: 'Fauji Niwas — Cantonment Housing Network',
      category: 'ENCRYPTED HOUSING WEB APP',
      status: 'DEPLOYED & LIVE ON FIREBASE',
      visual: 'assets/projects/faujiniwas_logo.png',
      visualType: 'contain',
      description: 'Founder & Lead Developer. Zero-brokerage housing and transit relocation network for Indian Armed Forces personnel across 62+ military cantonments. Uses client-side encryption (AES-256-GCM + RSA-OAEP), React 19, Vite, Firebase, and a companion Android APK.',
      specs: [
        'AES-256-GCM + RSA-OAEP',
        '62+ Military Cantonments',
        'End-to-End Encrypted',
        'React 19 + Vite + Flutter',
        'Firestore Security Rules',
        'Zero Broker Fees'
      ],
      tags: ['React 19', 'Vite', 'Tailwind CSS', 'Firebase', 'Flutter APK', 'Encryption'],
      repoUrl: 'https://github.com/gangasagar5928/faujiniwas',
      liveUrl: 'https://faujiniwas.web.app',
      liveText: 'Open faujiniwas.web.app ↗'
    },
    p7: {
      designation: 'PROJECT 07 // FULL-STACK + MOBILE',
      title: 'ScrapMandi — B2B Industrial Scrap Marketplace',
      category: 'B2B MARKETPLACE & PAYMENTS',
      status: 'DEPLOYED & LIVE ON FIREBASE',
      visual: 'assets/projects/scrapmandi_logo.png',
      visualType: 'contain',
      description: 'Founder & Full-Stack Engineer. Direct B2B marketplace connecting scrap yard owners, recyclers, and steel re-rolling mills across Delhi NCR hubs. Built with 39 React components (7,000+ lines), server-side Razorpay escrow webhooks, and a Flutter Android app.',
      specs: [
        '7,000+ Lines / 39 Components',
        'Razorpay Escrow Webhooks',
        '10 RBAC Collections',
        '3-ABI Flutter Android APK',
        'Delhi NCR Industrial Hubs',
        '7 Regional Languages'
      ],
      tags: ['React 18', 'Vite', 'Firebase Functions', 'Razorpay API', 'Flutter Android', 'Tailwind CSS'],
      repoUrl: 'https://github.com/gangasagar5928/ScrapMandi',
      liveUrl: 'https://scrapmandi.web.app',
      liveText: 'Open scrapmandi.web.app ↗'
    },
    p8: {
      designation: 'PROJECT 08 // MOBILE APP',
      title: 'Dharma Daily — Offline Panchang & Scriptures App',
      category: 'OFFLINE MOBILE & ALGORITHMS',
      status: '100% OFFLINE ON ANDROID',
      visual: 'assets/projects/dharma_daily_logo.png',
      visualType: 'contain',
      description: '100% offline Android app computing daily Vedic calendar dates (455-day Drik Siddhanta Panchang: Tithi, Nakshatra, Yoga, Karana, Rahu Kaal) with pure math algorithms and an embedded 360KB+ verified scripture library—requiring zero internet access.',
      specs: [
        '100% Offline Mobile App',
        '455-Day Drik Panchang',
        '360KB+ Verified JSON Data',
        '700 Bhagavad Gita Verses',
        '4 Vedas & Yoga Sutras',
        'Multi-Language Support'
      ],
      tags: ['Flutter / Dart', 'Math Algorithms', 'JSON Data', 'Android', 'Offline First'],
      repoUrl: 'https://github.com/gangasagar5928/Dharma-Daily',
      liveUrl: null
    },
    p9: {
      designation: 'PROJECT 09 // AUTONOMOUS AI AGENT',
      title: 'CampusMate AI — Academic & Placement Twin',
      category: 'FETCH.AI UAGENTS & ACP 0.3.0',
      status: '29/29 PASSING TESTS',
      visual: 'assets/projects/campus_mate_logo.png',
      visualType: 'contain',
      description: 'Autonomous student twin agent built on Fetch.ai uAgents (v0.26.1) and Agent Chat Protocol (ACP 0.3.0) for ASI:One. Dynamically balances university midterms and CGPA requirements against technical interview & placement preparation via RAG and automated remediation.',
      specs: [
        'Fetch.ai uAgents v0.26.1',
        'ACP 0.3.0 Compliant',
        '29/29 Passing Tests',
        'RAG Knowledge Retrieval',
        'Deterministic Balancer',
        'Apache 2.0 License'
      ],
      tags: ['Python 3.12', 'uAgents', 'ACP 0.3.0', 'RAG', 'Autonomous AI'],
      repoUrl: 'https://github.com/gangasagar5928/Campus_Mate-AI',
      liveUrl: null
    },
    p10: {
      designation: 'PROJECT 10 // CAMPUS GOVERNANCE PWA',
      title: 'GEI Portal — Campus Resource & Event System',
      category: 'GCET STUDENT COUNCIL SPA & PWA',
      status: 'CLOUD-READY SPA & PWA',
      visual: 'assets/projects/gei_portal_logo.png',
      visualType: 'contain',
      description: 'Institutional resource scheduling and event-management platform built for Galgotias Educational Institutions (GEI) Student Council. Features conflict prevention, administrative sign-off, equipment requisitions, and 21 preloaded student clubs.',
      specs: [
        '21 Preloaded GCET Clubs',
        'Conflict Prevention Engine',
        'Spark Free-Tier Compliant',
        'Dual Club-Head Seats',
        'Administrative Sign-off',
        'CI/CD Automated'
      ],
      tags: ['JavaScript', 'Firebase', 'PWA', 'SPA', 'RBAC'],
      repoUrl: 'https://github.com/gangasagar5928/GEI-Portal-Campus-Resource-Event-Management',
      liveUrl: null
    },
    p11: {
      designation: 'PROJECT 11 // NEXT.JS WEB PLATFORM',
      title: 'Scriptus — GCET Student PR Club Platform',
      category: 'NEXT.JS 14 & CLOUDFLARE WORKERS',
      status: 'DEPLOYED ON CLOUDFLARE WORKERS',
      visual: 'assets/projects/scriptus_logo.png',
      visualType: 'contain',
      description: 'Official website and event-coordination showcase for Scriptus, the student-run Public Relations Club of Galgotias College of Engineering & Technology (GCET). Built with Next.js 14 App Router static export and Tailwind CSS.',
      specs: [
        'Next.js 14 App Router',
        'Static Export Pipeline',
        'Cloudflare Workers Edge',
        'Tailwind CSS Typography',
        'Event Showcase System',
        'Live Production Site'
      ],
      tags: ['TypeScript', 'Next.js 14', 'Tailwind CSS', 'Cloudflare Workers'],
      repoUrl: 'https://github.com/gangasagar5928/scriptus-pr-club',
      liveUrl: 'https://club.scriptus-gcet.workers.dev',
      liveText: 'Open Scriptus Live ↗'
    },
    p12: {
      designation: 'PROJECT 12 // ENERGY HARVESTING',
      title: 'Agastya Galvanic System — Earthen Primary Battery',
      category: 'NON-LITHIUM ELECTROCHEMICAL POWER',
      status: 'HARDWARE RESEARCH',
      visual: 'assets/projects/agastya_logo.png',
      visualType: 'contain',
      description: 'Biodegradable, non-lithium terracotta + sawdust earthen galvanic stack (Zn / CuSO4 / Cu) driving an ultra-low-input synchronous boost converter (<0.9V cold-start) to a regulated 5.0V ±2% rail at ≥82% efficiency for micro-sensors and micro-electrolyzer hydrogen generation.',
      specs: [
        '<0.9V Cold-Start Boost',
        '5.0V ±2% Regulated Rail',
        '≥82% Conversion Efficiency',
        '0% Lithium / Zero Secondary',
        '≥2.10V 2-Cell OCV',
        'H2 Micro-Electrolyzer'
      ],
      tags: ['Power Electronics', 'Electrochemistry', 'Boost Converter', 'Python', 'Hardware'],
      repoUrl: 'https://github.com/gangasagar5928/agastya-galvanic-system',
      liveUrl: null
    },
    p13: {
      designation: 'PROJECT 13 // HYDROKINETIC TELEMETRY',
      title: 'Cyber-Physical Arghatta — Water Wheel IoT',
      category: 'ENERGY HARVESTING & PINGALA (7,4) FEC',
      status: 'HARDWARE RESEARCH',
      visual: 'assets/projects/arghatta_logo.png',
      visualType: 'contain',
      description: 'Self-powered run-of-river micro-hydrokinetic generator (≥1.5W from 0.8–1.5 m/s stream flow, 3.3V ±1% bus) running Acharya Piṅgala combinatorial algorithms as a live (7,4) systematic linear block code across noisy optical/RF links without batteries.',
      specs: [
        '≥1.5W Cold-Start Hydro',
        'Piṅgala (7,4) FEC Code',
        '3.3V ±1% Regulated Bus',
        'Zero Batteries Required',
        'Laghu/Guru PWM Link',
        'Zero Re-Transmissions'
      ],
      tags: ['Python', 'Embedded MCU', 'Channel Coding', 'Hydrokinetic', 'RF/Optical'],
      repoUrl: 'https://github.com/gangasagar5928/cyber-physical-arghatta',
      liveUrl: null
    },
    p14: {
      designation: 'PROJECT 14 // BIO-SOLAR MICROGRID',
      title: 'Pancha-Mahabhuta — Hybrid MFC + PV Harvester',
      category: 'ZERO-MAINTENANCE AGRICULTURAL IOT',
      status: 'HARDWARE RESEARCH',
      visual: 'assets/projects/pancha_mahabhuta_logo.png',
      visualType: 'contain',
      description: 'Continuous hybrid energy harvester coupling an anaerobic benthic microbial fuel cell (MFC) with a miniature PV array into a 5.5V / 1.0F supercapacitor bank (330mV cold-start floor) for sub-GHz LoRa/BLE soil telemetry across 14+ hours of darkness.',
      specs: [
        '330mV Cold-Start Floor',
        '5.5V / 1.0F Supercapacitor',
        '≥14h Dark Survival Target',
        'Benthic MFC + PV MPPT',
        'Sub-GHz LoRa / BLE',
        'Battery-Free Architecture'
      ],
      tags: ['MFC + PV MPPT', 'LoRa / BLE', 'Supercapacitor', 'Agri-IoT', 'Power Electronics'],
      repoUrl: 'https://github.com/gangasagar5928/pancha-mahabhuta-microgrid',
      liveUrl: null
    },
    p15: {
      designation: 'PROJECT 15 // SOLAR PV TRACKING',
      title: 'Surya Siddhanta — Sensorless Solar Tracker',
      category: 'EMBEDDED ASTRONOMY & BIOCLIMATIC PV',
      status: 'HARDWARE RESEARCH',
      visual: 'assets/projects/surya_siddhanta_logo.png',
      visualType: 'contain',
      description: 'Sensorless deterministic dual-axis photovoltaic tracker computing solar azimuth (180° sweep) and elevation (90° sweep) purely from time and coordinates using integer trigonometric tables from the Surya Siddhanta on an 8-bit MCU (≤1.5° error, ≥28% yield gain).',
      specs: [
        '≤1.5° Pointing Accuracy',
        '≥28% Energy Yield Gain',
        '8-Bit Integer-Only MCU',
        'No LDR Hunting Sensors',
        '180° Azimuth / 90° Elev',
        'Passive Bioclimatic HVAC'
      ],
      tags: ['8-Bit MCU', 'Solar PV', 'Integer Math', 'Dual-Axis Gimbal', 'Architecture'],
      repoUrl: 'https://github.com/gangasagar5928/surya-siddhanta-tracker',
      liveUrl: null
    },
    p16: {
      designation: 'PROJECT 16 // HIGH VOLTAGE & EMC',
      title: 'Vedic Spire Electrodynamics — Surge Grounding',
      category: 'IMPULSE DISSIPATION & IEEE 80 / IEC 62305',
      status: 'HARDWARE RESEARCH',
      visual: 'assets/projects/vedic_spire_logo.png',
      visualType: 'contain',
      description: 'Scaled high-voltage transient dissipation test apparatus characterizing classical Kalasha, Brahmadanda, and Garbhanyasa mineralized earth grids against standard high-resistivity matrices for ≥40% impulse impedance reduction and <1.0 V/m step-potential suppression.',
      specs: [
        '≥40% Z_impulse Reduction',
        'V_step < 1.0 V/m @ 150mm',
        'IEEE Std 80 / IEC 62305',
        'High-di/dt Surge Testing',
        'Soil Ionization Mapping',
        'Non-Ionizing Ground Beds'
      ],
      tags: ['High Voltage', 'EMC / LPS', 'Earth Grids', 'Surge Protection', 'Power Safety'],
      repoUrl: 'https://github.com/gangasagar5928/vedic-spire-electrodynamics',
      liveUrl: null
    },
    p17: {
      designation: 'PROJECT 17 // AUDIO & AGSL SHADERS',
      title: 'FrostCapsule — Sound Capsule Analytics',
      category: 'KOTLIN ANDROID & SNEL’S LAW AGSL SHADERS',
      status: 'ANDROID APP • KDE CONNECT SYNC',
      visual: 'assets/projects/frostcapsule_logo.svg',
      visualType: 'contain',
      description: 'Offline-first Android sound analytics capsule tracking hourly audio exposure and acoustic telemetry with physically modeled Snell\'s Law crystal frost AGSL shaders and seamless desktop sync over KDE Connect.',
      specs: [
        'Snell\'s Law AGSL Shaders',
        'Kotlin & Jetpack Compose',
        'KDE Connect Desktop Sync',
        'Hourly Acoustic Telemetry',
        'Adaptive Crimson Iconography',
        'Zero Cloud Tracking'
      ],
      tags: ['Kotlin', 'Jetpack Compose', 'AGSL Shaders', 'KDE Connect', 'Android'],
      repoUrl: 'https://github.com/gangasagar5928/FrostCapsule',
      liveUrl: null
    },
    satellite: {
      designation: 'CONTACT & LINKS',
      title: 'Get in Touch — Direct Contact Links',
      category: 'EMAIL, WHATSAPP, GITHUB & LINKEDIN',
      status: 'OPEN TO OPPORTUNITIES',
      visual: 'assets/aman_portrait.png',
      visualType: 'cover',
      description: 'Available for embedded systems, hardware security, full-stack web, and on-device AI internships or engineering roles. Reach out directly via email, WhatsApp, or LinkedIn.',
      specs: [
        'Email: singhamankumar.5928@gmail.com',
        'WhatsApp: Contact on WhatsApp',
        'GitHub: github.com/gangasagar5928',
        'LinkedIn: linkedin.com/in/gangasagar5928',
        'Location: Greater Noida, UP, India',
        'Status: Available for Internships'
      ],
      tags: ['Email', 'WhatsApp', 'GitHub', 'LinkedIn', 'Resume PDF'],
      repoUrl: 'https://github.com/gangasagar5928',
      liveUrl: 'mailto:singhamankumar.5928@gmail.com',
      liveText: 'Send Email ↗'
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
    if (!document.body.classList.contains('mode-cosmos')) {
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
    }

    requestAnimationFrame(renderStarfield);
  }

  // =========================================================================
  // 4. 3D COSMOS AUDIO FEEDBACK & QUICK JUMP CHIPS
  // =========================================================================
  ['orbit-play-btn', 'zoom-in-btn', 'zoom-out-btn', 'zoom-reset-btn'].forEach((btnId) => {
    const el = document.getElementById(btnId);
    if (el) el.addEventListener('click', () => audio.playClick());
  });
  document.querySelectorAll('.speed-btn').forEach((btn) => {
    btn.addEventListener('click', () => audio.playClick());
  });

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

      audio.playModeSwitch();
      localStorage.setItem('cosmos_view_mode', 'cosmos');
      window.dispatchEvent(new CustomEvent('cosmos:mode', { detail: { mode: 'cosmos' } }));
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
      window.dispatchEvent(new CustomEvent('cosmos:mode', { detail: { mode: 'grid' } }));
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
        if (!drawer.open) drawer.showModal();
      } catch (e) {
        drawer.setAttribute('open', '');
      }
    } else {
      drawer.setAttribute('open', '');
    }

    window.dispatchEvent(new CustomEvent('cosmos:dossier', { detail: { open: true, id } }));
    audio.playInspect();
  }

  function closeTelemetryDossier() {
    if (!drawer) return;
    if (typeof drawer.close === 'function' && drawer.open) {
      drawer.close();
    } else {
      drawer.removeAttribute('open');
      window.dispatchEvent(new CustomEvent('cosmos:dossier', { detail: { open: false } }));
    }
    audio.playClick();
  }

  window.openTelemetryDossier = openTelemetryDossier;

  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', closeTelemetryDossier);
  }

  // Light dismiss fallback as recommended by modern-web-guidance
  if (drawer) {
    drawer.addEventListener('click', (e) => {
      if (!drawer.open) return;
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

    drawer.addEventListener('close', () => {
      window.dispatchEvent(new CustomEvent('cosmos:dossier', { detail: { open: false } }));
    });

    drawer.addEventListener('cancel', () => {
      // Native Escape key handled automatically; 'close' event will fire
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
      showToast(isMuted ? 'Sound effects muted' : 'Sound effects enabled');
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
        showToast('Email copied to clipboard');
        setTimeout(() => {
          if (copyBtnText) copyBtnText.textContent = 'Copy';
        }, 2200);
      } catch (err) {
        // Fallback
        showToast(`Email: ${emailVal}`);
      }
    });
  }

  // Contact Form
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
        transmissionStatus.textContent = '✓ OPENING YOUR EMAIL CLIENT...';
      }

      // Prepare mailto link fallback
      const subject = encodeURIComponent(`[Portfolio Inquiry] ${objective} from ${callsign}`);
      const body = encodeURIComponent(`Name: ${callsign}\nEmail: ${email}\nInquiry Type: ${objective}\n\nMessage:\n${message}`);
      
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
    'Kotlin': '#A97BFF',
    'HTML': '#e34c26'
  };

  const repoDescriptions = {
    'gangasagar5928.github.io': 'Personal portfolio website showcasing embedded hardware, audio/sonar DSP, and full-stack apps.',
    'FrostCapsule': 'Offline Android sound capsule analytics app with Snell\'s Law crystal frost AGSL shaders and KDE Connect sync.',
    'NIRDHVANI': 'Low-cost throat-mic active noise cancellation headset for 120dB+ high-noise environments.',
    'faujiniwas': 'Zero-brokerage housing web app for Indian Armed Forces personnel across 62+ military cantonments.',
    'Eloqui': '100% offline AI speaking coach running Whisper STT + llama.cpp + Piper TTS via C++ FFI (46/46 tests).',
    'ScrapMandi': 'B2B scrap marketplace connecting verified Delhi NCR vendors and steel mills with Razorpay escrow verification.',
    'VARUNA-SDS': 'Software-defined underwater sonar system with STM32 DMA/DAC frequency sweeps (7.6 cm accuracy).',
    'Dharma-Daily': '100% offline Android app with 455-day Drik Siddhanta Panchang math and 360KB+ verified scripture library.',
    'Skyguard-AI': 'Real-time weather station anomaly detection & predictive maintenance using ML and C99 firmware.',
    'ZOG-AI': 'RadZero: In-situ radiation fault-tolerant runtime for COTS edge AI in spacecraft ADCS (<1ms CUDA healing, 52/52 tests).',
    'Campus_Mate-AI': 'Autonomous Academic & Placement Twin Agent built on Fetch.ai uAgents v0.26.1 & ACP 0.3.0 (29/29 tests).',
    'GEI-Portal-Campus-Resource-Event-Management': 'GCET Student Council SPA & PWA managing campus resources, event requisitions, and 21 clubs.',
    'scriptus-pr-club': 'Official Next.js 14 & Cloudflare Workers platform for Scriptus, the student-run PR Club at GCET.',
    'agastya-galvanic-system': 'Biodegradable, non-lithium earthen solid-state primary battery with <0.9V cold-start & 5.0V regulated rail.',
    'cyber-physical-arghatta': 'Self-powered run-of-river hydrokinetic edge telemetry node utilizing Piṅgala (7,4) FEC channel coding.',
    'pancha-mahabhuta-microgrid': 'Hybrid microbial fuel cell & photovoltaic micro-energy harvesting architecture for zero-maintenance agri-IoT.',
    'surya-siddhanta-tracker': 'Sensorless deterministic dual-axis solar tracker driven by integer astronomical algorithms of Surya Siddhanta.',
    'vedic-spire-electrodynamics': 'High-frequency impulse surge dissipation and non-ionizing mineralized grounding beds for infrastructure.'
  };

  async function syncLiveGitHubData() {
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch('https://api.github.com/users/gangasagar5928'),
        fetch('https://api.github.com/users/gangasagar5928/repos?sort=updated&per_page=30')
      ]);

      if (userRes.ok) {
        const user = await userRes.json();
        const reposCountEl = document.getElementById('gh-repos-count');
        const repoCountTitle = document.getElementById('repo-count-title');
        if (reposCountEl) reposCountEl.textContent = user.public_repos || '18';
        if (repoCountTitle) repoCountTitle.textContent = (user.public_repos ? user.public_repos - 1 : '17');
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
    }, { passive: true });

    initStarfield();
    renderStarfield();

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
