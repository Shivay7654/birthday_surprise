/* ============================================
   BIRTHDAY SURPRISE — MAIN SCRIPT
   ============================================

   ╔══════════════════════════════════════════════╗
   ║  EASY CUSTOMIZATION — EDIT THESE VALUES:    ║
   ╚══════════════════════════════════════════════╝
*/

const CONFIG = {
  // The name of your loved one (shown on welcome & final pages)
  name: "My Love",

  // The unlock date in DD-MM-YYYY format
  // The user must enter this date to unlock the surprise
  unlockDate: "01-01-2000",

  // Loading screen duration in milliseconds (3500 = 3.5 seconds)
  loadingDuration: 3500,
};

/* ============================================
   DOM REFERENCES
   ============================================ */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const DOM = {
  loadingScreen: $("#loading-screen"),
  unlockScreen: $("#unlock-screen"),
  unlockInput: $("#unlock-input"),
  unlockBtn: $("#unlock-btn"),
  unlockError: $("#unlock-error"),
  mainContent: $("#main-content"),
  musicToggle: $("#music-toggle"),
  bgMusic: $("#bg-music"),
  blowBtn: $("#blow-btn"),
  heartBtn: $("#heart-btn"),
  finalReveal: $("#final-reveal"),
  particleCanvas: $("#particle-canvas"),
  confettiCanvas: $("#confetti-canvas"),
  floatingHearts: $("#floating-hearts"),
  welcomeName: $("#welcome-name"),
  finalLoveName: $("#final-love-name"),
};

/* ============================================
   INITIALIZATION
   ============================================ */
document.addEventListener("DOMContentLoaded", () => {
  // Set personalized name
  DOM.welcomeName.textContent = CONFIG.name;
  DOM.finalLoveName.textContent = `I Love You, ${CONFIG.name} ❤️`;

  // Start loading animation
  animateLoadingDots();

  // Initialize particle background
  initParticles();

  // Show unlock screen after loading
  setTimeout(() => {
    DOM.loadingScreen.classList.add("hidden");
    DOM.unlockScreen.classList.remove("hidden");
    DOM.unlockInput.focus();
  }, CONFIG.loadingDuration);

  // Bind events
  bindEvents();
});

/* ============================================
   LOADING DOTS ANIMATION
   ============================================ */
function animateLoadingDots() {
  const dots = $(".loading-dots");
  let count = 0;
  setInterval(() => {
    count = (count + 1) % 4;
    dots.textContent = ".".repeat(count);
  }, 400);
}

/* ============================================
   EVENT BINDINGS
   ============================================ */
function bindEvents() {
  // Unlock button
  DOM.unlockBtn.addEventListener("click", handleUnlock);
  DOM.unlockInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleUnlock();
  });

  // Auto-format date input (DD-MM-YYYY)
  DOM.unlockInput.addEventListener("input", autoFormatDate);

  // Music toggle
  DOM.musicToggle.addEventListener("click", toggleMusic);

  // Blow candles
  DOM.blowBtn.addEventListener("click", blowCandles);

  // Open heart (final surprise)
  DOM.heartBtn.addEventListener("click", openHeart);

  // Scroll reveal observer
  initScrollReveal();

  // Heart cursor trail
  initHeartCursor();
}

/* ============================================
   AUTO-FORMAT DATE INPUT
   ============================================ */
function autoFormatDate(e) {
  let value = e.target.value.replace(/[^0-9]/g, "");
  if (value.length > 2) value = value.slice(0, 2) + "-" + value.slice(2);
  if (value.length > 5) value = value.slice(0, 5) + "-" + value.slice(5);
  if (value.length > 10) value = value.slice(0, 10);
  e.target.value = value;
}

/* ============================================
   UNLOCK LOGIC
   ============================================ */
function handleUnlock() {
  const input = DOM.unlockInput.value.trim();
  if (input === CONFIG.unlockDate) {
    // Success — unlock!
    DOM.unlockScreen.classList.add("hidden");
    DOM.mainContent.classList.add("visible");
    DOM.musicToggle.classList.add("visible");

    // Try to play music
    playMusic();

    // Trigger reveal animations
    setTimeout(() => triggerReveals(), 300);
  } else {
    // Wrong date
    DOM.unlockError.classList.add("show");
    DOM.unlockInput.style.borderColor = "#ff4757";
    DOM.unlockInput.style.animation = "shake 0.4s ease";
    setTimeout(() => {
      DOM.unlockError.classList.remove("show");
      DOM.unlockInput.style.borderColor = "";
      DOM.unlockInput.style.animation = "";
    }, 2500);
  }
}

/* ============================================
   MUSIC CONTROLS
   ============================================ */
let isMusicPlaying = false;

function playMusic() {
  DOM.bgMusic.volume = 0.4;
  const playPromise = DOM.bgMusic.play();
  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        isMusicPlaying = true;
        DOM.musicToggle.classList.add("playing");
      })
      .catch(() => {
        isMusicPlaying = false;
        DOM.musicToggle.classList.remove("playing");
      });
  }
}

function toggleMusic() {
  if (isMusicPlaying) {
    DOM.bgMusic.pause();
    isMusicPlaying = false;
    DOM.musicToggle.classList.remove("playing");
  } else {
    playMusic();
  }
}

/* ============================================
   SCROLL REVEAL (Intersection Observer)
   ============================================ */
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
  );

  $$(".reveal").forEach((el) => observer.observe(el));
}

function triggerReveals() {
  // Force-reveal elements already in viewport
  $$(".reveal").forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add("active");
    }
  });
}

/* ============================================
   HEART CURSOR TRAIL
   ============================================ */
function initHeartCursor() {
  const hearts = ["💖", "💗", "💕", "💓", "✨", "🩷"];
  let lastTime = 0;
  const throttle = 80; // ms between hearts

  document.addEventListener("mousemove", (e) => {
    const now = Date.now();
    if (now - lastTime < throttle) return;
    lastTime = now;

    const heart = document.createElement("span");
    heart.className = "heart-cursor";
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = e.clientX + "px";
    heart.style.top = e.clientY + "px";
    heart.style.fontSize = Math.random() * 10 + 12 + "px";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 1200);
  });
}

/* ============================================
   PARTICLE BACKGROUND (Stars + Hearts)
   ============================================ */
function initParticles() {
  const canvas = DOM.particleCanvas;
  const ctx = canvas.getContext("2d");
  let particles = [];
  let width, height;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener("resize", resize);

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2.5 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.pulse = Math.random() * Math.PI * 2;
      this.pulseSpeed = Math.random() * 0.02 + 0.005;
      // 15% chance to be a heart
      this.isHeart = Math.random() < 0.15;
      this.hue = this.isHeart
        ? 340 + Math.random() * 20
        : 40 + Math.random() * 20; // pink or gold
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.pulse += this.pulseSpeed;

      if (this.x < -10 || this.x > width + 10 || this.y < -10 || this.y > height + 10) {
        this.reset();
      }
    }

    draw() {
      const alpha = this.opacity * (0.6 + 0.4 * Math.sin(this.pulse));
      ctx.save();
      ctx.globalAlpha = alpha;

      if (this.isHeart) {
        this.drawHeart();
      } else {
        this.drawStar();
      }

      ctx.restore();
    }

    drawStar() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.hue}, 80%, 80%, 1)`;
      ctx.fill();

      // Glow
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
      const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 3);
      grad.addColorStop(0, `hsla(${this.hue}, 80%, 80%, 0.3)`);
      grad.addColorStop(1, `hsla(${this.hue}, 80%, 80%, 0)`);
      ctx.fillStyle = grad;
      ctx.fill();
    }

    drawHeart() {
      const s = this.size * 2.5;
      ctx.translate(this.x, this.y);
      ctx.beginPath();
      ctx.moveTo(0, s * 0.3);
      ctx.bezierCurveTo(-s, -s * 0.3, -s, s * 0.6, 0, s);
      ctx.bezierCurveTo(s, s * 0.6, s, -s * 0.3, 0, s * 0.3);
      ctx.fillStyle = `hsla(${this.hue}, 80%, 70%, 1)`;
      ctx.fill();
    }
  }

  // Create particles
  const count = Math.min(Math.floor((width * height) / 8000), 120);
  for (let i = 0; i < count; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }

  animate();
}

/* ============================================
   BLOW CANDLES → CONFETTI
   ============================================ */
function blowCandles() {
  const candles = $$(".candle");
  let delay = 0;

  candles.forEach((candle, i) => {
    setTimeout(() => {
      candle.classList.add("blown");
    }, delay);
    delay += 300;
  });

  DOM.blowBtn.classList.add("disabled");
  DOM.blowBtn.textContent = "🎉 Happy Birthday!";

  // Launch confetti after candles are blown
  setTimeout(() => {
    launchConfetti();
  }, delay + 400);
}

/* ============================================
   CONFETTI EFFECT
   ============================================ */
function launchConfetti() {
  const canvas = DOM.confettiCanvas;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = [];
  const colors = [
    "#ff6b9d", "#f5c842", "#e84393", "#ff4757",
    "#ffa502", "#ff6348", "#ff9ff3", "#feca57",
    "#48dbfb", "#ff9f43", "#ee5a24", "#f368e0"
  ];

  for (let i = 0; i < 200; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: Math.random() * 10 + 5,
      h: Math.random() * 6 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 10,
      speedX: (Math.random() - 0.5) * 4,
      speedY: Math.random() * 4 + 2,
      opacity: 1,
      shape: Math.random() < 0.3 ? "circle" : "rect",
    });
  }

  let startTime = Date.now();

  function animateConfetti() {
    const elapsed = Date.now() - startTime;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    pieces.forEach((p) => {
      p.x += p.speedX;
      p.y += p.speedY;
      p.rotation += p.rotSpeed;
      p.speedY += 0.05; // gravity

      if (elapsed > 3000) {
        p.opacity -= 0.015;
      }

      if (p.opacity <= 0) return;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = Math.max(0, p.opacity);
      ctx.fillStyle = p.color;

      if (p.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }

      ctx.restore();
    });

    if (elapsed < 6000) {
      requestAnimationFrame(animateConfetti);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  animateConfetti();
}

/* ============================================
   OPEN HEART — FINAL SURPRISE
   ============================================ */
function openHeart() {
  DOM.finalReveal.classList.add("visible");
  DOM.heartBtn.style.display = "none";

  // Launch floating hearts
  launchFloatingHearts();

  // Also launch confetti
  setTimeout(() => launchConfetti(), 500);
}

/* ============================================
   FLOATING HEARTS
   ============================================ */
function launchFloatingHearts() {
  const container = DOM.floatingHearts;
  const heartEmojis = ["❤️", "💖", "💗", "💕", "💓", "💝", "🩷", "💘", "💞"];

  for (let i = 0; i < 40; i++) {
    setTimeout(() => {
      const heart = document.createElement("span");
      heart.className = "floating-heart";
      heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
      heart.style.left = Math.random() * 100 + "%";
      heart.style.fontSize = Math.random() * 20 + 18 + "px";
      heart.style.animationDuration = Math.random() * 2 + 3 + "s";
      heart.style.animationDelay = "0s";
      container.appendChild(heart);

      setTimeout(() => heart.remove(), 6000);
    }, i * 150);
  }
}

/* ============================================
   SHAKE ANIMATION (used for wrong password)
   ============================================ */
const shakeKeyframes = `
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-8px); }
  40% { transform: translateX(8px); }
  60% { transform: translateX(-5px); }
  80% { transform: translateX(5px); }
}`;

const styleSheet = document.createElement("style");
styleSheet.textContent = shakeKeyframes;
document.head.appendChild(styleSheet);
