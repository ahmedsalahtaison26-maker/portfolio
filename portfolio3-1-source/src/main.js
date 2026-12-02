import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile, projects, steps, services, skills } from "./content.js";
gsap.registerPlugin(ScrollTrigger);

const $ = (s) => document.querySelector(s);
const still = location.search.includes("still");
if (still) document.body.classList.add("still");
document.documentElement.classList.add("js");
$("#year").textContent = new Date().getFullYear();

// ---------- content ----------
$("#socials").innerHTML = profile.links.map((l) => `<a class="btn ghost" style="padding:9px 18px" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join("");
$("#links").innerHTML = profile.links.map((l, i) => `<a class="btn ${i ? "ghost" : ""}" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join("");
$("#projects").innerHTML = projects.map((p, i) => `
 <article class="card rv ${p.soon ? "soon" : ""}" data-i="${i}">
  ${p.image ? `<img src="${p.image}" alt="${p.title}"/>` : ""}
  <span class="num">${String(i + 1).padStart(2, "0")}</span>
  <span class="tag">${p.tag}${p.year ? " · " + p.year : ""}</span>
  <h3>${p.title}</h3><p>${p.summary}</p>${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
 </article>`).join("");
$("#steps").innerHTML = steps.map(([n, t, d]) => `<div class="play rv"><i>${n}</i><h4>${t}</h4><p>${d}</p></div>`).join("");

$("#services").innerHTML = services.map(([t, d]) => `<div class="svc rv"><h5>${t}</h5><p>${d}</p></div>`).join("");
$("#skills").innerHTML = skills.map(([k, n]) => `<div class="sk rv"><i>${k}</i><span>${n}</span></div>`).join("");
document.querySelectorAll(".sk").forEach((el) => el.addEventListener("pointermove", (e) => { const r = el.getBoundingClientRect(); el.style.transform = `perspective(500px) rotateX(${-((e.clientY - r.top) / r.height - 0.5) * 14}deg) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 14}deg) translateY(-4px)`; }));
document.querySelectorAll(".sk").forEach((el) => el.addEventListener("pointerleave", () => (el.style.transform = "")));
// ---------- RTL demo ----------
const T = {
  en: { dir: "ltr", hello: "Welcome back", search: "Search products", offer: "Weekend offers", sub: "Up to 30% off", r1: "Fresh produce", r1s: "12 items", r2: "Bakery", r2s: "8 items", btn: "Switch to Arabic ⇄" },
  ar: { dir: "rtl", hello: "مرحباً بعودتك", search: "ابحث عن المنتجات", offer: "عروض نهاية الأسبوع", sub: "خصم حتى ٣٠٪", r1: "خضروات طازجة", r1s: "١٢ منتج", r2: "المخبوزات", r2s: "٨ منتجات", btn: "التبديل إلى الإنجليزية ⇄" },
};
let lang = "en";
$("#flip").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en"; const t = T[lang], ui = $("#phone-ui");
  gsap.to(ui, { rotationY: 90, duration: 0.25, ease: "power2.in", onComplete: () => {
    ui.setAttribute("dir", t.dir);
    ["hello", "search", "offer", "sub", "r1", "r1s", "r2", "r2s"].forEach((k) => ($("#pu-" + k).textContent = t[k]));
    $("#flip").textContent = t.btn;
    gsap.fromTo(ui, { rotationY: -90 }, { rotationY: 0, duration: 0.35, ease: "power2.out" });
  } });
});
// ---------- modal ----------
document.querySelectorAll(".card").forEach((c) => {
  c.addEventListener("pointermove", (e) => {
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    c.style.setProperty("--mx", x * 100 + "%"); c.style.setProperty("--my", y * 100 + "%");
    c.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 9}deg) translateY(-4px)`;
  });
  c.addEventListener("pointerleave", () => (c.style.transform = ""));
  c.addEventListener("click", () => {
    const p = projects[c.dataset.i]; if (p.soon) return;
    $("#modal-body").innerHTML = `<span class="tag" style="color:var(--or);font-size:.7rem;letter-spacing:.14em;text-transform:uppercase">${p.tag}</span><h3>${p.title}</h3><p>${p.details || p.summary}</p>${p.challenge ? `<p><b>Challenge.</b> ${p.challenge}</p>` : ""}${p.research ? `<ul class="list">${p.research.map((r) => `<li>${r}</li>`).join("")}</ul>` : ""}${p.results ? `<div class="res">${p.results.map((r) => `<span><b>${r.stat}</b> ${r.label}</span>`).join("")}</div>` : ""}${p.link ? `<a class="btn" href="${p.link}" target="_blank" rel="noopener">View case study</a>` : ""}`;
    $("#modal").hidden = false;
  });
});
$("#close").onclick = () => ($("#modal").hidden = true);
$("#modal").addEventListener("click", (e) => e.target.id === "modal" && ($("#modal").hidden = true));
addEventListener("keydown", (e) => e.key === "Escape" && ($("#modal").hidden = true));

// ---------- cursor ----------
const cur = $("#cursor");
addEventListener("pointermove", (e) => { cur.style.left = e.clientX + "px"; cur.style.top = e.clientY + "px"; });
document.querySelectorAll("a,.card,button").forEach((el) => { el.addEventListener("pointerenter", () => cur.classList.add("big")); el.addEventListener("pointerleave", () => cur.classList.remove("big")); });

// ---------- typing roles ----------
(function typer() {
  const el = $("#typed"); let r = 0, i = 0, del = false;
  const tick = () => {
    const w = profile.roles[r];
    el.textContent = w.slice(0, i);
    if (!del && i === w.length) { del = true; return setTimeout(tick, 1400); }
    if (del && i === 0) { del = false; r = (r + 1) % profile.roles.length; }
    i += del ? -1 : 1; setTimeout(tick, del ? 35 : 75);
  }; tick();
})();

// ---------- 3D: the layered phone ----------
const canvas = $("#bg");
const state = { x: 0, y: 0, z: 0, s: 1, e: 0, ry: -0.45 };
let renderer; try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch { renderer = null; }
if (renderer) {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100); camera.position.set(0, 0, 10);
  const W = 512, H = 1024;
  const mk = () => { const c = document.createElement("canvas"); c.width = W; c.height = H; return [c, c.getContext("2d")]; };
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  // UI blocks shared by all three layers
  const blocks = [
    ["bar", 36, 56, 440, 20, 10], ["search", 36, 110, 440, 64, 20], ["hero", 36, 204, 440, 250, 34],
    ["c1", 36, 484, 212, 150, 26], ["c2", 264, 484, 212, 150, 26],
    ["r1", 36, 664, 440, 86, 22], ["r2", 36, 770, 440, 86, 22], ["tab", 36, 900, 440, 84, 42],
  ];
  // layer 0: base screen
  const [c0, g0] = mk(); g0.fillStyle = "#fbfaf7"; g0.fillRect(0, 0, W, H);
  // layer 1: wireframe
  const [c1, g1] = mk(); g1.strokeStyle = "#1e3fff"; g1.lineWidth = 3; g1.setLineDash([10, 8]);
  blocks.forEach((b) => { rr(g1, b[1], b[2], b[3], b[4], b[5]); g1.stroke(); });
  g1.beginPath(); g1.moveTo(36, 204); g1.lineTo(476, 454); g1.moveTo(476, 204); g1.lineTo(36, 454); g1.stroke();
  // layer 2: colour
  const [c2, g2] = mk();
  const grad = g2.createLinearGradient(36, 204, 476, 454); grad.addColorStop(0, "#5b74ff"); grad.addColorStop(1, "#1e3fff");
  const fills = { bar: "#e4e3dc", search: "#ecebe5", hero: grad, c1: "#e3e8ff", c2: "#cdd6ff", r1: "#ffffff", r2: "#ffffff", tab: "#ffffff" };
  blocks.forEach((b) => { g2.fillStyle = fills[b[0]]; g2.shadowColor = "rgba(20,20,15,.15)"; g2.shadowBlur = b[0] === "hero" ? 0 : 14; rr(g2, b[1], b[2], b[3], b[4], b[5]); g2.fill(); });
  g2.shadowBlur = 0;
  // layer 3: type + icons
  const [c3, g3] = mk(); g3.fillStyle = "#14140f"; g3.font = "700 34px 'Inter',sans-serif"; g3.fillText("Welcome back", 36, 44);
  g3.font = "500 24px sans-serif"; g3.fillStyle = "#6b6a62"; g3.fillText("Search products", 70, 150);
  g3.fillStyle = "#fff"; g3.font = "800 44px sans-serif"; g3.fillText("Weekend", 66, 360); g3.fillText("offers", 66, 410);
  g3.font = "500 22px sans-serif"; g3.fillText("Up to 30% off", 66, 330 - 70 + 40);
  g3.fillStyle = "#14140f"; g3.font = "700 24px sans-serif"; g3.fillText("Fresh produce", 130, 716); g3.fillText("Bakery", 130, 822);
  g3.fillStyle = "#6b6a62"; g3.font = "500 19px sans-serif"; g3.fillText("12 items", 130, 744); g3.fillText("8 items", 130, 850);
  g3.fillStyle = "#1e3fff"; [[84, 706], [84, 812]].forEach(([x, y]) => { g3.beginPath(); g3.arc(x, y + 1, 22, 0, 7); g3.fill(); });
  g3.fillStyle = "#cfcec6"; [112, 212, 312].forEach((x, i) => { g3.beginPath(); g3.arc(x + 20, 942, 14, 0, 7); g3.fillStyle = i ? "#cfcec6" : "#1e3fff"; g3.fill(); }); g3.beginPath(); g3.arc(432, 942, 14, 0, 7); g3.fillStyle = "#cfcec6"; g3.fill();
  const T3 = (c) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const PW = 1.5, PH = PW * 2;
  const phone = new THREE.Group(); scene.add(phone);
  // body
  const shape = new THREE.Shape(); const bw = 1.7, bh = 3.5, br = 0.34;
  shape.moveTo(-bw / 2 + br, -bh / 2); shape.lineTo(bw / 2 - br, -bh / 2); shape.quadraticCurveTo(bw / 2, -bh / 2, bw / 2, -bh / 2 + br);
  shape.lineTo(bw / 2, bh / 2 - br); shape.quadraticCurveTo(bw / 2, bh / 2, bw / 2 - br, bh / 2); shape.lineTo(-bw / 2 + br, bh / 2);
  shape.quadraticCurveTo(-bw / 2, bh / 2, -bw / 2, bh / 2 - br); shape.lineTo(-bw / 2, -bh / 2 + br); shape.quadraticCurveTo(-bw / 2, -bh / 2, -bw / 2 + br, -bh / 2);
  const bodyGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.14, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 6 });
  bodyGeo.translate(0, 0, -0.07);
  const body = new THREE.Mesh(bodyGeo, new THREE.MeshStandardMaterial({ color: 0x1a1a17, metalness: 0.6, roughness: 0.3 })); phone.add(body);
  const mkPlane = (tex, z, op = 1) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: op, toneMapped: false, depthWrite: false })); p.position.z = z; phone.add(p); return p; };
  const L0 = mkPlane(T3(c0), 0.115), L1 = mkPlane(T3(c2), 0.12), L2 = mkPlane(T3(c1), 0.125), L3 = mkPlane(T3(c3), 0.13);
  const layers = [L0, L1, L2, L3]; const baseZ = [0.115, 0.12, 0.125, 0.13];
  // soft orange discs behind for depth
  const disc = new THREE.Mesh(new THREE.CircleGeometry(2.6, 64), new THREE.MeshBasicMaterial({ color: 0x8fa0ff, transparent: true, opacity: 0.18 })); disc.position.z = -1.2; phone.add(disc);
  const ring = new THREE.Mesh(new THREE.RingGeometry(2.9, 2.93, 128), new THREE.MeshBasicMaterial({ color: 0x1e3fff, transparent: true, opacity: 0.35 })); ring.position.z = -1.2; phone.add(ring);

  const N = 600, pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) pos.set([(Math.random() - 0.5) * 30, (Math.random() - 0.5) * 18, -Math.random() * 14], i * 3);
  const pg = new THREE.BufferGeometry(); pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const dust = new THREE.Points(pg, new THREE.PointsMaterial({ size: 0.045, color: 0x7e92ff, transparent: true, opacity: 0.85 })); scene.add(dust);
  scene.add(new THREE.AmbientLight(0xffffff, 1.2));
  const key = new THREE.DirectionalLight(0xfff0e0, 2); key.position.set(3, 5, 6); scene.add(key);

  let mx = 0, my = 0;
  addEventListener("pointermove", (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; });
  const resize = () => { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); };
  addEventListener("resize", resize);

  const wide = () => innerWidth > 820;
  // [x, y, z, scale, explode 0..1, yaw]
  const stops = () => wide()
    ? { home: [3.3, 0, 0, 1, 0.25, -0.5], layers: [3.6, 0, 0, 1.05, 1, -0.7], mirror: [-6.2, 2.6, -4, 0.45, 0, 0.3], work: [5.4, 2.4, -4, 0.45, 0, 0.3], process: [7.2, -4.2, -5, 0.4, 0.6, -0.4], contact: [0, 3.2, -2, 0.5, 0.2, 0] }
    : { home: [0, 2.5, -1, 0.6, 0.3, -0.4], layers: [0, 3.2, -2, 0.55, 1, -0.5], mirror: [2.6, 4.8, -4, 0.3, 0, 0], work: [2.6, 4.8, -4, 0.3, 0, 0], process: [2.6, 4.8, -4, 0.3, 0, 0], contact: [0, 3.6, -2, 0.45, 0.2, 0] };
  let tl;
  const build = () => {
    if (tl) { tl.scrollTrigger && tl.scrollTrigger.kill(); tl.kill(); }
    const s = stops(); const h = s.home; Object.assign(state, { x: h[0], y: h[1], z: h[2], s: h[3], e: h[4], ry: h[5] });
    tl = gsap.timeline({ scrollTrigger: { trigger: "main", start: "top top", end: "bottom bottom", scrub: 1 } });
    ["layers", "mirror", "work", "process", "contact"].forEach((k, i) => { const v = s[k]; tl.to(state, { x: v[0], y: v[1], z: v[2], s: v[3], e: v[4], ry: v[5], duration: 1, ease: "power2.inOut" }, i); });
  };
  build(); addEventListener("resize", () => { build(); ScrollTrigger.refresh(); });

  const clock = new THREE.Clock(); resize();
  (function loop() {
    const t = clock.getElapsedTime();
    phone.position.set(state.x + mx * 0.5, state.y + Math.sin(t * 1.2) * 0.12, state.z);
    phone.scale.setScalar(state.s);
    phone.rotation.y = state.ry + mx * 0.5 + Math.sin(t * 0.5) * 0.08; phone.rotation.x = -my * 0.3 + 0.05;
    layers.forEach((l, i) => { l.position.z = baseZ[i] + state.e * i * 0.55; l.position.x = state.e * i * 0.05; l.position.y = -state.e * i * 0.04; });
    L2.material.opacity = 0.9; L1.material.opacity = 1;
    ring.rotation.z = t * 0.2; dust.rotation.y = t * 0.02; dust.position.y = (t * 0.12) % 2 - 1;
    renderer.render(scene, camera); requestAnimationFrame(loop);
  })();
}

// ---------- scroll reveals + counters ----------
function start() {
  document.body.classList.remove("lock");
  if (still) { document.querySelectorAll(".stats b[data-n]").forEach((b) => (b.textContent = (b.dataset.pre || "") + b.dataset.n)); return; }
  gsap.from(".hero-text > *", { y: 50, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out" });
  gsap.from(".nav", { y: -60, opacity: 0, duration: 0.9, ease: "power3.out" });
  document.querySelectorAll(".rv").forEach((el) => gsap.to(el, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } }));
  gsap.utils.toArray(".kicker,.huge,.big,.body").forEach((el) => gsap.from(el, { y: 50, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } }));
  document.querySelectorAll(".stats b[data-n]").forEach((b) => {
    const n = +b.dataset.n, pre = b.dataset.pre || ""; const o = { v: 0 };
    gsap.to(o, { v: n, duration: 1.6, ease: "power2.out", onUpdate: () => (b.textContent = pre + Math.round(o.v)), scrollTrigger: { trigger: b, start: "top 90%" } });
  });
  setTimeout(() => ScrollTrigger.refresh(), 300);
}
document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => { const t = document.querySelector(a.getAttribute("href")); if (t) { e.preventDefault(); window.scrollTo({ top: t.offsetTop - (t.id === "home" ? 0 : 40), behavior: "smooth" }); } }));

// ---------- intro ----------
if (still) { $("#intro").remove(); start(); }
else {
  document.body.classList.add("lock");
  const words = ["Wireframe", "Layout", "Colour", "Motion", "Ready"]; const o = { v: 0 };
  gsap.to(o, { v: 100, duration: 2.2, ease: "power2.inOut", onUpdate: () => {
    $("#intro-num").textContent = String(Math.round(o.v)).padStart(2, "0");
    $("#intro-fill").style.width = o.v + "%";
    $("#intro-sub").textContent = words[Math.min(4, Math.floor(o.v / 22))];
  }, onComplete: () => gsap.to("#intro", { yPercent: -100, duration: 0.9, ease: "power4.inOut", delay: 0.2, onComplete: () => { $("#intro").remove(); start(); } }) });
}
