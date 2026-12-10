/*
 * TASK-0397 round 1 — real copy.
 * Every string here comes from the live table 5ab0b173 on vm-104 (build 77b121d6) or from the
 * turn-mode-combat fixture. See ../evidence-stream-5ab0b173.md. `rows` is the stream as it
 * renders today, in today's order. `beats` holds the same facts, grouped by who acted.
 * Wording marked `label:` is new: it is what the proposal would render from the Intent's fields.
 */
window.DATA = (() => {
  const N = {
    n31: ["Tamsin pushes past the last stand of reeds, blade low, and the marsh opens into a hollow trampled flat — old fire-ash, a stake driven deep with frayed cord still knotted round it, and the glint of something small and wet half-buried in the mud.", "A shape uncoils from the shadow of a fallen log, too quick for a trick of light, and a second answers it from higher ground, chittering low.", "The reeds behind her rustle, wrong-way, closing."],
    n11: ["Tamsin ducks past Wenna into the ferry-house, boots scuffing through drifted silt and old nets.", "She traces the frayed rope up to its mooring post, finds gouges where it was sawn rather than snapped — deliberate, hurried.", "Wenna's breath catches at the sight of the stick.", "\"That's his,\" she says, voice cracking through her count, \"he never goes anywhere without it.", "Old water, he didn't just wander.\""],
    n18: ["The planks shift and groan with the river's pull beneath her boots.", "Wenna follows her with her eyes, boathook gripped tight, counting under her breath — one, two, three — before calling after her, voice thin against the water's hiss: \"Mind the reeds past the span, old water don't warn twice.\"", "The amber light thins toward the causeway's far end, where the reeds stand unnaturally still, waiting on the wrong side of the current."],
    n38: ["Kestrel takes aim at the goblin lookout chittering from the high ground and lets an arrow fly.", "Kestrel's bowstring snaps taut and sings.", "The arrow crosses the hollow in a blink, catching the lookout mid-chitter — it jerks backward off its perch on the fallen log, pot-helm clattering against stone as it slides into the mud and goes still.", "The chittering cuts off sharp.", "For a heartbeat the reed camp holds its breath, ash and firelight flickering over the dead goblin's open eyes.", "Then the goblin by the fire snarls, scrambling for its blade, and the pot-helmed one near the stake wheels toward Kestrel with a guttural shout, reeds hissing as more shapes stir unseen in the dark beyond the firelight."],
    n43: ["Tamsin surges past the stake and the dead lookout's sprawl, closing the gap before the pot-helmed goblin can finish its shout.", "Her longsword comes around in a tight arc, catching the creature across the shoulder where its crude armor gaps.", "The blade bites deep, and the goblin reels back with a strangled yelp, pot-helm slipping askew over one eye.", "Dark blood runs down its arm, soaking into the ash underfoot.", "It staggers but keeps its feet, snarling through bared teeth, murder in its eyes even as it bleeds.", "Behind it, the goblin by the fire finally wrenches its blade free, and the reeds keep hissing with movement unseen."],
    n51: ["Tamsin steadies herself over the wounded goblin and lets her turn close, blade still dripping, breath held.", "The pot-helmed goblin answers with a snarl, pivoting past her toward Kestrel on the high ground, scimitar flashing up in a wild arc meant to silence the bow that felled its kin.", "The blow goes wide, cutting only smoke and firelight, and Kestrel flinches back from the near miss, bowstring humming against bare air.", "Across the hollow, Snag's beady eyes flick toward the fight, counting the goblins still standing, the clapper-strap creaking at his belt as he shifts his weight, waiting his moment to strike."],
    n57: ["Snag darts from the reed shadow with a sing-song cackle, scimitar flashing toward Kestrel.", "\"Big-feet, big-feet, bleed for Snag!\" he crows, clapper-strap bouncing at his belt as he lunges.", "But his footing slips on the trampled mud near the stake, and the blade sweeps wide, cutting only smoke and firelight above Kestrel's shoulder.", "Kestrel jerks back from the near-miss, bowstring humming against empty air.", "Snag hisses in frustration, yellow eyes darting toward the goblin by the fire, who still grips its blade and watches the hollow, waiting for its moment to join the fray as the reeds behind them rustle on, unseen and restless."],
    n63: ["The goblin by the fire breaks from its crouch at last, darting low under the firelight and driving its dagger up into Kestrel's side before anyone can call a warning.", "The blade finds the gap in her guard, and she rocks back on her heel, breath catching, reeling from the blow's weight.", "Snag cackles from the mud, clapper-strap jouncing. \"Three down, big-feet! Snag counts good!\"", "Somewhere beyond the reeds Wenna's voice carries thin and sharp — \"Pell, stay low, old water!\" — and Pell answers too loud, trying to sound braver than he feels: \"I'm not scared, Gran!\"", "Firelight shivers over the trampled hollow."],
    n137: ["Tamsin wheels from the fallen goblins and bears down on Snag himself, longsword flashing through the smoke before the clapper-strap-wearing goblin can scramble deeper into the reeds.", "The blade catches him square, biting deep, and his sing-song taunts die in a ragged gurgle.", "\"Snag counts... not true...\" he manages, eyes wide with sudden, final understanding, before he crumples into the mud beside his fire-brothers.", "The reeds go still.", "Wenna's breath breaks into something like a sob of relief, clutching Pell's shoulder hard enough to make him wince. \"By the old water, it's done,\" she whispers.", "Pell lowers his spear at last, staring at the heap of dead goblins, chest still heaving, the red rag on his spear trembling in the sudden quiet."],
    n90: ["The goblin by the fire finally breaks, no longer waiting its turn among the dead.", "It darts in low, firelight sliding off its crooked blade, and drives the dagger up under Kestrel's ribs with brutal, perfect aim — no glancing blow this time, but a strike that finds everything soft.", "Kestrel staggers, knees buckling as the wound tears deep, reeling from the weight of it before she catches herself against the mud.", "Snag shrieks delight from the reeds, clapper-strap jouncing. \"Snag counts true! Big-feet falls soon!\"", "Beyond the firelight Wenna's voice cracks sharp with fear — \"Pell, get back, by the old water!\" — and Pell answers, too loud, trying to sound brave: \"She's still standing, Gran! She's still standing!\""],
    n131: ["Kestrel means to finish what she started, driving her shortsword home into the goblin by the fire.", "Kestrel surges forward one last time, ignoring the slash still weeping at her side, and puts everything into the thrust.", "The shortsword punches clean through, and this time the goblin by the fire has no twist left in it — the blade finds true, and the creature drops without another sound, dagger spilling from slack fingers into the mud.", "Snag's count stutters into a wail from the reeds, clapper-strap jerking as he scrambles back. \"Three down — not true, not true! Snag's fire-brother gone!\"", "Wenna's breath catches sharp with relief, and Pell lowers his spear an inch, chest heaving, eyes wide on the fallen goblin and the ferrywoman's granddaughter still standing."]
  };

  const party = (k) => [
    { n: "Tamsin Vale", c: "Fighter 1", hp: "13/13", ac: 16, you: true },
    { n: "Brother Odo", c: "Cleric 1", hp: "10/10", ac: 16 },
    { n: "Kestrel", c: "Rogue 1", hp: k || "9/9", ac: 14 }
  ];
  const zones = ["Near bank", "Ferry-house", "Ferry-house door", "Ferry", "Causeway", "Reed camp"];
  const order1 = ["Kestrel", "Tamsin Vale", "Goblin with a pot-helm", "Snag", "Goblin lookout", "Goblin by the fire", "Brother Odo"];

  const scenes = {
    /* rows 6–15 */
    check: {
      label: "A check",
      src: "rows 6–15, free mode",
      mode: "Free mode",
      margin: { party: party("9/9"), order: null, life: null, zones, cond: "Conditions: none." },
      dock: { strip: "Tamsin Vale · HP 13/13 · AC 16 · Conditions: none · Turn: free play", hint: "" },
      rows: [
        { k: "talk", who: "Brother Odo", t: "Easy now, Wenna — the reeds moving against current, that smells of goblin work, not drowning. They'll have taken your Pell for ransom, not revenge. The old saying goes, 'a goblin's grip opens for gold.' We'll get him back breathing." },
        { k: "talk", who: "Kestrel", t: "Or they'll want a lookout dead first — goblins post one high up, and we're standing in plain sight." },
        { k: "talk", who: "Tamsin Vale", t: "I climb the bell tower and look at the cut rope up close." },
        { k: "confirm", t: "Tamsin climbs the bell tower to examine the cut rope up close.", tag: "Check", st: "Confirmed" },
        { k: "roll", sum: "Tamsin Vale — Investigation 14 ✓ success at a cost", d: ["d20: 14", "Total 14 vs DC 15", "Success at a cost (14 vs DC 15)"] },
        { k: "narr", p: N.n11 },
        { k: "plain", t: "Deed: Tamsin Vale: /check investigation #ferry-house" },
        { k: "plain", t: "DM ruling: accept: Searching the ferry house for clues is plausible; clutter and faded traces make it a fair challenge." },
        { k: "plain", t: "Difficulty: medium" },
        { k: "plain", t: "State: Anyone may act." }
      ],
      beats: [
        { k: "talk", who: "Brother Odo", t: "Easy now, Wenna — the reeds moving against current, that smells of goblin work, not drowning. They'll have taken your Pell for ransom, not revenge. The old saying goes, 'a goblin's grip opens for gold.' We'll get him back breathing." },
        { k: "talk", who: "Kestrel", t: "Or they'll want a lookout dead first — goblins post one high up, and we're standing in plain sight." },
        { k: "beat", who: "Tamsin Vale", you: true, says: "I climb the bell tower and look at the cut rope up close.",
          deed: "Tamsin climbs the bell tower to examine the cut rope up close.",
          facts: [{ label: "Investigation", total: "14", vs: "DC 15", res: "success at a cost", g: "cost" }],
          changes: [],
          why: ["d20: 14", "Total 14 vs DC 15", "Difficulty: medium", "DM ruling: accept. Searching the ferry house for clues is plausible; clutter and faded traces make it a fair challenge.", "Sent as /check investigation #ferry-house"],
          narr: N.n11, state: "Anyone may act." }
      ]
    },

    /* rows 21–46 */
    open: {
      label: "The fight opens",
      src: "rows 21–46, turn mode",
      mode: "Turn mode · Your turn",
      turn: "you",
      margin: { party: party("9/9"), order: order1.map((n, i) => ({ n, act: i === 1, you: i === 1, next: i === 2 })), life: [["Tamsin Vale", "unhurt"], ["Brother Odo", "unhurt"], ["Kestrel", "unhurt"], ["Snag", "unhurt"], ["Goblin with a pot-helm", "hurt"], ["Goblin lookout", "dead"], ["Goblin by the fire", "unhurt"]], zones, cond: "Conditions: none." },
      dock: { round: "Round 1", actor: "Tamsin Vale", pips: [false, true], strip: "Tamsin Vale · HP 13/13 · AC 16 · Conditions: none · Turn: Tamsin Vale (you)", chips: ["Move", "End turn"], hint: "Enter commits your turn" },
      rows: [
        { k: "talk", who: "Tamsin Vale", t: "I follow the causeway into the reed marsh, sword drawn, looking for Pell." },
        { k: "roll", sum: "Tamsin Vale — initiative 17", d: ["d20: 15", "Modifier +2, total 17"] },
        { k: "roll", sum: "Brother Odo — initiative 3", d: ["d20: 3", "Total 3"] },
        { k: "roll", sum: "Kestrel — initiative 19", d: ["d20: 16", "Modifier +3, total 19"] },
        { k: "roll", sum: "Snag — initiative 8", d: ["d20: 6", "Modifier +2, total 8"] },
        { k: "roll", sum: "Goblin with a pot-helm — initiative 9", d: ["d20: 7", "Modifier +2, total 9"] },
        { k: "roll", sum: "Goblin lookout — initiative 4", d: ["d20: 2", "Modifier +2, total 4"] },
        { k: "roll", sum: "Goblin by the fire — initiative 4", d: ["d20: 2", "Modifier +2, total 4"] },
        { k: "plain", t: "Initiative: Kestrel, Tamsin Vale, Goblin with a pot-helm, Snag, Goblin lookout, Goblin by the fire, Brother Odo" },
        { k: "div", t: "Kestrel's turn" },
        { k: "narr", p: N.n31 },
        { k: "plain", t: "State: The fight begins. It is Kestrel's turn." },
        { k: "talk", who: "Kestrel", t: "Told you — there's your lookout on the high ground." },
        { k: "card", who: "Kestrel", t: "/attack @goblin-3 with Shortbow -- Kestrel puts an arrow into the goblin lookout chittering from the high ground.", foot: "Committed by Kestrel. Outcome: applied" },
        { k: "roll", sum: "Kestrel — Shortbow vs Goblin lookout: hit", d: ["d20: 16", "Modifier +5, total 21 vs AC 12", "Hit (21 vs AC 12)", "Damage: d6: 6 = 9"] },
        { k: "plain", t: "Goblin lookout is dead." },
        { k: "div", t: "Your turn" },
        { k: "narr", p: N.n38 },
        { k: "plain", t: "Reach: engaged, normal" },
        { k: "plain", t: "State: Kestrel's action is done. It is Tamsin Vale's turn." },
        { k: "roll", sum: "Tamsin Vale — Longsword vs Goblin with a pot-helm: hit", d: ["d20: 14", "Modifier +5, total 19 vs AC 15", "Hit (19 vs AC 15)", "Damage: d8: 1 = 4"] },
        { k: "own", t: "/attack @goblin-2 with Longsword" },
        { k: "narr", p: N.n43 },
        { k: "plain", t: "Deed: Tamsin Vale: /attack @goblin-2 with Longsword" },
        { k: "plain", t: "Reach: engaged, melee" },
        { k: "plain", t: "State: It is Tamsin Vale's turn." }
      ],
      beats: [
        { k: "talk", who: "Tamsin Vale", t: "I follow the causeway into the reed marsh, sword drawn, looking for Pell." },
        { k: "init", order: [["Kestrel", 19], ["Tamsin Vale", 17], ["Goblin with a pot-helm", 9], ["Snag", 8], ["Goblin lookout", 4], ["Goblin by the fire", 4], ["Brother Odo", 3]],
          why: ["Kestrel d20 16 +3", "Tamsin Vale d20 15 +2", "Goblin with a pot-helm d20 7 +2", "Snag d20 6 +2", "Goblin lookout d20 2 +2", "Goblin by the fire d20 2 +2", "Brother Odo d20 3"] },
        { k: "scene", narr: N.n31, state: "The fight begins. It is Kestrel's turn." },
        { k: "beat", who: "Kestrel", says: "Told you — there's your lookout on the high ground.",
          deed: "Kestrel puts an arrow into the goblin lookout chittering from the high ground.",
          facts: [{ label: "Shortbow", target: "Goblin lookout", total: "21", vs: "AC 12", res: "hit", g: "hit", dmg: "9" }],
          changes: [{ t: "Goblin lookout is dead", g: "dead" }],
          why: ["d20: 16", "Modifier +5, total 21 vs AC 12", "Damage: d6: 6 = 9", "Reach: engaged, normal", "Sent as /attack @goblin-3 with Shortbow"],
          narr: N.n38, state: "Kestrel's action is done. It is Tamsin Vale's turn." },
        { k: "beat", who: "Tamsin Vale", you: true,
          deed: "attacks Goblin with a pot-helm with Longsword.", label: true,
          facts: [{ label: "Longsword", target: "Goblin with a pot-helm", total: "19", vs: "AC 15", res: "hit", g: "hit", dmg: "4" }],
          changes: [{ t: "Goblin with a pot-helm: hurt", g: "hurt" }],
          why: ["d20: 14", "Modifier +5, total 19 vs AC 15", "Damage: d8: 1 = 4", "Reach: engaged, melee", "Sent as /attack @goblin-2 with Longsword"],
          narr: N.n43, state: "It is Tamsin Vale's turn." }
      ]
    },

    /* rows 47–65 */
    monsters: {
      label: "A monster round",
      src: "rows 47–65, turn mode",
      mode: "Turn mode · Brother Odo's turn",
      margin: { party: party("4/9"), order: order1.map((n, i) => ({ n, act: i === 6, you: i === 1, next: i === 0 })), life: [["Tamsin Vale", "unhurt"], ["Brother Odo", "unhurt"], ["Kestrel", "bloodied"], ["Snag", "unhurt"], ["Goblin with a pot-helm", "hurt"], ["Goblin lookout", "dead"], ["Goblin by the fire", "unhurt"]], zones, cond: "Conditions: none." },
      dock: { round: "Round 1", actor: "Brother Odo", pips: [true, true], strip: "Tamsin Vale · HP 13/13 · AC 16 · Conditions: none · Turn: Brother Odo", hint: "" },
      rows: [
        { k: "div", t: "DM's turn" },
        { k: "own", t: "/end" },
        { k: "roll", sum: "Goblin with a pot-helm — Scimitar vs Kestrel: miss", d: ["d20: 3", "Modifier +4, total 7 vs AC 14", "Miss (7 vs AC 14)"] },
        { k: "div", t: "DM's turn" },
        { k: "narr", p: N.n51 },
        { k: "plain", t: "Deed: Tamsin Vale: /end" },
        { k: "plain", t: "Reach: engaged, melee" },
        { k: "plain", t: "State: It is Snag's turn." },
        { k: "roll", sum: "Snag — Scimitar vs Kestrel: miss", d: ["d20: 3", "Modifier +4, total 7 vs AC 14", "Miss (7 vs AC 14)"] },
        { k: "div", t: "DM's turn" },
        { k: "narr", p: N.n57 },
        { k: "plain", t: "Reach: engaged, melee" },
        { k: "plain", t: "State: It is Goblin by the fire's turn." },
        { k: "roll", sum: "Goblin by the fire — Dagger vs Kestrel: hit", d: ["d20: 14", "Modifier +4, total 18 vs AC 14", "Hit (18 vs AC 14)", "Damage: d4: 3 = 5"] },
        { k: "plain", t: "Kestrel: HP 9 → 4 (damage)." },
        { k: "div", t: "Brother Odo's turn" },
        { k: "narr", p: N.n63 },
        { k: "plain", t: "Reach: engaged, melee" },
        { k: "plain", t: "State: It is Brother Odo's turn." }
      ],
      beats: [
        { k: "note", t: "You end your turn." },
        { k: "beat", who: "The goblins", foe: true, group: true,
          deed: "go for Kestrel, three in a row.", label: true,
          facts: [
            { who: "Goblin with a pot-helm", label: "Scimitar", target: "Kestrel", total: "7", vs: "AC 14", res: "miss", g: "miss" },
            { who: "Snag", label: "Scimitar", target: "Kestrel", total: "7", vs: "AC 14", res: "miss", g: "miss" },
            { who: "Goblin by the fire", label: "Dagger", target: "Kestrel", total: "18", vs: "AC 14", res: "hit", g: "hit", dmg: "5" }
          ],
          changes: [{ t: "Kestrel HP 9 → 4", g: "hurt" }],
          why: ["Goblin with a pot-helm: d20 3, +4, total 7 vs AC 14", "Snag: d20 3, +4, total 7 vs AC 14", "Goblin by the fire: d20 14, +4, total 18 vs AC 14. Damage: d4: 3 = 5", "Reach: engaged, melee"],
          narrParts: [N.n51, N.n57, N.n63], state: "It is Brother Odo's turn." }
      ]
    },

    /* turn-mode-combat fixture, row 9 */
    refusal: {
      label: "A refusal",
      src: "row 9 of the turn-mode-combat fixture (a different table: Ana and Bram)",
      mode: "Free mode",
      fixture: true,
      margin: { party: [{ n: "Ana", c: "", hp: "12/12", ac: 15 }, { n: "Bram", c: "", hp: "10/10", ac: 14, you: true }], order: null, life: null, zones: null, cond: "Conditions: none." },
      dock: { strip: "Bram · HP 10/10 · AC 14 · Conditions: none · Turn: free play", hint: "" },
      rows: [
        { k: "card", who: "Bram", t: "Bram throws a handaxe at the goblin.", foot: "Committed by Bram. Outcome: refused (D20_TERM_REQUIRED)" }
      ],
      beats: [
        { k: "beat", who: "Bram", you: true, refused: true,
          deed: "Bram throws a handaxe at the goblin.",
          facts: [{ label: "", res: "not resolved", g: "refused" }],
          changes: [],
          refusal: "This attack needs a d20 roll, and none came with it. Nothing changed. Send it again as an attack.",
          why: ["Engine code: D20_TERM_REQUIRED", "Committed by Bram"],
          narr: null, state: null }
      ]
    }
  };

  return { N, scenes, party, zones, order1,
    goal: "Find out who silenced the ferry bell at Greyhollow Ford and get the ferry crossing again before full dark.",
    clocks: [
      { t: "Full dark falls on the ford", n: 0, of: 4, note: "When full, the river-things rise; the scene's failure condition is near.", pub: true },
      { t: "The reed-camp is alerted", n: 0, of: 3, note: "When full, the goblins ambush the party on the causeway instead of waiting at camp.", pub: false }
    ],
    room: { title: "Greyhollow Ford", desc: "A slate-roofed ferry-house on stilts above a brown, fast river. A bell tower on the ferry-house; its rope hangs cut a yard above the floor. A flat ferry chained to the near bank; the far bank is lost in reeds. A causeway of sunk timbers runs downriver into a reed marsh.", ways: "Ways on: causeway downriver, ferry", pty: "Party: Tamsin Vale HP 13/13 AC 16, Brother Odo HP 10/10 AC 16, Kestrel HP 3/9 AC 14" },
    targets: ["Brother Odo|odo|unhurt", "Goblin by the fire|goblin-4|unhurt", "Goblin lookout|goblin-3|dead", "Goblin with a pot-helm|goblin-2|unhurt", "Kestrel|kestrel|unhurt", "Tamsin Vale|tamsin|unhurt", "Pell Marsh|pell|", "Snag|snag|", "Snag|snag|", "Wenna Marsh|wenna|", "DM||"]
  };
})();
