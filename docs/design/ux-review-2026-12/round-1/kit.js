/*
 * TASK-0397 round 1 — shared script. No library.
 * KIT.today.*  rebuilds today's table from DATA (see ../shots/ for the source screenshots).
 * KIT.stage()  puts a proposal's options on a stage: one desktop frame at 1280, or every
 *              option side by side at 390. The page theme follows the Light / Dark switch.
 */
window.KIT = (() => {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const svg = (d) => `<svg class="ico" viewBox="0 0 16 16" aria-hidden="true">${d}</svg>`;
  const ico = {
    menu: svg('<path d="M2 4h12M2 8h12M2 12h12"/>'),
    ask: svg('<path d="M2.5 3h11v7.5H7l-3 2.5v-2.5H2.5z"/>'),
    lib: svg('<path d="M8 4v9M8 4C6.5 3 4.5 3 2.5 3.5V12C4.5 11.5 6.5 11.5 8 13M8 4c1.5-1 3.5-1 5.5-.5V12c-2-.5-4-.5-5.5 1"/>'),
    table: svg('<path d="M2.5 2.5h11v11h-11zM2.5 6h11M2.5 10h11M6 2.5v11M10 2.5v11"/>'),
    gear: svg('<circle cx="8" cy="8" r="2.2"/><path d="M8 2v2M8 12v2M2 8h2M12 8h2M3.8 3.8l1.4 1.4M10.8 10.8l1.4 1.4M3.8 12.2l1.4-1.4M10.8 5.2l1.4-1.4"/>'),
    info: svg('<circle cx="8" cy="8" r="6"/><path d="M8 7.5v3.5M8 5v.5"/>'),
    ledger: svg('<path d="M4 2.5h8v11H4zM6 5.5h4M6 8h4M6 10.5h2"/>'),
    back: svg('<path d="M10 3L5 8l5 5"/>'),
    more: svg('<circle cx="3.5" cy="8" r="1"/><circle cx="8" cy="8" r="1"/><circle cx="12.5" cy="8" r="1"/>'),
    map: svg('<path d="M2 4l4-1.5 4 1.5 4-1.5v9.5l-4 1.5-4-1.5-4 1.5zM6 2.5v9.5M10 4v9.5"/>'),
    people: svg('<circle cx="6" cy="6" r="2.2"/><path d="M2 13c.500-2.5 2-3.5 4-3.5s3.5 1 4 3.5M11 4.5a2 2 0 010 4M12 10c1.2.5 1.8 1.5 2 3"/>')
  };

  /* ---------- today's shell ---------- */
  const today = {};
  today.sidebar = () => `<nav class="sb" aria-label="App">
    <div class="brand">the-stacks</div>
    <a href="#">${ico.menu}Menu</a><a href="#">${ico.ask}Ask</a><a href="#">${ico.lib}Library</a><a href="#" aria-current="page">${ico.table}Table</a>
    <div class="grow"></div>
    <a href="#">${ico.gear}Settings</a><a href="#">${ico.info}About</a>
    <div class="who"><span>operator · operator</span><u>Sign out</u></div></nav>`;
  today.header = (s, o = {}) => {
    const dm = o.dm ? `<button class="btn round">Pending proposals (0) ‹</button><button class="btn round">Change scene ‹</button><button class="btn round">Table mode ‹</button>` : o.op ? `<button class="btn round">DM seat ‹</button><button class="btn round">Debug</button>` : "";
    const end = s.turn === "you" ? `<button class="btn primary round">End turn</button>` : "";
    const title = s.fixture ? "No scene yet" : "The Bell at Greyhollow Ford";
    return `<header class="th${o.dm || o.op ? " dm" : ""}">
      <div class="ttl"><b>${title}</b>${s.fixture ? "" : "<span>Greyhollow Ford</span>"}</div>
      <span class="pill"><span class="dot"></span><b>AI DM</b><i>DM</i></span>
      <span class="pill"><span class="dot"></span><b>${s.fixture ? "Bram" : "operator"}</b><i>Player</i></span>
      ${o.bare ? "" : `<span class="pill mode">${esc(s.mode)}</span>${end}`}
      <span class="conn">Connected</span>
      <button class="btn round">Party ‹</button><button class="btn round">${ico.ledger}Ledger ‹</button>${dm}</header>`;
  };
  today.panels = {
    party: (m) => `<section class="stone"><h4 class="section-heading">Party</h4>${m.party.map((p) => `<div class="pc"><b>${esc(p.n)}</b><span>${p.c ? esc(p.c) + " · " : ""}HP ${p.hp} · AC ${p.ac}</span></div>`).join("")}</section>`,
    order: (m) => m.order
      ? `<section class="stone"><h4 class="section-heading">Turn order</h4><ol class="ord" aria-label="Turn order">${m.order.map((o) => `<li class="${o.act ? "act" : ""}">${esc(o.n)}${o.you ? "<small>you</small>" : ""}${o.next ? "<small>next</small>" : ""}</li>`).join("")}</ol></section>`
      : `<section class="stone">Not in combat.</section>`,
    life: (m) => m.life ? `<section class="stone"><h4 class="section-heading">Life state</h4><ul class="life">${m.life.map(([n, w]) => `<li class="${w === "dead" ? "dead" : w === "bloodied" ? "blood" : ""}">${esc(n)}: ${w}</li>`).join("")}</ul></section>` : "",
    zones: (m) => m.zones ? `<section class="stone"><h4 class="section-heading">Zones</h4><div class="zchips">${m.zones.map((x) => `<span>${esc(x)}</span>`).join("")}</div></section>` : "",
    cond: (m) => `<section class="stone"><h4 class="section-heading">Conditions</h4>${esc(m.cond)}</section>`
  };
  today.aside = (html) => `<aside class="mg" aria-label="Table margin">${html}</aside>`;
  today.margin = (m) => { const P = today.panels; return today.aside(P.party(m) + P.order(m) + P.life(m) + P.zones(m) + P.cond(m)); };
  today.row = (r) => {
    switch (r.k) {
      case "room": return `<article class="room parchment-fibre end-caps"><h3>${esc(r.title)}</h3><p>${esc(r.desc)}</p><p class="ways">${esc(r.ways)}</p><p class="pty">${esc(r.pty)}</p></article>`;
      case "narr": return `<article class="narr parchment-fibre">${r.p.map((x) => `<p>${esc(x)}</p>`).join("")}</article>`;
      case "talk": return `<p class="talk"><b>${esc(r.who)}</b><span class="ic">IC</span>${esc(r.t)}</p>`;
      case "plain": return `<p class="plain">${esc(r.t)}</p>`;
      case "div": return `<p class="div">${esc(r.t)}</p>`;
      case "roll": return `<details class="roll"${r.open ? " open" : ""}><summary>${esc(r.sum)}</summary><div class="d">${r.d.map(esc).join("<br>")}</div></details>`;
      case "card": return `<article class="card"><div class="top"><b>${esc(r.who)}</b><span>by ${esc(r.who)}</span><em>Resolved</em></div><div>${esc(r.t)}</div><div class="foot">${esc(r.foot)}</div></article>`;
      case "own": return `<p class="own"><b>You</b>${esc(r.t)}</p>`;
      case "confirm": return `<article class="confirm"><div class="k">The DM asks</div>${esc(r.t)}<span class="tag">${esc(r.tag)}</span><span class="st">${esc(r.st)}</span></article>`;
      default: return "";
    }
  };
  today.stream = (rows) => `<div class="stream" role="log" aria-label="Table stream" tabindex="0">${rows.map(today.row).join("")}</div>`;
  today.dock = (d, w, o = {}) => {
    const round = d.round ? `<div class="roundrow"><span>${d.round}</span><span>${esc(d.actor)}</span><span class="pips"><span class="pip${d.pips[0] ? "" : " spent"}">Action</span><span class="pip${d.pips[1] ? "" : " spent"}">Bonus</span></span></div>` : "";
    const mini = w === 390 && d.mini ? `<div class="strip stone one">${esc(d.mini)}</div>` : "";
    const strip = d.strip ? `<div class="strip stone">${esc(d.strip)}</div>` : "";
    const chips = d.chips ? `<div class="chips">${d.chips.map((c) => `<button class="chip">${c}</button>`).join("")}</div>` : "";
    const draft = o.draft ? `<div class="inp has">${esc(o.draft)}</div>` : `<div class="inp">Say something</div>`;
    return `<footer class="dock">${o.pre || ""}${round}${mini}${strip}${chips}${o.mid || ""}<div class="composer"><span class="seat">${esc(o.seat || "Tamsin Vale")}</span>${draft}<button class="btn primary">${o.send || "Send"}</button></div><div class="hint">${esc(d.hint || "")}</div></footer>`;
  };
  today.bnav = () => `<nav class="bnav" aria-label="App"><span>${ico.ask}Ask</span><span>${ico.lib}Library</span><span class="on">${ico.table}Table</span></nav>`;
  /* The whole table as it is today, for one scene. */
  today.app = (s, w, o = {}) => {
    const d = Object.assign({}, s.dock);
    if (w === 390 && s.margin.order) d.mini = s.margin.party.map((p) => `${p.n.split(" ")[0]} ${p.hp}`).join(" · ") + " · Order: " + s.margin.order.slice(0, 3).map((x) => x.n.split(" ")[0]).join(" › ") + "…";
    if (o.chips) d.chips = o.chips;
    return `${today.sidebar()}<div class="app">${today.header(s, o)}<div class="body">${o.stream || today.stream(s.rows)}${o.margin || today.margin(s.margin)}</div>${today.dock(d, w, { seat: s.fixture ? "Bram" : "Tamsin Vale", draft: o.draft, mid: o.mid, send: o.send, pre: o.pre })}${today.bnav()}</div>`;
  };

  /* ---------- theme switch ---------- */
  function theme() {
    const root = document.documentElement;
    let saved = null;
    try { saved = localStorage.getItem("ux-r1-theme"); } catch (e) { /* storage may be blocked */ }
    if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);
    const cur = () => root.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.querySelectorAll("[data-theme-set]").forEach((b) => {
      const sync = () => b.setAttribute("aria-pressed", String(cur() === b.dataset.themeSet));
      b.addEventListener("click", () => {
        root.setAttribute("data-theme", b.dataset.themeSet);
        try { localStorage.setItem("ux-r1-theme", b.dataset.themeSet); } catch (e) { /* ignore */ }
        document.querySelectorAll("[data-theme-set]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      });
      sync();
    });
  }

  /* ---------- page chrome ---------- */
  const PAGES = [["p1-beats.html", "1 Beats"], ["p2-turn.html", "2 Turn banner"], ["p3-where.html", "3 Where am I"], ["p4-shelf.html", "4 Table shelf"], ["p5-shell.html", "5 Shell diet"], ["p6-waiting.html", "6 Waiting"], ["p7-goal.html", "7 Goal and endings"], ["p8-ledger.html", "8 Ledger"], ["margin.html", "Margin, combined"], ["r2-margin.html", "Round 2: chosen margin"]];
  function chrome() {
    const here = location.pathname.split("/").pop() || "index.html";
    const top = document.createElement("header");
    top.className = "doc-top";
    top.innerHTML = `<a class="home" href="index.html">UX review, round 1</a><nav class="pnav" aria-label="Proposals">${PAGES.map(([h, t]) => `<a href="${h}"${h === here ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav><div class="seg" role="group" aria-label="Theme"><button data-theme-set="light">Light</button><button data-theme-set="dark">Dark</button></div>`;
    document.body.prepend(top);
    theme();
  }

  /* ---------- the stage ---------- */
  function frameEl(w, html) {
    const f = document.createElement("div");
    f.className = "frame";
    f.dataset.w = String(w);
    f.innerHTML = html;
    return f;
  }
  function settle(root) {
    root.querySelectorAll(".stream:not([data-top])").forEach((s) => { s.scrollTop = s.scrollHeight; });
    root.querySelectorAll("[data-scroll-to]").forEach((s) => { const t = s.querySelector(s.dataset.scrollTo); if (t) s.scrollTop = (t.offsetParent === s ? t.offsetTop : t.offsetTop - s.offsetTop) - 12; });
  }
  function fit(vp) {
    const f = vp.querySelector(".frame");
    const inner = vp.querySelector(".fit");
    if (!f || !inner) return;
    const w = Number(f.dataset.w), h = w === 390 ? 844 : 800;
    const k = Math.min(1, vp.clientWidth / w);
    inner.style.transform = k < 1 ? `scale(${k})` : "";
    inner.style.width = w + "px";
    vp.style.height = Math.round(h * k) + "px";
  }
  function mount(host, w, html, after) {
    const vp = document.createElement("div");
    vp.className = "vp";
    const inner = document.createElement("div");
    inner.className = "fit";
    inner.appendChild(frameEl(w, html));
    vp.appendChild(inner);
    host.appendChild(vp);
    fit(vp);
    settle(vp);
    if (after) after(vp);
    return vp;
  }
  /*
   * cfg: { el, options:[{id,label,note,render(scene,w),after?}], scenes:[{id,label,src}] }
   * scene objects come from DATA.scenes or from the page.
   */
  function stage(cfg) {
    const el = typeof cfg.el === "string" ? document.querySelector(cfg.el) : cfg.el;
    const st = { opt: cfg.start || cfg.options[cfg.options.length > 1 ? 1 : 0].id, scene: cfg.scenes[0].id, w: 1280 };
    const seg = (name, items, key) => `<div class="grp"><span class="lab">${name}</span><div class="seg" role="group" aria-label="${name}">${items.map((i) => `<button data-k="${key}" data-v="${i.id}">${i.label}</button>`).join("")}</div></div>`;
    el.innerHTML = `<div class="controls">${cfg.options.length > 1 ? seg("Option", cfg.options, "opt") : ""}${cfg.scenes.length > 1 ? seg(cfg.sceneWord || "State", cfg.scenes, "scene") : ""}${seg("Width", [{ id: 1280, label: "Desktop 1280" }, { id: 390, label: "Phone 390" }], "w")}</div><p class="caption"></p><div class="out"></div>`;
    const out = el.querySelector(".out"), cap = el.querySelector(".caption");
    function draw() {
      el.querySelectorAll("button[data-k]").forEach((b) => {
        b.setAttribute("aria-pressed", String(String(st[b.dataset.k]) === b.dataset.v));
        if (b.dataset.k === "opt") b.disabled = false;
      });
      const scene = cfg.scenes.find((s) => s.id === st.scene);
      out.innerHTML = "";
      if (st.w === 1280) {
        const o = cfg.options.find((x) => x.id === st.opt);
        cap.innerHTML = `<b>${o.label}.</b> ${o.note || ""} <span class="small">${scene.src ? "Content: " + scene.src + "." : ""}</span>`;
        mount(out, 1280, o.render(scene, 1280), o.after);
      } else {
        cap.innerHTML = `Every option at 390 × 844, same content. <span class="small">${scene.src ? "Content: " + scene.src + "." : ""}</span>`;
        const row = document.createElement("div");
        row.className = "phones";
        out.appendChild(row);
        cfg.options.forEach((o) => {
          const p = document.createElement("div");
          p.className = "phone";
          p.innerHTML = `<div class="plabel">${o.label}</div>`;
          row.appendChild(p);
          mount(p, 390, o.render(scene, 390), o.after);
          const sh = p.querySelector(".stream");
          if (sh) p.querySelector(".plabel").insertAdjacentHTML("beforeend", ` <span class="small" style="font-weight:400">stream ${sh.clientHeight} px of 844</span>`);
        });
      }
    }
    el.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-k]");
      if (!b) return;
      st[b.dataset.k] = b.dataset.k === "w" ? Number(b.dataset.v) : b.dataset.v;
      draw();
    });
    addEventListener("resize", () => el.querySelectorAll(".vp").forEach(fit));
    draw();
    return { set(k, v) { st[k] = v; draw(); }, state: st };
  }

  document.addEventListener("DOMContentLoaded", chrome);
  /* slide-outs close from their button, the scrim, or Escape */
  const closeSheets = (root) => root.querySelectorAll(".sheet, .scrim").forEach((n) => n.remove());
  document.addEventListener("click", (e) => {
    const hit = e.target.closest && e.target.closest(".sheet .x, .scrim");
    if (hit) closeSheets(hit.closest(".frame") || document);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSheets(document); });

  return { esc, ico, today, stage, mount, fit, settle };
})();
