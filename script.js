"use strict";

const COLORS = [
  "#FF6B6B", "#FFE66D", "#4ECDC4", "#A855F7", "#F97316", "#22C55E", "#3B82F6", "#EC4899",
  "#F43F5E", "#10B981", "#8B5CF6", "#F59E0B", "#06B6D4", "#84CC16", "#FB7185", "#34D399"
];

const EMOJIS_ALL = [
  "🌈", "⭐", "🎉", "🦄", "🐻", "🐸", "🌸", "🦋", "🎈", "🍭", "🐬", "🦊", "🌺", "🎀", "🐙", "🦁",
  "🍦", "🌟", "🎵", "🐥", "🍕", "🚀", "🎮", "🌻", "🐠", "🦩", "🎪", "🍓", "🐳", "🎭", "🌙", "💫",
  "🐝", "🦜", "🐼", "🍩", "🌊", "🦖", "🎠", "🌴", "🐡", "🦋", "🎯", "🍉", "🦔", "🐓", "🌮", "🎸",
  "🦕", "🐙", "🍄", "🌈", "💎", "🎺", "🐢", "🦌", "🍀", "🎻", "🐋", "🦑", "🌵", "🎷", "🦁", "🐯"
];

const LETTER_MAP = {
  a: "🐊 A", b: "🐻 B", c: "🐱 C", d: "🐶 D", e: "🦅 E", f: "🐸 F", g: "🦒 G", h: "🦛 H",
  i: "🦋 I", j: "🦘 J", k: "🦁 K", l: "🦎 L", m: "🐒 M", n: "🐦 N", o: "🦉 O", p: "🐧 P",
  q: "🦆 Q", r: "🐰 R", s: "🐍 S", t: "🐯 T", u: "🦄 U", v: "🦊 V", w: "🐺 W", x: "🦩 X",
  y: "🐎 Y", z: "🦓 Z"
};

const NUM_MAP = {
  "0": "0️⃣", "1": "1️⃣", "2": "2️⃣", "3": "3️⃣", "4": "4️⃣",
  "5": "5️⃣", "6": "6️⃣", "7": "7️⃣", "8": "8️⃣", "9": "9️⃣"
};

const WORD_LABELS = {
  a: "Apple 🍎", b: "Ball 🏀", c: "Cat 🐱", d: "Dog 🐶", e: "Elephant 🐘",
  f: "Frog 🐸", g: "Giraffe 🦒", h: "Horse 🐴", i: "Ice cream 🍦", j: "Jellyfish 🪼",
  k: "Koala 🐨", l: "Lion 🦁", m: "Monkey 🐒", n: "Nest 🪺", o: "Octopus 🐙",
  p: "Penguin 🐧", q: "Queen 👸", r: "Rainbow 🌈", s: "Star ⭐", t: "Tiger 🐯",
  u: "Unicorn 🦄", v: "Violin 🎻", w: "Whale 🐳", x: "Xylophone 🎶",
  y: "Yak 🐃", z: "Zebra 🦓",
  " ": "SPACE! 🚀", "0": "Zero 0️⃣", "1": "One 1️⃣", "2": "Two 2️⃣", "3": "Three 3️⃣",
  "4": "Four 4️⃣", "5": "Five 5️⃣", "6": "Six 6️⃣", "7": "Seven 7️⃣", "8": "Eight 8️⃣", "9": "Nine 9️⃣"
};

const ANIM_TYPES = ["anim-pop", "anim-shake", "anim-spin"];
const MILESTONES = { 10: "🎉 10 Keys!", 25: "⭐ 25 Keys!", 50: "🔥 50 Keys!", 100: "🚀 100 Keys!!", 200: "💎 200 Keys!!", 500: "🏆 500 Keys!!!" };
const THEMES = [
  { name: "🌌 Space", bg: "#0d0020", filter: "hue-rotate(0deg)" },
  { name: "🌊 Ocean", bg: "#001830", filter: "hue-rotate(200deg)" },
  { name: "🌿 Forest", bg: "#001a05", filter: "hue-rotate(100deg)" },
  { name: "🍭 Candy", bg: "#1a0030", filter: "hue-rotate(300deg)" }
];
const PRAISE = ["WOW! 🤩", "COOL! 😎", "YAY! 🎉", "NICE! ✨", "FUN! 🎊", "WOHOO!", "SUPER! ⭐", "BOOM! 💥", "GREAT! 🌟"];
const NOTES_MAJOR = [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88, 523.25, 587.33, 659.25, 698.46, 783.99, 880.0, 987.77, 1046.5];
const SHAPES = ["circle", "rect", "triangle", "star"];
const EXIT_MS = 3000;
const STREAK_RESET_MS = 1200;
const THEME_ROTATION_KEYS = 20;
const TOUCH_KEYS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const DEVICE_CORES = navigator.hardwareConcurrency || 4;
const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const IS_SMALL_SCREEN = Math.min(window.innerWidth, window.innerHeight) < 768;
const LOW_POWER_MODE = REDUCED_MOTION || DEVICE_CORES <= 4 || IS_SMALL_SCREEN;
const STAR_COUNT = LOW_POWER_MODE ? 36 : 80;
const MAX_PARTICLES = LOW_POWER_MODE ? 160 : 320;
const BASE_BURST_COUNT = LOW_POWER_MODE ? 24 : 45;
const BIG_BURST_COUNT = LOW_POWER_MODE ? 40 : 70;
const CORNER_BURST_COUNT = LOW_POWER_MODE ? 10 : 20;
const MILESTONE_BURST_COUNT = LOW_POWER_MODE ? 28 : 50;
const FLOATER_BASE_COUNT = LOW_POWER_MODE ? 2 : 3;
const FLOATER_MAX_COUNT = LOW_POWER_MODE ? 4 : 8;
const VISUAL_EFFECT_MIN_INTERVAL = LOW_POWER_MODE ? 90 : 60;
const AUDIO_MIN_INTERVAL = LOW_POWER_MODE ? 70 : 45;

const elements = {
  canvas: document.getElementById("canvas"),
  stars: document.getElementById("stars"),
  flash: document.getElementById("flash"),
  bgGradient: document.getElementById("bg-gradient"),
  char: document.getElementById("big-char"),
  label: document.getElementById("word-label"),
  combo: document.getElementById("combo"),
  theme: document.getElementById("theme-badge"),
  milestone: document.getElementById("milestone"),
  start: document.getElementById("start"),
  playBtn: document.getElementById("play-btn"),
  exitProgress: document.getElementById("exit-progress"),
  exitCircle: document.querySelector("#exit-progress circle")
};

const ctx = elements.canvas.getContext("2d");

const state = {
  audioCtx: null,
  particles: [],
  gameStarted: false,
  totalKeys: 0,
  streak: 0,
  streakTimer: null,
  colorIdx: 0,
  themeIdx: 0,
  lastKey: "",
  exitStart: null,
  exitRaf: null,
  renderRaf: null,
  rendering: false,
  flashTimer: null,
  lastVisualEffectAt: 0,
  lastAudioAt: 0,
  charAnimation: null
};

class Particle {
  constructor(x, y, color, big = false) {
    const angle = Math.random() * Math.PI * 2;
    const speed = (big ? 6 : 3) + Math.random() * (big ? 14 : 9);

    this.x = x;
    this.y = y;
    this.color = color;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed - (big ? 8 : 4);
    this.r = (big ? 7 : 4) + Math.random() * (big ? 12 : 8);
    this.alpha = 1;
    this.gravity = big ? 0.28 : 0.38;
    this.shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
    this.rot = Math.random() * Math.PI * 2;
    this.rotSpd = (Math.random() - 0.5) * 0.25;
    this.trail = [];
  }

  update() {
    this.trail.push({ x: this.x, y: this.y, a: this.alpha * 0.3 });
    if (this.trail.length > 5) {
      this.trail.shift();
    }

    this.vy += this.gravity;
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= 0.016;
    this.rot += this.rotSpd;
    this.vx *= 0.99;
  }

  draw() {
    ctx.save();

    this.trail.forEach((trailPoint) => {
      ctx.globalAlpha = Math.max(0, trailPoint.a * 0.4);
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(trailPoint.x, trailPoint.y, this.r * 0.4, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.globalAlpha = Math.max(0, this.alpha);
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rot);
    ctx.fillStyle = this.color;
    ctx.strokeStyle = "rgba(255,255,255,.3)";
    ctx.lineWidth = 1;

    if (this.shape === "circle") {
      ctx.beginPath();
      ctx.arc(0, 0, this.r, 0, Math.PI * 2);
      ctx.fill();
    } else if (this.shape === "rect") {
      ctx.fillRect(-this.r, -this.r * 0.5, this.r * 2, this.r);
      ctx.strokeRect(-this.r, -this.r * 0.5, this.r * 2, this.r);
    } else if (this.shape === "triangle") {
      ctx.beginPath();
      ctx.moveTo(0, -this.r);
      ctx.lineTo(this.r, this.r * 0.8);
      ctx.lineTo(-this.r, this.r * 0.8);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.beginPath();
      for (let index = 0; index < 5; index += 1) {
        const outerAngle = ((index * 72) - 90) * (Math.PI / 180);
        const innerAngle = (((index * 72) + 36) - 90) * (Math.PI / 180);
        if (index === 0) {
          ctx.moveTo(Math.cos(outerAngle) * this.r, Math.sin(outerAngle) * this.r);
        } else {
          ctx.lineTo(Math.cos(outerAngle) * this.r, Math.sin(outerAngle) * this.r);
        }
        ctx.lineTo(Math.cos(innerAngle) * this.r * 0.45, Math.sin(innerAngle) * this.r * 0.45);
      }
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  }
}

function resizeCanvas() {
  syncViewportHeight();
  const scale = Math.min(window.devicePixelRatio || 1, LOW_POWER_MODE ? 1.25 : 1.75);
  const width = Math.floor(window.innerWidth * scale);
  const height = Math.floor(window.innerHeight * scale);

  elements.canvas.width = width;
  elements.canvas.height = height;
  elements.canvas.style.width = `${window.innerWidth}px`;
  elements.canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
}

function syncViewportHeight() {
  const viewportHeight = window.visualViewport?.height || window.innerHeight;
  document.documentElement.style.setProperty("--app-height", `${Math.round(viewportHeight)}px`);
}

function createStars() {
  const fragment = document.createDocumentFragment();

  for (let index = 0; index < STAR_COUNT; index += 1) {
    const star = document.createElement("div");
    const size = 1.5 + Math.random() * 3;

    star.className = "star";
    star.style.cssText = `width:${size}px;height:${size}px;left:${Math.random() * 100}%;top:${Math.random() * 100}%;--d:${2 + Math.random() * 4}s;--dl:-${Math.random() * 5}s;`;
    fragment.appendChild(star);
  }

  elements.stars.appendChild(fragment);
}

function renderLoop() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  state.particles = state.particles.filter((particle) => particle.alpha > 0);

  if (state.particles.length === 0) {
    state.rendering = false;
    state.renderRaf = null;
    return;
  }

  state.particles.forEach((particle) => {
    particle.update();
    particle.draw();
  });
  state.renderRaf = window.requestAnimationFrame(renderLoop);
}

function scheduleRenderLoop() {
  if (state.rendering) {
    return;
  }

  state.rendering = true;
  state.renderRaf = window.requestAnimationFrame(renderLoop);
}

function getAudio() {
  if (!state.audioCtx) {
    state.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  void state.audioCtx.resume();
  return state.audioCtx;
}

function requestFullscreenSafe() {
  const target = document.documentElement;
  const requestFullscreen =
    target.requestFullscreen
    || target.webkitRequestFullscreen
    || target.msRequestFullscreen;

  if (typeof requestFullscreen === "function") {
    void Promise.resolve(requestFullscreen.call(target)).catch(() => {});
  }
}

function exitFullscreenSafe() {
  const exitFullscreen =
    document.exitFullscreen
    || document.webkitExitFullscreen
    || document.msExitFullscreen;

  if (typeof exitFullscreen === "function") {
    void Promise.resolve(exitFullscreen.call(document)).catch(() => {});
  }
}

function playTone(freq, type = "sine", dur = 0.45, detune = 0) {
  const audio = getAudio();
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  const filter = audio.createBiquadFilter();

  filter.type = "lowpass";
  filter.frequency.value = 3000;

  oscillator.connect(filter);
  filter.connect(gain);
  gain.connect(audio.destination);

  oscillator.type = type;
  oscillator.detune.value = detune;
  oscillator.frequency.setValueAtTime(freq, audio.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(freq * 1.4, audio.currentTime + dur * 0.25);
  gain.gain.setValueAtTime(0.32, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + dur);
  oscillator.start(audio.currentTime);
  oscillator.stop(audio.currentTime + dur);
}

function playChime(base) {
  [1, 1.26, 1.5, 1.78, 2].forEach((multiplier, index) => {
    window.setTimeout(() => playTone(base * multiplier, "sine", 0.55), index * 65);
  });
}

function playMajorChord(base) {
  [1, 1.25, 1.5].forEach((multiplier) => playTone(base * multiplier, "triangle", 0.6, 0));
}

function playBoing() {
  const audio = getAudio();
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();

  oscillator.connect(gain);
  gain.connect(audio.destination);
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(160, audio.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(700, audio.currentTime + 0.18);
  oscillator.frequency.exponentialRampToValueAtTime(220, audio.currentTime + 0.55);
  gain.gain.setValueAtTime(0.42, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.55);
  oscillator.start();
  oscillator.stop(audio.currentTime + 0.55);
}

function playDrum() {
  const audio = getAudio();
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();

  oscillator.connect(gain);
  gain.connect(audio.destination);
  oscillator.type = "triangle";
  oscillator.frequency.setValueAtTime(100, audio.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(22, audio.currentTime + 0.18);
  gain.gain.setValueAtTime(0.55, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.2);
  oscillator.start();
  oscillator.stop(audio.currentTime + 0.2);
}

function playLazer() {
  const audio = getAudio();
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();

  oscillator.connect(gain);
  gain.connect(audio.destination);
  oscillator.type = "sawtooth";
  oscillator.frequency.setValueAtTime(900, audio.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(100, audio.currentTime + 0.3);
  gain.gain.setValueAtTime(0.25, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.3);
  oscillator.start();
  oscillator.stop(audio.currentTime + 0.3);
}

function playPop() {
  const audio = getAudio();
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();

  oscillator.connect(gain);
  gain.connect(audio.destination);
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(440, audio.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(880, audio.currentTime + 0.06);
  gain.gain.setValueAtTime(0.4, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.1);
  oscillator.start();
  oscillator.stop(audio.currentTime + 0.1);
}

function playWhoosh() {
  const audio = getAudio();

  [1, 1.5, 2, 3].forEach((multiplier, index) => {
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();

    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.type = "sawtooth";
    oscillator.frequency.setValueAtTime(200 * multiplier, audio.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(50 * multiplier, audio.currentTime + 0.4);
    gain.gain.setValueAtTime(0.12, audio.currentTime + index * 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.4);
    oscillator.start(audio.currentTime + index * 0.01);
    oscillator.stop(audio.currentTime + 0.45);
  });
}

function playMilestone() {
  const scale = [261, 294, 330, 349, 392, 440, 494, 523];
  scale.forEach((freq, index) => {
    window.setTimeout(() => {
      playTone(freq, "sine", 0.5, 0);
      playTone(freq * 2, "triangle", 0.4, 0);
    }, index * 80);
  });
}

const SOUND_FNS = [playChime, playBoing, playDrum, playLazer, playPop, playWhoosh, playMajorChord, playTone];

function playSound(charCode) {
  const soundFn = SOUND_FNS[charCode % SOUND_FNS.length];
  const freq = NOTES_MAJOR[charCode % NOTES_MAJOR.length];

  if (soundFn === playTone) {
    soundFn(freq, "triangle", 0.5);
    return;
  }

  if (soundFn === playChime || soundFn === playMajorChord) {
    soundFn(freq);
    return;
  }

  soundFn();
}

function applyTheme(index) {
  const theme = THEMES[index % THEMES.length];
  document.body.style.setProperty("--bg", theme.bg);
  elements.bgGradient.style.filter = theme.filter;
  elements.theme.textContent = `${theme.name}  ·  BABY KEYBOARD FUN`;
}

function flash(color) {
  elements.flash.style.background = color;
  elements.flash.classList.add("on");
  window.clearTimeout(state.flashTimer);
  state.flashTimer = window.setTimeout(() => elements.flash.classList.remove("on"), 90);
}

function animateCharacter() {
  const animationType = ANIM_TYPES[state.totalKeys % ANIM_TYPES.length];
  const keyframesByType = {
    "anim-pop": [
      { transform: "scale(0.2) rotate(-15deg)", opacity: 0 },
      { transform: "scale(1.35) rotate(5deg)", opacity: 1, offset: 0.55 },
      { transform: "scale(0.92) rotate(-2deg)", opacity: 1, offset: 0.75 },
      { transform: "scale(1.04) rotate(1deg)", opacity: 1, offset: 0.9 },
      { transform: "scale(1) rotate(0deg)", opacity: 1 }
    ],
    "anim-shake": [
      { transform: "translateX(0) rotate(0deg)" },
      { transform: "translateX(-12px) rotate(-4deg)", offset: 0.2 },
      { transform: "translateX(12px) rotate(4deg)", offset: 0.4 },
      { transform: "translateX(-8px) rotate(-2deg)", offset: 0.6 },
      { transform: "translateX(8px) rotate(2deg)", offset: 0.8 },
      { transform: "translateX(0) rotate(0deg)" }
    ],
    "anim-spin": [
      { transform: "scale(0) rotate(-360deg)", opacity: 0 },
      { transform: "scale(1.3) rotate(20deg)", opacity: 1, offset: 0.6 },
      { transform: "scale(1) rotate(0deg)", opacity: 1 }
    ]
  };
  const timingByType = {
    "anim-pop": { duration: 450, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" },
    "anim-shake": { duration: 400, easing: "ease-in-out" },
    "anim-spin": { duration: 500, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" }
  };

  state.charAnimation?.cancel();
  state.charAnimation = elements.char.animate(keyframesByType[animationType], {
    ...timingByType[animationType],
    fill: "none"
  });
}

function burst(x, y, color, count = 45, big = false) {
  const safeCount = Math.max(0, Math.min(count, MAX_PARTICLES - state.particles.length));
  if (safeCount === 0) {
    return;
  }

  for (let index = 0; index < safeCount; index += 1) {
    state.particles.push(new Particle(x, y, color, big));
  }

  const accentColor = COLORS[(COLORS.indexOf(color) + 4) % COLORS.length];
  const accentCount = Math.max(0, Math.min(Math.floor(safeCount * 0.5), MAX_PARTICLES - state.particles.length));
  for (let index = 0; index < accentCount; index += 1) {
    state.particles.push(new Particle(x, y, accentColor, big));
  }

  scheduleRenderLoop();
}

function spawnFloater(content, x, y) {
  const floater = document.createElement("div");
  floater.className = "floater";
  floater.textContent = content;
  floater.style.cssText = `left:${x}px;top:${y}px;font-size:${32 + Math.random() * 36}px;--dur:${1 + Math.random() * 0.6}s;--dy:${-200 - Math.random() * 180}px;--rot:${(Math.random() - 0.5) * 50}deg;`;
  document.body.appendChild(floater);
  window.setTimeout(() => floater.remove(), 1800);
}

function spawnBurstWord(text, color, x, y) {
  const word = document.createElement("div");
  word.className = "burst-word";
  word.textContent = text;
  word.style.cssText = `left:${x}px;top:${y}px;color:${color};text-shadow:0 0 20px ${color};`;
  document.body.appendChild(word);
  window.setTimeout(() => word.remove(), 1000);
}

function ripple(x, y, color) {
  const rippleEl = document.createElement("div");
  rippleEl.className = "ripple";
  rippleEl.style.cssText = `left:${x}px;top:${y}px;width:80px;height:80px;background:${color}22;border:3px solid ${color}66;`;
  document.body.appendChild(rippleEl);
  window.setTimeout(() => rippleEl.remove(), 800);
}

function checkMilestone(totalKeys) {
  if (!MILESTONES[totalKeys]) {
    return;
  }

  elements.milestone.textContent = MILESTONES[totalKeys];
  elements.milestone.classList.remove("show");
  void elements.milestone.offsetWidth;
  elements.milestone.classList.add("show");
  playMilestone();

  for (let index = 0; index < 6; index += 1) {
    window.setTimeout(() => {
      burst(
        Math.random() * window.innerWidth,
        Math.random() * window.innerHeight * 0.7,
        COLORS[Math.floor(Math.random() * COLORS.length)],
        MILESTONE_BURST_COUNT,
        true
      );
    }, index * 150);
  }
}

function resolveDisplayValue(rawKey, lowerKey) {
  if (LETTER_MAP[lowerKey]) {
    return LETTER_MAP[lowerKey];
  }
  if (NUM_MAP[lowerKey]) {
    return NUM_MAP[lowerKey];
  }
  if (lowerKey === " ") {
    return "🚀";
  }
  if (rawKey === "Enter") {
    return "✅";
  }
  if (rawKey === "Backspace") {
    return "⬅️";
  }
  if (rawKey.startsWith("Arrow")) {
    return { ArrowLeft: "⬅️", ArrowRight: "➡️", ArrowUp: "⬆️", ArrowDown: "⬇️" }[rawKey] || "✨";
  }
  return rawKey.length === 1 ? rawKey.toUpperCase() : "✨";
}

function resetStreakLater() {
  window.clearTimeout(state.streakTimer);
  state.streakTimer = window.setTimeout(() => {
    state.streak = 0;
    elements.combo.textContent = "";
    elements.combo.classList.remove("fire");
  }, STREAK_RESET_MS);
}

function updateCombo() {
  if (state.streak < 5) {
    elements.combo.textContent = "";
    elements.combo.classList.remove("fire");
    return;
  }

  elements.combo.textContent = `🔥 ${state.streak} STREAK!`;
  elements.combo.classList.toggle("fire", state.streak >= 15);
}

function shouldRunVisualEffects(now) {
  if (now - state.lastVisualEffectAt < VISUAL_EFFECT_MIN_INTERVAL) {
    return false;
  }

  state.lastVisualEffectAt = now;
  return true;
}

function shouldPlayAudio(now) {
  if (now - state.lastAudioAt < AUDIO_MIN_INTERVAL) {
    return false;
  }

  state.lastAudioAt = now;
  return true;
}

function handleKeyInput(rawKey, repeat = false) {
  const now = performance.now();
  const key = rawKey.toLowerCase();

  if (repeat && rawKey === state.lastKey) {
    return;
  }
  state.lastKey = rawKey;
  state.totalKeys += 1;
  state.streak += 1;

  resetStreakLater();

  if (state.totalKeys % THEME_ROTATION_KEYS === 0) {
    state.themeIdx += 1;
    applyTheme(state.themeIdx);
  }

  checkMilestone(state.totalKeys);

  const color = COLORS[state.colorIdx % COLORS.length];
  state.colorIdx += 1;

  elements.label.textContent = WORD_LABELS[key] || WORD_LABELS[rawKey] || "";
  elements.char.textContent = resolveDisplayValue(rawKey, key);
  elements.char.style.color = color;
  elements.char.style.filter = `drop-shadow(0 0 30px ${color}) drop-shadow(0 6px 0 rgba(0,0,0,.45))`;
  animateCharacter();

  updateCombo();
  flash(color);

  const runVisualEffects = shouldRunVisualEffects(now);

  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;
  if (runVisualEffects) {
    ripple(centerX, centerY, color);
  }

  const isBigBurst = state.streak > 0 && state.streak % 10 === 0;
  const burstCount = runVisualEffects
    ? (isBigBurst ? BIG_BURST_COUNT : BASE_BURST_COUNT)
    : Math.max(8, Math.floor(BASE_BURST_COUNT * 0.4));
  burst(centerX, centerY, color, burstCount, runVisualEffects && isBigBurst);

  if (runVisualEffects && state.streak > 0 && state.streak % 5 === 0) {
    const corners = [
      [80, 80],
      [window.innerWidth - 80, 80],
      [80, window.innerHeight - 80],
      [window.innerWidth - 80, window.innerHeight - 80]
    ];
    corners.forEach((corner, index) => {
      window.setTimeout(() => burst(corner[0], corner[1], COLORS[(state.colorIdx + index) % COLORS.length], CORNER_BURST_COUNT), index * 40);
    });
  }

  if (runVisualEffects) {
    const floaterCount = Math.min(FLOATER_BASE_COUNT + Math.floor(state.streak / 5), FLOATER_MAX_COUNT);
    for (let index = 0; index < floaterCount; index += 1) {
      window.setTimeout(() => {
        spawnFloater(
          EMOJIS_ALL[Math.floor(Math.random() * EMOJIS_ALL.length)],
          60 + Math.random() * (window.innerWidth - 120),
          80 + Math.random() * (window.innerHeight - 160)
        );
      }, index * 70);
    }
  }

  if (runVisualEffects && state.streak > 0 && state.streak % 8 === 0) {
    spawnBurstWord(PRAISE[Math.floor(Math.random() * PRAISE.length)], color, window.innerWidth * 0.5, window.innerHeight * 0.35);
  }

  if (shouldPlayAudio(now)) {
    playSound(rawKey.charCodeAt ? rawKey.charCodeAt(0) : 65);
  }
}

function startGame() {
  if (state.gameStarted) {
    return;
  }

  state.gameStarted = true;
  syncViewportHeight();
  getAudio();
  elements.start.classList.add("gone");
  requestFullscreenSafe();
  if (screen.orientation?.lock) {
    void screen.orientation.lock("portrait").catch(() => {});
  }
  window.setTimeout(() => playChime(440), 80);

  window.setTimeout(() => {
    burst(window.innerWidth / 2, window.innerHeight / 2, "#A855F7", LOW_POWER_MODE ? 36 : 60, true);
    burst(window.innerWidth * 0.2, window.innerHeight * 0.3, "#FFE66D", LOW_POWER_MODE ? 16 : 30);
    burst(window.innerWidth * 0.8, window.innerHeight * 0.6, "#4ECDC4", LOW_POWER_MODE ? 16 : 30);
  }, 420);
}

function handleKeyboardEvent(event) {
  event.preventDefault();
  event.stopImmediatePropagation();

  if (event.type !== "keydown") {
    return;
  }

  if (!state.gameStarted) {
    startGame();
    return;
  }

  handleKeyInput(event.key, event.repeat);
}

function handleTouchStart(event) {
  event.preventDefault();

  if (!state.gameStarted) {
    startGame();
    return;
  }

  Array.from(event.changedTouches).forEach(() => {
    const key = TOUCH_KEYS[Math.floor(Math.random() * TOUCH_KEYS.length)];
    handleKeyInput(key, false);
  });
}

function resetExitProgress() {
  state.exitStart = null;
  elements.exitProgress.style.opacity = "0";
  elements.exitCircle.style.strokeDashoffset = "145";
  window.cancelAnimationFrame(state.exitRaf);
}

function animateExitProgress() {
  if (!state.exitStart) {
    return;
  }

  const elapsed = Date.now() - state.exitStart;
  const pct = Math.min(elapsed / EXIT_MS, 1);
  elements.exitCircle.style.strokeDashoffset = String(145 - (145 * pct));

  if (pct >= 1) {
    exitFullscreenSafe();
    resetExitProgress();
    return;
  }

  state.exitRaf = window.requestAnimationFrame(animateExitProgress);
}

function handleMouseMove(event) {
  const inZone = event.clientX > window.innerWidth - 80 && event.clientY < 80;

  if (!inZone) {
    resetExitProgress();
    return;
  }

  if (!state.exitStart) {
    state.exitStart = Date.now();
    elements.exitProgress.style.opacity = "1";
    animateExitProgress();
  }
}

function bindEvents() {
  ["keydown", "keyup", "keypress"].forEach((eventName) => {
    document.addEventListener(eventName, handleKeyboardEvent, true);
  });

  document.addEventListener("contextmenu", (event) => event.preventDefault(), true);
  document.addEventListener("mousedown", (event) => {
    if (event.button === 1 || event.button === 2) {
      event.preventDefault();
    }
  }, true);
  document.addEventListener("beforeunload", (event) => {
    event.preventDefault();
    event.returnValue = "";
  });
  document.addEventListener("visibilitychange", () => {
    if (state.gameStarted && document.hidden) {
      requestFullscreenSafe();
    }
  });
  document.addEventListener("touchstart", handleTouchStart, { passive: false });
  document.addEventListener("mousemove", handleMouseMove);
  window.addEventListener("resize", resizeCanvas);
  window.visualViewport?.addEventListener("resize", syncViewportHeight);
  window.visualViewport?.addEventListener("scroll", syncViewportHeight);
  elements.playBtn.addEventListener("click", startGame);
}

function init() {
  resizeCanvas();
  createStars();
  applyTheme(0);
  bindEvents();
}

init();
