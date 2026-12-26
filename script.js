// =====================================================================
// CONTENT — replace with your real projects / posts. See README.md.
// =====================================================================
const POSTS = [
  { title: "Instagram Reel — December 15, 2026", tag: "Video", desc: "Watch the original reel on Instagram.", alt: "Instagram Reel posted December 15, 2026", img: "assets/instagram/reel-2026-12-15.jpg", url: "https://www.instagram.com/by_marymz/reel/Dg-t8R0slSe/" },
  { title: "Instagram Reel — March 4, 2026", tag: "Video", desc: "Watch the original reel on Instagram.", alt: "Instagram Reel posted March 4, 2026", img: "assets/instagram/reel-DVeF_TwDCqf.jpg", url: "https://www.instagram.com/by_marymz/reel/DVeF_TwDCqf/" },
  { title: "Instagram Reel — August 5, 2026", tag: "Video", desc: "Watch the original reel on Instagram.", alt: "Instagram Reel posted August 5, 2026", img: "assets/instagram/reel-DbqOGMYs4Ze.jpg", url: "https://www.instagram.com/by_marymz/reel/DbqOGMYs4Ze/" },
  { title: "Instagram Reel — December 23, 2026", tag: "Video", desc: "Watch the original reel on Instagram.", alt: "Instagram Reel posted December 23, 2026", img: "assets/instagram/reel-2026-12-23.jpg", url: "https://www.instagram.com/by_marymz/reel/DhUtlluM6TA/" },
  { title: "Instagram Reel — December 16, 2026", tag: "Video", desc: "Watch the original reel on Instagram.", alt: "Instagram Reel posted December 16, 2026", img: "assets/instagram/reel-2026-12-16.jpg", url: "https://www.instagram.com/by_marymz/reel/DhAy1CSPNnF/" },
  { title: "Instagram Reel — December 13, 2026", tag: "Video", desc: "Watch the original reel on Instagram.", alt: "Instagram Reel posted December 13, 2026", img: "assets/instagram/reel-2026-12-13.jpg", url: "https://www.instagram.com/by_marymz/reel/Dg55w0nshIs/" },
  { title: "Instagram Reel — December 8, 2026", tag: "Video", desc: "Watch the original reel on Instagram.", alt: "Instagram Reel posted December 8, 2026", img: "assets/instagram/reel-2026-12-08.jpg", url: "https://www.instagram.com/by_marymz/reel/DgsqCj4umz9/" },
  { title: "Instagram Reel — December 4, 2026", tag: "Video", desc: "Watch the original reel on Instagram.", alt: "Instagram Reel posted December 4, 2026", img: "assets/instagram/reel-2026-12-04.jpg", url: "https://www.instagram.com/by_marymz/reel/DgiUsuousUX/" },
  { title: "Instagram Reel — December 2, 2026", tag: "Video", desc: "Watch the original reel on Instagram.", alt: "Instagram Reel posted December 2, 2026", img: "assets/instagram/reel-2026-12-02-01.jpg", url: "https://www.instagram.com/by_marymz/reel/DgdEh7JulnQ/" },
  { title: "Instagram Reel — December 2, 2026", tag: "Video", desc: "Watch the original reel on Instagram.", alt: "Instagram Reel posted December 2, 2026", img: "assets/instagram/reel-2026-12-02-02.jpg", url: "https://www.instagram.com/by_marymz/reel/DgcXKlFsZvB/" },
];

const WORK = POSTS;

const TOOLKIT = [
  { label: "Design", clips: ["Photoshop", "Illustrator", "InDesign", "Figma"] },
  { label: "Motion", clips: ["Premiere Pro", "After Effects", "DaVinci Resolve"] },
  { label: "Social", clips: ["CapCut", "Canva", "Lightroom"] },
];

const FEED = POSTS.slice(0, 6);

// =====================================================================
// RENDER
// =====================================================================
const filmstripTrack = document.getElementById("filmstripTrack");
WORK.forEach((item, i) => {
  const card = document.createElement("article");
  card.className = "clip-card";
  card.dataset.index = i;
  card.innerHTML = `
    <div class="clip-frame">
      <span class="clip-number">${String(i + 1).padStart(2, "0")}</span>
      <span class="clip-tag ${item.tag === "Video" ? "is-video" : ""}">${item.tag}</span>
      <img src="${item.img}" alt="${item.title}" loading="lazy">
    </div>
    <div class="clip-info">
      <h3>${item.title}</h3>
      <p>${item.desc}</p>
    </div>`;
  filmstripTrack.appendChild(card);
});

const toolkitTracks = document.getElementById("toolkitTracks");
TOOLKIT.forEach((row) => {
  const el = document.createElement("div");
  el.className = "toolkit-row";
  el.innerHTML = `
    <div class="toolkit-label">${row.label}</div>
    <div class="toolkit-clips">
      ${row.clips.map((c) => `<span class="toolkit-clip">${c}</span>`).join("")}
    </div>`;
  toolkitTracks.appendChild(el);
});

const feedGrid = document.getElementById("feedGrid");
FEED.forEach((item) => {
  const el = document.createElement("a");
  el.className = "feed-item";
  el.href = item.url;
  el.target = "_blank";
  el.rel = "noopener";
  el.innerHTML = `<img src="${item.img}" alt="${item.alt}" loading="lazy"><span class="feed-icon">⤢</span>`;
  feedGrid.appendChild(el);
});

// =====================================================================
// NAV — hide on scroll down, show on scroll up
// =====================================================================
const nav = document.querySelector(".site-nav");
let lastY = window.scrollY;
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  nav.classList.toggle("is-scrolled", y > 40);
  if (y > lastY && y > 160) nav.classList.add("is-hidden");
  else nav.classList.remove("is-hidden");
  lastY = y;
}, { passive: true });

// =====================================================================
// HERO — one orchestrated load sequence (mask reveal + scrubber sweep)
// =====================================================================
const hero = document.querySelector(".hero");
const scrubberFill = document.getElementById("scrubberFill");
const scrubberHead = document.getElementById("scrubberHead");

requestAnimationFrame(() => {
  hero.classList.add("is-ready");
  let pct = 0;
  const duration = 1400;
  const start = performance.now();
  function tick(now) {
    const t = Math.min(1, (now - start) / duration);
    pct = t * 38; // settles at 38%, as if mid-scrub
    scrubberFill.style.width = pct + "%";
    scrubberHead.style.left = pct + "%";
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
});

// scrubber continues to creep forward gently as the visitor reads, then loops
let scrubPct = 38;
let scrubDir = 1;
setInterval(() => {
  if (document.hidden) return;
  scrubPct += scrubDir * 0.15;
  if (scrubPct > 92) scrubDir = -1;
  if (scrubPct < 20) scrubDir = 1;
  scrubberFill.style.width = scrubPct + "%";
  scrubberHead.style.left = scrubPct + "%";
}, 60);

// =====================================================================
// AMBIENT TIMECODE — reflects scroll position through the page
// =====================================================================
const timecodeEl = document.getElementById("timecode");
function fmt(n) { return String(n).padStart(2, "0"); }
function updateTimecode() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? window.scrollY / max : 0;
  const totalFrames = Math.floor(pct * 24 * 60 * 6); // arbitrary cinematic mapping
  const frames = totalFrames % 24;
  const secs = Math.floor(totalFrames / 24) % 60;
  const mins = Math.floor(totalFrames / (24 * 60)) % 60;
  const hrs = Math.floor(totalFrames / (24 * 60 * 60));
  timecodeEl.textContent = `${fmt(hrs)}:${fmt(mins)}:${fmt(secs)}:${fmt(frames)}`;
}
window.addEventListener("scroll", updateTimecode, { passive: true });
updateTimecode();

// =====================================================================
// SCROLL REVEAL — single consistent "timeline wipe" treatment
// =====================================================================
const revealEls = document.querySelectorAll("[data-reveal]");
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });
revealEls.forEach((el) => io.observe(el));

// =====================================================================
// FILMSTRIP — drag-to-scroll + buttons + progress bar
// =====================================================================
const filmstrip = document.getElementById("filmstrip");
const fsPrev = document.getElementById("fsPrev");
const fsNext = document.getElementById("fsNext");
const fsProgressFill = document.getElementById("fsProgressFill");

function updateFsProgress() {
  const max = filmstrip.scrollWidth - filmstrip.clientWidth;
  const pct = max > 0 ? (filmstrip.scrollLeft / max) * 100 : 0;
  fsProgressFill.style.width = Math.max(6, pct) + "%";
}
filmstrip.addEventListener("scroll", updateFsProgress, { passive: true });
updateFsProgress();

function scrollByCard(dir) {
  const card = filmstrip.querySelector(".clip-card");
  const amount = card ? card.getBoundingClientRect().width + 22 : 320;
  filmstrip.scrollBy({ left: dir * amount, behavior: "smooth" });
}
fsPrev.addEventListener("click", () => scrollByCard(-1));
fsNext.addEventListener("click", () => scrollByCard(1));

// pointer drag-to-scroll
let isDown = false, didDrag = false, startX = 0, startScroll = 0;
filmstrip.addEventListener("pointerdown", (e) => {
  isDown = true;
  didDrag = false;
  startX = e.clientX;
  startScroll = filmstrip.scrollLeft;
});
window.addEventListener("pointermove", (e) => {
  if (!isDown) return;
  const delta = e.clientX - startX;
  if (Math.abs(delta) > 5) didDrag = true;
  filmstrip.scrollLeft = startScroll - delta;
});
window.addEventListener("pointerup", () => { isDown = false; });
window.addEventListener("pointercancel", () => { isDown = false; });

// =====================================================================
// LIGHTBOX
// =====================================================================
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxDesc = document.getElementById("lightboxDesc");
const lightboxIndex = document.getElementById("lightboxIndex");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxLink = document.getElementById("lightboxLink");

function openLightbox(i) {
  const item = WORK[i];
  lightboxImg.src = item.img;
  lightboxImg.alt = item.title;
  lightboxTitle.textContent = item.title;
  lightboxDesc.textContent = item.desc;
  lightboxIndex.textContent = `${String(i + 1).padStart(2, "0")} / ${String(WORK.length).padStart(2, "0")} — ${item.tag.toUpperCase()}`;
  lightboxLink.href = item.url;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
filmstripTrack.addEventListener("click", (e) => {
  if (didDrag) {
    didDrag = false;
    return;
  }
  const card = e.target.closest(".clip-card");
  if (!card) return;
  openLightbox(Number(card.dataset.index));
});
lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
window.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

// =====================================================================
// MISC
// =====================================================================
document.getElementById("year").textContent = new Date().getFullYear();
