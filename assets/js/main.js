/* ==========================================================================
   SKIP MEDIA HUB — site engine
   Reads everything from window.SITE (assets/js/config.js).
   ========================================================================== */
(() => {
  "use strict";

  const S = window.SITE;
  if (!S) { console.error("config.js did not load"); return; }

  /* ------------------------------------------------------------ helpers */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;

  const svg = (inner, fill = false) =>
    `<svg viewBox="0 0 24 24" aria-hidden="true" ${fill ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'}>${inner}</svg>`;
  const I = {
    play: svg('<path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z"/>', true),
    arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    chevL: svg('<path d="m15 18-6-6 6-6"/>'),
    chevR: svg('<path d="m9 18 6-6-6-6"/>'),
    close: svg('<path d="M18 6 6 18M6 6l12 12"/>'),
    link: svg('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'),
    check: svg('<path d="M20 6 9 17l-5-5"/>'),
    share: svg('<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="m16 6-4-4-4 4"/><path d="M12 2v13"/>'),
    wa: svg('<path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41z"/>', true),
    mail: svg('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'),
    ig: svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>'),
    yt: svg('<path d="M22.5 7.2a2.8 2.8 0 0 0-2-2C18.8 4.7 12 4.7 12 4.7s-6.8 0-8.5.5a2.8 2.8 0 0 0-2 2C1 8.9 1 12 1 12s0 3.1.5 4.8a2.8 2.8 0 0 0 2 2c1.7.5 8.5.5 8.5.5s6.8 0 8.5-.5a2.8 2.8 0 0 0 2-2c.5-1.7.5-4.8.5-4.8s0-3.1-.5-4.8z"/><path d="m10 15 5-3-5-3z" fill="currentColor"/>'),
  };

  const cats = S.categories || [];
  const catOrder = (S.categories || []).map((c) => c.id);
  const rank = (v) => (v.hero ? -1 : Math.min(...(v.categories || []).map((c) => { const i = catOrder.indexOf(c); return i < 0 ? 99 : i; }), 99));
  const videos = (S.videos || []).filter((v) => v && v.id && v.src)
    .map((v, i) => ({ v, i })).sort((a, b) => rank(a.v) - rank(b.v) || a.i - b.i).map((x) => x.v);
  const catById = (id) => cats.find((c) => c.id === id);
  const inCat = (v, id) => (v.categories || []).includes(id);
  const nonEmptyCats = cats.filter((c) => videos.some((v) => inCat(v, c.id)));
  const ratioClass = (r) => "r-" + String(r || "9:16").replace(":", "-");
  const waLink = (text) => `https://wa.me/${S.contact.whatsapp}?text=${encodeURIComponent(text)}`;
  const mailLink = (subject, body = "") => `mailto:${S.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const workUrl = (query = "") => new URL("work.html" + query, location.href).href;

  /* ------------------------------------------------------- media helpers */
  const ytId = (src) => { const m = String(src).match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/); return m ? m[1] : String(src).trim(); };
  function thumbOf(v) {
    if (v.poster) return v.poster;
    if (v.type === "youtube") return `https://i.ytimg.com/vi/${ytId(v.src)}/hqdefault.jpg`;
    if (v.type === "drive") return `https://drive.google.com/thumbnail?id=${encodeURIComponent(v.src)}&sz=w900`;
    return "";
  }
  function embedOf(v) {
    switch (v.type) {
      case "youtube": return `https://www.youtube-nocookie.com/embed/${ytId(v.src)}?autoplay=1&rel=0&playsinline=1&modestbranding=1`;
      case "vimeo": return `https://player.vimeo.com/video/${encodeURIComponent(v.src)}?autoplay=1&title=0&byline=0&portrait=0`;
      case "drive": return `https://drive.google.com/file/d/${encodeURIComponent(v.src)}/preview`;
      case "instagram": {
        const m = String(v.src).match(/instagram\.com\/(reel|reels|p|tv)\/([\w-]+)/);
        return m ? `https://www.instagram.com/${m[1] === "reels" ? "reel" : m[1]}/${m[2]}/embed` : v.src;
      }
      default: return v.src;
    }
  }
  const previewOf = (v) => (v.type === "file" && /^assets\/videos\/[^/]+\.mp4$/.test(v.src) ? v.src.replace("assets/videos/", "assets/videos/previews/") : null);
  const frameSrc = (v, t) => (v.poster ? v.src : `${v.src}#t=${v.thumbTime ?? t ?? 1.5}`);

  /* ------------------------------------------------- lazy + autoplay video */
  const lazyIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const vid = e.target;
      lazyIO.unobserve(vid);
      if (!vid.getAttribute("src") && vid.dataset.src) { vid.preload = "metadata"; vid.src = vid.dataset.src; }
    });
  }, { rootMargin: "400px 0px" });

  const autoplaySet = new Set();
  let lightboxOpen = false;
  const tryPlay = (vid) => { if (lightboxOpen) return; if (!vid.getAttribute("src") && vid.dataset.src) vid.src = vid.dataset.src; const p = vid.play(); if (p) p.catch(() => {}); };
  const autoIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const vid = e.target;
      vid._visible = e.isIntersecting;
      if (e.isIntersecting && !vid.dataset.deferred) tryPlay(vid); else vid.pause();
    });
  }, { threshold: 0.15 });
  function autoplay(vid) { vid.muted = true; vid.playsInline = true; vid.loop = true; autoplaySet.add(vid); autoIO.observe(vid); }
  const resumeHooks = [];
  function resumeVisible() { autoplaySet.forEach((v) => { if (v._visible && !v.dataset.deferred) tryPlay(v); }); resumeHooks.forEach((f) => f()); }

  const touchIO = canHover ? null : new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const card = e.target, vid = $("video", card);
      if (!vid) return;
      if (e.isIntersecting) startPreview(card, vid); else stopPreview(card, vid);
    });
  }, { threshold: 0.7 });
  function startPreview(card, vid) {
    if (lightboxOpen) return;
    if (!vid.getAttribute("src")) vid.src = vid.dataset.src;
    const p = vid.play();
    if (p) p.then(() => card.classList.add("is-playing")).catch(() => {});
  }
  function stopPreview(card, vid) { vid.pause(); card.classList.remove("is-playing"); }
  function hoverPreview(el, vid) {
    if (canHover) {
      el.addEventListener("pointerenter", () => startPreview(el, vid));
      el.addEventListener("pointerleave", () => stopPreview(el, vid));
    } else touchIO.observe(el);
  }

  /* --------------------------------------------------------- video card */
  function card(v, { showCat = true, catId = null } = {}) {
    const el = document.createElement("button");
    el.type = "button";
    el.className = `vcard ${ratioClass(v.ratio)}`;
    el.dataset.id = v.id;
    el.setAttribute("aria-label", `Play: ${v.title}`);
    const cat = catById(catId && inCat(v, catId) ? catId : (v.categories || [])[0]);
    const thumb = thumbOf(v);
    const media = v.type === "file"
      ? `<video muted loop playsinline preload="none" ${thumb ? `poster="${esc(thumb)}"` : ""}></video>`
      : thumb ? `<img loading="lazy" src="${esc(thumb)}" alt="">` : `<span class="ph-icon">${I.play}</span>`;
    el.innerHTML = `
      <span class="vcard-media">${media}</span>
      ${v.duration ? `<span class="vcard-badge">${esc(v.duration)}</span>` : ""}
      <span class="vcard-play">${I.play}</span>
      <span class="vcard-info">
        ${showCat && cat ? `<span class="vcard-cat">${esc(cat.name)}</span>` : ""}
        <span class="vcard-title">${esc(v.title)}</span>
        <span class="vcard-meta">${esc(v.client || "Skip Media Hub")}</span>
      </span>`;
    if (v.type === "file") {
      const vid = $("video", el);
      vid.dataset.src = previewOf(v) || frameSrc(v);
      lazyIO.observe(vid);
      hoverPreview(el, vid);
    }
    return el;
  }

  /* ----------------------------------------------------------------- toast */
  let toastTimer;
  function toast(msg) {
    let t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.innerHTML = `${I.check}<span>${esc(msg)}</span>`;
    requestAnimationFrame(() => t.classList.add("show"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }
  async function copy(text, msg = "Link copied") {
    try { await navigator.clipboard.writeText(text); }
    catch {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch {}
      ta.remove();
    }
    toast(msg);
  }

  /* -------------------------------------------------------------- lightbox */
  const LB = { list: [], i: 0, onChange: null, lastFocus: null };
  let lbEl;
  function buildLightbox() {
    lbEl = document.createElement("div");
    lbEl.className = "lb";
    lbEl.setAttribute("role", "dialog");
    lbEl.setAttribute("aria-modal", "true");
    lbEl.setAttribute("aria-label", "Video player");
    lbEl.innerHTML = `
      <div class="lb-backdrop" data-close></div>
      <button class="lb-close" data-close aria-label="Close">${I.close}</button>
      <button class="lb-nav lb-prev" aria-label="Previous video">${I.chevL}</button>
      <button class="lb-nav lb-next" aria-label="Next video">${I.chevR}</button>
      <div class="lb-inner">
        <div class="lb-player"></div>
        <div class="lb-info"></div>
      </div>`;
    document.body.appendChild(lbEl);
    $$("[data-close]", lbEl).forEach((b) => b.addEventListener("click", closeLB));
    $(".lb-prev", lbEl).addEventListener("click", () => stepLB(-1));
    $(".lb-next", lbEl).addEventListener("click", () => stepLB(1));
    document.addEventListener("keydown", (e) => {
      if (!lightboxOpen) return;
      if (e.key === "Escape") closeLB();
      if (e.key === "ArrowLeft") stepLB(-1);
      if (e.key === "ArrowRight") stepLB(1);
    });
    let sx = 0, sy = 0;
    lbEl.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    lbEl.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) stepLB(dx < 0 ? 1 : -1);
    }, { passive: true });
  }
  function openLB(list, id, onChange) {
    if (!lbEl) buildLightbox();
    LB.list = list; LB.i = Math.max(0, list.findIndex((v) => v.id === id)); LB.onChange = onChange || null;
    LB.lastFocus = document.activeElement;
    lightboxOpen = true;
    $$("video").forEach((v) => v.pause());
    $$(".vcard.is-playing").forEach((c) => c.classList.remove("is-playing"));
    renderLB();
    document.documentElement.style.overflow = "hidden";
    lbEl.classList.add("open");
    setTimeout(() => $(".lb-close", lbEl).focus({ preventScroll: true }), 50);
  }
  function stepLB(d) { if (LB.list.length < 2) return; LB.i = (LB.i + d + LB.list.length) % LB.list.length; renderLB(); }
  function closeLB() {
    if (!lightboxOpen) return;
    lbEl.classList.remove("open");
    lightboxOpen = false;
    document.documentElement.style.overflow = "";
    setTimeout(() => { if (!lightboxOpen) $(".lb-player", lbEl).innerHTML = ""; }, 450);
    const v = $(".lb-player video", lbEl); if (v) v.pause();
    LB.onChange && LB.onChange(null);
    if (LB.lastFocus && LB.lastFocus.focus) LB.lastFocus.focus({ preventScroll: true });
    resumeVisible();
  }
  function renderLB() {
    const v = LB.list[LB.i];
    const player = $(".lb-player", lbEl);
    player.className = `lb-player ${ratioClass(v.ratio)}`;
    player.innerHTML = v.type === "file"
      ? `<video controls autoplay playsinline src="${esc(v.src)}" ${v.poster ? `poster="${esc(v.poster)}"` : ""}></video>`
      : `<iframe src="${esc(embedOf(v))}" title="${esc(v.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    const chips = (v.categories || []).map(catById).filter(Boolean)
      .map((c) => `<a class="chip" href="${esc(workUrl("?c=" + c.id))}">${esc(c.name)}</a>`).join("");
    const tags = (v.tags || []).map((t) => `<span class="chip ghost">${esc(t)}</span>`).join("");
    const meta = [v.client, v.duration].filter(Boolean).map(esc).join(" · ");
    $(".lb-info", lbEl).innerHTML = `
      <div class="lb-cat">${chips}</div>
      <h2 class="lb-title">${esc(v.title)}</h2>
      ${meta ? `<p class="lb-meta">${meta}</p>` : ""}
      ${v.description ? `<p class="lb-desc">${esc(v.description)}</p>` : ""}
      ${tags ? `<div class="lb-tags">${tags}</div>` : ""}
      <div class="lb-actions">
        <a class="btn btn-primary" target="_blank" rel="noopener" href="${esc(waLink(`Hi Skip Media Hub! I watched "${v.title}" on your website and I'd like a similar edit.`))}">${I.wa} Get an edit like this</a>
        <button class="btn btn-outline" data-copy>${I.link} Copy link to this video</button>
      </div>
      ${LB.list.length > 1 ? `<p class="lb-count">${LB.i + 1} / ${LB.list.length} · use ← → to browse</p>` : ""}`;
    $("[data-copy]", lbEl).addEventListener("click", () => copy(workUrl("?v=" + encodeURIComponent(v.id)), "Video link copied"));
    $$(".lb-nav", lbEl).forEach((b) => (b.hidden = LB.list.length < 2));
    LB.onChange && LB.onChange(v);
  }

  /* ----------------------------------------------------- contact wiring */
  function wireContacts() {
    $$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa || "Hi Skip Media Hub! I'd like to discuss a video project."); a.target = "_blank"; a.rel = "noopener"; });
    $$("[data-mail]").forEach((a) => { a.href = `mailto:${S.contact.email}`; });
    $$("[data-mail-text]").forEach((el) => { el.textContent = S.contact.email; });
    $$("[data-phone]").forEach((a) => { a.href = `tel:+${S.contact.whatsapp}`; });
    $$("[data-phone-text]").forEach((el) => { el.textContent = S.contact.phoneDisplay; });
    $$("[data-location]").forEach((el) => { el.textContent = S.brand.location; });
    $$("[data-social]").forEach((a) => {
      const s = (S.socials || []).find((x) => x.name.toLowerCase() === a.dataset.social.toLowerCase());
      if (!s) { a.hidden = true; return; }
      a.href = s.url; a.target = "_blank"; a.rel = "noopener";
      $$("[data-handle]", a).forEach((h) => (h.textContent = s.handle));
    });
    $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
    const pill = $("[data-status]");
    if (pill) { if (S.brand.available === false) pill.hidden = true; else $("[data-status-text]", pill).textContent = S.brand.availabilityText; }
    $$("[data-footer-cats]").forEach((ul) => {
      ul.innerHTML = nonEmptyCats.map((c) => `<li><a href="${esc(workUrl("?c=" + c.id))}">${esc(c.name)}</a></li>`).join("");
    });
  }

  /* ---------------------------------------------------------------- nav */
  function initNav() {
    const btn = $(".menu-btn");
    if (btn) {
      btn.addEventListener("click", () => {
        const open = document.body.classList.toggle("menu-open");
        btn.setAttribute("aria-expanded", open);
      });
      $$(".mobile-menu a").forEach((a) => a.addEventListener("click", () => { document.body.classList.remove("menu-open"); btn.setAttribute("aria-expanded", "false"); }));
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") document.body.classList.remove("menu-open"); });
    }
  }

  /* ------------------------------------------------------------- reveal */
  function initReveal() {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    $$(".reveal").forEach((el) => io.observe(el));
  }

  /* ----------------------------------------------------------- counters */
  function initCounters() {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const el = e.target, to = +el.dataset.count, pre = el.dataset.prefix || "", suf = el.dataset.suffix || "";
      if (reduced) { el.textContent = pre + to.toLocaleString("en-IN") + suf; return; }
      const t0 = performance.now(), dur = 1500;
      const tick = (t) => {
        const k = clamp((t - t0) / dur, 0, 1), eased = 1 - Math.pow(2, -10 * k);
        el.textContent = pre + Math.round(to * (k === 1 ? 1 : eased)).toLocaleString("en-IN") + suf;
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }), { threshold: 0.5 });
    $$("[data-count]").forEach((el) => io.observe(el));
  }

  /* --------------------------------------------------------- spotlight */
  function initSpotlight() {
    if (!canHover) return;
    $$(".tile").forEach((t) => t.addEventListener("pointermove", (e) => {
      const r = t.getBoundingClientRect();
      t.style.setProperty("--mx", `${e.clientX - r.left}px`);
      t.style.setProperty("--my", `${e.clientY - r.top}px`);
    }));
  }

  /* --------------------------------------------------------- marquees */
  function initMarquees() {
    $$("[data-marquee]").forEach((track) => {
      const orig = track.innerHTML;
      if (!orig.trim()) return;
      // repeat until one half is wider than the screen, then double it for a seamless loop
      let half = orig, n = 0;
      track.innerHTML = half;
      while (track.scrollWidth < innerWidth * 1.15 && n++ < 8) { half += orig; track.innerHTML = half; }
      track.innerHTML = half + half;
      const kids = [...track.children];
      kids.slice(kids.length / 2).forEach((c) => c.setAttribute("aria-hidden", "true"));
      track.style.animationDuration = `${Math.max(24, track.scrollWidth / 2 / 60)}s`;
    });
  }

  /* ======================================================== HOME PAGE */
  function initHome() {
    const featured = videos.filter((v) => v.featured);
    const fileFeatured = featured.filter((v) => v.type === "file" && String(v.ratio || "9:16") === "9:16");

    /* featured film (Day 1 story) */
    const film = $("[data-film]");
    const heroVid = videos.find((v) => v.hero);
    if (film && heroVid) {
      const fv = $("video", film), fi = $("img", film);
      if (heroVid.type === "file") { fv.dataset.src = heroVid.src; if (heroVid.poster) fv.poster = heroVid.poster; autoplay(fv); fi.remove(); }
      else { fv.remove(); fi.src = heroVid.type === "youtube" ? `https://i.ytimg.com/vi/${ytId(heroVid.src)}/oardefault.jpg` : thumbOf(heroVid); fi.onerror = () => { fi.onerror = null; fi.src = thumbOf(heroVid); }; }
      $("[data-film-title]", film).textContent = heroVid.title;
      $("[data-film-desc]", film).textContent = heroVid.description || "";
      $$("[data-film-play]", film).forEach((b) => b.addEventListener("click", () => openLB([heroVid, ...featured.filter((x) => x !== heroVid)], heroVid.id)));
    } else if (film) film.hidden = true;

    /* hero phones — the first 5 featured file videos */
    const phones = $$(".phone video");
    phones.forEach((vid, i) => {
      const v = fileFeatured[i % Math.max(1, fileFeatured.length)];
      if (!v) { vid.closest(".phone").hidden = true; return; }
      vid.dataset.src = v.src;
      vid.setAttribute("aria-label", v.title);
      if (i > 0) vid.dataset.deferred = "1";   // side phones load once the user starts scrolling
      vid.preload = i === 0 ? "auto" : "none";
      autoplay(vid);
    });

    /* bento reel tile background */
    const bentoVid = $(".b-reels video");
    if (bentoVid) {
      const v = fileFeatured[1] || fileFeatured[0];
      if (v) { bentoVid.dataset.src = v.src; bentoVid.preload = "none"; autoplay(bentoVid); }
    }

    /* featured rail */
    const rail = $("[data-render=featured]");
    if (rail) {
      featured.forEach((v) => rail.appendChild(card(v)));
      rail.addEventListener("click", (e) => { const c = e.target.closest(".vcard"); if (c) openLB(featured, c.dataset.id); });
      const prev = $("[data-rail-prev]"), next = $("[data-rail-next]");
      const step = () => (rail.firstElementChild ? rail.firstElementChild.getBoundingClientRect().width + 20 : 300) * 2;
      const update = () => {
        if (!prev) return;
        prev.disabled = rail.scrollLeft < 8;
        next.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8;
      };
      prev && prev.addEventListener("click", () => rail.scrollBy({ left: -step(), behavior: "smooth" }));
      next && next.addEventListener("click", () => rail.scrollBy({ left: step(), behavior: "smooth" }));
      rail.addEventListener("scroll", update, { passive: true });
      addEventListener("resize", update);
      update();
    }

    /* category tiles */
    const catGrid = $("[data-render=categories]");
    if (catGrid) {
      // give every tile a different cover video where possible:
      // categories with the fewest videos choose first
      const covers = {}, used = new Set();
      [...nonEmptyCats]
        .sort((a, b) => videos.filter((v) => inCat(v, a.id)).length - videos.filter((v) => inCat(v, b.id)).length)
        .forEach((c) => {
          const list = videos.filter((v) => inCat(v, c.id));
          const pick = list.find((v) => v.cover && !used.has(v.id)) || list.find((v) => !used.has(v.id)) || list[0];
          used.add(pick.id); covers[c.id] = pick;
        });
      catGrid.innerHTML = nonEmptyCats.map((c, i) => {
        const list = videos.filter((v) => inCat(v, c.id));
        const cover = covers[c.id];
        const thumb = thumbOf(cover);
        const media = cover.type === "file"
          ? `<video muted loop playsinline preload="none" data-src="${esc(previewOf(cover) || frameSrc(cover, 2))}" ${thumb ? `poster="${esc(thumb)}"` : ""}></video>`
          : thumb ? `<img src="${esc(thumb)}" alt="" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;opacity:.55">` : "";
        return `<a class="cat-tile ${c.signature ? "big" : ""} reveal reveal-d${(i % 3) + 1}" href="${esc(workUrl("?c=" + c.id))}">
          ${media}
          <span class="cat-count">${list.length} ${list.length === 1 ? "video" : "videos"}</span>
          <span class="cat-arrow">${I.arrow}</span>
          <h3>${esc(c.name)}</h3>
          <p>${esc(c.blurb || "")}</p>
          ${c.signature ? `<span class="cat-cta">Watch ${list.length} ${list.length === 1 ? "video" : "videos"} ${I.arrow}</span>` : ""}
        </a>`;
      }).join("");
      $$(".cat-tile", catGrid).forEach((t) => { const v = $("video", t); if (v) { lazyIO.observe(v); hoverPreview(t, v); } });
    }

    /* stats */
    const stats = $("[data-render=stats]");
    if (stats) {
      stats.innerHTML = (S.stats || []).map((s, i) => `
        <div class="stat reveal reveal-d${i + 1}">
          ${s.text ? `<div class="stat-value text grad">${esc(s.text)}</div>`
                   : `<div class="stat-value grad" data-count="${+s.value}" data-prefix="${esc(s.prefix || "")}" data-suffix="${esc(s.suffix || "")}">${esc(s.prefix || "")}0${esc(s.suffix || "")}</div>`}
          <p class="stat-label">${esc(s.label)}</p>
        </div>`).join("");
    }

    /* clients */
    const logos = $("[data-render=clients]");
    if (logos) {
      logos.innerHTML = (S.clients || []).map((c) => `
        <div class="logo-chip">${c.logo ? `<img src="${esc(c.logo)}" alt="" loading="lazy">` : ""}<span>${esc(c.name)}</span></div>`).join("");
      if ((S.clients || []).length < 1) logos.closest("section").hidden = true;
    }

    /* testimonials */
    const quotes = $("[data-render=testimonials]");
    if (quotes) {
      const list = S.testimonials || [];
      if (!list.length) quotes.closest("section").hidden = true;
      else quotes.innerHTML = list.map((t, i) => `
        <figure class="quote reveal reveal-d${(i % 3) + 1}">
          <blockquote>${esc(t.quote)}</blockquote>
          <footer>${esc(t.name)}${t.role ? `<span>${esc(t.role)}</span>` : ""}</footer>
        </figure>`).join("");
    }

    /* faq */
    const faq = $("[data-render=faq]");
    if (faq) {
      faq.innerHTML = (S.faq || []).map((f, i) => `
        <details ${i === 0 ? "open" : ""}>
          <summary>${esc(f.q)}<span class="pm" aria-hidden="true"></span></summary>
          <p class="answer">${esc(f.a)}</p>
        </details>`).join("");
    }

    /* contact form */
    const form = $("[data-contact-form]");
    if (form) {
      const svc = $("select[name=service]", form);
      svc.innerHTML = `<option value="">Choose what you need</option><optgroup label="Services">` + ["Full content + page management", "Scriptwriting", "Video shoot", "Video editing", "Social media management", "Meta ads"].map((x) => `<option>${x}</option>`).join("") + `</optgroup><optgroup label="Video category">` + cats.map((c) => `<option>${esc(c.name)}</option>`).join("") + `</optgroup><option>Something else</option>`;
      const compose = () => {
        const d = Object.fromEntries(new FormData(form));
        return [
          "Hi Skip Media Hub! 👋",
          d.name && `Name: ${d.name}`,
          d.brand && `Brand / channel: ${d.brand}`,
          d.service && `Category: ${d.service}`,
          d.phone && `Phone: ${d.phone}`,
          d.message && `\nRequirements / feedback: ${d.message}`,
        ].filter(Boolean).join("\n");
      };
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!form.reportValidity()) return;
        window.open(waLink(compose()), "_blank", "noopener");
        toast("Opening WhatsApp…");
      });
      const mailBtn = $("[data-mail-send]", form);
      mailBtn && mailBtn.addEventListener("click", () => {
        if (!form.reportValidity()) return;
        location.href = mailLink("New project enquiry — " + (new FormData(form).get("name") || ""), compose());
      });
    }

    initManifesto();
  }

  /* --------------------------------------------------- manifesto words */
  let manifesto = null;
  function initManifesto() {
    const p = $("[data-words]");
    if (!p) return;
    const out = [];
    p.childNodes.forEach((n) => {
      const accent = n.nodeType === 1;
      const text = n.textContent;
      text.split(/(\s+)/).forEach((w) => {
        if (!w) return;
        out.push(/^\s+$/.test(w) ? " " : `<span class="w${accent ? " accent" : ""}">${esc(w)}</span>`);
      });
    });
    p.innerHTML = out.join("");
    manifesto = { wrap: p.closest(".manifesto"), words: $$(".w", p) };
  }

  /* ---------------------------------------------- scroll-driven effects */
  function initScroll() {
    const nav = $(".nav"), fab = $(".fab"), stage = $(".stage");
    let ticking = false, sideLoaded = false;
    const update = () => {
      ticking = false;
      const y = scrollY, vh = innerHeight;
      nav && nav.classList.toggle("scrolled", y > 8);
      fab && fab.classList.toggle("show", fab.hasAttribute("data-always") || y > vh * 0.6);

      if (stage && !reduced) {
        const r = stage.getBoundingClientRect();
        const raw = (vh - r.top) / r.height;              // 0 → stage enters, 1 → stage leaves
        const p = clamp((raw - 0.3) / 0.5, 0, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        stage.style.setProperty("--p", eased.toFixed(4));
        if (!sideLoaded && p > 0.02) {
          sideLoaded = true;
          $$(".phone video[data-deferred]").forEach((v) => { delete v.dataset.deferred; if (v._visible) tryPlay(v); });
        }
      }
      if (manifesto && !reduced) {
        const r = manifesto.wrap.getBoundingClientRect();
        const p = clamp((-r.top + vh * 0.35) / (r.height - vh * 0.6), 0, 1);
        const n = Math.round(p * manifesto.words.length);
        manifesto.words.forEach((w, i) => w.classList.toggle("lit", i < n));
      }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    update();
    if (reduced) {
      $$(".phone video[data-deferred]").forEach((v) => delete v.dataset.deferred);
      manifesto && manifesto.words.forEach((w) => w.classList.add("lit"));
    }
  }

  /* ======================================================== WORK PAGE */
  function initWork() {
    const root = $("[data-work]");
    if (!root) return;
    const tabs = $("[data-tabs]"), grid = $("[data-grid]"), intro = $("[data-cat-intro]"), search = $("[data-search]");
    const params = new URLSearchParams(location.search);
    let cat = params.get("c") || "all";
    if (cat !== "all" && !nonEmptyCats.some((c) => c.id === cat)) cat = "all";
    let q = "";
    let current = [];

    $("[data-total]") && ($("[data-total]").textContent = `${videos.length} ${videos.length === 1 ? "video" : "videos"} · ${nonEmptyCats.length} categories`);

    const tabList = [{ id: "all", name: "All work" }, ...nonEmptyCats];
    tabs.innerHTML = tabList.map((c) => {
      const n = c.id === "all" ? videos.length : videos.filter((v) => inCat(v, c.id)).length;
      return `<button class="tab" role="tab" data-cat="${esc(c.id)}" aria-selected="false">${esc(c.name)}<span class="n">${n}</span></button>`;
    }).join("");

    const hay = (v) => [v.title, v.client, v.description, ...(v.tags || []), ...(v.categories || []).map((id) => catById(id)?.name)].join(" ").toLowerCase();
    const filter = () => videos.filter((v) => (cat === "all" || inCat(v, cat)) && (!q || hay(v).includes(q)));
    const base = () => location.href.split(/[?#]/)[0];
    const catLink = () => base() + (cat === "all" ? "" : `?c=${cat}`);

    function syncUrl(videoId) {
      const p = new URLSearchParams();
      if (cat !== "all") p.set("c", cat);
      if (videoId) p.set("v", videoId);
      const qs = p.toString();
      try { history.replaceState(null, "", base() + (qs ? "?" + qs : "")); } catch { /* file:// in some browsers */ }
    }

    /* left-to-right masonry: each card goes into the currently shortest column,
       so mixed 9:16 / 16:9 videos pack neatly and the order matches config.js */
    let cardEls = [], lastCols = 0;
    function layout(force) {
      if (!cardEls.length) return;
      const w = grid.clientWidth, gap = w < 560 ? 12 : 20;
      const n = w < 560 ? 2 : Math.max(2, Math.min(5, Math.floor((w + gap) / (250 + gap))));
      if (n === lastCols && !force) return;
      lastCols = n;
      const cols = Array.from({ length: n }, () => { const c = document.createElement("div"); c.className = "mcol"; return c; });
      const heights = new Array(n).fill(0);
      cardEls.forEach((el) => {
        const [rw, rh] = String(el._ratio || "9:16").split(":").map(Number);
        const i = heights.indexOf(Math.min(...heights));
        cols[i].appendChild(el);
        heights[i] += (rh / rw || 16 / 9) + 0.08;
      });
      grid.replaceChildren(...cols);
    }
    let rt;
    addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => layout(), 150); });

    function render() {
      current = filter();
      $$(".tab", tabs).forEach((t) => t.setAttribute("aria-selected", t.dataset.cat === cat));
      const c = catById(cat);
      intro.innerHTML = `
        <div>
          <h2>${esc(c ? c.name : "All work")}</h2>
          <p>${esc(c ? c.blurb : "Every edit in one place. Pick a category above to narrow it down.")}</p>
        </div>
        <span class="count">${current.length} ${current.length === 1 ? "video" : "videos"}${q ? ` matching “${esc(q)}”` : ""}</span>`;
      grid.innerHTML = "";
      cardEls = [];
      lastCols = 0;
      if (!current.length) {
        grid.innerHTML = `<div class="empty"><h3>Nothing here yet</h3><p>Try another category or clear the search.</p><button class="btn btn-outline" data-reset>Show all work</button></div>`;
        $("[data-reset]", grid).addEventListener("click", () => { q = ""; search.value = ""; setCat("all"); });
      } else {
        cardEls = current.map((v, i) => { const el = card(v, { catId: cat === "all" ? null : cat }); el.style.animationDelay = `${Math.min(i, 10) * 45}ms`; el._ratio = v.ratio; return el; });
        layout();
      }
      document.title = (c ? `${c.name} — ` : "Work — ") + "Skip Media Hub";
      syncUrl();
    }

    const transition = (fn) => (document.startViewTransition && !reduced ? document.startViewTransition(fn) : fn());

    function setCat(id) {
      if (id === cat && !q) return;
      cat = id;
      transition(render);
      const active = $(`.tab[data-cat="${CSS.escape(id)}"]`, tabs);
      active && active.scrollIntoView({ block: "nearest", inline: "center", behavior: reduced ? "auto" : "smooth" });
      const top = root.getBoundingClientRect().top + scrollY - 60;
      if (scrollY > top) scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
    }

    tabs.addEventListener("click", (e) => { const t = e.target.closest(".tab"); if (t) setCat(t.dataset.cat); });
    tabs.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const all = $$(".tab", tabs), i = all.findIndex((t) => t.dataset.cat === cat);
      const next = all[(i + (e.key === "ArrowRight" ? 1 : -1) + all.length) % all.length];
      next.focus(); setCat(next.dataset.cat);
    });

    let st;
    search.addEventListener("input", () => { clearTimeout(st); st = setTimeout(() => { q = search.value.trim().toLowerCase(); render(); }, 160); });

    grid.addEventListener("click", (e) => {
      const c = e.target.closest(".vcard");
      if (!c) return;
      openLB(current, c.dataset.id, (v) => syncUrl(v && v.id));
    });

    /* share menu */
    const shareBtn = $("[data-share]"), menu = $("[data-share-menu]");
    shareBtn.addEventListener("click", (e) => { e.stopPropagation(); const o = menu.classList.toggle("open"); shareBtn.setAttribute("aria-expanded", o); });
    document.addEventListener("click", (e) => { if (!menu.contains(e.target)) { menu.classList.remove("open"); shareBtn.setAttribute("aria-expanded", "false"); } });
    const label = () => (catById(cat) ? catById(cat).name : "video editing");
    menu.addEventListener("click", async (e) => {
      const b = e.target.closest("button[data-act]");
      if (!b) return;
      menu.classList.remove("open");
      const url = catLink();
      if (b.dataset.act === "copy") copy(url, `${catById(cat) ? catById(cat).name : "Work page"} link copied`);
      if (b.dataset.act === "wa") window.open(`https://wa.me/?text=${encodeURIComponent(`Here are my ${label()} samples from Skip Media Hub 👇\n${url}`)}`, "_blank", "noopener");
      if (b.dataset.act === "native") {
        if (navigator.share) { try { await navigator.share({ title: `Skip Media Hub — ${label()}`, url }); } catch {} }
        else copy(url);
      }
    });
    if (!navigator.share) { const n = $('[data-act="native"]', menu); n && (n.hidden = true); }

    render();

    /* deep link to a single video */
    const vid = params.get("v");
    if (vid) {
      const v = videos.find((x) => x.id === vid);
      if (v) {
        const list = current.some((x) => x.id === vid) ? current : videos;
        openLB(list, vid, (x) => syncUrl(x && x.id));
      }
    }
  }

  /* ===================================================== HERO SHOWCASE
     3D swipeable phones. Tap a side phone → it glides to the centre and
     plays. Tap the centre phone → sound on/off.                        */
  function initShowcase() {
    const root = $("[data-showcase]");
    if (!root) return;
    const items = (S.showcase || []).map((id) => videos.find((v) => v.id === id)).filter(Boolean);
    if (!items.length) { root.hidden = true; return; }
    const stage = $("[data-sc-stage]", root), n = items.length;
    const capCat = $("[data-sc-cat]", root), capTitle = $("[data-sc-title]", root), capClient = $("[data-sc-client]", root);
    const soundBtn = $("[data-sc-sound]", root), soundLbl = $("[data-sc-sound-label]", root);
    let cur = 0, sound = false, inView = true, dragMoved = false, media = null;
    const label = (v) => v.label || (catById((v.categories || [])[0]) || {}).name || "";

    const els = items.map((v, i) => {
      const el = document.createElement("button");
      el.type = "button";
      el.className = "sc-phone";
      el.setAttribute("aria-label", v.title);
      const thumb = v.type === "youtube" ? `https://i.ytimg.com/vi/${ytId(v.src)}/oardefault.jpg` : (v.poster || thumbOf(v));
      el.innerHTML = `<span class="sc-screen">${thumb ? `<img src="${esc(thumb)}" alt="" draggable="false" loading="${i < 3 || i > n - 3 ? "eager" : "lazy"}">` : ""}<span class="sc-media"></span><span class="sc-hit"></span></span><span class="sc-tag">${esc(label(v))}</span>`;
      if (v.type === "youtube") { const im = $("img", el); im.onerror = () => { im.onerror = null; im.src = thumbOf(v); }; }
      el.addEventListener("click", () => {
        if (dragMoved) return;
        if (i === cur) { setSound(!sound); return; }
        sound = true; go(i);
      });
      stage.appendChild(el);
      return el;
    });

    const off = (i) => { let d = (i - cur) % n; if (d > n / 2) d -= n; if (d < -n / 2) d += n; return d; };
    function layout() {
      const narrow = innerWidth < 700, step = narrow ? 64 : 74, depth = narrow ? 140 : 190;
      els.forEach((el, i) => {
        const d = off(i), a = Math.abs(d);
        el.style.transform = `translate(-50%, -50%) translateX(${d * step}%) translateZ(${-a * depth}px) rotateY(${-d * 24}deg) scale(${a === 0 ? 1.06 : 1})`;
        el.style.opacity = a > 3 ? 0 : 1 - a * 0.16;
        el.style.zIndex = 50 - a;
        el.style.pointerEvents = a > 3 ? "none" : "";
        el.style.filter = a === 0 ? "none" : `brightness(${1 - a * 0.16}) saturate(${1 - a * 0.15})`;
        el.classList.toggle("is-center", a === 0);
      });
    }
    const vcache = new Map();
    function getVid(v) {
      let el = vcache.get(v.id);
      if (!el) {
        el = document.createElement("video");
        Object.assign(el, { loop: true, playsInline: true, muted: true, preload: "auto" });
        el.setAttribute("playsinline", "");
        if (v.poster) el.poster = v.poster;
        el.src = v.src;
        vcache.set(v.id, el);
        if (vcache.size > 6) { const [k, old] = vcache.entries().next().value; if (old !== media) { old.removeAttribute("src"); old.load(); vcache.delete(k); } }
      }
      return el;
    }
    function mount() {
      if (media) { if (media.tagName === "VIDEO") { media.pause(); media.currentTime = 0; } media.remove(); media = null; }
      els.forEach((e) => e.classList.remove("is-playing"));
      const v = items[cur], host = $(".sc-media", els[cur]);
      if (v.type === "file") {
        media = getVid(v);
        media.muted = !sound;
        const mark = () => els[cur] && items[cur] === v && els[cur].classList.add("is-playing");
        if (media.readyState >= 2) requestAnimationFrame(mark); else media.addEventListener("playing", mark, { once: true });
        host.appendChild(media);
        [1, -1, 2].forEach((d) => { const nv = items[(cur + d + n) % n]; if (nv.type === "file") getVid(nv); });
        if (inView && !lightboxOpen) { const pr = media.play(); if (pr) pr.catch(() => { media.muted = true; sound = false; paintSound(); media.play().catch(() => {}); }); }
      } else if (v.type === "youtube") {
        const id = ytId(v.src);
        media = document.createElement("iframe");
        media.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=${sound ? 0 : 1}&loop=1&playlist=${id}&controls=0&playsinline=1&modestbranding=1&rel=0&enablejsapi=1`;
        media.allow = "autoplay; encrypted-media; picture-in-picture";
        media.title = v.title;
        media.addEventListener("load", () => els[cur] && els[cur].classList.add("is-playing"));
        host.appendChild(media);
      }
      paintSound();
    }
    function paintSound() {
      soundBtn.setAttribute("aria-pressed", sound);
      soundBtn.classList.toggle("on", sound);
      soundLbl.textContent = sound ? "Sound on" : "Tap for sound";
    }
    function setSound(on) {
      sound = on;
      if (media && media.tagName === "VIDEO") { media.muted = !on; if (media.paused) media.play().catch(() => {}); }
      if (media && media.tagName === "IFRAME") media.contentWindow.postMessage(JSON.stringify({ event: "command", func: on ? "unMute" : "mute", args: [] }), "*");
      paintSound();
    }
    function caption() {
      const v = items[cur];
      root.classList.remove("cap-in"); void root.offsetWidth; root.classList.add("cap-in");
      capCat.textContent = label(v);
      capTitle.textContent = v.title;
      capClient.textContent = v.client || "";
    }
    function go(i) { cur = (i + n) % n; layout(); caption(); mount(); }

    $("[data-sc-prev]", root).addEventListener("click", () => go(cur - 1));
    $("[data-sc-next]", root).addEventListener("click", () => go(cur + 1));
    soundBtn.addEventListener("click", () => setSound(!sound));
    root.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") go(cur - 1); if (e.key === "ArrowRight") go(cur + 1); });

    // drag / swipe
    let sx = 0, sy = 0, down = false;
    stage.addEventListener("pointerdown", (e) => { down = true; dragMoved = false; sx = e.clientX; sy = e.clientY; });
    addEventListener("pointermove", (e) => { if (down && Math.abs(e.clientX - sx) > 10) dragMoved = true; });
    addEventListener("pointerup", (e) => {
      if (!down) return; down = false;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(cur + (dx < 0 ? 1 : -1));
      setTimeout(() => (dragMoved = false), 0);
    });
    let wt = 0;
    stage.addEventListener("wheel", (e) => {
      if (Math.abs(e.deltaX) < Math.abs(e.deltaY) || Math.abs(e.deltaX) < 20) return;
      e.preventDefault();
      const now = Date.now(); if (now - wt < 450) return; wt = now;
      go(cur + (e.deltaX > 0 ? 1 : -1));
    }, { passive: false });

    new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      if (media && media.tagName === "VIDEO") { if (inView && !lightboxOpen) media.play().catch(() => {}); else media.pause(); }
    }, { threshold: 0.2 }).observe(root);
    resumeHooks.push(() => { if (inView && media && media.tagName === "VIDEO") media.play().catch(() => {}); });
    addEventListener("resize", layout);
    go(0);
  }

  /* ============================================= BIG NUMBER + H-SCROLL */
  function initScrollScenes() {
    const big = $("[data-bignum]"), hs = $("[data-hscroll]"), track = $("[data-hscroll-track]"), bar = $("[data-hscroll-bar]");
    const sizeH = () => {
      if (!hs || !track) return;
      if (innerWidth < 700 || reduced) { hs.style.height = ""; return; }
      hs.style.height = `${track.scrollWidth - innerWidth + innerHeight * 1.15}px`;
    };
    const tick = () => {
      const vh = innerHeight;
      if (big) {
        const r = big.getBoundingClientRect();
        const p = clamp((vh - r.top) / (r.height + vh * 0.2), 0, 1);
        big.style.setProperty("--p", p.toFixed(4));
      }
      if (hs && track && innerWidth >= 700 && !reduced) {
        const r = hs.getBoundingClientRect();
        const total = r.height - vh;
        const p = clamp(-r.top / Math.max(1, total), 0, 1);
        track.style.transform = `translate3d(${-p * Math.max(0, track.scrollWidth - innerWidth + 48)}px,0,0)`;
        if (bar) bar.style.transform = `scaleX(${p})`;
      } else if (track) track.style.transform = "";
    };
    let ticking = false;
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; tick(); }); } }, { passive: true });
    addEventListener("resize", () => { sizeH(); tick(); });
    sizeH(); tick();
    addEventListener("load", () => { sizeH(); tick(); });
  }

  /* ----------------------------------------------- 3D tilt on glass cards */
  function initTilt() {
    if (!canHover || reduced) return;
    $$(".svc, .cat-tile, .hstep").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--mx", `${(x + 0.5) * 100}%`); el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
        el.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });
  }

  /* ===================================================== WHATSAPP CHAT */
  function initWhatsApp() {
    const fab = $(".fab");
    if (!fab) return;
    const panel = document.createElement("div");
    panel.className = "wa-panel glass";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Chat on WhatsApp");
    const quick = ["I want videos for my brand", "Social media page management", "Meta ads for my business", "I need a video shoot", "Just saying hi 👋"];
    panel.innerHTML = `
      <div class="wa-head">
        <img src="assets/img/logo.png" alt="" class="wa-avatar">
        <div><b>Skip Media Hub</b><span><i class="wa-dot"></i>Chat with us on WhatsApp</span></div>
        <button class="wa-close" aria-label="Close chat">${I.close}</button>
      </div>
      <div class="wa-body">
        <div class="wa-bubble">Hi there 👋<br>Tell us what you need — scripts, shoots, edits, page management or ads. We’ll reply on WhatsApp.</div>
        <div class="wa-quick">${quick.map((q) => `<button type="button">${esc(q)}</button>`).join("")}</div>
      </div>
      <form class="wa-form">
        <input name="m" placeholder="Type a message…" autocomplete="off" aria-label="Message">
        <button type="submit" aria-label="Send on WhatsApp">${svg('<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>')}</button>
      </form>`;
    document.body.appendChild(panel);
    const open = (o) => { panel.classList.toggle("open", o); fab.classList.toggle("active", o); if (o) setTimeout(() => $("input", panel).focus({ preventScroll: true }), 300); };
    const send = (text) => { window.open(waLink(`Hi Skip Media Hub! ${text}`), "_blank", "noopener"); open(false); };
    fab.addEventListener("click", (e) => { e.preventDefault(); open(!panel.classList.contains("open")); });
    $(".wa-close", panel).addEventListener("click", () => open(false));
    $$(".wa-quick button", panel).forEach((b) => b.addEventListener("click", () => send(b.textContent)));
    $(".wa-form", panel).addEventListener("submit", (e) => { e.preventDefault(); const t = $("input", panel).value.trim(); if (t) send(t); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") open(false); });
    document.addEventListener("click", (e) => { if (panel.classList.contains("open") && !panel.contains(e.target) && !fab.contains(e.target)) open(false); });
  }

  function initProgress() {
    const bar = document.createElement("div");
    bar.className = "scroll-progress";
    document.body.appendChild(bar);
    const upd = () => { const h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`; };
    addEventListener("scroll", upd, { passive: true }); addEventListener("resize", upd); upd();
  }

  /* ============================================ TEXT ANIMATIONS (SaaS) */
  function initRotator() {
    $$("[data-rotate]").forEach((box) => {
      const words = $$(".rot-word", box);
      if (!words.length) return;
      let i = 0;
      const size = () => { box.style.width = `${words[i].offsetWidth}px`; };
      words[0].classList.add("on");
      requestAnimationFrame(size);
      addEventListener("resize", size);
      if (reduced) return;
      setInterval(() => {
        const prev = words[i];
        prev.classList.remove("on"); prev.classList.add("out");
        setTimeout(() => prev.classList.remove("out"), 700);
        i = (i + 1) % words.length;
        words[i].classList.add("on");
        size();
      }, 2200);
    });
  }

  function initSplitHeadings() {
    if (reduced) return;
    $$(".section-head .h2, .about .h2, .faq-wrap .h2, .hscroll-head .h2, .cta-band .h2, .work-hero .display").forEach((h) => {
      if (h.dataset.split) return;
      h.dataset.split = "1";
      let k = 0;
      const wrap = (node) => {
        const m = document.createElement("span");
        m.className = "sw";
        const inner = document.createElement("span");
        inner.style.setProperty("--i", k++);
        inner.appendChild(node);
        m.appendChild(inner);
        return m;
      };
      [...h.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((w) => {
            if (!w) return;
            if (/^\s+$/.test(w)) frag.appendChild(document.createTextNode(" "));
            else frag.appendChild(wrap(document.createTextNode(w)));
          });
          h.replaceChild(frag, n);
        } else if (n.nodeType === 1 && n.tagName !== "BR") {
          h.replaceChild(wrap(n.cloneNode(true)), n);
        }
      });
      h.classList.add("split");
      const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { h.classList.add("in"); io.disconnect(); } }, { threshold: 0.3 });
      io.observe(h);
    });
  }

  /* --------------------------------------------------------------- boot */
  initHome();
  initWork();
  wireContacts();
  initNav();
  initMarquees();
  initReveal();
  initCounters();
  initSpotlight();
  initScroll();
  initShowcase();
  initScrollScenes();
  initTilt();
  initWhatsApp();
  initProgress();
  initRotator();
  initSplitHeadings();
})();
