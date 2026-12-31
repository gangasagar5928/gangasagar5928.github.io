/**
 * Cinematic Scroll-Triggered Animation Engine & Live GitHub Telemetry
 * Portfolio of Aman Kumar Singh (@gangasagar5928)
 * Hardware-Enforced Fail-Closed Systems & On-Device AI
 */

(() => {
  'use strict';

  // --- Configuration ---
  const TOTAL_FRAMES = 300;
  const FRAME_DIR = 'frames';
  const FRAME_PREFIX = 'ezgif-frame-';
  const FRAME_EXT = '.png';
  const LERP_FACTOR = 0.12; // Responsive and smooth interpolation

  // --- DOM Elements ---
  const preloader = document.getElementById('preloader');
  const progressBar = document.getElementById('progress-bar');
  const progressPercentage = document.getElementById('progress-percentage');
  const loadCountEl = document.getElementById('load-count');

  const canvas = document.getElementById('hero-canvas');
  const ctx = canvas ? canvas.getContext('2d', { alpha: false }) : null;


  const milestones = document.querySelectorAll('.milestone');
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyBtnText = document.getElementById('copy-btn-text');

  // --- State Variables ---
  const images = new Array(TOTAL_FRAMES);
  const isLoadedMap = new Uint8Array(TOTAL_FRAMES);
  let loadedCount = 0;
  let isPreloaderComplete = false;

  let targetProgress = 0;
  let currentProgress = 0;
  let targetFrame = 0;
  let currentFrame = 0;
  let lastDrawnFrame = -1;

  // --- Format Frame File Path ---
  function getFrameSrc(index) {
    const frameNum = String(index + 1).padStart(3, '0');
    return `${FRAME_DIR}/${FRAME_PREFIX}${frameNum}${FRAME_EXT}`;
  }

  // --- Canvas Sizing & High DPI Handling (Direct Pixel Grid Alignment) ---
  function resizeCanvas() {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    const isMobile = w <= 768;

    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    const targetW = Math.round(w * dpr);
    const targetH = Math.round(h * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = isMobile ? 'medium' : 'high';

    // Force redraw of current frame on resize
    renderNearestFrame(Math.round(currentFrame));
  }

  if (canvas) {
    window.addEventListener('resize', () => {
      resizeCanvas();
      updateScrollProgress();
    }, { passive: true });
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', () => {
        resizeCanvas();
        updateScrollProgress();
      }, { passive: true });
    }
    window.addEventListener('orientationchange', () => {
      setTimeout(resizeCanvas, 120);
    }, { passive: true });
    document.addEventListener('DOMContentLoaded', resizeCanvas);
    window.addEventListener('load', () => {
      resizeCanvas();
      renderNearestFrame(0);
    });
    resizeCanvas();
  }

  // --- Aspect Ratio "Cover" Math (Integer Physical Pixel Mapping) ---
  function drawImageCover(ctx, img, w, h) {
    if (!img || !img.complete || img.naturalWidth === 0) return;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;
    const imgRatio = imgWidth / imgHeight;
    const canvasRatio = w / h;

    let renderWidth, renderHeight, offsetX, offsetY;

    if (canvasRatio > imgRatio) {
      renderWidth = w;
      renderHeight = Math.round(w / imgRatio);
      offsetX = 0;
      offsetY = Math.round((h - renderHeight) / 2);
    } else {
      renderWidth = Math.round(h * imgRatio);
      renderHeight = h;
      offsetX = Math.round((w - renderWidth) / 2);
      offsetY = 0;
    }

    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, imgWidth, imgHeight, offsetX, offsetY, renderWidth, renderHeight);
  }

  // --- Safe Frame Renderer (Finds nearest loaded & decoded neighbor if needed) ---
  function renderNearestFrame(requestedIndex) {
    const clampedIndex = Math.min(Math.max(requestedIndex, 0), TOTAL_FRAMES - 1);
    
    // Check target frame first
    if (isLoadedMap[clampedIndex] && images[clampedIndex]?.complete && images[clampedIndex]?.naturalWidth > 0) {
      drawImageCover(ctx, images[clampedIndex], canvas.width, canvas.height);
      lastDrawnFrame = clampedIndex;
      return;
    }

    // Search nearest available frame across full range (backward first)
    for (let delta = 1; delta < TOTAL_FRAMES; delta++) {
      const backward = clampedIndex - delta;
      if (backward >= 0 && isLoadedMap[backward] && images[backward]?.complete && images[backward]?.naturalWidth > 0) {
        drawImageCover(ctx, images[backward], canvas.width, canvas.height);
        lastDrawnFrame = backward;
        return;
      }
      const forward = clampedIndex + delta;
      if (forward < TOTAL_FRAMES && isLoadedMap[forward] && images[forward]?.complete && images[forward]?.naturalWidth > 0) {
        drawImageCover(ctx, images[forward], canvas.width, canvas.height);
        lastDrawnFrame = forward;
        return;
      }
    }
  }

  // --- Progressive Concurrency-Bounded Frame Loader ---
  const isRequestedMap = new Uint8Array(TOTAL_FRAMES);
  const loadQueue = [];
  let activeLoads = 0;
  const MAX_CONCURRENT_LOADS = 10;

  function enqueueFrame(index, front = false) {
    if (index < 0 || index >= TOTAL_FRAMES || isRequestedMap[index]) return;
    isRequestedMap[index] = 1;
    if (front) {
      loadQueue.unshift(index);
    } else {
      loadQueue.push(index);
    }
  }

  function pumpLoadQueue() {
    while (activeLoads < MAX_CONCURRENT_LOADS && loadQueue.length > 0) {
      const index = loadQueue.shift();
      activeLoads++;
      loadSingleFrame(index);
    }
  }

  function loadSingleFrame(index) {
    const img = new Image();
    img.decoding = 'async';
    images[index] = img;

    let settled = false;
    const finish = (ok) => {
      if (settled) return;
      settled = true;
      activeLoads = Math.max(0, activeLoads - 1);
      isLoadedMap[index] = ok ? 1 : 0;
      onImageLoaded(index);
      pumpLoadQueue();
    };

    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(() => finish(true)).catch(() => finish(img.naturalWidth > 0));
      } else {
        finish(img.naturalWidth > 0);
      }
    };

    img.onerror = () => finish(false);
    img.src = getFrameSrc(index);

    if (img.complete && img.naturalWidth > 0) {
      finish(true);
    }
  }

  function prioritizeAroundFrame(centerIndex) {
    const center = Math.min(Math.max(Math.round(centerIndex), 0), TOTAL_FRAMES - 1);
    for (let d = 0; d <= 16; d++) {
      const f1 = center + d;
      const f2 = center - d;
      if (f1 < TOTAL_FRAMES && !isLoadedMap[f1]) {
        const qIdx = loadQueue.indexOf(f1);
        if (qIdx > 0) {
          loadQueue.splice(qIdx, 1);
          loadQueue.unshift(f1);
        }
      }
      if (d > 0 && f2 >= 0 && !isLoadedMap[f2]) {
        const qIdx = loadQueue.indexOf(f2);
        if (qIdx > 0) {
          loadQueue.splice(qIdx, 1);
          loadQueue.unshift(f2);
        }
      }
    }
  }

  function preloadImages() {
    // 1. Keyframe anchors across 0..299 so full scroll never stalls
    enqueueFrame(0);
    enqueueFrame(TOTAL_FRAMES - 1);
    for (let i = 0; i < TOTAL_FRAMES; i += 8) enqueueFrame(i);
    for (let i = 4; i < TOTAL_FRAMES; i += 8) enqueueFrame(i);
    for (let i = 2; i < TOTAL_FRAMES; i += 4) enqueueFrame(i);
    for (let i = 0; i < TOTAL_FRAMES; i++) enqueueFrame(i);
    pumpLoadQueue();
  }

  function onImageLoaded(index) {
    loadedCount++;

    // Draw first frame immediately once available
    if (index === 0) {
      resizeCanvas();
      renderNearestFrame(0);
    } else if (isLoadedMap[index]) {
      const desired = Math.round(currentFrame);
      if (index === desired || Math.abs(index - desired) < Math.abs(lastDrawnFrame - desired)) {
        renderNearestFrame(desired);
      }
    }

    const pct = Math.floor((loadedCount / TOTAL_FRAMES) * 100);
    if (progressBar) progressBar.style.width = `${pct}%`;
    if (progressPercentage) progressPercentage.textContent = pct;
    if (loadCountEl) loadCountEl.textContent = loadedCount;

    // Dismiss preloader once sequence is cached (or keyframes ready)
    if (loadedCount >= TOTAL_FRAMES && !isPreloaderComplete) {
      isPreloaderComplete = true;
      resizeCanvas();
      setTimeout(() => {
        if (preloader) preloader.classList.add('fade-out');
        resizeCanvas();
        renderNearestFrame(Math.round(currentFrame));
      }, 250);
    }
  }

  // Fallback timer: unlock page after 3s once keyframes are underway
  setTimeout(() => {
    if (!isPreloaderComplete) {
      isPreloaderComplete = true;
      resizeCanvas();
      if (preloader) preloader.classList.add('fade-out');
      renderNearestFrame(Math.round(currentFrame));
    }
  }, 3000);

  // --- Scroll Tracking Engine (Full Page Through Footer) ---
  function updateScrollProgress() {
    const scrollHeight = document.documentElement.scrollHeight;
    const clientHeight = window.innerHeight || document.documentElement.clientHeight;
    const maxScroll = Math.max(scrollHeight - clientHeight, 1);

    const rawProgress = window.scrollY / maxScroll;
    targetProgress = Math.min(Math.max(rawProgress, 0), 1);
    targetFrame = targetProgress * (TOTAL_FRAMES - 1);
    prioritizeAroundFrame(targetFrame);

    // Navbar state
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  }

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  if (typeof ResizeObserver === 'function') {
    new ResizeObserver(updateScrollProgress).observe(document.body);
  }

  // --- Milestone & HUD Updates ---
  function updateMilestones(progress, frameIndex) {
    const clampedProgress = Math.min(Math.max(progress, 0), 1);
    const pctInt = Math.round(clampedProgress * 100);


    // Continuous Milestone Coverage (Zero Gaps)
    if (milestones && milestones.length > 0) {
      milestones.forEach((el) => {
        const start = parseFloat(el.getAttribute('data-start'));
        const end = parseFloat(el.getAttribute('data-end'));

        const isVisible = (clampedProgress >= start && clampedProgress <= end) ||
                          (start === 0.75 && clampedProgress >= 0.75);

        if (isVisible) {
          if (!el.classList.contains('active')) el.classList.add('active');
        } else {
          if (el.classList.contains('active')) el.classList.remove('active');
        }
      });
    }
  }

  // --- Main Animation Loop (rAF with sub-pixel Lerp) ---
  function animationLoop() {
    currentProgress += (targetProgress - currentProgress) * LERP_FACTOR;
    currentFrame += (targetFrame - currentFrame) * LERP_FACTOR;

    const activeFrame = Math.round(currentFrame);

    if (activeFrame !== lastDrawnFrame) {
      renderNearestFrame(activeFrame);
    }

    updateMilestones(currentProgress, activeFrame);

    requestAnimationFrame(animationLoop);
  }


  // --- Smooth Anchor Navigation ---
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // --- Copy Email Clipboard Action ---
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const email = copyEmailBtn.getAttribute('data-email');
      if (navigator.clipboard) {
        navigator.clipboard.writeText(email).then(() => {
          if (copyBtnText) copyBtnText.textContent = 'Copied!';
          setTimeout(() => {
            if (copyBtnText) copyBtnText.textContent = 'Copy Email';
          }, 2000);
        }).catch(() => {
          window.prompt('Copy email:', email);
        });
      } else {
        window.prompt('Copy email:', email);
      }
    });
  }

  // --- Mobile Navigation Drawer Controller ---
  const mobileNavToggle = document.getElementById('mobile-nav-toggle');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
  const mobileNavBackdrop = document.getElementById('mobile-nav-backdrop');
  const mobileNavClose = document.getElementById('mobile-nav-close');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function openMobileNav() {
    if (!mobileNavDrawer) return;
    mobileNavDrawer.classList.add('open');
    mobileNavDrawer.setAttribute('aria-hidden', 'false');
    if (mobileNavToggle) {
      mobileNavToggle.classList.add('active');
      mobileNavToggle.setAttribute('aria-expanded', 'true');
    }
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    if (!mobileNavDrawer) return;
    mobileNavDrawer.classList.remove('open');
    mobileNavDrawer.setAttribute('aria-hidden', 'true');
    if (mobileNavToggle) {
      mobileNavToggle.classList.remove('active');
      mobileNavToggle.setAttribute('aria-expanded', 'false');
    }
    document.body.style.overflow = '';
  }

  if (mobileNavToggle) {
    mobileNavToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (mobileNavDrawer && mobileNavDrawer.classList.contains('open')) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });
  }

  if (mobileNavClose) {
    mobileNavClose.addEventListener('click', closeMobileNav);
  }

  if (mobileNavBackdrop) {
    mobileNavBackdrop.addEventListener('click', closeMobileNav);
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMobileNav();
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNavDrawer && mobileNavDrawer.classList.contains('open')) {
      closeMobileNav();
    }
  });

  // --- Active Nav Link on Scroll ---
  const sections = document.querySelectorAll('section[id]');
  function highlightNavOnScroll() {
    const scrollY = window.pageYOffset;
    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
        mobileNavLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }
  window.addEventListener('scroll', highlightNavOnScroll, { passive: true });

  // --- GitHub Live API Telemetry Sync ---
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
    'gangasagar5928.github.io': 'Personal engineering portfolio website showcasing hardware architectures, DSP pipelines, and embedded systems.',
    'FrostCapsule': 'Privacy-first Android Sound Capsule analytics with Snell\'s Law Crystal Frost AGSL shaders & KDE Connect sync.',
    'NIRDHVANI': 'Tactical dual-sensor adaptive noise cancellation for 120dB+ battlefield artillery noise using throat piezo & TinyML.',
    'faujiniwas': 'Zero-brokerage housing & transit relocation network for Indian Armed Forces personnel across 62+ military cantonments.',
    'Eloqui': '100% offline AI speaking coach running Whisper STT + llama.cpp + Piper TTS via native C++ FFI on Android (46/46 tests).',
    'ScrapMandi': 'B2B scrap exchange marketplace connecting verified Delhi NCR vendors and steel mills with Razorpay escrow verification.',
    'VARUNA-SDS': 'Software-Defined Subsea Acoustic Waveform Synthesizer with real-time DDS & LFM chirp modulation (7.6 cm resolution).',
    'Dharma-Daily': '100% offline Vedic Panchang (455-day Drik Siddhanta calendar) & scriptures app with 360KB+ verified data.',
    'Skyguard-AI': 'Intelligent real-time anomaly detection & predictive maintenance for AWS weather stations.',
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

  async function syncGitHubData() {
    // 1. Live Profile & Repositories Sync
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
          // Filter out special profile repo
          const filtered = repos.filter(r => r.name !== 'gangasagar5928');
          container.innerHTML = filtered.map(r => {
            const color = langColors[r.language] || '#888888';
            const desc = r.description || repoDescriptions[r.name] || 'Open-source engineering project & research repository.';
            return `
              <div class="repo-tile glass-panel">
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
    } catch (err) {
      // Graceful degradation: keeps static fallback content
      console.log('GitHub API offline or rate-limited. Static fallback active.');
    }

    // 2. Live Contributions & Active Streak Telemetry Sync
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
        const heroContribsText = document.getElementById('hero-contribs-text');
        const skillPillContribs = document.getElementById('skill-pill-contribs');

        if (total > 0 && contribsEl) {
          contribsEl.textContent = `${total.toLocaleString()}+ Contributions`;
        }
        if (streak > 0) {
          if (streakEl) streakEl.textContent = `${streak}-Day Streak`;
          if (streakLiveText) streakLiveText.textContent = `${streak}-DAY ACTIVE STREAK`;
        }
        if (total > 0 && streak > 0) {
          if (heroContribsText) heroContribsText.textContent = `${total.toLocaleString()}+ GitHub Commits (${streak}-Day Streak)`;
          if (skillPillContribs) skillPillContribs.textContent = `${total.toLocaleString()}+ Contributions (${streak}-Day Streak)`;
        }
      }
    } catch (e) {
      console.log('Contributions telemetry sync fallback active.');
    }
  }

  syncGitHubData();

  // --- Initialize Application ---
  if (canvas) {
    preloadImages();
    updateScrollProgress();
    requestAnimationFrame(animationLoop);
  }

})();
