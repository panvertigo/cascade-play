class Component extends DCLogic {
  init() {
    if (this._ok) return;
    this._ok = true;
    this.frame = 0; this.reduced = false; this.G = 40;
    this.CUV = 0.0058; this.W_CREST = 0.02;
    this.PRIME_S = 1.5; this.PEAK = 0.7; this.WS = 0.7; this.PACE = 0.33; this.WEIGHT = 1; this.XW = 0.75; if (this.COND === undefined) this.COND = 0.3; if (this.BRM === undefined) this.BRM = 0.5; this.SCAR = 1800; this.FRZ = 120; this.SLOWT = 0.8; this.SOAK = 1; this.JEL = 1; this.DRIFT = 1; this.MOOD = 1; this.WALL = 360; this.CHIP = 0.24; this.REACH = 0.5; this.BITE = 1.8; this.TOUGH = 1; this.START = 1; this.STRAY = 5; this.CLEAN = 0.03; this.PULLV = 2.5; this.WCAP = 85; if (this.noDebris === undefined) this.noDebris = true; if (this.noSparkGlow === undefined) this.noSparkGlow = true; this.DENS = this.DENS || 4; this.REST = 120; this.aid = this.aid || { trail: true }; this.obsOn = this.obsOn || { mirror: true, beacon: true, pool: true }; this.GOAL = 0.45; this.RESPAWN = 120; this.HEAL = 0.0009; this.MAXPULL = 0.55; this.CH_DECAY = 0.0025; this.CH_GAIN = 0.3; this.WGAIN = 0.04; this.HDMG = 0.35; this.HEATB = 0.5; this.FUELDECAY = 0.65; this.SKB = 0.5; this.CMB = 0.25; this.SKF = 0.05; this.FEED = 0.15; this.PAUSE = 10; this.PRIME_MIN = 0.28; this.SINGE = 0.1; this.SPARKD = 0.4; this.ZSM = 1; this.HSTOP = 2; this.SAT = 0.6; this.CULL = 0; this.MAXSTEP = 3; this.WLOOK = 1; this.MEETN = 1; this.DTSNAP = 1; this.BATCH = 1; this.WNEAR = 0;
    this.variant = 9; const BASE = { rotate: 1, regrow: 1, stones: 1 }, A = (o) => Object.assign({}, BASE, o);
    this.VARS = [BASE, {}, {}, {}, A({ turing: 1 }), A({ ratio: 1 }), A({ pulse: 1 }), A({ sunflower: 1 }), A({ tendrils: 1 }), A({ turing: 1, sunflower: 1, tendrils: 1 })];
    this.VNOTE = ['Rings turn at their own speeds, three walls block fire except at their gaps, and empty patches go green and grow back.', 'The inner rings turn at different speeds, a few very fast. Webs shear apart, so a primed line only lines up for a moment.', 'Empty regions slowly glow green, then grow back on their own. Big clears have to be finished fast.', 'Turning rings and regrowth, plus three blank walls, each 70% of a ring. Fire only gets through the gaps, so wait for them to line up.', 'Holes heal as creeping spots and stripes, grown by reaction-diffusion from the living edges.', 'Rings spin at 1, 2, 3 and 5 times a base speed. The wall gaps line up on a beat (first at 6 seconds, then every 16). They glow gold when aligned.', 'Dots pulse like a heartbeat and slowly fall into step. Pulsing regions resist fire. Any wave scrambles the rhythm, so break it, then burn.', 'Big holes sprout a seed that regrows the dots in a sunflower spiral, one at a golden angle (137.5°) after another.', 'Green tendrils creep from the living edge into holes, regrowing dots as they go. Burn the dot a tendril grows from, or cross it with a pulled wave, to kill the whole branch.', 'Turing edges, sunflower seeds and tendrils all heal at once. Where they overlap, healing stacks and those patches glow brighter and close fast.'];
    // Plant greens: each is a blend, purely for looks (no game meaning). mix: [share, hue, sat, light]; body: the soft mass drifts between two tones.
    this.GREENS = [
      { name: 'Begonia', mix: [[0.52, 156, 42, 42], [0.28, 112, 24, 68], [0.2, 330, 36, 58]], body: ['30,82,62', '84,42,72'] },
      { name: 'Conservatory', mix: [[0.5, 158, 46, 38], [0.35, 108, 24, 66], [0.15, 60, 42, 60]], body: ['30,80,66', '70,80,44'] },
      { name: 'Patina', mix: [[0.56, 160, 34, 60], [0.28, 186, 48, 38], [0.16, 16, 48, 68]], body: ['26,92,84', '70,62,74'] },
      { name: 'Celadon', mix: [[0.6, 152, 32, 66], [0.28, 172, 46, 40], [0.12, 74, 48, 76]], body: ['34,92,80', '52,84,58'] },
      { name: 'Tidepool', mix: [[0.5, 168, 42, 56], [0.3, 194, 48, 42], [0.2, 138, 48, 78]], body: ['16,84,80', '34,64,100'] },
      { name: 'Eucalyptus', mix: [[0.55, 142, 16, 64], [0.25, 176, 42, 38], [0.2, 168, 12, 82]], body: ['54,88,76', '62,74,92'] },
    ]; if (this.GREEN === undefined) this.GREEN = 0;
    this.KINDS = { ember: { hue: 24 }, prism: { hue: 280 }, frost: { hue: 200 }, echo: { hue: 330 }, gold: { hue: 46 } };
    this.build();
    this.newSheet();
    this.setCanvas = (el) => {
      if (!el || this.cv === el) return;
      this.cv = el;
      el.addEventListener('pointerdown', (e) => this.down(e));
      el.addEventListener('pointermove', (e) => this.move(e));
      el.addEventListener('pointerup', (e) => this.up(e));
      el.addEventListener('pointercancel', (e) => this.up(e));
      el.addEventListener('contextmenu', (e) => e.preventDefault());
    };
    this.hd = { reset: () => { this.demo = null; this.newSheet(); this.forceUpdate(); }, watch: () => { this.startDemo(); this.forceUpdate(); } };
    this.SL = [
      { label: 'Spread speed', min: 0.25, max: 3, step: 0.25, get: () => this.SPREAD, set: (v) => { this.SPREAD = v; }, fmt: (v) => v.toFixed(2) + '×' },
      { label: 'Regrow', min: 0.25, max: 12, step: 0.25, get: () => this.RESPAWN / 60, set: (v) => { this.RESPAWN = Math.round(v * 60); }, fmt: (v) => v + ' s' },
      { label: 'Scar lasts', min: 0, max: 60, step: 1, get: () => this.SCAR / 60, set: (v) => { this.SCAR = Math.round(v * 60); }, fmt: (v) => (v === 0 ? 'Off' : v + ' s') },
      { label: 'Burn size', min: 0.3, max: 1.5, step: 0.1, get: () => this.BRM, set: (v) => { this.BRM = v; }, fmt: (v) => v.toFixed(1) + '×' },
      { label: 'Conduction', min: 0, max: 2, step: 0.1, get: () => this.COND, set: (v) => { this.COND = v; }, fmt: (v) => (v === 0 ? 'Off' : v.toFixed(1) + '×') },
      { label: 'Wave speed', min: 0.25, max: 1.5, step: 0.05, get: () => this.WS, set: (v) => { this.WS = v; }, fmt: (v) => v.toFixed(2) + '×' },
      { label: 'Dot density', min: 1, max: 5, step: 0.25, get: () => this.DENS, set: (v) => { if (v !== this.DENS) { this.DENS = v; this.demo = null; this.build(); this.newSheet(); } }, fmt: (v) => v.toFixed(2) + '×' },
      { label: 'Slow speed', min: 0.1, max: 0.9, step: 0.05, get: () => this.SLOWT, set: (v) => { this.SLOWT = v; }, fmt: (v) => v.toFixed(2) + '×' },
      { label: 'Freeze lasts', min: 0.5, max: 16, step: 0.25, get: () => this.FRZ / 60, set: (v) => { this.FRZ = Math.round(v * 60); }, fmt: (v) => v + ' s' },
      { label: 'Wall lasts', min: 1, max: 12, step: 0.5, get: () => this.WALL / 60, set: (v) => { this.WALL = Math.round(v * 60); }, fmt: (v) => v + ' s' },
      { label: 'Tap rest', min: 0.25, max: 4, step: 0.25, get: () => this.REST / 60, set: (v) => { this.REST = Math.round(v * 60); }, fmt: (v) => v + ' s' },
      { label: 'Gives up at', min: 0, max: 0.08, step: 0.01, get: () => this.CLEAN, set: (v) => { this.CLEAN = v; }, fmt: (v) => (v ? Math.round(v * 100) + '% left' : 'Never') },
      { label: 'Lose at', min: 0.2, max: 1, step: 0.05, get: () => this.LOSE, set: (v) => { this.LOSE = v; }, fmt: (v) => (v >= 1 ? 'Never' : Math.round(v * 100) + '% green') },
      { label: 'Starting size', min: 0.5, max: 1.75, step: 0.25, get: () => this.START, set: (v) => { if (v !== this.START) { this.START = v; this.newSheet(); } }, fmt: (v) => v.toFixed(2) + '×' },
      { label: 'Pace', min: 0.1, max: 1.5, step: 0.05, get: () => this.PACE, set: (v) => { this.PACE = v; }, fmt: (v) => v.toFixed(2) + '×' },
      { label: 'Weight', min: 0, max: 1, step: 0.1, get: () => this.WEIGHT, set: (v) => { this.WEIGHT = v; }, fmt: (v) => (v ? Math.round(v * 100) + '%' : 'Off') },
      { label: 'Crossing width', min: 0.25, max: 4, step: 0.25, get: () => this.XW, set: (v) => { this.XW = v; }, fmt: (v) => v.toFixed(1) + '×' },
      { label: 'Mood', min: 0, max: 4, step: 1, get: () => this.MOOD, set: (v) => { if (v !== this.MOOD) { this.MOOD = v; this.newSheet(); } }, fmt: (v) => ['Off', 'Surprise', 'Sleepy', 'Quick', 'Shy'][v] },
      { label: 'Stray sparks', min: 0, max: 16, step: 1, get: () => this.STRAY, set: (v) => { this.STRAY = v; }, fmt: (v) => (v ? String(v) : 'Off') },
      { label: 'Soak', min: 0, max: 3, step: 0.1, get: () => this.SOAK, set: (v) => { this.SOAK = v; }, fmt: (v) => (v ? v.toFixed(1) + '×' : 'Off') },
      { label: 'Drift', min: 0, max: 3, step: 0.1, get: () => this.DRIFT, set: (v) => { this.DRIFT = v; }, fmt: (v) => (v ? v.toFixed(1) + '×' : 'Off') },
      { label: 'Jelly', min: 0, max: 2, step: 0.1, get: () => this.JEL, set: (v) => { this.JEL = v; }, fmt: (v) => (v ? v.toFixed(1) + '×' : 'Off') },
      { label: 'Toughness', min: 0, max: 2, step: 0.25, get: () => this.TOUGH, set: (v) => { this.TOUGH = v; }, fmt: (v) => v.toFixed(2) + '×' },
      { label: 'Prime lasts', min: 0.25, max: 6, step: 0.25, get: () => this.PRIME_S, set: (v) => { this.PRIME_S = v; }, fmt: (v) => v + ' s' },
      { label: 'Touch strength', min: 0.05, max: 0.8, step: 0.05, get: () => this.TMIN, set: (v) => { this.TMIN = v; }, fmt: (v) => Math.round(v * 100) + '%' },
      { label: 'Wave look', min: 0.1, max: 1, step: 0.05, get: () => this.WLK, set: (v) => { this.WLK = v; }, fmt: (v) => Math.round(v * 100) + '%' },
      { label: 'Move speed', min: 0.15, max: 1, step: 0.05, get: () => this.MSPD, set: (v) => { this.MSPD = v; }, fmt: (v) => Math.round(v * 100) + '%' },
      { label: 'Touch window', min: 0.5, max: 6, step: 0.5, get: () => this.TWIN / 60, set: (v) => { this.TWIN = Math.round(v * 60); }, fmt: (v) => v.toFixed(1) + ' s' },
      { label: 'Pulse reach', min: 0.1, max: 1, step: 0.05, get: () => this.TREACH, set: (v) => { this.TREACH = v; }, fmt: (v) => v.toFixed(2) },
      { label: 'Ring repeat', min: 0.2, max: 2, step: 0.1, get: () => this.HOLDI / 60, set: (v) => { this.HOLDI = Math.round(v * 60); }, fmt: (v) => v.toFixed(1) + ' s' },
      { label: 'Charge lasts', min: 0.3, max: 4, step: 0.1, get: () => this.ELECT / 60, set: (v) => { this.ELECT = Math.round(v * 60); }, fmt: (v) => v.toFixed(1) + ' s' },
      { label: 'Chain power', min: 0.6, max: 1, step: 0.02, get: () => this.CHK, set: (v) => { this.CHK = v; }, fmt: (v) => Math.round(v * 100) + '%' },
      { label: 'Branches', min: 1, max: 6, step: 1, get: () => this.BRN, set: (v) => { this.BRN = v; }, fmt: (v) => String(v) },
      { label: 'Spiral twist', min: 0, max: 90, step: 5, get: () => this.TWIST, set: (v) => { this.TWIST = v; }, fmt: (v) => v + '�' },
      { label: 'Spread chance', min: 0.3, max: 1, step: 0.05, get: () => this.PERC, set: (v) => { this.PERC = v; }, fmt: (v) => Math.round(v * 100) + '%' },
      { label: 'Fade distance', min: 0.05, max: 0.5, step: 0.05, get: () => this.ISQR, set: (v) => { this.ISQR = v; }, fmt: (v) => v.toFixed(2) },
      { label: 'Ripen peak', min: 0, max: 0.8, step: 0.1, get: () => this.PEAK, set: (v) => { this.PEAK = v; }, fmt: (v) => (v === 0 ? 'Instant' : Math.round(v * 100) + '%') },
    ];
    this.slFocus = 0; this.slAct = -1; this.slDirty = true;
    this.setPanel = (el) => {
      if (!el || this.pv === el) return;
      this.pv = el;
      const RH = 48, rowOf = (e, fix) => { const r = el.getBoundingClientRect(), cw = r.width / 2, x = e.clientX - r.left; let i = fix !== undefined ? fix : Math.max(0, Math.min(this.SL.length - 1, Math.floor((e.clientY - r.top) / RH) * 2 + (x < cw ? 0 : 1))); return { i: i, x: x - (i % 2) * cw, w: cw }; };
      const apply = (i, x, w) => { const S = this.SL[i], t = Math.max(0, Math.min(1, (x - 12) / (w - 24))); let v = S.min + t * (S.max - S.min); v = Math.round(v / S.step) * S.step; S.set(Math.max(S.min, Math.min(S.max, +v.toFixed(2)))); this.slDirty = true; };
      el.addEventListener('pointerdown', (e) => { e.preventDefault(); const o = rowOf(e); this.slAct = o.i; this.slFocus = o.i; try { el.setPointerCapture(e.pointerId); } catch (x) {} apply(o.i, o.x, o.w); el.focus(); });
      el.addEventListener('pointermove', (e) => { if (this.slAct < 0) return; const o = rowOf(e, this.slAct); apply(this.slAct, o.x, o.w); });
      const end = () => { this.slAct = -1; this.slDirty = true; };
      el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
      el.addEventListener('keydown', (e) => {
        const S = this.SL[this.slFocus];
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { this.slFocus = Math.max(0, Math.min(this.SL.length - 1, this.slFocus + (e.key === 'ArrowDown' ? 1 : -1))); }
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { const v = S.get() + (e.key === 'ArrowRight' ? S.step : -S.step); S.set(Math.max(S.min, Math.min(S.max, +v.toFixed(2)))); }
        else return;
        e.preventDefault(); this.slDirty = true;
      });
      el.addEventListener('focus', () => { this.slDirty = true; }); el.addEventListener('blur', () => { this.slDirty = true; });
    };
    this.AIDS = ['ripe', 'ghost', 'heat', 'trail'];
    this.setA = this.AIDS.map((key) => () => { this.aid = Object.assign({}, this.aid); this.aid[key] = !this.aid[key]; if (key === 'trail') this.trailP = []; this.forceUpdate(); });
    this.LAYOUTS = ['rings', 'sunflower', 'twin', 'petals', 'hex'];
    this.setL = [0, 1, 2, 3, 4].map((i) => () => { this.layout = this.LAYOUTS[i]; this.mapOpen = false; this.demo = null; this.build(); this.newSheet(); this.forceUpdate(); });
    this.OBJS = ['clear', 'hearts', 'windows', 'blight', 'infection']; this.objI = this.objI === undefined ? 4 : this.objI;
    this.INF = { res: 0, col: 1, spore: 0, cp: 0, frag: 1, spin: 0, enc: 1, line: 1, hurt: 1, grow: 1, move: 1, boom: 1, slow: 1, ric: 1, gold: 1, fuse: 1, grab: 1, feed: 1, pick: 0, stage: 1, rev: 1, lim: 0, out: 1, rim: 1, clean: 1, wfiz: 1, gfence: 1, surge: 1, fed: 1, lvl: 1, bfly: 0, bfl: 1, esc: 1, hunt: 1, lure: 1, cresc: 1, arc: 0, xfire: 1, rail: 1, lend: 1, jam: 1, shape: 1, brch: 1, spir: 0, perc: 0, isq: 0, touch: 1, bank: 1 }; this.INFK = ['res', 'col', 'spore', 'cp', 'frag', 'spin', 'enc', 'line', 'hurt', 'grow', 'move', 'boom', 'slow', 'ric', 'gold', 'fuse', 'grab', 'feed', 'pick', 'stage', 'rev', 'lim', 'out', 'rim', 'clean', 'wfiz', 'gfence', 'surge', 'fed', 'lvl', 'bfly', 'cresc', 'arc', 'xfire', 'rail', 'lend', 'esc', 'jam', 'shape', 'brch', 'spir', 'perc', 'isq', 'touch', 'bank']; this.WLK = 0.5; this.TMIN = 0.4; this.MSPD = 0.33; this.TWIN = 90; this.TREACH = 0.5; this.CHK = 0.9; this.BRN = 2; this.TWIST = 70; this.PERC = 0.6; this.ISQR = 0.15; this.CRESC = 0.5; this.HOLDT = 24; this.LENDN = 3; this.ARCC = 0.014; this.ELECT = 60; this.HOLDI = 24; this.ARCR = 0.2; this.ARCN = 5; this.ARCP = 0; this.ARCX = 1; this.ARCG = 1; this.ARCS = 1; this.FRAG_MIN = 10; this.CORE_AGE = 900;
    this.FX = { burn: 1, light: 0, charge: 1, trail: 1, wave: 0, die: 1, rim: 0, zap: 1, glow: 1, pips: 1, meet: 1, crk: 0, clean: 1 }; this.FXK = ['burn', 'light', 'charge', 'trail', 'wave', 'die', 'rim', 'zap', 'glow', 'pips', 'meet', 'crk', 'clean'];
    this.setFX = this.FXK.map((key) => () => { this.FX[key] = this.FX[key] ? 0 : 1; if (key === 'trail') { this.aid = Object.assign({}, this.aid, { trail: !!this.FX.trail }); this.trailP = []; } this.forceUpdate(); });
    this.tab = 0; this.setTab = [0, 1, 2].map((i) => () => { this.tab = i; this.slDirty = true; this.forceUpdate(); });
    this.mapOpen = false; this.togMap = () => { this.mapOpen = !this.mapOpen; this.forceUpdate(); };
    this.MAPN = ['Rings', 'Sunflower', 'Twin', 'Petals', 'Hex'];
    this.RT = [1, 1, 1, 1]; this.setR = [0, 1, 2, 3].map((j) => () => { this.RT[j] = this.RT[j] ? 0 : 1; this.forceUpdate(); }); this.SPREAD = 1; this.LOSE = 0.5;
    this.setI = this.INFK.map((key) => () => { this.INF[key] = this.INF[key] ? 0 : 1; this.forceUpdate(); });
    this.OBS = ['mirror'];
    this.setOb = this.OBS.map((key) => () => { this.obsOn = Object.assign({}, this.obsOn); this.obsOn[key] = !this.obsOn[key]; this.forceUpdate(); });
    this.setO = [0, 1, 2, 3].map((i) => () => { this.objI = i; this.demo = null; this.newSheet(); this.forceUpdate(); });
    this.setV = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => () => { this.variant = i; this.demo = null; this.newSheet(); this.forceUpdate(); });
  }
  build() {
    // asp = screen width / height. X0..X1, Y0..Y1 is the visible field; sz shrinks speeds and shapes to match.
    const asp = this.asp || 1; this.X0 = asp < 1 ? (1 - asp) / 2 : 0; this.X1 = 1 - this.X0; this.Y0 = asp > 1 ? (1 - 1 / asp) / 2 : 0; this.Y1 = 1 - this.Y0;
    this.sz = Math.sqrt(Math.min(asp, 1 / asp)); this.MAXPULL = 0.55 * Math.min(asp, 1 / asp); const X0 = this.X0, X1 = this.X1, Y0 = this.Y0, Y1 = this.Y1;
    const L = this.layout || 'rings', G = this.G, o = { u: [], v: [], a: [], rad: [], sz: [], ring: [] }, nx = [], pv = [];
    const szf = (u, v) => { const rad = Math.hypot(u - 0.5, v - 0.5), th = Math.atan2(v - 0.5, u - 0.5); return 0.6 + 0.8 * (0.5 + 0.5 * Math.cos(rad * 38 + th * 5)) * (0.5 + 0.5 * Math.cos(rad * 11 - th * 3)); };
    const inB = (u, v) => u >= X0 + 0.006 && u <= X1 - 0.006 && v >= Y0 + 0.006 && v <= Y1 - 0.006;
    const occ = new Map(), key = (u, v) => Math.floor(u * 140) + ',' + Math.floor(v * 140);
    const clash = (u, v, md) => { const cu = Math.floor(u * 140), cv = Math.floor(v * 140); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const l = occ.get((cu + a) + ',' + (cv + b)); if (l) for (const q of l) if (Math.hypot(o.u[q] - u, o.v[q] - v) < md) return true; } return false; };
    const add = (u, v, a, ring) => { const k = o.u.length; o.u.push(u); o.v.push(v); o.a.push(a); o.rad.push(Math.hypot(u - 0.5, v - 0.5)); o.sz.push(szf(u, v)); o.ring.push(ring); nx.push(-1); pv.push(-1); const kk = key(u, v); if (!occ.has(kk)) occ.set(kk, []); occ.get(kk).push(k); return k; };
    const linkLoop = (ids, closed) => { for (let q = 0; q < ids.length; q++) { const a = ids[q], b = ids[(q + 1) % ids.length]; if (a < 0 || b < 0 || (!closed && q === ids.length - 1)) continue; nx[a] = b; pv[b] = a; } };
    // Map lines (every map except rings): ordered runs of dot ids. Comets, burns and growth follow them.
    // Two lines can share a dot; that is where current can switch lines.
    const lines = [];
    const addRun = (ids, closed) => { const r = ids.filter((k, i) => i === 0 || k !== ids[i - 1]); if (closed && r.length > 1 && r[0] === r[r.length - 1]) r.pop(); if (r.length > 2) lines.push({ ids: r, closed: closed }); };
    const addLine = (ids, closed) => { // -1 marks off-screen: split there
      const c = ids.indexOf(-1); if (c < 0) { addRun(ids, closed); return; }
      const l = closed ? ids.slice(c).concat(ids.slice(0, c)) : ids; let run = [];
      for (const k of l) { if (k >= 0) run.push(k); else { addRun(run, false); run = []; } } addRun(run, false);
    };
    const place = (u, v, a, ring, md) => { // reuse a dot that is already there, else add one
      if (!inB(u, v)) return -1; const cu = Math.floor(u * 140), cv = Math.floor(v * 140); let best = -1, bd = md;
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const l = occ.get((cu + i) + ',' + (cv + j)); if (l) for (const q of l) { const d = Math.hypot(o.u[q] - u, o.v[q] - v); if (d < bd) { bd = d; best = q; } } }
      return best >= 0 ? best : add(u, v, a, ring);
    };
    const sD = Math.sqrt(this.DENS || 1), RR = Math.round(34 * sD), RMAX = 0.72; this.RR = RR; this.dsc = 1 / sD;
    if (L === 'rings') {
      for (let k = 1; k <= RR; k++) {
        const rad = k / RR * RMAX, cnt = Math.max(6, Math.round(2 * Math.PI * rad * RR * 2.1)), off = k * 0.37, ids = [];
        for (let q = 0; q < cnt; q++) { const th = off + q / cnt * 2 * Math.PI, u = 0.5 + Math.cos(th) * rad, v = 0.5 + Math.sin(th) * rad; ids.push(inB(u, v) ? add(u, v, th, k) : -1); }
        linkLoop(ids, true);
      }
    } else if (L === 'sunflower') {
      const N = Math.round(5600 * sD * sD), c = 0.72 / Math.sqrt(N), GA = 2.39996323, map = new Int32Array(N + 1).fill(-1);
      for (let i = 1; i <= N; i++) { const r = c * Math.sqrt(i), th = i * GA, u = 0.5 + Math.cos(th) * r, v = 0.5 + Math.sin(th) * r; if (inB(u, v)) map[i] = add(u, v, th, i); }
      // two families of arms, one per handedness; the Fibonacci step grows with radius
      const F = [1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377];
      for (let h = 0; h < 2; h++) {
        const used = new Uint8Array(N + 1);
        const step = (i) => { let bj = -1, bd = 9; for (let j = h; j < F.length; j += 2) { const q = i + F[j]; if (q > N) break; const r = c * Math.sqrt(q), th = q * GA, r0 = c * Math.sqrt(i), t0 = i * GA, d = Math.hypot(Math.cos(th) * r - Math.cos(t0) * r0, Math.sin(th) * r - Math.sin(t0) * r0); if (d < bd) { bd = d; bj = q; } } return bj; };
        for (let i = 1; i <= N; i++) { if (used[i]) continue; const ids = []; let q = i; while (q > 0 && !used[q]) { used[q] = 1; ids.push(map[q]); q = step(q); } addLine(ids, false); }
      }
    } else if (L === 'twin') {
      const C = [[0.34, 0.38], [0.68, 0.63]];
      C.forEach((cc, ci) => { for (let k = 1; k <= Math.round(30 * sD); k++) {
        const rad = k * 0.032 / sD, cnt = Math.max(6, Math.round(2 * Math.PI * rad * sD / 0.018)), off = k * 0.37 + ci, ids = [];
        for (let q = 0; q < cnt; q++) { const th = off + q / cnt * 2 * Math.PI, u = cc[0] + Math.cos(th) * rad, v = cc[1] + Math.sin(th) * rad; ids.push(place(u, v, th, ci * 1000 + k, 0.008 / sD)); }
        addLine(ids, true);
      } });
    } else if (L === 'petals') {
      // six petals, each a nest of loops, joined only through a small hub by their midribs
      const gap = 0.042 / sD, sp = 0.014 / sD, HUB = 0.058, R0 = HUB + gap, T30 = Math.PI / 6, md = sp * 0.55;
      const box = (th) => 1 / Math.max(Math.abs(Math.cos(th)) / (0.488 - X0), Math.abs(Math.sin(th)) / (0.488 - Y0));
      const tips = [];
      for (let m = 0; m < 6; m++) {
        const ax = (15 + 60 * m) * Math.PI / 180, half = (r) => Math.max(0.05, T30 - Math.asin(Math.min(0.9, gap * 0.5 / r)));
        let pts = []; const put = (r, d) => pts.push([Math.cos(ax + d) * r, Math.sin(ax + d) * r]);
        const cap = (d) => box(ax + d) * (1 - 0.1 * Math.pow(Math.abs(d) / T30, 3)), e0 = half(0.5);
        for (let q = 0; q <= 60; q++) { const r = R0 + (cap(-e0) - R0) * q / 60; put(r, -half(r)); }
        for (let q = 1; q < 60; q++) { const d = -e0 + 2 * e0 * q / 60; put(cap(d), d); }
        for (let q = 60; q >= 0; q--) { const r = R0 + (cap(e0) - R0) * q / 60; put(r, half(r)); }
        for (let it = 0; it < 60; it++) pts = pts.map((p, i) => { const A = pts[(i + pts.length - 1) % pts.length], B = pts[(i + 1) % pts.length]; return [(A[0] + 2 * p[0] + B[0]) / 4, (A[1] + 2 * p[1] + B[1]) / 4]; });
        tips.push(Math.max(...pts.filter((p) => Math.abs(this.wrapA(Math.atan2(p[1], p[0]) - ax)) < 0.04).map((p) => Math.hypot(p[0], p[1]))));
        let cx = 0, cy = 0, mr = 0; for (const p of pts) { cx += p[0] / pts.length; cy += p[1] / pts.length; } for (const p of pts) mr += Math.hypot(p[0] - cx, p[1] - cy) / pts.length;
        const NL = Math.round(mr / (0.0205 / sD));
        for (let j = NL; j >= 1; j--) {
          const sc = j / NL, Q = pts.map((p) => [0.5 + cx + (p[0] - cx) * sc, 0.5 + cy + (p[1] - cy) * sc]); let len = 0; const cum = [0];
          for (let i = 0; i < Q.length; i++) { const B = Q[(i + 1) % Q.length]; len += Math.hypot(B[0] - Q[i][0], B[1] - Q[i][1]); cum.push(len); }
          const cnt = Math.max(5, Math.round(len / sp)), ids = []; let i = 0;
          for (let q = 0; q < cnt; q++) { const t = len * q / cnt; while (cum[i + 1] < t) i++; const A = Q[i], B = Q[(i + 1) % Q.length], w = (t - cum[i]) / Math.max(1e-9, cum[i + 1] - cum[i]), u = A[0] + (B[0] - A[0]) * w, v = A[1] + (B[1] - A[1]) * w; ids.push(place(u, v, Math.atan2(v - 0.5, u - 0.5), (m + 1) * 1000 + j, sp * 0.4)); }
          addLine(ids, true);
        }
      }
      const HR = Math.round(HUB / (0.0205 / sD));
      for (let j = 1; j <= HR; j++) { const r = HUB * j / HR, cnt = 6 * Math.max(1, Math.round(2 * Math.PI * r / sp / 6)), ids = []; for (let q = 0; q < cnt; q++) { const th = Math.PI / 12 + q / cnt * 2 * Math.PI; ids.push(add(0.5 + Math.cos(th) * r, 0.5 + Math.sin(th) * r, th, j)); } addLine(ids, true); }
      add(0.5, 0.5, 0, 0);
      for (let m = 0; m < 6; m++) { const ax = (15 + 60 * m) * Math.PI / 180, ids = [], end = tips[m] + sp * 0.5; for (let r = 0; r < end; r += sp) ids.push(place(0.5 + Math.cos(ax) * r, 0.5 + Math.sin(ax) * r, ax, 9000 + m, md)); addLine(ids, false); }
    } else if (L === 'hex') {
      const d = 0.0187 / sD, h = d * 0.8660, rows = Math.ceil(1 / h) + 1, cols = Math.ceil(1 / d) + 2, grid = [];
      for (let j = 0; j < rows; j++) { grid.push([]); for (let i = 0; i < cols; i++) { const u = 0.009 + i * d + (j % 2) * d / 2, v = 0.009 + j * h; grid[j].push(inB(u, v) ? add(u, v, 0, j * 1000 + i) : -1); } }
      for (let j = 0; j < rows; j++) addLine(grid[j], false);
      const diag = (j, i, dn) => { const ids = []; while (j < rows && i >= 0 && i < cols) { ids.push(grid[j][i]); i += (j % 2) + (dn ? 0 : -1); j++; } addLine(ids, false); };
      for (let i = 0; i < cols; i++) { diag(0, i, true); diag(0, i, false); }
      for (let j = 1; j < rows; j++) { if (j % 2 === 0) diag(j, 0, true); if (j % 2 === 1) diag(j, cols - 1, false); }
    }
    const P = { n: o.u.length, layout: L };
    if (L !== 'rings') {
      // P.lines: { ids, closed, step }. nl/nlL/nlP: for dot k, entries nl[k]..nl[k+1] are its (line, position) pairs.
      const cnt = new Int32Array(P.n + 1); let tot = 0;
      lines.forEach((l) => { let d = 0; const m = l.ids.length; for (let i = 0; i < m; i++) { cnt[l.ids[i]]++; tot++; if (i) d += Math.hypot(o.u[l.ids[i]] - o.u[l.ids[i - 1]], o.v[l.ids[i]] - o.v[l.ids[i - 1]]); } l.step = d / (m - 1); });
      P.nl = new Int32Array(P.n + 1); for (let k = 0; k < P.n; k++) P.nl[k + 1] = P.nl[k] + cnt[k];
      P.nlL = new Int32Array(tot); P.nlP = new Int32Array(tot); const at = P.nl.slice();
      lines.forEach((l, li) => l.ids.forEach((k, i) => { P.nlL[at[k]] = li; P.nlP[at[k]++] = i; if (nx[k] < 0) { const q = this.lineAt(l, i + 1); if (q >= 0) nx[k] = q; } if (pv[k] < 0) { const q = this.lineAt(l, i - 1); if (q >= 0) pv[k] = q; } }));
      P.lines = lines; P.hop = L === 'twin' || L === 'petals'; P.lskip = Math.ceil(lines.length / 160); P.lgain = { sunflower: 2.5, twin: 1, petals: 0.75, hex: 2 }[L]; // comet strength per map, tuned to burn about like rings
    }
    for (const kk in o) P[kk] = Float32Array.from(o[kk]);
    P.pu = Float32Array.from(P.u); P.pv = Float32Array.from(P.v); P.a0 = Float32Array.from(P.a); P.u0 = Float32Array.from(P.u); P.v0 = Float32Array.from(P.v);
    P.cell = new Int32Array(P.n);
    for (let k = 0; k < P.n; k++) P.cell[k] = Math.min(G - 1, Math.floor(P.v[k] * G)) * G + Math.min(G - 1, Math.floor(P.u[k] * G));
    P.next = Int32Array.from(nx); P.prev = Int32Array.from(pv);
    this.bucket = []; this.cellCount = new Float32Array(G * G);
    for (let c = 0; c < G * G; c++) this.bucket.push([]);
    for (let k = 0; k < P.n; k++) { this.bucket[P.cell[k]].push(k); this.cellCount[P.cell[k]]++; }
    this.hole = new Float32Array(G * G); this.green = new Float32Array(G * G);
    this.om = new Float32Array(RR + 2);
    P.stone = new Uint8Array(P.n);
    // where each green of a blend goes: soft drifts plus grain, ranked to 0..1 so the shares come out exact
    const mv = new Float32Array(P.n), ord = []; for (let k = 0; k < P.n; k++) { const u = P.u[k], v = P.v[k], h = Math.sin(k * 127.1 + 3.7) * 43758.5453; mv[k] = Math.sin(u * 21 + 3 * Math.sin(v * 13)) + Math.sin(v * 27 + 2.5 * Math.sin(u * 17 + 1)) + 1.6 * (h - Math.floor(h)); ord.push(k); }
    ord.sort((a, b) => mv[a] - mv[b]); P.mix = new Float32Array(P.n); ord.forEach((k, r) => { P.mix[k] = r / P.n; });
    this.P = P;
  }
  lineAt(l, i) { const m = l.ids.length; if (l.closed) return l.ids[((i % m) + m) % m]; return i < 0 || i >= m ? -1 : l.ids[i]; }
  newSheet() {
    if (this.INF && this.INF.lvl) { if (this.done >= 0) this.lvl = (this.lvl || 1) + 1; else if (this.lost >= 0) this.lvl = Math.max(1, (this.lvl || 1) - 1); } // each win, a bigger, faster plant; a loss steps back
    const n = this.P.n, PP = this.P;
    if (PP.a0) { const ring = PP.layout === 'rings'; for (let k = 0; k < n; k++) { PP.a[k] = PP.a0[k]; if (ring) { PP.u[k] = 0.5 + Math.cos(PP.a[k]) * PP.rad[k]; PP.v[k] = 0.5 + Math.sin(PP.a[k]) * PP.rad[k]; } else { PP.u[k] = PP.u0[k]; PP.v[k] = PP.v0[k]; } PP.pu[k] = PP.u[k]; PP.pv[k] = PP.v[k]; } this.rebucket(); }
    this.hp = new Float32Array(n).fill(1); this.pr = new Float32Array(n); this.pq = new Float32Array(n); this.pt = new Int32Array(n); this.ce = new Float32Array(n); this.lt = new Int32Array(n).fill(-999); this.sk = new Float32Array(n);
    this.chain = 0; this.chainLast = -999; this.chainBest = this.chainBest || 0; this.chainShow = 0; this.st = new Uint8Array(n); this.tx = new Int32Array(n); this.flash = new Float32Array(n);
    this.events = []; this.fronts = []; this.sparks = []; this.flares = []; this.emitters = []; this.collapses = []; this.parts = [];
    this.moths = []; this.nextMoth = this.frame + 60; this.echo = 0;
    this.taps = 0; this.cleared = 0; this.best = 0; this.done = -1; this.lost = -1; this.acts = []; this.denyT = -99; this.RATE_N = 0; this.RATE_W = 180; this.dead = 0; this.holdT = 0; this.tStart = -1; this.bloomQ = []; this.pendingWin = -1; if (this.HOLD === undefined) this.HOLD = 180; if (this.TLIM === undefined) this.TLIM = 0;
    this.zoom = 1; this.zv = 0; this.energy = 0; this.sq = null; this.press = null; this.snap = null;
    this.FM = 48; this.frost = new Float32Array(this.FM * this.FM).fill(1); this.fgrain = new Float32Array(this.FM * this.FM);
    for (let k = 0; k < this.fgrain.length; k++) this.fgrain[k] = Math.random();
    let MOD = this.demoPlain ? {} : (this.VARS[this.variant] || {});
    if (!this.demoPlain && this.objI === 4) MOD = { rotate: 1, stones: 1 };
    if (PP.layout !== 'rings') { MOD = Object.assign({}, MOD); delete MOD.rotate; delete MOD.stones; delete MOD.ratio; }
    this.mods = MOD;
    PP.stone.fill(0);
    this.walls = []; this.rotT = 0; this.ringRot = new Float32Array(this.om.length);
    if (MOD.rotate) for (let k = 1; k < this.om.length; k++) {
      const r = Math.random(), sg = Math.random() < 0.5 ? 1 : -1;
      this.om[k] = sg * (r < 0.15 ? 0.008 + Math.random() * 0.004 : (r < 0.35 ? 0.003 + Math.random() * 0.003 : 0.0006 + Math.random() * 0.0016));
    }
    const W0 = 6.2832 / (24 * 60), RAT = [1, 2, 3];
    if (MOD.ratio) for (let k = 1; k < this.om.length; k++) this.om[k] = (k % 2 ? 1 : -1) * W0 * RAT[Math.floor(Math.random() * 3)];
    this.wallRing = new Uint8Array(this.om.length + 2);
    const g0 = Math.random() * 6.2832;
    if (MOD.stones) [6, 13, 20].map((x) => Math.round(x * (this.RR || 34) / 34)).forEach((ri, wi) => {
      let gc = Math.random() * 6.2832; const gh = Math.PI * 0.3;
      this.om[ri] = MOD.ratio ? [1, -2, 3][wi] * W0 : (Math.random() < 0.5 ? 1 : -1) * (0.003 + Math.random() * 0.007);
      if (MOD.ratio) gc = g0 - this.om[ri] * 360;
      this.wallRing[ri] = 1;
      this.walls.push({ r0: ri, rad: ri / (this.RR || 34) * 0.72, gc: gc, gh: gh });
      for (let k = 0; k < n; k++) { if (PP.ring[k] !== ri) continue; let d = (PP.a[k] - gc) % 6.2832; if (d > 3.1416) d -= 6.2832; if (d < -3.1416) d += 6.2832; if (Math.abs(d) > gh) PP.stone[k] = 1; }
    });
    this.nStone = 0; for (let k = 0; k < n; k++) this.nStone += PP.stone[k];
    this.green.fill(0); this.expo = 0; this.noise = 0; this.condP = []; this.extraSparks = []; this.gk = new Float32Array(n); this.hk = new Uint8Array(n);
    if (MOD.healers) for (let q = 0; q < 4; q++) this.spawnHealer();
    this.lsm = new Float32Array(n); this.align = 0;
    const TG = this.TG = 64; this.tu = new Float32Array(TG * TG).fill(1); this.tv = new Float32Array(TG * TG); this.tu2 = new Float32Array(TG * TG); this.tv2 = new Float32Array(TG * TG); this.tsrc = new Uint8Array(TG * TG).fill(1);
    this.ph = new Float32Array(n); this.wn = new Float32Array(n); this.sync = new Float32Array(n);
    for (let k = 0; k < n; k++) { this.ph[k] = Math.random() * 6.2832; this.wn[k] = 0.07 + (Math.random() - 0.5) * 0.012; }
    this.seedsF = []; this.marks = []; this.et = new Float32Array(this.G * this.G);
    this.tips = []; this.tsegs = []; this.roots = []; this.rootId = 0;
    this.obj = this.demoPlain ? 'clear' : ['clear', 'hearts', 'windows', 'blight', 'infection'][this.objI === undefined ? 4 : this.objI];
    this.blightB = null; this.mirrors = []; this.pools = []; this.beacon = null; PP.damp = new Uint8Array(n);
    this.isT = new Uint8Array(n); this.hIdx = new Int16Array(n).fill(-1); this.hearts = []; this.wins = []; this.mothsT = []; this.hz = new Uint8Array(n);
    const pick = (cnt, r0, r1, gap) => { const out = []; for (let tr = 0; tr < 4000 && out.length < cnt; tr++) { const k = Math.floor(Math.random() * n); if (PP.stone[k] || PP.rad[k] < r0 || PP.rad[k] > r1) continue; if (out.some((q) => Math.hypot(PP.u[q] - PP.u[k], PP.v[q] - PP.v[k]) < gap)) continue; out.push(k); } return out; };
    if (this.obj === 'hearts') pick(3, 0.12, 0.44, 0.28).forEach((k) => { this.isT[k] = 1; this.hIdx[k] = this.hearts.length; this.hearts.push({ k: k, hp: 1, alive: true, deadT: 0 }); });
    if (this.obj === 'moths') pick(3, 0.16, 0.4, 0.3).forEach((k, i) => { this.mothsT.push({ hu: PP.u[k], hv: PP.v[k], x: PP.u[k], y: PP.v[k], curve: i % 3, A: 0.07, tt: Math.random() * 6.3, ph: Math.random() * 6.3, ox: 0, oy: 0, vx: 0, vy: 0, state: 'rest', singe: 0, t: 0, hitT: -99, fl: [] }); });
    if (!this.demoPlain) {
      const spots = []; const far = (u, v, g) => spots.every((q) => Math.hypot(q[0] - u, q[1] - v) > g);
      const spot = (g) => { for (let tr = 0; tr < 400; tr++) { const u = 0.15 + Math.random() * 0.7, v = 0.15 + Math.random() * 0.7; if (far(u, v, g)) { spots.push([u, v]); return [u, v]; } } const r = [0.2 + Math.random() * 0.6, 0.2 + Math.random() * 0.6]; spots.push(r); return r; };
      if (this.obj === 'blight') {
        const c = spot(0.3), nL = 28, base = new Float32Array(nL), ph = [Math.random() * 6.3, Math.random() * 6.3, Math.random() * 6.3];
        for (let i = 0; i < nL; i++) { const a = i / nL * 6.2832; base[i] = 0.085 * (0.78 + 0.22 * Math.sin(2 * a + ph[0]) + 0.16 * Math.sin(3 * a + ph[1]) + 0.12 * Math.sin(5 * a + ph[2])); }
        this.blightB = { x: c[0], y: c[1], vx: 0, vy: 0, n: nL, base: base, r: Float32Array.from(base), burn: new Float32Array(nL), drift: Array.from({ length: nL }, () => Math.random() * 6.3), core: 1, alive: true, exposed: false, spin: Math.random() * 6.3, mood: 'creep', fear: 0, baseMass: base.reduce((a, b) => a + b, 0) };
      }
    }
    if (this.obj === 'windows') { const ks = pick(3, 0.14, 0.42, 0.3); ks.forEach((k) => this.wins.push({ u: PP.u[k], v: PP.v[k], r: 0.075, open: 0 })); }
    this.initInfection();
  }
  spawnHealer() {
    const an = Math.random() * 6.2832;
    this.moths.push({ kind: 'healer', u: 0.5 + Math.cos(an) * 0.45, v: 0.5 + Math.sin(an) * 0.45, born: this.frame, ph: Math.random() * 6.3, vu: 0, vv: 0 });
  }
  spawnMoth(kind) {
    const keys = Object.keys(this.KINDS);
    kind = kind || keys[Math.floor(Math.random() * keys.length)];
    this.moths.push({ kind: kind, cx: 0.25 + Math.random() * 0.5, cy: 0.25 + Math.random() * 0.5, ax: 0.12 + Math.random() * 0.14, ay: 0.12 + Math.random() * 0.14, fx: 0.003 + Math.random() * 0.003, fy: 0.0025 + Math.random() * 0.003, px: Math.random() * 6.3, py: Math.random() * 6.3, u: 0.5, v: 0.5, born: this.frame, mt: 0 });
  }
  uv(e) { const r = this.cv.getBoundingClientRect(), z = this.zoom || 1, L = Math.max(r.width, r.height); return [0.5 + (e.clientX - r.left - r.width / 2) / L / z, 0.5 + (e.clientY - r.top - r.height / 2) / L / z]; }
  intactNear(u, v, rad) {
    const G = this.G, ci = Math.floor(u * G), cj = Math.floor(v * G), r = Math.ceil(rad * G);
    let tot = 0, alive = 0;
    for (let j = cj - r; j <= cj + r; j++) for (let i = ci - r; i <= ci + r; i++) {
      if (i < 0 || j < 0 || i >= G || j >= G) continue;
      const c = j * G + i; tot += this.cellCount[c]; alive += this.cellCount[c] * (1 - this.hole[c]);
    }
    return tot ? alive / tot : 1;
  }
  rebucket() {
    const P = this.P, G = this.G;
    for (let c = 0; c < G * G; c++) { this.bucket[c].length = 0; this.cellCount[c] = 0; }
    for (let k = 0; k < P.n; k++) {
      const c = Math.max(0, Math.min(G - 1, Math.floor(P.v[k] * G))) * G + Math.max(0, Math.min(G - 1, Math.floor(P.u[k] * G)));
      P.cell[k] = c; this.bucket[c].push(k); this.cellCount[c]++;
    }
  }
  wallBlocks(k, q) {
    const W = this.walls; if (!W || !W.length) return false;
    const P = this.P, lo = Math.min(P.rad[k], P.rad[q]), hi = Math.max(P.rad[k], P.rad[q]);
    for (let i = 0; i < W.length; i++) {
      const w = W[i]; if (w.rad <= lo || w.rad >= hi) continue;
      let d = (Math.atan2((P.v[k] + P.v[q]) / 2 - 0.5, (P.u[k] + P.u[q]) / 2 - 0.5) - (w.gc + this.om[w.r0] * this.rotT)) % 6.2832;
      if (d > 3.1416) d -= 6.2832; if (d < -3.1416) d += 6.2832;
      if (Math.abs(d) > w.gh) return true;
    }
    return false;
  }
  aliveNb(k, dir) {
    const P = this.P; let q = dir > 0 ? P.next[k] : P.prev[k], steps = 0;
    while (q >= 0 && q !== k && this.st[q] !== 0 && steps < 80) { q = dir > 0 ? P.next[q] : P.prev[q]; steps++; }
    return (q >= 0 && q !== k && this.st[q] === 0) ? q : -1;
  }
  midAngle(a, b) { let d = (b - a) % 6.2832; if (d < 0) d += 6.2832; return a + d / 2; }
  wrapA(d) { d = d % 6.2832; if (d > 3.1416) d -= 6.2832; if (d < -3.1416) d += 6.2832; return d; }
  relaxTarget(k) {
    const P = this.P, rr = this.ringRot ? this.ringRot[P.ring[k]] : 0, hk = P.a0[k] + rr;
    const pv = this.aliveNb(k, -1), nx = this.aliveNb(k, 1);
    if (pv < 0 || nx < 0 || pv === nx) return hk;
    const hp = P.a0[pv] + rr, hn = P.a0[nx] + rr;
    const Ap = hk + this.wrapA(hp - hk) + this.wrapA(P.a[pv] - hp), An = hk + this.wrapA(hn - hk) + this.wrapA(P.a[nx] - hn);
    return 0.85 * (Ap + An) / 2 + 0.15 * hk;
  }
  relax() {
    const P = this.P, n = P.n;
    if (P.layout !== 'rings') return;
    for (let k = 0; k < n; k++) {
      if (this.st[k] !== 0 || P.stone[k]) continue;
      const d = this.wrapA(this.relaxTarget(k) - P.a[k]);
      if (Math.abs(d) < 1e-4) continue;
      P.a[k] += d * 0.03;
      P.u[k] = 0.5 + Math.cos(P.a[k]) * P.rad[k]; P.v[k] = 0.5 + Math.sin(P.a[k]) * P.rad[k];
    }
  }
  canAct() { if (!(this.RATE_N > 0)) return true; const f = this.frame; this.acts = (this.acts || []).filter((t) => f - t < this.RATE_W); return this.acts.length < this.RATE_N; }
  pressAt(u, v, id) {
    if (!this.canAct()) { this.press = null; this.denyT = this.frame; return; }
    this.press = { id: id, ax: u, ay: v, px: u, py: v, start: this.frame, intact: this.intactNear(u, v, 0.08), grab: null };
    let best = null, bd = 0.05;
    this.fronts.forEach((fr) => {
      if (fr.shock) return;
      const stt = this.strength(fr, this.frame); if (stt.s < 0.05 || stt.r < 0.02) return;
      const d = Math.abs(Math.hypot(u - fr.u, v - fr.v) - stt.r);
      if (d < bd && this.inSpan(fr, u, v)) { bd = d; best = { fr: fr, r: stt.r }; }
    });
    if (best) this.press.cand = best.fr;
  }
  tryGrab() {
    const p = this.press; if (!p || p.grab || !p.cand || (this.moveOn() && !this.INF.pick)) return;
    const len = Math.hypot(p.px - p.ax, p.py - p.ay);
    if ((this.frame - p.start < 10 || this.moveOn()) && len < 0.02) return; // a slow tap must stay a tap
    const fr = p.cand; p.cand = null;
    if (this.fronts.indexOf(fr) < 0) return;
    const stt = this.strength(fr, this.frame);
    p.grab = { carry: fr.amp * Math.exp(-(this.frame - fr.t0) / this.tau(fr)) };
    this.fronts = this.fronts.filter((q) => q !== fr && q.par !== fr);
    this.collapses.push({ u: fr.u, v: fr.v, r: stt.r, tu: p.ax, tv: p.ay, t0: this.frame, dir: fr.dir });
    this.zv += 0.008; this.energy = Math.min(1, this.energy + 0.3);
  }
  dragTo(u, v) {
    const p = this.press; if (!p) return;
    p.fu = u; p.fv = v; let dx = u - p.ax, dy = v - p.ay;
    const L = Math.sqrt(dx * dx + dy * dy), MAX = this.MAXPULL;
    if (L > 0.0001) { const Lc = MAX * Math.tanh(L / MAX); dx *= Lc / L; dy *= Lc / L; }
    // holding still is a tap, dragging is a pull: a finger that only drifts a little is still holding
    if (this.moveOn()) { p.out = L > (p.out ? 0.03 : 0.045); if (!p.out) dx = dy = 0; }
    p.px = p.ax + dx; p.py = p.ay + dy;
  }
  down(e) {
    e.preventDefault();
    if (this.demo) { this.demo = null; this.newSheet(); this.forceUpdate(); }
    const endT = Math.max(this.done, this.lost);
    if (endT >= 0) { if (this.frame - endT > 90) { this.newSheet(); this.forceUpdate(); } return; }
    try { this.cv.setPointerCapture(e.pointerId); } catch (x) {}
    const [u, v] = this.uv(e);
    this.pressAt(u, v, e.pointerId);
  }
  move(e) { const p = this.press; if (!p || p.id !== e.pointerId) return; const [u, v] = this.uv(e); this.dragTo(u, v); }
  up(e) { const p = this.press; if (!p || p.id !== e.pointerId) return; this.release(); }
  power(p) {
    const hold = Math.min(1, (this.frame - p.start) / 60), len = Math.hypot(p.px - p.ax, p.py - p.ay);
    const grip = 0.35 + 0.65 * p.intact, carry = p.grab ? p.grab.carry : 0;
    const A = Math.min(3, carry + (0.8 + 0.1 * hold + 0.9 * Math.min(1, len / (this.MAXPULL * 0.85))) * grip);
    return { hold: hold, len: len, carry: carry, A: A, pow: Math.min(1, A / 2) };
  }
  release() {
    this.tryGrab();
    const p = this.press; this.press = null;
    if (!p || this.done >= 0 || this.lost >= 0) return;
    this.taps++; if (this.tStart < 0) this.tStart = this.frame; (this.acts = this.acts || []).push(this.frame);
    const pw = this.power(p), dx = p.px - p.ax, dy = p.py - p.ay;
    if (p.rings && pw.len <= 0.02 && !(pw.carry > 0)) { this.taps--; return; } // rings already went off while holding
    const shot = { u: p.ax, v: p.ay, amp: Math.min(2.6, pw.A), hard: pw.len > 0.02 || pw.carry > 0, hot: pw.carry > 0, span: this.pshape(pw.len).span };
    if (shot.hard && pw.len > 0.02) { const sh = this.pshape(pw.len); shot.tm = sh.tm; shot.sm = sh.sm; }
    this.noise = Math.min(2, (this.noise || 0) + (shot.hard ? 0.3 : 0.2));
    if (this.INF.arc && this.moveOn() && !shot.hard && this.frame - p.start < this.HOLDT) { // Charge first: a quick tap only sends current down the rails
      this.railTap(p.ax, p.ay, shot.pow); this.flares.push({ u: p.ax, v: p.ay, t0: this.frame, kind: 'tap', big: false }); return;
    }
    if (this.INF.touch && this.moveOn() && !shot.hard) { shot.tid = this.tidN = (this.tidN || 0) + 1; this.railTap(p.ax, p.ay, shot.pow, shot.tid); } // a tap sends a pulse down the rails and a ring, together one touch
    if (pw.len > 0.02) { shot.dir = Math.atan2(-dy, -dx); this.snap = { ax: p.ax, ay: p.ay, dx: dx, dy: dy, t0: this.frame }; }
    if (this.INF.lim && (!shot.hard || this.INF.feed) && this.moveOn()) {
      // two moves in hand, each comes back after REST. With none left a tap or pull is weak, and it feeds the plant.
      const have = this.tapsLeft(), x = Math.min(1, have); this.tapN = Math.max(0, have - 1); this.lastTap = this.frame;
      shot.pow = Math.max(0.12, x * x); if (this.INF.feed) shot.amp *= 0.15 + 0.85 * shot.pow; if (this.INF.feed && x < 0.8) this.feeds.push({ u: p.ax, v: p.ay, n: Math.round(7 * (this.DENS || 1) * (1 - x)), t: 0 });
    }
    if (shot.hard) this.pullN = (this.pullN || 0) + 1;
    if (this.INF.jam && shot.hard && this.moveOn()) { const j = this.jamPow(); if (j.n) { shot.pow = Math.min(shot.pow === undefined ? 1 : shot.pow, j.pow); shot.amp *= 0.3 + 0.7 * j.pow; } } // pulls still flying weaken a new one
    this.fire(shot);
    if (shot.dir !== undefined && this.moveOn()) this.throwStrays(shot, pw.pow);
    this.flares.push({ u: p.ax, v: p.ay, t0: this.frame, kind: shot.hard ? 'launch' : 'tap', big: false, pow: shot.pow });
    if (pw.carry > 0) this.flares.push({ u: p.ax, v: p.ay, t0: this.frame, kind: 'pink', big: true });
    if (this.echo > 0) { this.echo--; const m = { u: 1 - shot.u, v: 1 - shot.v, amp: shot.amp, hard: shot.hard }; if (shot.dir !== undefined) m.dir = shot.dir + Math.PI; this.fire(m); }
    const soft = this.moveOn() && !shot.hard ? 1 - 0.8 * this.WEIGHT : 1; this.zv -= (0.006 + pw.pow * 0.014) * soft; // taps no longer wobble the whole screen
    this.sq = { ang: pw.len > 0.02 ? Math.atan2(dy, dx) : 0, amt: (0.01 + pw.pow * 0.022) * soft * (this.moveOn() ? 1 - this.WEIGHT : 1), t0: this.frame, ring: pw.len <= 0.02 };
    this.energy = Math.min(1, this.energy + 0.3 * pw.pow);
  }
  apex(u, v, A) {
    const rad = 0.02 + 0.03 * A, dmg = 0.8 * A * A;
    this.forDotsNear(u, v, rad, (k, d) => this.damage(k, dmg * (1 - 0.5 * d / rad)));
    this.flares.push({ u: u, v: v, t0: this.frame, kind: 'blast', big: A > 1.3 });
  }
  forDotsNear(u, v, rad, fn) {
    const G = this.G, P = this.P, ci = Math.floor(u * G), cj = Math.floor(v * G), r = Math.ceil(rad * G);
    for (let j = cj - r; j <= cj + r; j++) for (let i = ci - r; i <= ci + r; i++) {
      if (i < 0 || j < 0 || i >= G || j >= G) continue;
      const B = this.bucket[j * G + i];
      for (let q = 0; q < B.length; q++) { const k = B[q], d = Math.hypot(P.u[k] - u, P.v[k] - v); if (d <= rad) fn(k, d); }
    }
  }
  lifeOf(k) { return Math.max(6, (this.isT && this.isT[k] ? Math.max(3, this.PRIME_S) : this.PRIME_S) * 60); }
  prime(k, a, t0) {
    if (a <= 0 || this.moveOn()) return;
    if (this.inf && this.inf[k] && this.INF.res && this.RT[0]) { a *= 1 - this.ires[k * 4]; if (a <= 0) return; }
    const f = this.frame;
    if (this.pq[k] < 0.01 || f - this.pt[k] >= this.lifeOf(k)) { this.pq[k] = 0; this.pt[k] = t0 !== undefined ? t0 : f; }
    this.pq[k] = Math.min(1, this.pq[k] + a);
  }
  damage(k, d, fuel, streak) {
    if (this.st[k] !== 0 || d <= 0 || this.P.stone[k] || (this.isT && this.isT[k])) return;
    if (this.mods && this.mods.pulse) d *= 1 - 0.8 * Math.max(0, Math.min(1, (this.sync[k] - 0.55) / 0.35));
    const src = this.dmgSrc === undefined ? 1 : this.dmgSrc;
    if (this.inf && this.inf[k] && this.INF.res && this.RT[src]) d *= 1 - this.ires[k * 4 + src];
    if (this.inf && this.inf[k] && this.INF.frag && this.isCore(k)) d *= 0.6;
    if (this.inf && this.inf[k]) d *= this.INFT === undefined ? 0.5 : this.INFT;
    if (this.inf && this.inf[k]) { this.hitD += Math.min(0.6, d); this.hitK = k; if (this.INF.hurt) this.wound(k, d); }
    this.hp[k] -= d; this.flash[k] = Math.min(1, this.flash[k] + d * 1.5);
    if (this.hp[k] <= 0) { this.killSrc = src; this.explode(k, fuel === undefined ? 1 : fuel, streak || 0); }
  }
  pushEv(ev) {
    const n = this.P.n; if (!this.evDue || this.evDue.length !== n) { this.evDue = new Int32Array(n).fill(-1); this.evF = new Float32Array(n); }
    const q = ev.k; if (this.evDue[q] >= this.frame && this.evF[q] >= ev.fuel * 0.95 && !(ev.heat > 0.3)) return;
    this.evDue[q] = ev.at; this.evF[q] = Math.max(ev.fuel, this.evDue[q] >= this.frame ? this.evF[q] : 0); this.events.push(ev);
  }
  explode(k, fuel, streak) {
    if (fuel === undefined) fuel = 1;
    streak = streak || 0;
    const fNow = this.frame;
    if (fNow - this.chainLast <= 30) this.chain++; else this.chain = 1;
    this.chainLast = fNow; this.chainBest = Math.max(this.chainBest, this.chain); this.chainShow = fNow;
    if (this.chain % 50 === 0) { this.zv += 0.012; this.energy = Math.min(1, this.energy + 0.4); }
    const cm = Math.min(1, this.chain / 150), sm = Math.min(1, streak / 24);
    this.sk[k] = Math.max(sm, cm * 0.7);
    const f = this.frame, P = this.P;
    const heat = this.pr[k]; this.ce[k] = heat;
    const nf = Math.min(this.cleanCtx ? 2 : 1.5, fuel * this.FUELDECAY + 0.5 * heat + this.SKF * sm + (this.cleanCtx ? 0.5 : 0));
    if (this.inf && this.inf[k]) this.infKill(k, this.killSrc === undefined ? 1 : this.killSrc, heat);
    this.st[k] = 1; this.tx[k] = f; this.hp[k] = 0; this.pr[k] = 0; this.pq[k] = 0; this.dead++; if (this.hk) this.hk[k] = 0;
    if (this.blightB) this.blightHit(P.u[k], P.v[k], 0.013 * (1 + heat));
    if (nf < 0.12 || this.moveOn()) return;
    const hot = !!this.hotCtx;
    if (P.lines && this.INF.line) {
      const from = this.lnCtx === undefined ? -1 : this.lnCtx; // a burn keeps its full heat along the line it came in on
      for (let e = P.nl[k]; e < P.nl[k + 1]; e++) { const li = P.nlL[e], fu = from < 0 || from === li ? nf : nf * 0.5; for (const d of [1, -1]) { const q = this.lineAt(P.lines[li], P.nlP[e] + d); if (q >= 0) this.pushEv({ k: q, at: f + 3, heat: heat, fuel: fu, streak: streak + 1, hot: hot, src: this.killSrc, ln: li }); } }
    } else {
    if (P.next[k] >= 0) this.pushEv({ k: P.next[k], at: f + 3, heat: heat, fuel: nf, streak: streak + 1, hot: hot, src: this.killSrc });
    if (P.prev[k] >= 0) this.pushEv({ k: P.prev[k], at: f + 3, heat: heat, fuel: nf, streak: streak + 1, hot: hot, src: this.killSrc });
    }
    if (this.mothsT) this.mothsT.forEach((m) => { const dx = m.x - P.u[k], dy = m.y - P.v[k], dd = Math.hypot(dx, dy); if (m.state === 'rest' && dd < 0.035) { m.singe += 0.15; m.hitT = f; m.vx += dx / (dd + 1e-4) * 0.006; m.vy += dy / (dd + 1e-4) * 0.006; for (let q = 0; q < 4; q++) m.fl.push({ ox: (Math.random() - 0.5) * 0.02, oy: (Math.random() - 0.5) * 0.01, t0: f, life: 16 + Math.random() * 14, s: 0.8 + Math.random() * 0.6, vx: (Math.random() - 0.5) * 0.0008 }); } });
    const clean = !!this.cleanCtx;
    if (clean) this.flares.push({ u: P.u[k], v: P.v[k], t0: f, kind: 'blast', big: false });
    if (this.onExplode) this.onExplode(k, heat);
    const br = (this.BRM || 1) * (0.022 + 0.03 * heat) * (1 + this.SKB * sm + this.CMB * cm) * (clean ? 1.8 : 1);
    this.forDotsNear(P.u[k], P.v[k], br, (q, dd) => { if (q !== k && P.ring[q] !== P.ring[k] && (hot || !this.wallBlocks(k, q))) this.pushEv({ k: q, at: f + 4 + Math.round(dd * 120), heat: heat * (1 - dd / br), fuel: nf * 0.9, streak: Math.floor(streak * 0.5), hot: hot, src: this.killSrc }); });
    this.meltAt(P.u[k], P.v[k], 0.3, 1.2);
    if (this.parts.length < 700) for (let q = 0; q < 2; q++) {
      const an = Math.random() * 6.2832, sp = 0.002 + Math.random() * 0.004;
      this.parts.push({ x: P.u[k], y: P.v[k], vx: Math.cos(an) * sp, vy: Math.sin(an) * sp, t0: f, life: 24 + Math.random() * 16, c: Math.random() < 0.55 ? '90,240,220' : '255,80,170' });
    }
  }
  fire(s) {
    const quick = s.hard && this.moveOn() ? Math.max(1, Math.min(this.PULLV, 1 / this.WS)) : 1, spd = this.CUV * this.sz * Math.min(2.6, 0.75 + 0.35 * s.amp * s.amp) * this.WS * quick * (s.sm || 1);
    const slw = this.INF.touch && this.moveOn() ? this.MSPD : 1, fr = { u: s.u, v: s.v, t0: this.frame, amp: s.amp, dir: s.dir, shock: !!s.shock, spd: spd * slw, hard: !!s.hard, hot: !!s.hot, bcn: !!s.bcn, pow: s.pow, span: s.span || 0.55, tauMul: (s.tm || 1) / this.WS / quick / slw, tid: s.tid || (this.tidN = (this.tidN || 0) + 1) };
    this.fronts.push(fr);
    this.spawnReflections(fr);
    while (this.fronts.filter((q) => !q.refl && !q.bcn).length > 6) { const old = this.fronts.find((q) => !q.refl && !q.bcn); this.fronts = this.fronts.filter((q) => q !== old && q.par !== old); }
  }
  spawnReflections(fr) { this.makeReflections(fr).forEach((r) => this.fronts.push(r)); }
  makeReflections(fr) {
    const list = [];
    if (fr.shock || fr.refl) return list;
    if (!this.noEdgeEcho) [['L', 2 * this.X0 - fr.u, fr.v, 1], ['R', 2 * this.X1 - fr.u, fr.v, 1], ['T', fr.u, 2 * this.Y0 - fr.v, 0], ['B', fr.u, 2 * this.Y1 - fr.v, 0]].forEach((e) => {
      const rf = { u: e[1], v: e[2], t0: fr.t0, amp: fr.amp * 0.4, spd: fr.spd, hard: fr.hard, hot: fr.hot, shock: false, refl: { edge: e[0] }, par: fr, tauMul: 0.55 * (fr.tauMul || 1), span: fr.span };
      if (fr.dir !== undefined) { const ex = Math.cos(fr.dir), ey = Math.sin(fr.dir); rf.dir = e[3] ? Math.atan2(ey, -ex) : Math.atan2(-ey, ex); }
      list.push(rf);
    });
    if (this.obsOn && this.obsOn.mirror && this.mirrors) this.mirrors.forEach((m) => {
      const ex = m.bx - m.ax, ey = m.by - m.ay, L = Math.hypot(ex, ey), tx = ex / L, ty = ey / L, nx0 = -ty, ny0 = tx, sd = (fr.u - m.ax) * nx0 + (fr.v - m.ay) * ny0;
      if (Math.abs(sd) < 0.004) return;
      const rf = { u: fr.u - 2 * sd * nx0, v: fr.v - 2 * sd * ny0, t0: fr.t0, amp: fr.amp * 0.6, spd: fr.spd, hard: fr.hard, hot: fr.hot, shock: false, refl: { mir: m, side: Math.sign(sd) }, par: fr, tauMul: 0.75 * (fr.tauMul || 1), span: fr.span };
      if (fr.dir !== undefined) { const ux = Math.cos(fr.dir), uy = Math.sin(fr.dir), dt = ux * nx0 + uy * ny0; rf.dir = Math.atan2(uy - 2 * dt * ny0, ux - 2 * dt * nx0); }
      list.push(rf);
    });
    if (!this.walls || !this.walls.length) return list;
    const dx = fr.u - 0.5, dy = fr.v - 0.5, d = Math.hypot(dx, dy) || 1e-6, nx = dx / d, ny = dy / d;
    let out = null, inn = null;
    this.walls.forEach((w) => { if (w.rad > d) { if (!out || w.rad < out.rad) out = w; } else if (!inn || w.rad > inn.rad) inn = w; });
    [out, inn].forEach((w) => {
      if (!w) return;
      const sg = w.rad > d ? 1 : -1, h = Math.abs(w.rad - d);
      const rf = { u: fr.u + nx * 2 * h * sg, v: fr.v + ny * 2 * h * sg, t0: fr.t0, amp: fr.amp * 0.4, spd: fr.spd, hard: fr.hard, hot: fr.hot, shock: false, refl: { w: w, side: sg }, par: fr, tauMul: 0.55 * (fr.tauMul || 1), span: fr.span };
      if (fr.dir !== undefined) { const ex = Math.cos(fr.dir), ey = Math.sin(fr.dir), dt = ex * nx + ey * ny; rf.dir = Math.atan2(ey - 2 * dt * ny, ex - 2 * dt * nx); }
      list.push(rf);
    });
    return list;
  }
  tau(fr) { return (fr.dir !== undefined ? 240 : 170) * (fr.tauMul || 1); }
  strength(fr, f) {
    const age = f - fr.t0, r = age * fr.spd;
    return { r: r, s: (fr.up || 1) * fr.amp * Math.exp(-age / this.tau(fr)) / Math.sqrt(1 + r * (fr.dir !== undefined ? 3 : 9)) };
  }
  inSpan(fr, x, y) {
    if (fr.dir !== undefined) { let a = Math.atan2(y - fr.v, x - fr.u) - fr.dir; a = Math.atan2(Math.sin(a), Math.cos(a)); if (Math.abs(a) >= (fr.span || 0.55)) return false; }
    if (!fr.refl) return true;
    if (fr.refl.bar) { const B = fr.refl, h = (x - B.x) * B.nx + (y - B.y) * B.ny; if (h * B.sg >= 0) return false; return this.blocked(fr.par, x - 2 * h * B.nx, y - 2 * h * B.ny); }
    if (fr.refl.edge) return x >= this.X0 && x <= this.X1 && y >= this.Y0 && y <= this.Y1;
    if (fr.refl.mir) {
      if (!this.obsOn.mirror) return false;
      const m = fr.refl.mir, ex = m.bx - m.ax, ey = m.by - m.ay, L = Math.hypot(ex, ey), nx0 = -ey / L, ny0 = ex / L, sd = (x - m.ax) * nx0 + (y - m.ay) * ny0;
      if (Math.sign(sd) !== fr.refl.side || x < 0 || x > 1 || y < 0 || y > 1) return false;
      const rx = x - fr.u, ry = y - fr.v, den = rx * ey - ry * ex; if (Math.abs(den) < 1e-9) return false;
      const qx = m.ax - fr.u, qy = m.ay - fr.v, t = (qx * ry - qy * rx) / den, s2 = (qx * ey - qy * ex) / den;
      return t >= 0 && t <= 1 && s2 >= 0 && s2 <= 1;
    }
    const w = fr.refl.w, rr = Math.hypot(x - 0.5, y - 0.5);
    if (fr.refl.side > 0 ? rr > w.rad : rr < w.rad) return false;
    const ax = fr.u - 0.5, ay = fr.v - 0.5, bx = x - fr.u, by = y - fr.v, A2 = bx * bx + by * by;
    if (A2 < 1e-12) return false;
    const B2 = 2 * (ax * bx + ay * by), C2 = ax * ax + ay * ay - w.rad * w.rad, disc = B2 * B2 - 4 * A2 * C2;
    if (disc < 0) return false;
    const sq = Math.sqrt(disc); let t = (-B2 - sq) / (2 * A2); if (t < 0 || t > 1) t = (-B2 + sq) / (2 * A2);
    if (t < 0 || t > 1) return false;
    const gc = w.gc + this.om[w.r0] * this.rotT;
    return Math.abs(this.wrapA(Math.atan2(ay + t * by, ax + t * bx) - gc)) > w.gh;
  }
  computeSparks() {
    const f = this.frame, out = [], F = this.fronts.map((fr) => Object.assign({ fr: fr }, this.strength(fr, f)));
    this.fronts = this.fronts.filter((fr, i) => F[i].s > 0.02 && F[i].r < 1.5);
    this.fs = F.filter((A) => A.s > 0.02 && A.r < 1.5);
    for (let i = 0; i < F.length; i++) for (let j = i + 1; j < F.length; j++) {
      const A = F[i], B = F[j], s = Math.sqrt(A.s * B.s);
      if (s < 0.03 || A.fr.par === B.fr || B.fr.par === A.fr) continue;
      const dx = B.fr.u - A.fr.u, dy = B.fr.v - A.fr.v, dd = Math.hypot(dx, dy);
      if (dd < 1e-4) continue;
      for (let sub = 0; sub < 4; sub++) {
        const ra = A.r - sub * 0.25 * A.fr.spd, rb = B.r - sub * 0.25 * B.fr.spd;
        if (ra <= 0 || rb <= 0 || dd > ra + rb || dd < Math.abs(ra - rb)) continue;
        const a = (ra * ra - rb * rb + dd * dd) / (2 * dd), h = Math.sqrt(Math.max(0, ra * ra - a * a));
        const mx = A.fr.u + a * dx / dd, my = A.fr.v + a * dy / dd, ox = -h * dy / dd, oy = h * dx / dd;
        [[mx + ox, my + oy], [mx - ox, my - oy]].forEach((q) => {
          if (q[0] < 0 || q[0] > 1 || q[1] < 0 || q[1] > 1) return;
          if (!this.inSpan(A.fr, q[0], q[1]) || !this.inSpan(B.fr, q[0], q[1])) return;
          out.push({ u: q[0], v: q[1], s: Math.min(1.2, s), vis: sub === 0, hard: A.fr.hard || B.fr.hard, det: A.fr.hard && B.fr.hard });
          if ((this.INF.stage ? this.root(A.fr) !== this.root(B.fr) && s >= (A.fr.refl || B.fr.refl ? this.ECHO_S || 0.12 : 0.05) : !A.fr.refl && !B.fr.refl) && !A.fr.shock && !B.fr.shock && A.fr.hard === B.fr.hard && !this.faint(A.fr) && !this.faint(B.fr)) { // tap x tap or pull x pull; a pull must not wall itself off on its own tap's ripple
            const o = out[out.length - 1], ax = (q[0] - A.fr.u) / ra - (q[0] - B.fr.u) / rb, ay = (q[1] - A.fr.v) / ra - (q[1] - B.fr.v) / rb, L = Math.hypot(ax, ay) || 1; o.prim = 1; o.fa = A.fr; o.fb = B.fr; o.ech = !!(A.fr.refl || B.fr.refl); o.nx = ax / L; o.ny = ay / L; } // normal of the trail the crossing draws
        });
      }
    }
    F.forEach((A) => {
      if (!A.fr.shock || A.s < 0.06) return;
      for (let k = 0; k < 56; k++) { const an = k / 56 * 6.2832, x = A.fr.u + Math.cos(an) * A.r, y = A.fr.v + Math.sin(an) * A.r; if (x > 0 && x < 1 && y > 0 && y < 1) out.push({ u: x, v: y, s: A.s * 0.5, shock: true, vis: true }); }
    });
    if (this.extraSparks && this.extraSparks.length) { out.push(...this.extraSparks); this.extraSparks = []; }
    this.sparks = out;
    if (this.aid && this.aid.trail) { const f2 = this.frame; this.trailP = (this.trailP || []).filter((q) => f2 - q.t < 70); out.forEach((q) => { if (q.vis && !q.shock) this.trailP.push({ u: q.u, v: q.v, t: f2, s: q.s }); }); if (this.trailP.length > 2500) this.trailP.splice(0, this.trailP.length - 2500); }
  }
  trigger(m) {
    const k = m.kind, f = this.frame;
    this.flares.push({ u: m.u, v: m.v, t0: f, kind: 'moth', hue: this.KINDS[k].hue, big: true });
    this.zv += 0.018; this.energy = Math.min(1, this.energy + 0.8);
    if (k === 'ember') this.forDotsNear(m.u, m.v, 0.06, (q, d) => this.damage(q, 1.4 * (1 - d / 0.09)));
    if (k === 'prism') this.emitters.push({ u: m.u, v: m.v, left: 3, next: f + 10 });
    if (k === 'echo') this.echo += 3;
    if (k === 'gold') this.fire({ u: m.u, v: m.v, amp: 1.2, shock: true });
    if (k === 'frost') for (let r = 0; r < 6; r++) {
      const an = r * Math.PI / 3 + Math.random() * 0.3;
      for (let s = 0; s < 30; s++) this.forDotsNear(m.u + Math.cos(an) * s * 0.012, m.v + Math.sin(an) * s * 0.012, 0.012, (q) => this.damage(q, 1.2));
    }
  }
  stepDots() {
    const f = this.frame, P = this.P, n = P.n, G = this.G;
    if (this.obj !== 'clear') this.sparks.forEach((s) => {
      if (!s.det || s.s < 0.12) return;
      this.hearts.forEach((h) => { if (h.alive && Math.hypot(P.u[h.k] - s.u, P.v[h.k] - s.v) < 0.06) { const w = this.pr[h.k]; if (w >= 0.2) { h.hp -= s.s * 1.5 * w; h.hitT = f; } } });
      if (this.blightB) this.blightHit(s.u, s.v, 0.004 * s.s);
      this.mothsT.forEach((m) => { if (m.state === 'rest' && Math.hypot(m.x - s.u, m.y - s.v) < 0.03) { m.state = 'dead'; m.t = f; m.singe = 1.2; m.vx += (m.x - s.u) * 0.2; m.vy -= 0.002; } });
    });
    const mvOn = this.moveOn(); if (mvOn) (this.stepSoak(), this.stepMoves(), this.JEL > 0 && this.stepJelly(), this.stepDrift());
    else this.sparks.forEach((s) => this.forDotsNear(s.u, s.v, 0.022, (k, d) => {
      if (this.st[k] !== 0 || this.P.stone[k] || P.damp[k]) return;
      this.lt[k] = this.frame;
      const fall = 1 - d / 0.027;
      if (s.det && !s.shock) {
        if (s.s >= 0.12) { this.cleanCtx = this.pr[k] >= 0.85; this.dmgSrc = 2; this.damage(k, (0.25 + 1.6 * this.pr[k]) * Math.min(1.5, s.s * 2.2) * fall); this.cleanCtx = false; this.dmgSrc = undefined; }
        return;
      }
      if (s.s >= 0.04 || s.shock) this.prime(k, (s.shock ? 0.08 : this.CH_GAIN * Math.min(1, s.s * 1.6)) * fall);
    }));
    if (this.events.length) {
      const keep = [];
      for (let q = 0; q < this.events.length; q++) { const ev = this.events[q]; if (f >= ev.at) { if (this.st[ev.k] === 0) { const fu = ev.fuel === undefined ? 1 : ev.fuel; this.hotCtx = !!ev.hot; this.lnCtx = ev.ln; this.dmgSrc = ev.src === undefined ? 1 : ev.src; this.damage(ev.k, this.SINGE * fu + 2.4 * this.pr[ev.k] * Math.min(1, fu) + this.HEATB * (ev.heat || 0) * fu, fu, ev.streak || 0); this.hotCtx = false; this.lnCtx = undefined; } } else keep.push(ev); }
      this.events = keep; this.dmgSrc = undefined;
    }
    const FS = this.fs || [];
    for (let q = 0; q < FS.length; q++) {
      const A = FS[q]; if (A.r <= 0.004 || A.s < 0.03 || A.fr.shock) continue;
      const fr = A.fr, s = Math.min(1.4, A.s), band = 0.026, cnt = Math.max(16, Math.round(A.r * 160));
      const seen = this._seen || (this._seen = new Int32Array(P.n)); const stamp = (this._stamp = (this._stamp || 0) + 1);
      for (let c = 0; c < cnt; c++) {
        const an = c / cnt * 6.2832, cx = fr.u + Math.cos(an) * A.r, cy = fr.v + Math.sin(an) * A.r;
        if (cx < -0.03 || cx > 1.03 || cy < -0.03 || cy > 1.03 || !this.inSpan(fr, cx, cy)) continue;
        this.forDotsNear(cx, cy, band, (k) => {
          if (seen[k] === stamp || this.st[k] !== 0 || P.stone[k] || P.damp[k]) return; seen[k] = stamp;
          const d = Math.hypot(P.u[k] - fr.u, P.v[k] - fr.v) - A.r, gg = Math.exp(-(d / 0.012) * (d / 0.012));
          if (mvOn) { this.moveFront(A, k, d, gg); return; }
          if (this.mods && this.mods.pulse) this.ph[k] += (Math.random() - 0.5) * 6 * Math.min(1, s * gg * 2);
          if (this.COND > 0 && P.layout === 'rings' && s * gg > 0.12) { const rg = P.ring[k]; if (!fr.cr) fr.cr = new Set(); if (!fr.cr.has(rg)) { fr.cr.add(rg); const a0 = P.a[k] - (this.ringRot ? this.ringRot[rg] || 0 : 0), cs = s * this.COND; for (const dr of [1, -1]) this.condP.push({ ring: rg, a: a0, dir: dr, s: cs, hard: fr.hard, hot: fr.hot, trav: 0 }); } }
          if (this.COND > 0 && P.lines && this.INF.line && s * gg > 0.12) { if (!fr.cr) fr.cr = new Set(); for (let e = P.nl[k]; e < P.nl[k + 1]; e++) { const li = P.nlL[e]; if (fr.cr.has(li)) continue; fr.cr.add(li); if ((li + fr.t0) % P.lskip) continue; for (const dr of [1, -1]) this.condP.push({ ln: li, p: P.nlP[e], dir: dr, s: s * this.COND * P.lgain, hard: fr.hard, hot: fr.hot, trav: 0 }); } }
          const hi = this.hIdx ? this.hIdx[k] : -1;
          if (hi >= 0) { const h = this.hearts[hi]; if (!fr.hard) this.prime(k, 0.12 * s * gg); else if (h.alive && this.pr[k] >= 0.5) { h.hp -= 0.25 * s * gg * this.pr[k]; h.hitT = this.frame; } }
          if (fr.hard) { if (fr.hot) { this.hotCtx = true; this.damage(k, this.HDMG * s * s * gg * (0.45 + 1.6 * this.pr[k])); this.hotCtx = false; } else if (this.pr[k] >= (this.LONE_TH || 0.95)) this.damage(k, this.HDMG * s * gg * 3); }
          else { this.prime(k, (this.WGAIN + this.FEED * this.pr[k]) * s * gg); this.lt[k] = this.frame; }
        });
      }
    }
    for (let k = 0; k < n; k++) {
      const pk = this.pr[k]; if (pk <= 0.45 || this.st[k] !== 0) continue;
      const tgt = Math.min(0.6, pk - 0.15);
      for (let side = 0; side < 2; side++) { const q = side ? P.prev[k] : P.next[k]; if (q < 0 || this.st[q] !== 0 || P.stone[q]) continue; if (this.pq[q] < tgt) { this.prime(q, Math.min(0.01, tgt - this.pq[q]), this.pt[k]); this.lt[q] = f; } }
    }
    this.hole.fill(0);
    let gone = 0;
    for (let k = 0; k < n; k++) {
      const st = this.st[k];
      this.flash[k] *= 0.9;
      if (st === 0) { if (this.hp[k] < 1) this.hp[k] = Math.min(1, this.hp[k] + this.HEAL); if (this.pq[k] > 0) { const x = (f - this.pt[k]) / this.lifeOf(k); if (x >= 1) { this.pq[k] = 0; this.pr[k] = 0; } else { const pk = this.PEAK; this.pr[k] = this.pq[k] * (pk > 0.001 && x < pk ? (x / pk) * (x / pk) : 1 - (x - pk) / (1 - pk)); } } else this.pr[k] = 0; }
      else {
        gone++; this.hole[P.cell[k]] += 1;
        if (st === 1 && f - this.tx[k] > 22) this.st[k] = 2;
        else if (st === 2 && this.done < 0 && f - this.tx[k] > this.RESPAWN) { this.st[k] = 0; this.hp[k] = 0.2; if (this.imm && this.obj === 'infection') this.imm[k] = f + this.SCAR; this.pr[k] = 0; this.pq[k] = 0; this.dead--; this.hk[k] = 0; if (this.ph) { this.ph[k] = Math.random() * 6.2832; this.sync[k] = 0; } if (P.layout === 'rings') { P.a[k] = this.relaxTarget(k); P.u[k] = 0.5 + Math.cos(P.a[k]) * P.rad[k]; P.v[k] = 0.5 + Math.sin(P.a[k]) * P.rad[k]; } else { P.u[k] = P.u0[k]; P.v[k] = P.v0[k]; } P.pu[k] = P.u[k]; P.pv[k] = P.v[k]; }
      }
    }
    for (let c = 0; c < G * G; c++) if (this.cellCount[c]) this.hole[c] /= this.cellCount[c];
    this.noise = (this.noise || 0) * 0.985;
    const nz = Math.round(Math.max(0, this.noise - 0.35) * 5);
    if (nz > 0 && this.done < 0) for (let k = 0; k < n; k++) if (this.st[k] === 2) this.tx[k] -= nz;
    if (this.mods && this.mods.regrow) {
      const GK = this.gk, rate = 0.0045 * (1 + 2 * Math.max(0, this.noise - 0.35));
      for (let k = 0; k < n; k++) {
        if (this.st[k] !== 2) { GK[k] = 0; continue; }
        let dead = 0, tot = 0, q = k;
        for (let s2 = 0; s2 < 4; s2++) { q = P.next[q]; if (q < 0 || q === k) break; tot++; if (this.st[q] !== 0 || P.stone[q]) dead++; }
        q = k; for (let s2 = 0; s2 < 4; s2++) { q = P.prev[q]; if (q < 0 || q === k) break; tot++; if (this.st[q] !== 0 || P.stone[q]) dead++; }
        const e = tot ? dead / tot : 1;
        GK[k] = e > 0.5 ? Math.min(1, GK[k] + rate * (e - 0.4) / 0.6) : Math.max(0, GK[k] - 0.006);
        if (GK[k] > 0.35 && this.done < 0 && this.hz[k] !== 2) this.tx[k] -= Math.round(12 * (GK[k] - 0.35) / 0.65);
      }
    }
    this.cleared = gone / Math.max(1, n - (this.nStone || 0)); this.best = Math.max(this.best, this.cleared);
    this.parts = this.parts.filter((q) => { q.x += q.vx; q.y += q.vy; q.vx *= 0.95; q.vy *= 0.95; return f - q.t0 < q.life; });
  }
  revive(k, d, bit) {
    if (this.st[k] !== 2 || this.done >= 0 || this.frame - this.tx[k] < 40) return;
    if (this.hz && this.hz[k] === 2) return;
    bit = bit || 1; if (this.hk[k] & bit) return;
    const first = !this.hk[k]; this.hk[k] |= bit;
    const f = this.frame, due = this.tx[k] + this.RESPAWN;
    if (first || due > f + d) this.tx[k] = Math.min(this.tx[k], f - this.RESPAWN + d);
    else this.tx[k] -= Math.ceil((due - f) * 0.55);
  }
  regFieldK(k) {
    const M = this.mods || {}, b = this.hk[k], nb = (b & 1) + ((b >> 1) & 1) + ((b >> 2) & 1);
    if (M.regrow) return this.gk[k];
    return Math.max(M.turing ? this.regField(this.P.u[k], this.P.v[k]) : 0, nb ? 0.3 + 0.35 * (nb - 1) : 0);
  }
  regField(u, v) {
    const M = this.mods || {};
    if (M.turing) { const TG = this.TG, i = Math.max(0, Math.min(TG - 1, Math.floor(u * TG))), j = Math.max(0, Math.min(TG - 1, Math.floor(v * TG))); return this.tsrc[j * TG + i] ? 0 : Math.max(0, Math.min(1, (this.tv[j * TG + i] - 0.1) / 0.15)); }
    return 0;
  }
  // A priming line bounces once, off a wall or the screen edge, and runs back with a little more reach.
  ricochet(c) {
    if (!c.fz || c.rb || !this.INF.ric || c.dist < 0.015) return false;
    const u = c.u, v = c.v, W = this.hits; c.rb = 1; c.dir = -c.dir; c.far += 0.2; c.s = Math.max(c.s, 0.4); c.met2 = null; c.slow = 0;
    if (W.length < 24) W.push({ u: u, v: v, a: c.pu === undefined ? 0 : Math.atan2(c.pv - v, c.pu - u), t0: this.frame, b: false, r: Array.from({ length: 4 }, () => [(Math.random() - 0.5) * 1.6, 0.6 + Math.random() * 0.8]) });
    return true;
  }
  edge(u, v) { return u < this.X0 + 0.005 || u > this.X1 - 0.005 || v < this.Y0 + 0.005 || v > this.Y1 - 0.005; }
  solid(k) { return this.P.stone[k] || (this.wallT && this.wallT[k] > this.frame && !this.inf[k]); }
  // Same comets as stepCond, but running along P.lines. They switch lines at shared dots and split at a hub.
  stepLines() {
    const P = this.P, f = this.frame, out = [], born = [];
    if (this.condP.length > 400) this.condP.splice(0, this.condP.length - 400);
    for (const c of this.condP) {
      const l = P.lines[c.ln], m = l.ids.length, vc = this.drag(c), w = vc / l.step, p0 = c.p;
      c.p += c.dir * w; c.trav += w; c.s *= this.CDEC || 0.985;
      if (c.s < 0.035 || c.trav > m || (c.fz && (c.dist += vc) > c.far)) continue;
      const end = !l.closed && (c.p < 0 || c.p > m - 1);
      if (P.hop) {
        const lo = Math.ceil(Math.min(p0, c.p) + 1e-6), hi = Math.floor(Math.max(p0, c.p) + 1e-6);
        for (let i = lo; i <= hi; i++) {
          const k = this.lineAt(l, i); if (k < 0 || this.st[k] !== 0) continue; const deg = P.nl[k + 1] - P.nl[k]; if (deg < 2) continue;
          const hub = deg > 2 && !l.closed; if (hub ? f - (this.hubT || -99) < 24 : c.hop) continue; if (hub) this.hubT = f; // one split at a time, or the hub floods every petal
          for (let e = P.nl[k]; e < P.nl[k + 1]; e++) { const li = P.nlL[e]; if (li === c.ln) continue; const i2 = P.nlP[e], dr = hub ? (i2 === 0 ? 1 : -1) : (Math.random() < 0.5 ? 1 : -1); born.push({ ln: li, p: i2, dir: dr, s: c.s * (hub ? 0.6 : 0.7), hard: c.hard, hot: c.hot, trav: 0, hop: 1, fz: c.fz, dist: c.dist, far: c.far, e: c.e, dm: c.dm }); }
          c.hop = 1; if (!hub) break;
        }
      }
      if (c.fz && c.u !== undefined) { c.pu = c.u; c.pv = c.v; }
      if (end) { if (this.ricochet(c)) { c.p = Math.max(0, Math.min(m - 1, p0)); out.push(c); } continue; }
      this.lineUV(c);
      if (c.fz && !c.rb && this.edge(c.u, c.v) && this.ricochet(c)) { c.p = p0; out.push(c); continue; }
      const r = 0.016 / l.step; let any = false;
      const i0 = Math.ceil(c.p - r), i1 = Math.floor(c.p + r);
      for (let j = i0; j <= i1; j++) {
        const i = c.dir > 0 ? j : i0 + i1 - j, k = this.lineAt(l, i); if (k < 0 || this.st[k] !== 0) continue; any = true; if (c.fz) { if (!c.rb && this.solid(k) && this.ricochet(c)) { c.p = p0; break; } if (this.drill(c, k)) break; continue; }
        if (c.hard) { if (this.pr[k] >= (this.LONE_TH || 0.95) * 0.8) { this.dmgSrc = 3; this.lnCtx = c.ln; this.damage(k, c.s * 1.2); this.dmgSrc = undefined; this.lnCtx = undefined; } else this.prime(k, 0.05 * c.s); }
        else { this.prime(k, 0.16 * c.s); this.lt[k] = f; }
      }
      if (any) out.push(c);
    }
    const by = new Map(); for (const c of out) { const q = by.get(c.ln); if (q) q.push(c); else by.set(c.ln, [c]); }
    for (const q of by.values()) for (let i = 0; i < q.length; i++) for (let j = i + 1; j < q.length; j++) { const a = q[i], b = q[j]; if (a.dir === b.dir || a.met || b.met || Math.hypot(a.u - b.u, a.v - b.v) >= 0.014 || a.trav < 2 || b.trav < 2) continue; a.met = b.met = true; this.extraSparks.push({ u: a.u, v: a.v, s: Math.min(1.2, Math.sqrt(a.s * b.s) * 1.5), vis: true, hard: a.hard || b.hard, det: a.hard && b.hard }); }
    for (const c of born) { this.lineUV(c); out.push(c); }
    this.condP = out;
  }
  lineUV(c, back) {
    const P = this.P, l = P.lines[c.ln], p = c.p - (back || 0) * c.dir, i = Math.floor(p), t = p - i; let a = this.lineAt(l, i), b = this.lineAt(l, i + 1); if (a < 0) a = b; if (b < 0) b = a; if (a < 0) return null;
    const u = P.u[a] + (P.u[b] - P.u[a]) * t, v = P.v[a] + (P.v[b] - P.v[a]) * t; if (back === undefined) { c.u = u; c.v = v; } return [u, v];
  }
  stepCond() {
    if (this.P.lines) { this.stepLines(); return; }
    const P = this.P, f = this.frame, RR = this.RR || 34, out = [];
    if (this.condP.length > 260) this.condP.splice(0, this.condP.length - 260);
    for (const c of this.condP) {
      const rad = c.ring / RR * 0.72, vc = this.drag(c), w = vc / Math.max(0.03, rad);
      c.a += c.dir * w; c.trav += w; c.s *= this.CDEC || 0.985;
      const wa = c.a + (this.ringRot ? this.ringRot[c.ring] || 0 : 0), u = 0.5 + Math.cos(wa) * rad, v = 0.5 + Math.sin(wa) * rad;
      if (c.fz && c.u !== undefined) { c.pu = c.u; c.pv = c.v; }
      c.u = u; c.v = v;
      if (c.s < 0.035 || c.trav > 6.2832 || (c.fz && (c.dist += vc) > c.far)) continue;
      c.off = this.edge(u, v); if (c.off && this.ricochet(c)) { c.a += c.dir * w; c.off = false; out.push(c); continue; }
      if (c.off) { out.push(c); continue; }
      let any = false, wall = false; const near = [];
      this.forDotsNear(u, v, 0.016, (k) => {
        if (c.fz && !c.rb && P.ring[k] === c.ring && this.st[k] === 0 && this.solid(k)) wall = true;
        if (P.ring[k] !== c.ring || this.st[k] !== 0 || P.stone[k]) return; any = true; if (c.fz) { near.push(k); return; }
        if (c.hard) { if (this.pr[k] >= (this.LONE_TH || 0.95) * 0.8) { this.dmgSrc = 3; this.damage(k, c.s * 1.2); this.dmgSrc = undefined; } else this.prime(k, 0.05 * c.s); }
        else { this.prime(k, 0.16 * c.s); this.lt[k] = f; }
      });
      if (wall && this.ricochet(c)) { c.a += c.dir * w; out.push(c); continue; }
      if (near.length) near.map((k) => [c.dir * this.wrapA(P.a[k] - wa), k]).sort((a, b) => a[0] - b[0]).some((q) => this.drill(c, q[1]));
      if (!any) continue;
      if (this.onCondHit) this.onCondHit(u, v, c.s, c.hard);
      out.push(c);
    }
    for (let i = 0; i < out.length; i++) for (let j = i + 1; j < out.length; j++) { const a = out[i], b = out[j]; if (a.ring !== b.ring || a.dir === b.dir || a.met || b.met || a.off || b.off) continue; if (Math.hypot(a.u - b.u, a.v - b.v) < 0.014) { a.met = b.met = true; (this.extraSparks = this.extraSparks || []).push({ u: a.u, v: a.v, s: Math.min(1.2, Math.sqrt(a.s * b.s) * 1.5), vis: true, hard: a.hard || b.hard, det: a.hard && b.hard }); } }
    this.condP = out;
  }
  initInfection() {
    this.bf = null; this.t0r = this.frame;
    const P = this.P, n = P.n;
    this.inf = new Uint8Array(n); this.ires = new Float32Array(n * 4); this.infT = new Int32Array(n); this.weak = new Uint8Array(n); this.comp = new Int32Array(n); this.capt = new Uint8Array(n); this.capQ = []; this.mop = 0; this.imm = new Int32Array(n); this.lib = new Int32Array(n); this.libS = 0; this.captures = 0; this.spores = []; this.cps = []; this.infN = 0; this.ikR = 0; this.hubT = -99; this.lastCP = -99; this.infPeak = 0; this.infStarted = false;
    this.gw = new Float32Array(n); this.dvu = 0; this.dvv = 0; this.head = null; this.hits = []; this.arm = new Int32Array(n); this.bank = new Uint8Array(n); this.trl = new Int32Array(n); this.trlBy = new Int32Array(n); this.hitR = new Int32Array(n); this.ends = []; this.md = null;
    this.hx = new Float32Array(n); this.hy = new Float32Array(n); this.hvx = new Float32Array(n); this.hvy = new Float32Array(n); this.dieT = new Int32Array(n).fill(-999);
    this.elec = new Int32Array(n); this.elecL = new Int32Array(n); this.fz = new Int32Array(n); this.cool = new Int32Array(n); this.bOrg = new Int32Array(n); this.touchS = new Int32Array(n); this.touchT = new Int32Array(n); this.touchB = new Uint8Array(n); this.bDir = new Float32Array(n).fill(NaN); this.orgXY = new Map(); this.bLen = new Float32Array(n); this.bT = new Int32Array(n).fill(-999); this.chill = new Float32Array(n); this.wallT = new Int32Array(n); this.wallB = new Int32Array(n); this.wnx = new Float32Array(n); this.wny = new Float32Array(n); this.wallQ = []; this.shat = []; this.hitBy = new Int32Array(n); this.chipT = new Int32Array(n).fill(-99);
    this.lastTap = this.frame; this.tapN = 2; this.feeds = []; this.strays = []; this.debt = 0; this.hitD = 0; this.hitK = -1; this.zapK = -1; this.shoots = []; this.lastShoot = -99; this.zaps = []; this.lastZap = -99;
    this.sore = new Float32Array(576); this.wS = new Float32Array(576); this.wList = []; this.soreMax = 0; this.rBank = 0; this.wcu = 0.5; this.wcv = 0.5;
    this.onS = new Uint8Array(n); this.onN = 0;
    for (let k = 0; k < n; k++) if (!P.stone[k] && P.u[k] > this.X0 + 0.01 && P.u[k] < this.X1 - 0.01 && P.v[k] > this.Y0 + 0.01 && P.v[k] < this.Y1 - 0.01) { this.onS[k] = 1; this.onN++; }
    if (this.obj !== 'infection') return;
    const an = Math.random() * 6.2832, rr = (0.04 + Math.random() * 0.08) * this.sz, cu = 0.5 + Math.cos(an) * rr, cv = 0.5 + Math.sin(an) * rr;
    // moods: size, growth, surge rate, drift. Shy curls up when hurt.
    const kind = !this.INF || this.INF.move ? (this.MOOD === 1 ? 2 + Math.floor(Math.random() * 3) : this.MOOD) : 0, md = this.md = [null, null, { name: 'Sleepy', size: 1.25, grow: 0.6, surge: 0.6, drift: 0.5 }, { name: 'Quick', size: 0.9, grow: 1.2, surge: 1.7, drift: 2, shapes: ['spiral', 'octopus', 'coral'] }, { name: 'Shy', size: 1, grow: 1, surge: 1, drift: 1, shy: 1 }][kind] || { name: '', size: 1, grow: 1, surge: 1, drift: 1 }, SZ = this.sz * this.START * md.size * this.lvlK(0.15);
    const sh = this.makeShape(this.SHAPE || (md.shapes && md.shapes[Math.floor(Math.random() * md.shapes.length)]));
    for (let k = 0; k < P.n; k++) if (this.onS[k] && sh((P.u[k] - cu) / SZ, (P.v[k] - cv) / SZ)) this.infectDot(k, null);
    this.blob = { state: 'calm', t: this.frame + Math.round(300 / md.surge / this.PACE), dir: 0, arm: 0, ran: 1, curl: 0, curlN: 0, cu: cu, cv: cv, rad: 0.1, dmg: new Float32Array(16), last: -999, surges: 0 };
    this.infStarted = true;
  }
  infectDot(k, par) {
    if (this.inf[k] || !this.onS[k]) return false;
    const P = this.P;
    if (this.st[k] === 1) return false;
    if (this.st[k] === 2 && this.INF.enc) return false;
    if (this.imm[k] > this.frame) return false;
    if (this.st[k] === 2) {
      this.st[k] = 0; this.dead--; this.hk[k] = 0;
      if (P.layout === 'rings') { P.a[k] = this.relaxTarget(k); P.u[k] = 0.5 + Math.cos(P.a[k]) * P.rad[k]; P.v[k] = 0.5 + Math.sin(P.a[k]) * P.rad[k]; }
      P.pu[k] = P.u[k]; P.pv[k] = P.v[k];
    }
    this.inf[k] = 1; this.arm[k] = 0; this.bank[k] = 0; this.trl[k] = 0; this.fz[k] = 0; this.chill[k] = 0; this.hp[k] = 1; this.pq[k] = 0; this.pr[k] = 0; this.infN++; this.infT[k] = this.frame; this.weak[k] = 0; this.capt[k] = 0; if (this._jc && this.JEL > 0) { const c = Math.max(1, Math.min(42, Math.floor(this.P.v[k] * 44))) * 44 + Math.max(1, Math.min(42, Math.floor(this.P.u[k] * 44))), m = this._jc[c]; if (m) { this.hx[k] = this._jx[c] / m; this.hy[k] = this._jy[c] / m; } }
    if (par) for (let j = 0; j < 4; j++) { const cap = j === 2 ? 0.5 : 0.85; this.ires[k * 4 + j] = Math.max(0, Math.min(cap, par[j] + (Math.random() - 0.5) * 0.04)); }
    else for (let j = 0; j < 4; j++) this.ires[k * 4 + j] = 0;
    return true;
  }
  infKill(k, src, heat) {
    const P = this.P, f = this.frame;
    this.inf[k] = 0; this.infN--; this.ikR += 1; this.dieT[k] = f; this.zapK = k;
    if (this.blob) { const B = this.blob, bi = ((Math.round(Math.atan2(P.v[k] - B.cv, P.u[k] - B.cu) / 6.2832 * 16) % 16) + 16) % 16; B.dmg[bi] += 1; }
    const res = [this.ires[k * 4], this.ires[k * 4 + 1], this.ires[k * 4 + 2], this.ires[k * 4 + 3]];
    if (this.INF.res) {
      const Dn = this.DENS || 1, LR = (src === 2 ? 0.02 : 0.05) / Dn, cap = src === 2 ? 0.5 : 0.85;
      this.forDotsNear(P.u[k], P.v[k], 0.075, (q, d) => {
        if (!this.inf[q] || q === k) return; const w = 1 - d / 0.075, i = q * 4;
        if (this.RT[src]) this.ires[i + src] = Math.min(cap, this.ires[i + src] + LR * w);
        if (this.RT[0] && heat > 0.3 && src !== 0) this.ires[i] = Math.min(0.85, this.ires[i] + 0.025 * w / Dn);
      });
    }
    const coreK = this.INF.frag && this.isCore(k);
    if (this.INF.spore && (P.layout === 'rings' || (P.lines && this.INF.line)) && this.spores.length < 30 && Math.random() < (0.015 + 0.12 * Math.min(1, this.ikR / (40 * (this.DENS || 1))) + (coreK ? 0.4 : 0)) / (this.DENS || 1)) {
      if (P.lines) { const c = P.nl[k + 1] - P.nl[k]; if (c) { const e = P.nl[k] + Math.floor(Math.random() * c); this.spores.push({ ln: P.nlL[e], p: P.nlP[e], dir: Math.random() < 0.5 ? 1 : -1, left: 0.1 + Math.random() * 0.25, res: res, t0: f, u: P.u[k], v: P.v[k] }); } return; }
      const rg = P.ring[k];
      this.spores.push({ ring: rg, a: P.a[k] - (this.ringRot ? this.ringRot[rg] || 0 : 0), dir: Math.random() < 0.5 ? 1 : -1, left: 0.8 + Math.random() * 2.2, res: res, t0: f, u: P.u[k], v: P.v[k] });
    }
    if (this.INF.cp && f - this.lastCP > 18) { this.cps.push({ u: P.u[k], v: P.v[k], t0: f }); this.lastCP = f; }
  }
  stepInfection() {
    const P = this.P, n = P.n, f = this.frame;
    this.ikR *= 0.97;
    if (this.done >= 0 || this.lost >= 0) return;
    const sD = Math.sqrt(this.DENS || 1), p = 0.003 * this.PACE * sD * this.sz * (this.SPREAD === undefined ? 1 : this.SPREAD) * (this.md ? this.md.grow : 1) * this.lvlK(0.25) * (this.INF.esc > 0 ? 1 + this.INF.esc * (f - (this.t0r || 0)) / 1800 : 1), tmp = this._nb || (this._nb = []), nbR = 0.034 / sD;
    const B = this.blob; this.stepBlob(); const surge = B && B.state === 'surge', cdx = B ? Math.cos(B.dir) : 0, cdy = B ? Math.sin(B.dir) : 0;
    const curled = this.curled();
    const par = [0, 0, 0, 0], sore = this.INF.hurt && this.soreMax > 0.15;
    if (!curled) for (let k = 0; k < n; k++) {
      if (!this.inf[k] || this.st[k] !== 0 || this.capt[k] || (this.weak[k] && this.INF.frag) || (sore && this.soreAt(k) > 0.15) || this.frozen(k) || (this.ARCS && this.elecd(k))) continue;
      let fwd = false;
      if (surge && B.tu !== undefined) fwd = Math.hypot(P.u[k] - B.tu, P.v[k] - B.tv) < B.tw;
      if (Math.random() > (fwd ? p * 45 : p * 1.2)) continue;
      const tipR = 0.042 / sD; let q = -1;
      if (!fwd) { const fr0 = this.fracInf(k, tipR); if (Math.random() > Math.min(1, (1 - fr0) * (1 - fr0) * 2.2)) continue; }
      if (fwd) { tmp.length = 0; let best = -1, bp = -9; this.forDotsNear(P.u[k], P.v[k], nbR * 1.2, (m) => { if (m === k || this.inf[m]) return; const pr = (P.u[m] - P.u[k]) * cdx + (P.v[m] - P.v[k]) * cdy + Math.random() * 0.004; if (pr > bp) { bp = pr; best = m; } }); q = best; }
      else if (P.lines && this.INF.line && Math.random() < 0.75) q = this.lineGrow(k);
      else if (!(P.lines && this.INF.line) && Math.random() < 0.35) q = Math.random() < 0.5 ? P.next[k] : P.prev[k];
      else { tmp.length = 0; this.forDotsNear(P.u[k], P.v[k], nbR, (m) => { if (m !== k && !this.inf[m] && P.ring[m] !== P.ring[k]) tmp.push(m); }); if (tmp.length) { let bf = 9; for (let tr = 0; tr < 3; tr++) { const m = tmp[Math.floor(Math.random() * tmp.length)]; if (this.wallBlocks(k, m)) continue; const fm = this.fracInf(m, tipR); if (fm < bf) { bf = fm; q = m; } } } }
      if (q < 0 || P.stone[q] || this.inf[q]) continue;
      if (this.debt > 0) { this.debt--; continue; } // sprouts are paid for out of normal growth
      for (let j = 0; j < 4; j++) par[j] = this.ires[k * 4 + j];
      if (this.infectDot(q, par) && fwd) this.arm[q] = B.surges;
    }
    if (f % 4 === 0) this.stepTension();
    if (f % 30 === 0) for (let i = 0; i < this.ires.length; i++) this.ires[i] *= 0.985;
    if (f % 30 === 0) { if (this.INF.frag || this.INF.enc) this.findFragments(); if (!this.INF.frag) this.weak.fill(0); }
    if (this.capQ.length) this.capQ = this.capQ.filter((c) => { if (c.at > f) return true; const k = c.k; if (this.mop && this.inf[k] && this.st[k] === 0) { this.killSrc = 1; this.explode(k, 0, 0); } else if (this.inf[k] && this.st[k] === 0) { this.inf[k] = 0; this.infN--; this.st[k] = 2; this.tx[k] = f - 30; this.dead++; this.hp[k] = 0; this.pq[k] = 0; this.pr[k] = 0; } this.capt[k] = 0; return false; });
    if (this.INF.frag) for (let k = 0; k < n; k++) if (this.weak[k] && this.inf[k] && this.st[k] === 0 && Math.random() < 0.005) { this.dieT[k] = f; this.inf[k] = 0; this.infN--; this.st[k] = 2; this.tx[k] = f - 30; this.dead++; this.hp[k] = 0; this.pq[k] = 0; this.pr[k] = 0; }
    const RR = this.RR || 34;
    this.spores = this.spores.filter((sp) => {
      if (sp.ln !== undefined) { const l = P.lines[sp.ln]; sp.p += sp.dir * 0.006 / l.step; sp.left -= 0.006; const q = this.lineAt(l, Math.round(sp.p)); if (q < 0) return false; this.lineUV(sp); if (sp.left > 0) return true; if (!this.infectDot(q, sp.res)) return sp.left > -1; for (const d of [1, -1]) { const m = this.lineAt(l, Math.round(sp.p) + d); if (m >= 0) this.infectDot(m, sp.res); } this.flares.push({ u: sp.u, v: sp.v, t0: f, kind: 'moth', hue: 130, big: false }); return false; }
      const rad = sp.ring / RR * 0.72, w = 0.006 / Math.max(0.03, rad);
      sp.a += sp.dir * w; sp.left -= w;
      const wa = sp.a + (this.ringRot ? this.ringRot[sp.ring] || 0 : 0); sp.u = 0.5 + Math.cos(wa) * rad; sp.v = 0.5 + Math.sin(wa) * rad;
      if (sp.left > 0) return true;
      if (sp.u < 0.02 || sp.u > 0.98 || sp.v < 0.02 || sp.v > 0.98) return sp.left > -6.3;
      let best = -1, bd = 0.03;
      this.forDotsNear(sp.u, sp.v, 0.03, (m, d) => { if (P.ring[m] === sp.ring && !P.stone[m] && !this.inf[m] && this.st[m] !== 1 && this.onS[m] && d < bd) { bd = d; best = m; } });
      if (best < 0) return sp.left > -1;
      this.infectDot(best, sp.res); if (P.next[best] >= 0 && !P.stone[P.next[best]]) this.infectDot(P.next[best], sp.res); if (P.prev[best] >= 0 && !P.stone[P.prev[best]]) this.infectDot(P.prev[best], sp.res);
      this.flares.push({ u: sp.u, v: sp.v, t0: f, kind: 'moth', hue: 130, big: false });
      return false;
    });
    this.cps = this.cps.filter((c) => {
      const age = f - c.t0; if (age > 26) return false;
      const r = 0.13 * age / 26;
      this.forDotsNear(c.u, c.v, r, (k, d) => { if (d > r - 0.026 && this.st[k] === 0) { this.pq[k] *= 0.1; this.pr[k] *= 0.1; } });
      return true;
    });
    if (this.INF.bfly > 0) this.stepBfly();
    const cov = (this.infN + this.rBank) / Math.max(1, this.onN); this.infPeak = Math.max(this.infPeak, cov);
    if (!this.demo && this.lost < 0 && this.LOSE < 1 && cov >= this.LOSE) { this.lost = f; this.press = null; }
    if (!this.mop && !this.demo && this.moveOn() && this.lost < 0 && this.done < 0 && this.infN > 0 && cov < this.CLEAN && cov < 0.3 * this.infPeak) { this.mop = f; this.mopK = this.hitK >= 0 ? this.hitK : 0; this.spores = []; }
    if (this.mop && this.done < 0) this.giveUp();
    if (!this.demo && this.infStarted && this.infN <= 0 && this.spores.length === 0 && this.lost < 0) this.win();
  }
  lineGrow(k) { // prefer to carry on along a line that is already green behind k
    const P = this.P, a = P.nl[k], m = P.nl[k + 1] - a; if (!m) return -1; let any = -1;
    for (let tr = 0; tr < 4; tr++) { const e = a + Math.floor(Math.random() * m), l = P.lines[P.nlL[e]], d = Math.random() < 0.5 ? 1 : -1, q = this.lineAt(l, P.nlP[e] + d); if (q < 0 || this.inf[q]) continue; const b = this.lineAt(l, P.nlP[e] - d); if (b >= 0 && this.inf[b]) return q; any = q; }
    return any;
  }
  isCore(k) { return this.frame - this.infT[k] > this.CORE_AGE; }
  // Butterflies: wander the open field and flee the green. Green that touches one eats it (and grows). Your blasts kill them too. All gone = lose (INF.bfl).
  stepBfly() {
    const P = this.P, f = this.frame, N = this.INF.bfly ? (this.BFN || 5) : 0, sz = this.sz || 1;
    if (!this.bf) {
      this.bf = []; this.bfY = 0; this.bfE = 0;
      for (let i = 0; i < N; i++) {
        let bu = 0.5, bv = 0.5;
        for (let tr = 0; tr < 60; tr++) { bu = this.X0 + 0.05 + Math.random() * (this.X1 - this.X0 - 0.1); bv = this.Y0 + 0.05 + Math.random() * (this.Y1 - this.Y0 - 0.1); let ok = true; this.forDotsNear(bu, bv, 0.14, (k) => { if (this.inf[k]) ok = false; }); if (ok) break; }
        this.bf.push({ u: bu, v: bv, a: Math.random() * 6.28, alive: true, fear: 0, ph: Math.random() * 6.28, dieT: -1, how: '' });
      }
    }
    const V = (this.BFV || 0.0007) * sz, FV = (this.BFF || 0.0016) * sz, R = 0.11, m = 0.03;
    for (const b of this.bf) {
      if (!b.alive) continue;
      let fx = 0, fy = 0, near = 9, boom = false, nx = 0, ny = 0, nn = 0; const lure = this.INF.lure;
      this.forDotsNear(b.u, b.v, R, (k, d) => {
        if (this.st[k] === 1 && d < 0.03) boom = true;
        if (lure && this.st[k] === 0 && this.live(k) && this.ripe(k) > 0.4) { const dd = d || 1e-3; nx += (P.u[k] - b.u) / dd; ny += (P.v[k] - b.v) / dd; nn++; }
        if (!this.inf[k] || this.st[k] !== 0) return; const w = (R - d) / R, dd = d || 1e-3; fx += (b.u - P.u[k]) / dd * w; fy += (b.v - P.v[k]) / dd * w; if (d < near) near = d;
      });
      if (boom) { b.alive = false; b.dieT = f; b.how = 'you'; this.bfY++; this.flares.push({ u: b.u, v: b.v, t0: f, kind: 'moth', hue: 40, big: false }); continue; }
      if (near < 0.013) { b.alive = false; b.dieT = f; b.how = 'eaten'; this.bfE++; let fed = 0; this.forDotsNear(b.u, b.v, 0.03, (k) => { if (fed < 8 && this.infectDot(k, null)) fed++; }); continue; }
      b.a += (Math.random() - 0.5) * 0.25; b.ph += 0.3;
      let vx = Math.cos(b.a) * V, vy = Math.sin(b.a) * V;
      if (nn) { const nl = Math.hypot(nx, ny) || 1; vx += nx / nl * V * 1.2; vy += ny / nl * V * 1.2; }
      const L = Math.hypot(fx, fy); b.fear = Math.max(b.fear * 0.97, L > 0 ? Math.min(1, 1.2 - near / R) : 0);
      if (L > 0) { vx += fx / L * FV * b.fear; vy += fy / L * FV * b.fear; b.a = Math.atan2(vy, vx); }
      if (b.u < this.X0 + m) vx += V; if (b.u > this.X1 - m) vx -= V; if (b.v < this.Y0 + m) vy += V; if (b.v > this.Y1 - m) vy -= V;
      b.u = Math.max(this.X0 + 0.01, Math.min(this.X1 - 0.01, b.u + vx)); b.v = Math.max(this.Y0 + 0.01, Math.min(this.Y1 - 0.01, b.v + vy));
    }
    if (this.INF.bfl && this.lost < 0 && this.done < 0 && !this.demo && this.bf.length && this.bf.every((b) => !b.alive)) { this.lost = f; this.press = null; }
  }
  drawBfly(g, W) {
    if (!this.bf) return; const f = this.frame;
    for (const b of this.bf) {
      const x = b.u * W, y = b.v * W, s = W * 0.008;
      if (!b.alive) { const t = (f - b.dieT) / 40; if (t < 1) this.moth(g, x, y - t * W * 0.02, s * (1 - t * 0.5), 0.3, b.how === 'you' ? '255,190,120' : '150,200,140', 0.8 * (1 - t)); continue; }
      this.moth(g, x, y, s, 0.55 + 0.45 * Math.abs(Math.sin(b.ph)), b.fear > 0.4 ? '255,215,235' : '245,235,250', 0.9);
    }
  }
  makeShape(force) {
    const KINDS = ['octopus', 'spiral', 'starfish', 'coral', 'crescent'], kind = force || KINDS[Math.floor(Math.random() * KINDS.length)], rot = Math.random() * 6.2832, TAU = 6.2832;
    this.shapeName = kind;
    const wrap = (a) => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };
    if (kind === 'octopus') {
      const N = 5 + Math.floor(Math.random() * 4), arms = [];
      for (let i = 0; i < N; i++) arms.push({ a: rot + i * TAU / N + (Math.random() - 0.5) * 0.4, L: 0.17 + Math.random() * 0.12, curl: (Math.random() < 0.5 ? -1 : 1) * (3 + Math.random() * 5) });
      return (x, y) => { const r = Math.hypot(x, y), t = Math.atan2(y, x); if (r < 0.06) return true;
        for (const A of arms) { if (r > A.L) continue; const w = 0.034 * (1 - 0.6 * r / A.L) + 0.006, ca = A.a + A.curl * r * r; if (r * Math.abs(wrap(t - ca)) < w) return true; } return false; };
    }
    if (kind === 'spiral') {
      const turns = 1.5 + Math.random() * 0.5, Rm = 0.24, b = Rm / (TAU * turns), dir = Math.random() < 0.5 ? 1 : -1;
      return (x, y) => { const r = Math.hypot(x, y); if (r < 0.045) return true; if (r > Rm) return false; const t = wrap(dir * (Math.atan2(y, x) - rot));
        for (let m = 0; m < 4; m++) { const th = (t < 0 ? t + TAU : t) + m * TAU, rs = b * th; if (rs > Rm) break; const w = 0.034 * (1 - 0.55 * rs / Rm) + 0.008; if (Math.abs(r - rs) < w) return true; } return false; };
    }
    if (kind === 'starfish') {
      const N = 5 + Math.floor(Math.random() * 2), R0 = 0.2 + Math.random() * 0.05;
      return (x, y) => { const r = Math.hypot(x, y), t = Math.atan2(y, x) - rot, c = Math.cos(N * t); return r < R0 * (0.22 + 0.78 * Math.pow(Math.max(0, c), 3)) || r < 0.065; };
    }
    if (kind === 'coral') {
      const segs = [];
      const grow = (x, y, a, L, w, d) => { const x2 = x + Math.cos(a) * L, y2 = y + Math.sin(a) * L; segs.push([x, y, x2, y2, w]); if (d <= 0) return; const sp = 0.6 + Math.random() * 0.4; grow(x2, y2, a - sp, L * (0.68 + Math.random() * 0.15), w * 0.78, d - 1); grow(x2, y2, a + sp, L * (0.68 + Math.random() * 0.15), w * 0.78, d - 1); };
      grow(0, 0, rot, 0.11, 0.027, 3); grow(0, 0, rot + Math.PI + (Math.random() - 0.5) * 0.6, 0.09, 0.025, 2);
      return (x, y) => { for (const g of segs) { const dx = g[2] - g[0], dy = g[3] - g[1], L2 = dx * dx + dy * dy, t = Math.max(0, Math.min(1, ((x - g[0]) * dx + (y - g[1]) * dy) / L2)), px = g[0] + dx * t - x, py = g[1] + dy * t - y; if (px * px + py * py < g[4] * g[4]) return true; } return Math.hypot(x, y) < 0.05; };
    }
    const R0 = 0.15 + Math.random() * 0.04, span = 1.8 + Math.random() * 0.8;
    return (x, y) => { const r = Math.hypot(x, y), t = wrap(Math.atan2(y, x) - rot); return Math.abs(t) < span && Math.abs(r - R0) < 0.045 * (1 - 0.5 * Math.abs(t) / span) + 0.012; };
  }
  fracInf(k, rad) {
    const P = this.P; let a = 0, t = 0;
    this.forDotsNear(P.u[k], P.v[k], rad, (m) => { if (m === k || P.stone[m] || this.st[m] === 1) return; t++; if (this.inf[m] && this.st[m] === 0) a++; });
    return t ? a / t : 0;
  }
  soreAt(k) { const P = this.P; return this.sore[Math.max(0, Math.min(23, Math.floor(P.v[k] * 24))) * 24 + Math.max(0, Math.min(23, Math.floor(P.u[k] * 24)))]; }
  wound(k, d) { const P = this.P, c = Math.max(0, Math.min(23, Math.floor(P.v[k] * 24))) * 24 + Math.max(0, Math.min(23, Math.floor(P.u[k] * 24))); if (!this.wS[c]) this.wList.push([c, P.u[k], P.v[k]]); this.wS[c] += Math.min(0.6, d); }
  jelly() { return this.JEL > 0 && this.moveOn(); }
  // Ripples fade as they cross unfrozen green, direction by direction. Frozen plant lets them through.
  stepSoak() {
    this.hits = this.hits.filter((h) => this.frame - h.t0 < 20); if (!(this.SOAK > 0)) return;
    const P = this.P, N = 56, oc = this._so || (this._so = new Uint8Array(N * N)), ct = this._ct || (this._ct = Float32Array.from({ length: 320 }, (_, i) => (i < 160 ? Math.cos : Math.sin)(((i % 160) + 0.5) / 160 * 6.2832)));
    if (this.frame % 3 === 0) { oc.fill(0); for (let k = 0; k < P.n; k++) if (this.inf[k] && this.st[k] === 0 && !this.frozen(k)) oc[Math.max(0, Math.min(N - 1, Math.floor(P.v[k] * N))) * N + Math.max(0, Math.min(N - 1, Math.floor(P.u[k] * N)))] = 1; }
    for (const A of this.fs || []) {
      const fr = A.fr; if (fr.shock) continue; const dr = Math.max(0, A.r - (fr.lr || 0)); fr.lr = A.r; const keep = Math.exp(-dr * this.SOAK / (fr.hard ? 0.09 : 0.045));
      for (let b = 0; b < 160; b++) { const x = fr.u + ct[b] * A.r, y = fr.v + ct[b + 160] * A.r; if (x < 0 || y < 0 || x >= 1 || y >= 1 || !oc[Math.floor(y * N) * N + Math.floor(x * N)]) continue; if (!fr.att) fr.att = new Float32Array(160).fill(1); fr.att[b] *= keep; }
    }
  }
  soaked(fr, dx, dy) { return fr.att && this.SOAK > 0 ? fr.att[this.angBin(dx, dy)] : 1; }
  // A current meets the plant's skin: it dents, flashes, and throws a small fan of glints back out.
  impact(k, bounced) {
    const P = this.P, u = P.u[k], v = P.v[k]; let mx = 0, my = 0, c = 0; this.forDotsNear(u, v, 0.035, (m) => { if (this.inf[m]) { mx += P.u[m] - u; my += P.v[m] - v; c++; } });
    const L = Math.hypot(mx, my), a = L > 1e-6 ? Math.atan2(-my, -mx) : Math.random() * 6.2832, w = bounced ? 0.0034 : 0.0018; // a points out of the plant
    this.forDotsNear(u, v, 0.05, (m, dd) => { if (!this.inf[m]) return; const q = (1 - dd / 0.05); this.flash[m] = Math.max(this.flash[m], q * (bounced ? 0.9 : 0.45)); if (this.JEL > 0) { this.hvx[m] -= Math.cos(a) * w * q * this.JEL; this.hvy[m] -= Math.sin(a) * w * q * this.JEL; } });
    if (this.hits.length < 24) this.hits.push({ u: u, v: v, a: a, t0: this.frame, b: bounced, r: Array.from({ length: bounced ? 7 : 3 }, () => [(Math.random() - 0.5) * 2, 0.5 + Math.random() * 0.7]) });
  }
  drawHits(g, W) {
    if (!this.hits || !this.hits.length) return; const f = this.frame; g.save(); g.globalCompositeOperation = 'lighter';
    for (const h of this.hits) {
      const t = (f - h.t0) / 20, out = 1 - (1 - t) * (1 - t), al = (1 - t) * (1 - t), hue = h.b ? 210 : 290;
      this.halo(g, h.u * W, h.v * W, W * (h.b ? 0.03 : 0.018) * (0.5 + 0.5 * out), hue, Math.min(1, al * (h.b ? 1 : 0.7)));
      for (const q of h.r) { const an = h.a + q[0], D = (h.b ? 0.045 : 0.024) * q[1] * out, x = (h.u + Math.cos(an) * D) * W, y = (h.v + Math.sin(an) * D) * W; this.halo(g, x, y, W * 0.009, hue, 0.7 * al); this.dot(g, x, y, W * 0.0022 * (1 - 0.6 * t), 'rgba(235,240,255,' + al.toFixed(2) + ')'); }
    }
    g.restore();
  }
  // The whole plant really travels: dots on its leading edge turn green, the same number on its trailing edge let go.
  // It wanders slowly, blasts shove it, a held pull drags it. Primed dots never let go, and they weigh it down.
  stepDrift() {
    const P = this.P, n = P.n, f = this.frame, B = this.blob, gw = this.gw;
    for (let k = 0; k < n; k++) if (this.st[k] !== 0) gw[k] = 0; else if (this.inf[k]) gw[k] += (1 - gw[k]) * 0.12; else if (gw[k]) gw[k] = gw[k] < 0.02 ? 0 : gw[k] * 0.88; // body edge eases in and out
    if (!B || !(this.DRIFT > 0) || this.mop || this.done >= 0 || this.lost >= 0 || !this.infN) return;
    const F = (this.fs || []).filter((A) => A.s > 0.06 && !A.fr.refl), p = this.press, len = p ? Math.hypot(p.px - p.ax, p.py - p.ay) : 0, pull = len > 0.02, pd = pull ? Math.atan2(p.ay - p.py, p.ax - p.px) : 0;
    let fx = 0, fy = 0, c = 0, ice = 0;
    if (F.length || pull) for (let k = f % 3; k < n; k += 3) {
      if (!this.inf[k] || this.st[k] !== 0) continue; c++; if (this.frozen(k)) ice++; const u = P.u[k], v = P.v[k];
      for (const A of F) { const dx = u - A.fr.u, dy = v - A.fr.v, D = Math.hypot(dx, dy) + 1e-6, x = (D - A.r) / 0.022; if (x > 2 || x < -2 || (A.fr.dir !== undefined && Math.abs(this.wrapA(Math.atan2(dy, dx) - A.fr.dir)) > A.fr.span)) continue; const w = Math.exp(-x * x) * Math.min(1.2, A.s) * (A.fr.hard ? 0.0024 : 0.00012) * (1 - 0.6 * this.WEIGHT) * this.soaked(A.fr, dx, dy); fx += dx / D * w; fy += dy / D * w; }
      if (pull) { const ux = u - p.ax, uy = v - p.ay, r = Math.hypot(ux, uy); if (r < 0.42 && Math.abs(this.wrapA(Math.atan2(uy, ux) - pd)) < 0.8) { const w = 0.00006 * Math.min(1, len / this.MAXPULL) * (1 - r / 0.42); fx -= Math.cos(pd) * w; fy -= Math.sin(pd) * w; } }
    }
    const hold = c ? 1 - Math.min(0.8, 3 * ice / c) : 1; if (c) { this.dvu += fx / c * hold; this.dvv += fy / c * hold; } this.dvu *= 0.965; this.dvv *= 0.965;
    if (f % 4) return; if (this.head === null) this.head = Math.random() * 6.2832;
    this.head += (Math.sin(f * 0.0031) + Math.sin(f * 0.0077 + 2)) * 0.012; // slow wandering, turned back toward the middle near an edge
    const ex = (B.cu - 0.5) / ((this.X1 - this.X0) / 2), ey = (B.cv - 0.5) / ((this.Y1 - this.Y0) / 2); let wx = Math.cos(this.head) - 5 * ex * ex * ex, wy = Math.sin(this.head) - 5 * ey * ey * ey; const wl = Math.hypot(wx, wy) + 1e-6; if (wl > 1.2) this.head = Math.atan2(wy, wx);
    let vx = (0.0003 * this.PACE * wx / wl * hold * this.md.drift + this.dvu) * this.DRIFT, vy = (0.0003 * this.PACE * wy / wl * hold * this.md.drift + this.dvv) * this.DRIFT; const sp = Math.hypot(vx, vy); if (sp < 1e-6) return; vx /= sp; vy /= sp;
    const L = 0.024 / Math.sqrt(this.DENS || 1), q = Math.min(0.8, sp * 4 / L), N = 44, oc = this._oc || (this._oc = new Uint8Array(N * N)), add = [], rem = []; oc.fill(0);
    const ci = (x) => Math.max(1, Math.min(N - 2, Math.floor(x * N)));
    for (let k = 0; k < n; k++) if (this.inf[k] && this.st[k] === 0) { const a = ci(P.v[k]) * N + ci(P.u[k]); for (let j = -N; j <= N; j += N) for (let i = -1; i <= 1; i++) oc[a + i + j] = 1; }
    for (let k = 0; k < n; k++) { // is the dot one step upstream in a different state? then the edge is passing over this one
      if (!oc[ci(P.v[k]) * N + ci(P.u[k])] || P.stone[k] || Math.random() > q) continue; let bd = 9, m = -1;
      this.forDotsNear(P.u[k] - vx * L, P.v[k] - vy * L, L * 0.9, (i, dd) => { if (i !== k && dd < bd) { bd = dd; m = i; } });
      const up = m >= 0 && this.inf[m] && this.st[m] === 0; if (this.inf[k]) { if (!up && this.st[k] === 0 && !this.frozen(k) && !this.capt[k]) rem.push(k); } else if (up && this.st[k] === 0) add.push(k);
    }
    const mix = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } }; mix(add); mix(rem);
    for (const k of add) { if (!rem.length) break; if (!this.infectDot(k, null)) continue; const r = rem.pop(); this.hp[k] = this.hp[r]; this.infT[k] = this.infT[r]; this.chill[k] = this.chill[r]; this.inf[r] = 0; this.infN--; this.hp[r] = 1; this.chill[r] = 0; this.weak[r] = 0; }
  }
  // The plant as a soft body (drawing only, hits still use each dot's true place). Every dot is sprung to its spot
  // and to the average of its neighbours, so a shove travels through the mass. Frozen dots are stiff and heavy.
  stepJelly() {
    const P = this.P, n = P.n, f = this.frame, J = this.JEL, N = 44, M = N * N, sx = this._jx || (this._jx = new Float32Array(M)), sy = this._jy || (this._jy = new Float32Array(M)), sc = this._jc || (this._jc = new Float32Array(M)), hx = this.hx, hy = this.hy, vx = this.hvx, vy = this.hvy;
    const cell = (k) => Math.max(1, Math.min(N - 2, Math.floor(P.v[k] * N))) * N + Math.max(1, Math.min(N - 2, Math.floor(P.u[k] * N)));
    sx.fill(0); sy.fill(0); sc.fill(0);
    for (let k = 0; k < n; k++) if (this.inf[k] && this.st[k] === 0) { const c = cell(k); sx[c] += hx[k]; sy[c] += hy[k]; sc[c]++; }
    const F = (this.fs || []).filter((A) => A.s > 0.06 && !A.fr.refl), p = this.press, len = p ? Math.hypot(p.px - p.ax, p.py - p.ay) : 0, pull = len > 0.02, pd = pull ? Math.atan2(p.ay - p.py, p.ax - p.px) : 0, fu = p && p.fu !== undefined ? p.fu : p ? p.ax : 0, fv = p && p.fv !== undefined ? p.fv : p ? p.ay : 0, grip = Math.min(1, len / this.MAXPULL);
    const H = this.WEIGHT, sti = 0.035 + 0.03 * H, cap0 = 0.022 + 0.016 * J, raw = this.sore, B = this.blob, cur = this.curled();
    for (let k = 0; k < n; k++) {
      const plant = this.inf[k] && this.st[k] === 0; if (!plant && !hx[k] && !hy[k] && !vx[k] && !vy[k]) continue;
      let soft = 1; if (H > 0) { const so = raw ? raw[Math.max(0, Math.min(23, Math.floor(P.v[k] * 24))) * 24 + Math.max(0, Math.min(23, Math.floor(P.u[k] * 24)))] : 0; soft = Math.min(1, 1.6 * so + (B && B.state === 'surge' && this.arm[k] === B.surges ? 0.8 : 0)); soft = 1 - H * (1 - soft); }
      const firmK = sti + 0.12 * (1 - soft), cap = cap0 * (0.35 + 0.65 * soft);
      let ax = -hx[k] * firmK, ay = -hy[k] * firmK, damp = 0.93 - 0.17 * H + 0.08 * H * soft;
      if (plant) {
        const c = cell(k), u = P.u[k], v = P.v[k]; let mx = 0, my = 0, m = 0, fx = 0, fy = 0;
        for (let j = -N; j <= N; j += N) for (let i = -1; i <= 1; i++) { const q = c + i + j; mx += sx[q]; my += sy[q]; m += sc[q]; }
        if (m) { ax += (mx / m - hx[k]) * 0.14; ay += (my / m - hy[k]) * 0.14; }
        for (const A of F) { // ripples shove it along as they pass, blasts much harder
          const dx = u - A.fr.u, dy = v - A.fr.v, D = Math.hypot(dx, dy) + 1e-6, x = (D - A.r) / 0.022; if (x > 2 || x < -2 || (A.fr.dir !== undefined && Math.abs(this.wrapA(Math.atan2(dy, dx) - A.fr.dir)) > A.fr.span) || this.blocked(A.fr, u, v)) continue;
          const w = Math.exp(-x * x) * Math.min(1.2, A.s) * (A.fr.hard ? 0.0021 * (1 + H) : 0.0007 * (1 - 0.8 * H)) * this.soaked(A.fr, dx, dy); fx += dx / D * w; fy += dy / D * w;
        }
        if (p) {
          const dx = u - fu, dy = v - fv, D = Math.hypot(dx, dy) + 1e-6;
          if (!pull) { if (D < 0.08) { const w = (1 - D / 0.08) * 0.0016; fx += dx / D * w; fy += dy / D * w; } } // a finger dents it
          else { const ux = u - p.ax, uy = v - p.ay, r = Math.hypot(ux, uy), off = Math.abs(this.wrapA(Math.atan2(uy, ux) - pd)); if (r < 0.42 && (off < 0.8 || r < 0.04)) { const w = (1 - r / 0.42) * (r < 0.04 ? 1 : 1 - off / 0.8) * grip * 0.0032 * (1 - 0.4 * H); fx -= dx / D * w; fy -= dy / D * w; } } // a held pull drags it toward your hand
        }
        if (cur) { const dx = B.cu - u, dy = B.cv - v, D = Math.hypot(dx, dy) + 0.02; fx += dx / D * 0.0011; fy += dy / D * 0.0011; } // a shy plant pulls itself in
        fx += Math.sin(f * 0.021 + v * 9) * 0.00003 * (1 - H); fy += Math.cos(f * 0.017 + u * 8) * 0.00003 * (1 - H); // sways a little on its own
        const g = J * (this.frozen(k) ? 0.3 : 1); ax += fx * g; ay += fy * g; if (this.frozen(k)) damp = 0.8;
      }
      vx[k] = (vx[k] + ax) * damp; vy[k] = (vy[k] + ay) * damp; hx[k] += vx[k]; hy[k] += vy[k];
      const m = Math.hypot(hx[k], hy[k]); if (m > cap) { const q = cap / m; hx[k] *= q; hy[k] *= q; vx[k] *= 0.7; vy[k] *= 0.7; }
      else if (!plant && m < 1e-5 && Math.abs(vx[k]) + Math.abs(vy[k]) < 1e-5) hx[k] = hy[k] = vx[k] = vy[k] = 0;
    }
  }
  // Flinch: hits shove nearby blob dots away on a spring (drawing only). Retreat: the edge near a wound
  // lets go, and that mass regrows on the far side, so the blob crawls away from pain.
  stepHurt() {
    const P = this.P, n = P.n, f = this.frame, D = this.DENS || 1, rad = 0.042 / Math.sqrt(D);
    for (const [c, u, v] of this.wList) {
      const s = Math.min(1.2, this.wS[c]); this.wS[c] = 0; this.sore[c] = Math.min(1, this.sore[c] + s * 0.5); this.soreMax = 1;
      this.wcu += (u - this.wcu) * 0.3 * s; this.wcv += (v - this.wcv) * 0.3 * s;
      this.forDotsNear(u, v, 0.08, (k, d) => { if (!this.inf[k]) return; const w = (1 - d / 0.08) * s * 0.0032 * (this.jelly() ? 1 + this.JEL : 1) / (d + 0.004); this.hvx[k] += (P.u[k] - u) * w; this.hvy[k] += (P.v[k] - v) * w; });
    }
    this.wList.length = 0;
    if (!this.jelly()) for (let k = 0; k < n; k++) {
      if (!this.hx[k] && !this.hy[k] && !this.hvx[k] && !this.hvy[k]) continue;
      this.hvx[k] = (this.hvx[k] - this.hx[k] * 0.05) * 0.88; this.hvy[k] = (this.hvy[k] - this.hy[k] * 0.05) * 0.88; this.hx[k] += this.hvx[k]; this.hy[k] += this.hvy[k];
      const m = Math.hypot(this.hx[k], this.hy[k]); if (m > 0.022) { this.hx[k] *= 0.022 / m; this.hy[k] *= 0.022 / m; } else if (m < 1e-5 && Math.abs(this.hvx[k]) + Math.abs(this.hvy[k]) < 1e-5) this.hx[k] = this.hy[k] = this.hvx[k] = this.hvy[k] = 0;
    }
    if (this.soreMax > 0.02) { let mx = 0; for (let c = 0; c < 576; c++) { this.sore[c] *= 0.98; if (this.sore[c] > mx) mx = this.sore[c]; } this.soreMax = mx; }
    if (f % 4 || this.done >= 0 || this.lost >= 0) return;
    if (this.soreMax > 0.15) for (let k = 0; k < n && this.infN > 30 * D && this.rBank <= 0.06 * this.infN; k++) { // only a small flinch at a time
      if (!this.inf[k] || this.st[k] !== 0 || this.capt[k] || this.frozen(k)) continue;
      const so = this.soreAt(k); if (so < 0.15 || Math.random() > so * 0.2 || this.fracInf(k, rad) > 0.8) continue;
      this.inf[k] = 0; this.infN--; this.rBank++; this.flash[k] = Math.max(this.flash[k], 0.25);
    }
    if (this.rBank >= 1 && Math.random() < this.PACE) {
      const cand = [], off = (f / 4) % 3;
      for (let k = off; k < n; k += 3) { if (this.inf[k] || this.st[k] !== 0 || P.stone[k] || !this.onS[k] || this.imm[k] > f) continue; const so = this.soreAt(k), fr = this.fracInf(k, rad); if (fr > 0.3) cand.push([fr * 0.4 + Math.hypot(P.u[k] - this.wcu, P.v[k] - this.wcv) - 2 * so, k]); } // a sore plant still puts back what it pulled in, on its least sore edge
      cand.sort((x, y) => y[0] - x[0]);
      for (let i = 0; i < cand.length && i < 5 * D && this.rBank >= 1; i++) if (this.infectDot(cand[i][1], null)) this.rBank--;
    }
  }
  // ---- Distinct moves (Rules > Distinct moves). Tap = freeze plant along lines. Two ripples crossing = wall.
  // Pull = blast: frozen plant explodes and chains to frozen plant in reach; unfrozen plant only chips.
  moveOn() { return !!(this.INF && this.INF.move && this.obj === 'infection' && this.fz); }
  soft(q) { return this.INF.gfence && this.live(q) && this.ripe(q) < 0.8; } // gold fence: a fresh wall doesn't count toward enclosing until it ripens
  slw() { return this.INF && this.INF.touch && this.moveOn() ? this.MSPD : 1; } // with Two touches prime, prime timing runs at move speed
  frz() { return this.FRZ / this.slw(); }
  rpT() { return Math.min(this.FRZ, 240) * Math.max(0.05, this.PEAK); } // ripening time stays the same however long a prime lasts
  elecd(k) { return !!this.INF.arc && this.elec[k] > 0 && this.frame - this.elec[k] < this.ELECT; } // charged by a quick tap's rail current
  frozen(k) { return this.fz[k] > 0 && this.frame - this.fz[k] < this.frz(); }
  root(fr) { while (fr.par) fr = fr.par; return fr; } // the wave you sent, for any of its echoes
  // travel, prime, explode: each step up gives a wave some strength back, so a tired echo that finds something to do wakes up a little
  raise(fr, n) { if (!fr || !this.INF.stage || !this.INF.rev || (fr.stage || 0) >= n) return; fr.stage = n; const fade = Math.exp(-(this.frame - fr.t0) / this.tau(fr)); fr.up = Math.max(fr.up || 1, Math.min(1 / Math.max(fade, 1e-3), (fr.up || 1) * 1.5)); } // tops it up toward how strong it started, never past
  faint(fr) { fr = this.root(fr); return !!this.INF.feed && fr.pow !== undefined && fr.pow < 0.5; } // a rushed wave neither primes nor sets anything off
  fuse(k, any) { const w = this.live(k); return (any || w || this.frozen(k)) && this.trl[k] > (w ? this.wallB[k] : this.fz[k]); }
  lit(k) { return this.frozen(k) && this.trl[k] <= this.frame; } // a fresh pull trail can't be set off by the blast that laid it
  live(k) { return !!this.INF.boom && this.wallT[k] > this.frame && !this.inf[k] && this.st[k] === 0; } // a wall dot that a pull can set off
  ripe(k) { const x = Math.min(1, (this.frame - (this.live(k) ? this.wallB[k] : this.fz[k])) / this.rpT()); return this.fuse(k, true) ? Math.min(0.45, x * x) : x * x; } // whatever a pull primes stays a fuse: only a gold blast reaching it sets it off
  // Charge first: a still finger fires a ring once it has held HOLDT, then another every HOLDI while it stays down. Drag and it is a pull instead.
  holdRings() {
    const p = this.press; if (!p || !this.INF.arc || !this.moveOn() || this.done >= 0 || this.lost >= 0) return;
    if (Math.hypot(p.px - p.ax, p.py - p.ay) > 0.02) p.dragged = 1; if (p.dragged || (p.grab && p.grab.carry > 0)) return;
    const f = this.frame, due = this.HOLDT + (p.rings || 0) * (this.HOLDI || this.HOLDT); if (f - p.start < due) return;
    p.rings = (p.rings || 0) + 1; this.taps++; if (this.tStart < 0) this.tStart = f; (this.acts = this.acts || []).push(f);
    const pw = this.power(p), shot = { u: p.ax, v: p.ay, amp: Math.min(2.6, pw.A), hard: false, span: 0.55 };
    this.noise = Math.min(2, (this.noise || 0) + 0.2); this.fire(shot); this.flares.push({ u: p.ax, v: p.ay, t0: f, kind: 'tap', big: false });
    this.energy = Math.min(1, this.energy + 0.3 * pw.pow);
  }
  // Two touches prime: any two different moves (a tap's pulse and ring count as one) passing an empty dot outside the plant within TWIN make it a primed wall.
  touch(k, src, u, v, bnc) { // bnc: this touch came off a wall (Bank shots needs one of the two to)
    const P = this.P, f = this.frame; if (!src || this.inf[k] || P.stone[k] || this.st[k] !== 0 || !this.onS[k] || this.wallT[k] > f) return;
    if (this.touchS[k] && this.touchS[k] !== src && f - this.touchT[k] < this.TWIN && (!this.INF.bank || bnc || this.touchB[k])) { if (this.wallQ.length >= this.WCAP * (this.DENS || 1)) return; /* full: keep the primes you already have */ const dx = P.u[k] - u, dy = P.v[k] - v, L = Math.hypot(dx, dy) || 1; this.wallT[k] = f + this.frz(); this.wallB[k] = f; this.imm[k] = Math.max(this.imm[k], this.wallT[k]); this.wnx[k] = dx / L; this.wny[k] = dy / L; this.wallQ.push(k); this.flash[k] = 0.8; this.touchS[k] = 0; return; }
    if (this.touchS[k] === src && f - this.touchT[k] < this.TWIN) { this.touchB[k] = this.touchB[k] || (bnc ? 1 : 0); return; } this.touchS[k] = src; this.touchT[k] = f; this.touchB[k] = bnc ? 1 : 0; this.touchLast = f;
  }
  drawTouch(g, W) { // dots touched once glow faint blue until the window runs out
    if (!this.INF.touch || !this.moveOn() || this.frame - (this.touchLast || -1e9) > this.TWIN) return; const P = this.P, f = this.frame; g.save(); g.globalCompositeOperation = 'lighter';
    for (let k = 0; k < P.n; k++) { if (!this.touchS[k] || this.wallT[k] > f) continue; const t = (f - this.touchT[k]) / this.TWIN; if (t >= 1) continue; this.dot(g, P.u[k] * W, P.v[k] * W, W * 0.0026, (this.touchB[k] ? 'rgba(255,205,150,' : 'rgba(150,200,255,') + (0.5 * (1 - t)).toFixed(2) + ')'); }
    g.restore();
  }
  railTap(u, v, pw, tid) {
    const P = this.P, fr = { strand: [], pow: pw, t0: this.frame, rail: 1, u: u, v: v, tid: tid }, C = fr.strand, L = [], far = this.INF.touch ? this.TREACH : this.ARCR;
    this.forDotsNear(u, v, 0.06, (k, d) => { if (this.st[k] === 0 && !P.stone[k]) L.push([d, k]); }); L.sort((a, b) => a[0] - b[0]);
    const go = (key, k, c) => { if (C.length >= this.ARCN || C.some((q) => q[0] === key || Math.hypot(q[1] - P.u[k], q[2] - P.v[k]) < 0.016)) return; C.push([key, P.u[k], P.v[k]]); for (const dr of [1, -1]) this.condP.push(Object.assign({ fr: fr, dir: dr, s: 0.6, trav: 0, fz: 1, dist: 0, e: this.BITE * (pw === undefined ? 1 : pw) * 1.4, dm: 0, far: far }, c)); };
    for (const [, k] of L) { if (C.length >= this.ARCN) break; if (P.lines) { for (let e = P.nl[k]; e < P.nl[k + 1]; e++) go(P.nlL[e], k, { ln: P.nlL[e], p: P.nlP[e] }); } else { const rg = P.ring[k]; go(rg, k, { ring: rg, a: P.a[k] - (this.ringRot ? this.ringRot[rg] || 0 : 0) }); } }
  }
  // Drilling: the first unfrozen plant a current meets soaks up most of it, deeper plant only gets a faint dose.
  // Frozen plant no longer resists, so the next current passes through it and bites further in.
  drill(c, k) {
    if (!c.met2) c.met2 = new Set(); if (c.met2.has(k)) return; c.met2.add(k); if (this.INF.touch && c.fr && c.fr.rail) this.touch(k, c.fr.tid, c.fr.u, c.fr.v); if (this.INF.arc && c.fz && this.st[k] === 0 && !this.P.stone[k]) { this.elecL[k] = 1 + (c.ln !== undefined ? c.ln : c.ring !== undefined ? c.ring : 0); this.elec[k] = this.frame; this.elecLast = this.frame; }
    if (!this.inf[k] || this.capt[k] || this.frozen(k)) return;
    if (c.e === undefined) c.e = this.BITE;
    if (!c.hit) { c.hit = 1; if (c.dist > 0.02 && Math.random() < (this.curled() ? 0.85 : 0.35 * this.TOUGH)) { c.dir = -c.dir; c.e *= 0.6; c.s *= 0.8; this.flash[k] = 1; this.impact(k, true); return true; } this.impact(k, false); } // glances off the skin
    c.slow = 1 / (1 + 2 * this.TOUGH);
    this.hp[k] -= Math.min(1, c.e) * (c.dm || 0); if (this.hp[k] <= 0) { this.killSrc = 3; this.explode(k, 0, 0); return; } // a small sting, bigger on the beat
    this.chill[k] += c.e; c.e *= 1 - 0.17 * Math.min(1.5, this.TOUGH); c.s = Math.max(0.05, c.s * 0.93); this.flash[k] = Math.max(this.flash[k], 0.35);
    if (this.chill[k] >= 1 && this.INF.out) this.chill[k] = 0; if (this.chill[k] >= 1) { this.fz[k] = this.frame; this.bank[k] = c.rb ? 1 : 0; this.raise(c.fr, 1); this.chill[k] = 0; this.flash[k] = Math.max(this.flash[k], 0.5); }
  }
  drag(c) { const v = (this.CSPD || 0.013) * (c.slow || 1) * (this.INF.touch && this.moveOn() ? this.MSPD : 1); if (c.slow) c.slow = c.slow > 0.9 ? 0 : c.slow + 0.1; return v; } // current crawls through unfrozen plant
  blocked(fr, x, y) { if (!fr.block) return false; const dx = x - fr.u, dy = y - fr.v, b = fr.block[this.angBin(dx, dy)]; return b > 0 && Math.hypot(dx, dy) > b + 0.002; }
  angBin(dx, dy) { return ((Math.floor(Math.atan2(dy, dx) / 6.2832 * 160) % 160) + 160) % 160; }
  moveFront(A, k, d, gg) { // a wave front is passing dot k; d is how far ahead of the crest k sits
    const P = this.P, fr = A.fr, f = this.frame;
    if (this.INF.touch && d < 0.002 && A.s > (this.TMIN || 0.08) && !this.inf[k] && !this.faint(fr)) { const o = this.root(fr); this.touch(k, o.tid, o.u, o.v, !!fr.refl); }
    if (!fr.hard) {
      if (this.INF.arc) { // a held ring primes only what a quick tap charged
        if (fr.refl || this.faint(fr) || d > 0.002 || A.s < 0.08 || !this.elecd(k) || P.stone[k] || this.st[k] !== 0) return;
        if (this.ARCC) { const H = fr.rh || (fr.rh = new Map()), q = H.get(this.elecL[k]); if (q && Math.hypot(q[0] - P.u[k], q[1] - P.v[k]) > this.ARCC) return; if (!q) H.set(this.elecL[k], [P.u[k], P.v[k]]); } // only where the ring crosses the rail, not all along it
        if (!this.inf[k]) { if (!this.onS[k] || this.wallT[k] > f) return; const dx = P.u[k] - fr.u, dy = P.v[k] - fr.v, L = Math.hypot(dx, dy) || 1; this.wallT[k] = f + this.frz(); this.wallB[k] = f; this.imm[k] = Math.max(this.imm[k], this.wallT[k]); this.wnx[k] = dx / L; this.wny[k] = dy / L; this.wallQ.push(k); this.flash[k] = 0.8; this.elec[k] = 0; this.raise(fr, 1); }
        else if (this.ARCP && !this.capt[k] && !this.frozen(k)) { this.fz[k] = f; this.chill[k] = 0; this.trl[k] = 0; this.flash[k] = 0.8; this.elec[k] = 0; this.raise(fr, 1); }
        return;
      }
      if (this.INF.rim && !this.INF.touch && !fr.refl && !this.faint(fr) && d < 0.002 && A.s > 0.12 && !this.inf[k] && !P.stone[k] && this.onS[k] && !(this.wallT[k] > f) && (fr.rimN || 0) < (this.DENS || 1)) { // a tap ring brushing the plant's skin lays a few primes just outside it
        let near = false; this.forDotsNear(P.u[k], P.v[k], 0.012, (q) => { if (this.inf[q] && this.st[q] === 0) near = true; });
        if (near) { fr.rimN = (fr.rimN || 0) + 1; const dx = P.u[k] - fr.u, dy = P.v[k] - fr.v, L = Math.hypot(dx, dy) || 1; this.wallT[k] = f + this.frz(); this.wallB[k] = f; this.imm[k] = Math.max(this.imm[k], this.wallT[k]); this.wnx[k] = dx / L; this.wny[k] = dy / L; this.wallQ.push(k); this.flash[k] = 0.8; }
      }
      if (this.INF.touch || fr.refl || this.faint(fr) || A.r > 0.085 || !(this.COND > 0) || A.s * gg < 0.12) return;
      // a few spaced-out lines near the tap carry the freeze
      const C = fr.strand || (fr.strand = []), go = (key, c) => { if (C.length >= 5 || C.some((q) => q[0] === key || Math.hypot(q[1] - P.u[k], q[2] - P.v[k]) < 0.032)) return; C.push([key, P.u[k], P.v[k]]); for (const dr of [1, -1]) this.condP.push(Object.assign({ fr: fr, dir: dr, s: 0.6, trav: 0, fz: 1, dist: 0, e: this.BITE * (fr.pow === undefined ? 1 : fr.pow) * 1.4, dm: 0, far: this.REACH * this.COND / 0.3 }, c)); };
      if (P.lines) { for (let e = P.nl[k]; e < P.nl[k + 1]; e++) go(P.nlL[e], { ln: P.nlL[e], p: P.nlP[e] }); }
      else { const rg = P.ring[k]; go(rg, { ring: rg, a: P.a[k] - (this.ringRot ? this.ringRot[rg] || 0 : 0) }); }
      return;
    }
    const echo = !!fr.refl && !fr.refl.bar; if (echo && (!this.INF.stage || this.faint(fr))) return;
    if (this.live(k)) { if (d < 0.002 && !this.faint(fr) && !this.fuse(k) && !(echo && this.ripe(k) < 0.5) && A.s > 0.08 && this.wallB[k] < fr.t0 && !this.blocked(fr, P.u[k], P.v[k])) { if (this.INF.lend) { const o = this.root(fr); if ((o.lit || 0) >= this.LENDN * (this.DENS || 1)) return; o.lit = (o.lit || 0) + 1; } this.shatter(k); } return; }
    if (echo && this.wallT[k] > f) return;
    if (!fr.refl && this.wallT[k] > f && d < 0.012) {
      const dx = P.u[k] - fr.u, dy = P.v[k] - fr.v, D = Math.hypot(dx, dy); if (D < 0.02 || this.blocked(fr, P.u[k], P.v[k])) return;
      if (!fr.block) {
        fr.block = new Float32Array(160); const nx = this.wnx[k], ny = this.wny[k], h = dx * nx + dy * ny;
        const rf = { u: fr.u + 2 * h * nx, v: fr.v + 2 * h * ny, t0: fr.t0, amp: fr.amp * 0.8, spd: fr.spd, hard: true, hot: fr.hot, shock: false, par: fr, pow: fr.pow, tauMul: fr.tauMul, span: fr.span, refl: { bar: 1, x: P.u[k], y: P.v[k], nx: nx, ny: ny, sg: Math.sign(h) } };
        if (fr.dir !== undefined) { const ex = Math.cos(fr.dir), ey = Math.sin(fr.dir), q = ex * nx + ey * ny; rf.dir = Math.atan2(ey - 2 * q * ny, ex - 2 * q * nx); }
        this.fronts.push(rf); this.zv += 0.006;
      }
      const c = this.angBin(dx, dy), w = Math.ceil(0.009 / D / 6.2832 * 160); for (let i = -w; i <= w; i++) { const b = (c + i + 160) % 160; if (!fr.block[b] || fr.block[b] > D) fr.block[b] = D; }
      this.flash[k] = 1; return;
    }
    if (!this.inf[k] || A.s < 0.08 || d > 0.002 || this.blocked(fr, P.u[k], P.v[k])) return;
    if (!fr.id) fr.id = this.frontId = (this.frontId || 0) + 1; const HB = echo ? this.hitR : this.hitBy; if (HB[k] === fr.id) return; HB[k] = fr.id;
    const own = this.root(fr), pw = own.pow === undefined ? 1 : own.pow; if (!own.id) own.id = this.frontId = (this.frontId || 0) + 1;
    if (this.frozen(k)) { // an echo leaves unripe plant to ripen, and no wave sets off the trail it laid itself
      if (!this.lit(k) || (this.trl[k] && this.trlBy[k] === own.id) || (echo && this.ripe(k) < 0.5) || this.fuse(k)) return; this.raise(fr, 2); this.shatter(k, 0, 0, pw); return;
    }
    const dx = P.u[k] - fr.u, dy = P.v[k] - fr.v, so = this.soaked(fr, dx, dy); if (!echo && !(this.INF.clean && fr.hard)) this.chip(k, this.CHIP * pw * Math.min(1, A.s / 0.6) * so);
    // every wave travels, primes, then explodes: a pull leaves a thin primed trail down its middle for the next pull
    if (this.INF.stage && !this.INF.out && (!echo || A.s > 0.1) && !this.faint(fr) && fr.dir !== undefined && this.inf[k] && this.st[k] === 0 && !this.capt[k] && so > 0.25 && Math.abs(dx * Math.sin(fr.dir) - dy * Math.cos(fr.dir)) < 0.011) { this.fz[k] = f; this.chill[k] = 0; this.trl[k] = f + 90; this.trlBy[k] = own.id; this.raise(fr, 1); }
  }
  chip(k, d) {
    this.hitD += d; this.hitK = k; if (this.INF.hurt) this.wound(k, d);
    this.hp[k] -= d; this.flash[k] = Math.min(1, this.flash[k] + 0.5); if (this.hp[k] <= 0) { this.killSrc = 1; this.explode(k, 0, 0); }
  }
  lvlK(x) { return this.INF && this.INF.lvl ? 1 + x * Math.min(8, (this.lvl || 1) - 1) : 1; } // how much harder this level is
  slowed(t) { return Math.round(t / Math.sqrt(this.PACE)); } // things you watch happen slow down less than the plant's clock
  curled() { return !!(this.blob && this.blob.curl > this.frame); }
  // Catch the surge: freeze a few dots of a tentacle while it shoots out and the whole arm freezes with them.
  grabArm() {
    const B = this.blob, P = this.P, f = this.frame; if (!B || !this.INF.grab || B.state !== 'surge') return;
    const id = B.surges, A = []; let z = 0; for (let k = 0; k < P.n; k++) if (this.arm[k] === id && this.inf[k] && this.st[k] === 0) { A.push(k); if (this.frozen(k) || (this.ARCG && this.elecd(k))) z++; }
    if (z < 3) return;
    for (const k of A) { this.fz[k] = f; this.chill[k] = 0; this.flash[k] = 1; }
    B.arm = id; B.ran = 0; B.state = 'calm'; B.last = f; B.t = f + (420 + Math.random() * 300) / this.md.surge / this.PACE; B.tu = undefined; this.zv += 0.006;
  }
  // A caught arm is a fuse into the body: the blast runs down it and on through the body. Riper runs deeper.
  runArm(k, e) {
    const B = this.blob, P = this.P, f = this.frame; B.ran = 1; let r = k, rd = 9;
    for (let q = 0; q < P.n; q++) if (this.arm[q] === B.arm && this.inf[q] && this.st[q] === 0) { const d = Math.hypot(P.u[q] - B.cu, P.v[q] - B.cv); if (d < rd) { rd = d; r = q; } }
    const go = (q, d) => this.shat.push([q, f + this.slowed(2 + d * 110), d, e, 1]), d0 = Math.hypot(P.u[k] - P.u[r], P.v[k] - P.v[r]), got = new Set([k]);
    for (let q = 0; q < P.n; q++) if (q !== k && this.arm[q] === B.arm && this.inf[q] && this.st[q] === 0) { got.add(q); go(q, Math.hypot(P.u[q] - P.u[k], P.v[q] - P.v[k])); }
    // feel the way through the plant, always toward where it is thickest, so it follows bends and never runs over bare ground
    let u = P.u[r], v = P.v[r], a = B.dir + Math.PI; const N = Math.round(14 * e), S = 0.02;
    for (let i = 1; i <= N; i++) {
      let ba = a, bc = 0; for (let j = -3; j <= 3; j++) { const t = a + j * 0.4; let c = 0; this.forDotsNear(u + Math.cos(t) * S, v + Math.sin(t) * S, 0.022, (q) => { if (this.inf[q] && this.st[q] === 0 && !got.has(q)) c++; }); c *= 1 - 0.06 * Math.abs(j); if (c > bc) { bc = c; ba = t; } }
      if (!bc) break; a = ba; u += Math.cos(a) * S; v += Math.sin(a) * S; this.forDotsNear(u, v, 0.016, (q) => { if (this.inf[q] && this.st[q] === 0 && !got.has(q)) { got.add(q); go(q, d0 + i * S); } });
    }
  }
  // Weight: a ripe blast stops time for a blink, then cracks the plant open around it.
  slam(u, v, p) {
    const f = this.frame, H = this.WEIGHT; if (!(H > 0) || f - (this.slamT || -99) < 20) return; this.slamT = f; if (this.HSTOP === 1) this.stopT = Math.round((2 + 5 * p) * H); else if (this.HSTOP === 2 && this.stopPull !== this.pullN) { this.stopPull = this.pullN; this.stopT = Math.round((2 + 3 * p) * H); }
    const C = []; for (let i = 0, m = 4 + Math.round(4 * p); i < m; i++) { let a = (i + Math.random() * 0.7) / m * 6.2832, x = u, y = v; const L = [[x, y]]; for (let j = 0; j < 5; j++) { a += (Math.random() - 0.5) * 1.1; const s = (0.008 + 0.013 * p) * (0.6 + Math.random() * 0.8); x += Math.cos(a) * s; y += Math.sin(a) * s; let on = false; this.forDotsNear(x, y, 0.015, (k) => { if (this.inf[k]) on = true; }); if (!on && j) break; L.push([x, y]); } C.push(L); }
    this.cracks = (this.cracks || []).filter((q) => f - q.t0 < 50 && f >= q.t0); this.cracks.push({ t0: f, L: C });
  }
  drawCracks(g, W) {
    if (!this.FX.crk || !this.cracks || !this.cracks.length) return; g.save(); g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    for (const c of this.cracks) { const t = (this.frame - c.t0) / 50; if (t < 0 || t >= 1) continue; const a = 1 - t * t; for (const L of c.L) for (let i = 1; i < L.length; i++) { g.beginPath(); g.moveTo(L[i - 1][0] * W, L[i - 1][1] * W); g.lineTo(L[i][0] * W, L[i][1] * W); g.lineWidth = W * 0.0042 * (1 - i / 7); g.strokeStyle = 'rgba(18,12,24,' + (0.9 * a).toFixed(2) + ')'; g.stroke(); if (t < 0.25) { g.lineWidth = W * 0.0012; g.strokeStyle = 'rgba(240,235,255,' + (0.9 * (1 - t * 4)).toFixed(2) + ')'; g.stroke(); } } }
    g.restore();
  }
  // The end of a fuse: the further it burned, the bigger the burst. One burst per spot.
  fuseEnd(k, len) {
    const P = this.P, f = this.frame, u = P.u[k], v = P.v[k]; this.ends = this.ends.filter((q) => f - q[2] < 40); if (this.ends.some((q) => Math.hypot(q[0] - u, q[1] - v) < 0.08)) return; this.ends.push([u, v, f]);
    this.slamT = -99; this.slam(u, v, Math.min(1, len / 0.35));
    const p = Math.min(1, len / 0.35), R = 0.025 + 0.055 * p; this.zv += 0.006 + 0.012 * p; this.energy = Math.min(1, this.energy + 0.4 * p);
    this.forDotsNear(u, v, R, (q, dd) => {
      if (q === k || this.st[q] !== 0) return; const w = 1 - dd / R;
      if (this.live(q) || this.lit(q)) this.shat.push([q, f + this.slowed(2 + dd * 90), 0, 0.8]);
      else if (this.inf[q]) { const D = dd + 1e-6; if (this.JEL > 0) { this.hvx[q] += (P.u[q] - u) / D * 0.005 * w * this.JEL; this.hvy[q] += (P.v[q] - v) / D * 0.005 * w * this.JEL; } this.chip(q, (0.5 + 1.1 * p) * w); }
    });
    if (this.hits.length < 24) this.hits.push({ u: u, v: v, a: 0, t0: f, b: true, r: Array.from({ length: 6 + Math.round(8 * p) }, (_, i) => [i * 2.4, 0.6 + 1.2 * p * Math.random()]) });
  }
  // len: how far this fuse has burned so far. heat: ripeness handed on by the blast that set this dot off.
  shatter(k, len, heat, pw, wl) {
    const wall = this.live(k); if (this.st[k] !== 0 || !(this.inf[k] || wall)) return;
    const P = this.P, f = this.frame, gold = this.INF.gold, e = Math.max(this.ripe(k) * (pw === undefined ? 1 : pw), gold && heat || 0), reach = (gold ? 0.014 / Math.sqrt(this.DENS || 1) + 0.04 * e * e * e : 0.02 / Math.sqrt(this.DENS || 1) + 0.03 * e) * (this.BRM || 0.5) / 0.5; len = len || 0;
    if (gold && !wall && e < (this.FIZ || 0.5)) { this.fz[k] = 0; this.trl[k] = 0; this.chip(k, 0.1 + 0.3 * e); return; } // too early: it only fizzles
    if (gold && wall && this.INF.wfiz && e < (this.WFIZ || 0.3)) { this.wallT[k] = 0; this.imm[k] = f; this.flash[k] = 0.5; return; } // an unripe wall just goes out, no blast
    if (!wall && this.INF.grab && !this.blob.ran && this.arm[k] === this.blob.arm) this.runArm(k, e);
    if (!wall && e > 0.7) this.slam(P.u[k], P.v[k], 0.25);
    let more = 0;
    if (wall) this.wallT[k] = 0; else { this.hitD += 0.3; this.hitK = k; if (this.INF.hurt) this.wound(k, 0.4); }
    const org = this.orgCur || (this.orgN = (this.orgN || 0) + 1), gen = this.genCur || 0; if (!this.orgCur) { if (this.orgXY.size > 300) this.orgXY.clear(); this.orgXY.set(org, [P.u[k], P.v[k]]); } const O = this.orgXY.get(org), cand = [], pd = this.bDir[k]; this.bOrg[k] = org; this.bLen[k] = len; this.bT[k] = f; let xf = 0;
    this.killSrc = 1; this.explode(k, 0, 0); this.ce[k] = this.INF.cresc ? Math.min(1, e + 0.8 * len) : e; if (wall && !this.INF.cresc) { this.ce[k] = 0; this.sk[k] = 0; } wl = wl || 0; const CR = this.INF.cresc ? this.CRESC : 0; if (this.chain % 14 === 1) { this.zv += 0.009; this.energy = Math.min(1, this.energy + 0.25); }
    this.forDotsNear(P.u[k], P.v[k], reach, (q, dd) => {
      if (this.INF.xfire && q !== k && len > 0.05 && this.bOrg[q] && this.bOrg[q] !== org && f - this.bT[q] < 20 && this.bLen[q] > 0.05) xf = Math.max(xf, len + this.bLen[q]); // two burns meeting head-on
      if (q === k || this.st[q] !== 0) return;
      if (this.INF.arc && this.INF.rail && this.elecd(q) && !this.inf[q] && !this.live(q) && !P.stone[q]) { if (!this.hopOK(k, q, O)) return; let h = e * (1 - dd) * this.CHK; if (this.INF.isq && O) h = Math.min(h, this.isqCap(q, O)); this.elec[q] = 0; this.wallT[q] = f + this.frz(); this.wallB[q] = f; this.imm[q] = Math.max(this.imm[q], this.wallT[q]); more++; this.shat.push([q, f + this.slowed(1 + dd * 30), len + dd, h, 0, wl + dd, org, gen + 1]); return; } // a blast runs along a charged rail like a fuse
      const w = this.live(q); if (!w && !this.inf[q]) return;
      if (!w && this.frozen(q) && (!this.lit(q) || this.cool[q] > f)) return; if (w || this.frozen(q)) { if (!this.hopOK(k, q, O)) return; let h = (CR && wall && w ? e * (1 - 2 * dd * (1 - CR)) : e * (1 - 2 * dd)) * this.CHK; if (this.INF.isq && O) h = Math.min(h, this.isqCap(q, O)); const it = [q, f + this.slowed(2 + dd * 90), len + dd * (this.bank[q] ? 2 : 1), h, 0, wall ? wl + dd : wl, org, gen + 1]; if (this.INF.brch) cand.push(it); else { more++; this.bDir[q] = Math.atan2(P.v[q] - P.v[k], P.u[q] - P.u[k]); this.shat.push(it); } } // crescendo: a burn running along a line of walls gets hotter with every hop
      else if (this.INF.out && !this.capt[q] && dd < reach * 0.8) { this.fz[q] = f; this.cool[q] = f + this.slowed(40); this.trl[q] = 0; this.chill[q] = 0; this.flash[q] = 0.8; if (this.INF.surge && e >= 0.85 && (!wall || CR) && (!this.INF.fed || wall || wl > 0.05)) { if (this.hopOK(k, q, O)) { this.cool[q] = 0; more++; let h = e * 0.9 * this.CHK; if (this.INF.isq && O) h = Math.min(h, this.isqCap(q, O)); this.shat.push([q, f + this.slowed(6 + dd * 120), len + dd, h, 0, wall ? wl + dd : wl, org, gen + 1]); } } } // gold surge: a gold blast runs straight on into the plant it primes, cooling each hop // primes outside: a blast primes the plant it touches, for the next pull
      else if (f - this.chipT[q] > 2) { this.chipT[q] = f; this.chip(q, 0.02 + 0.8 * e * e * (1 - dd / reach)); } // a ripe blast also tears up the unfrozen plant beside it
    });
    if (cand.length) { // lightning: only the few hops that keep going the way the bolt was heading fork on
      const sc = (it) => { const a = Math.atan2(P.v[it[0]] - P.v[k], P.u[it[0]] - P.u[k]); it.a = a; return (isNaN(pd) ? 0 : Math.cos(a - pd)) + Math.random() * 0.8; };
      cand.forEach((it) => { it.s = sc(it); }); cand.sort((a, b) => b.s - a.s); const nB = isNaN(pd) ? Math.max(this.BRN, 3) : this.BRN;
      for (const it of cand.slice(0, nB)) { more++; this.bDir[it[0]] = it.a; this.shat.push(it); }
    }
    if (xf) this.fuseEnd(k, Math.min(0.5, 1.5 * xf)); // crossfire: the burst is sized by both burns
    if (!more && len > 0.06 && this.INF.fuse) this.fuseEnd(k, len);
  }
  // Glow under the finger while pulling: how ripe the frozen plant in the line of fire is. Gold = let go. None = no glow.
  // Chain maths. Spiral: each hop must turn TWIST degrees off straight-out from where the chain began, so burns curl into
  // equiangular (golden-style) spiral arms. Percolation: each hop passes only by chance PERC, so chains stop or spread in fractal clusters.
  hopOK(k, q, O) {
    if (this.INF.perc && Math.random() > this.PERC) return false;
    if (this.INF.spir && O) { const P = this.P, rx = P.u[k] - O[0], ry = P.v[k] - O[1]; if (rx * rx + ry * ry > 0.0002) { const want = Math.atan2(ry, rx) + this.TWIST * Math.PI / 180, a = Math.atan2(P.v[q] - P.v[k], P.u[q] - P.u[k]); if (Math.abs(this.wrapA(a - want)) > 0.7) return false; } }
    return true;
  }
  isqCap(q, O) { const P = this.P, r = Math.hypot(P.u[q] - O[0], P.v[q] - O[1]) / this.ISQR; return 1 / (1 + r * r); } // inverse square: heat fades with distance from where the chain began
  // Pull shape: a short pull throws a wide, short, slower wave; a long pull a narrow, fast one that reaches far.
  pshape(len) { const t = Math.min(1, len / this.MAXPULL); if (!this.INF.shape || !this.moveOn()) return { span: 0.55 - 0.25 * t, tm: 1, sm: 1 }; return { span: 0.95 - 0.8 * t, tm: 0.55 + 1.05 * t, sm: 0.8 + 0.6 * t }; }
  jamPow() { const f = this.frame, T = this.JAMT || 90, J = this.fronts.filter((q) => q.hard && !q.refl && f - q.t0 < T); let last = -1e9; for (const q of J) last = Math.max(last, q.t0); return { n: J.length, pow: 1 / (1 + J.length), left: J.length ? (T - (f - last)) / T : 0 }; }
  // Pulls weaken each other: while you drag a pull that would come out weak, the launch point and the whole
  // path it will fly turn grey and dashed, with a ring that fills back as full power returns.
  drawJam(g, W, p, pw) {
    if (!this.INF.jam || pw.len < 0.02 || p.fu === undefined) return; const j = this.jamPow(); if (!j.n) return;
    const x = p.ax * W, y = p.ay * W, dir = Math.atan2(p.ay - p.py, p.ax - p.px), span = this.pshape(pw.len).span, a = 0.25 + 0.5 * j.pow, R0 = W * 0.05, Rf = W * 0.32 * (0.4 + 0.6 * j.pow);
    g.save(); g.globalCompositeOperation = 'source-over'; if (!this.FX.clean) { g.setLineDash([W * 0.012, W * 0.01]); g.lineWidth = Math.max(1.5, W * 0.004); g.strokeStyle = 'rgba(170,165,180,' + a + ')';
    g.beginPath(); g.moveTo(x + Math.cos(dir - span) * R0, y + Math.sin(dir - span) * R0); g.lineTo(x + Math.cos(dir - span) * Rf, y + Math.sin(dir - span) * Rf); g.moveTo(x + Math.cos(dir + span) * R0, y + Math.sin(dir + span) * R0); g.lineTo(x + Math.cos(dir + span) * Rf, y + Math.sin(dir + span) * Rf); g.stroke();
    g.beginPath(); g.arc(x, y, Rf, dir - span, dir + span); g.stroke(); g.setLineDash([]); }
    g.fillStyle = 'rgba(40,34,48,0.55)'; g.beginPath(); g.arc(x, y, R0, 0, 6.2832); g.fill();
    g.lineWidth = Math.max(2, W * 0.007); g.strokeStyle = 'rgba(120,115,130,0.6)'; g.beginPath(); g.arc(x, y, R0, 0, 6.2832); g.stroke();
    g.strokeStyle = 'rgba(235,230,245,0.9)'; g.beginPath(); g.arc(x, y, R0, -1.5708, -1.5708 + 6.2832 * (1 - j.left)); g.stroke();
    g.restore();
  }
  drawPullGlow(g, W, p, pw) {
    if (!this.FX.glow || pw.len < 0.02 || p.fu === undefined) return;
    const P = this.P, dir = Math.atan2(p.ay - p.py, p.ax - p.px), span = this.pshape(pw.len).span; let sum = 0, c = 0;
    for (let k = 0; k < P.n; k++) { if (!this.live(k) && !(this.inf[k] && this.frozen(k))) continue; const dx = P.u[k] - p.ax, dy = P.v[k] - p.ay; if (dx * dx + dy * dy > 0.25 || Math.abs(this.wrapA(Math.atan2(dy, dx) - dir)) > span) continue; sum += this.ripe(k); c++; }
    const want = c > 3 ? sum / c : 0; p.gl = (p.gl || 0) + ((c > 3 ? 0.25 + 0.75 * want : 0) - (p.gl || 0)) * 0.15; if (p.gl < 0.02) return; if (c > 3) p.gr = want;
    const e = 0.16 + 0.84 * (p.gr || 0), hu = e < 0.33 ? 255 + e / 0.33 * 65 : (e < 0.66 ? 320 + (e - 0.33) / 0.33 * 60 : 20 + (e - 0.66) / 0.34 * 28);
    this.cel(g, p.fu * W, p.fv * W, W * (0.07 + 0.06 * p.gl), this.hrgb(hu % 360, 0.95, 0.6), 1.1 * p.gl);
  }
  // A pull throws a few sparks down its path. They land just behind the blast, so the little patches they
  // freeze survive it and ripen for the next pull. About two thirds find plant; the rest fizzle on bare ground.
  tapsLeft() { if (!this.INF.lim) return 2; return Math.min(2, this.tapN + (this.frame - this.lastTap) / this.REST); }
  // A rushed tap feeds the plant: its nearest edge swells toward your finger.
  stepFeeds() {
    const P = this.P, f = this.frame; this.feeds = this.feeds.filter((q) => {
      if (q.t++ % 6) return true; const C = [], rad = 0.042 / Math.sqrt(this.DENS || 1);
      for (let k = 0; k < P.n; k++) if (!this.inf[k] && this.st[k] === 0 && !P.stone[k] && this.onS[k] && this.imm[k] <= f) C.push([Math.hypot(P.u[k] - q.u, P.v[k] - q.v), k]);
      C.sort((a, b) => a[0] - b[0]); let left = Math.ceil(q.n / 4); for (const c of C) { if (!left) break; if (this.fracInf(c[1], rad) > 0.15 && this.infectDot(c[1], null)) { this.flash[c[1]] = 1; left--; } }
      return q.t < 24;
    });
  }
  throwStrays(shot, pow) {
    const P = this.P, f = this.frame, fr = this.fronts.find((q) => q.t0 === f && q.hard && !q.refl); if (!fr) return;
    const N = Math.round(this.STRAY * (0.5 + 0.5 * pow)), far = 0.45, hits = []; let gold = !this.INF.gold;
    for (let k = 0; k < P.n; k++) { if (!this.inf[k] || this.st[k] !== 0) continue; const dx = P.u[k] - shot.u, dy = P.v[k] - shot.v, D = Math.hypot(dx, dy); if (D > 0.03 && D < far && Math.abs(this.wrapA(Math.atan2(dy, dx) - shot.dir)) < fr.span) { hits.push(k); if (this.frozen(k) && this.ripe(k) > 0.6) gold = true; } }
    if (!gold) return; // only a pull through ripe plant throws sparks
    for (let i = 0; i < N; i++) {
      let u, v; if (hits.length && Math.random() < 0.67) { const k = hits[Math.floor(Math.random() * hits.length)]; u = P.u[k]; v = P.v[k]; }
      else { const a = shot.dir + (Math.random() - 0.5) * 2 * fr.span, D = 0.08 + Math.random() * (far - 0.08); u = shot.u + Math.cos(a) * D; v = shot.v + Math.sin(a) * D; }
      this.strays.push({ u0: shot.u, v0: shot.v, u1: u, v1: v, t0: f, t1: f + Math.round(Math.hypot(u - shot.u, v - shot.v) / fr.spd) + 12 + Math.floor(Math.random() * 10), fr: fr });
    }
  }
  stepStrays() {
    const f = this.frame, rad = 0.024 / Math.sqrt(this.DENS || 1);
    this.strays = this.strays.filter((s) => {
      if (f < s.t1) return true; if (this.blocked(s.fr, s.u1, s.v1)) return false; let left = 4;
      this.forDotsNear(s.u1, s.v1, rad, (k) => { if (left > 0 && !this.INF.out && this.inf[k] && this.st[k] === 0 && !this.capt[k] && !this.frozen(k)) { this.fz[k] = f; this.chill[k] = 0; this.flash[k] = 1; left--; } });
      return false;
    });
  }
  // Where two tap ripples will meet from now on: two runs of points, walked forward with the same rules computeSparks uses.
  meetLine(a, b) {
    const A = [], B = [], dx = b.u - a.u, dy = b.v - a.v, dd = Math.hypot(dx, dy); if (dd < 0.02) return [A, B];
    for (let t = this.frame; t < this.frame + 400; t += 2) {
      const p = this.strength(a, t), q = this.strength(b, t); if (Math.sqrt(p.s * q.s) < 0.05) break; if (dd > p.r + q.r) continue; if (dd < Math.abs(p.r - q.r)) { if (A.length) break; continue; }
      const m = (p.r * p.r - q.r * q.r + dd * dd) / (2 * dd), h = Math.sqrt(Math.max(0, p.r * p.r - m * m)), x = a.u + m * dx / dd, y = a.v + m * dy / dd;
      A.push([x - h * dy / dd, y + h * dx / dd]); B.push([x + h * dy / dd, y - h * dx / dd]); if (A.length > 1 && h > 1.2) break;
    }
    return [A, B];
  }
  // Aim help: while a finger is down, shows the line the next tap will freeze. After the tap it stays until the ripples have drawn it.
  drawMeet(g, W) {
    if (!this.FX.meet || !this.moveOn() || this.done >= 0 || this.lost >= 0) return;
    const F = this.fronts.filter((q) => !q.hard && !q.refl && !q.shock), p = this.press, pw = p && this.power(p), aim = p && pw.len < 0.02 && this.frame - p.start > (this.INF.arc ? this.HOLDT : 10), J = []; if (!F.length || (p && pw.len >= 0.02)) return; // never while pulling
    if (aim) { const A = Math.min(2.6, pw.A), n = { u: p.ax, v: p.ay, t0: this.frame, amp: A, spd: this.CUV * this.sz * Math.min(2.6, 0.75 + 0.35 * A * A) * this.WS, tauMul: 1 / this.WS }; for (const a of F) J.push([a, n, 1]); }
    if (this.MEETN) { const nw = F.reduce((m, q) => (q.t0 > m ? q.t0 : m), -1e9); if (!aim) for (let i = 0; i < F.length; i++) for (let j = i + 1; j < F.length; j++) if ((F[i].t0 === nw || F[j].t0 === nw) && F[i].t0 !== F[j].t0) J.push([F[i], F[j], 0.6]); } else for (let i = 0; i < F.length; i++) for (let j = i + 1; j < F.length; j++) J.push([F[i], F[j], aim ? 0.35 : 0.6]);
    g.save(); g.globalCompositeOperation = 'lighter';
    for (const [a, b, al] of J) for (const L of this.meetLine(a, b)) { let lu = 9, lv = 9; const Q = []; L.forEach((q, i) => { const o = L[i - 1] || q, m = Math.max(1, Math.ceil(Math.hypot(q[0] - o[0], q[1] - o[1]) / 0.006)); for (let z = 1; z <= m; z++) Q.push([o[0] + (q[0] - o[0]) * z / m, o[1] + (q[1] - o[1]) * z / m]); });
    for (const [u, v] of Q) {
      if (u < this.X0 || u > this.X1 || v < this.Y0 || v > this.Y1 || Math.hypot(u - lu, v - lv) < 0.011) continue; lu = u; lv = v; let on = false; this.forDotsNear(u, v, 0.012, (k) => { if (this.inf[k] && this.st[k] === 0) on = true; });
      if (on) this.halo(g, u * W, v * W, W * 0.014, 285, 0.45 * al); this.dot(g, u * W, v * W, W * (on ? 0.0034 : 0.0024), 'rgba(' + (on ? '250,215,255,' : '215,200,245,') + ((on ? 0.95 : 0.6) * al).toFixed(2) + ')');
    } }
    g.restore();
  }
  // Charge first: charged dots wear a faint blue spark; a still finger fills a ring around it, and at 1.2 s it is a ring tap.
  drawArc(g, W) {
    if (!this.INF.arc || !this.moveOn()) return; const P = this.P, f = this.frame; g.save(); g.globalCompositeOperation = 'lighter';
    if (f - (this.elecLast || -1e9) < this.ELECT) for (let k = 0; k < P.n; k++) { if (!this.elecd(k)) continue; const t = (f - this.elec[k]) / this.ELECT, a = (1 - t) * (0.55 + 0.25 * Math.sin(f * 0.3 + k)); this.dot(g, P.u[k] * W, P.v[k] * W, W * 0.0026, 'rgba(150,200,255,' + a.toFixed(2) + ')'); }
    const p = this.press; if (p && this.done < 0 && this.lost < 0) { const pw = this.power(p); if (pw.len < 0.02) { const I = this.HOLDI || this.HOLDT, h = p.rings ? Math.min(1, (f - p.start - this.HOLDT - (p.rings - 1) * I) / I) : Math.min(1, (f - p.start) / this.HOLDT), full = h >= 1, x = p.ax * W, y = p.ay * W, r = W * (full ? 0.05 : 0.035);
      if (f - p.start > 8) { g.lineCap = 'round'; g.lineWidth = W * (full ? 0.004 : 0.0028); g.strokeStyle = full ? 'rgba(255,220,250,0.85)' : 'rgba(200,190,255,0.55)'; g.beginPath(); g.arc(x, y, r, -1.5708, -1.5708 + 6.2832 * h); g.stroke(); if (full) this.halo(g, x, y, r * 1.3, 300, 0.35); } } }
    g.restore();
  }
  drawStrays(g, W) {
    if (!this.strays || !this.strays.length) return; const f = this.frame; g.save(); g.globalCompositeOperation = 'lighter';
    for (const s of this.strays) { const t = Math.min(1, (f - s.t0) / (s.t1 - s.t0)), u = s.u0 + (s.u1 - s.u0) * t, v = s.v0 + (s.v1 - s.v0) * t; if (this.blocked(s.fr, u, v)) continue; this.dot(g, u * W, v * W, W * 0.006, 'rgba(190,120,255,0.22)'); this.dot(g, u * W, v * W, W * 0.0026, 'rgba(235,170,255,0.9)'); }
    g.restore();
  }
  stepMoves() {
    const P = this.P, f = this.frame; for (let k = 0; k < P.n; k++) if (this.chill[k]) this.chill[k] = this.chill[k] < 0.02 ? 0 : this.chill[k] * 0.996;
    if (this.strays.length) this.stepStrays();
    this.grabArm(); if (this.feeds.length) this.stepFeeds();
    if (this.shat.length) { const Q = this.shat; this.shat = []; for (const q of Q) { if (f < q[1]) { this.shat.push(q); continue; } if (q[4] && this.inf[q[0]] && this.st[q[0]] === 0 && !this.frozen(q[0])) this.fz[q[0]] = f - Math.floor(this.rpT()); if (this.live(q[0]) || this.frozen(q[0])) { this.orgCur = q[6] || 0; this.genCur = q[7] || 0; this.shatter(q[0], q[2], q[3], undefined, q[5]); this.orgCur = 0; this.genCur = 0; } } }
    if (this.shat.length || this.fronts.some((q) => q.hard && !q.refl && f - q.t0 < 100)) for (let k = 0; k < P.n; k++) if (this.fz[k] && f - this.fz[k] < this.frz() && f - this.fz[k] > this.rpT()) { this.fz[k]++; if (this.trl[k]) this.trl[k]++; } else if (this.live(k) && f - this.wallB[k] > this.rpT()) { this.wallB[k]++; if (this.trl[k]) this.trl[k]++; this.wallT[k]++; this.imm[k] = Math.max(this.imm[k], this.wallT[k]); }
    const NR = this.WNEAR > 0 ? this.nearPlant() : null;
    for (const s of this.sparks) {
      if (!s.prim || s.s < 0.05) continue;
      if (NR && !NR(s.u, s.v)) continue; // lab: crossings only light up near the plant
      this.forDotsNear(s.u, s.v, 0.0225 * this.XW / Math.sqrt(this.DENS || 1), (k) => {
        if (this.INF.boom && !this.INF.out && (!s.hard || this.INF.stage) && this.inf[k] && this.st[k] === 0 && !this.capt[k] && !this.frozen(k)) { this.fz[k] = f; this.chill[k] = 0; this.flash[k] = 0.8; if (s.hard) { this.trl[k] = f + 90; this.trlBy[k] = 0; } this.raise(s.fa, 1); this.raise(s.fb, 1); return; } // crossing taps freeze the plant under them
        if (s.ech || this.inf[k] || this.st[k] !== 0 || P.stone[k] || !this.onS[k] || this.wallT[k] > f) return; // echoes prime plant but lay no walls
        if (this.INF.touch) return; if (this.INF.arc && !s.hard && !(this.ARCX && this.elecd(k))) return; // with Charge first, ring crossings only prime charged dots (ARCX 0: crossings never prime)
        this.wallT[k] = f + (this.INF.boom ? this.frz() : this.WALL); this.wallB[k] = f; if (s.hard && this.INF.stage) { this.trl[k] = f + 90; this.trlBy[k] = 0; } this.imm[k] = Math.max(this.imm[k], this.wallT[k]); this.wnx[k] = s.nx; this.wny[k] = s.ny; this.wallQ.push(k); this.flash[k] = 0.8;
      });
    }
    // cap on wall dots, oldest go first
    this.wallQ = this.wallQ.filter((k) => this.wallT[k] > f); const over = this.wallQ.length - this.WCAP * (this.DENS || 1);
    if (over > 0) for (const k of this.wallQ.splice(0, over)) { this.wallT[k] = 0; this.imm[k] = f; }
  }
  // lab: is (u,v) within WNEAR of the plant? Coarse 40x40 grid, rebuilt every 10 frames.
  nearPlant() {
    const N = 40, f = this.frame; if (!this.nearG || f - this.nearF >= 10) { const P = this.P, G = new Uint8Array(N * N); for (let k = 0; k < P.n; k++) if (this.inf[k] && this.st[k] === 0) { const i = Math.floor(P.u[k] * N), j = Math.floor(P.v[k] * N); if (i >= 0 && i < N && j >= 0 && j < N) G[j * N + i] = 1; } const R = Math.ceil(this.WNEAR * N), D = new Uint8Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (G[j * N + i]) for (let b = -R; b <= R; b++) for (let a = -R; a <= R; a++) { const x = i + a, y = j + b; if (x >= 0 && x < N && y >= 0 && y < N && a * a + b * b <= R * R) D[y * N + x] = 1; } this.nearG = D; this.nearF = f; }
    const D = this.nearG; return (u, v) => { const i = Math.floor(u * N), j = Math.floor(v * N); return i >= 0 && i < N && j >= 0 && j < N && D[j * N + i] === 1; };
  }
  // Sprout: when hit, a small curling shoot grows from an edge far from the wound.
  // Zap: a kill sometimes sends a fast streak through the body, along a path of green dots.
  stepReact() {
    const P = this.P, n = P.n, f = this.frame, D = this.DENS || 1, sD = Math.sqrt(D), live = this.done < 0 && this.lost < 0;
    this.zaps = this.zaps.filter((z) => f - z.t0 < z.life);
    if (this.zapK >= 0) { const k = this.zapK; this.zapK = -1; if (live && this.FX.zap && f - this.lastZap > 40 && Math.random() < 0.3) this.addZap(k); }
    if (!this.INF.grow || !live) { this.shoots.length = 0; this.hitD = 0; return; }
    if (this.hitD > 0.5 && f - this.lastShoot > 45 / this.PACE && this.infN > 30 * D) {
      const hk = this.hitK; let best = -1, bs = -1;
      for (let tr = 0; tr < 80; tr++) { const k = Math.floor(Math.random() * n); if (!this.inf[k] || this.st[k] !== 0 || this.weak[k] || this.capt[k] || this.frozen(k) || this.fracInf(k, 0.042 / sD) > 0.75) continue; const sc = Math.hypot(P.u[k] - P.u[hk], P.v[k] - P.v[hk]) + Math.random() * 0.08; if (sc > bs) { bs = sc; best = k; } }
      if (best >= 0) {
        let gx = 0, gy = 0; this.forDotsNear(P.u[best], P.v[best], 0.06 / sD, (m) => { const w = this.inf[m] ? -1 : this.st[m] === 0 && !P.stone[m] && this.imm[m] <= f ? 1 : 0; gx += w * (P.u[m] - P.u[best]); gy += w * (P.v[m] - P.v[best]); });
        this.shoots.push({ u: P.u[best], v: P.v[best], a: Math.atan2(gy, gx), curl: (Math.random() - 0.5) * 0.16, left: Math.round(6 * D), t: 0 }); this.lastShoot = f; this.hitD = 0;
      }
    }
    if (f % 2 === 0) this.shoots = this.shoots.filter((h) => {
      h.t++; h.a += h.curl; h.u += Math.cos(h.a) * 0.006 / sD; h.v += Math.sin(h.a) * 0.006 / sD;
      this.forDotsNear(h.u, h.v, 0.016 / sD, (m) => { if (h.left > 0 && !P.stone[m] && this.infectDot(m, null)) { h.left--; this.debt++; this.flash[m] = 0.6; } });
      return h.left > 0 && h.t < 24;
    });
  }
  addZap(k0) {
    const P = this.P, R = 0.04 / Math.sqrt(this.DENS || 1); let s = -1, bd = 0.07;
    this.forDotsNear(P.u[k0], P.v[k0], 0.07, (m, d) => { if (this.inf[m] && this.st[m] === 0 && d < bd) { bd = d; s = m; } }); if (s < 0) return;
    const from = new Int32Array(P.n).fill(-1), q = [s]; from[s] = s;
    for (let i = 0; i < q.length; i++) { const k = q[i]; this.forDotsNear(P.u[k], P.v[k], R, (m) => { if (from[m] < 0 && this.inf[m] && this.st[m] === 0) { from[m] = k; q.push(m); } }); }
    let k = q[Math.floor(q.length * (0.93 + Math.random() * 0.07))]; const ids = [k]; while (k !== s) { k = from[k]; ids.push(k); } if (ids.length < 5) return; ids.reverse();
    const run = 5 + Math.round(ids.length / 4); this.zaps.push({ ids: ids, t0: this.frame, run: run, life: run + 12, j: this.zapBend(ids) }); this.lastZap = this.frame;
  }
  zapBend(ids) { // offsets that smooth the dot-to-dot path into one bolt with a slight waver
    const P = this.P, m = ids.length - 1, ph = Math.random() * 6.28; let pts = ids.map((k) => [P.u[k], P.v[k]]);
    for (let it = 0; it < 6; it++) pts = pts.map((p, i) => (i === 0 || i === m ? p : [(pts[i - 1][0] + 2 * p[0] + pts[i + 1][0]) / 4, (pts[i - 1][1] + 2 * p[1] + pts[i + 1][1]) / 4]));
    return pts.map((p, i) => [p[0] - P.u[ids[i]] + 0.003 * Math.sin(i * 1.1 + ph), p[1] - P.v[ids[i]] + 0.003 * Math.cos(i * 1.4 + ph)]);
  }
  drawZaps(g, W) {
    const P = this.P, f = this.frame; if (!this.zaps || !this.zaps.length) return;
    g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.lineJoin = 'round';
    for (const z of this.zaps) {
      const age = f - z.t0, m = z.ids.length - 1, head = Math.min(m, age / z.run * m), fade = age < z.run ? 1 : 1 - (age - z.run) / 12; if (head < 1) continue;
      const X = (i) => (P.u[z.ids[i]] + z.j[i][0]) * W, Y = (i) => (P.v[z.ids[i]] + z.j[i][1]) * W;
      for (let i = 1; i <= head; i++) { // blue at the wound, purple at the far end; brightest at the head
        const t = i / m, a = fade * (0.25 + 0.75 * Math.exp(-(head - i) / (m * 0.3))), col = Math.round(60 + 120 * t) + ',' + Math.round(130 - 60 * t) + ',255,';
        g.beginPath(); g.moveTo(X(i - 1), Y(i - 1)); g.lineTo(X(i), Y(i));
        g.strokeStyle = 'rgba(' + col + (0.22 * a).toFixed(2) + ')'; g.lineWidth = W * 0.016; g.stroke();
        g.strokeStyle = 'rgba(' + col + (0.8 * a).toFixed(2) + ')'; g.lineWidth = W * 0.005; g.stroke();
        g.strokeStyle = 'rgba(225,225,255,' + (0.75 * a).toFixed(2) + ')'; g.lineWidth = W * 0.0018; g.stroke();
      }
    }
    g.restore();
  }
  stepTension() {
    if (this.TENSION === 0) return;
    const P = this.P, n = P.n, f = this.frame, rad = 0.042 / Math.sqrt(this.DENS || 1), off = f % 3;
    let bank = this.tBank || 0;
    for (let k = off; k < n; k += 3) {
      if (!this.inf[k] || this.st[k] !== 0 || this.capt[k]) continue;
      const fr = this.fracInf(k, rad);
      if (fr < 0.2 && f - this.infT[k] > 120 && !this.frozen(k)) { this.inf[k] = 0; this.infN--; bank++; this.flash[k] = Math.max(this.flash[k], 0.25); }
    }
    if (bank > 0) {
      const cand = [];
      for (let k = off; k < n && cand.length < 400; k += 3) {
        if (this.inf[k] || this.st[k] !== 0 || P.stone[k] || !this.onS[k] || this.imm[k] > f) continue;
        const fr = this.fracInf(k, rad); if (fr > 0.68) cand.push([fr, k]);
      }
      cand.sort((a, b) => b[0] - a[0]);
      for (let i = 0; i < cand.length && bank > 0; i++) { if (this.infectDot(cand[i][1], null)) bank--; }
    }
    this.tBank = Math.min(bank, 200);
  }
  drawBody(g, W) {
    if (this.obj !== 'infection' || !this.infN || this.BODY === 0) return;
    const P = this.P, n = P.n, N = 84, h = 1 / N, D = this.DENS || 1, R = 0.032 / Math.sqrt(D / 2), R2 = R * R, T = 1.25;
    const F = this._fld && this._fld.length === (N + 1) * (N + 1) ? this._fld : (this._fld = new Float32Array((N + 1) * (N + 1)));
    F.fill(0);
    const ease = this.moveOn(), rc = Math.ceil(R / h), mv = (this.INF.hurt || this.jelly()) && !this.reduced ? 1 : 0;
    for (let k = 0; k < n; k++) {
      const gk = ease ? this.gw[k] : 1; if (ease ? gk < 0.02 : !this.inf[k] || this.st[k] !== 0) continue;
      const u = P.u[k] + mv * this.hx[k], v = P.v[k] + mv * this.hy[k], ci = Math.round(u * N), cj = Math.round(v * N);
      for (let j = cj - rc; j <= cj + rc; j++) { if (j < 0 || j > N) continue; const dy = j * h - v;
        for (let i = ci - rc; i <= ci + rc; i++) { if (i < 0 || i > N) continue; const dx = i * h - u, d2 = dx * dx + dy * dy; if (d2 >= R2) continue; const w = 1 - d2 / R2; F[j * (N + 1) + i] += w * w * gk; } }
    }
    const fill = new Path2D(), line = new Path2D(), S = W * h;
    const lerp = (a, b) => (T - a) / (b - a);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const a = F[j * (N + 1) + i], b = F[j * (N + 1) + i + 1], c = F[(j + 1) * (N + 1) + i + 1], d = F[(j + 1) * (N + 1) + i];
      const cs = (a > T ? 8 : 0) | (b > T ? 4 : 0) | (c > T ? 2 : 0) | (d > T ? 1 : 0);
      if (!cs) continue;
      const x = i * S, y = j * S;
      if (cs === 15) { fill.rect(x, y, S + 0.5, S + 0.5); continue; }
      const top = [x + S * lerp(a, b), y], rgt = [x + S, y + S * lerp(b, c)], bot = [x + S * lerp(d, c), y + S], lft = [x, y + S * lerp(a, d)];
      const A = [x, y], B = [x + S, y], C = [x + S, y + S], Dd = [x, y + S];
      const polys = { 1: [[lft, bot, Dd]], 2: [[bot, rgt, C]], 3: [[lft, rgt, C, Dd]], 4: [[top, B, rgt]], 5: [[lft, top, B, rgt, bot, Dd]], 6: [[top, B, C, bot]], 7: [[lft, top, B, C, Dd]], 8: [[A, top, lft]], 9: [[A, top, bot, Dd]], 10: [[A, top, rgt, C, bot, lft]], 11: [[A, top, rgt, C, Dd]], 12: [[A, B, rgt, lft]], 13: [[A, B, rgt, bot, Dd]], 14: [[A, B, C, bot, lft]] };
      const segs = { 1: [[lft, bot]], 2: [[bot, rgt]], 3: [[lft, rgt]], 4: [[top, rgt]], 5: [[lft, top], [rgt, bot]], 6: [[top, bot]], 7: [[lft, top]], 8: [[top, lft]], 9: [[top, bot]], 10: [[top, rgt], [bot, lft]], 11: [[top, rgt]], 12: [[lft, rgt]], 13: [[rgt, bot]], 14: [[bot, lft]] };
      for (const pg of polys[cs]) { fill.moveTo(pg[0][0], pg[0][1]); for (let q = 1; q < pg.length; q++) fill.lineTo(pg[q][0], pg[q][1]); fill.closePath(); }
      for (const sg of segs[cs]) { line.moveTo(sg[0][0], sg[0][1]); line.lineTo(sg[1][0], sg[1][1]); }
    }
    const B = this.blob, pul = 0.5 + 0.5 * Math.sin(this.frame * 0.05);
    g.save(); g.globalCompositeOperation = 'source-over';
    const rim = this.FX && this.FX.rim, bd = this.GREENS[this.GREEN].body, tone = (a) => { const t = this.frame * 0.0015, x = Math.cos(t) * W * 0.4, y = Math.sin(t) * W * 0.4, q = g.createLinearGradient(W / 2 - x, W / 2 - y, W / 2 + x, W / 2 + y); q.addColorStop(0, 'rgba(' + bd[0] + ',' + a + ')'); q.addColorStop(0.5, 'rgba(' + bd[0] + ',' + a + ')'); q.addColorStop(1, 'rgba(' + bd[1] + ',' + a + ')'); return q; };
    const firm = this.moveOn() ? this.WEIGHT : 0; g.fillStyle = tone(((rim ? 0.26 : 0.44) + 0.14 * firm + 0.04 * pul * (1 - firm)).toFixed(3)); g.fill(fill);
    if (!rim) { // no outline: the edge just fades out
      g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = tone(0.08);
      for (const w of [0.008, 0.018, 0.03, 0.044]) { g.lineWidth = W * w * (1 - 0.55 * firm); g.stroke(line); }
      g.restore(); return;
    }
    g.globalCompositeOperation = 'lighter'; g.lineJoin = 'round'; g.lineCap = 'round';
    g.strokeStyle = 'rgba(110,255,150,0.16)'; g.lineWidth = 6; g.stroke(line);
    g.strokeStyle = 'rgba(170,255,190,' + (B && B.state !== 'calm' ? 0.95 : 0.7).toFixed(2) + ')'; g.lineWidth = 1.6; g.stroke(line);
    g.restore();
  }
  stepBlob() {
    const B = this.blob; if (!B) return; const P = this.P, n = P.n, f = this.frame, D = this.DENS || 1;
    if (f % 15 === 0) {
      let su = 0, sv = 0, c = 0; for (let k = 0; k < n; k++) if (this.inf[k]) { su += P.u[k]; sv += P.v[k]; c++; }
      if (c) { B.cu = su / c; B.cv = sv / c; let r2 = 0; for (let k = 0; k < n; k++) if (this.inf[k]) r2 += (P.u[k] - B.cu) ** 2 + (P.v[k] - B.cv) ** 2; B.rad = Math.sqrt(r2 / c) * 1.4; }
      for (let i = 0; i < 16; i++) B.dmg[i] *= 0.93;
    }
    if (this.md && this.md.shy && !this.mop && f >= B.curlN && this.ikR > 5 * D) { B.curl = f + this.slowed(150); B.curlN = f + 480 / this.PACE; } // shy: curls up for 2.5 s, then has to come out for a while
    const hurt = this.ikR > 10 * D, boxed = this.libsMain !== undefined && this.libsMain < Math.max(8, this.infN * 0.08);
    if (B.state === 'calm' && (f >= B.t || ((hurt || boxed) && f - B.last > 180 / this.PACE))) {
      const sc = new Float32Array(16);
      for (let k = 0; k < n; k += 2) { if (this.inf[k] || this.st[k] !== 0 || P.stone[k] || !this.onS[k] || this.imm[k] > f) continue; const dx = P.u[k] - B.cu, dy = P.v[k] - B.cv, d = Math.hypot(dx, dy); if (d < B.rad * 0.8 || d > B.rad + 0.3) continue; const bi = ((Math.round(Math.atan2(dy, dx) / 6.2832 * 16) % 16) + 16) % 16; sc[bi] += 1 / (1 + d * 6); }
      if (this.bf && this.INF.hunt) { let bd = 9, ba = 0; for (const b of this.bf) { if (!b.alive) continue; const d = Math.hypot(b.u - B.cu, b.v - B.cv); if (d < bd) { bd = d; ba = Math.atan2(b.v - B.cv, b.u - B.cu); } } if (bd < 9) { const bi = ((Math.round(ba / 6.2832 * 16) % 16) + 16) % 16; sc[bi] += 40; } }
      let bb = 0, bs = -1e9; for (let i = 0; i < 16; i++) { const v = (sc[(i + 15) % 16] + sc[i] * 2 + sc[(i + 1) % 16]) - 6 * B.dmg[i] + Math.random() * 2; if (v > bs) { bs = v; bb = i; } }
      B.dir = bb / 16 * 6.2832; B.state = 'charge'; B.t = f + this.slowed(70); B.why = boxed ? 'boxed' : hurt ? 'hurt' : 'roam';
    } else if (B.state === 'charge' && f >= B.t) { B.state = 'surge'; B.t = f + 150 / this.PACE; B.surges++; }
    else if (B.state === 'surge' && f >= B.t) { B.state = 'calm'; B.last = f; B.t = f + (420 + Math.random() * 300) / (this.md ? this.md.surge : 1) / this.PACE; B.tu = undefined; }
    if (B.state !== 'calm' && f % 4 === 0) { let bp = -9, bk = -1; const cx = Math.cos(B.dir), cy = Math.sin(B.dir); for (let k = 0; k < n; k++) { if (!this.inf[k] || this.st[k] !== 0) continue; const dx = P.u[k] - B.cu, dy = P.v[k] - B.cv, dd = Math.hypot(dx, dy) + 1e-6, pr = dx * cx + dy * cy; if (pr / dd > 0.8 && pr > bp) { bp = pr; bk = k; } } if (bk >= 0) { B.tu = P.u[bk]; B.tv = P.v[bk]; } B.tw = 0.05 / Math.sqrt(D / 2); }
  }
  findFragments() {
    const P = this.P, n = P.n, comp = this.comp, st = [], D = this.DENS || 1, adj = 0.036 / Math.sqrt(D), frag = this.INF.frag, enc = this.INF.enc, lib = this.lib;
    comp.fill(-1); let id = 0, bigN = 0;
    for (let k = 0; k < n; k++) {
      if (!this.inf[k] || this.st[k] !== 0 || comp[k] >= 0 || this.capt[k]) continue;
      const mem = [k], tag = ++this.libS; let libs = 0; comp[k] = id; st.length = 0; st.push(k);
      const add = (m) => {
        if (m < 0) return;
        if (this.inf[m]) { if (comp[m] < 0 && this.st[m] === 0 && !this.capt[m]) { comp[m] = id; st.push(m); mem.push(m); } }
        else if (this.st[m] === 0 && !P.stone[m] && this.onS[m] && (this.imm[m] <= this.frame || this.soft(m)) && lib[m] !== tag) { lib[m] = tag; libs++; }
      };
      while (st.length) { const q = st.pop(); add(P.next[q]); add(P.prev[q]); this.forDotsNear(P.u[q], P.v[q], adj, add); }
      const w = frag && mem.length < this.FRAG_MIN * D ? 1 : 0; for (const m of mem) this.weak[m] = w;
      if (enc && (libs === 0 || this.enclosed(mem, adj))) this.capture(mem);
      if (mem.length > bigN) { bigN = mem.length; this.libsMain = libs; }
      id++;
    }
    this.nFrag = id;
  }
  enclosed(mem, adj) {
    // Go-style: flood from the piece through healthy, non-scar dots. If the flood runs out before
    // reaching a big open area, the piece is sealed in and gets captured.
    const P = this.P, f = this.frame, cap = P.layout === 'petals' ? mem.length * 0.5 + 30 : mem.length * 2 + 60, seen = this._encS && this._encS.length === P.n ? this._encS : (this._encS = new Int32Array(P.n)), tag = ++this.libS;
    const st = []; let cnt = 0;
    for (const m of mem) seen[m] = tag;
    const push = (q) => { if (q < 0 || seen[q] === tag) return; seen[q] = tag; if (this.inf[q] || this.st[q] !== 0 || P.stone[q] || (this.imm[q] > f && !this.soft(q))) return; if (!this.onS[q]) { cnt = cap; return; } cnt++; st.push(q); };
    for (const m of mem) { push(P.next[m]); push(P.prev[m]); this.forDotsNear(P.u[m], P.v[m], adj, push); if (cnt >= cap) return false; }
    while (st.length && cnt < cap) { const q = st.pop(); push(P.next[q]); push(P.prev[q]); this.forDotsNear(P.u[q], P.v[q], adj, push); }
    return cnt < cap;
  }
  // Almost none left: no hunting for scraps. The rest pops in a wave running out from the last hit.
  giveUp() {
    const P = this.P, f = this.frame, u = P.u[this.mopK], v = P.v[this.mopK];
    for (let k = 0; k < P.n; k++) if (this.inf[k] && this.st[k] === 0 && !this.capt[k]) { this.capt[k] = 1; this.capQ.push({ k: k, at: Math.max(f + 4, this.mop + 12 + Math.round(Math.hypot(P.u[k] - u, P.v[k] - v) * 110 + Math.random() * 8)) }); }
  }
  capture(mem) {
    const P = this.P, f = this.frame; let cu = 0, cv = 0, md = 1e-6;
    for (const m of mem) { cu += P.u[m]; cv += P.v[m]; } cu /= mem.length; cv /= mem.length;
    for (const m of mem) md = Math.max(md, Math.hypot(P.u[m] - cu, P.v[m] - cv));
    for (const m of mem) { this.capt[m] = 1; this.capQ.push({ k: m, at: f + 6 + Math.round((1 - Math.hypot(P.u[m] - cu, P.v[m] - cv) / md) * 24) }); }
    this.flares.push({ u: cu, v: cv, t0: f, kind: 'moth', hue: 48, big: mem.length > 25 * (this.DENS || 1) });
    this.captures++;
  }
  infCol(k, ink) {
    const B = this.blob; let lit = 0;
    if (B && B.state !== 'calm' && B.tu !== undefined) { const P = this.P; if (Math.hypot(P.u[k] - B.tu, P.v[k] - B.tv) < B.tw * 1.5) { const pu = B.state === 'charge' ? 0.5 + 0.5 * Math.sin(this.frame * 0.35) : 1; lit = 10 + 14 * pu; } }
    if (this.capt && this.capt[k]) return 'rgba(255,240,205,' + Math.min(1, ink + 0.55).toFixed(2) + ')';
    const i = k * 4, G = this.GREENS[this.GREEN].mix; let q = 0, acc = G[0][0]; while (q < G.length - 1 && this.P.mix[k] > acc) acc += G[++q][0];
    let hu = G[q][1], sat = G[q][2], li = Math.min(90, G[q][3] + lit);
    if (this.INF.col && this.INF.res) {
      let bj = 0, bm = 0; for (let j = 0; j < 4; j++) if (this.RT[j] && this.ires[i + j] > bm) { bm = this.ires[i + j]; bj = j; }
      const t = Math.min(1, bm / 0.55), to = [72, 176, 292, 222][bj];
      hu += (to - hu) * t; sat += (92 - sat) * t; li += (66 - li) * t;
    }
    let al = Math.min(1, ink * 1.15 + 0.25);
    if (this.frozen(k)) { const e = this.ripe(k), x = (this.frame - this.fz[k]) / this.rpT(), bl = x > 1 ? 0.5 + 0.5 * Math.sin(this.frame * 0.5) : 0; return 'hsla(' + (256 + 18 * e).toFixed(0) + ',' + (55 + 40 * e).toFixed(0) + '%,' + (58 + 18 * e + 10 * bl).toFixed(0) + '%,' + Math.min(1, al + 0.25 + 0.3 * e).toFixed(2) + ')'; } // violet, brightening until it thaws
    return 'hsla(' + hu.toFixed(0) + ',' + sat.toFixed(0) + '%,' + li.toFixed(0) + '%,' + al.toFixed(2) + ')';
  }
  drawInfection(g, W, f) {
    if (!this.cps || this.obj !== 'infection') return;
    g.globalCompositeOperation = 'lighter';
    for (const c of this.cps) { const age = f - c.t0, r = 0.13 * age / 26, a = 0.55 * (1 - age / 26); g.strokeStyle = 'rgba(120,255,150,' + a.toFixed(2) + ')'; g.lineWidth = 2; g.beginPath(); g.arc(c.u * W, c.v * W, r * W, 0, 6.2832); g.stroke(); }
    for (const sp of this.spores) {
      if (sp.u < -0.02 || sp.u > 1.02 || sp.v < -0.02 || sp.v > 1.02) continue;
      const tw = 0.6 + 0.4 * Math.sin((f - sp.t0) * 0.4);
      this.dot(g, sp.u * W, sp.v * W, W * 0.009, 'rgba(110,255,140,' + (0.18 * tw).toFixed(2) + ')');
      this.dot(g, sp.u * W, sp.v * W, W * 0.0035, 'rgba(210,255,200,' + (0.9 * tw).toFixed(2) + ')');
    }
    g.globalCompositeOperation = 'source-over';
  }
  stepObstacles() {
    const f = this.frame, P = this.P, n = P.n;
    if (this.pools.length) for (let k = 0; k < n; k++) { let d = 0; if (this.obsOn.pool) for (const pl of this.pools) if (Math.hypot(P.u[k] - pl.u, P.v[k] - pl.v) < pl.r) { d = 1; break; } P.damp[k] = d; }
    if (this.beacon && this.obsOn.beacon && this.done < 0 && f >= this.beacon.next) { this.fire({ u: this.beacon.u, v: this.beacon.v, amp: 0.75, hard: false, bcn: true }); this.beacon.next = f + 180; this.beacon.lastT = f; }
  }
  blightHit(x, y, amt) {
    const B = this.blightB; if (!B || !B.alive) return;
    const dx = x - B.x, dy = y - B.y, d = Math.hypot(dx, dy); if (d > 0.16) return;
    let a = Math.atan2(dy, dx) - B.spin; a = ((a % 6.2832) + 6.2832) % 6.2832;
    const fi = a / 6.2832 * B.n, i0 = Math.round(fi) % B.n;
    if (B.exposed && d < 0.045) { B.core -= amt * 2.5; B.hitT = this.frame; }
    if (d > B.r[i0] + 0.015) return;
    for (let j = -3; j <= 3; j++) { const i = ((i0 + j) % B.n + B.n) % B.n, w = Math.exp(-j * j / 3); B.r[i] = Math.max(0.006, B.r[i] - amt * w); B.burn[i] = Math.min(1, B.burn[i] + amt * w * 30); }
    B.fear = Math.min(1, B.fear + amt * 20);
  }
  stepBlight() {
    const B = this.blightB, f = this.frame, P = this.P; if (!B) return;
    if (!B.alive) return;
    const food = (u, v) => { const G = this.G, c = Math.max(0, Math.min(G - 1, Math.floor(v * G))) * G + Math.max(0, Math.min(G - 1, Math.floor(u * G))); return 1 - this.hole[c]; };
    const danger = (u, v) => { let s2 = 0, c = 0; this.forDotsNear(u, v, 0.05, (k) => { s2 += this.pr[k] + this.pq[k] * 0.5; c++; }); return c ? s2 / c : 0; };
    const fd = food(B.x, B.y), mass = B.r.reduce((a, b) => a + b, 0);
    for (let i = 0; i < B.n; i++) {
      B.drift[i] += 0.004; const target = B.base[i] * (0.92 + 0.12 * Math.sin(B.drift[i]));
      B.r[i] += (target - B.r[i]) * 0.0022 * (0.4 + fd) * (B.exposed ? 0.6 : 1);
      B.burn[i] *= 0.93;
    }
    const wasEx = B.exposed; B.exposed = mass < 0.35 * B.baseMass; if (B.exposed && !wasEx) { B.stunT = f; this.flares.push({ u: B.x, v: B.y, t0: f, kind: 'blast', big: false }); }
    if (!B.exposed) B.core = Math.min(1, B.core + 0.002);
    if (B.core <= 0) {
      B.alive = false; B.deadT = f;
      this.flares.push({ u: B.x, v: B.y, t0: f, kind: 'blast', big: true }); this.flares.push({ u: B.x, v: B.y, t0: f, kind: 'sun', big: true }); this.zv += 0.04;
      for (let q = 0; q < 60; q++) { const an = Math.random() * 6.2832, sp = 0.002 + Math.random() * 0.008; this.parts.push({ x: B.x, y: B.y, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp, t0: f, life: 40 + Math.random() * 40, c: Math.random() < 0.6 ? '120,255,170' : '255,170,80' }); }
      return;
    }
    // sense: food ahead, charge and incoming pulled waves are danger, damp pools are shelter
    let threat = 0, tx = 0, ty = 0;
    (this.fs || []).forEach((A) => { if (!A.fr.hard || A.s < 0.08) return; const dd = Math.hypot(B.x - A.fr.u, B.y - A.fr.v), gap = dd - A.r; if (gap > 0 && gap < 0.16 && this.inSpan(A.fr, B.x, B.y)) { const w = (1 - gap / 0.16) * Math.min(1, A.s * 2); threat += w; tx += (B.x - A.fr.u) / (dd + 1e-4) * w; ty += (B.y - A.fr.v) / (dd + 1e-4) * w; } });
    B.fear = Math.min(1, B.fear * 0.985 + threat * 0.05);
    let best = null;
    for (let q = 0; q < 10; q++) {
      const a = q / 10 * 6.2832, u = B.x + Math.cos(a) * 0.08, v = B.y + Math.sin(a) * 0.08;
      if (u < 0.08 || u > 0.92 || v < 0.08 || v > 0.92) continue;
      let sc = food(u, v) * 1.0 - danger(u, v) * 2.5 + (Math.cos(a) * tx + Math.sin(a) * ty) * 3;
      if (this.obsOn.pool) this.pools.forEach((pl) => { const dn = Math.hypot(u - pl.u, v - pl.v); sc += B.fear * 2 * Math.max(0, 1 - dn / 0.35); });
      sc += 0.15 * Math.sin(f * 0.01 + q * 1.3);
      if (!best || sc > best.sc) best = { sc: sc, a: a };
    }
    const stun = B.stunT && f - B.stunT < 100 ? 0.2 : 1, spd = (0.0011 + 0.0032 * Math.min(1, B.fear + threat)) * stun, ta = best ? best.a : 0;
    B.vx += (Math.cos(ta) * spd - B.vx) * 0.05; B.vy += (Math.sin(ta) * spd - B.vy) * 0.05;
    B.x = Math.max(0.08, Math.min(0.92, B.x + B.vx)); B.y = Math.max(0.08, Math.min(0.92, B.y + B.vy));
    B.spin += 0.002 + 0.01 * B.fear;
    if (f % 10 === 0) this.forDotsNear(B.x, B.y, 0.09, (k) => { if (this.st[k] === 2) this.revive(k, 50, 8); });
  }
  stepTargets() {
    const f = this.frame, P = this.P, n = P.n;
    if (this.hearts.length) {
      if (f % 10 === 0) for (let k = 0; k < n; k++) { let z = 0; for (const h of this.hearts) { const d = Math.hypot(P.u[k] - P.u[h.k], P.v[k] - P.v[h.k]); if (h.alive && d < 0.25) { z = 1; break; } if (!h.alive && d < 0.2) z = 2; } this.hz[k] = z; }
      if (this.done < 0) for (let k = 0; k < n; k++) if (this.st[k] === 2 && this.hz[k] === 1) this.tx[k] -= 1;
      this.hearts.forEach((h) => { if (h.alive && h.hp <= 0) { h.alive = false; h.deadT = f; this.isT[h.k] = 0; this.flares.push({ u: P.u[h.k], v: P.v[h.k], t0: f, kind: 'blast', big: true }); this.zv += 0.02; this.explode(h.k, 1.5, 6); for (let q = 0; q < 24; q++) { const an = Math.random() * 6.2832, sp = 0.003 + Math.random() * 0.006; this.parts.push({ x: P.u[h.k], y: P.v[h.k], vx: Math.cos(an) * sp, vy: Math.sin(an) * sp, t0: f, life: 40 + Math.random() * 20, c: '130,255,180' }); } } });
    }
    this.wins.forEach((w) => { let dead = 0, tot = 0; this.forDotsNear(w.u, w.v, w.r, (k) => { if (P.stone[k]) return; tot++; if (this.st[k] !== 0) dead++; }); w.open = tot ? dead / tot : 0; });
    this.mothsT.forEach((m) => {
      if (m.state === 'rest') {
        const tr = Math.min(1, m.singe);
        m.tt += 0.0045 * (1 - 0.6 * tr);
        let px, py; const A = m.A, t = m.tt;
        if (m.curve === 0) { px = A * Math.sin(3 * t + m.ph); py = A * 0.8 * Math.sin(2 * t); }
        else if (m.curve === 1) { const r = A * Math.cos(3 * t); px = r * Math.cos(t + m.ph); py = r * Math.sin(t + m.ph); }
        else { const d = 1 + Math.sin(t) * Math.sin(t); px = 1.3 * A * Math.cos(t) / d; py = 1.3 * A * Math.sin(t) * Math.cos(t) / d; }
        m.vx += -0.08 * m.ox - 0.14 * m.vx + (Math.random() - 0.5) * 0.0014 * tr; m.vy += -0.08 * m.oy - 0.14 * m.vy + (Math.random() - 0.5) * 0.0014 * tr;
        m.ox += m.vx; m.oy += m.vy;
        m.x = Math.max(0.03, Math.min(0.97, m.hu + px + m.ox)); m.y = Math.max(0.03, Math.min(0.97, m.hv + py + m.oy));
        m.singe *= 0.985; if (m.singe >= 1) { m.state = 'dead'; m.t = f; m.vy -= 0.002; }
        else {
          let dead = 0, tot = 0; this.forDotsNear(m.x, m.y, 0.055, (k) => { if (P.stone[k]) return; tot++; if (this.st[k] !== 0) dead++; });
          if (tot && dead / tot >= 0.55) { m.state = 'free'; m.t = f; m.u0 = m.x; m.v0 = m.y; this.flares.push({ u: m.x, v: m.y, t0: f, kind: 'sun', big: false }); }
        }
        if (Math.random() < tr * 1.4) m.fl.push({ ox: (Math.random() - 0.5) * 0.022, oy: (Math.random() - 0.5) * 0.01, t0: f, life: 14 + Math.random() * 16, s: 0.5 + Math.random() * 0.7 * (0.5 + tr), vx: (Math.random() - 0.5) * 0.0006 });
      } else if (m.state === 'dead') {
        const a = f - m.t; m.vy += 0.00011; m.vx = m.vx * 0.97 + Math.sin(a * 0.35) * 0.0004; m.x += m.vx; m.y += m.vy;
        if (a < 30 && Math.random() < 0.8) m.fl.push({ ox: (Math.random() - 0.5) * 0.02, oy: (Math.random() - 0.5) * 0.012, t0: f, life: 18 + Math.random() * 14, s: 1 + Math.random() * 0.6, vx: (Math.random() - 0.5) * 0.001 });
      }
      m.fl = m.fl.filter((q) => f - q.t0 < q.life);
    });
  }
  stepOrg() {
    const M = this.mods, f = this.frame, P = this.P, n = P.n, G = this.G;
    if (this.walls && this.walls.length) { let cx = 0, cy = 0; this.walls.forEach((w) => { const a = w.gc + this.om[w.r0] * this.rotT; cx += Math.cos(a); cy += Math.sin(a); }); this.align = Math.hypot(cx, cy) / this.walls.length; }
    if (M.turing) {
      const TG = this.TG; let U = this.tu, V = this.tv, U2 = this.tu2, V2 = this.tv2;
      const Du = 0.2097, Dv = 0.105, F = 0.037, K = 0.06;
      for (let it = 0; it < 1; it++) {
        for (let j = 0; j < TG; j++) for (let i = 0; i < TG; i++) {
          const c = j * TG + i, hc = this.hole[Math.min(G - 1, Math.floor((j + 0.5) / TG * G)) * G + Math.min(G - 1, Math.floor((i + 0.5) / TG * G))];
          if (hc < 0.35) { U2[c] = 0.5; V2[c] = 0.25; this.tsrc[c] = 1; continue; }
          if (this.tsrc[c]) { this.tsrc[c] = 0; U[c] = 1; V[c] = 0; }
          const l = i > 0 ? c - 1 : c, r = i < TG - 1 ? c + 1 : c, up = j > 0 ? c - TG : c, dn = j < TG - 1 ? c + TG : c;
          const u0 = U[c], v0 = V[c], uvv = u0 * v0 * v0;
          U2[c] = u0 + Du * (U[l] + U[r] + U[up] + U[dn] - 4 * u0) - uvv + F * (1 - u0);
          V2[c] = v0 + Dv * (V[l] + V[r] + V[up] + V[dn] - 4 * v0) + uvv - (F + K) * v0;
        }
        let t = U; U = U2; U2 = t; t = V; V = V2; V2 = t;
      }
      this.tu = U; this.tv = V; this.tu2 = U2; this.tv2 = V2;
      for (let k = 0; k < n; k++) if (this.st[k] === 2 && this.regField(P.u[k], P.v[k]) > 0.85) this.revive(k, 80, 1);
    }
    if (M.pulse) {
      const C = new Float32Array(G * G), S = new Float32Array(G * G), N = new Float32Array(G * G);
      for (let k = 0; k < n; k++) if (this.st[k] === 0 && !P.stone[k]) { const c = P.cell[k]; C[c] += Math.cos(this.ph[k]); S[c] += Math.sin(this.ph[k]); N[c]++; }
      for (let k = 0; k < n; k++) {
        if (this.st[k] !== 0) continue;
        const c = P.cell[k], ci = c % G, cj = (c - ci) / G; let cx = 0, sy = 0, nn = 0;
        for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const ii = ci + a, jj = cj + b; if (ii < 0 || jj < 0 || ii >= G || jj >= G) continue; const q = jj * G + ii; cx += C[q]; sy += S[q]; nn += N[q]; }
        const Rl = nn > 1 ? Math.hypot(cx, sy) / nn : 0, psi = Math.atan2(sy, cx);
        this.ph[k] += this.wn[k] + 0.09 * Rl * Math.sin(psi - this.ph[k]);
        this.sync[k] += (Rl - this.sync[k]) * 0.1;
      }
    }
    if (M.sunflower) {
      for (let c = 0; c < G * G; c++) this.et[c] = this.hole[c] > 0.6 ? this.et[c] + 1 : 0;
      if (f % 30 === 0 && this.seedsF.length < 4) {
        let best = -1, bv = 90;
        for (let c = 0; c < G * G; c++) if (this.et[c] > bv) { const u = (c % G + 0.5) / G, v = (Math.floor(c / G) + 0.5) / G; if (this.seedsF.some((sd) => Math.hypot(sd.u - u, sd.v - v) < 0.15)) continue; bv = this.et[c]; best = c; }
        if (best >= 0) this.seedsF.push({ u: (best % G + 0.5) / G, v: (Math.floor(best / G) + 0.5) / G, n: 0, miss: 0 });
      }
      this.seedsF = this.seedsF.filter((sd) => {
        if (f % 2) return true;
        sd.n++; const r = 0.0105 * Math.sqrt(sd.n), an = sd.n * 2.39996, u = sd.u + Math.cos(an) * r, v = sd.v + Math.sin(an) * r;
        let hit = -1, bd = 0.014;
        this.forDotsNear(u, v, 0.014, (k, d) => { if (this.st[k] === 2 && d < bd) { bd = d; hit = k; } });
        if (hit >= 0) { this.revive(hit, 70, 2); sd.miss = 0; } else sd.miss++;
        if (u > 0 && u < 1 && v > 0 && v < 1) this.marks.push({ u: u, v: v, t0: f, hit: hit >= 0 });
        return sd.miss < 40 && r < 0.3;
      });
      this.marks = this.marks.filter((m) => f - m.t0 < 150);
    }
    if (M.tendrils) {
      if (f % 50 === 0 && this.roots.filter((r) => r.alive).length < 7) {
        for (let tr = 0; tr < 60; tr++) {
          const k = Math.floor(Math.random() * n); if (this.st[k] !== 2 || f - this.tx[k] < 60 || this.hole[P.cell[k]] < 0.4) continue;
          const nb = [P.next[k], P.prev[k]].find((q) => q >= 0 && this.st[q] === 0 && !P.stone[q]); if (nb === undefined) continue;
          const id = this.rootId++, a = Math.atan2(P.v[k] - P.v[nb], P.u[k] - P.u[nb]);
          this.roots[id] = { id: id, anchor: nb, alive: true, dieT: 0, u: P.u[nb], v: P.v[nb] };
          this.tips.push({ u: P.u[nb], v: P.v[nb], a: a, root: id, len: 0, gen: 0 });
          break;
        }
      }
      this.roots.forEach((r) => { if (r && r.alive && this.st[r.anchor] !== 0) { r.alive = false; r.dieT = f; } });
      const hardF = (this.fs || []).filter((A) => A.fr.hard && A.s > 0.1);
      hardF.forEach((A) => this.roots.forEach((r) => { if (r && r.alive && Math.abs(Math.hypot(r.u - A.fr.u, r.v - A.fr.v) - A.r) < 0.014 && this.inSpan(A.fr, r.u, r.v)) { r.alive = false; r.dieT = f; } }));
      const born = [];
      this.tips = this.tips.filter((t) => {
        const r = this.roots[t.root]; if (!r || !r.alive) return false;
        if (hardF.some((A) => Math.abs(Math.hypot(t.u - A.fr.u, t.v - A.fr.v) - A.r) < 0.012 && this.inSpan(A.fr, t.u, t.v))) return false;
        if (f % 2) return true;
        t.a += (Math.random() - 0.5) * 0.45;
        const u2 = t.u + Math.cos(t.a) * 0.0045, v2 = t.v + Math.sin(t.a) * 0.0045;
                t.u = u2; t.v = v2; t.len += 0.0045;
        let dead = 0, alive = 0;
        this.forDotsNear(u2, v2, 0.016, (k, d) => { if (this.st[k] === 2) { dead++; if (d < 0.012) this.revive(k, 70, 4); } else if (this.st[k] === 0) alive++; });
        if (t.gen < 4 && Math.random() < 0.03) born.push({ u: u2, v: v2, a: t.a + (Math.random() < 0.5 ? 0.7 : -0.7), root: t.root, len: 0, gen: t.gen + 1 });
        return u2 > 0.01 && u2 < 0.99 && v2 > 0.01 && v2 < 0.99 && t.len < 0.4 && !(t.len > 0.03 && dead === 0);
      });
      this.tips.push(...born);
      this.tsegs = this.tsegs.filter((sg) => { const r = this.roots[sg.root]; return r && (r.alive || f - r.dieT < 40); });
      if (this.tsegs.length > 3000) this.tsegs.splice(0, this.tsegs.length - 3000);
    }
  }
  greenAt(u, v) {
    const G = this.G, gx = Math.max(0, Math.min(G - 1.001, u * G - 0.5)), gy = Math.max(0, Math.min(G - 1.001, v * G - 0.5)), i = Math.floor(gx), j = Math.floor(gy), fx = gx - i, fy = gy - j, GR = this.green;
    const a = GR[j * G + i], b = GR[j * G + i + 1], c = GR[(j + 1) * G + i], d = GR[(j + 1) * G + i + 1];
    return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy;
  }
  skyAt(e) {
    const S = [[0, [255, 214, 140], [255, 178, 84]], [0.4, [255, 168, 96], [255, 128, 72]], [0.75, [218, 98, 124], [255, 122, 84]], [1, [128, 68, 146], [236, 98, 108]], [1.3, [74, 52, 124], [202, 80, 124]]];
    let q = 0; while (q < S.length - 2 && e > S[q + 1][0]) q++;
    const A = S[q], B = S[q + 1], t = Math.max(0, Math.min(1, (e - A[0]) / (B[0] - A[0]))), L = (x, y) => x.map((v, i) => Math.round(v + (y[i] - v) * t));
    return [L(A[1], B[1]), L(A[2], B[2])];
  }
  drawLight(g, W, dpr, L) {
    const P = this.P, n = P.n, f = this.frame, S = Math.round(Math.min(W * Math.min(dpr, 1.5), 800)), sc = S / W;
    if (!this.lcv || this.lcv.width !== S) { this.lcv = document.createElement('canvas'); this.lcv.width = S; this.lcv.height = S; this.lcx = this.lcv.getContext('2d'); }
    if (!this.lspr) {
      const mk = (rgb, mid) => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(' + rgb + ',1)'); gr.addColorStop(mid, 'rgba(' + rgb + ',0.85)'); gr.addColorStop(1, 'rgba(' + rgb + ',0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return c; };
      this.lspr = mk('255,255,255', 0.5); this.gspr = mk('140,255,180', 0.25); this.hspr = mk('255,150,110', 0.2);
    }
    const target = this.skyT !== undefined ? this.skyT : this.done >= 0 ? 1.3 : Math.min(1.3, this.cleared / this.GOAL);
    this.expo += (target - this.expo) * 0.004;
    const x = this.lcx, rr = W * 0.019 * this.dsc * sc, seeds = [], nzv = Math.min(1, Math.max(0, (this.noise || 0) - 0.2) / 0.8);
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, S, S);
    for (let k = 0; k < n; k++) {
      const st = this.st[k];
      if (st === 0 && this.lsm[k] < 0.02) continue;
      const a = st === 0 ? 0 : (st === 1 ? Math.min(1, (f - this.tx[k]) / 16) : 1 - Math.max(0, Math.min(1, (f - this.tx[k] - this.RESPAWN * 0.6) / (this.RESPAWN * 0.4))));
      let u = P.u[k], v = P.v[k];
      if (L) { const dx = u - L.u, dy = v - L.v, w = Math.exp(-(dx * dx + dy * dy) / L.s2); u += L.ox * w; v += L.oy * w; }
      const X = u * W * sc, Y = v * W * sc, r = rr * (0.85 + 0.25 * P.sz[k]);
      let la = a * (1 - 0.4 * nzv);
      if (st === 2) { const g0 = this.regFieldK(k), gv = Math.max(g0, 0.55 * nzv); if (gv > 0.05) { seeds.push(u, v, gv * a, k); la *= Math.max(0, 1 - (g0 - 0.05) / 0.3); } }
      la = this.lsm[k] += (la - this.lsm[k]) * (la > this.lsm[k] ? 0.35 : 0.12);
      if (la > 0.02) { x.globalAlpha = la; x.drawImage(this.lspr, X - r, Y - r, r * 2, r * 2); }
    }
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-in';
    const sky = this.skyAt(this.expo), gr = x.createLinearGradient(0, 0, 0, S);
    gr.addColorStop(0, 'rgb(' + sky[0].join(',') + ')'); gr.addColorStop(1, 'rgb(' + sky[1].join(',') + ')');
    x.fillStyle = gr; x.fillRect(0, 0, S, S);
    x.globalCompositeOperation = 'source-over';
    g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true;
    g.globalAlpha = this.FX && !this.FX.light ? 0 : 0.78; if (g.globalAlpha > 0) g.drawImage(this.lcv, 0, 0, W, W);
    for (let q = 0; q < seeds.length; q += 4) {
      const gv = seeds[q + 2], pulse = 0.85 + 0.15 * Math.sin(f * 0.06 + seeds[q + 3]), r = W * (0.005 + 0.011 * Math.min(1, gv * 1.6)) * pulse;
      g.globalAlpha = Math.min(0.8, 1.2 * gv); g.drawImage(this.gspr, seeds[q] * W - r, seeds[q + 1] * W - r, r * 2, r * 2);
    }
    if (this.mods && this.mods.sunflower) this.marks.forEach((m) => { if (!m.hit) return; const p = (f - m.t0) / 150, r = W * (m.hit ? 0.007 : 0.004) * (1 - 0.4 * p); g.globalAlpha = (m.hit ? 0.75 : 0.35) * (1 - p); g.drawImage(this.gspr, m.u * W - r, m.v * W - r, r * 2, r * 2); });

    g.globalAlpha = 1;
  }
  meltAt(u, v, amt, rad) {
    const M = this.FM, ci = Math.floor(u * M), cj = Math.floor(v * M), r = Math.ceil(rad);
    for (let j = cj - r; j <= cj + r; j++) for (let i = ci - r; i <= ci + r; i++) {
      if (i < 0 || j < 0 || i >= M || j >= M) continue;
      const d = Math.hypot(i - ci, j - cj); if (d > rad) continue;
      const k = j * M + i; this.frost[k] = Math.max(0, this.frost[k] - amt * (1 - d / (rad + 0.5)));
    }
  }
  stepFrost() {
    const M = this.FM;
    (this.fs || []).forEach((A) => {
      if (A.s < 0.05 || A.r <= 0) return;
      const cnt = Math.max(12, Math.round(A.r * 100));
      for (let q = 0; q < cnt; q++) { const an = q / cnt * 6.2832, x = A.fr.u + Math.cos(an) * A.r, y = A.fr.v + Math.sin(an) * A.r; if (this.inSpan(A.fr, x, y)) this.meltAt(x, y, 0.1 * Math.min(1, A.s * 2), 1.6); }
    });
    this.sparks.forEach((sp) => this.meltAt(sp.u, sp.v, 0.4, 3));
    for (let k = 0; k < M * M; k++) this.frost[k] = Math.min(1, this.frost[k] + 0.0007);
  }
  startDemo() {
    this.demoPlain = true; this.newSheet(); this.demoPlain = false;
    this.moths = [];
    this.demo = { t0: this.frame, cap: '', ghost: { u: 0.5, v: 0.9, down: false, vis: true }, tw: null };
  }
  demoStep() {
    const D = this.demo, t = this.frame - D.t0, gh = D.ghost;
    const cap = (s) => { D.cap = s; D.capT = this.frame; };
    const go = (u, v, dur) => { D.tw = { fu: gh.u, fv: gh.v, tu: u, tv: v, t0: this.frame, dur: dur }; };
    const tap = (u, v) => { gh.u = u; gh.v = v; this.pressAt(u, v, -1); this.press.start -= 6; gh.down = true; this.release(); D.upAt = this.frame + 8; };
    if (D.tw) { const p = Math.min(1, (this.frame - D.tw.t0) / D.tw.dur), e = p * p * (3 - 2 * p); gh.u = D.tw.fu + (D.tw.tu - D.tw.fu) * e; gh.v = D.tw.fv + (D.tw.tv - D.tw.fv) * e; if (this.press) this.dragTo(gh.u, gh.v); if (p >= 1) D.tw = null; }
    if (D.upAt && this.frame >= D.upAt && !this.press) { gh.down = false; D.upAt = 0; }
    const meet = (pa, pb) => { const fa = pa.fr, fb = pb.fr; return (x, y) => (Math.hypot(x - fa.u, y - fa.v) - (this.frame - fa.t0) * fa.spd) - (Math.hypot(x - fb.u, y - fb.v) - (this.frame - fb.t0) * fb.spd); };
    if (t === 1) { cap('1 · Tap two spots'); go(0.3, 0.42, 35); }
    if (t === 45) { tap(0.3, 0.42); D.fA = this.fronts[this.fronts.length - 1]; }
    if (t === 52) go(0.7, 0.42, 20);
    if (t === 75) { tap(0.7, 0.42); D.fB = this.fronts[this.fronts.length - 1]; }
    if (t === 95) cap('Waves warm the dots they pass. Where two meet, dots get hottest');
    if (t === 165) { cap('2 · Tap two more spots so a second line crosses the first'); go(0.5, 0.16, 18); }
    if (t === 185) { tap(0.5, 0.16); D.fC = this.fronts[this.fronts.length - 1]; }
    if (t === 192) go(0.5, 0.76, 20);
    if (t === 215) { tap(0.5, 0.76); D.fD = this.fronts[this.fronts.length - 1]; }
    if (t === 262) {
      cap('3 · Press near the warm dots, pull far, let go');
      const off = (fa, fb) => (x, y) => (Math.hypot(x - fa.u, y - fa.v) - (fb.t0 - fa.t0) * fa.spd) - Math.hypot(x - fb.u, y - fb.v);
      const f1 = off(D.fA, D.fB), f2 = off(D.fC, D.fD);
      let best = [0.5, 0.5], bv = 9;
      for (let i = 2; i < 98; i++) for (let j = 2; j < 98; j++) { const x = i / 100, y = j / 100, v = Math.abs(f1(x, y)) + Math.abs(f2(x, y)); if (v < bv) { bv = v; best = [x, y]; } }
      D.junc = best; go(best[0], best[1], 25);
    }
    if (t === 292) { this.pressAt(D.junc[0], D.junc[1], -1); gh.down = true; go(Math.min(0.97, D.junc[0] + 0.24), Math.min(0.97, D.junc[1] + 0.2), 45); }
    if (t === 362) { this.release(); gh.down = false; cap('The strong wave burns warm dots it touches. Fire spreads to other warm dots'); }
    if (t === 380) {
      const fr = this.fronts[this.fronts.length - 1];
      if (fr) { const r = (this.frame + 45 - fr.t0) * fr.spd, an = fr.dir !== undefined ? fr.dir : -2.3; D.pick = [Math.max(0.04, Math.min(0.96, fr.u + Math.cos(an) * r)), Math.max(0.04, Math.min(0.96, fr.v + Math.sin(an) * r))]; }
      else D.pick = [0.3, 0.3];
    }
    if (t === 400) { cap('4 · Press on a moving wave to pick it up'); go(D.pick[0], D.pick[1], 25); }
    if (t === 425) { this.pressAt(D.pick[0], D.pick[1], -1); gh.down = true; go(Math.max(0.02, D.pick[0] - 0.16), Math.max(0.02, D.pick[1] - 0.15), 40); }
    if (t === 485) { this.release(); gh.down = false; cap('Its strength adds. The new wave hits harder and moves faster'); }
    if (t === 610) { cap('Warmth fades and dots grow back. Clear 40% at once, in as few taps as you can'); go(0.5, 0.92, 60); }
    if (t === 740) { cap('Build a big web, then pull once. Touch the sheet to play'); }
    if (t === 940) this.startDemo();
  }
  stepHealers() {
    const f = this.frame, G = this.G, P = this.P;
    this.moths = this.moths.filter((m) => {
      if (m.kind !== 'healer') return true;
      let bx = 0, by = 0, bw = 0;
      for (let c = 0; c < G * G; c++) { const h0 = this.hole[c]; if (h0 < 0.15) continue; const cx = (c % G + 0.5) / G, cy = (Math.floor(c / G) + 0.5) / G, w = h0 / (0.05 + Math.hypot(cx - m.u, cy - m.v)); bx += cx * w; by += cy * w; bw += w; }
      let tu = 0.5 + Math.cos(f * 0.004 + m.ph) * 0.3, tv = 0.5 + Math.sin(f * 0.005 + m.ph) * 0.3;
      if (bw > 0) { tu = bx / bw; tv = by / bw; }
      const dx = tu - m.u, dy = tv - m.v, L = Math.hypot(dx, dy) || 1, sp = this.reduced ? 0 : 0.0022;
      m.vu = m.vu * 0.92 + (dx / L) * sp * 0.08 + Math.cos(f * 0.05 + m.ph) * 0.00008; m.vv = m.vv * 0.92 + (dy / L) * sp * 0.08 + Math.sin(f * 0.043 + m.ph) * 0.00008;
      m.u = Math.max(0.03, Math.min(0.97, m.u + m.vu * 12)); m.v = Math.max(0.03, Math.min(0.97, m.v + m.vv * 12));
      this.forDotsNear(m.u, m.v, 0.1, (k, d) => {
        const w = 1 - d / 0.1;
        if (this.st[k] === 2) { this.tx[k] -= Math.round(22 * w); }
        else if (this.st[k] === 0) { this.hp[k] = Math.min(1, this.hp[k] + 0.015 * w); this.pr[k] *= 1 - 0.05 * w; }
      });
      if (f - m.born > 40 && this.sparks.some((s) => s.hard && Math.hypot(s.u - m.u, s.v - m.v) < 0.045)) { this.flares.push({ u: m.u, v: m.v, t0: f, kind: 'moth', hue: 160, big: false }); this.healerBack = (this.healerBack || []).concat([f + 420]); return false; }
      return true;
    });
    if (this.healerBack && this.healerBack.length) { const due = this.healerBack.filter((t) => f >= t); this.healerBack = this.healerBack.filter((t) => f < t); due.forEach(() => this.spawnHealer()); }
  }
  update() {
    const f = this.frame;
    if (this.demo) this.demoStep();
    this.tryGrab(); this.holdRings();
    this.computeSparks(); this.stepDots();
    if (this.mods && this.mods.rotate && !this.reduced && (this.objI !== 4 || this.INF.spin)) {
      const P = this.P; this.rotT++;
      for (let r = 1; r < this.om.length; r++) if (r / (this.RR || 34) * 0.72 <= 0.485) this.ringRot[r] += this.om[r];
      for (let k = 0; k < P.n; k++) { if (P.rad[k] > 0.485) continue; P.a[k] += this.om[P.ring[k]]; P.u[k] = 0.5 + Math.cos(P.a[k]) * P.rad[k]; P.v[k] = 0.5 + Math.sin(P.a[k]) * P.rad[k]; }
    }
    if (this.COND > 0) this.stepCond();
    this.relax(); if (f % 15 === 0 || (this.mods && this.mods.rotate)) this.rebucket();
    if (this.mods && this.mods.healers) this.stepHealers();
    if (this.mods) this.stepOrg();
    if (this.isT) this.stepTargets();
    this.stepObstacles();
    if (this.blightB) this.stepBlight();
    if (this.obj === 'infection') { this.stepInfection(); if (this.INF.hurt) this.stepHurt(); this.stepReact(); }
    if (this.done < 0) {
      this.moths = this.moths.filter((m) => {
        if (m.kind === 'healer') return true;
        if (!this.reduced) m.mt++;
        m.u = m.cx + m.ax * Math.sin(m.mt * m.fx + m.px); m.v = m.cy + m.ay * Math.sin(m.mt * m.fy + m.py);
        if (f - m.born < 40) return true;
        if (this.sparks.some((s) => s.hard && !s.shock && s.s >= this.PRIME_MIN && Math.hypot(s.u - m.u, s.v - m.v) < 0.035)) { this.trigger(m); return false; }
        return true;
      });

      this.emitters = this.emitters.filter((em) => { if (f >= em.next) { this.fire({ u: em.u, v: em.v, amp: 0.9, hard: true }); em.left--; em.next = f + 50; this.flares.push({ u: em.u, v: em.v, t0: f, kind: 'moth', hue: 280, big: false }); } return em.left > 0; });
      const ob = this.obj || 'clear';
      const met = ob === 'clear' ? this.cleared >= this.GOAL : ob === 'windows' ? (this.wins.length > 0 && this.wins.every((w) => w.open >= 0.4)) : false;
      if (!this.demo) this.holdT = met ? this.holdT + 1 : Math.max(0, this.holdT - 3);
      const instant = (ob === 'blight' && this.blightB && !this.blightB.alive) || (ob === 'hearts' && this.hearts.length && this.hearts.every((h) => !h.alive)) || (ob === 'moths' && this.mothsT.length && this.mothsT.every((m) => m.state !== 'rest'));
      if (!this.demo && this.lost < 0 && ((met && this.holdT >= (ob === 'windows' ? Math.min(this.HOLD, 60) : this.HOLD)) || instant || (this.pendingWin > 0 && f >= this.pendingWin))) this.win();
      if (!this.demo && this.lost < 0 && this.TLIM > 0 && this.tStart >= 0 && f - this.tStart > this.TLIM && this.done < 0) { this.lost = f; this.press = null; }
    } else {
      this.bloomQ = this.bloomQ.filter((b) => { if (f < b.at) return true; if (this.st[b.k] === 0) this.explode(b.k, 0, 0); return false; });
    }
  }
  win() {
    const f = this.frame, P = this.P; this.done = f; this.pendingWin = -1; this.press = null;
    this.flares.push({ u: 0.5, v: 0.5, t0: f, kind: 'sun', big: true }); this.flares.push({ u: 0.5, v: 0.5, t0: f, kind: 'blast', big: true }); this.zv += 0.03;
    this.bloomQ = [];
    for (let k = 0; k < P.n; k++) if (this.st[k] === 0 && !P.stone[k]) this.bloomQ.push({ k: k, at: f + 12 + Math.round(Math.hypot(P.u[k] - 0.5, P.v[k] - 0.5) * 230 + Math.random() * 14) });
  }
  previewWin() {
    this.demo = null; this.newSheet();
    const P = this.P, f = this.frame;
    for (let q = 0; q < 7; q++) { const cu = 0.15 + Math.random() * 0.7, cv = 0.15 + Math.random() * 0.7, rad = 0.1 + Math.random() * 0.1; for (let k = 0; k < P.n; k++) if (this.st[k] === 0 && !P.stone[k] && Math.hypot(P.u[k] - cu, P.v[k] - cv) < rad) { this.st[k] = 2; this.tx[k] = f - 30; this.dead++; } }
    this.taps = 9; this.pendingWin = f + 50;
  }
  hrgb(h, s, l) {
    const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), fn = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return Math.round(fn(0) * 255) + ',' + Math.round(fn(8) * 255) + ',' + Math.round(fn(4) * 255);
  }
  paper(px) {
    if (this.paperPx === px) return this.paperC;
    const c = document.createElement('canvas'); c.width = px; c.height = px;
    const g = c.getContext('2d');
    g.fillStyle = '#29232e'; g.fillRect(0, 0, px, px);
    const img = g.getImageData(0, 0, px, px), d = img.data;
    let seed = 11;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < d.length; i += 4) { const nz = (rnd() - 0.5) * 9; d[i] += nz; d[i + 1] += nz; d[i + 2] += nz; }
    g.putImageData(img, 0, 0);
    g.lineWidth = Math.max(0.5, px / 1400);
    for (let k = 0; k < px * 0.9; k++) {
      const x = rnd() * px, y = rnd() * px, an = rnd() * Math.PI, len = px * (0.004 + rnd() * 0.014);
      g.strokeStyle = rnd() < 0.5 ? 'rgba(0,0,0,0.16)' : 'rgba(235,220,230,0.045)';
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(an) * len, y + Math.sin(an) * len); g.stroke();
    }
    const vg = g.createRadialGradient(px / 2, px / 2, px * 0.3, px / 2, px / 2, px * 0.75);
    vg.addColorStop(0, 'rgba(10,6,12,0)'); vg.addColorStop(1, 'rgba(10,6,12,0.45)');
    g.fillStyle = vg; g.fillRect(0, 0, px, px);
    this.paperC = c; this.paperPx = px; return c;
  }
  dot(g, x, y, r, col) { g.fillStyle = col; g.beginPath(); g.arc(x, y, r > 0.3 ? r : 0.3, 0, 6.2832); g.fill(); }
  // soft coloured glow, drawn from a small cached picture per hue so hundreds of them stay cheap
  halo(g, x, y, r, hue, a) {
    const key = Math.round(hue / 6), C = this.halos || (this.halos = {}); let im = C[key];
    if (!im) { im = C[key] = document.createElement('canvas'); im.width = im.height = 48; const q = im.getContext('2d'), gr = q.createRadialGradient(24, 24, 0, 24, 24, 24), h = 'hsla(' + key * 6 + ',95%,62%,'; gr.addColorStop(0, h + '0.9)'); gr.addColorStop(0.4, h + '0.38)'); gr.addColorStop(1, h + '0)'); q.fillStyle = gr; q.fillRect(0, 0, 48, 48); }
    g.globalAlpha = a; g.drawImage(im, x - r, y - r, r * 2, r * 2); g.globalAlpha = 1;
  }
  cel(g, x, y, r, rgb, a) {
    if (r <= 0.5 || a <= 0.005) return;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, 'rgba(' + rgb + ',' + Math.min(1, a * 0.7).toFixed(3) + ')'); gr.addColorStop(0.35, 'rgba(' + rgb + ',' + (a * 0.25).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(' + rgb + ',0)');
    g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  draw(g, W, dpr) {
    const P = this.P, n = P.n, f = this.frame, fx2 = (x) => x.toFixed(2), FS = this.fs || [], WL = (this.WLK === undefined ? 1 : this.WLK) * (this.FX.clean ? 0.35 : 1), wc = this.W_CREST * (0.45 + 0.55 * WL), st0 = (k) => this.st[k] !== 0;
    let tension = 0, pw = null;
    if (this.press) { pw = this.power(this.press); tension = Math.min(1, pw.len / this.MAXPULL + pw.hold * 0.3); }
    const firm = this.moveOn() ? this.WEIGHT : 0;
    if (this.ZSM) { const d = Math.min(3, this.dtF || 1), Zm = 0.09 * this.ZSM; this.zpun = (this.zpun || 0) + this.zv * 2.2; this.zv = 0; this.zpun *= Math.pow(0.975, d); const tg = 1 - 0.06 * (1 - 0.7 * firm) * tension + Zm * Math.tanh(this.zpun / Zm), w = 0.16; for (let i = 0; i < d; i++) { this.zvel = (this.zvel || 0) + (w * w * (tg - this.zoom) - 2 * w * (this.zvel || 0)); this.zoom += this.zvel; } }
    else { this.zv += (1 - 0.06 * (1 - 0.7 * firm) * tension - this.zoom) * 0.09; this.zv *= 0.8; this.zoom += this.zv; }
    this.energy = Math.max(tension * 0.5, this.energy * 0.965);
    let sx = 1, sy = 1, sang = 0;
    if (this.sq) { const dt = f - this.sq.t0, k = this.sq.amt * Math.exp(-dt / 11) * Math.cos(dt * 0.55); if (dt > 70) this.sq = null; else if (this.sq.ring) { sx = 1 + k; sy = 1 + k; } else { sang = this.sq.ang; sx = 1 - k; sy = 1 + k * 0.8; } }
    g.fillStyle = '#140f17'; g.fillRect(0, 0, W, W);
    g.save();
    g.translate(W / 2, W / 2); g.rotate(sang); g.scale(this.zoom * sx, this.zoom * sy); g.rotate(-sang); g.translate(-W / 2, -W / 2);
    g.drawImage(this.paper(Math.round(W * dpr)), -W * 0.08, -W * 0.08, W * 1.16, W * 1.16); // oversized so zooming out never shows its edge
    g.globalCompositeOperation = 'lighter';
    FS.forEach((A) => {
      if (A.r <= 0.005 || (this.FX && !this.FX.wave && !this.FX.clean)) return;
      const wk = this.INF.jam && A.fr.hard ? this.root(A.fr).pow : undefined, wf = wk === undefined ? 1 : 0.3 + 0.7 * wk, al = (this.FX.clean ? Math.min(0.45, A.s * 0.5) : Math.min(0.22, A.s * 0.35)) * wf * (this.WLK === undefined ? 1 : this.WLK);
      g.lineWidth = (this.FX.clean ? 0.8 : (A.fr.shock ? 3 : (A.fr.hot ? 2.2 : 1))) * (0.5 + 0.5 * wf);
      g.strokeStyle = A.fr.shock ? 'rgba(255,210,120,' + fx2(al * 2) + ')' : (A.fr.hot ? 'rgba(255,246,222,' + fx2(Math.min(0.9, al * 3.5)) + ')' : 'rgba(225,205,235,' + fx2(al) + ')');
      g.beginPath();
      if (A.fr.refl) {
        const sp0 = A.fr.span || 0.55, a0 = A.fr.dir !== undefined ? A.fr.dir - sp0 : 0, a1 = A.fr.dir !== undefined ? A.fr.dir + sp0 : 6.2832, N = 160; let pen = false;
        for (let q = 0; q <= N; q++) { const an = a0 + (a1 - a0) * q / N, x = A.fr.u + Math.cos(an) * A.r, y = A.fr.v + Math.sin(an) * A.r; if (this.inSpan(A.fr, x, y)) { if (pen) g.lineTo(x * W, y * W); else g.moveTo(x * W, y * W); pen = true; } else pen = false; }
      } else if (A.fr.dir !== undefined) g.arc(A.fr.u * W, A.fr.v * W, A.r * W, A.fr.dir - (A.fr.span || 0.55), A.fr.dir + (A.fr.span || 0.55)); else g.arc(A.fr.u * W, A.fr.v * W, A.r * W, 0, 6.2832);
      g.stroke();
      if (!this.FX.clean && this.aid.ghost && A.fr.hard && !A.fr.refl && A.s > 0.08) { const r2 = (A.r + A.fr.spd * 60) * W, sp = A.fr.span || 0.55; g.setLineDash([2, 6]); g.lineWidth = 1.2; g.strokeStyle = 'rgba(255,236,200,' + fx2(Math.min(0.45, A.s * 0.8)) + ')'; g.beginPath(); if (A.fr.dir !== undefined) g.arc(A.fr.u * W, A.fr.v * W, r2, A.fr.dir - sp, A.fr.dir + sp); else g.arc(A.fr.u * W, A.fr.v * W, r2, 0, 6.2832); g.stroke(); g.setLineDash([]); }
    });
    let L = null;
    if (this.press) { const p = this.press, loose = 1 + (1 - p.intact) * 0.8; L = { u: p.ax, v: p.ay, ox: (p.px - p.ax) * 0.6 * loose, oy: (p.py - p.ay) * 0.6 * loose, s2: 2 * Math.pow(0.08 + 0.12 * Math.min(1, pw.len / this.MAXPULL), 2) }; }
    else if (this.snap) { const dt = f - this.snap.t0; if (dt > 150) this.snap = null; else { const k = Math.exp(-dt / 25) * Math.cos(dt * 0.14), ln = Math.hypot(this.snap.dx, this.snap.dy); L = { u: this.snap.ax, v: this.snap.ay, ox: this.snap.dx * 0.6 * k, oy: this.snap.dy * 0.6 * k, s2: 2 * Math.pow(0.08 + 0.12 * Math.min(1, ln / this.MAXPULL), 2) }; } }
    if (L && firm) { const q = 1 - firm; L.ox *= q; L.oy *= q; if (!q) L = null; }
    this.drawLight(g, W, dpr, L);
    this.drawBody(g, W);
    if (this.obsOn.pool) this.pools.forEach((pl) => { const x = pl.u * W, y = pl.v * W, r = pl.r * W, gr = g.createRadialGradient(x, y, r * 0.2, x, y, r * 1.08); gr.addColorStop(0, 'rgba(14,30,46,0.6)'); gr.addColorStop(0.85, 'rgba(18,40,60,0.45)'); gr.addColorStop(1, 'rgba(18,40,60,0)'); g.globalCompositeOperation = 'source-over'; g.fillStyle = gr; g.beginPath(); g.arc(x, y, r * 1.08, 0, 6.2832); g.fill(); g.strokeStyle = 'rgba(120,180,230,' + fx2(0.18 + 0.08 * Math.sin(f * 0.04)) + ')'; g.lineWidth = 1; g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.stroke(); });
    if (this.aid.heat) { g.globalCompositeOperation = 'lighter'; for (let k = 0; k < n; k++) { const pk = this.pr[k]; if (pk < 0.1 || st0(k)) continue; const r = W * 0.024; g.globalAlpha = Math.min(0.5, 0.32 * pk); g.drawImage(this.hspr, P.u[k] * W - r, P.v[k] * W - r, r * 2, r * 2); } g.globalAlpha = 1; }
    if (!this.FX.clean && this.aid.trail && this.trailP) { g.globalCompositeOperation = 'lighter'; this.trailP.forEach((q) => { const p = (f - q.t) / 70; if (p < 1) this.dot(g, q.u * W, q.v * W, 1.3, 'rgba(255,232,200,' + fx2(0.4 * (1 - p) * Math.min(1, q.s * 2)) + ')'); }); }
    g.globalCompositeOperation = 'lighter';
    const EN = this.energy, ms = this.moths, hurt = this.inf && (this.INF.hurt || this.jelly()) && !this.reduced, die = this.dieT && this.FX && this.FX.die;
    g.lineCap = 'round';
    const calm = this.moveOn() ? 1 - 0.7 * this.WEIGHT : 1, still = this.moveOn() ? 1 - this.WEIGHT : 1;
    const cm = 0.03 + Math.max(0, 1 / Math.max(0.5, this.zoom) - 1) * 0.5, cu0 = this.CULL ? this.X0 - cm : -9, cu1 = this.CULL ? this.X1 + cm : 9, cv0 = this.CULL ? this.Y0 - cm : -9, cv1 = this.CULL ? this.Y1 + cm : 9;
    const BQ = this.BATCH ? new Map() : null, dot0 = this.dot; if (BQ) this.dot = (g2, x, y, r, col) => { let q = BQ.get(col); if (!q) BQ.set(col, (q = [])); q.push(x, y, r > 0.3 ? r : 0.3); }; // batch: one fill per colour (dots add up under 'lighter', so order does not matter)
    try {
    for (let k = 0; k < n; k++) {
      const u0 = P.u[k], v0 = P.v[k], st = this.st[k];
      if (u0 < cu0 || u0 > cu1 || v0 < cv0 || v0 > cv1) continue;
      let h = 0, ox = 0, oy = 0;
      for (let q = 0; q < FS.length; q++) {
        const A = FS[q], dx = u0 - A.fr.u, dy = v0 - A.fr.v, d = Math.sqrt(dx * dx + dy * dy) + 1e-6, x = (d - A.r) / wc;
        if (x > 3 || x < -3) continue;
        if (A.fr.dir !== undefined) { let an = Math.atan2(dy, dx) - A.fr.dir; an = Math.atan2(Math.sin(an), Math.cos(an)); if (Math.abs(an) > (A.fr.span || 0.55) + 0.05) continue; }
        if (A.fr.refl && !this.inSpan(A.fr, u0, v0)) continue;
        if (A.fr.block && this.blocked(A.fr, u0, v0)) continue;
        const gg = Math.exp(-x * x), s = Math.min(1.2, A.s) * (A.fr.att ? this.soaked(A.fr, dx, dy) : 1);
        h += s * gg * WL; const push = -x * gg * s * 0.008 * calm * WL; ox += dx / d * push; oy += dy / d * push;
      }
      const ah = Math.tanh(h * 2.2) * 0.5;
      let x = u0 + ox, y = v0 + oy;
      if (L) { const dx = u0 - L.u, dy = v0 - L.v, w = Math.exp(-(dx * dx + dy * dy) / L.s2); x += L.ox * w; y += L.oy * w; }
      if (hurt && this.inf[k]) { x += this.hx[k]; y += this.hy[k]; }
      const X = x * W, Y = y * W;
      const dt0 = die ? f - this.dieT[k] : 99;
      if (dt0 < 20 && st !== 0) { const pk = dt0 < 3 ? 1 : 1 - (dt0 - 3) / 17, rr = W * 0.005 * this.dsc * P.sz[k] * (1 + 2.2 * pk); this.dot(g, X, Y, rr * 1.8, 'rgba(20,90,255,' + fx2(0.5 * pk) + ')'); this.dot(g, X, Y, rr, 'rgba(70,170,255,' + fx2(0.9 * pk) + ')'); this.dot(g, X, Y, rr * 0.45, 'rgba(235,250,255,' + fx2(pk) + ')'); continue; }
      if (die && st === 1 && this.dieT[k] === this.tx[k]) continue;
      if (st === 1 && this.FX && !this.FX.burn) { const dt = f - this.tx[k], pk = Math.max(0, 1 - dt / 18); if (pk > 0) this.dot(g, X, Y, W * 0.004 * this.dsc * P.sz[k], 'rgba(222,208,206,' + fx2(0.5 * pk) + ')'); continue; }
      if (st === 1) {
        const dt = f - this.tx[k], ht = this.ce[k], sk = this.sk[k], pk = dt < 4 ? dt / 4 : Math.max(0, 1 - (dt - 4) / (18 + 14 * ht + 16 * sk)), rr = W * 0.005 * this.dsc * P.sz[k] * (1 + (3 + 3 * ht + 6 * sk) * pk);
        this.dot(g, X, Y, rr * 1.9, 'rgba(255,60,150,' + fx2(0.35 * pk) + ')');
        this.dot(g, X, Y, rr * 1.25, 'rgba(255,170,40,' + fx2(0.75 * pk) + ')');
        this.dot(g, X, Y, rr * 0.6, 'rgba(255,250,235,' + fx2(0.4 + 0.6 * pk) + ')');
        continue;
      }
      if (st === 2) {
        const back = Math.max(0, (f - this.tx[k] - this.RESPAWN * 0.6) / (this.RESPAWN * 0.4));
        if (back > 0) this.dot(g, X, Y, W * 0.0016 * this.dsc * P.sz[k], 'rgba(222,208,206,' + fx2(0.25 * back) + ')');
        continue;
      }
      if (P.stone[k] || this.isT[k]) continue;
      const hp = this.hp[k], wl = this.fz && this.live(k), frz = this.fz && (wl || this.inf[k] && this.frozen(k)), fl = this.flash[k] * (frz ? 0.3 : 1), prm = frz ? 0.16 + 0.84 * this.ripe(k) : this.pr[k], primed = prm > 0.03; // frozen plant wears the old charge colours: violet, pink, orange, gold
      let r = W * 0.0048 * this.dsc * P.sz[k] * (0.35 + 0.65 * hp) * (1 + ah * 0.9);
      const pls = this.mods && this.mods.pulse ? this.sync[k] * (0.5 + 0.5 * Math.sin(this.ph[k])) : 0;
      if (pls) r *= 1 + 0.45 * pls;
      let ink = Math.min(1, (0.3 + ah) * (1 + 0.4 * EN) * (0.55 + 0.45 * hp) + fl * 0.5);
      const t = 1 - hp;
      let cr = 222 + 33 * t, cg = 208 - 90 * t, cb = 206 - 130 * t;
      if (hp < 0.3) ink *= 0.75 + 0.25 * Math.sin(f * 0.35 + k);
      cr = Math.min(255, cr + fl * 30); cg = Math.min(255, cg + fl * 40); cb = Math.min(255, cb + fl * 40);
      if (pls) ink = Math.min(1, ink * (0.8 + 0.6 * pls));
      let col = 'rgba(' + Math.round(cr) + ',' + Math.round(cg) + ',' + Math.round(cb) + ',' + fx2(ink) + ')';
      if (this.mods && this.mods.ratio && this.wallRing[P.ring[k]] && this.align > 0.8) { const t2 = (this.align - 0.8) / 0.2; col = 'rgba(255,' + Math.round(208 + 30 * t2) + ',' + Math.round(140 + 40 * t2) + ',' + fx2(Math.min(1, ink + 0.6 * t2)) + ')'; }
      const showCh = !this.FX || this.FX.charge;
      if (showCh && prm > 0.15) { const c2 = Math.min(1, prm), hu = c2 < 0.33 ? 255 + c2 / 0.33 * 65 : (c2 < 0.66 ? 320 + (c2 - 0.33) / 0.33 * 60 : 20 + (c2 - 0.66) / 0.34 * 28); col = 'hsla(' + (hu % 360).toFixed(0) + ',' + (55 + 35 * c2).toFixed(0) + '%,' + (66 + 18 * c2).toFixed(0) + '%,' + fx2(Math.min(1, ink + 0.25 * c2)) + ')'; }
      if (this.imm && !this.inf[k] && this.imm[k] > f && prm <= 0.15) { const t = Math.min(1, (this.imm[k] - f) / Math.max(1, this.SCAR)); col = 'hsla(196,' + (18 + 42 * t).toFixed(0) + '%,' + (70 + 12 * t).toFixed(0) + '%,' + fx2(Math.min(1, ink * (1 + 0.35 * t))) + ')'; }
      if (this.wallT && this.wallT[k] > f && !this.inf[k]) { const t = Math.min(1, (this.wallT[k] - f) / 90); col = 'rgba(255,236,205,' + fx2(Math.min(1, 0.25 + 0.65 * t + ah)) + ')'; r = Math.max(r, W * 0.0042 * this.dsc) * (1 + 0.35 * t); }
      const wq = this.WLOOK && wl ? 0.3 + 0.7 * Math.min(1, this.ripe(k) / 0.5) : 1;
      if (frz) {
        const c2 = Math.min(1, prm), hu = c2 < 0.33 ? 255 + c2 / 0.33 * 65 : (c2 < 0.66 ? 320 + (c2 - 0.33) / 0.33 * 60 : 20 + (c2 - 0.66) / 0.34 * 28), late = (f - (wl ? this.wallB[k] : this.fz[k])) / this.frz() > Math.max(this.PEAK, 0.85);
        if (showCh) col = 'hsla(' + (hu % 360).toFixed(0) + ',' + (70 + 25 * c2).toFixed(0) + '%,' + (62 + 4 * c2).toFixed(0) + '%,' + fx2(Math.min(1, ink + 0.35 + 0.2 * c2) * wq) + ')'; else if (!wl) col = this.infCol(k, ink);
        r *= (1.1 + 0.2 * c2) * (late ? 0.85 + 0.15 * Math.sin(f * 0.6) : 1); // trembles just before it thaws
      }
      else if (this.inf && this.inf[k]) { col = this.infCol(k, ink); const cr0 = this.INF.frag && this.isCore(k) && !this.weak[k]; r *= cr0 ? 1.3 + still * 0.08 * Math.sin(f * 0.05 + k * 1.7) : 1.08 + still * 0.14 * Math.sin(f * 0.11 + k * 1.7); }
      let mt = 0, mh = 0;
      for (let q = 0; q < ms.length; q++) { const m = ms[q], dd = Math.hypot(u0 - m.u, v0 - m.v); if (dd < 0.09) { const w = 1 - dd / 0.09; if (w > mt) { mt = w; mh = m.kind === 'healer' ? 160 : this.KINDS[m.kind].hue; } } }
      if (mt > 0.02 && hp > 0.6) col = 'hsla(' + mh + ',' + (50 + 40 * mt).toFixed(0) + '%,' + (66 + 12 * mt).toFixed(0) + '%,' + fx2(Math.min(1, ink * (0.9 + 0.6 * mt))) + ')';
      const pu = P.pu[k] += (x - P.pu[k]) * 0.28, pv = P.pv[k] += (y - P.pv[k]) * 0.28;
      if (Math.abs(pu - x) + Math.abs(pv - y) > 0.0012) { g.strokeStyle = col.replace(/[\d.]+\)$/, fx2(ink * 0.22) + ')'); g.lineWidth = r * 1.1; g.beginPath(); g.moveTo(pu * W, pv * W); g.lineTo(X, Y); g.stroke(); }
      if (showCh && primed) { const c2 = Math.min(1, prm), hu = c2 < 0.33 ? 255 + c2 / 0.33 * 65 : (c2 < 0.66 ? 320 + (c2 - 0.33) / 0.33 * 60 : 20 + (c2 - 0.66) / 0.34 * 28); if (wq > 0.99 || !wl) this.halo(g, X, Y, r * (2.4 + 2.2 * c2), hu % 360, 0.25 + 0.5 * c2); }
      this.dot(g, X, Y, r, col);
      if (ah > 0.08 || fl > 0.1) this.dot(g, X - r * 0.32, Y - r * 0.32, r * 0.42, 'rgba(255,250,245,' + fx2(Math.min(0.9, ah * 1.4 + fl)) + ')');
      if (this.aid.ripe && this.pq[k] > 0.05) { const xr = (f - this.pt[k]) / this.lifeOf(k), pkk = Math.max(0.001, this.PEAK); if (xr < 1) { const fr2 = Math.min(1, xr / pkk), rr2 = Math.max(r * 1.7, W * 0.0045 * this.dsc); g.lineWidth = xr >= pkk ? 1.4 : 0.9; g.strokeStyle = xr >= pkk ? 'rgba(255,214,120,' + fx2(0.5 + 0.4 * this.pq[k]) + ')' : 'rgba(' + Math.round(200 + 55 * fr2) + ',' + Math.round(175 + 30 * fr2) + ',' + Math.round(255 - 135 * fr2) + ',' + fx2(0.25 + 0.45 * this.pq[k]) + ')'; g.beginPath(); g.arc(X, Y, rr2, -1.5708, -1.5708 + fr2 * 6.2832); g.stroke(); } }
      else if (this.pq[k] > 0.05 && prm < 0.2) { g.strokeStyle = 'rgba(200,175,255,' + fx2(0.1 + 0.25 * this.pq[k]) + ')'; g.lineWidth = 0.7; g.beginPath(); g.arc(X, Y, Math.max(r * 1.4, W * 0.0035), 0, 6.2832); g.stroke(); }
    }
    } finally { if (BQ) { this.dot = dot0; for (const [col, q] of BQ) { g.fillStyle = col; g.beginPath(); for (let i = 0; i < q.length; i += 3) { g.moveTo(q[i] + q[i + 2], q[i + 1]); g.arc(q[i], q[i + 1], q[i + 2], 0, 6.2832); } g.fill(); } } }
    g.globalCompositeOperation = 'lighter';
    if (!this.noDebris) this.parts.forEach((q) => { const p = (f - q.t0) / q.life; g.strokeStyle = 'rgba(' + q.c + ',' + fx2(0.9 * (1 - p)) + ')'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(q.x * W, q.y * W); g.lineTo((q.x - q.vx * 4) * W, (q.y - q.vy * 4) * W); g.stroke(); });
    if (this.condP && this.condP.length) {
      g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; const RR = this.RR || 34, CK = this.FX.clean ? 0.35 : 1, CW = this.FX.clean ? 0.8 : 2; // Clean look: the pulse is a thin faint thread
      if (P.lines) for (const c of this.condP) {
        const al = Math.min(0.9, c.s * 1.4), T = Math.min(0.05 / P.lines[c.ln].step, c.trav); if (c.u === undefined) continue;
        g.strokeStyle = 'rgba(' + (c.hard ? '255,214,150' : '205,180,255') + ',' + fx2(al * 0.7 * CK) + ')'; g.lineWidth = CW; g.beginPath(); g.moveTo(c.u * W, c.v * W);
        for (let b = 1; b <= T; b++) { const q = this.lineUV(c, b); if (!q) break; g.lineTo(q[0] * W, q[1] * W); } g.stroke();
        this.dot(g, c.u * W, c.v * W, 2.2 * (CW / 2 + 0.3), 'rgba(255,250,240,' + fx2(al * CK) + ')');
      }
      else for (const c of this.condP) { const rad = c.ring / RR * 0.72, wa = c.a + (this.ringRot ? this.ringRot[c.ring] || 0 : 0), tail = Math.min(0.5, 0.05 / Math.max(0.03, rad)), al = Math.min(0.9, c.s * 1.4), col = c.hard ? '255,214,150' : '205,180,255';
        g.strokeStyle = 'rgba(' + col + ',' + fx2(al * 0.7 * CK) + ')'; g.lineWidth = CW; g.beginPath(); if (c.dir > 0) g.arc(0.5 * W, 0.5 * W, rad * W, wa - tail, wa); else g.arc(0.5 * W, 0.5 * W, rad * W, wa, wa + tail); g.stroke();
        this.dot(g, c.u * W, c.v * W, 2.2 * (CW / 2 + 0.3), 'rgba(255,250,240,' + fx2(al * CK) + ')'); }
      g.globalCompositeOperation = 'source-over';
    }
    this.drawTargets(g, W, f);
    this.drawObstacles(g, W, f);
    this.drawInfection(g, W, f); if (this.bf) this.drawBfly(g, W); if (!this.FX.clean) { this.drawZaps(g, W); this.drawStrays(g, W); this.drawHits(g, W); this.drawCracks(g, W); this.drawMeet(g, W); } // Clean look: no extra lines, sparks or flashes this.drawArc(g, W); this.drawTouch(g, W);
    if (this.blightB) this.drawBlight(g, W, f);
    if (this.press && pw && pw.len > 0.02 && !this.demo && !this.moveOn()) {
      const p = this.press, amp = Math.min(2.6, pw.A), spd = this.CUV * this.sz * Math.min(2.6, 0.75 + 0.35 * amp * amp) * this.WS, nf = { u: p.ax, v: p.ay, dir: Math.atan2(-(p.py - p.ay), -(p.px - p.ax)), span: this.pshape(pw.len).span };
      let best = null;
      g.globalCompositeOperation = 'lighter';
      const nfF = { u: nf.u, v: nf.v, dir: nf.dir, span: nf.span, t0: f, amp: amp, spd: spd, hard: true, tauMul: 1 / this.WS }, news = [nfF].concat(this.makeReflections(nfF));
      news.forEach((Aq) => this.fronts.forEach((B) => {
        if (!B.hard || B.shock || (!Aq.refl && !B.refl)) return;
        for (let t = 6; t <= 240 / this.WS; t += 6 / Math.min(1, this.WS)) {
          const sa = this.strength(Aq, f + t), sb = this.strength(B, f + t), sv = Math.sqrt(Math.max(0, sa.s) * Math.max(0, sb.s));
          if (sv < 0.08) continue;
          const dx = B.u - Aq.u, dy = B.v - Aq.v, dd = Math.hypot(dx, dy), ra = sa.r, rb = sb.r;
          if (dd < 1e-4 || dd > ra + rb || dd < Math.abs(ra - rb)) continue;
          const a = (ra * ra - rb * rb + dd * dd) / (2 * dd), h = Math.sqrt(Math.max(0, ra * ra - a * a)), mx = Aq.u + a * dx / dd, my = Aq.v + a * dy / dd;
          [[mx - h * dy / dd, my + h * dx / dd], [mx + h * dy / dd, my - h * dx / dd]].forEach((q) => {
            if (q[0] < 0 || q[0] > 1 || q[1] < 0 || q[1] > 1 || !this.inSpan(Aq, q[0], q[1]) || !this.inSpan(B, q[0], q[1])) return;
            const r = W * 0.035; g.globalAlpha = Math.min(0.35, sv * 1.2); g.drawImage(this.lspr, q[0] * W - r, q[1] * W - r, r * 2, r * 2); g.globalAlpha = 1;
          });
        }
      }));
      this.fronts.forEach((B) => {
        if (!B.hard || B.refl || B.shock) return;
        for (let t = 4; t <= 200 / this.WS; t += 3 / Math.min(1, this.WS)) {
          const ra = spd * t, sA = amp * Math.exp(-t * this.WS / 240) / Math.sqrt(1 + ra * 3), sb = this.strength(B, f + t), rb = sb.r, sv = Math.sqrt(sA * Math.max(0, sb.s));
          if (sv < 0.12) continue;
          const dx = B.u - nf.u, dy = B.v - nf.v, dd = Math.hypot(dx, dy);
          if (dd < 1e-4 || dd > ra + rb || dd < Math.abs(ra - rb)) continue;
          const a = (ra * ra - rb * rb + dd * dd) / (2 * dd), h = Math.sqrt(Math.max(0, ra * ra - a * a)), mx = nf.u + a * dx / dd, my = nf.v + a * dy / dd;
          [[mx - h * dy / dd, my + h * dx / dd], [mx + h * dy / dd, my - h * dx / dd]].forEach((q) => {
            if (q[0] < 0 || q[0] > 1 || q[1] < 0 || q[1] > 1 || !this.inSpan(nf, q[0], q[1]) || !this.inSpan(B, q[0], q[1])) return;
            this.dot(g, q[0] * W, q[1] * W, 1.6, 'rgba(255,236,200,' + fx2(Math.min(0.8, sv * 1.4)) + ')');
            if (!best || sv > best.s) best = { u: q[0], v: q[1], s: sv };
          });
        }
      });
      if (best) { const x = best.u * W, y = best.v * W, r = 7; g.strokeStyle = 'rgba(255,236,200,0.85)'; g.lineWidth = 1.2; g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.moveTo(x - r - 4, y); g.lineTo(x - r + 2, y); g.moveTo(x + r - 2, y); g.lineTo(x + r + 4, y); g.moveTo(x, y - r - 4); g.lineTo(x, y - r + 2); g.moveTo(x, y + r - 2); g.lineTo(x, y + r + 4); g.stroke(); }
    }
    if (!this.noSparkGlow) this.sparks.forEach((s) => {
      if (!s.vis) return;
      const x = s.u * W, y = s.v * W;
      if (s.shock) { this.dot(g, x, y, 1.6, 'rgba(255,225,150,' + fx2(Math.min(0.9, s.s * 1.6)) + ')'); return; }
      const a = Math.min(1, s.s * 2.2);
      this.cel(g, x, y, W * (0.018 + s.s * 0.03), '255,200,120', a);
      this.dot(g, x, y, 1.2 + s.s * 2.5, 'rgba(255,250,240,' + fx2(0.5 + 0.5 * a) + ')');
    });
    ms.forEach((m) => {
      if (m.kind === 'healer') { const x = m.u * W, y = m.v * W, fade = Math.min(1, (f - m.born) / 40), flap = 0.6 + 0.4 * Math.abs(Math.sin(f * 0.18 + m.ph)); this.cel(g, x, y, W * 0.085, '120,235,200', 0.55 * fade); g.fillStyle = 'rgba(200,255,235,' + fx2(0.8 * fade) + ')'; g.beginPath(); g.ellipse(x - 5 * flap, y, 6.5 * flap, 4.2, -0.5, 0, 6.2832); g.fill(); g.beginPath(); g.ellipse(x + 5 * flap, y, 6.5 * flap, 4.2, 0.5, 0, 6.2832); g.fill(); this.dot(g, x, y, 2, 'rgba(240,255,250,' + fx2(0.95 * fade) + ')'); return; }
      const x = m.u * W, y = m.v * W, K = this.KINDS[m.kind], rgb = this.hrgb(K.hue, 0.8, 0.66), fade = Math.min(1, (f - m.born) / 40);
      const flap = 0.6 + 0.4 * Math.abs(Math.sin(f * 0.22 + m.px));
      this.cel(g, x, y, W * 0.07, rgb, 0.9 * fade);
      g.fillStyle = 'hsla(' + K.hue + ',80%,80%,' + fx2(0.85 * fade) + ')';
      g.beginPath(); g.ellipse(x - 5 * flap, y, 6.5 * flap, 4.2, -0.5, 0, 6.2832); g.fill();
      g.beginPath(); g.ellipse(x + 5 * flap, y, 6.5 * flap, 4.2, 0.5, 0, 6.2832); g.fill();
      this.dot(g, x, y, 2, 'rgba(255,248,240,' + fx2(0.95 * fade) + ')');
    });
    this.emitters.forEach((em) => this.cel(g, em.u * W, em.v * W, W * 0.04, '200,160,255', 0.9));
    this.flares = this.flares.filter((fl) => f - fl.t0 < 70);
    this.flares.forEach((fl) => {
      const p = (f - fl.t0) / 70, x = fl.u * W, y = fl.v * W, big = fl.big ? 1 : 0.45, R = W * 0.2 * big * Math.pow(p, 0.55);
      if (fl.kind === 'launch') { this.cel(g, x, y, W * 0.06 * (1 - p), '255,200,150', 0.6 * (1 - p)); return; }
      if (fl.kind === 'sun') { this.cel(g, x, y, W * 1.1 * Math.min(1, p * 3), '255,190,120', 0.9 * (1 - p)); return; }
      const core = fl.kind === 'pink' ? '255,140,210' : (fl.kind === 'moth' ? this.hrgb(fl.hue, 0.85, 0.66) : (fl.kind === 'tap' ? '200,185,240' : '255,175,60'));
      if (fl.kind === 'tap') { if (p < 0.5) for (let q = 0; q <= (fl.beat || 0); q++) { g.lineWidth = 1.2; g.strokeStyle = 'rgba(220,205,250,' + fx2(0.7 * (1 - p * 2) * (fl.pow === undefined ? 1 : 0.3 + 0.7 * fl.pow)) + ')'; g.beginPath(); g.arc(x, y, W * (0.03 * (0.4 + p * 2) + 0.009 * q), 0, 6.2832); g.stroke(); } return; }
      this.cel(g, x, y, W * 0.13 * big * (1 - p * 0.4), core, 1 - p);
      if (p < 0.25) this.dot(g, x, y, W * 0.018 * big * (1 - p * 4), 'rgba(255,252,240,' + fx2(1 - p * 4) + ')');
    });
    this.collapses = this.collapses.filter((cl) => f - cl.t0 < 18);
    this.collapses.forEach((cl) => {
      const p = (f - cl.t0) / 18, e2 = p * p, cx = (cl.u + (cl.tu - cl.u) * e2) * W, cy = (cl.v + (cl.tv - cl.v) * e2) * W, rr = cl.r * (1 - e2) * W;
      g.strokeStyle = 'rgba(255,150,215,' + (0.85 * (1 - p)).toFixed(2) + ')'; g.lineWidth = 2;
      g.beginPath();
      if (cl.dir !== undefined) g.arc(cx, cy, Math.max(0.5, rr), cl.dir - 0.55, cl.dir + 0.55); else g.arc(cx, cy, Math.max(0.5, rr), 0, 6.2832);
      g.stroke();
    });
    if (this.press) {
      const p = this.press;
      if (p.grab) this.cel(g, p.ax * W, p.ay * W, W * 0.07, '255,140,210', 0.8);
      if (this.moveOn()) { this.drawPullGlow(g, W, p, pw); this.drawJam(g, W, p, pw); }
      else {
      if (pw.len > 0.01) { g.strokeStyle = 'rgba(255,214,170,' + fx2(0.25 + 0.5 * pw.pow) + ')'; g.lineWidth = 0.75 + pw.pow * 1.4; g.beginPath(); g.moveTo(p.ax * W, p.ay * W); g.lineTo(p.px * W, p.py * W); g.stroke(); }
      const rad = (0.02 + 0.03 * pw.A) * W;
      g.setLineDash([2, 4]); g.strokeStyle = 'rgba(255,200,150,' + fx2(0.35 + 0.4 * pw.pow) + ')'; g.lineWidth = 1;
      g.beginPath(); g.arc(p.ax * W, p.ay * W, rad, 0, 6.2832); g.stroke(); g.setLineDash([]);
      }
    }
    g.globalCompositeOperation = 'source-over';
    if (this.demo && this.demo.ghost.vis) {
      const gh = this.demo.ghost, x = gh.u * W, y = gh.v * W;
      g.fillStyle = gh.down ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.1)'; g.beginPath(); g.arc(x, y, gh.down ? 13 : 16, 0, 6.2832); g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, gh.down ? 13 : 16, 0, 6.2832); g.stroke();
    }
    g.restore();
    if (this.noHud) return;
    const bx = 12, by = 12, bw = Math.min(180, W * 0.4), bh = 6;
    g.font = '500 12px Inter, system-ui, sans-serif'; g.textBaseline = 'top'; g.textAlign = 'left';
    if (!this.demo) {
      if (this.obj === 'infection') {
        const cov = this.infN / Math.max(1, this.onN), L = this.LOSE;
        g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(bx, by, bw, bh);
        g.fillStyle = 'rgba(120,255,150,0.9)'; g.fillRect(bx, by, bw * Math.min(1, cov / L), bh);
        g.fillStyle = 'rgba(236,222,230,0.85)'; g.fillText('Blob ' + Math.round(100 * cov) + '% · burn it all to win · lose at ' + Math.round(100 * L) + '%', bx, by + 12);
      } else {
      g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(bx, by, bw, bh);
      const ob = this.obj || 'clear', hd = this.hearts.filter((h) => !h.alive).length, wo = this.wins.filter((w) => w.open >= 0.4).length, mf = this.mothsT.filter((m) => m.state === 'free').length, ml = this.mothsT.filter((m) => m.state === 'dead').length;
      const BB = this.blightB, prog = ob === 'blight' && BB ? (BB.alive ? (BB.exposed ? 0.7 + 0.3 * (1 - BB.core) : 0.7 * (1 - BB.r.reduce((a, b) => a + b, 0) / BB.baseMass) / 0.7) : 1) : ob === 'hearts' ? hd / Math.max(1, this.hearts.length) : ob === 'windows' ? wo / Math.max(1, this.wins.length) : ob === 'moths' ? (mf + ml) / Math.max(1, this.mothsT.length) : this.cleared / this.GOAL;
      g.fillStyle = ob === 'hearts' || ob === 'blight' ? 'rgba(130,255,180,0.9)' : 'rgba(255,175,60,0.95)'; g.fillRect(bx, by, bw * Math.min(1, prog), bh);
      if (this.holdT > 0 && this.HOLD > 0) { g.fillStyle = 'rgba(255,240,200,0.95)'; g.fillRect(bx, by + 8, bw * Math.min(1, this.holdT / this.HOLD), 3); }
      g.fillStyle = 'rgba(236,222,230,0.85)'; g.fillText((ob === 'blight' && BB ? (BB.alive ? (BB.exposed ? 'Eye exposed: blast it' : 'Blight ' + Math.round(100 * BB.r.reduce((a, b) => a + b, 0) / BB.baseMass) + '%') : 'Blight burned') : ob === 'hearts' ? 'Hearts ' + hd + ' of ' + this.hearts.length : ob === 'windows' ? 'Windows open ' + wo + ' of ' + this.wins.length : ob === 'moths' ? 'Moths freed ' + mf + (ml ? ' · lost ' + ml : '') : 'Gone ' + Math.round(this.cleared * 100) + '% of ' + Math.round(this.GOAL * 100) + '%') + (this.holdT > 0 && this.HOLD > 0 ? '  hold ' + Math.max(0, (this.HOLD - this.holdT) / 60).toFixed(1) + 's' : ''), bx, by + 14);
      }
      g.textAlign = 'right'; g.fillText('Taps ' + this.taps, W - 12, 10);
      if (this.RATE_N > 0) { const used = (this.acts || []).filter((t) => f - t < this.RATE_W).sort((a, b) => a - b), deny = f - this.denyT < 24, py = this.TLIM > 0 ? 46 : 30;
        for (let q = 0; q < this.RATE_N; q++) {
          const x = W - 16 - (this.RATE_N - 1 - q) * 13, ui = q - (this.RATE_N - used.length);
          g.lineWidth = 1.2; g.strokeStyle = deny ? 'rgba(170,240,200,0.9)' : 'rgba(236,222,230,0.5)';
          g.beginPath(); g.arc(x, py, 4, 0, 6.2832); g.stroke();
          if (ui < 0) { g.fillStyle = 'rgba(241,230,236,0.9)'; g.beginPath(); g.arc(x, py, 4, 0, 6.2832); g.fill(); }
          else { const fr = (f - used[ui]) / this.RATE_W; g.fillStyle = 'rgba(241,230,236,0.45)'; g.beginPath(); g.moveTo(x, py); g.arc(x, py, 4, -1.5708, -1.5708 + fr * 6.2832); g.closePath(); g.fill(); }
        } }
      if (this.TLIM > 0) { const left = this.tStart < 0 ? this.TLIM : Math.max(0, this.TLIM - (this.frame - this.tStart)), sec = Math.ceil(left / 60); g.fillStyle = left < 600 ? 'rgba(170,240,200,0.95)' : 'rgba(236,222,230,0.85)'; g.fillText(Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'), W - 12, 28); }
      if (this.echo > 0) { g.textAlign = 'left'; g.fillStyle = 'rgba(255,160,210,0.9)'; g.fillText('Echo ×' + this.echo, bx, by + 30); }
    } else { g.fillStyle = 'rgba(236,222,230,0.85)'; g.fillText('How to play · touch to take over', bx, by); }
    g.textAlign = 'center';
    if (this.demo && this.demo.cap) {
      g.font = '500 15px Inter, system-ui, sans-serif';
      const words = this.demo.cap.split(' '), lines = []; let line = '';
      words.forEach((w) => { const tst = line ? line + ' ' + w : w; if (g.measureText(tst).width > W - 60 && line) { lines.push(line); line = w; } else line = tst; });
      lines.push(line);
      const lh = 21, boxH = lines.length * lh + 18, y0 = W - boxH - 14;
      g.fillStyle = 'rgba(20,14,24,0.82)'; g.beginPath(); if (g.roundRect) g.roundRect(18, y0, W - 36, boxH, 10); else g.rect(18, y0, W - 36, boxH); g.fill();
      g.fillStyle = 'rgba(246,236,242,0.97)'; lines.forEach((l, i) => g.fillText(l, W / 2, y0 + 10 + i * lh));
    }
    if (!this.demo && this.done >= 0 && f - this.done > 80) {
      const a = Math.min(1, (f - this.done - 80) / 50), y0 = W * 0.42 + (1 - a) * 10;
      g.fillStyle = 'rgba(20,14,24,' + fx2(0.35 * a) + ')'; g.fillRect(0, y0 - 40, W, 128);
      g.font = '600 26px "Space Grotesk", sans-serif'; g.fillStyle = 'rgba(255,236,205,' + fx2(0.95 * a) + ')'; g.fillText(this.obj === 'infection' ? 'Cured' : this.obj === 'blight' ? '' : this.obj === 'moths' ? (this.mothsT.every((m) => m.state === 'free') ? 'Every moth flew' : 'Some moths flew') : 'Night broken', W / 2, y0);
      g.font = '600 22px "Space Grotesk", sans-serif'; g.fillText(this.obj === 'moths' ? '★'.repeat(this.mothsT.filter((m) => m.state === 'free').length) + '☆'.repeat(this.mothsT.filter((m) => m.state !== 'free').length) : (this.taps <= 12 ? '★★★' : (this.taps <= 20 ? '★★☆' : '★☆☆')), W / 2, y0 + 32);
      g.font = '500 13px Inter, sans-serif'; g.fillStyle = 'rgba(255,236,205,' + fx2(0.8 * a) + ')'; g.fillText(this.taps + ' taps' + (this.tStart >= 0 ? ' · ' + ((this.done - this.tStart) / 60).toFixed(1) + 's' : ''), W / 2, y0 + 58);
      if (f - this.done > 150) g.fillText('Tap for a new sheet', W / 2, y0 + 80);
    }
    if (!this.demo && this.lost >= 0) {
      const a = Math.min(1, (f - this.lost) / 40);
      g.fillStyle = 'rgba(20,14,24,' + fx2(0.5 * a) + ')'; g.fillRect(0, W * 0.42 - 40, W, 110);
      g.font = '600 26px "Space Grotesk", sans-serif'; g.fillStyle = 'rgba(170,240,200,' + fx2(0.95 * a) + ')'; g.fillText(this.obj === 'infection' ? 'Overwhelmed' : 'The night holds', W / 2, W * 0.42);
      g.font = '500 13px Inter, sans-serif'; g.fillStyle = 'rgba(236,222,230,' + fx2(0.85 * a) + ')'; g.fillText(this.obj === 'infection' ? 'Tap for a new sheet' : 'Best ' + Math.round(this.best * 100) + '% of ' + Math.round(this.GOAL * 100) + '% · tap for a new sheet', W / 2, W * 0.42 + 30);
    }
    g.textAlign = 'left';
  }
  moth(g, x, y, s, flap, col, a) {
    g.fillStyle = 'rgba(' + col + ',' + a.toFixed(2) + ')';
    g.beginPath(); g.ellipse(x - s * 0.75 * flap, y, s * flap, s * 0.62, -0.5, 0, 6.2832); g.fill();
    g.beginPath(); g.ellipse(x + s * 0.75 * flap, y, s * flap, s * 0.62, 0.5, 0, 6.2832); g.fill();
    g.fillStyle = 'rgba(255,250,240,' + Math.min(1, a + 0.1).toFixed(2) + ')'; g.beginPath(); g.ellipse(x, y, s * 0.22, s * 0.55, 0, 0, 6.2832); g.fill();
  }
  drawObstacles(g, W, f) {
    g.globalCompositeOperation = 'lighter';
    if (this.obsOn.mirror) this.mirrors.forEach((m) => { g.lineCap = 'round'; g.strokeStyle = 'rgba(170,220,255,0.18)'; g.lineWidth = 7; g.beginPath(); g.moveTo(m.ax * W, m.ay * W); g.lineTo(m.bx * W, m.by * W); g.stroke(); g.strokeStyle = 'rgba(225,240,255,0.85)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(m.ax * W, m.ay * W); g.lineTo(m.bx * W, m.by * W); g.stroke(); });
    if (this.beacon && this.obsOn.beacon) { const b = this.beacon, x = b.u * W, y = b.v * W, since = f - b.lastT, glow = Math.max(0, 1 - since / 30), prep = Math.max(0, 1 - (b.next - f) / 40), s2 = W * 0.012 * (1 + 0.4 * glow + 0.25 * prep);
      this.cel(g, x, y, s2 * 3.2, '200,170,255', 0.25 + 0.5 * glow + 0.2 * prep);
      g.fillStyle = 'rgba(235,220,255,0.9)'; g.beginPath(); g.moveTo(x, y - s2); g.lineTo(x + s2 * 0.6, y); g.lineTo(x, y + s2); g.lineTo(x - s2 * 0.6, y); g.closePath(); g.fill(); }
    g.globalCompositeOperation = 'source-over';
  }
  drawBlight(g, W, f) {
    const B = this.blightB, fx2 = (x) => x.toFixed(2);
    if (!B.alive) { const p = (f - B.deadT) / 90; if (p < 1) { g.globalCompositeOperation = 'lighter'; this.cel(g, B.x * W, B.y * W, W * 0.15 * (0.5 + p), '120,255,170', 0.5 * (1 - p)); g.globalCompositeOperation = 'source-over'; } return; }
    const n = B.n, pts = [];
    for (let i = 0; i < n; i++) { const a = i / n * 6.2832 + B.spin, rr = B.r[i] * (1 + 0.05 * Math.sin(f * 0.05 + i * 1.7) + 0.03 * Math.sin(f * 0.13 + i * 0.9)); pts.push([(B.x + Math.cos(a) * rr) * W, (B.y + Math.sin(a) * rr) * W]); }
    const path = () => { g.beginPath(); for (let i = 0; i <= n; i++) { const p0 = pts[i % n], p1 = pts[(i + 1) % n], mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2; if (i === 0) g.moveTo(mx, my); else g.quadraticCurveTo(p0[0], p0[1], mx, my); } g.closePath(); };
    const cx = B.x * W, cy = B.y * W, R0 = Math.max(...B.r) * W;
    g.globalCompositeOperation = 'source-over';
    const gr = g.createRadialGradient(cx, cy, 0, cx, cy, R0 * 1.1); gr.addColorStop(0, 'rgba(8,26,20,0.95)'); gr.addColorStop(0.7, 'rgba(12,40,30,0.9)'); gr.addColorStop(1, 'rgba(20,70,48,0.85)');
    path(); g.fillStyle = gr; g.fill();
    g.globalCompositeOperation = 'lighter';
    g.strokeStyle = 'rgba(90,255,160,0.10)'; g.lineWidth = 7; path(); g.stroke();
    const regrow = B.r.reduce((a, r, i) => a + Math.max(0, B.base[i] - r), 0) / B.baseMass;
    g.strokeStyle = 'rgba(130,255,180,' + fx2(0.45 + 0.35 * regrow * (0.5 + 0.5 * Math.sin(f * 0.12))) + ')'; g.lineWidth = 1.6; path(); g.stroke();
    for (let i = 0; i < n; i += 3) { const p = pts[i]; g.strokeStyle = 'rgba(110,230,160,0.12)'; g.lineWidth = 1; g.beginPath(); g.moveTo(cx, cy); g.quadraticCurveTo((cx + p[0]) / 2 + Math.sin(f * 0.02 + i) * 6, (cy + p[1]) / 2 + Math.cos(f * 0.02 + i) * 6, p[0], p[1]); g.stroke(); }
    for (let i = 0; i < n; i++) if (B.burn[i] > 0.05) { const p = pts[i], b = Math.min(1, B.burn[i]); this.cel(g, p[0], p[1], W * (0.012 + 0.02 * b), '255,140,50', 0.6 * b); if (Math.random() < b * 0.5) this.dot(g, p[0] + (Math.random() - 0.5) * 8, p[1] - Math.random() * 8, 1.2, 'rgba(255,220,160,0.9)'); }
    const ex = B.exposed, look = Math.hypot(B.vx, B.vy) > 1e-5 ? Math.atan2(B.vy, B.vx) : 0, eo = W * 0.012 * Math.min(1, Math.hypot(B.vx, B.vy) / 0.002), ewx = cx + Math.cos(look) * eo, ewy = cy + Math.sin(look) * eo, beat = Math.pow(Math.max(0, Math.sin(f * (ex ? 0.2 : 0.07))), 4);
    this.cel(g, ewx, ewy, W * (ex ? 0.035 : 0.018) * (1 + 0.3 * beat), ex ? '170,255,200' : '110,255,170', ex ? 0.9 : 0.55);
    this.dot(g, ewx, ewy, W * (ex ? 0.007 : 0.004), 'rgba(220,255,235,0.95)');
    if (ex) { g.strokeStyle = 'rgba(190,255,210,0.8)'; g.lineWidth = 1.4; g.beginPath(); g.arc(ewx, ewy, W * 0.022, -1.5708, -1.5708 + Math.max(0, B.core) * 6.2832); g.stroke(); }
    if (ex) { g.setLineDash([3, 5]); g.strokeStyle = 'rgba(190,255,210,' + fx2(0.35 + 0.25 * beat) + ')'; g.lineWidth = 1; g.beginPath(); g.arc(cx, cy, W * 0.045, 0, 6.2832); g.stroke(); g.setLineDash([]); }
    g.globalCompositeOperation = 'source-over';
  }
  drawTargets(g, W, f) {
    const P = this.P;
    g.globalCompositeOperation = 'lighter';
    this.hearts.forEach((h) => {
      const x = P.u[h.k] * W, y = P.v[h.k] * W;
      if (h.alive) {
        const beat = Math.pow(Math.max(0, Math.sin(f * 0.09)), 6), hit = h.hitT && f - h.hitT < 12 ? 1 - (f - h.hitT) / 12 : 0, r = W * (0.032 + 0.008 * beat);
        g.globalAlpha = 0.55 + 0.35 * beat; g.drawImage(this.gspr, x - r, y - r, r * 2, r * 2); g.globalAlpha = 1;
        const hc = Math.min(1, this.pr[h.k]); this.dot(g, x, y, W * 0.006 * (1 + 0.3 * beat + 0.6 * hc), hc > 0.3 ? 'rgba(255,' + Math.round(225 - 60 * hc) + ',' + Math.round(200 - 120 * hc) + ',0.95)' : 'rgba(210,255,225,0.95)');
        g.lineWidth = 1.6; g.strokeStyle = 'rgba(150,255,190,' + (0.45 + 0.5 * hit).toFixed(2) + ')'; g.beginPath(); g.arc(x, y, W * 0.018, -1.5708, -1.5708 + Math.max(0, h.hp) * 6.2832); g.stroke();
      } else if (f - h.deadT < 120) { const p = (f - h.deadT) / 120; g.lineWidth = 1; g.strokeStyle = 'rgba(150,255,190,' + (0.5 * (1 - p)).toFixed(2) + ')'; g.beginPath(); g.arc(x, y, W * (0.02 + 0.06 * p), 0, 6.2832); g.stroke(); }
    });
    this.wins.forEach((w) => {
      const x = w.u * W, y = w.v * W, r = w.r * W, op = Math.min(1, w.open / 0.4), on = w.open >= 0.4;
      if (on) { g.globalAlpha = 0.18; g.drawImage(this.lspr, x - r * 1.4, y - r * 1.4, r * 2.8, r * 2.8); g.globalAlpha = 1; }
      g.setLineDash([3, 5]); g.lineWidth = 1; g.strokeStyle = 'rgba(255,214,150,0.35)'; g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.stroke(); g.setLineDash([]);
      g.lineWidth = on ? 2 : 1.4; g.strokeStyle = on ? 'rgba(255,226,170,0.95)' : 'rgba(255,214,150,0.75)'; g.beginPath(); g.arc(x, y, r, -1.5708, -1.5708 + op * 6.2832); g.stroke();
    });
    g.globalCompositeOperation = 'source-over';
    this.mothsT.forEach((m) => {
      const tr = Math.min(1, m.singe);
      if (m.state === 'rest') {
        const x = m.x * W, y = m.y * W, flap = 0.62 + 0.38 * Math.sin(f * (0.06 + 0.3 * tr) + m.ph), sz = W * 0.012, hit = Math.max(0, 1 - (f - m.hitT) / 10);
        if (tr > 0.02) { g.globalCompositeOperation = 'lighter'; this.cel(g, x, y, sz * (2.2 + 2 * tr), '255,130,50', 0.25 + 0.45 * tr); g.globalCompositeOperation = 'source-over'; }
        this.moth(g, x, y, sz * 1.08, flap, Math.round(60 + 60 * (1 - tr)) + ',' + Math.round(40 + 40 * (1 - tr)) + ',' + Math.round(40 + 30 * (1 - tr)), 0.5 * tr);
        this.moth(g, x, y, sz * (1 - 0.18 * tr), flap, Math.round(236 + 19 * tr) + ',' + Math.round(228 - 100 * tr) + ',' + Math.round(205 - 150 * tr), 0.95);
        if (hit > 0) { g.globalCompositeOperation = 'lighter'; this.cel(g, x, y, sz * 3, '255,240,210', 0.8 * hit); g.globalCompositeOperation = 'source-over'; }
      } else if (m.state === 'free' && f - m.t < 120) {
        const p = (f - m.t) / 120, th = p * 9 + m.ph, x = (m.u0 + Math.cos(th) * 0.03 * p) * W, y = (m.v0 - p * 0.4 + Math.sin(th) * 0.015 * p) * W;
        this.moth(g, x, y, W * 0.012 * (1 + p * 0.3), 0.5 + 0.5 * Math.abs(Math.sin(f * 0.35)), '255,238,205', 0.95 * (1 - p));
      } else if (m.state === 'dead' && f - m.t < 90) {
        const p = (f - m.t) / 90; g.save(); g.translate(m.x * W, m.y * W); g.rotate(Math.sin((f - m.t) * 0.3) * 0.9 * (1 - p) + p * 2.2);
        this.moth(g, 0, 0, W * 0.012 * (1 - p * 0.5), 0.35 + 0.15 * Math.sin((f - m.t) * 0.9), Math.round(90 - 50 * p) + ',' + Math.round(70 - 40 * p) + ',' + Math.round(60 - 30 * p), 0.85 * (1 - p)); g.restore();
      }
      if (m.fl.length) {
        g.globalCompositeOperation = 'lighter';
        m.fl.forEach((q) => { const a = f - q.t0, p = a / q.life, x = (m.x + q.ox + q.vx * a) * W, y = (m.y + q.oy - 0.0014 * a) * W + Math.sin(a * 0.6 + q.ox * 300) * 1.2, r = W * 0.007 * q.s * (1 - p * 0.7);
          this.cel(g, x, y, r * 2.4, '255,' + Math.round(150 - 90 * p) + ',' + Math.round(50 - 40 * p), 0.55 * (1 - p)); this.dot(g, x, y, r * 0.55 * (1 - p), 'rgba(255,' + Math.round(244 - 60 * p) + ',' + Math.round(200 - 140 * p) + ',' + (0.9 * (1 - p)).toFixed(2) + ')'); });
        g.globalCompositeOperation = 'source-over';
      }
    });
  }
  drawPanel() {
    const el = this.pv; if (!el || !this.slDirty) return;
    const w = el.clientWidth; if (!w) return;
    const RH = 48, dpr = Math.min(2, window.devicePixelRatio || 1), H = Math.ceil(this.SL.length / 2) * RH, cw = w / 2;
    if (el.width !== Math.round(w * dpr) || el.height !== Math.round(H * dpr)) { el.width = Math.round(w * dpr); el.height = Math.round(H * dpr); }
    const g = el.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, H);
    const foc = document.activeElement === el;
    this.SL.forEach((S, i) => {
      const y = Math.floor(i / 2) * RH, c0 = (i % 2) * cw, v = S.get(), t = (v - S.min) / (S.max - S.min), x0 = c0 + 12, x1 = c0 + cw - 12, kx = x0 + t * (x1 - x0), ty = y + 33;
      g.font = '500 12px Inter, system-ui, sans-serif'; g.textBaseline = 'middle';
      g.textAlign = 'left'; g.fillStyle = '#c2b2bc'; g.fillText(S.label, x0, y + 12);
      g.textAlign = 'right'; g.fillStyle = '#f1e6ec'; g.font = '600 12px Inter, system-ui, sans-serif'; g.fillText(S.fmt(+v.toFixed(2)), x1, y + 12);
      g.lineCap = 'round'; g.lineWidth = 3; g.strokeStyle = '#3e3340'; g.beginPath(); g.moveTo(x0, ty); g.lineTo(x1, ty); g.stroke();
      g.strokeStyle = '#e8a06a'; g.beginPath(); g.moveTo(x0, ty); g.lineTo(kx, ty); g.stroke();
      g.fillStyle = '#f1e6ec'; g.beginPath(); g.arc(kx, ty, this.slAct === i ? 9 : 7.5, 0, 6.2832); g.fill();
      if (foc && this.slFocus === i) { g.strokeStyle = '#f1e6ec'; g.lineWidth = 2; g.beginPath(); g.arc(kx, ty, 12, 0, 6.2832); g.stroke(); }
    });
    this.slDirty = false;
  }
  loop() {
    this.raf = requestAnimationFrame(() => this.loop());
    const now = performance.now(); let dt = this.lastT ? Math.min(100, now - this.lastT) : 16.67; this.lastT = now; if (this.DTSNAP && Math.abs(dt - 16.67) < 2.5) dt = 16.67; else if (this.DTSNAP && Math.abs(dt - 8.33) < 1.5) dt = 8.33;
    const p = this.press, slow = this.INF && this.INF.slow && p && Math.hypot(p.px - p.ax, p.py - p.ay) > 0.02; // time slows while a pull is held
    this.rate = (this.rate || 1) + ((slow ? this.SLOWT : 1) - (this.rate || 1)) * 0.25; if (!slow && this.rate > 0.98) this.rate = 1;
    if (this.paused) return; // the settings menu is open
    this.acc = (this.acc || 0) + dt * this.rate; let steps = 0;
    while (this.acc >= 16.67 && steps < (this.MAXSTEP || 3)) { if (this.stopT > 0) this.stopT--; else { this.frame++; this.update(); } this.acc -= 16.67; steps++; }
    if (steps === (this.MAXSTEP || 3)) this.acc = Math.min(this.acc, 16.67);
    this.dtF = Math.max(1, steps);
    if (!steps && this.rate === 1) return;
    const el = this.cv; if (!el) return;
    const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
    // fills any screen: the field's long side maps to the screen's long side, centred. Pixel count is capped for speed.
    const L = Math.max(w, h), dpr = Math.min(2, window.devicePixelRatio || 1, Math.sqrt(1.6e6 / (w * h))), pw = Math.round(w * dpr), ph = Math.round(h * dpr);
    if (el.width !== pw || el.height !== ph) { el.width = pw; el.height = ph; }
    const g = el.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, (w - L) / 2 * dpr, (h - L) / 2 * dpr);
    this.draw(g, L, dpr);
    if (el.style) { const sat = this.SAT ? 1 + this.SAT * Math.min(1, this.energy * 1.2) : 1; if (Math.abs(sat - (this.satV || 1)) > 0.01 || (sat === 1 && this.satV !== 1)) { this.satV = sat; el.style.filter = sat > 1.005 ? 'saturate(' + sat.toFixed(2) + ') contrast(' + (1 + (sat - 1) * 0.15).toFixed(3) + ')' : ''; } }
    this.drawPanel();
  }
  componentDidMount() {
    this.init();
    try {
      this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.reduced = this.mq.matches;
      this.onMq = () => { this.reduced = this.mq.matches; };
      this.mq.addEventListener('change', this.onMq);
    } catch (e) {}
    this.loop();
  }
  componentWillUnmount() {
    cancelAnimationFrame(this.raf);
    if (this.mq && this.onMq) this.mq.removeEventListener('change', this.onMq);
  }
  renderVals() {
    this.init();
    const rv = { setCanvas: this.setCanvas, setPanel: this.setPanel, pwin: () => { this.previewWin(); this.slDirty = true; this.forceUpdate(); }, reset: this.hd.reset, watch: this.hd.watch, vnote: this.VNOTE[this.variant] };
    for (let i = 0; i < 1; i++) { const o = !!this.obsOn[this.OBS[i]]; rv['x' + i] = this.setOb[i]; rv['xb' + i] = o ? '#f1e6ec' : 'transparent'; rv['xc' + i] = o ? '#18121a' : '#f1e6ec'; rv['xp' + i] = o ? 'true' : 'false'; }
    for (let i = 0; i < 4; i++) { const o = !!(this.aid && this.aid[this.AIDS[i]]); rv['a' + i] = this.setA[i]; rv['ab' + i] = o ? '#f1e6ec' : 'transparent'; rv['ac' + i] = o ? '#18121a' : '#f1e6ec'; rv['ap' + i] = o ? 'true' : 'false'; }
    for (let i = 0; i < 5; i++) { const o = (this.layout || 'rings') === this.LAYOUTS[i]; rv['l' + i] = this.setL[i]; rv['lb' + i] = o ? '#f1e6ec' : 'transparent'; rv['lc' + i] = o ? '#18121a' : '#f1e6ec'; rv['lp' + i] = o ? 'true' : 'false'; }
    const chip = (pre, i, o, fn) => { rv[pre + i] = fn; rv[pre + 'b' + i] = o ? '#f1e6ec' : 'transparent'; rv[pre + 'c' + i] = o ? '#18121a' : '#f1e6ec'; rv[pre + 'p' + i] = o ? 'true' : 'false'; };
    for (let i = 0; i < this.FXK.length; i++) chip('f', i, !!this.FX[this.FXK[i]], this.setFX[i]);
    for (let i = 0; i < 3; i++) chip('t', i, this.tab === i, this.setTab[i]);
    rv.secR = this.tab === 0 ? 'flex' : 'none'; rv.secT = this.tab === 1 ? 'block' : 'none'; rv.secL = this.tab === 2 ? 'flex' : 'none';
    rv.togMap = this.togMap; rv.mapShow = this.mapOpen ? 'flex' : 'none'; rv.mapName = this.MAPN[Math.max(0, this.LAYOUTS.indexOf(this.layout || 'rings'))]; rv.mapExp = this.mapOpen ? 'true' : 'false';
    for (let i = 0; i < 4; i++) { const o = !!this.RT[i]; rv['r' + i] = this.setR[i]; rv['rb' + i] = o ? '#f1e6ec' : 'transparent'; rv['rc' + i] = o ? '#18121a' : '#f1e6ec'; rv['rp' + i] = o ? 'true' : 'false'; }
    for (let i = 0; i < this.INFK.length; i++) { const o = !!this.INF[this.INFK[i]]; rv['i' + i] = this.setI[i]; rv['ib' + i] = o ? '#f1e6ec' : 'transparent'; rv['ic' + i] = o ? '#18121a' : '#f1e6ec'; rv['ip' + i] = o ? 'true' : 'false'; }
    for (let i = 0; i < 4; i++) { const o = this.objI === i; rv['o' + i] = this.setO[i]; rv['ob' + i] = o ? '#f1e6ec' : 'transparent'; rv['oc' + i] = o ? '#18121a' : '#f1e6ec'; rv['op' + i] = o ? 'true' : 'false'; }
    for (let i = 0; i < 10; i++) { const o = this.variant === i; rv['v' + i] = this.setV[i]; rv['b' + i] = o ? '#f1e6ec' : 'transparent'; rv['c' + i] = o ? '#18121a' : '#f1e6ec'; rv['p' + i] = o ? 'true' : 'false'; }
    return rv;
  }
}
