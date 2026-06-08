/* ============================================
   NEW BIRTHDAY PAGES — SCRIPT
   Does NOT modify any existing JS logic.
   ============================================

   ╔══════════════════════════════════════════════╗
   ║  EASY CUSTOMIZATION — EDIT THESE VALUES:    ║
   ╚══════════════════════════════════════════════╝
*/

const NP_CONFIG = {
  // Name shown on envelope and gallery pages
  name: "Bubu",

  // 6-digit passcode to unlock memory gallery
  passcode: "123456",

  // Welcome page date display
  dateDisplay: "08 · 06 · 2026",

  // Welcome subtitle lines
  welcomeLine1: "I hope this little gift will make you happy ✨",
  welcomeLine2: "This gift is like our love — thoughtful, unique, and meant just for you.",

  // Gallery love letter text (HTML allowed)
  letterText: `
    <p>My Love, you are the love of my life. The one I have been waiting for. I love you
    beyond measure. You are the reason I smile. I am really glad to have you in my
    life. You are the purest soul I know.</p>
    <p>Happiest Birthday, My Love. I wish you the best!</p>
    <p>No matter how much time passes, my care and appreciation for you will never
    fade. I promise to always stand beside you, support you, and celebrate every little
    and big achievement of your life. Thank you for being my happiness, my safe
    place, and one of the best things that has ever happened to me. I hope your
    birthday is filled with love, laughter, surprises, and moments that make you feel
    as special as you truly are.</p>
    <p>Once again, Happy Birthday, my love! 🎂 ❤️</p>
    <p>May your day be as wonderful, beautiful, and unforgettable as you are to me. :)</p>
  `,
};

/* ============================================
   DOM REFERENCES
   ============================================ */
const NP = {
  welcome: document.getElementById("np-welcome"),
  envelope: document.getElementById("np-envelope"),
  passcode: document.getElementById("np-passcode"),
  gallery: document.getElementById("np-gallery"),
  wish: document.getElementById("np-wish"),
};

/* ============================================
   INITIALIZATION
   ============================================ */
document.addEventListener("DOMContentLoaded", () => {
  // Set personalized text
  initPersonalization();

  // Generate bokeh lights for welcome page
  generateBokeh();

  // Generate lanterns
  generateLanterns();

  // Show the first new page (welcome) after existing loading screen finishes
  // We wait until the existing loading screen starts hiding
  waitForLoadingThenStart();

  // Bind all new page events
  bindNewPageEvents();
});

/* ============================================
   WAIT FOR EXISTING LOADING, THEN TAKE OVER
   ============================================ */
function waitForLoadingThenStart() {
  // The existing loading screen hides after CONFIG.loadingDuration (3500ms)
  // We intercept: hide existing unlock screen, show our pages instead
  const existingLoading = document.getElementById("loading-screen");
  const existingUnlock = document.getElementById("unlock-screen");

  // Observer to detect when loading screen gets hidden
  const observer = new MutationObserver(() => {
    if (existingLoading.classList.contains("hidden")) {
      observer.disconnect();
      // Hide the existing unlock screen (we replace it with our flow)
      existingUnlock.classList.add("hidden");
      // Show our welcome page
      NP.welcome.classList.add("active");
    }
  });

  observer.observe(existingLoading, { attributes: true, attributeFilter: ["class"] });
}

/* ============================================
   PERSONALIZATION
   ============================================ */
function initPersonalization() {
  // Welcome page
  const dateEl = document.querySelector(".np-welcome-date");
  if (dateEl) dateEl.textContent = NP_CONFIG.dateDisplay;

  const sub = document.querySelector(".np-welcome-sub");
  if (sub) sub.innerHTML = `${NP_CONFIG.welcomeLine1}<br>${NP_CONFIG.welcomeLine2}`;

  // Envelope page
  const eName = document.querySelector(".np-envelope-name");
  if (eName) eName.textContent = NP_CONFIG.name;

  // Passcode page caption
  const pCaption = document.querySelector(".np-passcode-photo-caption");
  if (pCaption) pCaption.innerHTML = `Happy Birthday!<br>${NP_CONFIG.name}`;

  // Gallery letter body
  const lBody = document.querySelector(".np-gallery-letter-body");
  if (lBody) lBody.innerHTML = NP_CONFIG.letterText;
}

/* ============================================
   BOKEH LIGHTS (Welcome page background)
   ============================================ */
function generateBokeh() {
  const container = document.querySelector(".np-bokeh-container");
  if (!container) return;

  const colors = [
    "rgba(255, 200, 100, 0.5)",
    "rgba(255, 170, 80, 0.4)",
    "rgba(255, 220, 150, 0.35)",
    "rgba(255, 180, 60, 0.3)",
    "rgba(255, 240, 200, 0.3)",
  ];

  for (let i = 0; i < 30; i++) {
    const bokeh = document.createElement("div");
    bokeh.className = "np-bokeh";
    const size = Math.random() * 60 + 15;
    bokeh.style.width = size + "px";
    bokeh.style.height = size + "px";
    bokeh.style.left = Math.random() * 100 + "%";
    bokeh.style.top = Math.random() * 100 + "%";
    bokeh.style.background = `radial-gradient(circle, ${colors[Math.floor(Math.random() * colors.length)]}, transparent 70%)`;
    bokeh.style.animationDuration = Math.random() * 4 + 4 + "s";
    bokeh.style.animationDelay = Math.random() * 5 + "s";
    container.appendChild(bokeh);
  }
}

/* ============================================
   LANTERN PARTICLES (Welcome page)
   ============================================ */
function generateLanterns() {
  const welcome = NP.welcome;
  if (!welcome) return;

  for (let i = 0; i < 15; i++) {
    const lantern = document.createElement("div");
    lantern.className = "np-lantern";
    lantern.style.left = Math.random() * 100 + "%";
    lantern.style.animationDuration = Math.random() * 5 + 6 + "s";
    lantern.style.animationDelay = Math.random() * 8 + "s";
    lantern.style.width = Math.random() * 4 + 4 + "px";
    lantern.style.height = lantern.style.width;
    welcome.appendChild(lantern);
  }
}

/* ============================================
   EVENT BINDINGS
   ============================================ */
function bindNewPageEvents() {
  // Page 1 → Page 2: "Read Your Letter" button
  const welcomeBtn = document.getElementById("np-welcome-btn");
  if (welcomeBtn) {
    welcomeBtn.addEventListener("click", () => {
      transitionPages(NP.welcome, NP.envelope);
    });
  }

  // Page 2: Envelope click to open
  const envelopeWrapper = document.querySelector(".np-envelope-wrapper");
  const envelopeOpenBtn = document.getElementById("np-envelope-open-btn");

  if (envelopeWrapper) {
    envelopeWrapper.addEventListener("click", () => {
      envelopeWrapper.classList.add("opened");
      // Show the "Open Surprise" button after animation
      setTimeout(() => {
        if (envelopeOpenBtn) envelopeOpenBtn.classList.add("visible");
      }, 800);
    });
  }

  // Page 2 → Page 3: "Open Surprise" button
  if (envelopeOpenBtn) {
    envelopeOpenBtn.addEventListener("click", () => {
      transitionPages(NP.envelope, NP.passcode);
    });
  }

  // Page 3: Passcode keypad
  initPasscodeKeypad();

  // Page 4 → Page 5: "Tap here for a surprise" button
  const galleryBtn = document.getElementById("np-gallery-btn");
  if (galleryBtn) {
    galleryBtn.addEventListener("click", () => {
      transitionPages(NP.gallery, NP.wish);
    });
  }

  const galleryFooter = document.querySelector(".np-gallery-letter-footer");
  if (galleryFooter) {
    galleryFooter.addEventListener("click", () => {
      transitionPages(NP.gallery, NP.wish);
    });
  }

  // Page 5: "Blow Candles" / "Next Surprise"
  const wishBlowBtn = document.getElementById("np-wish-blow-btn");
  if (wishBlowBtn) {
    wishBlowBtn.addEventListener("click", handleWishBlow);
  }
}

/* ============================================
   PAGE TRANSITION
   ============================================ */
function transitionPages(currentPage, nextPage) {
  // Show next page behind current
  nextPage.classList.add("active");

  // Fade out current page
  setTimeout(() => {
    currentPage.classList.remove("active");
    currentPage.classList.add("exit");
  }, 100);
}

/* ============================================
   PASSCODE KEYPAD LOGIC
   ============================================ */
let passcodeInput = "";

function initPasscodeKeypad() {
  const keys = document.querySelectorAll(".np-key");
  keys.forEach((key) => {
    key.addEventListener("click", () => {
      const val = key.dataset.value;
      if (val === "back") {
        passcodeInput = passcodeInput.slice(0, -1);
        updatePasscodeDots();
      } else if (val === "star") {
        // decorative, no action
      } else {
        if (passcodeInput.length < 6) {
          passcodeInput += val;
          updatePasscodeDots();

          // Auto-check when 6 digits entered
          if (passcodeInput.length === 6) {
            setTimeout(checkPasscode, 300);
          }
        }
      }
    });
  });
}

function updatePasscodeDots() {
  const dots = document.querySelectorAll(".np-passcode-dot");
  dots.forEach((dot, i) => {
    if (i < passcodeInput.length) {
      dot.textContent = "●";
      dot.classList.add("filled");
    } else {
      dot.textContent = "";
      dot.classList.remove("filled");
    }
    dot.classList.remove("error");
  });
}

function checkPasscode() {
  const errorMsg = document.getElementById("np-passcode-error");

  if (passcodeInput === NP_CONFIG.passcode) {
    // Correct! Transition to gallery
    transitionPages(NP.passcode, NP.gallery);
  } else {
    // Wrong — shake and reset
    const dots = document.querySelectorAll(".np-passcode-dot");
    dots.forEach((dot) => dot.classList.add("error"));
    if (errorMsg) errorMsg.classList.add("show");

    setTimeout(() => {
      passcodeInput = "";
      updatePasscodeDots();
      if (errorMsg) errorMsg.classList.remove("show");
    }, 1500);
  }
}

/* ============================================
   MAKE A WISH — BLOW CANDLES
   ============================================ */
let wishCandlesBlown = false;

function handleWishBlow() {
  const btn = document.getElementById("np-wish-blow-btn");

  if (!wishCandlesBlown) {
    // Blow candles one by one
    const candles = document.querySelectorAll(".np-candle-unit");
    let delay = 0;
    candles.forEach((c) => {
      setTimeout(() => c.classList.add("blown"), delay);
      delay += 350;
    });

    wishCandlesBlown = true;
    setTimeout(() => {
      btn.textContent = "🎉 NEXT SURPRISE";
      btn.classList.add("done");
    }, delay + 300);
  } else {
    // Transition to existing website
    // Hide all new pages
    Object.values(NP).forEach((page) => {
      if (page) {
        page.classList.remove("active");
        page.classList.add("exit");
      }
    });

    // Show existing main content (skip existing loading/unlock)
    setTimeout(() => {
      const mainContent = document.getElementById("main-content");
      const musicToggle = document.getElementById("music-toggle");
      if (mainContent) mainContent.classList.add("visible");
      if (musicToggle) musicToggle.classList.add("visible");

      // Try playing music
      const bgMusic = document.getElementById("bg-music");
      if (bgMusic) {
        bgMusic.volume = 0.4;
        bgMusic.play().catch(() => {});
      }

      // Trigger scroll reveal for elements in viewport
      setTimeout(() => {
        document.querySelectorAll(".reveal").forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            el.classList.add("active");
          }
        });
      }, 500);
    }, 800);
  }
}
