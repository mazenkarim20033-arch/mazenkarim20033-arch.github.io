(function () {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const all = [window.FLAGSHIP, ...window.FEATURED, ...window.EARLIER];

  const pipeline = (steps) =>
    `<ol class="pipe">${steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>`;

  const card = (p, featured) => `
    <article class="card${featured ? " card-lg" : ""}">
      <button class="card-hit" data-id="${p.id}" aria-label="Open case study: ${esc(p.title)}"></button>
      <div class="card-top">
        <span class="metric">${esc(p.metric)}</span>
        ${p.status === "next" ? '<span class="badge">Next up</span>' : ""}
      </div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.tagline)}</p>
      ${featured && p.pipeline.length ? pipeline(p.pipeline) : ""}
      <ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      ${p.links && (p.links.live || p.links.github) ? `<div class="card-actions">
        ${p.links.live ? `<a class="btn btn-primary btn-sm btn-live" href="${esc(p.links.live)}" target="_blank" rel="noopener"><span class="live-dot" aria-hidden="true"></span>${esc(p.links.liveLabel || "Live demo")} ↗</a>` : ""}
        ${p.links.github ? `<a class="btn btn-ghost btn-sm" href="${esc(p.links.github)}" target="_blank" rel="noopener">GitHub</a>` : ""}
      </div>` : ""}
      <span class="more">Case study →</span>
    </article>`;

  document.getElementById("featured").innerHTML = window.FEATURED.map((p) => card(p, true)).join("");
  document.getElementById("earlier").innerHTML = window.EARLIER.map((p) => card(p, false)).join("");

  renderFlagship(window.FLAGSHIP);

  function renderFlagship(p) {
    const shot = (s) => `img/clickml/${s.src}.jpg`;
    document.getElementById("flagship-body").innerHTML = `
      <span class="metric">${esc(p.metric)}</span>
      <h2>${esc(p.title)}</h2>
      <p class="flag-lead">${esc(p.tagline)}</p>
      <ol class="flag-steps">${p.steps.map((s) => `<li><strong>${esc(s.h)}</strong><span>${esc(s.t)}</span></li>`).join("")}</ol>
      <div class="hero-actions">
        <a class="btn btn-primary btn-live flag-live" href="${esc(p.links.live)}" target="_blank" rel="noopener"><span class="live-dot" aria-hidden="true"></span>${esc(p.links.liveLabel)} ↗</a>
        <button type="button" class="btn btn-ghost card-hit-inline" data-id="${p.id}">Read the case study</button>
      </div>
      <div class="tour">
        <div class="tour-tabs" role="tablist" aria-label="ClickML screenshots">${p.tour.map((s, i) => `<button type="button" role="tab" id="tab-${s.src}" aria-controls="tour-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-i="${i}">${esc(s.tab)}</button>`).join("")}</div>
        <figure id="tour-panel" role="tabpanel">
          <a id="tour-link" class="tour-frame" target="_blank" rel="noopener"><img id="tour-img" alt="" decoding="async"></a>
          <figcaption><h3 id="tour-title"></h3><p id="tour-text"></p><span class="tour-hint">Select the picture to see it full size.</span></figcaption>
        </figure>
      </div>
      <ul class="flag-features">${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>`;

    const tabs = [...document.querySelectorAll(".tour-tabs button")];
    const img = document.getElementById("tour-img");
    function show(i) {
      const s = p.tour[i];
      tabs.forEach((t, n) => { t.setAttribute("aria-selected", n === i); t.tabIndex = n === i ? 0 : -1; });
      document.getElementById("tour-panel").setAttribute("aria-labelledby", "tab-" + s.src);
      img.width = s.w; img.height = s.h; img.src = shot(s); img.alt = `ClickML: ${s.h3}`;
      const link = document.getElementById("tour-link");
      link.href = shot(s); link.setAttribute("aria-label", `Open full-size screenshot: ${s.h3}`);
      document.getElementById("tour-title").textContent = s.h3;
      document.getElementById("tour-text").textContent = s.t;
    }
    const list = document.querySelector(".tour-tabs");
    list.addEventListener("click", (e) => { const t = e.target.closest("button"); if (t) show(Number(t.dataset.i)); });
    list.addEventListener("keydown", (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const next = (tabs.indexOf(document.activeElement) + step + tabs.length) % tabs.length;
      show(next); tabs[next].focus();
    });
    show(0);
  }

  const modal = document.getElementById("modal");
  const body = document.getElementById("modal-body");

  function open(id) {
    const p = all.find((x) => x.id === id);
    if (!p) return;
    const links = p.links || {};
    body.innerHTML = `
      <span class="metric">${esc(p.metric)}</span>
      ${p.status === "next" ? '<span class="badge">Next up</span>' : ""}
      <h2 id="m-title">${esc(p.title)}</h2>
      <p class="m-lead">${esc(p.tagline)}</p>
      ${p.media && p.media.length ? `<div class="shots">${p.media.map((m) => `<figure><img src="${esc(m.src)}" alt="${esc(m.alt)}" width="${m.w}" height="${m.h}" loading="lazy"><figcaption>${esc(m.caption)}</figcaption></figure>`).join("")}</div>` : ""}
      ${p.pipeline.length ? `<h4>How it works</h4>${pipeline(p.pipeline)}` : ""}
      ${p.sections.map((s) => `<h4>${esc(s.h)}</h4><p>${esc(s.t)}</p>`).join("")}
      <ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      ${links.github || links.live ? `<div class="hero-actions">
        ${links.github ? `<a class="btn btn-ghost" href="${esc(links.github)}" target="_blank" rel="noopener">GitHub</a>` : ""}
        ${links.live ? `<a class="btn btn-primary" href="${esc(links.live)}" target="_blank" rel="noopener">${esc(links.liveLabel || "Live demo")}</a>` : ""}
      </div>` : ""}`;
    modal.showModal();
    body.scrollTop = 0;
    body.focus(); // arrow keys and Page Down scroll the case study straight away
    history.replaceState(null, "", "#" + id);
  }

  document.addEventListener("click", (e) => {
    const hit = e.target.closest(".card-hit, .card-hit-inline");
    if (hit) open(hit.dataset.id);
    if (e.target === modal || e.target.closest("#close")) modal.close();
  });
  modal.addEventListener("close", () => history.replaceState(null, "", location.pathname));

  const start = location.hash.slice(1);
  if (all.some((p) => p.id === start)) open(start);
})();
