/* =========================================================
   Janis Portfolio — script.js (versi ringan)
   Semua efek & animasi tetap sama, hanya dioptimasi:
   - 1 loop rAF untuk mouse (trail, spotlight, hero 3D, cubes) & berhenti saat idle
   - scroll handler tunggal + rAF throttle + passive
   - bintang tanpa shadowBlur, jumlah menyesuaikan layar, auto pause saat tab disembunyikan
   - animasi CSS di-pause otomatis untuk section yang tidak terlihat
   ========================================================= */

function openCertModal(id) {
  document.getElementById(id || "certLightbox").classList.add("active");
  document.documentElement.classList.add("modal-open");
  document.dispatchEvent(new CustomEvent("fxpause", { detail: true }));
}
function closeCertModal(t) {
  if (t && !t.target.classList.contains("modal-backdrop")) return;
  document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.remove("active"));
  document.documentElement.classList.remove("modal-open");
  document.dispatchEvent(new CustomEvent("fxpause", { detail: false }));
}

/* ---------- galeri sertifikat: lightbox + panah + swipe ---------- */
let certIdx = 0;
const certCards = () => [...document.querySelectorAll(".cert-card")];
function showCert(i) {
  const list = certCards();
  if (!list.length) return;
  certIdx = (i + list.length) % list.length;
  const c = list[certIdx], img = document.getElementById("lbImg");
  img.dataset.keep = "portrait" in c.dataset ? "1" : "";
  img.src = c.querySelector(".cert-img img").src || c.dataset.src;
  img.alt = "Sertifikat " + c.dataset.title;
  document.getElementById("lbTitle").textContent = c.dataset.title;
  document.getElementById("lbIssuer").innerHTML = c.dataset.issuer;
  document.getElementById("lbCount").textContent = certIdx + 1 + " / " + list.length;
}
function openCert(i) { showCert(i); openCertModal("certLightbox"); }
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-open-cert]");
  if (t) { const c = t.closest(".cert-card"); openCert(certCards().indexOf(c)); return; }
  if (e.target.closest("#lbPrev")) showCert(certIdx - 1);
  else if (e.target.closest("#lbNext")) showCert(certIdx + 1);
});
document.addEventListener("keydown", (e) => {
  const open = document.getElementById("certLightbox").classList.contains("active");
  if (e.key === "Escape") closeCertModal();
  else if (open && e.key === "ArrowLeft") showCert(certIdx - 1);
  else if (open && e.key === "ArrowRight") showCert(certIdx + 1);
  else if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches("[data-open-cert]")) { e.preventDefault(); e.target.click(); }
});
(function () {
  let x0 = null;
  const st = document.getElementById("certLightbox");
  st.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  st.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) showCert(certIdx + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();


/* ---------- gambar sertifikat portrait otomatis ditegakkan (putar 90° ke kiri) ---------- */
function uprightCert(img) {
  if (img.dataset.keep || img.closest(".cert-card[data-portrait]")) return;
  if (!img.naturalWidth || img.naturalHeight <= img.naturalWidth) return;
  try {
    const w = img.naturalWidth, h = img.naturalHeight, c = document.createElement("canvas");
    c.width = h; c.height = w;
    const x = c.getContext("2d");
    x.setTransform(0, -1, 1, 0, 0, w);
    x.drawImage(img, 0, 0);
    img.src = c.toDataURL("image/jpeg", 0.9);
  } catch (e) {}
}
document.querySelectorAll(".cert-card img").forEach((im) => {
  im.complete ? uprightCert(im) : im.addEventListener("load", () => uprightCert(im));
});
document.getElementById("lbImg").addEventListener("load", (e) => uprightCert(e.target));

(function () {
  "use strict";
  const doc = document, win = window, body = doc.body;
  const $ = (id) => doc.getElementById(id);
  const mq = (q) => win.matchMedia(q).matches;
  const isTouch = mq("(hover: none), (pointer: coarse)");
  const isSmall = mq("(max-width: 768px)");
  const lite = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4; // HP/PC spek rendah

  /* ---------- callback setelah preloader selesai ---------- */
  let isLoaded = false;
  const loadedCbs = [];
  const onLoaded = (cb) => (isLoaded ? cb() : loadedCbs.push(cb));

  /* ---------- typing role ---------- */
  const roles = ["Digital Marketing & Web Developer", "Frontend & Desktop App Builder", "PUBG Mobile & eSports Competitor"];
  let roleIndex = 0, charIndex = roles[0].length, isDeleting = false;
  const typedEl = $("typedRole");
  function typeLoop() {
    const t = roles[roleIndex];
    isDeleting ? (charIndex--, typedEl.textContent = t.substring(0, charIndex)) : (charIndex++, typedEl.textContent = t.substring(0, charIndex));
    let i = isDeleting ? 45 : 85;
    !isDeleting && charIndex === t.length ? (i = 2200, isDeleting = true) : isDeleting && charIndex === 0 && (isDeleting = false, roleIndex = (roleIndex + 1) % roles.length, i = 400);
    setTimeout(typeLoop, i);
  }
  setTimeout(typeLoop, 2500);

  /* ---------- selalu mulai dari atas (cegah browser mengembalikan posisi scroll lama) ---------- */
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  win.scrollTo(0, 0);

  /* ---------- preloader ---------- */
  (function () {
    const pre = $("preloader");
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      // selesai intro: langsung ke paling atas dasbor (instan, tanpa smooth)
      win.scrollTo({ top: 0, left: 0, behavior: "instant" });
      if (location.hash) history.replaceState(null, "", location.pathname + location.search);
      pre.classList.add("hide");
      body.classList.add("loaded");
      isLoaded = true;
      loadedCbs.splice(0).forEach((f) => f());
      setTimeout(() => pre.remove(), 1000);
    };
    const start = () => {
      setTimeout(() => pre.classList.add("zoom"), 1100);
      setTimeout(() => pre.classList.add("reveal"), 1750);
      setTimeout(finish, 4400);
    };
    doc.readyState === "complete" ? start() : win.addEventListener("load", start);
    pre.addEventListener("click", finish);
  })();

  /* ---------- tab disembunyikan => pause semua animasi CSS ---------- */
  const root = doc.documentElement;
  let tabHidden = doc.hidden;
  doc.addEventListener("visibilitychange", () => {
    tabHidden = doc.hidden || root.classList.contains("modal-open");
    root.classList.toggle("tab-hidden", doc.hidden);
    if (!tabHidden) { starsLast = performance.now(); runStars(); wake(); }
  });
  // modal sertifikat terbuka: hentikan canvas bintang & loop mouse di belakangnya
  doc.addEventListener("fxpause", (e) => {
    tabHidden = e.detail || doc.hidden;
    if (!tabHidden) { starsLast = performance.now(); runStars(); wake(); }
  });

  /* ---------- pointer state ---------- */
  const mouse = { x: -100, y: -100 };
  let mouseDirty = false;

  /* ---------- bintang (canvas) ---------- */
  const canvas = $("starCanvas"), ctx = canvas.getContext("2d");
  let W = 0, H = 0;
  const sizeCanvas = () => { W = canvas.width = win.innerWidth; H = canvas.height = win.innerHeight; };
  sizeCanvas();
  let lastW = W, lastH = H;
  const stars = [];
  const numStars = Math.max(45, Math.min(95, Math.round((W * H) / (1440 * 800) * 95 * (lite ? 0.65 : 1))));
  for (let t = 0; t < numStars; t++) stars.push({ x: Math.random() * W, y: Math.random() * H, radius: Math.random() * 2 + 0.6, speedX: (Math.random() - 0.5) * 0.45, speedY: (Math.random() - 0.5) * 0.45, alpha: Math.random() * 0.7 + 0.3, pulse: Math.random() * 0.02 + 0.01 });
  const shootingStars = [], links = [[], [], [], []];

  // sprite glow (menggantikan shadowBlur yang mahal)
  const glow = doc.createElement("canvas");
  glow.width = glow.height = 48;
  (function () {
    const g = glow.getContext("2d"), grd = g.createRadialGradient(24, 24, 0, 24, 24, 24);
    grd.addColorStop(0, "rgba(212,175,55,.34)");
    grd.addColorStop(0.35, "rgba(212,175,55,.12)");
    grd.addColorStop(1, "rgba(212,175,55,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 48, 48);
  })();

  const minFrame = lite ? (isSmall ? 50 : 33) : (isSmall ? 40 : 22); // ±25fps di HP, ±45fps di PC: gerak bintang lambat, tidak terlihat bedanya
  let starsRaf = 0, starsLast = 0, starsOn = false;
  function animateStars(now) {
    starsRaf = 0;
    if (!starsOn || tabHidden) return;
    starsRaf = requestAnimationFrame(animateStars);
    const dt = now - starsLast;
    if (dt < minFrame - 1) return;
    starsLast = now;
    const k = Math.min(dt / 16.667, 3);
    ctx.clearRect(0, 0, W, H);
    const useMouse = false;
    for (let i = 0; i < stars.length; i++) {
      const t = stars[i];
      t.x += t.speedX * k; t.y += t.speedY * k;
      if (t.x < 0) t.x = W; if (t.x > W) t.x = 0; if (t.y < 0) t.y = H; if (t.y > H) t.y = 0;
      t.alpha += t.pulse * k;
      if (t.alpha > 1 || t.alpha < 0.2) t.pulse = -t.pulse;
      const a = t.alpha < 0 ? 0 : t.alpha > 1 ? 1 : t.alpha;
      const gs = 10 + t.radius * 5;
      ctx.globalAlpha = a;
      ctx.drawImage(glow, t.x - gs, t.y - gs, gs * 2, gs * 2);
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(t.x, t.y, t.radius, 0, 6.2832);
      ctx.fillStyle = "rgba(212,175,55, " + a + ")";
      ctx.fill();
      if (useMouse) {
        const s = t.x - mouse.x, n = t.y - mouse.y, d2 = s * s + n * n;
        if (d2 < 25600) {
          const c = Math.sqrt(d2);
          ctx.beginPath(); ctx.moveTo(t.x, t.y); ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = "rgba(200,203,208, " + (1 - c / 160) * 0.45 + ")";
          ctx.lineWidth = 1; ctx.stroke();
        }
      }
      for (let r = i + 1; r < stars.length; r++) {
        const o = stars[r], u = t.x - o.x, v = t.y - o.y, d2 = u * u + v * v;
        if (d2 < 11025) {
          const b = Math.min(3, ((1 - Math.sqrt(d2) / 105) * 4) | 0), L = links[b];
          L.push(t.x, t.y, o.x, o.y);
        }
      }
    }
    ctx.lineWidth = 0.7;
    for (let b = 0; b < 4; b++) {
      const L = links[b]; if (!L.length) continue;
      ctx.beginPath();
      for (let q = 0; q < L.length; q += 4) { ctx.moveTo(L[q], L[q + 1]); ctx.lineTo(L[q + 2], L[q + 3]); }
      ctx.strokeStyle = "rgba(212, 175, 55, " + (0.14 * (b + 0.5) / 4) + ")"; ctx.stroke();
      L.length = 0;
    }
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const t = shootingStars[i];
      const ex = t.x - t.length * Math.cos(t.angle), ey = t.y - t.length * Math.sin(t.angle);
      ctx.beginPath(); ctx.moveTo(t.x, t.y); ctx.lineTo(ex, ey);
      ctx.strokeStyle = "rgba(200,203,208, " + t.opacity * 0.22 + ")"; ctx.lineWidth = 7; ctx.stroke(); // glow
      ctx.beginPath(); ctx.moveTo(t.x, t.y); ctx.lineTo(ex, ey);
      ctx.strokeStyle = "rgba(200,203,208, " + t.opacity + ")"; ctx.lineWidth = 2; ctx.stroke();
      t.x += t.speed * Math.cos(t.angle) * k; t.y += t.speed * Math.sin(t.angle) * k; t.opacity -= 0.015 * k;
      if (t.opacity <= 0) shootingStars.splice(i, 1);
    }
  }
  function runStars() { if (starsOn && !starsRaf && !tabHidden) starsRaf = requestAnimationFrame(animateStars); }
  onLoaded(() => {
    starsOn = true; starsLast = performance.now(); runStars();
    setInterval(() => {
      if (!starsOn || tabHidden) return;
      Math.random() > 0.25 && shootingStars.push({ x: Math.random() * W, y: 0, length: Math.random() * 90 + 45, speed: Math.random() * 11 + 7, angle: Math.PI / 4, opacity: 1 });
    }, 2200);
  });

  const circles = [];
  let trailIdle = 9999;

  /* ---------- spotlight (elemen kecil, digerakkan pakai transform) ---------- */
  const spot = $("spotlight");
  let spX = win.innerWidth / 2, spY = win.innerHeight / 2, spTX = spX, spTY = spY;
  const placeSpot = () => { spot.style.transform = "translate3d(" + (spX - 460) + "px," + (spY - 460) + "px,0)"; };
  placeSpot();

  /* ---------- hero 3D stage ---------- */
  const heroStage = $("heroStage");
  let hRX = 0, hRY = 0, hTX = 0, hTY = 0, heroVisible = true;
  const heroCards = heroStage ? heroStage.querySelectorAll(".pcard") : [];
  if (heroStage) heroStage.style.transform = "rotateX(0deg) rotateY(0deg)";
  let heroRect = null; // di-cache; di-reset saat scroll/resize (hindari layout paksa tiap frame)
  function updateHeroGlare() {
    const u = heroRect || (heroRect = heroStage.getBoundingClientRect()), k = (mouse.x - u.left) / u.width * 100, C = (mouse.y - u.top) / u.height * 100;
    const gx = Math.max(0, Math.min(100, k)) + "%", gy = Math.max(0, Math.min(100, C)) + "%";
    heroCards.forEach((h) => { h.style.setProperty("--gx", gx); h.style.setProperty("--gy", gy); });
  }
  if (heroStage) new IntersectionObserver((e) => { heroVisible = e[0].isIntersecting; heroVisible && wake(); }).observe(heroStage);

  /* ---------- cubes 3D (desktop) ---------- */
  let cubes = [], cubesDirty = false, scrollY_ = 0, cmx = 0, cmy = 0;
  if (!isSmall) {
    const defs = [{ s: 64, x: "7%", y: "60%", c: "212,175,55", d: 26, k: 0.05, t: "cube" }, { s: 44, x: "91%", y: "16%", c: "200,203,208", d: 20, k: -0.06, t: "cube" }, { s: 92, x: "93%", y: "70%", c: "243,226,169", d: 34, k: 0.035, t: "cube" }, { s: 34, x: "3%", y: "20%", c: "243,226,169", d: 18, k: -0.04, t: "cube" }, { s: 150, x: "2%", y: "40%", c: "212,175,55", d: 0, k: 0.025, t: "ring" }];
    const frag = doc.createDocumentFragment();
    cubes = defs.map((a) => {
      const d = doc.createElement("div");
      d.className = "cube-scene";
      d.style.cssText = "left:" + a.x + ";top:" + a.y + ";width:" + a.s + "px;height:" + a.s + "px;--c:" + a.c;
      if (a.t === "cube") {
        const E = doc.createElement("div");
        E.className = "cube";
        E.style.cssText = "width:" + a.s + "px;height:" + a.s + "px;--h:" + a.s / 2 + "px;animation-duration:" + a.d + "s";
        for (let x = 0; x < 6; x++) E.appendChild(doc.createElement("i"));
        d.appendChild(E);
      } else {
        const E = doc.createElement("div");
        E.className = "ring3d";
        d.appendChild(E);
      }
      frag.appendChild(d);
      return { w: d, sp: a };
    });
    body.appendChild(frag);
    cubesDirty = true;
  }
  function stepCubes() {
    cubes.forEach((d, E) => {
      const x = Math.sin(scrollY_ / 450 + E * 1.7) * 80;
      d.w.style.transform = "translate3d(" + cmx * d.sp.k * 700 + "px," + (x + cmy * d.sp.k * 700) + "px,0)";
    });
    cubesDirty = false;
  }

  /* ---------- satu loop rAF untuk semua efek mouse; berhenti saat idle ---------- */
  let raf = 0;
  function wake() { if (!raf) raf = requestAnimationFrame(tick); }
  function tick() {
    raf = 0;
    if (tabHidden) return;
    let active = false;

    if (!isTouch) {
      spX += (spTX - spX) * 0.1; spY += (spTY - spY) * 0.1;
      if (Math.abs(spTX - spX) > 0.3 || Math.abs(spTY - spY) > 0.3) { placeSpot(); active = true; }
      else if (spX !== spTX || spY !== spTY) { spX = spTX; spY = spTY; placeSpot(); }

      if (heroStage && heroVisible) {
        hRX += (hTX - hRX) * 0.08; hRY += (hTY - hRY) * 0.08;
        heroStage.style.transform = "rotateX(" + hRX + "deg) rotateY(" + hRY + "deg)";
        if (Math.abs(hTX - hRX) > 0.01 || Math.abs(hTY - hRY) > 0.01) active = true;
        if (mouseDirty) updateHeroGlare();
      }
    }
    mouseDirty = false;

    if (cubesDirty) stepCubes();
    if (active) raf = requestAnimationFrame(tick);
  }

  if (!isTouch) {
    win.addEventListener("mousemove", (t) => {
      mouse.x = t.clientX; mouse.y = t.clientY; mouseDirty = true;
      hTX = (t.clientY / win.innerHeight - 0.5) * -14; hTY = (t.clientX / win.innerWidth - 0.5) * 20;
      cmx = t.clientX / win.innerWidth - 0.5; cmy = t.clientY / win.innerHeight - 0.5;
      cubesDirty = !!cubes.length;
      wake();
    }, { passive: true });
  }

  /* ---------- scroll: 1 handler, throttle rAF ---------- */
  const scrollBar = $("scrollProgress"), toTop = $("toTop"), toTopRing = $("toTopRing"), nav = doc.querySelector("nav");
  const moveTexts = [...doc.querySelectorAll(".scroll-move-text")];
  const sections = [...doc.querySelectorAll(".section")];
  const pending = sections.filter((s) => !s.classList.contains("visible"));
  let docH = 0, ticking = false, navOn = false, topOn = false, lastOff = -9;
  const measure = () => { docH = doc.documentElement.scrollHeight; };

  // reveal section pakai IntersectionObserver (tanpa getBoundingClientRect tiap scroll)
  const revealIO = "IntersectionObserver" in win ? new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("visible"); revealIO.unobserve(e.target); }
  }), { rootMargin: "0px 0px -15% 0px" }) : null;
  pending.forEach((s) => (revealIO ? revealIO.observe(s) : s.classList.add("visible")));

  // judul yang bergeser saat scroll: hanya hitung yang sedang terlihat
  const mtVis = new Set();
  if ("IntersectionObserver" in win) {
    const mio = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? mtVis.add(e.target) : mtVis.delete(e.target))), { rootMargin: "100px 0px" });
    moveTexts.forEach((m) => mio.observe(m));
  } else moveTexts.forEach((m) => mtVis.add(m));

  function scrollFrame() {
    ticking = false;
    const t = win.scrollY, i = docH - win.innerHeight, p = i > 0 ? Math.min(1, Math.max(0, t / i)) : 0;
    heroRect = null;
    scrollBar.style.transform = "scaleX(" + p + ")";
    mtVis.forEach((m) => { m.style.transform = "translateX(" + Math.sin(t * 4e-3 + moveTexts.indexOf(m)) * 25 + "px)"; });
    const off = 131.95 * (1 - p);
    if (Math.abs(off - lastOff) > 0.35) { lastOff = off; toTopRing.style.strokeDashoffset = off; }
    const n = t > 30, u = t > 500;
    if (n !== navOn) { navOn = n; nav.classList.toggle("scrolled", n); }
    if (u !== topOn) { topOn = u; toTop.classList.toggle("show", u); }
    if (cubes.length) { scrollY_ = t; cubesDirty = true; wake(); }
  }
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(scrollFrame); } };
  win.addEventListener("scroll", onScroll, { passive: true });
  toTop.addEventListener("click", () => win.scrollTo({ top: 0, behavior: "smooth" }));
  measure();
  if ("ResizeObserver" in win) new ResizeObserver(() => { measure(); onScroll(); }).observe(body);
  win.addEventListener("load", () => { measure(); onScroll(); });

  /* ---------- resize ---------- */
  let rzT;
  win.addEventListener("resize", () => {
    clearTimeout(rzT);
    rzT = setTimeout(() => {
      // address bar HP naik-turun hanya mengubah tinggi: abaikan perubahan kecil
      if (win.innerWidth !== lastW || Math.abs(win.innerHeight - lastH) > 150) {
        sizeCanvas(); lastW = W; lastH = H;
      }
      measure(); heroRect = null;
      { spX = spTX = win.innerWidth / 2; spY = spTY = win.innerHeight / 2; placeSpot(); }
    }, 150);
  }, { passive: true });

  /* ---------- pause animasi CSS untuk section di luar layar ---------- */
  const pauseEls = [...doc.querySelectorAll(".hero, .marquee, .section, footer")];
  const pio = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("paused", !e.isIntersecting)), { rootMargin: "200px 0px" });
  pauseEls.forEach((el) => pio.observe(el));
  // kartu yang keluar layar: animasinya (border berputar, glow ikon) ikut berhenti
  const cio = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("paused", !e.isIntersecting)), { rootMargin: "120px 0px" });
  doc.querySelectorAll(".card, .hint-pill, .fact").forEach((el) => cio.observe(el));

  /* ---------- tilt card ---------- */
  doc.querySelectorAll(".section").forEach((t) => {
    t.querySelectorAll(".card").forEach((i, s) => i.style.setProperty("--d", s));
  });
  doc.querySelectorAll(".tilt-card").forEach((t) => {
    const i = parseFloat(t.dataset.tilt || 8), s = doc.createElement("div");
    s.className = "glare";
    t.appendChild(s);
    if (isTouch) return;
    let ev = null, q = false, cr = null, sy0 = 0;
    t.addEventListener("mouseenter", () => { const b = t.getBoundingClientRect(); cr = { left: b.left, top: b.top, width: b.width, height: b.height }; sy0 = win.scrollY; }, { passive: true });
    const apply = () => {
      q = false;
      if (!ev) return;
      if (!cr) { const b = t.getBoundingClientRect(); cr = { left: b.left, top: b.top, width: b.width, height: b.height }; sy0 = win.scrollY; }
      const c = cr, r = ev.clientX - c.left, u = ev.clientY - (c.top - (win.scrollY - sy0)), k = (u - c.height / 2) / (c.height / 2) * -i, C = (r - c.width / 2) / (c.width / 2) * i;
      t.style.transform = "perspective(1000px) rotateX(" + k + "deg) rotateY(" + C + "deg) translateY(-6px) scale(1.01)";
      t.style.setProperty("--gx", r / c.width * 100 + "%"); t.style.setProperty("--gy", u / c.height * 100 + "%");
    };
    t.addEventListener("mousemove", (n) => { ev = n; if (!q) { q = true; requestAnimationFrame(apply); } }, { passive: true });
    t.addEventListener("mouseleave", () => {
      ev = null; cr = null;
      t.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)";
    });
  });

  /* ---------- tombol magnetik ---------- */
  if (!isTouch) {
    doc.querySelectorAll(".btn-gacor, .btn-instagram").forEach((h) => {
      h.addEventListener("mousemove", (p) => {
        const f = h.getBoundingClientRect(), b = (p.clientX - (f.left + f.width / 2)) * 0.28, v = (p.clientY - (f.top + f.height / 2)) * 0.4;
        h.style.transform = "translate(" + b + "px, " + (v - 4) + "px) scale(1.04)";
      }, { passive: true });
      h.addEventListener("mouseleave", () => { h.style.transform = ""; });
    });
  }

  /* ---------- nav aktif ---------- */
  (function () {
    const i = [...doc.querySelectorAll(".nav-menu a")], s = new IntersectionObserver((n) => {
      n.forEach((c) => {
        c.isIntersecting && i.forEach((r) => r.classList.toggle("active", r.getAttribute("href") === "#" + c.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    doc.querySelectorAll("section[id]").forEach((n) => s.observe(n));
  })();

  /* ---------- hitung angka ---------- */
  const countUp = () => doc.querySelectorAll("[data-to]").forEach((h) => {
    const p = +h.dataset.to, f = performance.now(), b = 1500;
    (function v(a) {
      const d = Math.min((a - f) / b, 1);
      h.textContent = Math.round(p * (1 - Math.pow(1 - d, 3)));
      d < 1 && requestAnimationFrame(v);
    })(f);
  });
  onLoaded(() => setTimeout(countUp, 700));

  scrollFrame();
})();

/* ---------- ID card lanyard (fisika) — tidak diubah ---------- */
(function() {
  const t = document.getElementById("lanyardStage"), i = document.getElementById("lanyardCanvas"), s = document.getElementById("idCard");
  if (!t || !i || !s) return;
  const n = i.getContext("2d"), c = 7, r = 34, u = 26, k = 0.5, C = 0.992, h = 14;
  let p = 0, f = 0, b = 1, v = 240, a = 370, d = [], E = [], x = null, P = { x: 0, y: 0 }, L = null, $ = null, Y = false, q = 0, A = 0, W = 0, R = 0, X = false, H = false, F = 0, D = performance.now(), N = 0;
  const I = (e, o, l) => ({ x: e, y: o, px: e, py: o, pin: !!l }), G = (e, o) => E.push([e, o, Math.hypot(e.x - o.x, e.y - o.y)]);
  function z() {
    p = t.clientWidth, f = t.clientHeight, b = Math.min(window.devicePixelRatio || 1, matchMedia("(pointer: coarse)").matches ? 1.5 : 2), v = s.offsetWidth, a = s.offsetHeight, i.width = p * b, i.height = f * b, d = [], E = [];
    const e = p / 2, o = 14;
    for (let y = 0; y <= c; y++) d.push(I(e + (y ? 0.01 * y : 0), o + y * r, y === 0));
    x = d[c];
    const l = x.y + u, m = I(x.x - v / 2, l), g = I(x.x + v / 2, l), w = I(x.x + v / 2, l + a), S = I(x.x - v / 2, l + a), M = [m, g, w, S];
    d.push(...M);
    for (let y = 0; y < c; y++) G(d[y], d[y + 1]);
    M.forEach((y) => G(x, y));
    for (let y = 0; y < 4; y++) for (let T = y + 1; T < 4; T++) G(M[y], M[T]);
    W = x.x, R = x.y + u + a / 2, H = false;
  }
  const O = () => d.slice(c + 1);
  function Q() {
    H = true, O().forEach((e) => {
      e.px = e.x - 14, e.py = e.y - 2;
    });
  }
  function V() {
    for (const e of d) {
      if (e.pin) continue;
      let o = (e.x - e.px) * C, l = (e.y - e.py) * C;
      const m = Math.hypot(o, l);
      m > 45 && (o *= 45 / m, l *= 45 / m), e.px = e.x, e.py = e.y, e.x += o, e.y += l + k;
    }
    if ($) {
      const e = P.x + $.ox, o = P.y + $.oy;
      $.p.x += (e - $.p.x) * 0.55, $.p.y += (o - $.p.y) * 0.55;
    }
    for (let e = 0; e < h; e++) for (const [o, l, m] of E) {
      const g = l.x - o.x, w = l.y - o.y, S = Math.hypot(g, w) || 1e-4, M = (S - m) / S, y = o.pin ? 0 : 1, T = l.pin ? 0 : 1, B = y + T;
      B && (o.x += g * M * (y / B), o.y += w * M * (y / B), l.x -= g * M * (T / B), l.y -= w * M * (T / B));
    }
    // tali tidak boleh melipat: titik berselang satu dijaga tetap berjauhan
    for (let e = 0; e < c - 1; e++) {
      const o = d[e], l = d[e + 2], g = l.x - o.x, w = l.y - o.y, S = Math.hypot(g, w) || 1e-4, min = r * 1.8;
      if (S < min) {
        const M = (min - S) / S / (o.pin ? 1 : 2);
        o.pin || (o.x -= g * M, o.y -= w * M), l.x += g * M, l.y += w * M;
      }
    }
    // tali tidak boleh melar: kartu ikut ditarik balik kalau ditarik terlalu jauh
    for (let e = 1; e <= c; e++) {
      const o = d[e - 1], l = d[e], g = l.x - o.x, w = l.y - o.y, S = Math.hypot(g, w);
      if (S > r * 1.03) {
        const M = 1 - (r * 1.03) / S, mx = g * M, my = w * M;
        for (const m of e < c ? [l] : [l, ...O()]) m.x -= mx, m.y -= my;
      }
    }
    for (const e of d) if (!e.pin) {
      if (e.x < 6) {
        const o = e.x - e.px;
        e.x = 6, e.px = e.x + o * 0.4;
      }
      if (e.x > p - 6) {
        const o = e.x - e.px;
        e.x = p - 6, e.px = e.x + o * 0.4;
      }
      if (e.y < 0 && (e.y = 0), e.y > f - 6) {
        const o = e.y - e.py, l = e.x - e.px;
        e.y = f - 6, e.py = e.y + o * 0.35, e.px = e.x - l * 0.9;
      }
    }
    (!isFinite(x.x) || !isFinite(x.y)) && z();
  }
  function Z() {
    n.setTransform(b, 0, 0, b, 0, 0), n.clearRect(0, 0, p, f);
    // ujung tali selalu digambar masuk ke klip kartu
    const cn = O(), cx = (cn[0].x + cn[1].x + cn[2].x + cn[3].x) / 4, cy = (cn[0].y + cn[1].y + cn[2].y + cn[3].y) / 4;
    const an = Math.atan2(cn[1].y - cn[0].y, cn[1].x - cn[0].x), up = (a / 2) * Math.cos(A * 0.01745) + 12;
    const e = d.slice(0, c), o = () => {
      n.beginPath(), n.moveTo(e[0].x, e[0].y);
      for (let w = 1; w < e.length - 1; w++) {
        const S = (e[w].x + e[w + 1].x) / 2, M = (e[w].y + e[w + 1].y) / 2;
        n.quadraticCurveTo(e[w].x, e[w].y, S, M);
      }
      n.lineTo(e[e.length - 1].x, e[e.length - 1].y);
    };
    e.push({ x: cx + Math.sin(an) * up, y: cy - Math.cos(an) * up });
    n.lineCap = "round", n.lineJoin = "round";
    const l = e[0], m = n.createRadialGradient(l.x, l.y, 2, l.x, l.y, 40);
    m.addColorStop(0, "rgba(212,175,55,0.35)"), m.addColorStop(1, "rgba(212,175,55,0)"), n.fillStyle = m, n.beginPath(), n.arc(l.x, l.y, 40, 0, 7), n.fill(), n.save(), n.translate(5, 9), o(), n.strokeStyle = "rgba(0,0,0,0.35)", n.lineWidth = 17, n.stroke(), n.restore(), o(), n.strokeStyle = "#3a2c08", n.lineWidth = 17, n.stroke(), o(), n.strokeStyle = "#d4af37", n.lineWidth = 13, n.stroke(), o(), n.strokeStyle = "rgba(255,255,255,0.55)", n.lineWidth = 2, n.setLineDash([9, 8]), n.stroke(), n.setLineDash([]), o(), n.strokeStyle = "rgba(6,6,6,0.28)", n.lineWidth = 3, n.translate(0, 0), n.stroke();
    const g = n.createLinearGradient(l.x - 14, l.y - 14, l.x + 14, l.y + 14);
    g.addColorStop(0, "#f4f4f4"), g.addColorStop(0.5, "#a8a8a8"), g.addColorStop(1, "#555555"), n.fillStyle = g, n.beginPath(), n.arc(l.x, l.y, 13, 0, 7), n.fill(), n.fillStyle = "#111111", n.beginPath(), n.arc(l.x, l.y, 4.5, 0, 7), n.fill();
  }
  function _(e) {
    const o = O(), l = (o[0].x + o[1].x + o[2].x + o[3].x) / 4, m = (o[0].y + o[1].y + o[2].y + o[3].y) / 4, g = Math.atan2(o[1].y - o[0].y, o[1].x - o[0].x), w = l - W, S = m - R;
    W = l, R = m;
    const M = Math.max(-42, Math.min(42, w * 2.4)) + Math.sin(e / 900) * 3.5, y = Math.max(-22, Math.min(22, -S * 1.1));
    q += (M - q) * 0.12, A += (y - A) * 0.12, s.style.transform = flat
      ? `translate(${l - v / 2}px, ${m - a / 2}px) rotate(${g}rad) scale(${Math.cos(q * 0.01745)}, ${Math.cos(A * 0.01745)})`
      : `translate3d(${l - v / 2}px, ${m - a / 2}px, 0) rotate(${g}rad) perspective(900px) rotateY(${q}deg) rotateX(${A}deg)`;
    const sx = Math.round((50 + q * 1.6 + g * 90) * 2) / 2;
    sx !== lastSx && (lastSx = sx, foils.forEach((el) => el.style.setProperty("--sx", sx + "%")));
  }
  let _jr = true, lastSx = null;
  const foils = s.querySelectorAll(".id-foil");
  const flat = matchMedia("(hover: none), (pointer: coarse)").matches;
  function J(e) {
    if (!X || document.documentElement.classList.contains("modal-open")) { _jr = false; return; }
    requestAnimationFrame(J);
    N += Math.min(e - D, 50), D = e;
    const o = 1e3 / 120;
    for (; N >= o; ) V(), N -= o;
    Z(), _(e);
  }
  const j = (e) => {
    const o = t.getBoundingClientRect();
    return { x: e.clientX - o.left, y: e.clientY - o.top };
  };
  s.addEventListener("pointerdown", (e) => {
    e.button !== void 0 && e.button > 0 || (L = { ...j(e), t: performance.now(), onLink: !!e.target.closest("a") }, P = j(e));
  }), window.addEventListener("pointermove", (e) => {
    if (L && (P = j(e), !Y && Math.hypot(P.x - L.x, P.y - L.y) > 5 && !L.onLink)) {
      Y = true, s.classList.add("dragging");
      let o = null, l = 1e9;
      for (const m of [x, ...O()]) {
        const g = Math.hypot(m.x - L.x, m.y - L.y);
        g < l && (l = g, o = m);
      }
      $ = { p: o, ox: o.x - L.x, oy: o.y - L.y };
    }
  });
  const U = (e) => {
    if (!L) return;
    const o = Y, l = L.onLink;
    if (Y = false, $ = null, L = null, s.classList.remove("dragging"), !o && !l) {
      const m = performance.now();
      m - F < 350 ? (s.classList.toggle("flipped"), F = 0) : F = m;
    }
  };
  window.addEventListener("pointerup", U), window.addEventListener("pointercancel", U), window.addEventListener("touchend", U), window.addEventListener("touchcancel", U), window.addEventListener("blur", U), new IntersectionObserver((e) => {
    X = e[0].isIntersecting, X && (D = performance.now(), N = 0, _jr || (_jr = true, requestAnimationFrame(J))), X && !H && Q();
  }, { threshold: 0.15 }).observe(t);
  document.addEventListener("fxpause", (ev) => { if (!ev.detail && X && !_jr) { _jr = true; D = performance.now(); N = 0; requestAnimationFrame(J); } });
  let K;
  window.addEventListener("resize", () => {
    clearTimeout(K), K = setTimeout(() => {
      const e = t.clientWidth;
      Math.abs(e - p) > 20 && z();
    }, 200);
  }), z(), requestAnimationFrame(J);
})();
