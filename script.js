/* =====================================================================
   CONFIG — EDIT ALL YOUR PERSONAL CONTENT RIGHT HERE
   - Use relative paths for photos inside /assets (e.g. "assets/photo1.jpg")
   - Leave a photo path as "" to keep the styled "Add photo" placeholder
   - Paste only the YouTube Video ID for youtubeId (e.g. "jfKfPfyJRdk")
   ===================================================================== */
const CONFIG = {
  herName: "[HER NAME]",
  myName: "[MY NAME]",

  // Sound effects start ON by default
  soundEnabledByDefault: true,

  letter: {
    // Use {{HER_NAME}} and {{MY_NAME}} tokens or write names directly
    text:
      "Hi {{HER_NAME}}, before 2026 ends, I want to thank you for the conversations, the laughs, and for letting me get to know you. I'm not rushing anything. I just hope 2027 is kind to you, and that I get to keep showing you I'm serious. Happy New Year! - {{MY_NAME}}",
    typingSpeedMs: 28,
    photos: [
      { src: "", caption: "A favorite moment" },
      { src: "", caption: "One to remember" },
      { src: "", caption: "Here's to 2027" }
    ]
  },

  // 6 short notes revealed one by one when tapping the bouquet flowers
  flowers: [
    "I still smile whenever I notice a new message from you.",
    "Thank you for being easy to talk to, even on busy days.",
    "Your laugh genuinely makes my whole day feel lighter.",
    "No pressure, no rush—I just really value getting to know you.",
    "Pink and aqua for you, because even the little details matter.",
    "I'd really like to keep earning your trust as 2027 unfolds."
  ],

  song: {
    title: "Add your song title",
    artist: "Artist name",
    youtubeId: "", // Example: "jfKfPfyJRdk" (leave empty for placeholder)
    note:
      "This song made me think of you—quiet, warm, and easy to listen to. Whenever you want to unwind, I hope it brings a small smile.",
    photoStrips: [
      { src: "", label: "Night sky" },
      { src: "", label: "Good memories" }
    ]
  },

  // Revealed one at a time in sparks across the night sky
  wishes: [
    "May 2027 bring you gentle mornings, peaceful nights, and fewer heavy days.",
    "I hope every quiet goal you've been working toward starts blooming this year.",
    "May you always be surrounded by people who appreciate your warmth and kindness.",
    "Wishing you good health, calm energy, and plenty of unexpected little wins.",
    "I hope we get to share more honest conversations and easy laughs this year.",
    "Whenever you're ready, I'd be glad to keep showing you how sincere I am."
  ]
};

/* =====================================================================
   CONSTANTS & UTILITIES
   ===================================================================== */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const PALETTE = {
  aqua: "#85CED1",
  aquaSoft: "#C8F1F2",
  pink: "#F7A8C4",
  pinkSoft: "#FFD7E6",
  gold: "#E8C97E",
  goldHot: "#FFF1C1",
  cream: "#FFF8EE"
};
const BURST_COLORS = [PALETTE.aqua, PALETTE.pink, PALETTE.gold, PALETTE.cream, PALETTE.pinkSoft, PALETTE.aquaSoft];
const SHELL_TYPES = ["peony", "chrysanthemum", "willow", "ring", "heart"];

function resolveTokens(str) {
  return String(str || "")
    .replaceAll("{{HER_NAME}}", CONFIG.herName)
    .replaceAll("{{MY_NAME}}", CONFIG.myName);
}

function isSafeMediaPath(url) {
  if (!url || typeof url !== "string") return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  return !/^(javascript|data|vbscript):/i.test(trimmed);
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const n = parseInt(clean, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function rgba(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r},${g},${b},${alpha})`;
}

function createPhotoSlot(src, alt) {
  const slot = document.createElement("div");
  slot.className = "photo-slot";

  const placeholder = document.createElement("div");
  placeholder.className = "photo-placeholder";
  placeholder.innerHTML = `
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <circle cx="9" cy="10" r="1.8" />
      <path d="M21 16l-5-5-4 4-2-2-7 7" />
    </svg>
    <span>Add photo</span>
  `;
  slot.appendChild(placeholder);

  if (isSafeMediaPath(src)) {
    const img = document.createElement("img");
    img.src = src.trim();
    img.alt = alt || "Photo";
    img.loading = "lazy";
    img.addEventListener("load", () => slot.classList.add("has-photo"));
    img.addEventListener("error", () => {
      slot.classList.remove("has-photo");
      img.remove();
    });
    slot.appendChild(img);
  }
  return slot;
}

/* =====================================================================
   AUDIO ENGINE (Web Audio API — booms, whistles, crackles, cheers)
   On by default (persisted in localStorage); unlocked on Tap to begin.
   Master gain guarantees instant mute across all playing & finale sounds.
   SFX gain ducks smoothly while the YouTube song plays.
   ===================================================================== */
const SOUND_STORAGE_KEY = "nye2027_sound_enabled";

function loadSoundPreference() {
  try {
    const saved = window.localStorage.getItem(SOUND_STORAGE_KEY);
    if (saved === "true") return true;
    if (saved === "false") return false;
  } catch {
    // Ignore storage errors (private mode / restricted context)
  }
  return Boolean(CONFIG.soundEnabledByDefault);
}

function saveSoundPreference(enabled) {
  try {
    window.localStorage.setItem(SOUND_STORAGE_KEY, enabled ? "true" : "false");
  } catch {
    // Ignore storage errors
  }
}

const AudioFX = {
  enabled: loadSoundPreference(),
  hasBegun: false,
  songPlaying: false,
  quietMode: false, // mirrors songPlaying for compatibility
  ctx: null,
  masterGain: null,
  sfxGain: null,
  compressor: null,
  noiseBuffer: null,
  MASTER_VOLUME: 0.85,
  DUCK_VOLUME: 0.08,
  _stateBound: false,
  _resumePending: false,

  isAudibleState() {
    if (!this.enabled) return false;
    if (this.hasBegun && !document.hidden && this.ctx && !this._resumePending) {
      return this.ctx.state === "running";
    }
    return true;
  },

  canPlay() {
    return this.enabled && !document.hidden && Boolean(this.ctx);
  },

  ensure() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!this.ctx && AC) {
      this.ctx = new AC();

      // Routing: sources -> sfxGain (YouTube ducking) -> masterGain (instant mute) -> compressor -> destination
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.setValueAtTime(this.songPlaying ? this.DUCK_VOLUME : 1.0, this.ctx.currentTime);

      this.masterGain = this.ctx.createGain();
      const targetMaster = this.enabled && !document.hidden ? this.MASTER_VOLUME : 0;
      this.masterGain.gain.setValueAtTime(targetMaster, this.ctx.currentTime);

      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.setValueAtTime(-14, this.ctx.currentTime);
      this.compressor.knee.setValueAtTime(18, this.ctx.currentTime);
      this.compressor.ratio.setValueAtTime(4, this.ctx.currentTime);
      this.compressor.attack.setValueAtTime(0.005, this.ctx.currentTime);
      this.compressor.release.setValueAtTime(0.15, this.ctx.currentTime);

      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.compressor);
      this.compressor.connect(this.ctx.destination);

      // Pre-build 2s white noise buffer for launch whooshes, booms, crackles & cheers
      const len = Math.floor(this.ctx.sampleRate * 2.0);
      this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    }

    if (this.ctx && !this._stateBound) {
      this._stateBound = true;
      this.ctx.addEventListener("statechange", () => {
        if (this.ctx && this.ctx.state === "running") {
          this._resumePending = false;
        }
        updateSoundButtonUI();
      });
    }

    if (
      this.ctx &&
      !document.hidden &&
      (this.ctx.state === "suspended" || this.ctx.state === "interrupted")
    ) {
      this._resumePending = true;
      this.ctx
        .resume()
        .catch(() => {})
        .finally(() => {
          this._resumePending = false;
          updateSoundButtonUI();
        });
    }

    return this.ctx;
  },

  unlock() {
    const ctx = this.ensure();
    if (!ctx) return null;
    // Play a 1-sample silent buffer synchronously to unlock iOS Safari reliably
    try {
      const silentBuf = ctx.createBuffer(1, 1, ctx.sampleRate);
      const src = ctx.createBufferSource();
      src.buffer = silentBuf;
      src.connect(ctx.destination);
      src.start(0);
    } catch {
      // Safe to ignore if already unlocked
    }
    this.applyGainState(true);
    updateSoundButtonUI();
    return ctx;
  },

  applyGainState(instant = false) {
    if (!this.ctx || !this.masterGain || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const targetMaster = this.enabled && !document.hidden ? this.MASTER_VOLUME : 0;
    const targetSfx = this.songPlaying ? this.DUCK_VOLUME : 1.0;

    this.masterGain.gain.cancelScheduledValues(now);
    if (targetMaster === 0 || instant) {
      this.masterGain.gain.setValueAtTime(targetMaster, now);
    } else {
      this.masterGain.gain.setTargetAtTime(targetMaster, now, 0.02);
    }

    this.sfxGain.gain.cancelScheduledValues(now);
    if (instant) {
      this.sfxGain.gain.setValueAtTime(targetSfx, now);
    } else {
      this.sfxGain.gain.setTargetAtTime(targetSfx, now, this.songPlaying ? 0.12 : 0.25);
    }
  },

  setEnabled(next) {
    this.enabled = Boolean(next);
    saveSoundPreference(this.enabled);

    if (this.enabled) {
      if (this.hasBegun && !document.hidden) {
        this.ensure();
      } else if (this.ctx && !document.hidden && (this.ctx.state === "suspended" || this.ctx.state === "interrupted")) {
        this.ensure();
      }
      this.applyGainState(true);
    } else {
      // Instant mute of everything already playing, including the grand finale
      this.applyGainState(true);
    }

    updateSoundButtonUI();
  },

  setSongPlaying(playing) {
    const next = Boolean(playing);
    if (this.songPlaying === next) return;
    this.songPlaying = next;
    this.quietMode = next;
    this.applyGainState(false);
  },

  onVisibilityChange(forceHide = false) {
    const hidden = forceHide || document.hidden;
    if (hidden) {
      // Immediately silence & suspend all audio and pause the YouTube song
      pauseYouTubeSong();
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(0, now);
      }
      if (this.ctx && this.ctx.state === "running") {
        this.ctx.suspend().catch(() => {});
      }
      updateSoundButtonUI();
    } else {
      if (this.hasBegun && this.enabled) {
        this.ensure();
        this.applyGainState(false);
      } else {
        this.applyGainState(true);
      }
      updateSoundButtonUI();
    }
  },

  vol(base) {
    if (!this.canPlay()) return 0;
    return base;
  },

  playWhistle(strength = 1, duration = 0.58) {
    const v = this.vol(0.022 * Math.min(strength, 1.45));
    if (v <= 0.001 || !this.sfxGain) return;
    const ctx = this.ctx;
    if (!ctx) return;

    const dur = Math.max(0.32, Math.min(1.1, duration));
    const now = ctx.currentTime;

    // Gentle rising whistle tone matched to rocket flight time
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(420 + Math.random() * 140, now);
    osc.frequency.exponentialRampToValueAtTime(1180 + Math.random() * 260, now + dur * 0.94);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(v, now + Math.min(0.08, dur * 0.2));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + dur + 0.03);

    // Subtle airy launch whoosh
    if (this.noiseBuffer) {
      const whoosh = ctx.createBufferSource();
      whoosh.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(900, now);
      bp.frequency.exponentialRampToValueAtTime(2200, now + dur * 0.85);
      bp.Q.setValueAtTime(1.6, now);

      const wGain = ctx.createGain();
      wGain.gain.setValueAtTime(0.0001, now);
      wGain.gain.linearRampToValueAtTime(v * 0.65, now + 0.05);
      wGain.gain.exponentialRampToValueAtTime(0.0001, now + dur * 0.92);

      whoosh.connect(bp);
      bp.connect(wGain);
      wGain.connect(this.sfxGain);
      whoosh.start(now, Math.random() * 0.5, dur);
    }
  },

  playBoom(size = 1, shell = "peony") {
    const v = this.vol(0.135 * Math.min(size, 1.55));
    if (v <= 0.002 || !this.sfxGain) return;
    const ctx = this.ctx;
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;

    // Sub thump
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(98 / Math.sqrt(Math.max(0.7, size)), now);
    osc.frequency.exponentialRampToValueAtTime(28, now + 0.45);
    oscGain.gain.setValueAtTime(v * 0.88, now);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
    osc.connect(oscGain);
    oscGain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.52);

    // Lowpass boom rumble
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(shell === "ring" ? 760 : 620, now);
    filter.frequency.exponentialRampToValueAtTime(105, now + 0.72);
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(v * 0.72, now);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.78);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(this.sfxGain);
    noise.start(now, Math.random() * 0.5, 0.8);

    // High-frequency crackle sparks synced with visual spark expansion
    const isLongCrackle = shell === "willow" || shell === "sparkText";
    const crackleCount = Math.min(8, Math.floor((isLongCrackle ? 4 : 2.5) + size * 2.2));
    for (let i = 0; i < crackleCount; i++) {
      const delay = 0.06 + i * (isLongCrackle ? 0.085 : 0.065) + Math.random() * 0.08;
      const crackLen = 0.06 + Math.random() * 0.04;
      const cSrc = ctx.createBufferSource();
      cSrc.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(2500 + Math.random() * 2100, now + delay);
      bp.Q.setValueAtTime(2.6, now + delay);
      const cGain = ctx.createGain();
      cGain.gain.setValueAtTime(v * (isLongCrackle ? 0.28 : 0.23), now + delay);
      cGain.gain.exponentialRampToValueAtTime(0.0001, now + delay + crackLen);
      cSrc.connect(bp);
      bp.connect(cGain);
      cGain.connect(this.sfxGain);
      cSrc.start(now + delay, Math.random(), crackLen + 0.01);
    }
  },

  playChime() {
    const v = this.vol(0.045);
    if (v <= 0.001 || !this.sfxGain) return;
    const ctx = this.ctx;
    if (!ctx) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const now = ctx.currentTime + i * 0.075;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(v, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.47);
    });
  },

  playBloom() {
    const v = this.vol(0.04);
    if (v <= 0.001 || !this.sfxGain) return;
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(587.33, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.28);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(v, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.38);
  },

  playCheer() {
    const v = this.vol(0.075);
    if (v <= 0.001 || !this.sfxGain) return;
    const ctx = this.ctx;
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;
    // Soft warm crowd swell built from two detuned bandpass noise beds
    [680, 1280].forEach((freq) => {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      src.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(freq, now);
      bp.frequency.linearRampToValueAtTime(freq * 1.18, now + 1.1);
      bp.frequency.linearRampToValueAtTime(freq * 0.92, now + 2.6);
      bp.Q.setValueAtTime(1.1, now);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(v, now + 0.55);
      g.gain.linearRampToValueAtTime(v * 0.85, now + 1.6);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);

      src.connect(bp);
      bp.connect(g);
      g.connect(this.sfxGain);
      src.start(now, Math.random());
      src.stop(now + 2.85);
    });
  }
};

/* =====================================================================
   CINEMATIC WORLD ENGINE (60fps layered canvas)
   1. Deep navy -> aqua & pink horizon sky, stars, moon, drifting clouds
   2. Realistic fireworks (peony, chrysanthemum, willow, ring, heart) + sky/building illumination
   3. 3-layer pre-rendered city skyline + blinking windows + water reflection
   4. Detailed natural human crowd silhouettes with phones, couples, kids on shoulders & sparklers
   5. Spark text ("2027" opening + wish text), drifting flower petals, hold-to-charge ring
   ===================================================================== */
const World = {
  canvas: null,
  ctx: null,
  width: 0,
  height: 0,
  dpr: 1,
  horizonY: 0,
  waterY: 0,
  isMobile: false,
  maxParticles: 460,

  // Offscreen cached layers
  skylineCanvas: null,
  skylineCtx: null,
  skylineReflectCanvas: null,
  skylineReflectCtx: null,

  // Scene data
  stars: [],
  clouds: [],
  blinkingWindows: [],
  beacons: [],
  crowd: [],

  // Dynamic entities
  rockets: [],
  particles: [],
  sparkTexts: [],
  flashes: [],
  petals: [],
  sparklerSparks: [],

  // Parallax & hold-to-charge state
  parallaxX: 0,
  parallaxY: 0,
  targetParallaxX: 0,
  targetParallaxY: 0,
  charge: null, // { x, y, startTime }

  // Timers & state
  rafId: null,
  lastTime: 0,
  elapsed: 0,
  autoLaunchTimer: 1.4,
  finaleActive: false,
  finaleTimer: 0,
  crowdCheerLevel: 0,
  petalsEnabled: false,
  paused: false,

  init() {
    this.canvas = document.getElementById("world-canvas");
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext("2d");

    this.skylineCanvas = document.createElement("canvas");
    this.skylineCtx = this.skylineCanvas.getContext("2d");
    this.skylineReflectCanvas = document.createElement("canvas");
    this.skylineReflectCtx = this.skylineReflectCanvas.getContext("2d");

    this.resize();
    window.addEventListener("resize", () => this.resize(), { passive: true });
    document.addEventListener("visibilitychange", () => this.onVisibilityChange());
    window.addEventListener("pointermove", (e) => {
      this.targetParallaxX = (e.clientX / Math.max(1, this.width) - 0.5) * 2;
      this.targetParallaxY = (e.clientY / Math.max(1, this.height) - 0.5) * 2;
    }, { passive: true });

    this.startLoop();
  },

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.isMobile = this.width < 680;
    this.dpr = Math.min(window.devicePixelRatio || 1, this.isMobile ? 1.5 : 2);
    this.maxParticles = this.isMobile ? 250 : 460;

    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    // Horizon & water placement tuned for phones & widescreens
    this.horizonY = this.height * (this.isMobile ? 0.78 : 0.77);
    this.waterY = this.height * (this.isMobile ? 0.85 : 0.835);

    this.buildStars();
    this.buildClouds();
    this.buildSkylineCache();
    this.buildCrowd();
    this.seedPetals();
  },

  buildStars() {
    const rand = mulberry32(2027);
    const count = this.isMobile ? 75 : 155;
    this.stars = [];
    for (let i = 0; i < count; i++) {
      const tintPick = rand();
      const color =
        tintPick < 0.16 ? PALETTE.aquaSoft :
        tintPick < 0.30 ? PALETTE.pinkSoft :
        tintPick < 0.45 ? PALETTE.goldHot :
        PALETTE.cream;
      this.stars.push({
        x: rand() * this.width,
        y: rand() * (this.horizonY * 0.92),
        r: 0.6 + rand() * 1.55,
        alpha: 0.35 + rand() * 0.6,
        twinkleSpeed: 1.2 + rand() * 2.6,
        phase: rand() * Math.PI * 2,
        color
      });
    }
  },

  buildClouds() {
    const rand = mulberry32(4207);
    this.clouds = [];
    const count = this.isMobile ? 5 : 8;
    for (let i = 0; i < count; i++) {
      const puffs = [];
      const puffCount = 4 + Math.floor(rand() * 3);
      for (let p = 0; p < puffCount; p++) {
        puffs.push({
          ox: (p - puffCount / 2) * (36 + rand() * 24),
          oy: (rand() - 0.5) * 18,
          rx: 52 + rand() * 68,
          ry: 18 + rand() * 22
        });
      }
      this.clouds.push({
        x: rand() * (this.width + 260) - 130,
        y: this.horizonY * (0.18 + rand() * 0.58),
        speed: 4 + rand() * 8,
        alpha: 0.06 + rand() * 0.08,
        puffs
      });
    }
  },

  /* Pre-render 3 depth layers of detailed skyline buildings + reflection */
  buildSkylineCache() {
    const w = this.width;
    const h = this.height;
    const skylineTop = Math.floor(this.horizonY - Math.min(260, h * 0.36));
    const skylineH = Math.max(120, Math.ceil(this.waterY - skylineTop + 2));

    this.skylineOffsetY = skylineTop;
    this.skylineCanvas.width = w;
    this.skylineCanvas.height = skylineH;
    const sctx = this.skylineCtx;
    sctx.clearRect(0, 0, w, skylineH);

    this.blinkingWindows = [];
    this.beacons = [];

    const layers = [
      {
        seed: 101,
        baseColor: "#142A40",
        haze: "rgba(133, 206, 209, 0.24)",
        minW: this.isMobile ? 22 : 34,
        maxW: this.isMobile ? 48 : 74,
        minH: skylineH * 0.24,
        maxH: skylineH * 0.68,
        litChance: 0.16,
        detail: false
      },
      {
        seed: 202,
        baseColor: "#0E2033",
        haze: "rgba(247, 168, 196, 0.11)",
        minW: this.isMobile ? 24 : 38,
        maxW: this.isMobile ? 54 : 84,
        minH: skylineH * 0.32,
        maxH: skylineH * 0.82,
        litChance: 0.24,
        detail: true
      },
      {
        seed: 303,
        baseColor: "#071222",
        haze: null,
        minW: this.isMobile ? 26 : 42,
        maxW: this.isMobile ? 58 : 92,
        minH: skylineH * 0.26,
        maxH: skylineH * 0.90,
        litChance: 0.30,
        detail: true
      }
    ];

    layers.forEach((layer, li) => {
      const rand = mulberry32(layer.seed + w);
      let x = -12;
      while (x < w + 16) {
        const bw = layer.minW + rand() * (layer.maxW - layer.minW);
        const bh = layer.minH + rand() * (layer.maxH - layer.minH);
        const bx = Math.round(x);
        const by = Math.round(skylineH - bh);
        const roofType = rand();

        // Building body
        sctx.fillStyle = layer.baseColor;
        sctx.fillRect(bx, by, Math.ceil(bw), Math.ceil(bh + 2));

        // Varied architectural tops
        if (roofType < 0.20) {
          // Stepped setback crown
          const stepW = bw * 0.66;
          const stepH = 12 + rand() * 18;
          sctx.fillRect(bx + (bw - stepW) / 2, by - stepH, stepW, stepH + 2);
          if (rand() > 0.45) {
            const spireH = 18 + rand() * 28;
            const sx = bx + bw / 2;
            sctx.fillRect(sx - 1.2, by - stepH - spireH, 2.4, spireH);
            if (layer.detail) {
              this.beacons.push({
                x: sx,
                y: skylineTop + by - stepH - spireH,
                phase: rand() * Math.PI * 2,
                color: rand() > 0.35 ? "#FF6B8A" : PALETTE.goldHot
              });
            }
          }
        } else if (roofType < 0.36) {
          // Slanted modern glass roof
          sctx.beginPath();
          sctx.moveTo(bx, by + 1);
          sctx.lineTo(bx + bw, by - 14 - rand() * 16);
          sctx.lineTo(bx + bw, by + 2);
          sctx.closePath();
          sctx.fill();
        } else if (roofType < 0.48) {
          // Domed civic/hotel top
          sctx.beginPath();
          sctx.arc(bx + bw / 2, by + 1, bw * 0.32, Math.PI, 0);
          sctx.fill();
          if (layer.detail) {
            sctx.fillRect(bx + bw / 2 - 1, by - bw * 0.32 - 14, 2, 16);
          }
        } else if (roofType < 0.62 && layer.detail) {
          // Rooftop mechanical box / water tower / antenna
          const boxW = bw * 0.34;
          sctx.fillRect(bx + bw * 0.2, by - 9, boxW, 10);
          const antX = bx + bw * 0.72;
          const antH = 14 + rand() * 20;
          sctx.fillRect(antX, by - antH, 1.5, antH);
          this.beacons.push({
            x: antX + 0.75,
            y: skylineTop + by - antH,
            phase: rand() * Math.PI * 2,
            color: rand() > 0.4 ? "#FF6B8A" : PALETTE.aqua
          });
        }

        // Subtle rim glow accent along top edge of front buildings
        if (li === 2) {
          sctx.fillStyle = "rgba(133, 206, 209, 0.14)";
          sctx.fillRect(bx, by, Math.ceil(bw), 1.4);
        }

        // Lit windows grid
        const winW = li === 0 ? 2 : 2.6;
        const winH = li === 0 ? 2.5 : 3.2;
        const colGap = li === 0 ? 6 : 7.5;
        const rowGap = li === 0 ? 7.5 : 9;
        const padX = 5;
        const padY = 8;

        for (let wy = by + padY; wy < skylineH - 12; wy += rowGap) {
          for (let wx = bx + padX; wx < bx + bw - padX - winW; wx += colGap) {
            if (rand() < layer.litChance) {
              const p = rand();
              const winColor =
                p < 0.62 ? "#FFE5B4" :
                p < 0.80 ? "#9DE0E3" :
                p < 0.92 ? "#F9C0D6" :
                "#FFF7E0";
              const alpha = (li === 0 ? 0.3 : li === 1 ? 0.52 : 0.74) * (0.55 + rand() * 0.45);
              sctx.fillStyle = rgba(winColor, alpha);
              sctx.fillRect(wx, wy, winW, winH);

              if (li >= 1 && rand() < 0.06) {
                this.blinkingWindows.push({
                  x: wx,
                  y: skylineTop + wy,
                  w: winW,
                  h: winH,
                  color: winColor,
                  speed: 0.4 + rand() * 1.1,
                  phase: rand() * Math.PI * 2
                });
              }
            }
          }
        }

        // Soft atmospheric haze gradient over far/mid layers
        if (layer.haze && li < 2) {
          const hg = sctx.createLinearGradient(0, skylineH - bh, 0, skylineH);
          hg.addColorStop(0, "rgba(0,0,0,0)");
          hg.addColorStop(1, layer.haze);
          sctx.fillStyle = hg;
          sctx.fillRect(bx, by, Math.ceil(bw), Math.ceil(bh));
        }

        x += bw - 2 + rand() * (li === 2 ? 12 : 6);
      }
    });

    // Waterfront embankment light bar
    const emGrad = sctx.createLinearGradient(0, skylineH - 4, 0, skylineH);
    emGrad.addColorStop(0, "rgba(232, 201, 126, 0.35)");
    emGrad.addColorStop(1, "rgba(133, 206, 209, 0.55)");
    sctx.fillStyle = emGrad;
    sctx.fillRect(0, skylineH - 2, w, 2);

    // Pre-render flipped reflection canvas
    this.skylineReflectCanvas.width = w;
    this.skylineReflectCanvas.height = Math.max(40, Math.ceil(h - this.waterY));
    const rctx = this.skylineReflectCtx;
    rctx.clearRect(0, 0, w, this.skylineReflectCanvas.height);
    rctx.save();
    rctx.scale(1, -0.52);
    rctx.globalAlpha = 0.36;
    rctx.drawImage(this.skylineCanvas, 0, -skylineH);
    rctx.restore();
  },

  /* Varied natural human crowd silhouettes along the bottom edge */
  buildCrowd() {
    const rand = mulberry32(8088 + this.width);
    const baseSpacing = this.isMobile ? 25 : 30;
    const count = Math.max(12, Math.floor(this.width / baseSpacing) + 2);
    const people = [];

    for (let i = 0; i < count; i++) {
      const x = (i / Math.max(1, count - 1)) * (this.width + 24) - 12 + (rand() - 0.5) * 14;
      const scale = (this.isMobile ? 0.72 : 0.86) + rand() * 0.30;
      const roll = rand();
      let pose = "relaxed";
      if (roll < 0.24) pose = "cheering";
      else if (roll < 0.44) pose = "oneArm";
      else if (roll < 0.56) pose = "phone";
      else if (roll < 0.65) pose = "sparkler";
      else if (roll < 0.74) pose = "kidOnShoulders";
      else if (roll < 0.86) pose = "couple";

      const hair = ["short", "long", "ponytail", "bun", "cap"][Math.floor(rand() * 5)];
      people.push({
        x,
        scale,
        shoulderW: 11 + rand() * 4,
        torsoH: 30 + rand() * 8,
        headR: 6.4 + rand() * 1.4,
        pose,
        hair,
        phase: rand() * Math.PI * 2,
        speed: 1.8 + rand() * 1.8,
        tilt: (rand() - 0.5) * 0.08,
        z: rand() // slight depth layering
      });
    }
    people.sort((a, b) => a.z - b.z);
    this.crowd = people;
  },

  seedPetals() {
    const rand = mulberry32(5511);
    const count = this.isMobile ? 16 : 26;
    this.petals = [];
    for (let i = 0; i < count; i++) {
      this.petals.push({
        x: rand() * this.width,
        y: rand() * this.height,
        vx: -14 - rand() * 18,
        vy: 18 + rand() * 24,
        rot: rand() * Math.PI * 2,
        vrot: (rand() - 0.5) * 1.8,
        size: 5 + rand() * 5,
        color: i % 3 === 0 ? PALETTE.pink : i % 3 === 1 ? PALETTE.aquaSoft : PALETTE.cream,
        alpha: 0.45 + rand() * 0.35
      });
    }
  },

  /* ==================== FIREWORKS SPAWNERS ==================== */
  launchRocket(targetX, targetY, options = {}) {
    const startX =
      options.startX != null
        ? options.startX
        : targetX + (Math.random() - 0.5) * (this.isMobile ? 60 : 120);
    const startY = this.waterY - 4;
    const clampedTargetY = Math.max(46, Math.min(targetY, this.horizonY - 38));
    const size = options.size || 1;
    const shell = options.shell || SHELL_TYPES[Math.floor(Math.random() * SHELL_TYPES.length)];
    const color = options.color || BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)];
    const color2 = options.color2 || BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)];

    if (prefersReducedMotion) {
      if (options.onBurst) options.onBurst(targetX, clampedTargetY);
      return;
    }

    const rocketDuration = options.duration || (0.62 + Math.random() * 0.25);
    this.rockets.push({
      x: startX,
      y: startY,
      startX,
      startY,
      targetX,
      targetY: clampedTargetY,
      elapsed: 0,
      duration: rocketDuration,
      size,
      shell,
      color,
      color2,
      trail: [],
      onBurst: options.onBurst || null,
      silent: Boolean(options.silent)
    });

    if (!options.silent) {
      AudioFX.playWhistle(size, rocketDuration);
    }
  },

  addParticle(p) {
    if (this.particles.length >= this.maxParticles) {
      this.particles.shift();
    }
    this.particles.push(p);
  },

  addFlash(x, y, color, radius = 260, alpha = 0.28) {
    this.flashes.push({ x, y, color, radius, alpha, maxAlpha: alpha, age: 0, life: 0.72 });
  },

  burstShell(x, y, shell, color, color2, size = 1) {
    const scale = Math.min(1.85, Math.max(0.75, size));
    const baseCount = this.isMobile ? 28 : 48;
    const count = Math.floor(baseCount * scale);

    this.addFlash(x, y, color, (this.isMobile ? 190 : 320) * scale, 0.26 * Math.min(1.4, scale));
    AudioFX.playBoom(scale, shell);

    if (shell === "heart") {
      const hCount = Math.floor((this.isMobile ? 34 : 56) * Math.min(1.4, scale));
      for (let i = 0; i < hCount; i++) {
        const t = (Math.PI * 2 * i) / hCount;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        const speed = (6.8 + Math.random() * 1.1) * scale;
        this.addParticle({
          x,
          y,
          vx: hx * speed,
          vy: hy * speed,
          size: 2.3 + Math.random() * 1.1,
          color: i % 4 === 0 ? PALETTE.goldHot : PALETTE.pink,
          age: 0,
          life: 1.55 + Math.random() * 0.4,
          gravity: 52,
          drag: 0.965,
          flicker: true,
          tail: []
        });
      }
      return;
    }

    if (shell === "ring") {
      const rCount = Math.floor((this.isMobile ? 30 : 48) * scale);
      const tilt = 0.45 + Math.random() * 0.4;
      const angleOffset = (Math.random() - 0.5) * 0.6;
      for (let i = 0; i < rCount; i++) {
        const a = (Math.PI * 2 * i) / rCount;
        const spd = (150 + Math.random() * 14) * scale;
        const px = Math.cos(a) * spd;
        const py = Math.sin(a) * spd * tilt;
        const rx = px * Math.cos(angleOffset) - py * Math.sin(angleOffset);
        const ry = px * Math.sin(angleOffset) + py * Math.cos(angleOffset);
        this.addParticle({
          x,
          y,
          vx: rx,
          vy: ry,
          size: 2.2 + Math.random() * 0.8,
          color: i % 2 === 0 ? color : PALETTE.cream,
          age: 0,
          life: 1.35 + Math.random() * 0.35,
          gravity: 48,
          drag: 0.968,
          flicker: true,
          tail: []
        });
      }
      if (size > 1.25) {
        // Inner core pistil for charged shots
        for (let i = 0; i < 16; i++) {
          const a = (Math.PI * 2 * i) / 16;
          const spd = 68 * scale;
          this.addParticle({
            x,
            y,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd,
            size: 2,
            color: color2,
            age: 0,
            life: 1.0,
            gravity: 50,
            drag: 0.96,
            flicker: true,
            tail: []
          });
        }
      }
      return;
    }

    if (shell === "willow") {
      const wCount = Math.floor((this.isMobile ? 28 : 46) * scale);
      for (let i = 0; i < wCount; i++) {
        const a = (Math.PI * 2 * i) / wCount + (Math.random() - 0.5) * 0.14;
        const spd = (60 + Math.random() * 115) * scale;
        this.addParticle({
          x,
          y,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd - 20,
          size: 2.1 + Math.random() * 0.9,
          color: Math.random() > 0.25 ? PALETTE.gold : PALETTE.goldHot,
          age: 0,
          life: 2.2 + Math.random() * 0.8,
          gravity: 88,
          drag: 0.972,
          flicker: true,
          longTail: true,
          tail: []
        });
      }
      return;
    }

    // Peony or Chrysanthemum
    const isChrys = shell === "chrysanthemum";
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.22;
      const spd = (55 + Math.random() * (isChrys ? 165 : 130)) * scale;
      this.addParticle({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        size: (isChrys ? 2.1 : 2.3) + Math.random() * 1.1,
        color: i % 5 === 0 ? PALETTE.cream : i % 2 === 0 ? color : color2,
        age: 0,
        life: (isChrys ? 1.75 : 1.25) + Math.random() * 0.45,
        gravity: isChrys ? 78 : 66,
        drag: isChrys ? 0.975 : 0.962,
        flicker: true,
        longTail: isChrys,
        tail: []
      });
    }
  },

  /* Form glowing spark text (used for Intro "2027" & Wishes in the sky!) */
  burstSparkText(text, centerX, centerY, options = {}) {
    if (prefersReducedMotion) return;
    const off = document.createElement("canvas");
    const fontSize = options.fontSize || (this.isMobile ? 76 : 128);
    const maxW = Math.min(this.width * 0.86, options.maxWidth || 620);
    off.width = Math.max(240, Math.ceil(maxW));
    off.height = Math.ceil(fontSize * 1.5);
    const octx = off.getContext("2d");

    octx.font = `700 ${fontSize}px "Playfair Display", Georgia, serif`;
    octx.fillStyle = "#FFFFFF";
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    octx.fillText(text, off.width / 2, off.height / 2);

    const img = octx.getImageData(0, 0, off.width, off.height).data;
    const step = this.isMobile ? 5 : 4;
    const points = [];
    for (let y = 0; y < off.height; y += step) {
      for (let x = 0; x < off.width; x += step) {
        if (img[(y * off.width + x) * 4 + 3] > 140) {
          points.push({
            tx: centerX + (x - off.width / 2),
            ty: centerY + (y - off.height / 2),
            x: centerX + (Math.random() - 0.5) * 40,
            y: centerY + (Math.random() - 0.5) * 40,
            color:
              options.color ||
              (Math.random() < 0.36 ? PALETTE.goldHot : Math.random() < 0.68 ? PALETTE.pink : PALETTE.aqua),
            phase: Math.random() * Math.PI * 2,
            size: (this.isMobile ? 1.5 : 1.9) + Math.random() * 1.0,
            driftVx: (Math.random() - 0.5) * 26,
            driftVy: 18 + Math.random() * 28
          });
        }
      }
    }

    // Keep particle count snappy
    const maxPts = this.isMobile ? 220 : 380;
    let sampled = points;
    if (points.length > maxPts) {
      sampled = [];
      const stride = points.length / maxPts;
      for (let i = 0; i < maxPts; i++) {
        sampled.push(points[Math.floor(i * stride)]);
      }
    }

    this.addFlash(centerX, centerY, PALETTE.goldHot, this.isMobile ? 210 : 340, 0.32);
    if (!options.silent) {
      AudioFX.playBoom(1.3, "sparkText");
    }

    this.sparkTexts.push({
      points: sampled,
      age: 0,
      holdDuration: options.holdDuration || 1.7,
      fadeDuration: options.fadeDuration || 1.2
    });
  },

  burstSparklePhrase(cx, cy, color = PALETTE.goldHot) {
    if (prefersReducedMotion) return;
    // Graceful horizontal ribbon of golden-aqua-pink sparks framing the wish text
    const count = this.isMobile ? 26 : 44;
    for (let i = 0; i < count; i++) {
      const frac = i / Math.max(1, count - 1) - 0.5;
      const spreadX = Math.min(this.width * 0.72, 460);
      this.addParticle({
        x: cx + frac * spreadX,
        y: cy + Math.sin(frac * Math.PI * 2) * 16 + (Math.random() - 0.5) * 12,
        vx: frac * 42 + (Math.random() - 0.5) * 20,
        vy: (Math.random() - 0.5) * 24 - 10,
        size: 1.9 + Math.random() * 1.4,
        color: i % 3 === 0 ? color : i % 3 === 1 ? PALETTE.pink : PALETTE.aqua,
        age: 0,
        life: 1.2 + Math.random() * 0.5,
        gravity: 22,
        drag: 0.96,
        flicker: true,
        tail: []
      });
    }
  },

  triggerGrandFinale(durationSec = 7.5) {
    this.finaleActive = true;
    this.finaleTimer = durationSec;
    this.crowdCheerLevel = 1;
    AudioFX.playCheer();
    // Opening volley
    for (let i = 0; i < 3; i++) {
      setTimeout(() => {
        const x = this.width * (0.18 + i * 0.32);
        const y = this.horizonY * (0.24 + Math.random() * 0.24);
        this.launchRocket(x, y, { size: 1.3 + Math.random() * 0.35, shell: i === 1 ? "heart" : "chrysanthemum" });
      }, i * 160);
    }
  },

  /* ==================== ANIMATION LOOP ==================== */
  onVisibilityChange() {
    AudioFX.onVisibilityChange();
    if (document.hidden) {
      this.paused = true;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    } else {
      this.paused = false;
      this.lastTime = performance.now();
      this.startLoop();
    }
  },

  startLoop() {
    if (this.rafId) return;
    this.lastTime = performance.now();
    const loop = (now) => {
      if (this.paused) return;
      const dt = Math.min((now - this.lastTime) / 1000, 0.05);
      this.lastTime = now;
      this.elapsed += dt;
      this.update(dt);
      this.render();
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  },

  update(dt) {
    // Smooth parallax lerp
    this.parallaxX += (this.targetParallaxX - this.parallaxX) * Math.min(1, dt * 3.5);
    this.parallaxY += (this.targetParallaxY - this.parallaxY) * Math.min(1, dt * 3.5);

    // Drift clouds
    for (let i = 0; i < this.clouds.length; i++) {
      const c = this.clouds[i];
      c.x += c.speed * dt;
      if (c.x - 240 > this.width) c.x = -240;
    }

    // Ambient background fireworks
    if (!prefersReducedMotion) {
      if (this.finaleActive) {
        this.finaleTimer -= dt;
        this.crowdCheerLevel = Math.min(1, this.crowdCheerLevel + dt * 2);
        this.autoLaunchTimer -= dt;
        if (this.autoLaunchTimer <= 0) {
          this.autoLaunchTimer = this.isMobile ? 0.55 : 0.36;
          const x = this.width * (0.12 + Math.random() * 0.76);
          const y = this.horizonY * (0.16 + Math.random() * 0.42);
          this.launchRocket(x, y, {
            size: 1.05 + Math.random() * 0.55,
            duration: 0.48 + Math.random() * 0.2
          });
        }
        if (this.finaleTimer <= 0) {
          this.finaleActive = false;
        }
      } else {
        this.crowdCheerLevel = Math.max(0, this.crowdCheerLevel - dt * 0.45);
        this.autoLaunchTimer -= dt;
        if (this.autoLaunchTimer <= 0 && !appState.openingRunning) {
          this.autoLaunchTimer = (this.isMobile ? 2.4 : 1.7) + Math.random() * 1.4;
          const x = this.width * (0.14 + Math.random() * 0.72);
          const y = this.horizonY * (0.18 + Math.random() * 0.4);
          this.launchRocket(x, y, { size: 0.85 + Math.random() * 0.45, silent: AudioFX.songPlaying });
        }
      }
    }

    // Update rockets
    for (let i = this.rockets.length - 1; i >= 0; i--) {
      const r = this.rockets[i];
      r.elapsed += dt;
      const t = Math.min(r.elapsed / r.duration, 1);
      const ease = 1 - Math.pow(1 - t, 2.7);
      const curve = Math.sin(t * Math.PI) * 14 * (r.targetX > r.startX ? 1 : -1);
      r.x = r.startX + (r.targetX - r.startX) * ease + curve * (1 - t);
      r.y = r.startY + (r.targetY - r.startY) * ease;
      r.trail.push({ x: r.x, y: r.y });
      if (r.trail.length > 10) r.trail.shift();

      if (t >= 1) {
        this.rockets.splice(i, 1);
        if (r.onBurst) {
          r.onBurst(r.targetX, r.targetY);
        } else {
          this.burstShell(r.targetX, r.targetY, r.shell, r.color, r.color2, r.size);
        }
      }
    }

    // Update particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.age += dt;
      if (p.age >= p.life) {
        this.particles.splice(i, 1);
        continue;
      }
      const dragFactor = Math.pow(p.drag || 0.965, dt * 60);
      p.vx *= dragFactor;
      p.vy *= dragFactor;
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      if (p.tail) {
        p.tail.push({ x: p.x, y: p.y });
        const maxLen = p.longTail ? 7 : 4;
        if (p.tail.length > maxLen) p.tail.shift();
      }
    }

    // Update spark text formations
    for (let i = this.sparkTexts.length - 1; i >= 0; i--) {
      const st = this.sparkTexts[i];
      st.age += dt;
      const total = st.holdDuration + st.fadeDuration;
      if (st.age >= total) {
        this.sparkTexts.splice(i, 1);
        continue;
      }
      for (let j = 0; j < st.points.length; j++) {
        const pt = st.points[j];
        if (st.age < st.holdDuration) {
          const ease = Math.min(1, dt * 8);
          pt.x += (pt.tx - pt.x) * ease;
          pt.y += (pt.ty - pt.y) * ease;
        } else {
          pt.x += pt.driftVx * dt;
          pt.y += pt.driftVy * dt;
          pt.driftVy += 18 * dt;
        }
      }
    }

    // Update flashes
    for (let i = this.flashes.length - 1; i >= 0; i--) {
      const f = this.flashes[i];
      f.age += dt;
      if (f.age >= f.life) {
        this.flashes.splice(i, 1);
        continue;
      }
      const t = f.age / f.life;
      f.alpha = f.maxAlpha * Math.pow(1 - t, 1.8);
    }

    // Update drifting flower petals (only on Flowers screen)
    if (this.petalsEnabled && !prefersReducedMotion) {
      for (let i = 0; i < this.petals.length; i++) {
        const pt = this.petals[i];
        pt.x += (pt.vx + Math.sin(this.elapsed * 1.4 + i) * 14) * dt;
        pt.y += pt.vy * dt;
        pt.rot += pt.vrot * dt;
        if (pt.y > this.height + 20) {
          pt.y = -20;
          pt.x = Math.random() * this.width;
        }
        if (pt.x < -30) pt.x = this.width + 20;
      }
    }

    // Update handheld sparkler embers
    for (let i = this.sparklerSparks.length - 1; i >= 0; i--) {
      const s = this.sparklerSparks[i];
      s.age += dt;
      if (s.age >= s.life) {
        this.sparklerSparks.splice(i, 1);
        continue;
      }
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 80 * dt;
    }
  },

  render() {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    // 1. Night Sky Gradient (deep navy -> aqua & pink horizon glow)
    const skyGrad = ctx.createLinearGradient(0, 0, 0, this.waterY);
    skyGrad.addColorStop(0.0, "#060D1A");
    skyGrad.addColorStop(0.32, "#0C1D35");
    skyGrad.addColorStop(0.62, "#1C445D");
    skyGrad.addColorStop(0.84, "rgba(133, 206, 209, 0.72)");
    skyGrad.addColorStop(0.95, "rgba(214, 166, 198, 0.85)");
    skyGrad.addColorStop(1.0, "#F7A8C4");
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, this.waterY + 2);

    // Horizon radial aqua/pink ambient pools (full-sky rect so gradients never clip horizontally)
    const glowA = ctx.createRadialGradient(w * 0.25, this.horizonY, 10, w * 0.25, this.horizonY, w * 0.56);
    glowA.addColorStop(0, "rgba(133, 206, 209, 0.36)");
    glowA.addColorStop(0.55, "rgba(133, 206, 209, 0.12)");
    glowA.addColorStop(1, "rgba(133, 206, 209, 0)");
    ctx.fillStyle = glowA;
    ctx.fillRect(0, 0, w, this.waterY);

    const glowP = ctx.createRadialGradient(w * 0.76, this.horizonY, 10, w * 0.76, this.horizonY, w * 0.56);
    glowP.addColorStop(0, "rgba(247, 168, 196, 0.36)");
    glowP.addColorStop(0.55, "rgba(247, 168, 196, 0.12)");
    glowP.addColorStop(1, "rgba(247, 168, 196, 0)");
    ctx.fillStyle = glowP;
    ctx.fillRect(0, 0, w, this.waterY);

    // 2. Twinkling Stars (with subtle parallax)
    const sxOff = -this.parallaxX * 4;
    const syOff = -this.parallaxY * 3;
    for (let i = 0; i < this.stars.length; i++) {
      const s = this.stars[i];
      const twinkle = prefersReducedMotion ? 1 : 0.62 + 0.38 * Math.sin(this.elapsed * s.twinkleSpeed + s.phase);
      ctx.globalAlpha = s.alpha * twinkle;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x + sxOff, s.y + syOff, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 3. Realistic Moon + Atmospheric Halo
    const moonX = w * (this.isMobile ? 0.80 : 0.83) - this.parallaxX * 6;
    const moonY = Math.max(76, h * 0.16) - this.parallaxY * 4;
    const moonR = this.isMobile ? 22 : 31;

    const moonHalo = ctx.createRadialGradient(moonX, moonY, moonR * 0.6, moonX, moonY, moonR * 5.2);
    moonHalo.addColorStop(0, "rgba(255, 246, 224, 0.36)");
    moonHalo.addColorStop(0.35, "rgba(133, 206, 209, 0.12)");
    moonHalo.addColorStop(1, "rgba(133, 206, 209, 0)");
    ctx.fillStyle = moonHalo;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR * 5.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.fillStyle = "#FFF7E2";
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
    ctx.fill();
    // Subtle moon maria texture
    ctx.globalAlpha = 0.09;
    ctx.fillStyle = "#8EA0B5";
    ctx.beginPath();
    ctx.arc(moonX - moonR * 0.25, moonY - moonR * 0.15, moonR * 0.26, 0, Math.PI * 2);
    ctx.arc(moonX + moonR * 0.22, moonY + moonR * 0.18, moonR * 0.3, 0, Math.PI * 2);
    ctx.arc(moonX + moonR * 0.15, moonY - moonR * 0.28, moonR * 0.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 4. Firework Sky Illumination Flashes (under clouds & behind skyline)
    for (let i = 0; i < this.flashes.length; i++) {
      const f = this.flashes[i];
      const g = ctx.createRadialGradient(f.x, f.y, 10, f.x, f.y, f.radius);
      g.addColorStop(0, rgba(f.color, f.alpha));
      g.addColorStop(0.55, rgba(f.color, f.alpha * 0.35));
      g.addColorStop(1, rgba(f.color, 0));
      ctx.fillStyle = g;
      ctx.fillRect(f.x - f.radius, f.y - f.radius, f.radius * 2, f.radius * 2);
    }

    // 5. Drifting Soft Feathered Clouds (reacting gently to firework flashes)
    const cxOff = -this.parallaxX * 10;
    for (let i = 0; i < this.clouds.length; i++) {
      const c = this.clouds[i];
      let tint = null;
      let boost = 0;
      for (let j = 0; j < this.flashes.length; j++) {
        const f = this.flashes[j];
        const dist = Math.hypot(c.x - f.x, c.y - f.y);
        if (dist < f.radius * 1.45 && f.alpha > boost) {
          boost = f.alpha * (1 - dist / (f.radius * 1.45));
          tint = f.color;
        }
      }
      const cloudAlpha = Math.min(0.28, c.alpha * 1.15 + boost * 0.36);
      const baseHex = tint || "#D2E8F0";
      for (let p = 0; p < c.puffs.length; p++) {
        const puff = c.puffs[p];
        const px = c.x + puff.ox + cxOff;
        const py = c.y + puff.oy;
        ctx.save();
        ctx.translate(px, py);
        ctx.scale(1, puff.ry / puff.rx);
        const cg = ctx.createRadialGradient(0, 0, puff.rx * 0.08, 0, 0, puff.rx);
        cg.addColorStop(0, rgba(baseHex, cloudAlpha));
        cg.addColorStop(0.55, rgba(baseHex, cloudAlpha * 0.42));
        cg.addColorStop(1, rgba(baseHex, 0));
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.arc(0, 0, puff.rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // 6. Active Rockets, Sparks & Spark Text (BEHIND skyline bottom edges & foreground UI!)
    this.renderFireworks(ctx);

    // 7. Pre-rendered 3-Layer City Skyline
    ctx.drawImage(this.skylineCanvas, 0, this.skylineOffsetY);

    // Subtle light wash over skyline rim when fireworks burst (feathered top so no hard seam)
    if (this.flashes.length > 0) {
      const topFlash = this.flashes[this.flashes.length - 1];
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const fg = ctx.createLinearGradient(0, this.skylineOffsetY, 0, this.waterY);
      fg.addColorStop(0, "rgba(0,0,0,0)");
      fg.addColorStop(0.55, rgba(topFlash.color, topFlash.alpha * 0.28));
      fg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = fg;
      ctx.fillRect(0, this.skylineOffsetY, w, this.waterY - this.skylineOffsetY);
      ctx.restore();
    }

    // Blinking windows & rooftop safety beacons
    for (let i = 0; i < this.blinkingWindows.length; i++) {
      const bw = this.blinkingWindows[i];
      const on = Math.sin(this.elapsed * bw.speed + bw.phase) > 0.15;
      ctx.fillStyle = on ? rgba(bw.color, 0.85) : "#0B1628";
      ctx.fillRect(bw.x, bw.y, bw.w, bw.h);
    }
    for (let i = 0; i < this.beacons.length; i++) {
      const bc = this.beacons[i];
      const pulse = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(this.elapsed * 2.2 + bc.phase), 3);
      ctx.fillStyle = rgba(bc.color, pulse);
      ctx.beginPath();
      ctx.arc(bc.x, bc.y, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = rgba(bc.color, pulse * 0.3);
      ctx.beginPath();
      ctx.arc(bc.x, bc.y, 6.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // 8. Water Reflection Surface
    this.renderWater(ctx, moonX, moonR);

    // 9. Natural Human Crowd Silhouettes + Live Sparklers
    this.renderCrowd(ctx);

    // 10. Drifting Flower Petals (when on Flowers screen)
    if (this.petalsEnabled) {
      this.renderPetals(ctx);
    }

    // 11. Hold-to-charge ring indicator
    if (this.charge) {
      const held = Math.min(1.5, (performance.now() - this.charge.startTime) / 1000);
      const frac = Math.min(1, held / 1.1);
      const r = 16 + frac * 42;
      ctx.save();
      ctx.strokeStyle = rgba(frac > 0.65 ? PALETTE.pink : PALETTE.aqua, 0.75 + 0.2 * Math.sin(this.elapsed * 18));
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(this.charge.x, this.charge.y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac);
      ctx.stroke();

      ctx.fillStyle = rgba(PALETTE.goldHot, 0.25 + frac * 0.3);
      ctx.beginPath();
      ctx.arc(this.charge.x, this.charge.y, 4 + frac * 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  },

  renderFireworks(ctx) {
    // Rising rockets
    for (let i = 0; i < this.rockets.length; i++) {
      const r = this.rockets[i];
      if (r.trail.length > 1) {
        ctx.save();
        ctx.strokeStyle = rgba(PALETTE.goldHot, 0.68);
        ctx.lineWidth = 2.2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(r.trail[0].x, r.trail[0].y);
        for (let k = 1; k < r.trail.length; k++) ctx.lineTo(r.trail[k].x, r.trail[k].y);
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(r.x, r.y, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Burst sparks with fading tails & flicker
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      const lifeRatio = 1 - p.age / p.life;
      const flicker = p.flicker && lifeRatio < 0.55 ? (Math.random() > 0.32 ? 1 : 0.32) : 1;
      const alpha = Math.max(0, lifeRatio * flicker);

      if (p.tail && p.tail.length > 1) {
        ctx.strokeStyle = rgba(p.color, alpha * 0.55);
        ctx.lineWidth = p.size * (p.longTail ? 0.95 : 0.78);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(p.tail[0].x, p.tail[0].y);
        for (let k = 1; k < p.tail.length; k++) ctx.lineTo(p.tail[k].x, p.tail[k].y);
        ctx.stroke();
      }

      ctx.fillStyle = rgba(p.color, alpha);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * Math.max(0.35, lifeRatio), 0, Math.PI * 2);
      ctx.fill();
    }

    // Spark-text formations ("2027" opening & wishes)
    for (let i = 0; i < this.sparkTexts.length; i++) {
      const st = this.sparkTexts[i];
      const fade =
        st.age < st.holdDuration
          ? 1
          : Math.max(0, 1 - (st.age - st.holdDuration) / st.fadeDuration);
      for (let j = 0; j < st.points.length; j++) {
        const pt = st.points[j];
        const tw = 0.72 + 0.28 * Math.sin(this.elapsed * 9 + pt.phase);
        ctx.fillStyle = rgba(pt.color, fade * tw);
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  },

  renderWater(ctx, moonX, moonR) {
    const w = this.width;
    const h = this.height;
    const wy = this.waterY;
    const waterH = h - wy;

    const wGrad = ctx.createLinearGradient(0, wy, 0, h);
    wGrad.addColorStop(0, "#1C3550");
    wGrad.addColorStop(0.28, "#102238");
    wGrad.addColorStop(1, "#050B16");
    ctx.fillStyle = wGrad;
    ctx.fillRect(0, wy, w, waterH);

    // Flipped skyline reflection
    ctx.drawImage(this.skylineReflectCanvas, 0, wy);

    // Shimmering moon reflection path
    ctx.save();
    for (let y = wy + 4; y < h - 18; y += 7) {
      const depth = (y - wy) / Math.max(1, waterH);
      const rw = (moonR * 1.4) * (0.55 + depth * 1.1) + Math.sin(this.elapsed * 2 + y * 0.14) * 6;
      const rx = moonX + Math.sin(this.elapsed * 1.6 + y * 0.12) * 8;
      ctx.fillStyle = `rgba(255, 244, 210, ${(1 - depth) * 0.22})`;
      ctx.fillRect(rx - rw / 2, y, rw, 2.2);
    }

    // Live firework reflections shimmering on water
    for (let i = 0; i < this.flashes.length; i++) {
      const f = this.flashes[i];
      const rx = f.x;
      const ry = wy + Math.min(waterH * 0.65, (wy - f.y) * 0.28);
      const rg = ctx.createRadialGradient(rx, ry, 4, rx, ry, f.radius * 0.55);
      rg.addColorStop(0, rgba(f.color, f.alpha * 0.72));
      rg.addColorStop(1, rgba(f.color, 0));
      ctx.fillStyle = rg;
      ctx.fillRect(rx - f.radius * 0.6, wy, f.radius * 1.2, waterH);
    }

    // Delicate horizontal water ripples
    ctx.strokeStyle = "rgba(190, 232, 238, 0.08)";
    ctx.lineWidth = 1;
    for (let y = wy + 6; y < h - 10; y += 11) {
      const shift = Math.sin(this.elapsed * 1.3 + y * 0.2) * 14;
      ctx.beginPath();
      ctx.moveTo(shift, y);
      ctx.lineTo(w + shift, y);
      ctx.stroke();
    }
    ctx.restore();
  },

  /* Sculpted human silhouette helper (no stick figures!) */
  drawPerson(ctx, p, baseY, cheerBoost, rimColor) {
    const s = p.scale;
    const bounce =
      prefersReducedMotion
        ? 0
        : Math.abs(Math.sin(this.elapsed * (p.speed + cheerBoost * 4.5) + p.phase)) * (1.2 + cheerBoost * 5.2) * s;
    const sway = prefersReducedMotion ? 0 : Math.sin(this.elapsed * 1.4 + p.phase) * 0.03 + p.tilt;

    ctx.save();
    ctx.translate(p.x, baseY - bounce);
    ctx.rotate(sway);

    const torsoTop = -p.torsoH * s;
    const sw = p.shoulderW * s;
    const hr = p.headR * s;
    const neckY = torsoTop - 2 * s;
    const headY = neckY - hr * 0.92;

    ctx.fillStyle = "#040811";

    // Torso (smooth sloping shoulders to hips)
    ctx.beginPath();
    ctx.moveTo(-sw * 0.88, 6);
    ctx.quadraticCurveTo(-sw * 0.95, torsoTop + 10 * s, -sw, torsoTop + 4 * s);
    ctx.quadraticCurveTo(-sw * 0.55, torsoTop - 3 * s, 0, torsoTop - 2 * s);
    ctx.quadraticCurveTo(sw * 0.55, torsoTop - 3 * s, sw, torsoTop + 4 * s);
    ctx.quadraticCurveTo(sw * 0.95, torsoTop + 10 * s, sw * 0.88, 6);
    ctx.closePath();
    ctx.fill();

    // Neck + Head
    ctx.fillRect(-hr * 0.34, neckY - 2 * s, hr * 0.68, 7 * s);
    ctx.beginPath();
    ctx.arc(0, headY, hr, 0, Math.PI * 2);
    ctx.fill();

    // Varied Hairstyles
    if (p.hair === "long") {
      ctx.beginPath();
      ctx.ellipse(0, headY + hr * 0.3, hr * 1.12, hr * 1.25, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.hair === "ponytail") {
      ctx.beginPath();
      ctx.ellipse(hr * 0.92, headY + hr * 0.25, hr * 0.45, hr * 0.85, 0.45, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.hair === "bun") {
      ctx.beginPath();
      ctx.arc(0, headY - hr * 0.92, hr * 0.46, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.hair === "cap") {
      ctx.beginPath();
      ctx.ellipse(hr * 0.4, headY - hr * 0.32, hr * 1.2, hr * 0.28, -0.1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle rim light from current firework burst
    if (rimColor) {
      ctx.save();
      ctx.strokeStyle = rgba(rimColor, 0.34);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, headY, hr, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
      ctx.restore();
    }

    // Arms helper (tapered limb silhouette)
    const drawArm = (sx, sy, ex, ey, thick) => {
      ctx.lineCap = "round";
      ctx.lineWidth = thick * s;
      ctx.strokeStyle = "#040811";
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.stroke();
    };

    const wave = prefersReducedMotion ? 0 : Math.sin(this.elapsed * (3.2 + cheerBoost * 4) + p.phase) * (5 + cheerBoost * 6) * s;

    if (p.pose === "cheering" || (cheerBoost > 0.35 && p.pose === "relaxed")) {
      drawArm(-sw * 0.86, torsoTop + 5 * s, -sw * 1.32 + wave * 0.4, torsoTop - 22 * s, 5.2);
      drawArm(sw * 0.86, torsoTop + 5 * s, sw * 1.32 - wave * 0.4, torsoTop - 22 * s, 5.2);
    } else if (p.pose === "oneArm") {
      drawArm(sw * 0.85, torsoTop + 5 * s, sw * 1.22 + wave * 0.45, torsoTop - 24 * s, 5.2);
    } else if (p.pose === "phone") {
      const px = sw * 0.92;
      const py = torsoTop - 20 * s + wave * 0.15;
      drawArm(sw * 0.82, torsoTop + 5 * s, px, py, 5);
      // Glowing tiny phone screen
      ctx.fillStyle = "rgba(210, 244, 248, 0.92)";
      ctx.fillRect(px - 2.4, py - 5, 4.8, 7.2);
      ctx.fillStyle = rgba(PALETTE.aquaSoft, 0.25);
      ctx.beginPath();
      ctx.arc(px, py - 1.5, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#040811";
    } else if (p.pose === "sparkler") {
      const hx = sw * 1.22 + wave * 0.25;
      const hy = torsoTop - 22 * s;
      drawArm(sw * 0.84, torsoTop + 5 * s, hx, hy, 5);
      // Wand
      ctx.strokeStyle = "#887A65";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.lineTo(hx + 7 * s, hy - 14 * s);
      ctx.stroke();

      const tipX = hx + 7 * s;
      const tipY = hy - 14 * s;
      // Glowing sparkler star
      ctx.fillStyle = PALETTE.goldHot;
      ctx.beginPath();
      ctx.arc(tipX, tipY, 3 + Math.random() * 1.6, 0, Math.PI * 2);
      ctx.fill();
      if (!prefersReducedMotion && Math.random() < 0.35 && this.sparklerSparks.length < 40) {
        const absX = p.x + tipX;
        const absY = baseY - bounce + tipY;
        this.sparklerSparks.push({
          x: absX,
          y: absY,
          vx: (Math.random() - 0.5) * 44,
          vy: (Math.random() - 0.5) * 44 - 16,
          age: 0,
          life: 0.24 + Math.random() * 0.16
        });
      }
    } else if (p.pose === "kidOnShoulders") {
      // Child perched above shoulders
      const kidY = headY - hr * 0.9;
      ctx.fillRect(-hr * 0.9, kidY - 8 * s, hr * 1.8, 12 * s);
      ctx.beginPath();
      ctx.arc(0, kidY - 12 * s, hr * 0.72, 0, Math.PI * 2);
      ctx.fill();
      drawArm(-hr * 0.8, kidY - 6 * s, -hr * 1.55, kidY - 22 * s + wave * 0.3, 3.4);
      drawArm(hr * 0.8, kidY - 6 * s, hr * 1.55, kidY - 22 * s - wave * 0.3, 3.4);
      // Parent hands holding child's legs
      drawArm(-sw * 0.84, torsoTop + 6 * s, -hr * 0.78, torsoTop - 8 * s, 4.8);
      drawArm(sw * 0.84, torsoTop + 6 * s, hr * 0.78, torsoTop - 8 * s, 4.8);
    } else if (p.pose === "couple") {
      // Companion standing gently beside them
      const cOff = sw * 1.72;
      const cS = s * 0.92;
      ctx.beginPath();
      ctx.moveTo(cOff - sw * 0.78, 6);
      ctx.quadraticCurveTo(cOff - sw * 0.84, torsoTop + 13 * cS, cOff - sw * 0.82, torsoTop + 8 * cS);
      ctx.quadraticCurveTo(cOff, torsoTop + 1 * cS, cOff + sw * 0.82, torsoTop + 8 * cS);
      ctx.quadraticCurveTo(cOff + sw * 0.85, torsoTop + 14 * cS, cOff + sw * 0.78, 6);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cOff, headY + 4 * s, hr * 0.92, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cOff, headY + 7 * s, hr * 1.04, hr * 1.15, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  },

  renderCrowd(ctx) {
    const baseY = this.height + 2;
    const rimColor = this.flashes.length > 0 ? this.flashes[this.flashes.length - 1].color : PALETTE.aqua;

    for (let i = 0; i < this.crowd.length; i++) {
      this.drawPerson(ctx, this.crowd[i], baseY, this.crowdCheerLevel, rimColor);
    }

    // Sparkler embers flying live
    if (this.sparklerSparks.length > 0) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < this.sparklerSparks.length; i++) {
        const s = this.sparklerSparks[i];
        const a = Math.max(0, 1 - s.age / s.life);
        ctx.fillStyle = rgba(PALETTE.goldHot, a);
        ctx.beginPath();
        ctx.arc(s.x, s.y, 1.6 * a + 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Solid bottom silhouette grounding strip
    ctx.fillStyle = "#040811";
    ctx.fillRect(0, this.height - 8, this.width, 10);
  },

  renderPetals(ctx) {
    ctx.save();
    for (let i = 0; i < this.petals.length; i++) {
      const pt = this.petals[i];
      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.rotate(pt.rot);
      ctx.globalAlpha = pt.alpha;
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, pt.size, pt.size * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }
};

/* =====================================================================
   APP STATE & SCREEN NAVIGATION
   ===================================================================== */
const appState = {
  hasBegun: false,
  currentScreen: "intro",
  openingRunning: true,
  introRevealed: false,
  isOpeningEnvelope: false,
  letterTimer: null,
  letterIndex: 0,
  letterFullText: "",
  openedFlowers: new Set(),
  revealedWishes: 0
};

const screens = {
  intro: document.getElementById("screen-intro"),
  menu: document.getElementById("screen-menu"),
  letter: document.getElementById("screen-letter"),
  flowers: document.getElementById("screen-flowers"),
  song: document.getElementById("screen-song"),
  wishes: document.getElementById("screen-wishes")
};

function goToScreen(nextId) {
  if (!screens[nextId] || nextId === appState.currentScreen) return;

  const prevId = appState.currentScreen;
  const prevEl = screens[prevId];
  const nextEl = screens[nextId];

  if (prevId === "song") stopSongPlayback();
  if (prevId === "letter") clearLetterTimer();
  // Clear lingering spark text ("2027" / wish label) so it never overlaps the next screen's heading
  World.sparkTexts = [];

  // Firework flash / sparkle wipe transition
  const flash = document.getElementById("transition-flash");
  if (flash && !prefersReducedMotion) {
    flash.classList.add("is-active");
    World.addFlash(World.width * 0.5, World.height * 0.36, Math.random() > 0.5 ? PALETTE.pink : PALETTE.aqua, World.width * 0.48, 0.2);
    setTimeout(() => flash.classList.remove("is-active"), 260);
  }

  prevEl.classList.add("is-leaving");
  prevEl.classList.remove("is-active");

  setTimeout(() => {
    prevEl.hidden = true;
    prevEl.classList.remove("is-leaving");

    appState.currentScreen = nextId;
    document.body.setAttribute("data-screen", nextId);
    if (nextId !== "song") AudioFX.setSongPlaying(false);
    World.petalsEnabled = nextId === "flowers";
    updateBackButton();

    nextEl.hidden = false;
    window.scrollTo({ top: 0, behavior: "instant" });

    requestAnimationFrame(() => {
      nextEl.classList.add("is-active");
      onEnterScreen(nextId);
    });
  }, prefersReducedMotion ? 10 : 210);
}

function updateBackButton() {
  const backBtn = document.getElementById("btn-back");
  if (!backBtn) return;
  if (appState.currentScreen === "intro") {
    backBtn.classList.add("is-hidden");
    backBtn.setAttribute("aria-hidden", "true");
    backBtn.tabIndex = -1;
  } else {
    backBtn.classList.remove("is-hidden");
    backBtn.removeAttribute("aria-hidden");
    backBtn.tabIndex = 0;
  }
}

function handleBack() {
  const overlay = document.getElementById("finale-overlay");
  if (overlay && !overlay.hidden) {
    closeFinaleOverlay();
    return;
  }
  if (appState.currentScreen === "menu") {
    resetEnvelopeVisual();
    goToScreen("intro");
  } else if (appState.currentScreen !== "intro") {
    goToScreen("menu");
  }
}

function onEnterScreen(screenId) {
  if (screenId === "letter") startLetterTypewriter();
  else if (screenId === "song") mountSongEmbed();

  const heading = screens[screenId].querySelector("h1, h2");
  if (heading) {
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }
}

/* =====================================================================
   SCREEN 1: CINEMATIC "2027" OPENING & ENVELOPE
   ===================================================================== */
function revealIntroStage() {
  if (appState.introRevealed) return;
  appState.introRevealed = true;
  appState.openingRunning = false;

  const hint = document.getElementById("intro-opening-hint");
  const stage = document.getElementById("intro-stage");
  if (hint) hint.classList.add("is-gone");
  if (stage) {
    stage.classList.remove("is-waiting");
    stage.classList.add("is-revealed");
  }
}

function beginExperience() {
  if (appState.hasBegun) return;
  appState.hasBegun = true;
  AudioFX.hasBegun = true;

  // Create or resume AudioContext inside the user gesture synchronously
  AudioFX.unlock();

  // Hide the Tap to Begin overlay smoothly
  const overlay = document.getElementById("tap-to-begin-overlay");
  if (overlay) {
    overlay.classList.add("is-hiding");
    overlay.setAttribute("aria-hidden", "true");
    setTimeout(() => {
      overlay.hidden = true;
    }, prefersReducedMotion ? 10 : 560);
  }

  // Show the opening hint right as the intro rocket launches
  const hint = document.getElementById("intro-opening-hint");
  if (hint && !prefersReducedMotion) {
    hint.classList.remove("is-gone");
  }

  runIntroOpening();
}

function runIntroOpening() {
  if (prefersReducedMotion) {
    revealIntroStage();
    return;
  }
  const cx = window.innerWidth * 0.5;
  const cy = Math.max(120, window.innerHeight * 0.24);

  World.launchRocket(cx, cy, {
    startX: cx + (Math.random() - 0.5) * 30,
    duration: 0.85,
    size: 1.45,
    onBurst: (bx, by) => {
      World.burstSparkText("2027", bx, by, {
        fontSize: World.isMobile ? 84 : 136,
        holdDuration: 1.5,
        fadeDuration: 1.15
      });
      // Reveal envelope gently while "2027" glows overhead
      setTimeout(revealIntroStage, 1150);
    }
  });

  // Safety fallback so intro always appears promptly
  setTimeout(revealIntroStage, 2800);
}

function resetEnvelopeVisual() {
  appState.isOpeningEnvelope = false;
  const btn = document.getElementById("btn-envelope");
  if (btn) btn.classList.remove("is-opening");
}

function openEnvelope() {
  if (appState.isOpeningEnvelope) return;
  appState.isOpeningEnvelope = true;

  const btn = document.getElementById("btn-envelope");
  if (btn) {
    btn.classList.add("is-opening");
    const r = btn.getBoundingClientRect();
    World.burstShell(r.left + r.width / 2, r.top + r.height * 0.35, "heart", PALETTE.pink, PALETTE.goldHot, 1.05);
  }
  AudioFX.playChime();

  setTimeout(() => goToScreen("menu"), prefersReducedMotion ? 120 : 820);
}

/* =====================================================================
   SCREEN 2: 3D TILT GLASS CARDS & "CELEBRATE WITH ME" FINALE
   ===================================================================== */
function initTiltCards() {
  if (prefersReducedMotion) return;
  document.querySelectorAll(".tilt-card").forEach((card) => {
    const updateTilt = (clientX, clientY) => {
      const r = card.getBoundingClientRect();
      const px = Math.max(0, Math.min(1, (clientX - r.left) / Math.max(1, r.width)));
      const py = Math.max(0, Math.min(1, (clientY - r.top) / Math.max(1, r.height)));
      const rx = (0.5 - py) * 11;
      const ry = (px - 0.5) * 13;
      card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
      card.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
      card.classList.add("is-tilting");
    };

    const resetTilt = () => {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
      card.classList.remove("is-tilting");
    };

    card.addEventListener("pointermove", (e) => updateTilt(e.clientX, e.clientY));
    card.addEventListener("pointerdown", (e) => updateTilt(e.clientX, e.clientY));
    card.addEventListener("pointerleave", resetTilt);
    card.addEventListener("pointerup", resetTilt);
    card.addEventListener("pointercancel", resetTilt);
  });
}

function triggerCelebrateFinale() {
  const overlay = document.getElementById("finale-overlay");
  if (overlay) {
    overlay.hidden = false;
    const closeBtn = document.getElementById("btn-close-finale");
    if (closeBtn) closeBtn.focus();
  }
  World.triggerGrandFinale(8.0);
  AudioFX.playChime();
}

function closeFinaleOverlay() {
  const overlay = document.getElementById("finale-overlay");
  if (overlay) overlay.hidden = true;
}

/* =====================================================================
   SCREEN 3: LETTER (Typewriter + Skip + 3 Photo Frames)
   ===================================================================== */
function buildLetterPhotos() {
  const container = document.getElementById("letter-photos");
  if (!container) return;
  container.innerHTML = "";

  (CONFIG.letter.photos || []).slice(0, 3).forEach((item, idx) => {
    const frame = document.createElement("figure");
    frame.className = "photo-frame";
    frame.style.margin = "0";
    frame.appendChild(createPhotoSlot(item.src, item.caption || `Photo ${idx + 1}`));
    const caption = document.createElement("figcaption");
    caption.className = "photo-frame-caption";
    caption.textContent = item.caption || `Moment ${idx + 1}`;
    frame.appendChild(caption);
    container.appendChild(frame);
  });
}

function clearLetterTimer() {
  if (appState.letterTimer) {
    clearTimeout(appState.letterTimer);
    appState.letterTimer = null;
  }
}

function finishLetterTyping() {
  clearLetterTimer();
  const textEl = document.getElementById("letter-text");
  const cursor = document.getElementById("type-cursor");
  const skipBtn = document.getElementById("btn-skip-letter");
  const replayBtn = document.getElementById("btn-replay-letter");
  if (textEl) textEl.textContent = appState.letterFullText;
  if (cursor) cursor.classList.add("is-done");
  if (skipBtn) skipBtn.hidden = true;
  if (replayBtn) replayBtn.hidden = false;
}

function startLetterTypewriter() {
  clearLetterTimer();
  appState.letterFullText = resolveTokens(CONFIG.letter.text);
  appState.letterIndex = 0;

  const textEl = document.getElementById("letter-text");
  const cursor = document.getElementById("type-cursor");
  const skipBtn = document.getElementById("btn-skip-letter");
  const replayBtn = document.getElementById("btn-replay-letter");
  if (!textEl) return;

  if (prefersReducedMotion) {
    finishLetterTyping();
    return;
  }

  textEl.textContent = "";
  if (cursor) cursor.classList.remove("is-done");
  if (skipBtn) skipBtn.hidden = false;
  if (replayBtn) replayBtn.hidden = true;

  const speed = CONFIG.letter.typingSpeedMs || 28;
  const step = () => {
    if (appState.currentScreen !== "letter") return;
    if (appState.letterIndex < appState.letterFullText.length) {
      const ch = appState.letterFullText[appState.letterIndex];
      textEl.textContent += ch;
      appState.letterIndex += 1;
      const pause = ch === "." || ch === "!" || ch === "?" ? speed * 6 : ch === "," ? speed * 3 : speed;
      appState.letterTimer = setTimeout(step, pause);
    } else {
      finishLetterTyping();
    }
  };
  appState.letterTimer = setTimeout(step, 260);
}

/* =====================================================================
   SCREEN 4: FLOWERS (Drifting Petals + Glowing Notes)
   ===================================================================== */
function buildFlowerNotes() {
  const leftCol = document.getElementById("flower-notes-left");
  const rightCol = document.getElementById("flower-notes-right");
  if (!leftCol || !rightCol) return;
  leftCol.innerHTML = "";
  rightCol.innerHTML = "";

  (CONFIG.flowers || []).slice(0, 6).forEach((_, idx) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "flower-note-card is-locked";
    card.dataset.noteIndex = String(idx);
    card.setAttribute("aria-label", `Flower note ${idx + 1} (tap to reveal)`);
    card.innerHTML = `
      <span class="flower-note-num">Note ${idx + 1}</span>
      <p class="flower-note-text">Tap a flower to reveal this note…</p>
    `;
    card.addEventListener("click", () => revealFlowerNote(idx));
    if (idx < 3) leftCol.appendChild(card);
    else rightCol.appendChild(card);
  });

  updateFlowerProgress();
}

function revealFlowerNote(index) {
  const notes = (CONFIG.flowers || []).slice(0, 6);
  if (index < 0 || index >= notes.length) return;
  const isNew = !appState.openedFlowers.has(index);
  appState.openedFlowers.add(index);

  const bloom = document.querySelector(`.bloom[data-flower="${index}"]`);
  if (bloom) {
    bloom.classList.add("is-opened");
    const r = bloom.getBoundingClientRect();
    World.burstSparklePhrase(r.left + r.width / 2, r.top + r.height / 2, PALETTE.pink);
  }

  const card = document.querySelector(`.flower-note-card[data-note-index="${index}"]`);
  if (card) {
    card.classList.remove("is-locked");
    card.classList.remove("is-revealed");
    void card.offsetWidth; // restart soft glow pulse
    card.classList.add("is-revealed");
    const p = card.querySelector(".flower-note-text");
    if (p) p.textContent = resolveTokens(notes[index]);
    card.setAttribute("aria-label", `Flower note ${index + 1}: ${resolveTokens(notes[index])}`);
  }

  if (isNew) AudioFX.playBloom();
  updateFlowerProgress();
}

function openNextFlowerNote() {
  const total = Math.min((CONFIG.flowers || []).length, 6);
  for (let i = 0; i < total; i++) {
    if (!appState.openedFlowers.has(i)) {
      revealFlowerNote(i);
      return;
    }
  }
  const center = document.querySelector('.bloom[data-flower="0"]');
  if (center) {
    const r = center.getBoundingClientRect();
    World.burstShell(r.left + r.width / 2, Math.max(100, r.top - 40), "heart", PALETTE.pink, PALETTE.aqua, 0.95);
  }
  AudioFX.playChime();
}

function updateFlowerProgress() {
  const progress = document.getElementById("flowers-progress");
  const nextBtn = document.getElementById("btn-next-flower");
  const total = Math.min((CONFIG.flowers || []).length, 6);
  const count = appState.openedFlowers.size;
  if (progress) progress.textContent = count >= total ? `All ${total} notes opened ✨` : `${count} of ${total} notes opened`;
  if (nextBtn) nextBtn.textContent = count >= total ? "Sparkle bouquet ✨" : "Open next note";
}

/* =====================================================================
   SCREEN 5: SONG (Spinning Vinyl, YouTube Embed, 2 Photo Strips)
   ===================================================================== */
function buildSongScreen() {
  const noteEl = document.getElementById("song-note");
  if (noteEl) noteEl.textContent = resolveTokens(CONFIG.song.note);

  const vinylSub = document.getElementById("vinyl-title-short");
  if (vinylSub) vinylSub.textContent = CONFIG.song.title || "For you";

  const stripsWrap = document.getElementById("song-strips");
  if (stripsWrap) {
    stripsWrap.innerHTML = "";
    (CONFIG.song.photoStrips || []).slice(0, 2).forEach((strip, idx) => {
      const card = document.createElement("figure");
      card.className = "photo-strip";
      card.style.margin = "0";
      card.appendChild(createPhotoSlot(strip.src, strip.label || `Photo strip ${idx + 1}`));
      const footer = document.createElement("figcaption");
      footer.className = "photo-strip-footer";
      footer.innerHTML = `<span></span><span>2027</span>`;
      footer.firstElementChild.textContent = strip.label || `Strip ${idx + 1}`;
      card.appendChild(footer);
      stripsWrap.appendChild(card);
    });
  }
  renderSongPlaceholder();
}

function renderSongPlaceholder() {
  const wrap = document.getElementById("yt-wrap");
  if (!wrap) return;
  wrap.innerHTML = `
    <div class="yt-placeholder">
      <div class="yt-placeholder-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="#FFF8EE">
          <polygon points="8,5 19,12 8,19" />
        </svg>
      </div>
      <strong>YouTube song placeholder</strong>
      <p>Add a YouTube video ID inside <code>CONFIG.song.youtubeId</code> in <code>script.js</code> to play it here.</p>
    </div>
  `;
}

function pauseYouTubeSong() {
  const iframe = document.querySelector("#yt-wrap iframe");
  if (!iframe || !iframe.contentWindow) return;
  try {
    iframe.contentWindow.postMessage(
      JSON.stringify({ event: "command", func: "pauseVideo", args: [] }),
      "*"
    );
  } catch {
    // Safe to ignore cross-origin issues
  }
  AudioFX.setSongPlaying(false);
}

function handleYouTubeMessage(event) {
  if (event.origin !== "https://www.youtube-nocookie.com" && event.origin !== "https://www.youtube.com") {
    return;
  }
  let data = event.data;
  if (typeof data === "string") {
    try {
      data = JSON.parse(data);
    } catch {
      return;
    }
  }
  if (!data || typeof data !== "object") return;

  let playerState = null;
  if (data.event === "onStateChange" && typeof data.info === "number") {
    playerState = data.info;
  } else if (data.event === "infoDelivery" && data.info && typeof data.info.playerState === "number") {
    playerState = data.info.playerState;
  }
  if (playerState === null) return;

  if (playerState === 1 || playerState === 3) {
    // PLAYING or BUFFERING
    AudioFX.setSongPlaying(true);
  } else if (playerState === 0 || playerState === 2 || playerState === 5 || playerState === -1) {
    // ENDED, PAUSED, CUED, or UNSTARTED
    AudioFX.setSongPlaying(false);
  }
}

function mountSongEmbed() {
  const wrap = document.getElementById("yt-wrap");
  const vinyl = document.getElementById("vinyl-disc");
  const tonearm = document.getElementById("tonearm");
  const id = (CONFIG.song.youtubeId || "").trim();

  if (vinyl) vinyl.classList.add("is-spinning");
  if (tonearm) tonearm.classList.add("is-playing");
  if (!wrap) return;

  if (/^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
    const iframe = document.createElement("iframe");
    let src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0&modestbranding=1&enablejsapi=1&playsinline=1`;
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      src += `&origin=${encodeURIComponent(window.location.origin)}`;
    }
    iframe.src = src;
    iframe.title = `${CONFIG.song.title} - YouTube player`;
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    iframe.addEventListener("load", () => {
      try {
        iframe.contentWindow?.postMessage(
          JSON.stringify({ event: "listening", id: 1 }),
          "*"
        );
      } catch {
        // Safe to ignore
      }
    });
    wrap.innerHTML = "";
    wrap.appendChild(iframe);
  } else {
    renderSongPlaceholder();
  }
}

function stopSongPlayback() {
  AudioFX.setSongPlaying(false);
  const wrap = document.getElementById("yt-wrap");
  const vinyl = document.getElementById("vinyl-disc");
  const tonearm = document.getElementById("tonearm");
  if (vinyl) vinyl.classList.remove("is-spinning");
  if (tonearm) tonearm.classList.remove("is-playing");
  if (wrap) {
    const iframe = wrap.querySelector("iframe");
    if (iframe) {
      iframe.src = "about:blank";
      iframe.remove();
    }
    renderSongPlaceholder();
  }
}

/* =====================================================================
   SCREEN 6: WISHES (Written in the sky in sparks -> readable text cards)
   ===================================================================== */
function updateWishesUI() {
  const total = (CONFIG.wishes || []).length;
  const counter = document.getElementById("wishes-counter");
  const launchBtn = document.getElementById("btn-launch-wish");
  const resetBtn = document.getElementById("btn-reset-wishes");
  const prompt = document.getElementById("wish-sky-prompt");

  if (counter) {
    counter.textContent =
      appState.revealedWishes >= total
        ? `All ${total} wishes lit up for 2027 ✨`
        : `Tap the night sky to reveal a wish (${appState.revealedWishes} of ${total})`;
  }
  if (launchBtn) {
    launchBtn.textContent = appState.revealedWishes >= total ? "Launch another firework" : "Launch a wish firework";
  }
  if (resetBtn) resetBtn.hidden = appState.revealedWishes === 0;
  if (prompt && appState.revealedWishes === 0) prompt.hidden = false;
}

function revealNextWish(bx, by) {
  const wishes = CONFIG.wishes || [];
  if (appState.revealedWishes >= wishes.length) return;

  const idx = appState.revealedWishes;
  const text = resolveTokens(wishes[idx]);
  appState.revealedWishes += 1;

  // Show spark ribbon across the sky + sparkling phrase inside the sky frame
  const sky = document.getElementById("wish-sky");
  const prompt = document.getElementById("wish-sky-prompt");
  const active = document.getElementById("wish-sky-active");

  if (sky) {
    const r = sky.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height * 0.28;
    World.burstSparklePhrase(cx, r.top + r.height * 0.56, idx % 2 === 0 ? PALETTE.goldHot : PALETTE.pink);
    World.burstSparkText(`Wish ${idx + 1}`, cx, Math.max(82, cy - 6), {
      fontSize: World.isMobile ? 38 : 50,
      holdDuration: 1.1,
      fadeDuration: 0.9,
      silent: true
    });
  }

  if (prompt) prompt.hidden = true;
  if (active) {
    active.hidden = false;
    active.style.animation = "none";
    void active.offsetWidth;
    active.style.animation = "";
    active.textContent = text;
  }

  // Persist cleanly as a readable card below
  const list = document.getElementById("wishes-list");
  if (list) {
    const li = document.createElement("li");
    li.className = "wish-item";
    li.innerHTML = `<span class="wish-item-badge" aria-hidden="true">${idx + 1}</span><p class="wish-item-text"></p>`;
    li.querySelector(".wish-item-text").textContent = text;
    list.appendChild(li);
  }
  updateWishesUI();
}

function launchWishAt(clientX, clientY) {
  const sky = document.getElementById("wish-sky");
  if (!sky) return;
  const r = sky.getBoundingClientRect();
  const tx = clientX != null ? clientX : r.left + r.width * (0.24 + Math.random() * 0.52);
  const ty = clientY != null ? clientY : r.top + r.height * (0.24 + Math.random() * 0.42);

  World.launchRocket(tx, ty, {
    size: 1.15,
    shell: appState.revealedWishes % 3 === 2 ? "heart" : "chrysanthemum",
    onBurst: (bx, by) => {
      World.burstShell(bx, by, "peony", PALETTE.aqua, PALETTE.pink, 1.0);
      revealNextWish(bx, by);
    }
  });
}

function resetWishes() {
  appState.revealedWishes = 0;
  const list = document.getElementById("wishes-list");
  const prompt = document.getElementById("wish-sky-prompt");
  const active = document.getElementById("wish-sky-active");
  if (list) list.innerHTML = "";
  if (prompt) prompt.hidden = false;
  if (active) {
    active.hidden = true;
    active.textContent = "";
  }
  updateWishesUI();
}

/* =====================================================================
   DATA BINDING, SOUND TOGGLE, & SKY TAP / HOLD-TO-CHARGE
   ===================================================================== */
function bindConfigText() {
  const map = {
    herName: CONFIG.herName,
    myName: CONFIG.myName,
    songTitle: CONFIG.song.title,
    songArtist: CONFIG.song.artist
  };
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    if (key && key in map) el.textContent = map[key];
  });
  document.title = `Happy New Year's Eve, ${CONFIG.herName}!`;
}

function updateSoundButtonUI() {
  const btn = document.getElementById("btn-sound");
  if (!btn) return;
  const isOn = AudioFX.isAudibleState();
  btn.setAttribute("aria-pressed", String(isOn));
  btn.setAttribute("aria-label", isOn ? "Turn sound off" : "Turn sound on");
  btn.title = isOn ? "Sound on" : "Sound off";
  const label = btn.querySelector(".sound-label");
  if (label) label.textContent = isOn ? "Sound On" : "Sound Off";
}

function isInteractiveTarget(target) {
  if (!target || !target.closest) return false;
  return Boolean(
    target.closest("button, a, input, textarea, select, iframe, .paper-card, .song-player-card, .finale-card, .photo-frame, .photo-strip, .bloom, #wish-sky, #tap-to-begin-overlay")
  );
}

function initEvents() {
  const tapBeginOverlay = document.getElementById("tap-to-begin-overlay");
  const tapBeginBtn = document.getElementById("btn-tap-begin");
  tapBeginOverlay?.addEventListener("click", (e) => {
    if (e.target.closest("#btn-sound")) return;
    beginExperience();
  });
  tapBeginBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    beginExperience();
  });

  document.getElementById("btn-back")?.addEventListener("click", handleBack);

  document.getElementById("btn-sound")?.addEventListener("click", (e) => {
    e.stopPropagation();
    const nextEnabled = !AudioFX.isAudibleState();
    AudioFX.setEnabled(nextEnabled);
    if (nextEnabled) {
      AudioFX.playChime();
    }
  });

  window.addEventListener("message", handleYouTubeMessage);
  window.addEventListener("pagehide", () => AudioFX.onVisibilityChange(true));
  window.addEventListener("pageshow", () => AudioFX.onVisibilityChange(false));

  document.getElementById("btn-envelope")?.addEventListener("click", openEnvelope);
  document.getElementById("btn-tap-open")?.addEventListener("click", openEnvelope);

  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.addEventListener("click", () => {
      goToScreen(btn.getAttribute("data-nav"));
    });
  });

  document.getElementById("btn-celebrate")?.addEventListener("click", triggerCelebrateFinale);
  document.getElementById("btn-close-finale")?.addEventListener("click", closeFinaleOverlay);

  document.getElementById("btn-skip-letter")?.addEventListener("click", finishLetterTyping);
  document.getElementById("btn-replay-letter")?.addEventListener("click", startLetterTypewriter);

  document.querySelectorAll(".bloom[data-flower]").forEach((bloom) => {
    const idx = Number(bloom.getAttribute("data-flower"));
    bloom.addEventListener("click", (e) => {
      e.stopPropagation();
      revealFlowerNote(idx);
    });
    bloom.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        revealFlowerNote(idx);
      }
    });
  });
  document.getElementById("btn-next-flower")?.addEventListener("click", openNextFlowerNote);

  const wishSky = document.getElementById("wish-sky");
  wishSky?.addEventListener("pointerdown", (e) => launchWishAt(e.clientX, e.clientY));
  wishSky?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      launchWishAt(null, null);
    }
  });
  document.getElementById("btn-launch-wish")?.addEventListener("click", () => launchWishAt(null, null));
  document.getElementById("btn-reset-wishes")?.addEventListener("click", resetWishes);

  window.addEventListener("keydown", (e) => {
    if (!appState.hasBegun && (e.key === "Enter" || e.key === " ")) {
      if (e.target && e.target.closest && e.target.closest("#btn-sound")) return;
      e.preventDefault();
      beginExperience();
      return;
    }
    if (e.key === "Escape") {
      const overlay = document.getElementById("finale-overlay");
      if (overlay && !overlay.hidden) closeFinaleOverlay();
    }
  });

  // Tap sky to launch firework; HOLD to charge a bigger one!
  let chargeActive = false;
  document.addEventListener("pointerdown", (e) => {
    if (!appState.hasBegun) return;
    if (e.button && e.button !== 0) return;
    if (isInteractiveTarget(e.target)) return;
    if (appState.currentScreen === "intro" && !appState.introRevealed) {
      revealIntroStage();
      return;
    }
    chargeActive = true;
    World.charge = { x: e.clientX, y: e.clientY, startTime: performance.now() };
  });

  const releaseCharge = (e) => {
    if (!chargeActive || !World.charge) return;
    chargeActive = false;
    const heldMs = performance.now() - World.charge.startTime;
    const x = e.clientX != null ? e.clientX : World.charge.x;
    const y = e.clientY != null ? e.clientY : World.charge.y;
    World.charge = null;

    const power = Math.min(1.8, 0.92 + heldMs / 950);
    const shell =
      heldMs > 650
        ? Math.random() > 0.45 ? "heart" : "chrysanthemum"
        : SHELL_TYPES[Math.floor(Math.random() * SHELL_TYPES.length)];

    World.launchRocket(x, y, {
      size: power,
      shell,
      duration: 0.45 + Math.random() * 0.16
    });
  };

  window.addEventListener("pointerup", releaseCharge);
  window.addEventListener("pointercancel", () => {
    chargeActive = false;
    World.charge = null;
  });
}

/* =====================================================================
   INIT
   ===================================================================== */
function init() {
  document.body.setAttribute("data-screen", "intro");
  World.init();
  bindConfigText();
  updateSoundButtonUI();
  updateBackButton();
  buildLetterPhotos();
  buildFlowerNotes();
  buildSongScreen();
  updateWishesUI();
  initTiltCards();
  initEvents();

  // Helpers for automated QA checks
  window.__beginExperience = beginExperience;
  window.__revealIntroNow = revealIntroStage;
  window.__triggerFinale = triggerCelebrateFinale;
  window.__audioFX = AudioFX;
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
