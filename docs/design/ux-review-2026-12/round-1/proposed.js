/*
 * TASK-0397 round 1 — pieces proposed in this round that more than one page shows.
 * Zone names, edges and distances come from apps/server/seeds/greyhollow-ford.json.
 * Who stands in which zone, and the range bands in the target list, are illustrative:
 * the live table showed neither. Each page says so where it shows them.
 */
window.PRO = (() => {
  const { esc } = KIT;
  const o = (n, x = {}) => Object.assign({ n, life: "unhurt" }, x);
  const fight = {
    /* row 40: Kestrel has acted, it is the player's turn, nothing spent */
    r1: { round: 1, pips: [true, true], me: "HP 13/13 · AC 16", order: [o("Kestrel", { done: true }), o("Tamsin Vale", { act: true, you: true }), o("Goblin with a pot-helm", { foe: true, next: true }), o("Snag", { foe: true }), o("Goblin lookout", { foe: true, life: "dead" }), o("Goblin by the fire", { foe: true }), o("Brother Odo")] },
    /* row 133: round 4, three goblins dead, Kestrel bloodied */
    r4: { round: 4, pips: [true, true], me: "HP 13/13 · AC 16", order: [o("Kestrel", { done: true, life: "bloodied" }), o("Tamsin Vale", { act: true, you: true }), o("Goblin with a pot-helm", { foe: true, life: "dead" }), o("Snag", { foe: true, next: true }), o("Goblin lookout", { foe: true, life: "dead" }), o("Goblin by the fire", { foe: true, life: "dead" }), o("Brother Odo")] }
  };
  const turnOf = (f) => f.order.find((x) => x.act);
  const mk = (x) => x.life === "dead" ? ["†", "dead"] : x.act ? ["▶", "acting"] : x.next ? ["›", "next"] : x.done ? ["✓", "has acted"] : ["", ""];

  const pips = (p) => `<span class="pips"><span class="pip${p[0] ? "" : " spent"}">Action${p[0] ? "" : " <span class=\"small\">spent</span>"}</span><span class="pip${p[1] ? "" : " spent"}">Bonus${p[1] ? "" : " <span class=\"small\">spent</span>"}</span></span>`;
  const banner = (f, opt = {}) => {
    const t = turnOf(f);
    return `<div class="banner" role="status"><span class="rnd">Round ${f.round}</span><span class="turn${t.you ? " you" : ""}">${t.you ? "Your turn" : esc(t.n) + "'s turn"}</span>${pips(f.pips)}<span class="me">${f.me}</span>${t.you && opt.end !== false ? `<button class="btn primary round">End turn</button>` : ""}</div>`;
  };
  const track = (f) => `<ol class="track" aria-label="Turn order">${f.order.map((x) => { const [g, w] = mk(x); return `<li class="${[x.act ? "act" : "", x.done ? "done" : "", x.life === "dead" ? "dead" : "", x.foe ? "foe" : ""].join(" ")}">${g ? `<span aria-hidden="true">${g}</span>` : ""}<span>${esc(x.n)}</span>${x.you ? "<small>you</small>" : ""}${x.life !== "unhurt" ? `<small>${x.life}</small>` : x.next ? "<small>next</small>" : ""}<span class="sr">${w}</span></li>`; }).join("")}</ol>`;
  const orderPanel = (f) => `<section class="stone"><h4 class="section-heading">Turn order · round ${f.round}</h4><ol class="ord2" aria-label="Turn order">${f.order.map((x) => { const [g, w] = mk(x); return `<li class="${[x.act ? "act" : "", x.life === "dead" ? "dead" : "", x.foe ? "foe" : ""].join(" ")}"><span class="mk" title="${w}" aria-hidden="true">${g}</span><span class="nm">${esc(x.n)}${x.you ? " (you)" : ""}</span><span class="lw">${x.life}${x.next ? " · next" : ""}</span></li>`; }).join("")}</ol></section>`;
  const partyPanel = (party) => `<section class="stone"><h4 class="section-heading">Party</h4>${party.map((p) => `<div class="pc"><b>${esc(p.n)}</b><span>${p.c ? esc(p.c) + " · " : ""}HP ${p.hp} · AC ${p.ac}</span></div>`).join("")}</section>`;

  /* zone graph */
  const Z = [
    { id: "near-bank", n: "Near bank", d: 0 },
    { id: "ferry-house", n: "Ferry-house", d: 1, e: "├ " },
    { id: "ferry-house-door", n: "Ferry-house door", d: 2, e: "│ └ " },
    { id: "ferry", n: "Ferry", d: 1, e: "├ " },
    { id: "causeway", n: "Causeway", d: 1, e: "└ " },
    { unseen: true, d: 2, e: "  └ ", t: "a way not yet seen" },
    { id: "reed-camp", n: "Reed camp", d: 3, e: "    └ " }
  ];
  const E = [["near-bank", "ferry-house"], ["near-bank", "ferry"], ["near-bank", "causeway"], ["ferry-house", "ferry-house-door"], ["causeway", "reed-marsh"], ["reed-marsh", "reed-camp"]];
  const dist = (from) => { const d = { [from]: 0 }, q = [from]; while (q.length) { const a = q.shift(); for (const [x, y] of E) for (const [u, v] of [[x, y], [y, x]]) if (u === a && !(v in d)) { d[v] = d[a] + 1; q.push(v); } } return d; };
  const places = {
    causeway: { here: "causeway", who: { "near-bank": "Brother Odo, Kestrel, Wenna Marsh", causeway: "Tamsin Vale" } },
    camp: { here: "reed-camp", who: { "near-bank": "Wenna Marsh", "reed-camp": "Tamsin Vale, Kestrel, Brother Odo · Snag · 3 dead" } },
    start: { here: "near-bank", who: { "near-bank": "Tamsin Vale, Brother Odo, Kestrel, Wenna Marsh" } }
  };
  const zoneGraph = (pl, opt = {}) => {
    const d = dist(pl.here);
    return `<ol class="zg${opt.big ? " big" : ""}" aria-label="Zones">${Z.map((z) => z.unseen
      ? `<li style="--ind:${z.e.length * 7}px"><span class="elbow" aria-hidden="true">${z.e}</span><span class="unseen">${z.t}</span></li>`
      : `<li class="${z.id === pl.here ? "here" : ""}" style="--ind:${(z.e || "").length * 7}px"><span class="elbow" aria-hidden="true">${z.e || ""}</span><button data-move="${z.id}" ${z.id === pl.here ? 'aria-current="location"' : `aria-label="Draft a move to ${z.n}"`}>${z.id === pl.here ? "" : `<span class="step">${d[z.id]} ${d[z.id] === 1 ? "step" : "steps"}</span>`}<span class="zn">${z.n}</span>${pl.who[z.id] ? `<span class="who">${esc(pl.who[z.id])}</span>` : ""}</button></li>`).join("")}</ol>`;
  };
  const zonePanel = (pl) => `<section class="stone"><h4 class="section-heading">Where</h4>${zoneGraph(pl)}<button class="btn ghost" style="margin-top:8px;width:100%;justify-content:center" data-open-map>${KIT.ico.map}Open map</button></section>`;
  /* clicking a zone drafts into that frame's composer; nothing is sent */
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-move]");
    if (!b) return;
    const f = b.closest(".frame"); if (!f) return;
    const inp = f.querySelector(".composer .inp"), hint = f.querySelector(".hint");
    if (inp) { inp.textContent = "/move #" + b.dataset.move; inp.classList.add("has"); }
    if (hint) hint.textContent = "Drafted, not sent. Enter sends it.";
  });

  /* scene card */
  const clock = (c) => `<div class="clock stone-chip"><span>${esc(c.t)}</span><span class="segs" role="img" aria-label="${c.n} of ${c.of}">${Array.from({ length: c.of }, (_, i) => `<i class="${i < c.n ? "on" : ""}"></i>`).join("")}<span>${c.n}/${c.of}</span></span></div>`;
  const sceneCard = () => `<section class="scard parchment-mottle"><h4 class="section-heading">The goal</h4><p class="goal">${esc(DATA.goal)}</p>${DATA.clocks.filter((c) => c.pub).map(clock).join("")}</section>`;

  /* target lists */
  const targetToday = () => `<div class="tlist" role="listbox" aria-label="Targets"><div class="flat">${DATA.targets.map((t, i) => { const [n, id, hw] = t.split("|"); return `<div role="option" aria-selected="${i === 0}">${esc(n)} ${id}${hw ? " (" + hw + ")" : ""}</div>`; }).join("")}</div></div>`;
  const opt = (n, bd, hw, sel, cls = "") => `<div role="option" aria-selected="${!!sel}" class="${cls}"><span>${esc(n)}</span><span class="bd">${bd}</span><span class="hw">${hw}</span></div>`;
  const targetGrouped = () => `<div class="tlist" role="listbox" aria-label="Targets">
    <div class="gh">Foes in reach</div>${opt("Goblin with a pot-helm", "engaged", "unhurt", true)}
    <div class="gh">Foes out of reach of a longsword</div>${opt("Goblin by the fire", "near · out of reach", "unhurt")}${opt("Snag", "near · out of reach", "unhurt")}
    <div class="gh">Allies</div>${opt("Kestrel", "near", "unhurt")}${opt("Brother Odo", "far", "unhurt")}
    <div class="gh">Not in the fight, or down</div>${opt("Goblin lookout", "", "† dead", false, "off")}${opt("Pell Marsh", "", "not here", false, "off")}${opt("Wenna Marsh", "", "not here", false, "off")}</div>`;

  /* scenes shared by P2, P3, P7 and the combined margin */
  const O = DATA.scenes.open;
  const allChips = ["Attack", "Cast", "Dash", "Dodge", "Disengage", "Hide", "Help", "Search", "Move", "End turn"];
  const lifeR1 = O.margin.life.map(([n, w]) => [n, n === "Goblin with a pot-helm" ? "unhurt" : w]);
  const base = { mode: "Turn mode · Your turn", turn: "you" };
  const yourTurn = Object.assign({}, base, {
    id: "turn", label: "Your turn", src: "rows 21–40, before the attack", fight: fight.r1,
    rows: O.rows.slice(0, 20),
    margin: Object.assign({}, O.margin, { life: lifeR1 }),
    dock: { round: "Round 1", actor: "Tamsin Vale", pips: [true, true], strip: O.dock.strip, chips: allChips, hint: "Enter commits your turn" }
  });
  const target = Object.assign({}, yourTurn, { id: "target", label: "Choosing a target", src: "the Attack chip pressed on the same turn", draft: "/attack @", list: true });
  const r4 = Object.assign({}, base, {
    id: "r4", label: "Round 4", src: "rows 126–133", fight: fight.r4,
    rows: [
      { k: "talk", who: "Kestrel", t: "Three's unlucky for you too, goblin." },
      { k: "card", who: "Kestrel", t: "/attack @goblin-4 with Shortsword -- Kestrel finishes what she started, driving the shortsword home.", foot: "Committed by Kestrel. Outcome: applied" },
      { k: "roll", sum: "Kestrel — Shortsword vs Goblin by the fire: critical hit", d: ["d20: 20", "Modifier +5, total 25 vs AC 12", "Critical hit (25 vs AC 12)", "Damage: d6: 2, 6 = 11"] },
      { k: "plain", t: "Goblin by the fire is dead." },
      { k: "div", t: "Your turn" },
      { k: "narr", p: DATA.N.n131 },
      { k: "plain", t: "Reach: engaged, melee" },
      { k: "plain", t: "State: Kestrel's action is done. It is Tamsin Vale's turn." }
    ],
    margin: { party: DATA.party("3/9"), order: DATA.order1.map((n, i) => ({ n, act: i === 1, you: i === 1, next: i === 3 })), life: [["Tamsin Vale", "unhurt"], ["Brother Odo", "unhurt"], ["Kestrel", "bloodied"], ["Snag", "unhurt"], ["Goblin with a pot-helm", "dead"], ["Goblin lookout", "dead"], ["Goblin by the fire", "dead"]], zones: DATA.zones, cond: "Conditions: none." },
    dock: { round: "Round 4", actor: "Tamsin Vale", pips: [true, true], strip: O.dock.strip, chips: allChips, hint: "Enter commits your turn" }
  });

  const crit = {
    id: "crit", label: "A critical hit", src: "rows 85–90, round 2", mode: "Turn mode · Brother Odo's turn",
    margin: { party: DATA.party("3/9"), order: DATA.order1.map((n, i) => ({ n, act: i === 6, you: i === 1, next: i === 0 })), life: [["Tamsin Vale", "unhurt"], ["Brother Odo", "unhurt"], ["Kestrel", "bloodied"], ["Snag", "unhurt"], ["Goblin with a pot-helm", "dead"], ["Goblin lookout", "dead"], ["Goblin by the fire", "unhurt"]], zones: DATA.zones, cond: "Conditions: none." },
    dock: { round: "Round 2", actor: "Brother Odo", pips: [true, true], strip: "Tamsin Vale · HP 13/13 · AC 16 · Conditions: none · Turn: Brother Odo", hint: "" },
    rows: [
      { k: "plain", t: "Reach: engaged, melee" }, { k: "plain", t: "State: It is Goblin by the fire's turn." },
      { k: "roll", sum: "Goblin by the fire — Dagger vs Kestrel: critical hit", d: ["d20: 20", "Modifier +4, total 24 vs AC 14", "Critical hit (24 vs AC 14)", "Damage: d4: 3, 1 = 6"] },
      { k: "plain", t: "Kestrel: HP 9 → 3 (damage)." }, { k: "div", t: "Brother Odo's turn" }, { k: "narr", p: DATA.N.n90 }
    ],
    mark: { at: 2, n: 2, html: `<div class="mark"><span class="mh"><span aria-hidden="true">✦</span> Critical hit on Kestrel</span><span>Goblin by the fire drives its dagger home. Kestrel is bloodied.</span><span class="mf">24 vs AC 14 · 6 damage · Kestrel HP 9 → 3</span></div>` }
  };
  const scenes = { yourTurn, target, r4, crit };

  return { scenes, fight, banner, track, orderPanel, partyPanel, zoneGraph, zonePanel, places, sceneCard, clock, targetToday, targetGrouped, pips };
})();
