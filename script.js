/* =====================================================================
   CONFIG — EDIT ALL YOUR PERSONAL CONTENT RIGHT HERE
   - Use relative paths for photos inside /assets (e.g. "assets/photo1.jpg")
   - Leave a photo path as "" to keep the styled "Add photo" placeholder
   - Paste only the YouTube Video ID for youtubeId (e.g. "jfKfPfyJRdk")
   ===================================================================== */
const CONFIG = {
  herName: "Princess",
  myName: "Erick",

  // Sound effects start ON by default
  soundEnabledByDefault: true,

  letter: {
    // Use {{HER_NAME}} and {{MY_NAME}} tokens or write names directly
    text:
      "Hi Katelyn, Princess of Cugman, before 2026 ends, I want to thank you for the conversations, the laughs, and for letting me get to know you. I'm not rushing anything. I just hope 2027 is kind to you, and that I get to keep showing you I'm serious. Happy New Year! - {{MY_NAME}}",
    typingSpeedMs: 28,
    photos: [
      { src: "assets/a449bddb-e325-4434-8ff8-3d0a8599f2fe.jpg", caption: "That smile that makes any day better" },
      { src: "assets/c19a54fd-b980-48b4-8aca-e71b321131f3.jpg", caption: "Pretty without even trying" },
      { src: "assets/eb84964e-d672-4f63-9f96-0c71fb873a9f.jpg", caption: "Eyes I could never get tired of" }
    ]
  },

  // 6 short notes revealed one by one when tapping the bouquet flowers
  flowers: [
    "I still smile whenever I see a message from you, Princess.",
    "Thank you for being easy to talk to, even on busy days.",
    "Your laugh makes my whole day feel lighter, Shizuka.",
    "No pressure, Bes. I just really value getting to know you.",
    "Pink for you, because even the little things about you matter to me.",
    "I'd really like to keep earning your trust this 2027."
  ],

  song: {
    title: "Enchanted",
    artist: "Taylor Swift",
    youtubeId: "uyupd2PXbSQ",
    note:
      "This song reminds me of how glad I am that I got to know you.",
    photoStrips: [
      { src: "assets/6fb1d0e1-fb0c-4d1b-b094-233cc91e6b6a.jpg", label: "Even the view had competition" },
      { src: "assets/6e055683-6396-4ee4-b1ec-b76c941dd572.jpg", label: "Four frames, all lovely" }
    ]
  },

  // 10 wishes revealed one at a time in sparks across the night sky
  // Set `photo` to a relative path inside /assets (e.g. "assets/wish1.jpg"), or leave "" for "Add photo"
  wishes: [
    {
      text: "May 2027 bring you gentle mornings, peaceful nights, and fewer heavy days.",
      photo: "assets/a449bddb-e325-4434-8ff8-3d0a8599f2fe.jpg",
      caption: "Your sweetest smile"
    },
    {
      text: "I hope every quiet goal you've been working toward starts blooming this year.",
      photo: "assets/e1.jpg",
      caption: "Simply beautiful"
    },
    {
      text: "May you always be surrounded by people who appreciate your warmth and kindness.",
      photo: "assets/c19a54fd-b980-48b4-8aca-e71b321131f3.jpg",
      caption: "Calm and lovely"
    },
    {
      text: "Wishing you good health, calm energy, and plenty of unexpected little wins.",
      photo: "assets/e2.jpg",
      caption: "Soft eyes, warm heart"
    },
    {
      text: "I hope we get to share more honest conversations and easy laughs this year.",
      photo: "assets/6fb1d0e1-fb0c-4d1b-b094-233cc91e6b6a.jpg",
      caption: "Prettier than the scenery"
    },
    {
      text: "Whenever you're ready, I'd be glad to keep showing you how sincere I am.",
      photo: "assets/e3.jpg",
      caption: "Effortlessly charming"
    },
    {
      text: "May 2027 give you plenty of reasons to smile, even on ordinary days.",
      photo: "assets/eb84964e-d672-4f63-9f96-0c71fb873a9f.jpg",
      caption: "My favorite kind of cute"
    },
    {
      text: "I hope you always find calm in the busy moments and rest whenever you need it.",
      photo: "assets/e4.jpg",
      caption: "Even your pout is adorable"
    },
    {
      text: "Here's to cheering for your dreams from right where I am, no rush and no pressure.",
      photo: "assets/c19a54fd-b980-48b4-8aca-e71b321131f3.jpg",
      caption: "A little piece of sunshine"
    },
    {
      text: "May this new year treat you kindly and bring you moments worth remembering.",
      photo: "assets/a449bddb-e325-4434-8ff8-3d0a8599f2fe.jpg",
      caption: "Still my favorite view"
    }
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
   SFX gain pauses fireworks sounds while on the song screen.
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
    return this.enabled && !this.songPlaying && !document.hidden && Boolean(this.ctx);
  },

  ensure() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!this.ctx && AC) {
      this.ctx = new AC();

      // Routing: sources -> sfxGain (paused on song screen) -> masterGain (instant mute) -> compressor -> destination
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.setValueAtTime(this.songPlaying ? 0 : 1.0, this.ctx.currentTime);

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
    const targetSfx = this.songPlaying ? 0 : 1.0;

    this.masterGain.gain.cancelScheduledValues(now);
    if (targetMaster === 0 || instant) {
      this.masterGain.gain.setValueAtTime(targetMaster, now);
    } else {
      this.masterGain.gain.setTargetAtTime(targetMaster, now, 0.02);
    }

    this.sfxGain.gain.cancelScheduledValues(now);
    if (targetSfx === 0 || instant) {
      this.sfxGain.gain.setValueAtTime(targetSfx, now);
    } else {
      this.sfxGain.gain.setTargetAtTime(targetSfx, now, 0.25);
    }
  },

  setEnabled(next) {
    this.enabled = Boolean(next);
    saveSoundPreference(this.enabled);

    if (this.enabled) {
      if (this.hasBegun && !document.hidden) {
        this.unlock();
      } else if (this.ctx && !document.hidden && (this.ctx.state === "suspended" || this.ctx.state === "interrupted")) {
        this.unlock();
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
    this.applyGainState(next);
  },

  onVisibilityChange(forceHide = false) {
    const hidden = forceHide || document.hidden;
    if (hidden) {
      // Immediately silence & suspend fireworks audio when page is hidden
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
  },

  playCorkPop() {
    const v = this.vol(0.16);
    if (v <= 0.001 || !this.sfxGain) return;
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;

    // Resonant cork "thook-pop!" chirp
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(195, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.045);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.11);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(v, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
    osc.connect(g);
    g.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.14);

    // Crisp airy pop burst & fizz
    if (this.noiseBuffer) {
      const n = ctx.createBufferSource();
      n.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(1750, now + 0.02);
      bp.frequency.exponentialRampToValueAtTime(3400, now + 0.28);
      bp.Q.setValueAtTime(1.4, now + 0.02);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0001, now);
      ng.gain.linearRampToValueAtTime(v * 0.55, now + 0.022);
      ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
      n.connect(bp);
      bp.connect(ng);
      ng.connect(this.sfxGain);
      n.start(now + 0.01, Math.random() * 0.4, 0.38);
    }
  },

  playWinePour(durationSec = 1.05) {
    const v = this.vol(0.065);
    if (v <= 0.001 || !this.sfxGain) return;
    const ctx = this.ctx;
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;
    const dur = Math.max(0.4, Math.min(2.0, durationSec));

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(620, now);
    bp.frequency.linearRampToValueAtTime(1180, now + dur * 0.72);
    bp.frequency.linearRampToValueAtTime(1480, now + dur);
    bp.Q.setValueAtTime(2.0, now);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(v, now + 0.12);
    g.gain.linearRampToValueAtTime(v * 0.85, now + dur * 0.82);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    src.connect(bp);
    bp.connect(g);
    g.connect(this.sfxGain);
    src.start(now, Math.random() * 0.5);
    src.stop(now + dur + 0.04);

    // Subtle fizzy micro-bubbles
    const count = 6;
    for (let i = 0; i < count; i++) {
      const t = now + 0.18 + (i / count) * (dur * 0.8) + Math.random() * 0.06;
      const bOsc = ctx.createOscillator();
      const bGain = ctx.createGain();
      bOsc.type = "sine";
      const base = 1100 + Math.random() * 900;
      bOsc.frequency.setValueAtTime(base, t);
      bOsc.frequency.exponentialRampToValueAtTime(base * 1.45, t + 0.045);
      bGain.gain.setValueAtTime(0.0001, t);
      bGain.gain.linearRampToValueAtTime(v * 0.18, t + 0.008);
      bGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
      bOsc.connect(bGain);
      bGain.connect(this.sfxGain);
      bOsc.start(t);
      bOsc.stop(t + 0.06);
    }
  },

  playGlassClink() {
    const v = this.vol(0.095);
    if (v <= 0.001 || !this.sfxGain) return;
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;

    // Crystalline champagne flute partials
    [
      { freq: 2340, amp: 0.72, decay: 0.95 },
      { freq: 3790, amp: 0.45, decay: 0.65 },
      { freq: 5180, amp: 0.24, decay: 0.42 },
      { freq: 2368, amp: 0.28, decay: 0.82 }
    ].forEach((p) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(p.freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(v * p.amp, now + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + p.decay + 0.03);
    });
  },

  playGrapePop(step = 1) {
    const v = this.vol(0.075);
    if (v <= 0.001 || !this.sfxGain) return;
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;

    // Soft juicy pop
    const pop = ctx.createOscillator();
    const pg = ctx.createGain();
    pop.type = "sine";
    pop.frequency.setValueAtTime(340, now);
    pop.frequency.exponentialRampToValueAtTime(760, now + 0.04);
    pg.gain.setValueAtTime(0.0001, now);
    pg.gain.linearRampToValueAtTime(v, now + 0.008);
    pg.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
    pop.connect(pg);
    pg.connect(this.sfxGain);
    pop.start(now);
    pop.stop(now + 0.09);

    // Ascending gentle sparkle chime along a warm pentatonic scale
    const notes = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.5];
    const freq = notes[(Math.max(1, step) - 1) % notes.length];
    const bell = ctx.createOscillator();
    const bg = ctx.createGain();
    bell.type = "triangle";
    bell.frequency.setValueAtTime(freq, now + 0.015);
    bg.gain.setValueAtTime(0.0001, now + 0.015);
    bg.gain.linearRampToValueAtTime(v * 0.42, now + 0.03);
    bg.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
    bell.connect(bg);
    bg.connect(this.sfxGain);
    bell.start(now + 0.015);
    bell.stop(now + 0.36);
  },

  playFruitBoing() {
    const v = this.vol(0.06);
    if (v <= 0.001 || !this.sfxGain) return;
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(392, now);
    osc.frequency.exponentialRampToValueAtTime(622, now + 0.09);
    osc.frequency.exponentialRampToValueAtTime(523.25, now + 0.22);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(v, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    osc.connect(g);
    g.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.3);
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

  // Offscreen cached layers & static background gradients
  skylineCanvas: null,
  skylineCtx: null,
  skylineReflectCanvas: null,
  skylineReflectCtx: null,
  cachedSkyGrad: null,
  cachedGlowA: null,
  cachedGlowP: null,
  cachedWaterGrad: null,
  _lastResizeW: 0,
  _lastResizeH: 0,
  _resizeRaf: null,

  // Scene data
  stars: [],
  clouds: [],
  blinkingWindows: [],
  beacons: [],
  crowd: [],
  lanternReflections: [],

  // Dynamic entities
  rockets: [],
  particles: [],
  sparkTexts: [],
  flashes: [],
  petals: [],
  roseBursts: [],
  petalShowerTimer: 0,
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

    this.resize(true);
    window.addEventListener("resize", () => this.scheduleResize(false), { passive: true });
    window.addEventListener("orientationchange", () => this.scheduleResize(true), { passive: true });
    window.addEventListener("pageshow", () => this.scheduleResize(true), { passive: true });
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", () => this.scheduleResize(true), { passive: true });
    }
    document.addEventListener("visibilitychange", () => this.onVisibilityChange());
    window.addEventListener("pointermove", (e) => {
      this.targetParallaxX = (e.clientX / Math.max(1, this.width) - 0.5) * 2;
      this.targetParallaxY = (e.clientY / Math.max(1, this.height) - 0.5) * 2;
    }, { passive: true });

    this.startLoop();
  },

  scheduleResize(force = false) {
    if (this._resizeRaf) cancelAnimationFrame(this._resizeRaf);
    this._resizeRaf = requestAnimationFrame(() => {
      this._resizeRaf = null;
      this.resize(force);
    });
  },

  getViewportSize() {
    if (this.canvas) {
      const rect = this.canvas.getBoundingClientRect();
      if (rect.width >= 1 && rect.height >= 1) {
        return {
          w: Math.max(1, Math.round(rect.width)),
          h: Math.max(1, Math.round(rect.height))
        };
      }
    }
    return {
      w: Math.max(1, Math.round(document.documentElement.clientWidth || window.innerWidth || 0)),
      h: Math.max(1, Math.round(document.documentElement.clientHeight || window.innerHeight || 0))
    };
  },

  resize(force = false) {
    const { w: newW, h: newH } = this.getViewportSize();
    if (newW < 1 || newH < 1) return;

    const wasMobile = this.isMobile;
    const nextMobile = newW < 680;
    const nextDpr = Math.min(window.devicePixelRatio || 1, nextMobile ? 1.5 : 2);

    // On mobile (iOS Safari), ignore minor height-only resizes caused by the address bar hiding/showing
    if (
      !force &&
      nextMobile &&
      wasMobile &&
      newW === this._lastResizeW &&
      nextDpr === this.dpr &&
      Math.abs(newH - this._lastResizeH) < 120
    ) {
      return;
    }

    this._lastResizeW = newW;
    this._lastResizeH = newH;
    this.width = newW;
    this.height = newH;
    this.isMobile = nextMobile;
    this.dpr = nextDpr;
    this.maxParticles = this.isMobile ? 250 : 460;

    this.canvas.width = Math.max(1, Math.ceil(this.width * this.dpr));
    this.canvas.height = Math.max(1, Math.ceil(this.height * this.dpr));
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.ctx.globalAlpha = 1;
    this.ctx.globalCompositeOperation = "source-over";
    this.ctx.shadowBlur = 0;
    this.ctx.shadowColor = "transparent";

    // Horizon & water placement tuned for phones & widescreens
    this.horizonY = this.height * (this.isMobile ? 0.78 : 0.77);
    this.waterY = this.height * (this.isMobile ? 0.85 : 0.835);

    this.buildStaticGradients();
    this.buildStars();
    this.buildClouds();
    this.buildSkylineCache();
    this.buildCrowd();
    this.seedPetals();
  },

  buildStaticGradients() {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    const skyGrad = ctx.createLinearGradient(0, 0, 0, this.waterY);
    skyGrad.addColorStop(0.0, "#060D1A");
    skyGrad.addColorStop(0.32, "#0C1D35");
    skyGrad.addColorStop(0.62, "#1C445D");
    skyGrad.addColorStop(0.84, "rgba(133, 206, 209, 0.72)");
    skyGrad.addColorStop(0.95, "rgba(214, 166, 198, 0.85)");
    skyGrad.addColorStop(1.0, "#F7A8C4");
    this.cachedSkyGrad = skyGrad;

    const glowA = ctx.createRadialGradient(w * 0.25, this.horizonY, 10, w * 0.25, this.horizonY, w * 0.56);
    glowA.addColorStop(0, "rgba(133, 206, 209, 0.36)");
    glowA.addColorStop(0.55, "rgba(133, 206, 209, 0.12)");
    glowA.addColorStop(1, "rgba(133, 206, 209, 0)");
    this.cachedGlowA = glowA;

    const glowP = ctx.createRadialGradient(w * 0.76, this.horizonY, 10, w * 0.76, this.horizonY, w * 0.56);
    glowP.addColorStop(0, "rgba(247, 168, 196, 0.36)");
    glowP.addColorStop(0.55, "rgba(247, 168, 196, 0.12)");
    glowP.addColorStop(1, "rgba(247, 168, 196, 0)");
    this.cachedGlowP = glowP;

    const wGrad = ctx.createLinearGradient(0, this.waterY, 0, h);
    wGrad.addColorStop(0, "#1C3550");
    wGrad.addColorStop(0.28, "#102238");
    wGrad.addColorStop(1, "#050B16");
    this.cachedWaterGrad = wGrad;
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
    const w = Math.max(1, Math.ceil(this.width));
    const h = Math.max(1, Math.ceil(this.height));
    const skylineTop = Math.floor(this.horizonY - Math.min(260, h * 0.36));
    const skylineH = Math.max(120, Math.ceil(this.waterY - skylineTop + 2));

    this.skylineOffsetY = skylineTop;
    this.skylineCanvas.width = w;
    this.skylineCanvas.height = skylineH;
    const sctx = this.skylineCtx;
    sctx.setTransform(1, 0, 0, 1, 0, 0);
    sctx.globalAlpha = 1;
    sctx.globalCompositeOperation = "source-over";
    sctx.shadowBlur = 0;
    sctx.shadowColor = "transparent";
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
    rctx.setTransform(1, 0, 0, 1, 0, 0);
    rctx.globalAlpha = 1;
    rctx.globalCompositeOperation = "source-over";
    rctx.shadowBlur = 0;
    rctx.shadowColor = "transparent";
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
    const roseShades = ["#F7A8C4", "#F48FB1", "#FFD1E2", "#E86F96", "#FFE4EE", "#EC9CB8"];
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
        color: roseShades[i % roseShades.length],
        alpha: 0.48 + rand() * 0.36
      });
    }
  },

  burstRoseRelease(cx, cy) {
    if (prefersReducedMotion) return;
    const maxBursts = this.isMobile ? 95 : 170;
    const roseShades = ["#FFE0EC", "#F9B3CD", "#F27FA8", "#DC5985", "#FFD0E2", "#FFF0F6"];
    const petalCount = this.isMobile ? 12 : 18;
    const heartCount = this.isMobile ? 6 : 9;

    for (let i = 0; i < petalCount; i++) {
      if (this.roseBursts.length >= maxBursts) this.roseBursts.shift();
      const angle = -Math.PI * 0.5 + (Math.random() - 0.5) * Math.PI * 1.65;
      const spd = 48 + Math.random() * 96;
      this.roseBursts.push({
        kind: "petal",
        x: cx + (Math.random() - 0.5) * 16,
        y: cy + (Math.random() - 0.5) * 14,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - 14,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 4.2,
        size: 5.5 + Math.random() * 5,
        color: roseShades[i % roseShades.length],
        age: 0,
        life: 1.9 + Math.random() * 1.0,
        gravity: 48,
        swayPhase: Math.random() * Math.PI * 2
      });
    }

    for (let i = 0; i < heartCount; i++) {
      if (this.roseBursts.length >= maxBursts) this.roseBursts.shift();
      this.roseBursts.push({
        kind: "heart",
        x: cx + (Math.random() - 0.5) * 24,
        y: cy + (Math.random() - 0.5) * 12,
        vx: (Math.random() - 0.5) * 44,
        vy: -(48 + Math.random() * 52),
        rot: (Math.random() - 0.5) * 0.35,
        vrot: (Math.random() - 0.5) * 0.6,
        size: 6.5 + Math.random() * 4.5,
        color: i % 2 === 0 ? "#FF9EC0" : "#FFD4E5",
        age: 0,
        life: 1.55 + Math.random() * 0.7,
        gravity: -16,
        swayPhase: Math.random() * Math.PI * 2
      });
    }

    // Soft sparkle dust around the bloom
    const sparkCount = this.isMobile ? 10 : 16;
    for (let i = 0; i < sparkCount; i++) {
      const a = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.3;
      const spd = 28 + Math.random() * 58;
      this.addParticle({
        x: cx,
        y: cy,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 8,
        size: 1.6 + Math.random() * 1.3,
        color: i % 3 === 0 ? PALETTE.goldHot : i % 2 === 0 ? PALETTE.pinkSoft : "#FFFFFF",
        age: 0,
        life: 0.75 + Math.random() * 0.45,
        gravity: 16,
        drag: 0.94,
        flicker: true,
        tail: []
      });
    }
  },

  triggerPetalShower(durationSec = 6.5) {
    if (prefersReducedMotion) return;
    this.petalShowerTimer = Math.max(this.petalShowerTimer, durationSec);
    const maxBursts = this.isMobile ? 110 : 210;
    const roseShades = ["#FFE3EE", "#F9B2CC", "#F381A9", "#DB5B86", "#FFC9DC", "#FFF2F7"];
    const burst = this.isMobile ? 28 : 48;
    for (let i = 0; i < burst; i++) {
      if (this.roseBursts.length >= maxBursts) this.roseBursts.shift();
      const isHeart = i % 5 === 0;
      this.roseBursts.push({
        kind: isHeart ? "heart" : "petal",
        x: Math.random() * this.width,
        y: -18 - Math.random() * this.height * 0.25,
        vx: (Math.random() - 0.5) * 32,
        vy: isHeart ? 42 + Math.random() * 34 : 58 + Math.random() * 54,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * (isHeart ? 1.2 : 3.2),
        size: isHeart ? 6.5 + Math.random() * 4.5 : 5.5 + Math.random() * 5.5,
        color: roseShades[i % roseShades.length],
        age: 0,
        life: 3.6 + Math.random() * 2.0,
        gravity: isHeart ? 6 : 14,
        swayPhase: Math.random() * Math.PI * 2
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

    // Continuous petal shower refill (when all 6 roses are opened)
    if (this.petalShowerTimer > 0 && !prefersReducedMotion) {
      this.petalShowerTimer -= dt;
      const maxBursts = this.isMobile ? 110 : 210;
      const spawnChance = this.isMobile ? 0.35 : 0.62;
      if (Math.random() < spawnChance && this.roseBursts.length < maxBursts) {
        const roseShades = ["#FFE3EE", "#F9B2CC", "#F381A9", "#DB5B86", "#FFC9DC", "#FFF2F7"];
        const isHeart = Math.random() < 0.2;
        this.roseBursts.push({
          kind: isHeart ? "heart" : "petal",
          x: Math.random() * this.width,
          y: -16,
          vx: (Math.random() - 0.5) * 30,
          vy: 48 + Math.random() * 52,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * (isHeart ? 1.1 : 3.0),
          size: isHeart ? 6.5 + Math.random() * 4.5 : 5.5 + Math.random() * 5.2,
          color: roseShades[Math.floor(Math.random() * roseShades.length)],
          age: 0,
          life: 3.4 + Math.random() * 1.8,
          gravity: isHeart ? 6 : 12,
          swayPhase: Math.random() * Math.PI * 2
        });
      }
    }

    // Update interactive rose petals & floating hearts
    for (let i = this.roseBursts.length - 1; i >= 0; i--) {
      const b = this.roseBursts[i];
      b.age += dt;
      if (b.age >= b.life || b.y > this.height + 36) {
        this.roseBursts.splice(i, 1);
        continue;
      }
      b.vx *= Math.pow(0.985, dt * 60);
      b.vy += b.gravity * dt;
      b.x += (b.vx + Math.sin(this.elapsed * 2.6 + b.swayPhase) * 18) * dt;
      b.y += b.vy * dt;
      b.rot += b.vrot * dt;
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
    // Recover automatically if zoom/DPR/size changed without a resize event or cache is missing
    const vp = this.getViewportSize();
    const liveMobile = vp.w < 680;
    const liveDpr = Math.min(window.devicePixelRatio || 1, liveMobile ? 1.5 : 2);
    const expectedCw = Math.max(1, Math.ceil(vp.w * liveDpr));
    const expectedCh = Math.max(1, Math.ceil(vp.h * liveDpr));
    const heightDrifted = liveMobile ? Math.abs(vp.h - this.height) >= 120 : Math.abs(vp.h - this.height) > 1;
    if (
      !this.cachedSkyGrad ||
      !this.cachedWaterGrad ||
      !this.skylineCanvas ||
      this.skylineCanvas.width < 1 ||
      this.skylineCanvas.height < 1 ||
      liveDpr !== this.dpr ||
      Math.abs(vp.w - this.width) > 1 ||
      heightDrifted ||
      this.canvas.width !== expectedCw ||
      (!liveMobile && this.canvas.height !== expectedCh)
    ) {
      this.resize(true);
    }

    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    // Reset transform and drawing state defensively every frame
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    ctx.shadowBlur = 0;
    ctx.shadowColor = "transparent";
    ctx.fillStyle = "#060D1A";
    ctx.clearRect(0, 0, w, h);

    // 1. Night Sky Gradient (deep navy -> aqua & pink horizon glow)
    ctx.fillStyle = this.cachedSkyGrad;
    ctx.fillRect(0, 0, w, this.waterY + 2);

    // Horizon radial aqua/pink ambient pools (full-sky rect so gradients never clip horizontally)
    ctx.fillStyle = this.cachedGlowA;
    ctx.fillRect(0, 0, w, this.waterY);

    ctx.fillStyle = this.cachedGlowP;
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
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    ctx.shadowBlur = 0;
    ctx.shadowColor = "transparent";
    ctx.drawImage(this.skylineCanvas, 0, this.skylineOffsetY, w, this.skylineCanvas.height);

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

    // 10. Drifting Flower Petals + Interactive Rose Petals & Hearts
    if (this.petalsEnabled || this.roseBursts.length > 0) {
      this.renderPetals(ctx);
    }

    // Ensure clean state after each frame
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    ctx.shadowBlur = 0;
    ctx.shadowColor = "transparent";
    ctx.fillStyle = "#060D1A";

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

    ctx.fillStyle = this.cachedWaterGrad;
    ctx.fillRect(0, wy, w, waterH);

    // Flipped skyline reflection
    ctx.drawImage(this.skylineReflectCanvas, 0, wy, w, this.skylineReflectCanvas.height);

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

    // Soft shimmering lantern reflections on the water during the envelope transition
    if (this.lanternReflections.length > 0) {
      for (let i = 0; i < this.lanternReflections.length; i++) {
        const lr = this.lanternReflections[i];
        if (lr.alpha <= 0.01) continue;
        const heightAboveWater = Math.max(0, wy - lr.y);
        const distFade = Math.max(0, 1 - heightAboveWater / Math.max(1, h * 0.92));
        const reflAlpha = lr.alpha * (0.28 + 0.72 * distFade);
        if (reflAlpha <= 0.01) continue;
        const colW = lr.size * (0.62 + lr.depth * 0.5);
        const startY = wy + 3;
        const endY = Math.min(h - 4, wy + waterH * (0.48 + distFade * 0.52));
        for (let ry = startY; ry < endY; ry += 5) {
          const rd = (ry - wy) / Math.max(1, endY - wy);
          const wobble = Math.sin(this.elapsed * 2.8 + ry * 0.24 + lr.phase) * (2.5 + rd * 5);
          const rw = colW * (0.62 + rd * 0.78);
          const edgeFade = Math.min(1, rd * 5);
          const segAlpha = reflAlpha * edgeFade * (1 - rd * 0.82) * 0.36;
          ctx.fillStyle = rgba(lr.color, segAlpha);
          ctx.fillRect(lr.x + wobble - rw / 2, ry, rw, 2.2);
          ctx.fillStyle = rgba(lr.color, segAlpha * 0.48);
          ctx.fillRect(lr.x + wobble - rw * 0.82, ry + 1.5, rw * 1.64, 2);
        }
      }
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
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    ctx.shadowBlur = 0;
    ctx.shadowColor = "transparent";
    ctx.fillStyle = "#060D1A";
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
    if (this.petalsEnabled) {
      for (let i = 0; i < this.petals.length; i++) {
        const pt = this.petals[i];
        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.rot);
        ctx.globalAlpha = pt.alpha;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.moveTo(0, -pt.size * 0.55);
        ctx.bezierCurveTo(pt.size * 0.9, -pt.size * 0.8, pt.size * 1.05, pt.size * 0.65, 0, pt.size * 0.85);
        ctx.bezierCurveTo(-pt.size * 1.05, pt.size * 0.65, -pt.size * 0.9, -pt.size * 0.8, 0, -pt.size * 0.55);
        ctx.fill();
        ctx.restore();
      }
    }

    for (let i = 0; i < this.roseBursts.length; i++) {
      const b = this.roseBursts[i];
      const lifeRatio = 1 - b.age / b.life;
      const alpha = lifeRatio < 0.25 ? lifeRatio * 4 : Math.min(0.95, 0.72 + lifeRatio * 0.23);
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot);
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.fillStyle = b.color;
      if (b.kind === "heart") {
        const s = b.size * 0.55;
        ctx.beginPath();
        ctx.moveTo(0, s * 0.9);
        ctx.bezierCurveTo(-s * 1.4, -s * 0.1, -s * 1.1, -s * 1.35, 0, -s * 0.5);
        ctx.bezierCurveTo(s * 1.1, -s * 1.35, s * 1.4, -s * 0.1, 0, s * 0.9);
        ctx.fill();
      } else {
        const s = b.size;
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.58);
        ctx.bezierCurveTo(s * 0.95, -s * 0.85, s * 1.1, s * 0.68, 0, s * 0.92);
        ctx.bezierCurveTo(-s * 1.1, s * 0.68, -s * 0.95, -s * 0.85, 0, -s * 0.58);
        ctx.fill();
      }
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
  lanternTransitionActive: false,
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
  wishes: document.getElementById("screen-wishes"),
  table: document.getElementById("screen-table")
};

let screenTransitionTimer = null;
let screenTransitionId = 0;

function goToScreen(nextId, options = {}) {
  if (!screens[nextId]) return;
  if (nextId === appState.currentScreen && !screenTransitionTimer) return;

  if (screenTransitionTimer) {
    clearTimeout(screenTransitionTimer);
    screenTransitionTimer = null;
  }
  const transitionId = ++screenTransitionId;

  const prevId = appState.currentScreen;
  const prevEl = screens[prevId];
  const nextEl = screens[nextId];

  if (prevId === "song" && nextId !== "song") stopSongPlayback();
  if (nextId === "song") AudioFX.setSongPlaying(true);
  if (prevId === "letter" && nextId !== "letter") clearLetterTimer();
  if (prevId === "table" && nextId !== "table") {
    clearTableTimers();
    stopTableLanterns();
  }
  if (prevId === "flowers" && nextId !== "flowers") {
    World.roseBursts = [];
    World.petalShowerTimer = 0;
    stopFlowerLanterns();
  }
  // Clear lingering spark text ("2027" / wish label) so it never overlaps the next screen's heading
  World.sparkTexts = [];

  // Firework flash / sparkle wipe transition (skipped during the smooth lantern cross-fade)
  const flash = document.getElementById("transition-flash");
  if (flash && !prefersReducedMotion && !options.skipFlash) {
    flash.classList.add("is-active");
    World.addFlash(World.width * 0.5, World.height * 0.36, Math.random() > 0.5 ? PALETTE.pink : PALETTE.aqua, World.width * 0.48, 0.2);
    setTimeout(() => flash.classList.remove("is-active"), 260);
  }

  if (prevEl !== nextEl) {
    prevEl.classList.add("is-leaving");
    prevEl.classList.remove("is-active");
  }

  const finalize = () => {
    if (transitionId !== screenTransitionId) return;
    screenTransitionTimer = null;

    Object.entries(screens).forEach(([id, el]) => {
      if (!el || id === nextId) return;
      el.hidden = true;
      el.classList.remove("is-leaving", "is-active");
    });

    if (nextId !== "table") stopTableLanterns();
    if (nextId !== "flowers") stopFlowerLanterns();

    appState.currentScreen = nextId;
    document.body.setAttribute("data-screen", nextId);
    if (nextId !== "song") AudioFX.setSongPlaying(false);
    World.petalsEnabled = nextId === "flowers";
    updateBackButton();

    if (options.lanternMenuEnter && nextId === "menu") {
      nextEl.classList.add("is-lantern-entering");
    } else if (nextId === "menu") {
      nextEl.classList.remove("is-lantern-entering");
    }

    nextEl.hidden = false;
    nextEl.classList.remove("is-leaving");
    window.scrollTo({ top: 0, behavior: "instant" });

    requestAnimationFrame(() => {
      if (transitionId !== screenTransitionId || appState.currentScreen !== nextId) return;
      nextEl.classList.add("is-active");
      onEnterScreen(nextId);
    });
  };

  if (options.instant) {
    finalize();
  } else {
    screenTransitionTimer = setTimeout(finalize, prefersReducedMotion ? 10 : 210);
  }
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
  else if (screenId === "flowers") {
    restartBouquetBloom();
    preloadFlowerLanternPhotos();
    if (areAllFlowersOpened()) startFlowerLanterns();
  } else if (screenId === "table") {
    startTableLanterns();
  }

  const heading = screens[screenId].querySelector("h1, h2");
  if (heading) {
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }
}

function restartBouquetBloom() {
  const svg = document.getElementById("bouquet-svg");
  if (!svg || prefersReducedMotion) return;
  svg.classList.remove("is-blooming");
  void svg.getBoundingClientRect();
  svg.classList.add("is-blooming");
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

const LANTERN_THEMES = [
  { color: "#F7A8C4", core: "#FFE5EF", body: "#EE8AB0", edge: "#B84D76", halo: "rgba(247, 168, 196, 0.58)" },
  { color: "#85CED1", core: "#DCF8F9", body: "#64BAC0", edge: "#2D7A80", halo: "rgba(133, 206, 209, 0.58)" },
  { color: "#E8C97E", core: "#FFF1C1", body: "#E3B65B", edge: "#A87429", halo: "rgba(232, 201, 126, 0.62)" }
];

let lanternAnimState = null;

function createLanternBannerElement(reduced = false) {
  const wrap = document.createElement("div");
  wrap.id = "lantern-banner-wrap";
  wrap.className = reduced ? "lantern-banner-wrap lantern-banner-wrap--reduced" : "lantern-banner-wrap";
  wrap.setAttribute("role", "status");
  wrap.setAttribute("aria-live", "polite");

  const rig = document.createElement("div");
  rig.className = "lantern-banner-rig";

  const ribbon = document.createElement("div");
  ribbon.className = "lantern-banner-ribbon";

  const text = document.createElement("p");
  text.className = "lantern-banner-text";
  text.innerHTML = `Happy New Year,<br class="banner-br"> Princess Katelyn!`;
  ribbon.appendChild(text);

  if (!reduced) {
    // Two glowing lanterns lifting the satin banner from both top ends
    [
      { side: "left", theme: LANTERN_THEMES[0] },
      { side: "right", theme: LANTERN_THEMES[1] }
    ].forEach(({ side, theme }) => {
      const group = document.createElement("div");
      group.className = `banner-lift-group banner-lift-group--${side}`;
      group.setAttribute("aria-hidden", "true");

      const lantern = document.createElement("div");
      lantern.className = "banner-lift-lantern";
      lantern.style.setProperty("--l-core", theme.core);
      lantern.style.setProperty("--l-body", theme.body);
      lantern.style.setProperty("--l-edge", theme.edge);
      lantern.style.setProperty("--l-halo", theme.halo);
      lantern.style.setProperty("--bl-halo", theme.halo);
      lantern.style.setProperty("--l-flicker", side === "left" ? "1.35s" : "1.55s");

      const body = document.createElement("div");
      body.className = "sky-lantern-body";
      const rim = document.createElement("div");
      rim.className = "sky-lantern-rim";
      lantern.appendChild(body);
      lantern.appendChild(rim);

      const cord = document.createElement("div");
      cord.className = "banner-lift-cord";
      const knot = document.createElement("div");
      knot.className = "banner-lift-knot";

      group.appendChild(lantern);
      group.appendChild(cord);
      group.appendChild(knot);
      rig.appendChild(group);
    });

    // Soft twinkling 4-point sparkles drifting around the banner
    const sparkles = [
      { left: "4%", top: "-14px", size: 14, color: "#FFF4CF", delay: 0.1, dur: 1.9 },
      { left: "19%", top: "calc(100% + 4px)", size: 12, color: "#FFD9E8", delay: 0.7, dur: 2.2 },
      { left: "49%", top: "-18px", size: 16, color: "#FFF8E2", delay: 0.4, dur: 2.0 },
      { left: "78%", top: "calc(100% + 2px)", size: 13, color: "#D6F8F9", delay: 1.0, dur: 2.1 },
      { left: "93%", top: "-12px", size: 14, color: "#FFF4CF", delay: 0.5, dur: 1.85 },
      { left: "86%", top: "30%", size: 11, color: "#FFFFFF", delay: 1.25, dur: 2.3 }
    ];
    sparkles.forEach((sp) => {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("aria-hidden", "true");
      svg.classList.add("banner-sparkle");
      svg.style.left = sp.left;
      svg.style.top = sp.top;
      svg.style.setProperty("--sp-size", `${sp.size}px`);
      svg.style.setProperty("--sp-delay", `${sp.delay}s`);
      svg.style.setProperty("--sp-dur", `${sp.dur}s`);
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", "M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z");
      path.setAttribute("fill", sp.color);
      svg.appendChild(path);
      rig.appendChild(svg);
    });
  }

  rig.appendChild(ribbon);
  wrap.appendChild(rig);
  return { wrap, rig, ribbon };
}

function cleanupLanternTransition() {
  if (!lanternAnimState) {
    World.lanternReflections = [];
    const strayBanner = document.getElementById("lantern-banner-wrap");
    if (strayBanner) strayBanner.remove();
    appState.lanternTransitionActive = false;
    const skipBtn = document.getElementById("btn-lantern-skip");
    if (skipBtn) skipBtn.hidden = true;
    return;
  }
  const st = lanternAnimState;
  lanternAnimState = null;
  if (st.rafId) cancelAnimationFrame(st.rafId);
  if (st.timerIds) st.timerIds.forEach((id) => clearTimeout(id));
  if (st.layer) st.layer.remove();
  if (st.crowdCanvas) st.crowdCanvas.remove();
  if (st.banner) st.banner.remove();
  if (st.glow) st.glow.remove();
  World.lanternReflections = [];
  appState.lanternTransitionActive = false;
  const skipBtn = document.getElementById("btn-lantern-skip");
  if (skipBtn) skipBtn.hidden = true;
}

function skipLanternTransition() {
  if (!appState.lanternTransitionActive) return;
  const alreadyMenu = appState.currentScreen === "menu";
  cleanupLanternTransition();
  const introStage = document.getElementById("intro-stage");
  if (introStage) introStage.classList.remove("is-lantern-fading");
  const menuEl = document.getElementById("screen-menu");
  if (menuEl) menuEl.classList.remove("is-lantern-entering");
  if (!alreadyMenu) {
    goToScreen("menu", { skipFlash: true, instant: true });
  }
}

function resetEnvelopeVisual() {
  cleanupLanternTransition();
  appState.isOpeningEnvelope = false;
  const btn = document.getElementById("btn-envelope");
  if (btn) btn.classList.remove("is-opening");
  const introStage = document.getElementById("intro-stage");
  if (introStage) introStage.classList.remove("is-lantern-fading");
  const menuEl = document.getElementById("screen-menu");
  if (menuEl) menuEl.classList.remove("is-lantern-entering");
}

function openEnvelope() {
  if (appState.isOpeningEnvelope || appState.lanternTransitionActive) return;
  appState.isOpeningEnvelope = true;

  const btn = document.getElementById("btn-envelope");
  if (btn) btn.classList.add("is-opening");
  AudioFX.playChime();

  if (prefersReducedMotion) {
    const introStage = document.getElementById("intro-stage");
    if (introStage) introStage.classList.add("is-lantern-fading");
    const skipBtn = document.getElementById("btn-lantern-skip");
    if (skipBtn) skipBtn.hidden = false;

    const { wrap: banner } = createLanternBannerElement(true);
    document.body.appendChild(banner);
    appState.lanternTransitionActive = true;

    const state = { rafId: 0, timerIds: [], banner };
    lanternAnimState = state;

    requestAnimationFrame(() => {
      if (lanternAnimState === state) banner.classList.add("is-visible");
    });

    state.timerIds.push(
      setTimeout(() => {
        if (lanternAnimState !== state) return;
        banner.classList.remove("is-visible");
      }, 1050)
    );
    state.timerIds.push(
      setTimeout(() => {
        if (lanternAnimState !== state) return;
        cleanupLanternTransition();
        goToScreen("menu", { skipFlash: true });
        if (introStage) introStage.classList.remove("is-lantern-fading");
      }, 1400)
    );
    return;
  }

  startLanternTransition();
}

function startLanternTransition() {
  cleanupLanternTransition();
  appState.lanternTransitionActive = true;

  const introStage = document.getElementById("intro-stage");
  if (introStage) introStage.classList.add("is-lantern-fading");

  const skipBtn = document.getElementById("btn-lantern-skip");
  if (skipBtn) skipBtn.hidden = false;

  // DOM lantern layer (GPU transform + opacity), removed completely afterwards
  const layer = document.createElement("div");
  layer.id = "lantern-layer";
  layer.className = "lantern-layer";
  layer.setAttribute("aria-hidden", "true");

  // Temporary crowd canvas so lanterns rise naturally BEHIND the crowd silhouettes
  const crowdCanvas = document.createElement("canvas");
  crowdCanvas.id = "lantern-crowd-canvas";
  crowdCanvas.className = "lantern-crowd-canvas";
  crowdCanvas.setAttribute("aria-hidden", "true");
  const crowdCtx = crowdCanvas.getContext("2d");

  // Satin banner lifted by two glowing lanterns (strictly above background lanterns so text stays clear)
  const { wrap: banner, rig: bannerRig, ribbon: bannerRibbon } = createLanternBannerElement(false);
  const bannerLiftLeft = bannerRig.querySelector(".banner-lift-group--left");
  const bannerLiftRight = bannerRig.querySelector(".banner-lift-group--right");

  // Soft warm glow cross-fading smoothly into the "For you" screen (no sudden flash)
  const glow = document.createElement("div");
  glow.id = "lantern-warm-glow";
  glow.className = "lantern-warm-glow";
  glow.setAttribute("aria-hidden", "true");

  document.body.appendChild(layer);
  document.body.appendChild(crowdCanvas);
  document.body.appendChild(banner);
  document.body.appendChild(glow);

  const isPhone = window.innerWidth < 640;
  const count = isPhone ? 10 : 20;
  const lanterns = [];

  for (let i = 0; i < count; i++) {
    const theme = LANTERN_THEMES[i % LANTERN_THEMES.length];
    // Spread lanterns evenly across the horizon with gentle organic jitter
    const lane = (i + 0.2 + Math.random() * 0.6) / count;
    const xFrac = 0.06 + lane * 0.88;
    const depth = Math.random(); // 0 = far/small/soft, 1 = near/larger/brighter
    const width = (isPhone ? 20 : 24) + depth * (isPhone ? 20 : 26);
    const height = width * 1.34;
    const delay = 0.18 + (i / count) * 1.9 + Math.random() * 0.35;
    const riseDur = 3.25 + (1 - depth) * 1.15 + Math.random() * 0.4;
    const swayAmp = (isPhone ? 12 : 18) + Math.random() * (isPhone ? 12 : 20);
    const swayFreq = 0.75 + Math.random() * 0.55;
    const phase = Math.random() * Math.PI * 2;
    const baseOpacity = 0.62 + depth * 0.36;

    const el = document.createElement("div");
    el.className = "sky-lantern";
    el.style.setProperty("--lw", `${width.toFixed(1)}px`);
    el.style.setProperty("--lh", `${height.toFixed(1)}px`);
    el.style.setProperty("--l-core", theme.core);
    el.style.setProperty("--l-body", theme.body);
    el.style.setProperty("--l-edge", theme.edge);
    el.style.setProperty("--l-halo", theme.halo);
    el.style.setProperty("--l-flicker", `${(1.15 + Math.random() * 0.9).toFixed(2)}s`);
    el.style.zIndex = String(Math.round(depth * 10));

    const body = document.createElement("div");
    body.className = "sky-lantern-body";
    const rim = document.createElement("div");
    rim.className = "sky-lantern-rim";
    el.appendChild(body);
    el.appendChild(rim);
    layer.appendChild(el);

    lanterns.push({
      el,
      theme,
      xFrac,
      depth,
      size: width,
      delay,
      riseDur,
      swayAmp,
      swayFreq,
      phase,
      baseOpacity
    });
  }

  const TOTAL_SEC = 5.6;
  const SWITCH_AT = 4.5;
  const BANNER_START = 0.95;
  const BANNER_UNFURL_END = 1.65;
  const BANNER_FLOAT_START = 4.15;
  const BANNER_FADE_END = 5.2;
  const startTime = performance.now();

  const state = {
    rafId: 0,
    timerIds: [],
    layer,
    crowdCanvas,
    banner,
    glow,
    switched: false
  };
  lanternAnimState = state;

  const smoothstep = (edge0, edge1, x) => {
    const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(0.0001, edge1 - edge0)));
    return t * t * (3 - 2 * t);
  };

  const syncCrowdCanvasSize = () => {
    const vp = World.getViewportSize();
    const w = vp.w;
    const h = vp.h;
    const dpr = World.dpr;
    const tw = Math.max(1, Math.ceil(w * dpr));
    const th = Math.max(1, Math.ceil(h * dpr));
    if (crowdCanvas.width !== tw || crowdCanvas.height !== th) {
      crowdCanvas.width = tw;
      crowdCanvas.height = th;
      crowdCanvas.style.width = `${w}px`;
      crowdCanvas.style.height = `${h}px`;
    }
    return { w, h, dpr };
  };

  const tick = (now) => {
    if (lanternAnimState !== state) return;
    const elapsed = (now - startTime) / 1000;
    const { w, h, dpr } = syncCrowdCanvasSize();

    // Update each lantern using ONLY transform & opacity + mirror water reflection data
    const reflections = [];
    const globalExitFade = 1 - smoothstep(4.25, 5.35, elapsed);

    for (let i = 0; i < lanterns.length; i++) {
      const l = lanterns[i];
      const localT = (elapsed - l.delay) / l.riseDur;
      if (localT <= 0) {
        l.el.style.opacity = "0";
        continue;
      }

      const p = Math.min(localT, 1.35);
      // Smooth upward acceleration near the end so lanterns drift up gracefully
      const easeY = Math.pow(Math.min(p, 1), 1.08) + Math.max(0, p - 1) * 1.15;
      const startY = h + l.size * 0.9;
      const endY = -l.size * 2.2;
      const y = startY + (endY - startY) * easeY;
      const swayX = Math.sin(elapsed * l.swayFreq * Math.PI + l.phase) * l.swayAmp * (0.4 + 0.6 * Math.min(p, 1));
      const x = l.xFrac * w + swayX;
      const rot = Math.sin(elapsed * l.swayFreq * Math.PI + l.phase + 0.6) * 4.5;
      const scale = 0.88 + l.depth * 0.24 - Math.min(p, 1) * 0.12;
      const fadeIn = smoothstep(0, 0.18, localT);
      const fadeOut = 1 - smoothstep(0.84, 1.12, localT);
      const flicker = 0.9 + 0.1 * Math.sin(elapsed * (5.2 + l.depth * 2.1) + l.phase);
      const alpha = Math.max(0, Math.min(1, fadeIn * fadeOut * globalExitFade * l.baseOpacity * flicker));

      l.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      l.el.style.opacity = alpha.toFixed(3);

      if (alpha > 0.04 && y > -l.size) {
        reflections.push({
          x,
          y,
          size: l.size,
          depth: l.depth,
          color: l.theme.color,
          alpha,
          phase: l.phase
        });
      }
    }

    // Update satin banner: unfurls from center after ~1s, sways gently lifted by 2 lanterns, then floats up & fades
    if (elapsed >= BANNER_START) {
      const unfurlT = smoothstep(BANNER_START, BANNER_UNFURL_END, elapsed);
      const bannerFadeIn = smoothstep(BANNER_START, BANNER_START + 0.35, elapsed);
      const floatT = smoothstep(BANNER_FLOAT_START, BANNER_FADE_END, elapsed);
      const bannerAlpha = bannerFadeIn * (1 - floatT);

      const enterLiftY = (1 - unfurlT) * 26;
      const exitFloatY = -floatT * (h * 0.26);
      const swayBobY = Math.sin((elapsed - BANNER_START) * 1.9) * 6;
      const swayDeg = Math.sin((elapsed - BANNER_START) * 1.25) * 1.6;
      const totalY = enterLiftY + exitFloatY + swayBobY;

      banner.style.opacity = bannerAlpha.toFixed(3);
      banner.style.transform = `translate3d(-50%, calc(-50% + ${totalY.toFixed(1)}px), 0)`;
      bannerRig.style.transform = `rotate(${swayDeg.toFixed(2)}deg)`;
      bannerRibbon.style.transform = `scaleX(${(0.08 + 0.92 * unfurlT).toFixed(3)})`;

      // Move the two lift lanterns gracefully outward from center as the banner unfurls
      const halfSpan = (bannerRibbon.offsetWidth || (isPhone ? 320 : 620)) * 0.44;
      const spreadX = (1 - unfurlT) * halfSpan;
      const leftTilt = -3 + Math.sin(elapsed * 2.1) * 3.5;
      const rightTilt = 3 + Math.sin(elapsed * 2.1 + 1.4) * 3.5;
      if (bannerLiftLeft) {
        bannerLiftLeft.style.transform = `translate3d(${spreadX.toFixed(1)}px, 0, 0) rotate(${leftTilt.toFixed(2)}deg)`;
      }
      if (bannerLiftRight) {
        bannerLiftRight.style.transform = `translate3d(${(-spreadX).toFixed(1)}px, 0, 0) rotate(${rightTilt.toFixed(2)}deg)`;
      }

      if (elapsed >= BANNER_UNFURL_END - 0.15 && !banner.classList.contains("is-shimmering")) {
        banner.classList.add("is-shimmering");
      }
    }

    World.lanternReflections = reflections;

    // Paint crowd silhouettes in front of the background lanterns
    if (crowdCtx) {
      crowdCtx.save();
      crowdCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      crowdCtx.globalAlpha = 1;
      crowdCtx.globalCompositeOperation = "source-over";
      crowdCtx.shadowBlur = 0;
      crowdCtx.shadowColor = "transparent";
      crowdCtx.clearRect(0, 0, w, h);
      World.renderCrowd(crowdCtx);
      crowdCtx.restore();
    }

    // Soft warm glow cross-fading smoothly into the "For you" screen
    let glowOpacity = 0;
    if (elapsed < SWITCH_AT) {
      glowOpacity = smoothstep(3.8, SWITCH_AT, elapsed) * 0.78;
    } else {
      glowOpacity = (1 - smoothstep(SWITCH_AT, TOTAL_SEC - 0.08, elapsed)) * 0.78;
    }
    glow.style.opacity = glowOpacity.toFixed(3);

    if (!state.switched && elapsed >= SWITCH_AT) {
      state.switched = true;
      goToScreen("menu", { skipFlash: true, instant: true, lanternMenuEnter: true });
    }

    if (elapsed >= TOTAL_SEC) {
      cleanupLanternTransition();
      if (introStage) introStage.classList.remove("is-lantern-fading");
      setTimeout(() => {
        if (appState.lanternTransitionActive) return;
        const menuEl = document.getElementById("screen-menu");
        if (menuEl) menuEl.classList.remove("is-lantern-entering");
      }, 650);
      return;
    }

    state.rafId = requestAnimationFrame(tick);
  };

  state.rafId = requestAnimationFrame(tick);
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
  const total = notes.length;
  const wasAllOpen = appState.openedFlowers.size >= total;
  const isNew = !appState.openedFlowers.has(index);
  appState.openedFlowers.add(index);

  const bloom = document.querySelector(`.bloom[data-flower="${index}"]`);
  if (bloom) {
    bloom.classList.add("is-opened");
    const r = bloom.getBoundingClientRect();
    World.burstRoseRelease(r.left + r.width / 2, r.top + r.height / 2);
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

  // Trigger a lush petal shower + floating photo lanterns when all 6 roses have been opened
  if (!wasAllOpen && appState.openedFlowers.size >= total) {
    World.triggerPetalShower(6.5);
    AudioFX.playChime();
    startFlowerLanterns();
  }
}

function openNextFlowerNote() {
  const total = Math.min((CONFIG.flowers || []).length, 6);
  for (let i = 0; i < total; i++) {
    if (!appState.openedFlowers.has(i)) {
      revealFlowerNote(i);
      return;
    }
  }
  World.triggerPetalShower(5.5);
  const center = document.querySelector('.bloom[data-flower="0"]');
  if (center) {
    const r = center.getBoundingClientRect();
    World.burstRoseRelease(r.left + r.width / 2, r.top + r.height / 2);
  }
  AudioFX.playChime();
}

function updateFlowerProgress() {
  const progress = document.getElementById("flowers-progress");
  const nextBtn = document.getElementById("btn-next-flower");
  const completeMsg = document.getElementById("flowers-complete-msg");
  const total = Math.min((CONFIG.flowers || []).length, 6);
  const count = appState.openedFlowers.size;
  const allOpen = count >= total;
  if (progress) progress.textContent = allOpen ? `All ${total} notes opened ✨` : `${count} of ${total} notes opened`;
  if (nextBtn) nextBtn.textContent = allOpen ? "Petal shower ✨" : "Open next note";
  if (completeMsg) completeMsg.hidden = !allOpen;
}

/* =====================================================================
   SCREEN 5: SONG (Spinning Vinyl, Spotify Embed, 2 Photo Strips)
   ===================================================================== */
const SPOTIFY_EMBED_SRC = "https://open.spotify.com/embed/track/3sW3oSbzsfecv9XoUdGs7h";
const SPOTIFY_EMBED_TITLE = "Enchanted by Taylor Swift";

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
}

function mountSongEmbed() {
  const wrap = document.getElementById("spotify-wrap");
  const vinyl = document.getElementById("vinyl-disc");
  const tonearm = document.getElementById("tonearm");

  AudioFX.setSongPlaying(true);
  if (vinyl) vinyl.classList.add("is-spinning");
  if (tonearm) tonearm.classList.add("is-playing");
  if (!wrap) return;

  const iframe = document.createElement("iframe");
  iframe.src = SPOTIFY_EMBED_SRC;
  iframe.width = "100%";
  iframe.height = "352";
  iframe.style.border = "0";
  iframe.style.borderRadius = "12px";
  iframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
  iframe.loading = "lazy";
  iframe.title = SPOTIFY_EMBED_TITLE;

  wrap.innerHTML = "";
  wrap.appendChild(iframe);
}

function stopSongPlayback() {
  AudioFX.setSongPlaying(false);
  const wrap = document.getElementById("spotify-wrap");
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
    wrap.innerHTML = "";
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
  const entry = wishes[idx];
  const isObj = entry && typeof entry === "object";
  const text = resolveTokens(isObj ? entry.text : entry);
  const photoSrc = isObj ? entry.photo || entry.src || "" : "";
  const captionText = isObj ? entry.caption || `Wish ${idx + 1}` : `Wish ${idx + 1}`;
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

  // Persist cleanly as a readable card with a polaroid photo slot
  const list = document.getElementById("wishes-list");
  if (list) {
    const li = document.createElement("li");
    li.className = "wish-item";

    const polaroid = document.createElement("figure");
    polaroid.className = "wish-polaroid";
    polaroid.appendChild(createPhotoSlot(photoSrc, captionText));
    const cap = document.createElement("figcaption");
    cap.className = "wish-polaroid-cap";
    cap.textContent = captionText;
    polaroid.appendChild(cap);

    const content = document.createElement("div");
    content.className = "wish-item-body";
    content.innerHTML = `<span class="wish-item-badge" aria-hidden="true">${idx + 1}</span><p class="wish-item-text"></p>`;
    content.querySelector(".wish-item-text").textContent = text;

    li.appendChild(polaroid);
    li.appendChild(content);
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
    target.closest("button, a, input, textarea, select, iframe, .paper-card, .song-player-card, .finale-card, .photo-frame, .photo-strip, .bloom, #wish-sky, #tap-to-begin-overlay, .table-interactive, .table-hud-card, .table-finale-card")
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

  window.addEventListener("pagehide", () => AudioFX.onVisibilityChange(true));
  window.addEventListener("pageshow", () => AudioFX.onVisibilityChange(false));

  document.getElementById("btn-envelope")?.addEventListener("click", openEnvelope);
  document.getElementById("btn-lantern-skip")?.addEventListener("click", skipLanternTransition);

  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.addEventListener("click", () => {
      goToScreen(btn.getAttribute("data-nav"));
    });
  });

  document.getElementById("btn-celebrate")?.addEventListener("click", triggerCelebrateFinale);
  document.getElementById("btn-close-finale")?.addEventListener("click", () => {
    closeFinaleOverlay();
    goToScreen("table");
  });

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
      if (appState.lanternTransitionActive) {
        skipLanternTransition();
        return;
      }
      const overlay = document.getElementById("finale-overlay");
      if (overlay && !overlay.hidden) closeFinaleOverlay();
    }
  });

  // Tap sky to launch firework; HOLD to charge a bigger one!
  let chargeActive = false;
  document.addEventListener("pointerdown", (e) => {
    if (AudioFX.enabled && AudioFX.hasBegun && AudioFX.ctx && AudioFX.ctx.state !== "running") {
      AudioFX.unlock();
    }
    if (!appState.hasBegun || appState.lanternTransitionActive) return;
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
   SCREEN 7: INTERACTIVE NEW YEAR'S EVE DINING TABLE
   ===================================================================== */
const TABLE_GRAPE_LINES = [
  "That first smile of yours really caught me off guard.",
  "You make even ordinary days feel a little lighter, Princess.",
  "I still look forward to every message from you.",
  "Your laugh is honestly one of my favorite sounds.",
  "I admire how kind and grounded you are.",
  "No rush at all—I just love getting to know the real you.",
  "If 2027 gets busy, I hope I'm still a calm place for you.",
  "Even the little details about you matter to me.",
  "I'd gladly listen to your stories over dinner like this.",
  "Thank you for letting me show up for you, sincerely.",
  "You deserve someone patient, loyal, and sure about you.",
  "One last sweet wish, straight from the heart…"
];

const TABLE_FRUIT_WISHES = {
  apple: "Apple — Wishing you strong health and gentle energy all through 2027.",
  orange: "Orange — Here's to bright luck and open doors finding you this year.",
  pear: "Pear — May your days be filled with easy laughs and quiet joy.",
  kiwi: "Kiwi — Wishing you abundance in every dream you're working toward.",
  melon: "Melon — May 2027 bring you sweetness in every moment, big and small."
};

const tableState = {
  bottlePopped: false,
  isPouring: false,
  glassesFilled: false,
  isClinking: false,
  eatenGrapes: new Set(),
  timers: [],
  pourRaf: null
};

function scheduleTableTimer(fn, ms) {
  const id = setTimeout(() => {
    tableState.timers = tableState.timers.filter((t) => t !== id);
    fn();
  }, ms);
  tableState.timers.push(id);
  return id;
}

function clearTableTimers() {
  tableState.timers.forEach((id) => clearTimeout(id));
  tableState.timers = [];
  if (tableState.pourRaf) {
    cancelAnimationFrame(tableState.pourRaf);
    tableState.pourRaf = null;
  }
  tableState.isPouring = false;
  tableState.isClinking = false;
  const bottle = document.getElementById("table-bottle");
  const stream = document.getElementById("tbl-pour-stream");
  const glasses = document.getElementById("table-glasses");
  if (bottle) bottle.classList.remove("is-tilting-1", "is-tilting-2", "is-nudge");
  if (stream) {
    stream.setAttribute("opacity", "0");
    stream.setAttribute("d", "");
  }
  if (glasses) glasses.classList.remove("is-clinking");
}

function setTableMessage(text, tone = "") {
  const el = document.getElementById("table-message");
  if (!el) return;
  el.textContent = text;
  el.classList.remove("is-cheers", "is-wish", "is-pop");
  if (tone) el.classList.add(`is-${tone}`);
  if (!prefersReducedMotion) {
    void el.offsetWidth;
    el.classList.add("is-pop");
  }
}

function updateTableCounter() {
  const counter = document.getElementById("table-grape-counter");
  if (!counter) return;
  counter.textContent = `${tableState.eatenGrapes.size} of 12`;
}

function getElementCenter(el) {
  if (!el) return { x: window.innerWidth * 0.5, y: window.innerHeight * 0.6 };
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5 };
}

function spawnTableParticles(x, y, options = {}) {
  if (prefersReducedMotion) return;
  const layer = document.getElementById("table-fx-layer");
  if (!layer) return;

  const {
    count = 14,
    colors = ["#85CED1", "#F7A8C4", "#F6E3B0", "#FFF8EE"],
    spreadX = 90,
    minY = -120,
    maxY = -30,
    shape = "confetti",
    duration = 880
  } = options;

  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    p.className = "tbl-particle";
    const size = shape === "confetti" ? 5 + Math.random() * 5 : 4 + Math.random() * 4.5;
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.width = `${size}px`;
    p.style.height = shape === "confetti" ? `${size * 0.55}px` : `${size}px`;
    p.style.borderRadius = shape === "confetti" ? "2px" : "999px";
    const color = colors[i % colors.length];
    p.style.background = color;
    p.style.boxShadow = shape === "sparkle" ? `0 0 8px ${color}` : "none";
    const dx = (Math.random() - 0.5) * 2 * spreadX;
    const dy = minY + Math.random() * (maxY - minY);
    p.style.setProperty("--dx", `${dx.toFixed(1)}px`);
    p.style.setProperty("--dy", `${dy.toFixed(1)}px`);
    p.style.setProperty("--rot", `${((Math.random() - 0.5) * 520).toFixed(0)}deg`);
    p.style.setProperty("--dur", `${Math.round(duration + Math.random() * 260)}ms`);
    layer.appendChild(p);
    scheduleTableTimer(() => p.remove(), duration + 320);
  }
}

function spawnTableHearts(count = 18) {
  if (prefersReducedMotion) return;
  const layer = document.getElementById("table-fx-layer");
  if (!layer) return;
  const glyphs = ["💗", "💖", "✨", "💕", "🩷"];
  const w = window.innerWidth;
  const h = window.innerHeight;

  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "tbl-heart";
    el.textContent = glyphs[i % glyphs.length];
    const startX = w * (0.14 + Math.random() * 0.72);
    const startY = h * (0.58 + Math.random() * 0.2);
    el.style.left = `${startX.toFixed(1)}px`;
    el.style.top = `${startY.toFixed(1)}px`;
    el.style.setProperty("--sz", `${16 + Math.round(Math.random() * 14)}px`);
    el.style.setProperty("--dx", `${((Math.random() - 0.5) * 110).toFixed(0)}px`);
    el.style.setProperty("--dy", `${(-150 - Math.random() * 140).toFixed(0)}px`);
    el.style.setProperty("--dur", `${Math.round(1800 + Math.random() * 1200)}ms`);
    layer.appendChild(el);
    scheduleTableTimer(() => el.remove(), 3200);
  }
}

function setGlassFill(idx, frac) {
  const clamped = Math.max(0, Math.min(1, frac));
  const rect = document.getElementById(`tbl-liquid-${idx}`);
  const meniscus = document.getElementById(`tbl-meniscus-${idx}`);
  const bubbles = document.getElementById(`tbl-bubbles-${idx}`);
  const maxH = 34;
  const baseY = 132;
  const h = maxH * clamped;
  if (rect) {
    rect.setAttribute("y", String((baseY - h).toFixed(1)));
    rect.setAttribute("height", String(h.toFixed(1)));
  }
  if (meniscus) {
    meniscus.setAttribute("cy", String((baseY - h).toFixed(1)));
    meniscus.setAttribute("opacity", clamped > 0.04 ? "0.92" : "0");
    meniscus.setAttribute("rx", String((6 + clamped * 5.2).toFixed(1)));
  }
  if (bubbles) {
    bubbles.setAttribute("opacity", clamped > 0.25 ? "1" : "0");
  }
}

function animateGlassFill(idx, from, to, durationMs) {
  if (prefersReducedMotion || durationMs <= 0) {
    setGlassFill(idx, to);
    return;
  }
  const start = performance.now();
  const step = (now) => {
    const t = Math.min(1, (now - start) / durationMs);
    const eased = 1 - Math.pow(1 - t, 2);
    setGlassFill(idx, from + (to - from) * eased);
    if (t < 1) {
      tableState.pourRaf = requestAnimationFrame(step);
    } else {
      tableState.pourRaf = null;
    }
  };
  tableState.pourRaf = requestAnimationFrame(step);
}

function handleBottleTap() {
  if (tableState.isPouring) return;
  const bottle = document.getElementById("table-bottle");
  const cork = document.getElementById("tbl-cork");
  const stream = document.getElementById("tbl-pour-stream");
  if (!bottle || !cork) return;

  if (tableState.bottlePopped && tableState.glassesFilled) {
    // Gentle top-up sparkle if already poured
    AudioFX.playWinePour(0.55);
    if (!prefersReducedMotion) {
      bottle.classList.remove("is-nudge");
      void bottle.getBoundingClientRect();
      bottle.classList.add("is-nudge");
    }
    const g1 = document.getElementById("tbl-glass-1");
    const g2 = document.getElementById("tbl-glass-2");
    const p1 = getElementCenter(g1);
    const p2 = getElementCenter(g2);
    spawnTableParticles(p1.x, p1.y - 24, { count: 7, colors: ["#FFF8EE", "#F7A8C4", "#F6E3B0"], shape: "sparkle", spreadX: 28, minY: -55, maxY: -15 });
    spawnTableParticles(p2.x, p2.y - 24, { count: 7, colors: ["#FFF8EE", "#85CED1", "#F6E3B0"], shape: "sparkle", spreadX: 28, minY: -55, maxY: -15 });
    setTableMessage("Sparkling and ready — tap a glass for a toast!", "cheers");
    return;
  }

  tableState.bottlePopped = true;
  tableState.isPouring = true;
  cork.classList.add("is-popped");
  AudioFX.playCorkPop();

  const bCenter = getElementCenter(bottle);
  spawnTableParticles(bCenter.x, bCenter.y - 68, {
    count: 26,
    colors: ["#85CED1", "#F7A8C4", "#F6E3B0", "#E8C97E", "#FFF8EE"],
    spreadX: 110,
    minY: -155,
    maxY: -35,
    shape: "confetti",
    duration: 1050
  });
  setTableMessage("Pop! Pouring a glass for both of us…", "cheers");

  if (prefersReducedMotion) {
    setGlassFill(1, 0.86);
    setGlassFill(2, 0.86);
    tableState.glassesFilled = true;
    tableState.isPouring = false;
    setTableMessage("Both glasses poured! Tap a glass for Cheers!", "cheers");
    return;
  }

  // Tilt to glass 1 and pour
  scheduleTableTimer(() => {
    bottle.classList.add("is-tilting-1");
    scheduleTableTimer(() => {
      if (stream) {
        stream.setAttribute("d", "M197 60 Q206 70 207 120");
        stream.setAttribute("opacity", "0.9");
      }
      AudioFX.playWinePour(0.85);
      animateGlassFill(1, 0, 0.86, 760);
    }, 340);

    // Move to glass 2 and pour
    scheduleTableTimer(() => {
      if (stream) stream.setAttribute("opacity", "0");
      bottle.classList.remove("is-tilting-1");
      bottle.classList.add("is-tilting-2");
      scheduleTableTimer(() => {
        if (stream) {
          stream.setAttribute("d", "M255 60 Q264 70 265 120");
          stream.setAttribute("opacity", "0.9");
        }
        AudioFX.playWinePour(0.85);
        animateGlassFill(2, 0, 0.86, 760);
      }, 300);
    }, 1180);

    // Set bottle back upright
    scheduleTableTimer(() => {
      if (stream) {
        stream.setAttribute("opacity", "0");
        stream.setAttribute("d", "");
      }
      bottle.classList.remove("is-tilting-2");
      tableState.glassesFilled = true;
      tableState.isPouring = false;
      setTableMessage("Both glasses poured! Tap a glass to cheers ✨", "cheers");
    }, 2300);
  }, 420);
}

function handleGlassesTap() {
  if (tableState.isClinking) return;
  const glasses = document.getElementById("table-glasses");
  const spark = document.getElementById("tbl-clink-spark");
  if (!glasses) return;

  tableState.isClinking = true;
  AudioFX.playGlassClink();
  setTableMessage("Cheers to 2027!", "cheers");

  if (!prefersReducedMotion) {
    glasses.classList.add("is-clinking");
    if (spark) {
      spark.classList.remove("is-spark");
      void spark.getBoundingClientRect();
      spark.classList.add("is-spark");
    }
    const c = getElementCenter(glasses);
    spawnTableParticles(c.x, c.y - 34, {
      count: 18,
      colors: ["#FFF8EE", "#F6E3B0", "#F7A8C4", "#85CED1"],
      spreadX: 74,
      minY: -96,
      maxY: -12,
      shape: "sparkle",
      duration: 850
    });
    scheduleTableTimer(() => {
      glasses.classList.remove("is-clinking");
      tableState.isClinking = false;
    }, 460);
  } else {
    tableState.isClinking = false;
  }
}

function handleFruitTap(fruitEl) {
  const kind = fruitEl.getAttribute("data-fruit");
  const wish = TABLE_FRUIT_WISHES[kind];
  if (!wish) return;

  AudioFX.playFruitBoing();
  setTableMessage(wish, "wish");

  if (!prefersReducedMotion) {
    fruitEl.classList.remove("is-bouncing");
    void fruitEl.getBoundingClientRect();
    fruitEl.classList.add("is-bouncing");
    const c = getElementCenter(fruitEl);
    spawnTableParticles(c.x, c.y - 10, {
      count: 8,
      colors: ["#F6E3B0", "#85CED1", "#F7A8C4", "#FFF8EE"],
      spreadX: 44,
      minY: -62,
      maxY: -16,
      shape: "sparkle",
      duration: 680
    });
    scheduleTableTimer(() => fruitEl.classList.remove("is-bouncing"), 600);
  }
}

function handleGrapeTap(grapeEl) {
  const num = Number(grapeEl.getAttribute("data-grape"));
  if (!num || tableState.eatenGrapes.has(num)) return;

  tableState.eatenGrapes.add(num);
  const count = tableState.eatenGrapes.size;
  grapeEl.setAttribute("aria-disabled", "true");
  grapeEl.tabIndex = -1;

  AudioFX.playGrapePop(count);

  const c = getElementCenter(grapeEl);
  spawnTableParticles(c.x, c.y, {
    count: 11,
    colors: ["#F7A8C4", "#D084C2", "#F6E3B0", "#85CED1", "#FFF8EE"],
    spreadX: 52,
    minY: -68,
    maxY: 16,
    shape: "sparkle",
    duration: 720
  });

  if (prefersReducedMotion) {
    grapeEl.classList.add("is-eaten");
  } else {
    grapeEl.classList.add("is-eating");
    scheduleTableTimer(() => {
      grapeEl.classList.remove("is-eating");
      grapeEl.classList.add("is-eaten");
    }, 310);
  }

  updateTableCounter();
  const grapeShadow = document.getElementById("tbl-grape-shadow");
  if (grapeShadow) {
    grapeShadow.setAttribute("opacity", String(Math.max(0.08, 1 - count / 12).toFixed(2)));
  }
  const line = TABLE_GRAPE_LINES[count - 1] || "Sweet wish made.";
  setTableMessage(line, "");

  if (count >= 12) {
    triggerTableGrapesFinale();
  }
}

function triggerTableGrapesFinale() {
  const finaleCard = document.getElementById("table-finale-card");
  scheduleTableTimer(() => {
    if (finaleCard) {
      finaleCard.hidden = false;
      const againBtn = document.getElementById("btn-table-again");
      if (againBtn) againBtn.focus({ preventScroll: true });
    }
    AudioFX.playChime();
    spawnTableHearts(22);

    // Heart & firework celebration in the live sky behind the table
    if (!prefersReducedMotion && World) {
      World.triggerGrandFinale(5.0);
      const w = World.width || window.innerWidth;
      const h = World.horizonY || window.innerHeight * 0.42;
      World.launchRocket(w * 0.5, h * 0.34, { size: 1.45, shell: "heart" });
      scheduleTableTimer(() => {
        World.launchRocket(w * 0.28, h * 0.28, { size: 1.25, shell: "heart" });
      }, 360);
      scheduleTableTimer(() => {
        World.launchRocket(w * 0.72, h * 0.3, { size: 1.25, shell: "heart" });
      }, 680);
    }
  }, prefersReducedMotion ? 20 : 420);
}

function resetDiningTable() {
  clearTableTimers();
  tableState.bottlePopped = false;
  tableState.glassesFilled = false;
  tableState.eatenGrapes.clear();

  const cork = document.getElementById("tbl-cork");
  if (cork) cork.classList.remove("is-popped");
  setGlassFill(1, 0);
  setGlassFill(2, 0);

  document.querySelectorAll("#table-grapes .tbl-grape").forEach((g) => {
    g.classList.remove("is-eating", "is-eaten");
    g.removeAttribute("aria-disabled");
    g.tabIndex = 0;
  });

  const finaleCard = document.getElementById("table-finale-card");
  if (finaleCard) finaleCard.hidden = true;

  const grapeShadow = document.getElementById("tbl-grape-shadow");
  if (grapeShadow) grapeShadow.setAttribute("opacity", "1");

  const fxLayer = document.getElementById("table-fx-layer");
  if (fxLayer) fxLayer.innerHTML = "";

  updateTableCounter();
  setTableMessage("Tap the bottle, glasses, fruits, or grapes ✨", "");
}

function bindTableButton(el, handler) {
  if (!el) return;
  el.addEventListener("click", (e) => {
    e.stopPropagation();
    if (AudioFX.enabled && AudioFX.hasBegun && AudioFX.ctx && AudioFX.ctx.state !== "running") {
      AudioFX.unlock();
    }
    handler(el);
  });
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      e.stopPropagation();
      handler(el);
    }
  });
}

function initDiningTable() {
  bindTableButton(document.getElementById("table-bottle"), handleBottleTap);
  bindTableButton(document.getElementById("table-glasses"), handleGlassesTap);
  document.querySelectorAll("#screen-table .tbl-fruit").forEach((fruit) => {
    bindTableButton(fruit, handleFruitTap);
  });
  document.querySelectorAll("#table-grapes .tbl-grape").forEach((grape) => {
    bindTableButton(grape, handleGrapeTap);
  });
  document.getElementById("btn-table-again")?.addEventListener("click", resetDiningTable);
  updateTableCounter();
  if (typeof requestIdleCallback === "function") {
    requestIdleCallback(() => preloadTableLanternPhotos(), { timeout: 2500 });
  } else {
    setTimeout(preloadTableLanternPhotos, 1200);
  }
}

/* ---------- Dining Table Flying Polaroid Lanterns (independent from Flowers) ---------- */
const TABLE_LANTERN_PHOTOS = [
  "assets/a449bddb-e325-4434-8ff8-3d0a8599f2fe.jpg",
  "assets/c19a54fd-b980-48b4-8aca-e71b321131f3.jpg",
  "assets/eb84964e-d672-4f63-9f96-0c71fb873a9f.jpg",
  "assets/6fb1d0e1-fb0c-4d1b-b094-233cc91e6b6a.jpg",
  "assets/e1.jpg",
  "assets/e2.jpg",
  "assets/e3.jpg",
  "assets/e4.jpg"
];

const TABLE_LANTERN_COLORS = ["pink", "aqua", "gold"];
const TABLE_LANTERN_INTERVAL_MS = 4000;

const tableLanternState = {
  active: false,
  runId: 0,
  timers: [],
  spawnTimer: null,
  activeItems: new Set(),
  deck: [],
  lastPhoto: "",
  lastColor: "",
  preloadPromise: null,
  preloaded: new Map(), // src -> { img, width, height, ready }
  visibilityBound: false
};

function getTableLanternMaxCount() {
  return window.matchMedia("(max-width: 767px)").matches ? 2 : 3;
}

function preloadTableLanternPhotos() {
  if (tableLanternState.preloadPromise) return tableLanternState.preloadPromise;

  const jobs = TABLE_LANTERN_PHOTOS.map(
    (src) =>
      new Promise((resolve) => {
        const img = new Image();
        img.decoding = "async";
        const entry = { img, width: 1, height: 1, ready: false };
        tableLanternState.preloaded.set(src, entry);

        const done = (ok) => {
          if (ok && img.naturalWidth > 0 && img.naturalHeight > 0) {
            entry.width = img.naturalWidth;
            entry.height = img.naturalHeight;
            entry.ready = true;
          }
          if (ok && typeof img.decode === "function") {
            img.decode().catch(() => {}).finally(resolve);
          } else {
            resolve();
          }
        };

        img.addEventListener("load", () => done(true), { once: true });
        img.addEventListener("error", () => done(false), { once: true });
        img.src = src;
        if (img.complete && img.naturalWidth > 0) done(true);
      })
  );

  tableLanternState.preloadPromise = Promise.all(jobs);
  return tableLanternState.preloadPromise;
}

function shuffleTableLanternArray(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function nextTableLanternPhoto() {
  const readySources = TABLE_LANTERN_PHOTOS.filter((src) => {
    const entry = tableLanternState.preloaded.get(src);
    return entry && entry.ready;
  });
  const pool = readySources.length > 0 ? readySources : TABLE_LANTERN_PHOTOS;

  if (tableLanternState.deck.length === 0) {
    tableLanternState.deck = shuffleTableLanternArray(pool);
    if (
      tableLanternState.deck.length > 1 &&
      tableLanternState.deck[tableLanternState.deck.length - 1] === tableLanternState.lastPhoto
    ) {
      const swapIdx = Math.floor(Math.random() * (tableLanternState.deck.length - 1));
      const lastIdx = tableLanternState.deck.length - 1;
      [tableLanternState.deck[swapIdx], tableLanternState.deck[lastIdx]] = [
        tableLanternState.deck[lastIdx],
        tableLanternState.deck[swapIdx]
      ];
    }
  }

  let src = tableLanternState.deck.pop();
  if (!readySources.includes(src) && readySources.length > 0) {
    src = readySources[0];
  }
  tableLanternState.lastPhoto = src;
  return src;
}

function nextTableLanternColor() {
  const choices = TABLE_LANTERN_COLORS.filter((c) => c !== tableLanternState.lastColor);
  const picked = choices[Math.floor(Math.random() * choices.length)] || TABLE_LANTERN_COLORS[0];
  tableLanternState.lastColor = picked;
  return picked;
}

function pickTableLanternLane(maxCount) {
  const occupied = new Set(Array.from(tableLanternState.activeItems).map((item) => item.lane));
  const free = [];
  for (let i = 0; i < maxCount; i++) {
    if (!occupied.has(i)) free.push(i);
  }
  if (free.length === 0) return -1;
  return free[Math.floor(Math.random() * free.length)];
}

function getTableLanternLaneX(vw, lane, maxCount, itemWidth, swayMag) {
  const edgePad = 10;
  const usableW = Math.max(itemWidth, vw - edgePad * 2);
  const laneW = usableW / maxCount;
  const laneStart = edgePad + lane * laneW;
  const laneInnerPad = Math.max(4, swayMag + 2);
  const minX = laneStart + laneInnerPad;
  const maxX = laneStart + laneW - itemWidth - laneInnerPad;
  if (maxX <= minX) {
    return laneStart + (laneW - itemWidth) * 0.5;
  }
  return minX + Math.random() * (maxX - minX);
}

function scheduleTableLanternTimer(fn, ms, runId) {
  const id = setTimeout(() => {
    tableLanternState.timers = tableLanternState.timers.filter((t) => t !== id);
    if (!tableLanternState.active || tableLanternState.runId !== runId) return;
    fn();
  }, ms);
  tableLanternState.timers.push(id);
  return id;
}

function scheduleNextTableLanternSpawn(runId, delayMs = TABLE_LANTERN_INTERVAL_MS) {
  if (!tableLanternState.active || tableLanternState.runId !== runId) return;
  if (tableLanternState.spawnTimer) {
    clearTimeout(tableLanternState.spawnTimer);
    tableLanternState.spawnTimer = null;
  }
  tableLanternState.spawnTimer = setTimeout(() => {
    tableLanternState.spawnTimer = null;
    if (!tableLanternState.active || tableLanternState.runId !== runId) return;
    if (document.hidden || appState.currentScreen !== "table") return;

    if (tableLanternState.activeItems.size < getTableLanternMaxCount()) {
      spawnTableLantern(runId);
    }
    scheduleNextTableLanternSpawn(runId, TABLE_LANTERN_INTERVAL_MS);
  }, delayMs);
}

function removeTableLantern(item) {
  if (!tableLanternState.activeItems.has(item)) return;
  tableLanternState.activeItems.delete(item);
  item.el.remove();
}

function spawnTableLantern(runId) {
  if (!tableLanternState.active || tableLanternState.runId !== runId) return;
  if (appState.currentScreen !== "table") return;
  const layer = document.getElementById("table-lantern-layer");
  if (!layer) return;

  const maxCount = getTableLanternMaxCount();
  if (tableLanternState.activeItems.size >= maxCount) return;

  const lane = pickTableLanternLane(maxCount);
  if (lane === -1) return;

  const isPhone = maxCount <= 2;
  const vw = layer.clientWidth || window.innerWidth;
  const vh = layer.clientHeight || window.innerHeight;
  const src = nextTableLanternPhoto();
  const color = nextTableLanternColor();
  const entry = tableLanternState.preloaded.get(src);
  const ratio = entry && entry.width > 0 && entry.height > 0 ? entry.width / entry.height : 1;

  const swayMag = isPhone ? 6 + Math.random() * 4 : 8 + Math.random() * 5;
  const laneW = Math.max(80, (vw - 20) / maxCount);
  const maxPolaroidW = Math.max(44, Math.floor(laneW - swayMag * 2 - 12));

  // Balance visual size across portrait, square, and landscape photos with zero cropping
  const baseWidth = isPhone ? 54 + Math.random() * 12 : 70 + Math.random() * 18;
  const framePad = isPhone ? 3 : 4;
  const chinPad = isPhone ? 8 : 10;
  const maxPhotoW = Math.max(36, maxPolaroidW - framePad * 2);
  const photoW = Math.round(Math.max(36, Math.min(100, maxPhotoW, baseWidth * Math.pow(ratio, 0.32))));
  const photoH = Math.round(photoW / ratio);
  const polaroidW = photoW + framePad * 2;
  const lanternW = Math.round(Math.max(22, Math.min(34, polaroidW * 0.36)));
  const lanternH = Math.round(lanternW * 1.28);
  const stringH = isPhone ? 8 + Math.round(Math.random() * 4) : 10 + Math.round(Math.random() * 6);
  const totalH = lanternH + stringH + photoH + framePad + chinPad;

  const x = getTableLanternLaneX(vw, lane, maxCount, polaroidW, swayMag);
  const horizonHeight = Math.min(vh * 0.325, 286);
  const skyBottom = vh - horizonHeight;
  const maxOp = (0.8 + Math.random() * 0.14).toFixed(2);

  const el = document.createElement("div");
  el.className = `table-sky-lantern table-sky-lantern--${color}`;
  el.style.left = `${x.toFixed(1)}px`;
  el.style.setProperty("--tl-pw", `${polaroidW}px`);
  el.style.setProperty("--tl-lw", `${lanternW}px`);
  el.style.setProperty("--tl-lh", `${lanternH}px`);
  el.style.setProperty("--tl-str", `${stringH}px`);
  el.style.setProperty("--tl-flicker", `${(1.25 + Math.random() * 0.85).toFixed(2)}s`);
  el.style.setProperty("--max-op", maxOp);

  const lantern = document.createElement("div");
  lantern.className = "tl-lantern";
  lantern.innerHTML =
    '<div class="tl-lantern-glow"></div>' +
    '<div class="tl-lantern-body"><div class="tl-flame"></div></div>' +
    '<div class="tl-lantern-rim"></div>';

  const stringEl = document.createElement("div");
  stringEl.className = "tl-string";

  const polaroid = document.createElement("div");
  polaroid.className = "tl-polaroid";
  polaroid.style.padding = `${framePad}px ${framePad}px ${chinPad}px`;

  const img = document.createElement("img");
  img.src = src;
  img.alt = "";
  img.decoding = "async";
  img.draggable = false;
  if (entry && entry.ready) {
    img.width = entry.width;
    img.height = entry.height;
  }
  polaroid.appendChild(img);

  el.appendChild(lantern);
  el.appendChild(stringEl);
  el.appendChild(polaroid);

  const item = { el, x, lane };
  tableLanternState.activeItems.add(item);

  if (prefersReducedMotion) {
    el.classList.add("is-reduced");
    const layerRect = layer.getBoundingClientRect();
    const hudRect = document.querySelector("#screen-table .table-hud-card")?.getBoundingClientRect();
    const finaleCard = document.getElementById("table-finale-card");
    const finaleRect = finaleCard && !finaleCard.hidden ? finaleCard.getBoundingClientRect() : null;
    const topCardBottom = Math.max(
      hudRect ? hudRect.bottom - layerRect.top : vh * 0.24,
      finaleRect ? finaleRect.bottom - layerRect.top : 0
    );
    const minY = topCardBottom + 8;
    const maxY = Math.max(minY + 4, skyBottom - totalH - 6);
    const y = minY + Math.random() * Math.max(0, maxY - minY);
    el.style.top = `${Math.round(y)}px`;
    el.style.opacity = "0";
    layer.appendChild(el);

    requestAnimationFrame(() => {
      if (!tableLanternState.active || tableLanternState.runId !== runId) return;
      requestAnimationFrame(() => {
        if (!tableLanternState.active || tableLanternState.runId !== runId) return;
        el.style.opacity = maxOp;
      });
    });

    scheduleTableLanternTimer(() => {
      el.style.opacity = "0";
      scheduleTableLanternTimer(() => removeTableLantern(item), 1300, runId);
    }, 3000, runId);
    return;
  }

  // Calm upward drift (~8 seconds) from behind the tablecloth horizon with gentle sway & slight tilt
  const startY = Math.round(skyBottom - totalH * 0.12 + Math.random() * 14);
  const endY = Math.round(-totalH * 0.18 + Math.random() * Math.max(16, vh * 0.06));
  const riseDist = endY - startY;
  const durMs = Math.round(7600 + Math.random() * 800);
  const dir = Math.random() > 0.5 ? 1 : -1;

  el.style.top = `${startY}px`;
  el.style.setProperty("--rise", `${riseDist}px`);
  el.style.setProperty("--dur", `${durMs}ms`);
  el.style.setProperty("--sway1", `${(dir * swayMag * (0.7 + Math.random() * 0.3)).toFixed(1)}px`);
  el.style.setProperty("--sway2", `${(-dir * swayMag * (0.6 + Math.random() * 0.3)).toFixed(1)}px`);
  el.style.setProperty("--sway3", `${(dir * swayMag * (0.65 + Math.random() * 0.3)).toFixed(1)}px`);
  el.style.setProperty("--sway4", `${(-dir * swayMag * (0.3 + Math.random() * 0.25)).toFixed(1)}px`);
  el.style.setProperty("--r0", `${(-dir * (1.2 + Math.random() * 1.1)).toFixed(1)}deg`);
  el.style.setProperty("--r1", `${(dir * (1.2 + Math.random() * 1.4)).toFixed(1)}deg`);
  el.style.setProperty("--r2", `${(-dir * (1.1 + Math.random() * 1.3)).toFixed(1)}deg`);
  el.style.setProperty("--r3", `${(dir * (1.2 + Math.random() * 1.3)).toFixed(1)}deg`);
  el.style.setProperty("--r4", `${(-dir * (0.8 + Math.random() * 1.0)).toFixed(1)}deg`);
  el.classList.add("is-floating");

  el.addEventListener(
    "animationend",
    (e) => {
      if (e.animationName === "tableLanternFloat") removeTableLantern(item);
    },
    { once: true }
  );

  layer.appendChild(el);
  scheduleTableLanternTimer(() => removeTableLantern(item), durMs + 1000, runId);
}

function handleTableLanternVisibility() {
  if (!tableLanternState.active) return;
  if (document.hidden) {
    if (tableLanternState.spawnTimer) {
      clearTimeout(tableLanternState.spawnTimer);
      tableLanternState.spawnTimer = null;
    }
  } else if (appState.currentScreen === "table") {
    scheduleNextTableLanternSpawn(tableLanternState.runId, TABLE_LANTERN_INTERVAL_MS);
  }
}

function startTableLanterns() {
  if (appState.currentScreen !== "table") return;
  stopTableLanterns();
  tableLanternState.active = true;
  const runId = ++tableLanternState.runId;

  if (!tableLanternState.visibilityBound) {
    tableLanternState.visibilityBound = true;
    document.addEventListener("visibilitychange", handleTableLanternVisibility);
  }

  preloadTableLanternPhotos().finally(() => {
    if (!tableLanternState.active || tableLanternState.runId !== runId) return;
    if (document.hidden || appState.currentScreen !== "table") return;
    spawnTableLantern(runId);
    scheduleNextTableLanternSpawn(runId, TABLE_LANTERN_INTERVAL_MS);
  });
}

function stopTableLanterns() {
  tableLanternState.active = false;
  tableLanternState.runId++;
  if (tableLanternState.spawnTimer) {
    clearTimeout(tableLanternState.spawnTimer);
    tableLanternState.spawnTimer = null;
  }
  tableLanternState.timers.forEach((id) => clearTimeout(id));
  tableLanternState.timers = [];
  tableLanternState.activeItems.clear();
  const layer = document.getElementById("table-lantern-layer");
  if (layer) layer.innerHTML = "";
}

/* ---------- Flowers Screen Flying Polaroid Lanterns (after all 6 roses open) ---------- */
const FLOWER_LANTERN_PHOTOS = [
  "assets/a449bddb-e325-4434-8ff8-3d0a8599f2fe.jpg",
  "assets/c19a54fd-b980-48b4-8aca-e71b321131f3.jpg",
  "assets/eb84964e-d672-4f63-9f96-0c71fb873a9f.jpg",
  "assets/6fb1d0e1-fb0c-4d1b-b094-233cc91e6b6a.jpg",
  "assets/e1.jpg",
  "assets/e2.jpg",
  "assets/e3.jpg",
  "assets/e4.jpg"
];

const FLOWER_LANTERN_COLORS = ["pink", "aqua", "gold"];
const FLOWER_LANTERN_INTERVAL_MS = 4000;

const flowerLanternState = {
  active: false,
  runId: 0,
  timers: [],
  spawnTimer: null,
  activeItems: new Set(),
  deck: [],
  lastPhoto: "",
  lastColor: "",
  preloadPromise: null,
  preloaded: new Map(), // src -> { img, width, height, ready }
  visibilityBound: false
};

function areAllFlowersOpened() {
  const total = Math.min((CONFIG.flowers || []).length, 6);
  return total > 0 && appState.openedFlowers.size >= total;
}

function getFlowerLanternMaxCount() {
  return window.matchMedia("(max-width: 767px)").matches ? 2 : 3;
}

function shuffleArray(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function preloadFlowerLanternPhotos() {
  if (flowerLanternState.preloadPromise) return flowerLanternState.preloadPromise;

  const jobs = FLOWER_LANTERN_PHOTOS.map(
    (src) =>
      new Promise((resolve) => {
        const img = new Image();
        img.decoding = "async";
        const entry = { img, width: 1, height: 1, ready: false };
        flowerLanternState.preloaded.set(src, entry);

        const done = (ok) => {
          if (ok && img.naturalWidth > 0 && img.naturalHeight > 0) {
            entry.width = img.naturalWidth;
            entry.height = img.naturalHeight;
            entry.ready = true;
          }
          if (ok && typeof img.decode === "function") {
            img.decode().catch(() => {}).finally(resolve);
          } else {
            resolve();
          }
        };

        img.addEventListener("load", () => done(true), { once: true });
        img.addEventListener("error", () => done(false), { once: true });
        img.src = src;
        if (img.complete && img.naturalWidth > 0) done(true);
      })
  );

  flowerLanternState.preloadPromise = Promise.all(jobs);
  return flowerLanternState.preloadPromise;
}

function nextFlowerLanternPhoto() {
  const readySources = FLOWER_LANTERN_PHOTOS.filter((src) => {
    const entry = flowerLanternState.preloaded.get(src);
    return entry && entry.ready;
  });
  const pool = readySources.length > 0 ? readySources : FLOWER_LANTERN_PHOTOS;

  if (flowerLanternState.deck.length === 0) {
    flowerLanternState.deck = shuffleArray(pool);
    if (
      flowerLanternState.deck.length > 1 &&
      flowerLanternState.deck[flowerLanternState.deck.length - 1] === flowerLanternState.lastPhoto
    ) {
      const swapIdx = Math.floor(Math.random() * (flowerLanternState.deck.length - 1));
      const lastIdx = flowerLanternState.deck.length - 1;
      [flowerLanternState.deck[swapIdx], flowerLanternState.deck[lastIdx]] = [
        flowerLanternState.deck[lastIdx],
        flowerLanternState.deck[swapIdx]
      ];
    }
  }

  let src = flowerLanternState.deck.pop();
  if (!readySources.includes(src) && readySources.length > 0) {
    src = readySources[0];
  }
  flowerLanternState.lastPhoto = src;
  return src;
}

function nextFlowerLanternColor() {
  const choices = FLOWER_LANTERN_COLORS.filter((c) => c !== flowerLanternState.lastColor);
  const picked = choices[Math.floor(Math.random() * choices.length)] || FLOWER_LANTERN_COLORS[0];
  flowerLanternState.lastColor = picked;
  return picked;
}

function pickFlowerLanternLane(maxCount) {
  const occupied = new Set(Array.from(flowerLanternState.activeItems).map((item) => item.lane));
  const free = [];
  for (let i = 0; i < maxCount; i++) {
    if (!occupied.has(i)) free.push(i);
  }
  if (free.length === 0) return -1;
  return free[Math.floor(Math.random() * free.length)];
}

function getFlowerLanternLaneX(vw, lane, maxCount, itemWidth, swayMag) {
  const edgePad = 10;
  const usableW = Math.max(itemWidth, vw - edgePad * 2);
  const laneW = usableW / maxCount;
  const laneStart = edgePad + lane * laneW;
  const laneInnerPad = Math.max(4, swayMag + 2);
  const minX = laneStart + laneInnerPad;
  const maxX = laneStart + laneW - itemWidth - laneInnerPad;
  if (maxX <= minX) {
    return laneStart + (laneW - itemWidth) * 0.5;
  }
  return minX + Math.random() * (maxX - minX);
}

function scheduleFlowerLanternTimer(fn, ms, runId) {
  const id = setTimeout(() => {
    flowerLanternState.timers = flowerLanternState.timers.filter((t) => t !== id);
    if (!flowerLanternState.active || flowerLanternState.runId !== runId) return;
    fn();
  }, ms);
  flowerLanternState.timers.push(id);
  return id;
}

function scheduleNextFlowerLanternSpawn(runId, delayMs = FLOWER_LANTERN_INTERVAL_MS) {
  if (!flowerLanternState.active || flowerLanternState.runId !== runId) return;
  if (flowerLanternState.spawnTimer) {
    clearTimeout(flowerLanternState.spawnTimer);
    flowerLanternState.spawnTimer = null;
  }
  flowerLanternState.spawnTimer = setTimeout(() => {
    flowerLanternState.spawnTimer = null;
    if (!flowerLanternState.active || flowerLanternState.runId !== runId) return;
    if (document.hidden || appState.currentScreen !== "flowers") return;

    if (flowerLanternState.activeItems.size < getFlowerLanternMaxCount()) {
      spawnFlowerLantern(runId);
    }
    scheduleNextFlowerLanternSpawn(runId, FLOWER_LANTERN_INTERVAL_MS);
  }, delayMs);
}

function removeFlowerLantern(item) {
  if (!flowerLanternState.activeItems.has(item)) return;
  flowerLanternState.activeItems.delete(item);
  item.el.remove();
}

function spawnFlowerLantern(runId) {
  if (!flowerLanternState.active || flowerLanternState.runId !== runId) return;
  if (appState.currentScreen !== "flowers") return;
  const layer = document.getElementById("flower-lantern-layer");
  if (!layer) return;

  const maxCount = getFlowerLanternMaxCount();
  if (flowerLanternState.activeItems.size >= maxCount) return;

  const lane = pickFlowerLanternLane(maxCount);
  if (lane === -1) return;

  const isPhone = maxCount <= 2;
  const layerRect = layer.getBoundingClientRect();
  const vw = layer.clientWidth || window.innerWidth;
  const layerH = layer.clientHeight || window.innerHeight;
  const visTop = Math.max(0, -layerRect.top);
  const visH = Math.max(240, Math.min(window.innerHeight, layerH - visTop));

  const src = nextFlowerLanternPhoto();
  const color = nextFlowerLanternColor();
  const entry = flowerLanternState.preloaded.get(src);
  const ratio = entry && entry.width > 0 && entry.height > 0 ? entry.width / entry.height : 1;

  const swayMag = isPhone ? 6 + Math.random() * 4 : 8 + Math.random() * 5;
  const laneW = Math.max(80, (vw - 20) / maxCount);
  const maxPolaroidW = Math.max(44, Math.floor(laneW - swayMag * 2 - 12));

  // Balance visual size across portrait, square, and landscape photos with zero cropping
  const baseWidth = isPhone ? 58 + Math.random() * 12 : 74 + Math.random() * 18;
  const framePad = isPhone ? 3 : 4;
  const chinPad = isPhone ? 8 : 10;
  const maxPhotoW = Math.max(36, maxPolaroidW - framePad * 2);
  const photoW = Math.round(Math.max(36, Math.min(104, maxPhotoW, baseWidth * Math.pow(ratio, 0.32))));
  const photoH = Math.round(photoW / ratio);
  const polaroidW = photoW + framePad * 2;
  const lanternW = Math.round(Math.max(22, Math.min(34, polaroidW * 0.36)));
  const lanternH = Math.round(lanternW * 1.28);
  const stringH = isPhone ? 8 + Math.round(Math.random() * 4) : 10 + Math.round(Math.random() * 6);
  const totalH = lanternH + stringH + photoH + framePad + chinPad;

  const x = getFlowerLanternLaneX(vw, lane, maxCount, polaroidW, swayMag);
  const maxOp = (0.82 + Math.random() * 0.12).toFixed(2);

  const el = document.createElement("div");
  el.className = `flower-sky-lantern flower-sky-lantern--${color}`;
  el.style.left = `${x.toFixed(1)}px`;
  el.style.setProperty("--fl-pw", `${polaroidW}px`);
  el.style.setProperty("--fl-lw", `${lanternW}px`);
  el.style.setProperty("--fl-lh", `${lanternH}px`);
  el.style.setProperty("--fl-str", `${stringH}px`);
  el.style.setProperty("--fl-flicker", `${(1.25 + Math.random() * 0.85).toFixed(2)}s`);
  el.style.setProperty("--max-op", maxOp);

  const lantern = document.createElement("div");
  lantern.className = "fl-lantern";
  lantern.innerHTML =
    '<div class="fl-lantern-glow"></div>' +
    '<div class="fl-lantern-body"><div class="fl-flame"></div></div>' +
    '<div class="fl-lantern-rim"></div>';

  const stringEl = document.createElement("div");
  stringEl.className = "fl-string";

  const polaroid = document.createElement("div");
  polaroid.className = "fl-polaroid";
  polaroid.style.padding = `${framePad}px ${framePad}px ${chinPad}px`;

  const img = document.createElement("img");
  img.src = src;
  img.alt = "";
  img.decoding = "async";
  img.draggable = false;
  if (entry && entry.ready) {
    img.width = entry.width;
    img.height = entry.height;
  }
  polaroid.appendChild(img);

  el.appendChild(lantern);
  el.appendChild(stringEl);
  el.appendChild(polaroid);

  const item = { el, x, lane };
  flowerLanternState.activeItems.add(item);

  if (prefersReducedMotion) {
    el.classList.add("is-reduced");
    const minY = visTop + 68;
    const maxY = Math.max(minY + 4, visTop + visH - totalH - 18);
    const y = minY + Math.random() * Math.max(0, maxY - minY);
    el.style.top = `${Math.round(y)}px`;
    el.style.opacity = "0";
    layer.appendChild(el);

    requestAnimationFrame(() => {
      if (!flowerLanternState.active || flowerLanternState.runId !== runId) return;
      requestAnimationFrame(() => {
        if (!flowerLanternState.active || flowerLanternState.runId !== runId) return;
        el.style.opacity = maxOp;
      });
    });

    scheduleFlowerLanternTimer(() => {
      el.style.opacity = "0";
      scheduleFlowerLanternTimer(() => removeFlowerLantern(item), 1300, runId);
    }, 3000, runId);
    return;
  }

  // Calm upward float (~8 seconds) with a gentle sway and slight tilt
  const startY = Math.round(visTop + visH + 12);
  const endY = Math.round(visTop - totalH - 18);
  const riseDist = endY - startY;
  const durMs = Math.round(7600 + Math.random() * 800);
  const dir = Math.random() > 0.5 ? 1 : -1;

  el.style.top = `${startY}px`;
  el.style.setProperty("--rise", `${riseDist}px`);
  el.style.setProperty("--dur", `${durMs}ms`);
  el.style.setProperty("--sway1", `${(dir * swayMag * (0.7 + Math.random() * 0.3)).toFixed(1)}px`);
  el.style.setProperty("--sway2", `${(-dir * swayMag * (0.6 + Math.random() * 0.3)).toFixed(1)}px`);
  el.style.setProperty("--sway3", `${(dir * swayMag * (0.65 + Math.random() * 0.3)).toFixed(1)}px`);
  el.style.setProperty("--sway4", `${(-dir * swayMag * (0.3 + Math.random() * 0.25)).toFixed(1)}px`);
  el.style.setProperty("--r0", `${(-dir * (1.2 + Math.random() * 1.1)).toFixed(1)}deg`);
  el.style.setProperty("--r1", `${(dir * (1.2 + Math.random() * 1.4)).toFixed(1)}deg`);
  el.style.setProperty("--r2", `${(-dir * (1.1 + Math.random() * 1.3)).toFixed(1)}deg`);
  el.style.setProperty("--r3", `${(dir * (1.2 + Math.random() * 1.3)).toFixed(1)}deg`);
  el.style.setProperty("--r4", `${(-dir * (0.8 + Math.random() * 1.0)).toFixed(1)}deg`);
  el.classList.add("is-floating");

  el.addEventListener(
    "animationend",
    (e) => {
      if (e.animationName === "flowerLanternFloat") removeFlowerLantern(item);
    },
    { once: true }
  );

  layer.appendChild(el);
  // Safety cleanup if animationend is skipped (e.g. backgrounded tab on iOS)
  scheduleFlowerLanternTimer(() => removeFlowerLantern(item), durMs + 1000, runId);
}

function handleFlowerLanternVisibility() {
  if (!flowerLanternState.active) return;
  if (document.hidden) {
    if (flowerLanternState.spawnTimer) {
      clearTimeout(flowerLanternState.spawnTimer);
      flowerLanternState.spawnTimer = null;
    }
  } else if (appState.currentScreen === "flowers" && areAllFlowersOpened()) {
    scheduleNextFlowerLanternSpawn(flowerLanternState.runId, FLOWER_LANTERN_INTERVAL_MS);
  }
}

function startFlowerLanterns() {
  if (appState.currentScreen !== "flowers" || !areAllFlowersOpened()) return;
  stopFlowerLanterns();
  flowerLanternState.active = true;
  const runId = ++flowerLanternState.runId;

  if (!flowerLanternState.visibilityBound) {
    flowerLanternState.visibilityBound = true;
    document.addEventListener("visibilitychange", handleFlowerLanternVisibility);
  }

  preloadFlowerLanternPhotos().finally(() => {
    if (!flowerLanternState.active || flowerLanternState.runId !== runId) return;
    if (document.hidden || appState.currentScreen !== "flowers") return;
    spawnFlowerLantern(runId);
    scheduleNextFlowerLanternSpawn(runId, FLOWER_LANTERN_INTERVAL_MS);
  });
}

function stopFlowerLanterns() {
  flowerLanternState.active = false;
  flowerLanternState.runId++;
  if (flowerLanternState.spawnTimer) {
    clearTimeout(flowerLanternState.spawnTimer);
    flowerLanternState.spawnTimer = null;
  }
  flowerLanternState.timers.forEach((id) => clearTimeout(id));
  flowerLanternState.timers = [];
  flowerLanternState.activeItems.clear();
  const layer = document.getElementById("flower-lantern-layer");
  if (layer) layer.innerHTML = "";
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
  initDiningTable();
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
