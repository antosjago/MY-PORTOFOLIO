function openCertModal() {
  document.getElementById("certModal").classList.add("active");
}
function closeCertModal(t) {
  (!t || t.target === document.getElementById("certModal")) && document.getElementById("certModal").classList.remove("active");
}
document.addEventListener("keydown", (t) => {
  t.key === "Escape" && closeCertModal();
});
const roles = ["Digital Marketing & Web Developer", "Frontend & Desktop App Builder", "PUBG Mobile & eSports Competitor"];
let roleIndex = 0, charIndex = roles[0].length, isDeleting = false;
const typedEl = document.getElementById("typedRole");
function typeLoop() {
  const t = roles[roleIndex];
  isDeleting ? (charIndex--, typedEl.textContent = t.substring(0, charIndex)) : (charIndex++, typedEl.textContent = t.substring(0, charIndex));
  let i = isDeleting ? 45 : 85;
  !isDeleting && charIndex === t.length ? (i = 2200, isDeleting = true) : isDeleting && charIndex === 0 && (isDeleting = false, roleIndex = (roleIndex + 1) % roles.length, i = 400), setTimeout(typeLoop, i);
}
setTimeout(typeLoop, 2500), window.addEventListener("scroll", () => {
  const t = window.scrollY, i = document.documentElement.scrollHeight - window.innerHeight, s = i > 0 ? t / i * 100 : 0;
  document.getElementById("scrollProgress").style.width = `${s}%`, document.querySelectorAll(".scroll-move-text").forEach((c, r) => {
    const u = Math.sin(t * 4e-3 + r) * 25;
    c.style.transform = `translateX(${u}px)`;
  });
}), window.addEventListener("click", (t) => {
  const i = ["#38bdf8", "#34d399", "#a855f7", "#ffffff"];
  for (let s = 0; s < 12; s++) {
    const n = document.createElement("div");
    n.className = "click-particle";
    const c = Math.PI * 2 * s / 12, r = 35 + Math.random() * 45;
    n.style.left = `${t.clientX}px`, n.style.top = `${t.clientY}px`, n.style.background = i[s % i.length], n.style.boxShadow = `0 0 8px ${i[s % i.length]}`, n.style.setProperty("--tx", `${Math.cos(c) * r}px`), n.style.setProperty("--ty", `${Math.sin(c) * r}px`), document.body.appendChild(n), setTimeout(() => n.remove(), 700);
  }
});
const coords = { x: -100, y: -100 }, circles = [], numCircles = 15;
for (let t = 0; t < numCircles; t++) {
  const i = document.createElement("div");
  i.className = "cursor-trail", document.body.appendChild(i), circles.push({ x: -100, y: -100, element: i });
}
window.addEventListener("mousemove", (t) => {
  coords.x = t.clientX, coords.y = t.clientY;
});
function animateCursorTrail() {
  let t = coords.x, i = coords.y;
  circles.forEach((s, n) => {
    s.x = t, s.y = i, s.element.style.left = `${t}px`, s.element.style.top = `${i}px`;
    const c = (numCircles - n) / numCircles;
    s.element.style.transform = `translate(-50%, -50%) scale(${c})`;
    const r = circles[n + 1] || circles[0];
    t += (r.x - t) * 0.3, i += (r.y - i) * 0.3;
  }), requestAnimationFrame(animateCursorTrail);
}
animateCursorTrail();
const canvas = document.getElementById("starCanvas"), ctx = canvas.getContext("2d");
let width = canvas.width = window.innerWidth, height = canvas.height = window.innerHeight;
window.addEventListener("resize", () => {
  width = canvas.width = window.innerWidth, height = canvas.height = window.innerHeight;
});
const stars = [], numStars = 95;
for (let t = 0; t < numStars; t++) stars.push({ x: Math.random() * width, y: Math.random() * height, radius: Math.random() * 2 + 0.6, speedX: (Math.random() - 0.5) * 0.45, speedY: (Math.random() - 0.5) * 0.45, alpha: Math.random() * 0.7 + 0.3, pulse: Math.random() * 0.02 + 0.01 });
const shootingStars = [];
function createShootingStar() {
  shootingStars.push({ x: Math.random() * width, y: 0, length: Math.random() * 90 + 45, speed: Math.random() * 11 + 7, angle: Math.PI / 4, opacity: 1 });
}
setInterval(() => {
  Math.random() > 0.25 && createShootingStar();
}, 2200);
function animateStars() {
  ctx.clearRect(0, 0, width, height), stars.forEach((t, i) => {
    t.x += t.speedX, t.y += t.speedY, t.x < 0 && (t.x = width), t.x > width && (t.x = 0), t.y < 0 && (t.y = height), t.y > height && (t.y = 0), t.alpha += t.pulse, (t.alpha > 1 || t.alpha < 0.2) && (t.pulse = -t.pulse), ctx.beginPath(), ctx.arc(t.x, t.y, t.radius, 0, Math.PI * 2), ctx.fillStyle = `rgba(56, 189, 248, ${t.alpha})`, ctx.shadowBlur = 10, ctx.shadowColor = "#38bdf8", ctx.fill();
    const s = t.x - coords.x, n = t.y - coords.y, c = Math.sqrt(s * s + n * n);
    c < 160 && (ctx.beginPath(), ctx.moveTo(t.x, t.y), ctx.lineTo(coords.x, coords.y), ctx.strokeStyle = `rgba(52, 211, 153, ${(1 - c / 160) * 0.45})`, ctx.lineWidth = 1, ctx.stroke());
    for (let r = i + 1; r < stars.length; r++) {
      const u = t.x - stars[r].x, k = t.y - stars[r].y, C = Math.sqrt(u * u + k * k);
      C < 105 && (ctx.beginPath(), ctx.moveTo(t.x, t.y), ctx.lineTo(stars[r].x, stars[r].y), ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - C / 105) * 0.14})`, ctx.lineWidth = 0.7, ctx.stroke());
    }
  }), ctx.shadowBlur = 15, ctx.shadowColor = "#34d399", shootingStars.forEach((t, i) => {
    ctx.beginPath(), ctx.moveTo(t.x, t.y), ctx.lineTo(t.x - t.length * Math.cos(t.angle), t.y - t.length * Math.sin(t.angle)), ctx.strokeStyle = `rgba(52, 211, 153, ${t.opacity})`, ctx.lineWidth = 2, ctx.stroke(), t.x += t.speed * Math.cos(t.angle), t.y += t.speed * Math.sin(t.angle), t.opacity -= 0.015, t.opacity <= 0 && shootingStars.splice(i, 1);
  }), requestAnimationFrame(animateStars);
}
animateStars(), (function() {
  const t = document.getElementById("preloader"), i = document.getElementById("body");
  let s = false;
  const n = () => {
    s || (s = true, t.classList.add("hide"), i.classList.add("loaded"), setTimeout(() => t.remove(), 1e3));
  }, c = () => {
    setTimeout(() => t.classList.add("zoom"), 1100), setTimeout(() => t.classList.add("reveal"), 1750), setTimeout(n, 4400);
  };
  document.readyState === "complete" ? c() : window.addEventListener("load", c), t.addEventListener("click", n);
})();
const sections = document.querySelectorAll(".section"), revealSection = () => {
  sections.forEach((t) => {
    const i = t.getBoundingClientRect().top, s = window.innerHeight * 0.85;
    i < s && t.classList.add("visible");
  });
};
window.addEventListener("scroll", revealSection), document.querySelectorAll(".section").forEach((t) => {
  t.querySelectorAll(".card").forEach((i, s) => i.style.setProperty("--d", s));
}), document.querySelectorAll(".tilt-card").forEach((t) => {
  const i = parseFloat(t.dataset.tilt || 8), s = document.createElement("div");
  s.className = "glare", t.appendChild(s), t.addEventListener("mousemove", (n) => {
    const c = t.getBoundingClientRect(), r = n.clientX - c.left, u = n.clientY - c.top, k = (u - c.height / 2) / (c.height / 2) * -i, C = (r - c.width / 2) / (c.width / 2) * i;
    t.style.transform = `perspective(1000px) rotateX(${k}deg) rotateY(${C}deg) translateY(-6px) scale(1.01)`, t.style.setProperty("--gx", `${r / c.width * 100}%`), t.style.setProperty("--gy", `${u / c.height * 100}%`);
  }), t.addEventListener("mouseleave", () => {
    t.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)";
  });
}), (function() {
  const t = document.getElementById("heroStage");
  if (!t) return;
  let i = 0, s = 0, n = 0, c = 0;
  window.addEventListener("mousemove", (r) => {
    i = (r.clientY / window.innerHeight - 0.5) * -14, s = (r.clientX / window.innerWidth - 0.5) * 20;
    const u = t.getBoundingClientRect(), k = (r.clientX - u.left) / u.width * 100, C = (r.clientY - u.top) / u.height * 100;
    t.querySelectorAll(".pcard").forEach((h) => {
      h.style.setProperty("--gx", `${Math.max(0, Math.min(100, k))}%`), h.style.setProperty("--gy", `${Math.max(0, Math.min(100, C))}%`);
    });
  }), (function r() {
    n += (i - n) * 0.08, c += (s - c) * 0.08, t.style.transform = `rotateX(${n}deg) rotateY(${c}deg)`, requestAnimationFrame(r);
  })();
})(), (function() {
  const t = document.querySelector("nav");
  window.addEventListener("scroll", () => t.classList.toggle("scrolled", window.scrollY > 30));
  const i = [...document.querySelectorAll(".nav-menu a")], s = new IntersectionObserver((n) => {
    n.forEach((c) => {
      c.isIntersecting && i.forEach((r) => r.classList.toggle("active", r.getAttribute("href") === "#" + c.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("section[id]").forEach((n) => s.observe(n));
})(), (function() {
  const t = document.getElementById("lanyardStage"), i = document.getElementById("lanyardCanvas"), s = document.getElementById("idCard");
  if (!t || !i || !s) return;
  const n = i.getContext("2d"), c = 7, r = 34, u = 26, k = 0.5, C = 0.992, h = 14;
  let p = 0, f = 0, b = 1, v = 240, a = 370, d = [], E = [], x = null, P = { x: 0, y: 0 }, L = null, $ = null, Y = false, q = 0, A = 0, W = 0, R = 0, X = false, H = false, F = 0, D = performance.now(), N = 0;
  const I = (e, o, l) => ({ x: e, y: o, px: e, py: o, pin: !!l }), G = (e, o) => E.push([e, o, Math.hypot(e.x - o.x, e.y - o.y)]);
  function z() {
    p = t.clientWidth, f = t.clientHeight, b = Math.min(window.devicePixelRatio || 1, 2), v = s.offsetWidth, a = s.offsetHeight, i.width = p * b, i.height = f * b, d = [], E = [];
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
    const e = d.slice(0, c + 1), o = () => {
      n.beginPath(), n.moveTo(e[0].x, e[0].y);
      for (let w = 1; w < e.length - 1; w++) {
        const S = (e[w].x + e[w + 1].x) / 2, M = (e[w].y + e[w + 1].y) / 2;
        n.quadraticCurveTo(e[w].x, e[w].y, S, M);
      }
      n.lineTo(e[e.length - 1].x, e[e.length - 1].y);
    };
    n.lineCap = "round", n.lineJoin = "round";
    const l = e[0], m = n.createRadialGradient(l.x, l.y, 2, l.x, l.y, 40);
    m.addColorStop(0, "rgba(56,189,248,0.35)"), m.addColorStop(1, "rgba(56,189,248,0)"), n.fillStyle = m, n.beginPath(), n.arc(l.x, l.y, 40, 0, 7), n.fill(), n.save(), n.translate(5, 9), o(), n.strokeStyle = "rgba(0,0,0,0.35)", n.lineWidth = 17, n.stroke(), n.restore(), o(), n.strokeStyle = "#0c4a63", n.lineWidth = 17, n.stroke(), o(), n.strokeStyle = "#0ea5c6", n.lineWidth = 13, n.stroke(), o(), n.strokeStyle = "rgba(255,255,255,0.55)", n.lineWidth = 2, n.setLineDash([9, 8]), n.stroke(), n.setLineDash([]), o(), n.strokeStyle = "rgba(7,9,14,0.28)", n.lineWidth = 3, n.translate(0, 0), n.stroke();
    const g = n.createLinearGradient(l.x - 14, l.y - 14, l.x + 14, l.y + 14);
    g.addColorStop(0, "#f3f4f6"), g.addColorStop(0.5, "#9ca3af"), g.addColorStop(1, "#4b5563"), n.fillStyle = g, n.beginPath(), n.arc(l.x, l.y, 13, 0, 7), n.fill(), n.fillStyle = "#111827", n.beginPath(), n.arc(l.x, l.y, 4.5, 0, 7), n.fill();
  }
  function _(e) {
    const o = O(), l = (o[0].x + o[1].x + o[2].x + o[3].x) / 4, m = (o[0].y + o[1].y + o[2].y + o[3].y) / 4, g = Math.atan2(o[1].y - o[0].y, o[1].x - o[0].x), w = l - W, S = m - R;
    W = l, R = m;
    const M = Math.max(-42, Math.min(42, w * 2.4)) + Math.sin(e / 900) * 3.5, y = Math.max(-22, Math.min(22, -S * 1.1));
    q += (M - q) * 0.12, A += (y - A) * 0.12, s.style.transform = `translate3d(${l - v / 2}px, ${m - a / 2}px, 0) rotate(${g}rad) perspective(900px) rotateY(${q}deg) rotateX(${A}deg)`, s.style.setProperty("--sx", `${50 + q * 1.6 + g * 90}%`);
  }
  function J(e) {
    if (requestAnimationFrame(J), !X) {
      D = e;
      return;
    }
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
  window.addEventListener("pointerup", U), window.addEventListener("pointercancel", U), new IntersectionObserver((e) => {
    X = e[0].isIntersecting, X && !H && Q();
  }, { threshold: 0.15 }).observe(t);
  let K;
  window.addEventListener("resize", () => {
    clearTimeout(K), K = setTimeout(() => {
      const e = t.clientWidth;
      Math.abs(e - p) > 20 && z();
    }, 200);
  }), z(), requestAnimationFrame(J);
})(), (function() {
  if (!window.matchMedia("(max-width: 768px)").matches) {
    const p = [{ s: 64, x: "7%", y: "60%", c: "56,189,248", d: 26, k: 0.05, t: "cube" }, { s: 44, x: "91%", y: "16%", c: "52,211,153", d: 20, k: -0.06, t: "cube" }, { s: 92, x: "93%", y: "70%", c: "168,85,247", d: 34, k: 0.035, t: "cube" }, { s: 34, x: "3%", y: "20%", c: "168,85,247", d: 18, k: -0.04, t: "cube" }, { s: 150, x: "2%", y: "40%", c: "56,189,248", d: 0, k: 0.025, t: "ring" }].map((a) => {
      const d = document.createElement("div");
      if (d.className = "cube-scene", d.style.cssText = `left:${a.x};top:${a.y};width:${a.s}px;height:${a.s}px;--c:${a.c}`, a.t === "cube") {
        const E = document.createElement("div");
        E.className = "cube", E.style.cssText = `width:${a.s}px;height:${a.s}px;--h:${a.s / 2}px;animation-duration:${a.d}s`;
        for (let x = 0; x < 6; x++) E.appendChild(document.createElement("i"));
        d.appendChild(E);
      } else {
        const E = document.createElement("div");
        E.className = "ring3d", d.appendChild(E);
      }
      return document.body.appendChild(d), { w: d, sp: a };
    });
    let f = 0, b = 0, v = 0;
    window.addEventListener("mousemove", (a) => {
      f = a.clientX / window.innerWidth - 0.5, b = a.clientY / window.innerHeight - 0.5;
    }), window.addEventListener("scroll", () => {
      v = window.scrollY;
    }, { passive: true }), (function a() {
      p.forEach((d, E) => {
        const x = Math.sin(v / 450 + E * 1.7) * 80;
        d.w.style.transform = `translate3d(${f * d.sp.k * 700}px, ${x + b * d.sp.k * 700}px, 0)`;
      }), requestAnimationFrame(a);
    })();
  }
  const t = document.getElementById("spotlight");
  let i = window.innerWidth / 2, s = window.innerHeight / 2, n = i, c = s;
  window.addEventListener("mousemove", (h) => {
    n = h.clientX, c = h.clientY;
  }), (function h() {
    i += (n - i) * 0.1, s += (c - s) * 0.1, t.style.setProperty("--mx", i + "px"), t.style.setProperty("--my", s + "px"), requestAnimationFrame(h);
  })(), document.querySelectorAll(".btn-gacor, .btn-instagram").forEach((h) => {
    h.addEventListener("mousemove", (p) => {
      const f = h.getBoundingClientRect(), b = (p.clientX - (f.left + f.width / 2)) * 0.28, v = (p.clientY - (f.top + f.height / 2)) * 0.4;
      h.style.transform = `translate(${b}px, ${v - 4}px) scale(1.04)`;
    }), h.addEventListener("mouseleave", () => {
      h.style.transform = "";
    });
  });
  const r = () => document.querySelectorAll("[data-to]").forEach((h) => {
    const p = +h.dataset.to, f = performance.now(), b = 1500;
    (function v(a) {
      const d = Math.min((a - f) / b, 1);
      h.textContent = Math.round(p * (1 - Math.pow(1 - d, 3))), d < 1 && requestAnimationFrame(v);
    })(f);
  }), u = document.body;
  u.classList.contains("loaded") ? r() : new MutationObserver((h, p) => {
    u.classList.contains("loaded") && (setTimeout(r, 700), p.disconnect());
  }).observe(u, { attributes: true, attributeFilter: ["class"] });
  const k = document.getElementById("toTop"), C = document.getElementById("toTopRing");
  window.addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - window.innerHeight, p = h > 0 ? window.scrollY / h : 0;
    C.style.strokeDashoffset = 131.95 * (1 - p), k.classList.toggle("show", window.scrollY > 500);
  }, { passive: true }), k.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
})();
