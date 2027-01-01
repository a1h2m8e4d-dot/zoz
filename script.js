const CORRECT_PASS = "20102020";

// الصور الأساسية المدمجة داخل الموقع مباشرة
const memories = [
  {
    src: "photo_2027-01-01_19-37-50.jpg",
    title: "ابتسامتكِ اللي بتنور يومي",
    sub: "ذكرى لا تُنسى"
  },
  {
    src: "photo_2027-01-01_19-37-46.jpg",
    title: "أجمل ضحكة في الدنيا",
    sub: "ضحكتكِ المفضلة"
  },
  {
    src: "photo_2027-01-01_19-37-55.jpg",
    title: "لحظة دافئة من القلب",
    sub: "أجمل ما في يومنا"
  },
  {
    src: "photo_2027-01-01_19-37-59.jpg",
    title: "لحظتنا الأجمل سوا",
    sub: "معاً دائماً"
  }
];

const lockScreen = document.getElementById("lock-screen");
const lockCard = document.getElementById("lock-card");
const passInput = document.getElementById("password-input");
const lockMsg = document.getElementById("lock-msg");
const pinDots = Array.from(document.querySelectorAll(".pin-dot"));
const scrollProgress = document.getElementById("scroll-progress");

// ========== شريط التقدم عند التمرير ==========
window.addEventListener("scroll", () => {
  const h = document.documentElement;
  const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
  scrollProgress.style.width = Math.min(100, Math.max(0, scrolled * 100)) + "%";
}, { passive: true });

// ========== جزيئات خلفية هادئة (قلوب ونجوم ذهبية) ==========
function spawnFloatingParticles(containerId, count) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const symbols = ["✦", "❤", "·", "✧"];
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "particle";
    el.textContent = symbols[i % symbols.length];
    el.style.left = Math.random() * 100 + "%";
    el.style.fontSize = (10 + Math.random() * 15) + "px";
    el.style.animationDuration = (9 + Math.random() * 12) + "s";
    el.style.animationDelay = (-Math.random() * 16) + "s";
    container.appendChild(el);
  }
}
const isDesktopHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const isMobileScreen = window.innerWidth <= 740;

spawnFloatingParticles("lock-particles", isMobileScreen ? 8 : 14);
spawnFloatingParticles("hero-particles", isMobileScreen ? 10 : 18);

// ========== كانفاس التأثيرات (كونفيتي + قلوب + أثر لمعان خفيف للديسكتوب) ==========
const fxCanvas = document.getElementById("fx-canvas");
const fxCtx = fxCanvas.getContext("2d");
const MAX_PARTICLES = isMobileScreen ? 95 : 160;
let particles = [];
let fxRaf = null;

function resizeFxCanvas() {
  fxCanvas.width = window.innerWidth;
  fxCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeFxCanvas, { passive: true });
resizeFxCanvas();

function spawnBurst(x, y, amount = 75, includeHearts = false) {
  const colors = ["#F0D994", "#C8A24D", "#FAF6F0", "#E8C4C4", "#D97C8B", "#FFD97D"];
  const count = Math.min(amount, isMobileScreen ? 65 : amount);
  for (let i = 0; i < count; i++) {
    if (particles.length >= MAX_PARTICLES) break;
    const angle = Math.random() * Math.PI * 2;
    const speed = 3 + Math.random() * 9;
    const shapeRoll = Math.random();
    let shape = "rect";
    if (includeHearts && shapeRoll > 0.78) shape = "heart";
    else if (shapeRoll > 0.55) shape = "circle";

    particles.push({
      x: x + (Math.random() - 0.5) * 40,
      y: y + (Math.random() - 0.5) * 24,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 4,
      size: 5 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 12,
      life: 1,
      decay: 0.0085 + Math.random() * 0.009,
      gravity: 0.14,
      shape
    });
  }
  if (!fxRaf) animateParticles();
}

function launchConfetti(amount = 100) {
  spawnBurst(window.innerWidth / 2, window.innerHeight * 0.42, amount, true);
}

// أثر لمعان ذهبي ناعم خلف الماوس (لأجهزة الكمبيوتر فقط للحفاظ على سرعة الهاتف)
if (isDesktopHover) {
  let lastTrail = 0;
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || particles.length >= MAX_PARTICLES) return;
    const now = performance.now();
    if (now - lastTrail < 65) return;
    lastTrail = now;

    particles.push({
      x: e.clientX,
      y: e.clientY,
      vx: (Math.random() - 0.5) * 0.9,
      vy: -0.5 - Math.random() * 0.9,
      size: 3 + Math.random() * 3,
      color: Math.random() > 0.4 ? "#F0D994" : "#E8C4C4",
      rot: 0,
      rotSpeed: 0,
      life: 0.78,
      decay: 0.032,
      gravity: 0,
      shape: "star"
    });
    if (!fxRaf) animateParticles();
  }, { passive: true });
}

function drawHeart(ctx, size) {
  const s = size * 0.55;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.5);
  ctx.bezierCurveTo(-s * 1.2, -s * 0.5, -s * 1.1, -s * 1.4, 0, -s * 0.4);
  ctx.bezierCurveTo(s * 1.1, -s * 1.4, s * 1.2, -s * 0.5, 0, s * 0.5);
  ctx.fill();
}

function animateParticles() {
  fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
  particles = particles.filter(p => p.life > 0);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.vx *= 0.985;
    p.rot += p.rotSpeed;
    p.life -= p.decay;

    fxCtx.save();
    fxCtx.globalAlpha = Math.max(0, p.life);
    fxCtx.translate(p.x, p.y);
    fxCtx.rotate((p.rot * Math.PI) / 180);
    fxCtx.fillStyle = p.color;

    if (p.shape === "circle" || p.shape === "star") {
      fxCtx.beginPath();
      fxCtx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      fxCtx.fill();
    } else if (p.shape === "heart") {
      drawHeart(fxCtx, p.size * 1.4);
    } else {
      fxCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
    }
    fxCtx.restore();
  }

  if (particles.length > 0) {
    fxRaf = requestAnimationFrame(animateParticles);
  } else {
    fxRaf = null;
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
  }
}

// ========== ميلان 3D لشاشة القفل (ديسكتوب فقط) ==========
if (isDesktopHover) {
  lockScreen.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || lockScreen.classList.contains("unlocked")) return;
    const rx = ((e.clientY / window.innerHeight) - 0.5) * -14;
    const ry = ((e.clientX / window.innerWidth) - 0.5) * 14;
    lockCard.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  });
  lockScreen.addEventListener("pointerleave", () => {
    lockCard.style.transform = "rotateX(0deg) rotateY(0deg)";
  });
}

// ========== موسيقى الخلفية (تشتغل فور إدخال الباسورد) ==========
const bgMusic = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");
let fadeInterval = null;

function fadeInMusic(targetVolume = 0.75, duration = 1400) {
  if (!bgMusic) return;
  if (fadeInterval) clearInterval(fadeInterval);
  const steps = 28;
  const stepTime = duration / steps;
  const increment = targetVolume / steps;
  bgMusic.volume = 0;

  fadeInterval = setInterval(() => {
    const nextVol = Math.min(targetVolume, bgMusic.volume + increment);
    bgMusic.volume = nextVol;
    if (nextVol >= targetVolume) {
      clearInterval(fadeInterval);
      fadeInterval = null;
    }
  }, stepTime);
}

function startMusic() {
  if (!bgMusic) return;
  bgMusic.play().then(() => {
    if (musicToggle) musicToggle.classList.add("playing");
    fadeInMusic(0.75, 1400);
  }).catch(() => {
    // في حال عدم وجود ملف song.mp3 أو حظر التشغيل التلقائي
    if (musicToggle) musicToggle.classList.remove("playing");
  });
}

if (musicToggle && bgMusic) {
  musicToggle.addEventListener("click", () => {
    if (bgMusic.paused) {
      startMusic();
    } else {
      if (fadeInterval) {
        clearInterval(fadeInterval);
        fadeInterval = null;
      }
      bgMusic.pause();
      musicToggle.classList.remove("playing");
    }
  });
}

// ========== شاشة القفل ==========
function updatePinDots(length, isError = false) {
  pinDots.forEach((dot, idx) => {
    dot.classList.toggle("filled", idx < length && !isError);
    dot.classList.toggle("error", isError);
  });
}

passInput.addEventListener("input", () => {
  const val = passInput.value.replace(/\D/g, "");
  passInput.value = val;
  lockMsg.classList.remove("ok");
  lockMsg.textContent = "";
  updatePinDots(val.length, false);

  if (val.length === 8) {
    if (val === CORRECT_PASS) {
      // تشغيل الأغنية مباشرة داخل حدث إدخال الباسورد لضمان عملها على الهاتف
      startMusic();
      passInput.classList.add("success");
      lockMsg.classList.add("ok");
      lockMsg.textContent = "أهلاً بكِ يا أجمل الناس ❤";
      setTimeout(() => {
        lockScreen.classList.add("unlocked");
        document.body.classList.remove("locked");
        document.body.classList.add("ready");
        passInput.classList.remove("success");
        passInput.value = "";
        updatePinDots(0);
        launchConfetti(110);
        // إخفاء شاشة القفل نهائياً بعد الانتقال لتخفيف الحمل على المتصفح
        setTimeout(() => {
          lockScreen.style.display = "none";
        }, 1050);
      }, 420);
    } else {
      passInput.classList.add("error");
      updatePinDots(8, true);
      lockMsg.textContent = "كلمة المرور غير صحيحة، حاولي مرة أخرى ❤";
      setTimeout(() => {
        passInput.classList.remove("error");
        passInput.value = "";
        updatePinDots(0);
      }, 600);
    }
  }
});

// ========== 3D Parallax للواجهة الرئيسية (ديسكتوب فقط) ==========
const hero = document.getElementById("top");
const heroContent = document.getElementById("hero-content");
const heroFrame = document.getElementById("hero-frame");

if (isDesktopHover) {
  hero.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const rect = hero.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    heroContent.style.transform = `rotateY(${(nx * 10).toFixed(2)}deg) rotateX(${(-ny * 8).toFixed(2)}deg)`;
    heroFrame.style.transform = `translate3d(${(-nx * 16).toFixed(1)}px, ${(-ny * 12).toFixed(1)}px, 0)`;
  });

  hero.addEventListener("pointerleave", () => {
    heroContent.style.transform = "rotateY(0deg) rotateX(0deg)";
    heroFrame.style.transform = "translate3d(0, 0, 0)";
  });
}

// ========== الظرف ثلاثي الأبعاد والرسالة ==========
const envelopeStage = document.getElementById("envelope-stage");
const toggleLetterBtn = document.getElementById("toggle-letter-btn");
const letterPanel = document.getElementById("letter-panel");

function toggleLetter() {
  const isOpen = letterPanel.classList.toggle("open");
  envelopeStage.classList.toggle("open", isOpen);
  toggleLetterBtn.textContent = isOpen ? "إغلاق الرسالة" : "افتحي الرسالة";
  if (isOpen) {
    const rect = envelopeStage.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 65, true);
  }
}

toggleLetterBtn.addEventListener("click", toggleLetter);
envelopeStage.addEventListener("click", toggleLetter);
envelopeStage.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    toggleLetter();
  }
});

// ========== بناء معرض الصور الأساسي مع 3D Tilt ولمعان ذهبي ==========
const galleryGrid = document.getElementById("gallery-grid");

function renderGallery() {
  galleryGrid.innerHTML = "";
  memories.forEach((m, index) => {
    const slot = document.createElement("div");
    slot.className = `memory-slot reveal reveal-delay-${(index % 4) + 1}`;

    const card = document.createElement("div");
    card.className = "memory-card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `عرض صورة ${m.title}`);

    const glare = document.createElement("div");
    glare.className = "card-glare";

    const badge = document.createElement("span");
    badge.className = "memory-badge";
    badge.textContent = String(index + 1).padStart(2, "0");

    const imgWrap = document.createElement("div");
    imgWrap.className = "memory-img-wrap";

    const img = document.createElement("img");
    img.src = m.src;
    img.alt = m.title;
    img.loading = "eager";
    imgWrap.appendChild(img);

    const overlay = document.createElement("div");
    overlay.className = "memory-overlay";
    overlay.textContent = "اضغطي لعرض الصورة كاملة ✦";
    imgWrap.appendChild(overlay);

    const info = document.createElement("div");
    info.className = "memory-info";
    info.innerHTML = `<div class="memory-title">${m.title}</div><div class="memory-sub">${m.sub}</div>`;

    card.appendChild(glare);
    card.appendChild(badge);
    card.appendChild(imgWrap);
    card.appendChild(info);

    // حركة 3D Tilt ديناميكية تتبع الماوس (ديسكتوب فقط)
    if (isDesktopHover) {
      card.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rx = (0.5 - py) * 14;
        const ry = (px - 0.5) * 14;
        card.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.03, 1.03, 1.03)`;
        glare.style.background = `radial-gradient(circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255, 240, 190, 0.38) 0%, transparent 56%)`;
      });

      card.addEventListener("pointerleave", () => {
        card.style.transform = "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
      });
    }

    const open = () => openLightbox(index);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });

    slot.appendChild(card);
    galleryGrid.appendChild(slot);
  });
}

renderGallery();

// ========== بطاقات "لماذا أحبكِ؟" القابلة للقلب 3D ==========
document.querySelectorAll(".flip-card").forEach(card => {
  const toggleFlip = () => {
    const nowFlipped = card.classList.toggle("flipped");
    if (nowFlipped) {
      const r = card.getBoundingClientRect();
      spawnBurst(r.left + r.width / 2, r.top + r.height / 2, 26, true);
    }
  };
  card.addEventListener("click", toggleFlip);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlip();
    }
  });
});

// ========== إطفاء الشموع وتحقيق الأمنية ==========
const cakeStage = document.getElementById("cake-stage");
const wishBtn = document.getElementById("wish-btn");
const wishResult = document.getElementById("wish-result");
let candlesBlown = false;

wishBtn.addEventListener("click", () => {
  if (!candlesBlown) {
    candlesBlown = true;
    cakeStage.classList.add("blown");
    wishResult.classList.add("show");
    wishBtn.textContent = "أشعلي الشموع مرة أخرى ✦";
    const r = cakeStage.getBoundingClientRect();
    spawnBurst(r.left + r.width / 2, r.top + 30, 140, true);
    setTimeout(() => spawnBurst(window.innerWidth * 0.25, window.innerHeight * 0.35, 80, true), 260);
    setTimeout(() => spawnBurst(window.innerWidth * 0.75, window.innerHeight * 0.35, 80, true), 480);
  } else {
    candlesBlown = false;
    cakeStage.classList.remove("blown");
    wishResult.classList.remove("show");
    wishBtn.textContent = "أطفئي الشموع ✨";
  }
});

// ========== عارض الصور مع تنقّل بين الصور ==========
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxCounter = document.getElementById("lightbox-counter");
let currentLightboxIdx = 0;

function openLightbox(index) {
  currentLightboxIdx = index;
  const m = memories[index];
  lightboxImg.src = m.src;
  lightboxCaption.textContent = m.title;
  lightboxCounter.textContent = `${index + 1} / ${memories.length}`;
  lightbox.classList.add("show");
}

function stepLightbox(dir) {
  const nextIdx = (currentLightboxIdx + dir + memories.length) % memories.length;
  openLightbox(nextIdx);
}

document.getElementById("lightbox-close").onclick = () => lightbox.classList.remove("show");
document.getElementById("lightbox-prev").onclick = (e) => { e.stopPropagation(); stepLightbox(-1); };
document.getElementById("lightbox-next").onclick = (e) => { e.stopPropagation(); stepLightbox(1); };
lightbox.onclick = (e) => {
  if (e.target === lightbox) lightbox.classList.remove("show");
};
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("show")) return;
  if (e.key === "Escape") lightbox.classList.remove("show");
  if (e.key === "ArrowRight") stepLightbox(-1);
  if (e.key === "ArrowLeft") stepLightbox(1);
});

// سحب باللمس للتنقل بين الصور على الهاتف
let touchStartX = 0;
lightbox.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });
lightbox.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(dx) > 45) {
    stepLightbox(dx > 0 ? -1 : 1);
  }
}, { passive: true });

// ========== ظهور تدريجي ثلاثي الأبعاد عند التمرير ==========
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

setTimeout(() => passInput.focus(), 200);
