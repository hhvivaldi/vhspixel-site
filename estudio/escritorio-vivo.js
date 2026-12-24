/* VHS Pixel · escritorio en pixel art */
(function (raiz) {
'use strict';
const T = 16, NC = 40, NL = 24, W = NC * T, H = NL * T;
const BEAT = 120000;          // la rutina libre se reparte cada 2 min
const V = 40;                 // px/s andando (2,5 baldosas/s)
const VG = 24;                // gato
const INK = '#1d1a24', INK2 = '#3a2f3a';
function h32() { let h = 0x811c9dc5; for (let a = 0; a < arguments.length; a++) { const s = String(arguments[a]); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } h ^= 0x2f; h = Math.imul(h, 0x01000193); } h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); h ^= h >>> 12; h = Math.imul(h, 0x297a2d39); h ^= h >>> 15; return (h >>> 0) / 4294967296; }
const hx = c => { const n = parseInt(c.slice(1, 7), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const rgb = (r, g, b) => '#' + ((1 << 24) + (Math.max(0, Math.min(255, Math.round(r))) << 16) + (Math.max(0, Math.min(255, Math.round(g))) << 8) + Math.max(0, Math.min(255, Math.round(b)))).toString(16).slice(1);
const sh = (c, f) => { const [r, g, b] = hx(c); return rgb(r * f, g * f, b * f); };
const mix = (a, b, t) => { const A = hx(a), B = hx(b); return rgb(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t); };
const lit = (c, t) => mix(c, '#fff4dc', t);
const ascii = s => String(s || '').normalize('NFD').replace(/[^\x20-\x7e]/g, '').toUpperCase();
const novoCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
let G = null;
const R = (x, y, w, h, c) => { if (!c || w <= 0 || h <= 0) return; G.fillStyle = c; G.fillRect(Math.floor(x), Math.floor(y), Math.ceil(w), Math.ceil(h)); };
const P = (x, y, c) => R(x, y, 1, 1, c);
const GL = { A: '25755', B: '65656', C: '34443', D: '65556', E: '74647', F: '74644', G: '34553', H: '55755', I: '72227', J: '11152', K: '55655', L: '44447', M: '57755', N: '65555', O: '25552', P: '65644', Q: '25563', R: '65655', S: '34216', T: '72222', U: '55557', V: '55552', W: '55775', X: '55255', Y: '55222', Z: '71247', 0: '75557', 1: '26227', 2: '61247', 3: '61216', 4: '55711', 5: '74616', 6: '34757', 7: '71222', 8: '75757', 9: '75716', ':': '02020', '.': '00002', '-': '00700', '?': '61202', '!': '22202', ' ': '00000', '/': '11244', '(': '24442', ')': '42224', '·': '00200', '+': '02720', '%': '41241' };
function txt(s, x, y, c, max) { s = ascii(s); if (max) s = s.slice(0, max); for (const ch of s) { const gl = GL[ch] || GL['?']; for (let r = 0; r < 5; r++) { const v = +gl[r]; for (let k = 0; k < 3; k++) if (v & (4 >> k)) P(x + k, y + r, c); } x += 4; } }
const txtW = s => ascii(s).length * 4 - 1;
let OFF = { at: -1e15, off: 0 };
const FMT = (() => { try { return new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', hour12: false, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }); } catch (e) { return null; } })();
function offMadrid(ms) {
  if (Math.abs(ms - OFF.at) > 600000) {
    let off = -new Date(ms).getTimezoneOffset() * 60000;
    if (FMT) { const p = {}; for (const x of FMT.formatToParts(new Date(ms))) p[x.type] = x.value; off = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second) - Math.floor(ms / 1000) * 1000; }
    OFF = { at: ms, off };
  }
  return OFF.off;
}
function hora(ms) { const o = offMadrid(ms), d = new Date(ms + o); return { h: d.getUTCHours(), m: d.getUTCMinutes(), hf: d.getUTCHours() + d.getUTCMinutes() / 60 + d.getUTCSeconds() / 3600, dia: Math.floor((ms + o) / 864e5), ini: Math.floor((ms + o) / 864e5) * 864e5 - o }; }
const DEPC = { producao: '#c99a52', pauta: '#3fb8a6', arte: '#8fbf55', som: '#e07fb0', montagem: '#9fb1c9', gabinete: '#f4c152', comercial: '#6cc2a3', tiktok: '#ff5c8a', espectadores: '#e2574c' };
const PELES = ['#e8b48a', '#c98b62', '#f0c9a6', '#8d5b3e', '#a8714f', '#d9a37c', '#f0c09a', '#e3ae84'];
const CABS = ['#3a2a22', '#5b2e4e', '#b7b0a8', '#24160f', '#c46b3c', '#14171d', '#6b4a2a', '#2a1d16', '#d8b46a'];
const CALCAS = ['#2f3442', '#3a3352', '#2c3e50', '#4a3b2f', '#28323a', '#3b2d3d'];
const ELENCO = [
  ['produtor', 'Téo', 'producao', 'short', 'bone'], ['diretor', 'Íris', 'producao', 'long', 'boina'],
  ['roteirista', 'Rafa', 'pauta', 'short', 'oculos'], ['pesquisador-referencias', 'Nina', 'pauta', 'long', 'oculos'],
  ['fable', 'Lúcio', 'arte', 'curly', 'boina'], null,
  ['compositor', 'Tom', 'som', 'short', 'fones'], ['finalizador', 'Davi', 'montagem', 'curly', 'fones'], ['revisor', 'Rosa', 'montagem', 'long', 'oculos'],
  ['ceo', 'Você', 'gabinete', 'short', 'capuz'], ['social-media', 'Gabi', 'gabinete', 'bun', ''],
  ['comercial', 'Bruno', 'comercial', 'short', 'bone'], null, null,
  null,
  ['espectador-lucas', 'Lucas', 'espectadores', 'spiky', 'lucas'], null,
  null, ['espectador-bia', 'Bia', 'espectadores', 'bun', 'bia']
].map((e, i) => {   /* null = puesto que ya no existe (equipo de 13, 22-12); se deja el hueco para que nadie cambie de cara */
  if (!e) return null;
  const [k, curto, dep, cabelo, acc] = e;
  const esp = { 'espectador-lucas': ['#f0c9a6', '#6b4a2a', '#f2a541'], 'espectador-bia': ['#a8714f', '#14171d', '#3fb8a6'] }[k];
  const pele = esp ? esp[0] : PELES[(i * 3) % PELES.length], cab = esp ? esp[1] : CABS[(i * 5 + 2) % CABS.length], top = esp ? esp[2] : DEPC[dep];
  return { k, i, curto, dep, cabelo, acc, cor: DEPC[dep],
    skin: pele, skin2: sh(pele, .84), skin3: lit(pele, .25), blush: mix(pele, '#e0606a', .35), lip: sh(pele, .7),
    hair: cab, hair2: sh(cab, .78), hair3: lit(cab, .3), shirt: top, shirt2: sh(top, .74), shirt3: lit(top, .28),
    pants: CALCAS[Math.floor(h32('calca', k) * CALCAS.length)], capC: k === 'produtor' ? '#e85d4a' : '#2f6fb0', boC: k === 'diretor' ? '#c2417a' : '#3d4f8a' };
}).filter(Boolean);
const POR_K = Object.fromEntries(ELENCO.map(p => [p.k, p]));
const ALIAS_PUB = { autor: 'fable' };
const SOL = [], SALA = [], BLQ = [], SEAT = [];
for (let y = 0; y < NL; y++) { SOL.push(Array(NC).fill(true)); SALA.push(Array(NC).fill('')); BLQ.push(Array(NC).fill(false)); SEAT.push(Array(NC).fill(false)); }
const salaRect = (id, x0, y0, x1, y1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { SOL[y][x] = false; SALA[y][x] = id; } };
salaRect('cozinha', 1, 2, 9, 8); salaRect('descanso', 1, 10, 9, 16); salaRect('cinema', 1, 18, 14, 22);
salaRect('escritorio', 11, 2, 28, 16); salaRect('hall', 16, 17, 28, 17); salaRect('hall', 16, 18, 38, 22);
salaRect('criativa', 30, 2, 38, 9); salaRect('producao', 30, 11, 38, 16);
const PORTAS = [[10, 5, 'cozinha', 'v'], [10, 13, 'descanso', 'v'], [8, 9, 'descanso', 'h'], [15, 20, 'cinema', 'v'], [29, 6, 'criativa', 'v'], [29, 14, 'producao', 'v']];
PORTAS.forEach(([x, y, s]) => { SOL[y][x] = false; SALA[y][x] = s; });
const ROOMS = { cozinha: [1, 2, 9, 8], descanso: [1, 10, 9, 16], cinema: [1, 18, 14, 22], escritorio: [11, 2, 28, 17], hall: [16, 18, 38, 22], criativa: [30, 2, 38, 9], producao: [30, 11, 38, 16] };
const bloq = (x0, y0, x1, y1) => { for (let y = y0; y <= (y1 ?? y0); y++) for (let x = x0; x <= (x1 ?? x0); x++) BLQ[y][x] = true; };
const NATAL = (() => { if (typeof raiz.VHS_NATAL === 'boolean') return raiz.VHS_NATAL; const n = Date.now(), d = new Date(n + offMadrid(n)), m = d.getUTCMonth(), dia = d.getUTCDate(); return m === 11 || (m === 0 && dia <= 6); })();
const LUZES = ['#ff5a4a', '#ffd35e', '#5ed67a', '#5ab4ff', '#ff8fd0'];
const GORRO = { 'social-media': 'duende', 'espectador-lucas': 'duende', compositor: 'rena', revisor: 'rena', roteirista: 'duende' };
if (NATAL) { bloq(32, 21, 33, 21); bloq(24, 14); bloq(33, 15, 34, 15); bloq(31, 21); bloq(34, 21); }
const POSTO = { roteirista: [12, 4], 'pesquisador-referencias': [14, 4], fable: [19, 4], compositor: [24, 4],
  finalizador: [12, 9], revisor: [14, 9], 'social-media': [18, 9], ceo: [20, 9],
  comercial: [14, 14], produtor: [31, 13], diretor: [35, 13],
  'espectador-lucas': [6, 20], 'espectador-bia': [8, 20] };
const EQUIPES = [['PAUTA', 'pauta', 11, 2, 16, 4], ['ARTE', 'arte', 17, 2, 22, 4], ['MUSICA', 'som', 23, 2, 28, 4], ['FINAL E REVISAO', 'montagem', 11, 7, 16, 9], ['REDES', 'gabinete', 17, 7, 22, 9], ['COMERCIAL', 'comercial', 12, 12, 17, 14]];
const LUG = {};
function lugar(id, x, y, face, pose, act, o) { o = o || {}; LUG[id] = { id, x, y, face, pose, act, dx: o.dx || 0, dy: o.dy || 0, hide: !!o.hide, par: o.par || null, peso: o.peso ?? 1, guarda: o.guarda ?? .5, noChair: !!o.noChair }; if (pose !== 'stand' && pose !== 'crouch') SEAT[y][x] = true; }
lugar('cafe', 2, 3, 'up', 'stand', 'cafe', { peso: 3, guarda: .25 }); lugar('micro', 6, 3, 'up', 'stand', 'micro', { peso: .8, guarda: .2 }); lugar('geladeira', 8, 3, 'up', 'stand', 'geladeira', { peso: .8, guarda: .15 });
lugar('mesa1', 3, 4, 'down', 'sitDown', 'comer', { dx: 8, dy: 5, peso: 1.2, guarda: .6 }); lugar('mesa2', 5, 4, 'down', 'sitDown', 'comer', { dx: 8, dy: 5, peso: 1.2, guarda: .6 });
lugar('mesa3', 3, 7, 'up', 'sitUp', 'comer', { dx: 8, dy: -2, peso: 1.2, guarda: .6 }); lugar('mesa4', 5, 7, 'up', 'sitUp', 'comer', { dx: 8, dy: -2, peso: 1.2, guarda: .6 });
lugar('janela1', 16, 2, 'up', 'stand', 'janela', { peso: 1.2, guarda: .3 }); lugar('janela2', 22, 2, 'up', 'stand', 'janela', { peso: 1.2, guarda: .3 });
lugar('sofa1', 3, 13, 'up', 'sitUp', 'tv', { noChair: true, dy: -8, peso: 2, guarda: .65 }); lugar('sofa2', 4, 13, 'up', 'sitUp', 'tv', { noChair: true, dy: -8, peso: 2, guarda: .65 }); lugar('sofa3', 5, 13, 'up', 'sitUp', 'tv', { noChair: true, dy: -8, peso: 2, guarda: .65 });
lugar('poltrona', 8, 12, 'up', 'sitUp', 'jogo', { noChair: true, dy: -4, peso: 1.6, guarda: .6 });
lugar('pufe', 8, 16, 'down', 'sitDown', 'ler', { noChair: true, peso: 1.2, guarda: .6 });
lugar('pp1', 2, 15, 'right', 'stand', 'pingpong', { par: 'pp2', peso: 1.4, guarda: .55 }); lugar('pp2', 7, 15, 'left', 'stand', 'pingpong', { par: 'pp1', peso: 1.4, guarda: .55 });
lugar('agua', 17, 19, 'up', 'stand', 'agua', { peso: 1.2, guarda: .2 });
lugar('papoA1', 19, 20, 'right', 'stand', 'papo', { par: 'papoA2', peso: 1.5, guarda: .5 }); lugar('papoA2', 20, 20, 'left', 'stand', 'papo', { par: 'papoA1', peso: 1.5, guarda: .5 });
lugar('papoB1', 22, 6, 'right', 'stand', 'papo', { par: 'papoB2', peso: 1.3, guarda: .45 }); lugar('papoB2', 23, 6, 'left', 'stand', 'papo', { par: 'papoB1', peso: 1.3, guarda: .45 });
lugar('gato', 35, 21, 'right', 'crouch', 'gato', { peso: 1, guarda: .3 });
lugar('wc', 37, 18, 'up', 'stand', 'wc', { hide: true, peso: .8, guarda: .05 });
lugar('impressora', 26, 11, 'right', 'stand', 'impressora', { peso: .8, guarda: .1 });
lugar('quadros', 32, 18, 'up', 'stand', 'quadros', { peso: .9, guarda: .2 });
lugar('fliper', 22, 19, 'up', 'stand', 'arcade', { peso: 1.4, guarda: .55 });
lugar('banco1', 27, 22, 'up', 'sitUp', 'banco', { noChair: true, dy: -6, peso: .9, guarda: .4 }); lugar('banco2', 29, 22, 'up', 'sitUp', 'banco', { noChair: true, dy: -6, peso: .9, guarda: .4 });
lugar('porta', 25, 22, 'down', 'stand', 'saida', { hide: true });
['dorme1', 'dorme2', 'dorme3'].forEach((id, i) => { LUG[id] = Object.assign({}, LUG['sofa' + (i + 1)], { id, act: 'dormir' }); });
const ROTINA = ['cafe', 'micro', 'geladeira', 'mesa1', 'mesa2', 'mesa3', 'mesa4', 'janela1', 'janela2', 'sofa1', 'sofa2', 'sofa3', 'poltrona', 'pufe', 'pp1', 'pp2', 'agua', 'papoA1', 'papoA2', 'papoB1', 'papoB2', 'gato', 'wc', 'impressora', 'quadros', 'fliper', 'banco1', 'banco2'];
const REUN = [[31, 5, 'right', 'sitSide'], [32, 4, 'down', 'sitDown'], [34, 4, 'down', 'sitDown'], [36, 4, 'down', 'sitDown'], [37, 6, 'left', 'sitSide'], [32, 7, 'up', 'sitUp'], [34, 7, 'up', 'sitUp'], [36, 7, 'up', 'sitUp'], [30, 8, 'up', 'stand'], [38, 8, 'up', 'stand'], [30, 3, 'down', 'stand'], [38, 3, 'down', 'stand']];
REUN.forEach(([x, y, f, p], i) => lugar('reun' + i, x, y, f, p, 'reuniao', { dy: p === 'sitDown' ? 5 : p === 'sitUp' ? -2 : 0 }));
const PREF = { diretor: 0, roteirista: 1, 'pesquisador-referencias': 2, fable: 3, produtor: 4, compositor: 5, finalizador: 6, revisor: 7 };
Object.entries(POSTO).forEach(([k, [x, y]]) => { const esp = k.startsWith('espectador-'); lugar('posto:' + k, x, y, 'up', 'sitUp', esp ? 'cinema' : 'mesa', { dx: esp ? 0 : 8, dy: esp ? -8 : -4, noChair: esp }); });
bloq(1, 2, 7); bloq(8, 2, 9); bloq(3, 5, 6, 6); bloq(1, 8); bloq(9, 8);                     // cocina
bloq(3, 10, 5); bloq(1, 10); bloq(7, 10); bloq(2, 13); bloq(6, 13); bloq(3, 15, 6, 15); bloq(9, 15, 9, 16); // descanso
bloq(3, 20, 11, 20); bloq(1, 18); bloq(14, 18); bloq(13, 22); bloq(1, 22);                 // cine
Object.entries(POSTO).forEach(([k, [x, y]]) => { if (!k.startsWith('espectador-')) bloq(x, y - 1, x + 1, y - 1); });
bloq(11, 8); bloq(26, 3, 27, 3); bloq(27, 11); bloq(11, 2); bloq(28, 2); bloq(28, 16); bloq(20, 13, 21, 13); bloq(11, 16); // oficina
bloq(32, 5, 36, 6); bloq(30, 9); bloq(38, 9);                                               // sala criativa
bloq(38, 11, 38, 12); bloq(30, 16); bloq(38, 16);                                           // producción
bloq(17, 18); bloq(22, 18); bloq(24, 18); bloq(16, 22); bloq(27, 22, 29, 22); bloq(34, 22); bloq(38, 22); // hall
for (const k in LUG) { const l = LUG[k]; if (SOL[l.y][l.x] || (BLQ[l.y][l.x] && !SEAT[l.y][l.x])) console.warn('lugar en pared', k); }
const RUTAS = new Map();
let PARADO = null;
function pasa(x, y) { return x >= 0 && y >= 0 && x < NC && y < NL && !SOL[y][x] && !BLQ[y][x] && !SEAT[y][x]; }
function rota(sx, sy, gx, gy) {
  const key = sx + ',' + sy + '>' + gx + ',' + gy; if (RUTAS.has(key)) return RUTAS.get(key);
  if (!PARADO) { PARADO = new Set(); for (const id in LUG) { const l = LUG[id]; if ((l.pose === 'stand' || l.pose === 'crouch') && !l.hide) PARADO.add(l.y * NC + l.x); } }
  const DIRS = [[0, -1], [-1, 0], [1, 0], [0, 1]], N = NC * NL * 4, gs = new Float32Array(N).fill(1e9), de = new Int32Array(N).fill(-1);
  const ok = (x, y) => (x === gx && y === gy) || (x === sx && y === sy) || pasa(x, y);
  const heap = []; const push = (f, s) => { heap.push([f, s]); let i = heap.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
  for (let d = 0; d < 4; d++) { const s = (sy * NC + sx) * 4 + d; gs[s] = 0; push(Math.abs(gx - sx) + Math.abs(gy - sy), s); }
  let fim = -1;
  while (heap.length) {
    const [, s] = pop(), d = s & 3, c = s >> 2, x = c % NC, y = (c / NC) | 0;
    if (x === gx && y === gy) { fim = s; break; }
    for (let nd = 0; nd < 4; nd++) { const nx = x + DIRS[nd][0], ny = y + DIRS[nd][1]; if (!ok(nx, ny)) continue;
      const ns = (ny * NC + nx) * 4 + nd, g2 = gs[s] + 1 + (nd !== d ? .35 : 0) + (PARADO.has(ny * NC + nx) && !(nx === gx && ny === gy) ? 2.5 : 0) + (SALA[ny][nx] !== SALA[y][x] ? .1 : 0);
      if (g2 < gs[ns] - 1e-6) { gs[ns] = g2; de[ns] = s; push(g2 + Math.abs(gx - nx) + Math.abs(gy - ny), ns); } }
  }
  let r;
  if (fim < 0) r = [[sx, sy], [gx, gy]];
  else { r = []; for (let s = fim; s >= 0; s = de[s]) { const c = s >> 2; r.push([c % NC, (c / NC) | 0]); if (gs[s] === 0) break; } r.reverse(); }
  RUTAS.set(key, r); return r;
}
const cx = l => l.x * T + 8 + l.dx, cy = l => l.y * T + 13 + l.dy;
function criar(canvas, opts) {
  opts = opts || {};
  const PUB = !!opts.publico, relogio = opts.relogio || (() => Date.now());
  const reduz = () => opts.semMovimento ?? (raiz.matchMedia && raiz.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const gente = ELENCO.filter(p => !(PUB && p.k === 'ceo'));
  const PES = Object.fromEntries(gente.map(p => [p.k, { p, hist: [], reun: null, nome: 'Livre', ativ: '' }]));
  const ROTEIRO = gente.filter(p => p.k !== 'ceo').map(p => p.k);
  let ROWS = {}, EPI = null, JPUB = null, temDados = false, noiteH = [{ t: -Infinity, v: null }], ultimaSinal = true, lido = false;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d'); ctx.imageSmoothingEnabled = false;
  const membros = () => { const z = EPI && EPI.Sala; return z && z.ativa && Array.isArray(z.membros) ? z.membros : []; };
  function nomeLocal(k, now) {
    const r = ROWS[k], noEp = membros().includes(k);
    if (!r) return { n: noEp ? 'Reunião' : 'Livre', at: 0 };
    const at = Date.parse(r.Atualizado || '') || 0, vis = Date.parse(r.Visto || '') || at;
    const EST = ['Trabalhando', 'Revisando', 'Reunião', 'Aguardando', 'Bloqueado', 'Livre', 'Concluído', 'Sem sinal'];
    const e = EST.includes(r.Estado) ? r.Estado : (r.Agora ? 'Trabalhando' : 'Livre'), ativo = e === 'Trabalhando' || e === 'Revisando' || e === 'Reunião';
    if (noEp) return { n: 'Reunião', at };
    if (ativo && now - vis > 3 * 3600000) return { n: 'Sem sinal', at };
    if (e === 'Concluído' && now - at > 2 * 3600000) return { n: 'Livre', at };
    if (e === 'Reunião' || (/sala/i.test(r.Agente || '') && (e === 'Trabalhando' || e === 'Revisando'))) return { n: 'Reunião', at };
    return { n: e, at, pens: ativo && now - vis > 10 * 60000 };
  }
  function nomePub(k) {
    const eq = (JPUB && Array.isArray(JPUB.equipe)) ? JPUB.equipe : [];
    const it = eq.find(x => (ALIAS_PUB[x.k] || x.k) === k);
    const n = it && ['Trabalhando', 'Revisando', 'Reunião'].includes(it.estado) ? it.estado : 'Livre';
    return { n, at: 0, ativ: it ? String(it.atividade || '') : '' };
  }
  const EST2 = { Trabalhando: 'work', Revisando: 'review', 'Reunião': 'meet', Aguardando: 'wait', Bloqueado: 'block', Livre: 'idle', 'Concluído': 'done', 'Sem sinal': 'gone' };
  const ativoE = e => e === 'work' || e === 'review' || e === 'wait' || e === 'block' || e === 'think' || e === 'meet';
  function ingerir() {
    const now = relogio();
    gente.forEach(p => {
      const s = PES[p.k], r = PUB ? nomePub(p.k) : nomeLocal(p.k, now);
      let e = EST2[r.n] || 'idle'; if (e === 'work' && r.pens) e = 'think';
      s.nome = r.n; s.ativ = r.ativ || '';
      const ult = s.hist.length ? s.hist[s.hist.length - 1].est : null;
      if (!s.hist.length) {
        const tc = r.at && now - r.at < 90000 && now >= r.at ? r.at : -Infinity;
        s.hist = tc > -Infinity ? [{ t: -Infinity, est: ativoE(e) ? 'idle' : 'work' }, { t: tc, est: e }] : [{ t: -Infinity, est: e }];
      } else if (e !== ult) {
        const tc = r.at && r.at <= now && now - r.at < 4000 ? r.at : now;
        s.hist.push({ t: tc, est: e });
        while (s.hist.length > 2 && s.hist[1].t < now - 900000) s.hist.shift();
        s.hist[0].t = -Infinity;
      }
    });
    const dentro = gente.filter(p => PES[p.k].hist[PES[p.k].hist.length - 1].est === 'meet').map(p => p.k), ocup = new Set();
    dentro.forEach(k => { const s = PES[k]; if (s.reun != null && s.dentro && !ocup.has(s.reun)) ocup.add(s.reun); else s.reun = null; });
    dentro.forEach(k => { const s = PES[k]; if (s.reun != null) return; const pf = PREF[k]; if (pf != null && !ocup.has(pf)) { s.reun = pf; ocup.add(pf); } });
    dentro.forEach(k => { const s = PES[k]; if (s.reun != null) return; for (let i = 0; i < REUN.length; i++) if (!ocup.has(i)) { s.reun = i; ocup.add(i); break; } if (s.reun == null) s.reun = 8; });
    gente.forEach(p => { PES[p.k].dentro = dentro.includes(p.k); });
    lido = true;
  }
  function noiteForcada(t) { let v = null; for (const n of noiteH) if (n.t <= t) v = n.v; return v; }
  function limites(k, t) { const d = hora(t), a = h32('sai', k), b = h32('chega', k, d.dia); return { sai: d.ini + (23 + a * .75) * 3600e3, chega: d.ini + (7 + b * 1.4) * 3600e3, ini: d.ini }; }
  function eNoite(k, t) { const f = noiteForcada(t); if (f !== null) return f; const L = limites(k, t); return t >= L.sai || t < L.chega; }
  function dorminhocos(t) { const d = hora(t), nid = d.hf < 12 ? d.dia - 1 : d.dia; return ROTEIRO.slice().sort((a, b) => h32('dorme', nid, a) - h32('dorme', nid, b)).slice(0, 3); }
  const ALOC = new Map();
  function ancora(b) { const t = b * BEAT, d = hora(t), a6 = d.ini + 6 * 3600e3; let ab = Math.floor(a6 / BEAT); if (b < ab) ab = Math.floor((a6 - 864e5) / BEAT); return ab; }
  function pesos(k, b, lug, ja) {
    const hf = hora(b * BEAT).hf, l = LUG[lug]; let w = l.peso * (.45 + h32('gosto', k, l.act) * 1.4);
    const almoco = hf >= 12.75 && hf < 15, manha = hf < 10.5;
    if (l.act === 'comer') w *= almoco ? 7 : manha ? 1.2 : .35;
    if ((l.act === 'micro' || l.act === 'geladeira') && almoco) w *= 3;
    if (l.act === 'cafe' && (manha || (hf > 16 && hf < 17.5))) w *= 2;
    if (l.act === 'tv' && hf > 22.4) w = 0;
    if (l.par && ja.has(l.par)) w *= 5;
    if (k.startsWith('espectador-') && (l.act === 'tv' || l.act === 'jogo' || l.act === 'pingpong')) w *= 1.5;
    return w;
  }
  function passo(b, prev) {
    const res = {}, tomado = new Set(), ordem = ROTEIRO.slice().sort((a, c) => h32('ordem', b, a) - h32('ordem', b, c));
    ordem.forEach(k => { const p = prev[k].lug; if (p !== 'casa' && !tomado.has(p) && h32('fica', b, k) < LUG[p].guarda) { res[k] = { lug: p, ret: 0 }; tomado.add(p); } });
    ordem.forEach(k => {
      if (res[k]) return;
      const op = ROTINA.filter(l => !tomado.has(l)); const ws = op.map(l => pesos(k, b, l, tomado)); const casa = 3.2 * (.5 + h32('caseiro', k));
      let tot = casa + ws.reduce((a, c) => a + c, 0), r = h32('escolhe', b, k) * tot, esc = 'casa';
      for (let i = 0; i < op.length; i++) { r -= ws[i]; if (r < 0) { esc = op[i]; break; } }
      res[k] = { lug: esc, ret: 0 }; if (esc !== 'casa') tomado.add(esc);
    });
    ordem.forEach(k => { res[k].ret = res[k].lug === prev[k].lug ? 0 : 2000 + h32('ret', b, k) * 62000; });
    for (let it = 0; it < 3; it++) ordem.forEach(k => { const l = res[k].lug; if (l === 'casa' || l === prev[k].lug) return; const j = ROTEIRO.find(q => q !== k && prev[q].lug === l); if (j && res[j].lug !== l) res[k].ret = Math.min(80000, Math.max(res[k].ret, res[j].ret + 2500)); });
    return res;
  }
  function aloc(b) {
    if (ALOC.has(b)) return ALOC.get(b);
    const a0 = ancora(b); let s = b; while (s > a0 && !ALOC.has(s - 1)) s--;
    let prev = s === a0 ? Object.fromEntries(ROTEIRO.map(k => [k, { lug: 'casa', ret: 0 }])) : ALOC.get(s - 1);
    for (let bb = s; bb <= b; bb++) { prev = passo(bb, prev); ALOC.set(bb, prev); }
    if (ALOC.size > 2000) { const ks = [...ALOC.keys()].sort((x, y) => x - y); ks.slice(0, 1000).forEach(x => ALOC.delete(x)); }
    return prev;
  }
  function rotinaEm(k, t) { const b = Math.floor(t / BEAT), a = aloc(b)[k]; return t >= b * BEAT + a.ret ? a.lug : aloc(b - 1)[k].lug; }
  function estEm(k, t) { const h = PES[k].hist; let e = h[0].est; for (const x of h) if (x.t <= t) e = x.est; return e; }
  function lugarEm(k, t) {
    const e = estEm(k, t), s = PES[k];
    if (e === 'gone') return LUG.porta;
    if (e === 'meet') return LUG['reun' + (s.reun ?? 8)];
    if (ativoE(e)) return LUG['posto:' + k];
    if (eNoite(k, t)) { const dz = dorminhocos(t), i = dz.indexOf(k); return i >= 0 ? LUG['dorme' + (i + 1)] : LUG.porta; }
    if (k === 'ceo') return LUG['posto:ceo'];
    const r = rotinaEm(k, t); return r === 'casa' ? LUG['posto:' + k] : LUG[r];
  }
  function eventos(k, t0, t) {
    const ev = new Set(), s = PES[k];
    s.hist.forEach(x => { if (x.t > t0 && x.t <= t) ev.add(x.t); });
    noiteH.forEach(x => { if (x.t > t0 && x.t <= t) ev.add(x.t); });
    for (const tt of [t0, t]) { const L = limites(k, tt); [L.sai, L.chega, L.sai - 864e5, L.chega + 864e5].forEach(x => { if (x > t0 && x <= t) ev.add(x); }); }
    if (k !== 'ceo') for (let b = Math.floor(t0 / BEAT); b <= Math.floor(t / BEAT); b++) { const x = b * BEAT + aloc(b)[k].ret; if (x > t0 && x <= t) ev.add(x); }
    return [...ev].sort((a, b) => a - b);
  }
  function caminho(px, py, l) {
    const sx = Math.max(0, Math.min(NC - 1, Math.floor(px / T))), sy = Math.max(0, Math.min(NL - 1, Math.floor((py - 5) / T)));
    const r = rota(sx, sy, l.x, l.y), pts = [[px, py]];
    r.forEach(([x, y], i) => { if (i === 0 && Math.abs(px - (x * T + 8)) + Math.abs(py - (y * T + 13)) < 1) return; pts.push([x * T + 8, y * T + 13]); });
    pts.push([cx(l), cy(l)]);
    const ac = [0]; for (let i = 1; i < pts.length; i++) ac.push(ac[i - 1] + Math.abs(pts[i][0] - pts[i - 1][0]) + Math.abs(pts[i][1] - pts[i - 1][1]));
    return { pts, ac, len: ac[ac.length - 1] };
  }
  function ao(c, d) {
    if (d >= c.len) { const p = c.pts[c.pts.length - 1]; return { x: p[0], y: p[1], fim: true }; }
    let i = 1; while (c.ac[i] < d) i++;
    const a = c.pts[i - 1], b = c.pts[i], seg = c.ac[i] - c.ac[i - 1] || 1, f = (d - c.ac[i - 1]) / seg, dx = b[0] - a[0], dy = b[1] - a[1];
    return { x: a[0] + dx * f, y: a[1] + dy * f, dir: Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'), fim: false };
  }
  function posicao(k, t, vel) {
    vel = vel || V;
    const t0 = (Math.floor(t / BEAT) - 1) * BEAT;
    let alvo = lugarEm(k, t0), cam = null, tc = 0, x = cx(alvo), y = cy(alvo), desde = -Infinity, origemOculta = alvo.hide;
    if (!reduz()) for (const te of eventos(k, t0, t)) {
      const nl = lugarEm(k, te); if (nl.id === alvo.id) continue;
      let ox = x, oy = y, oc = false;
      if (cam) { const q = ao(cam, (te - tc) / 1000 * vel); ox = q.x; oy = q.y; oc = q.fim && alvo.hide; } else oc = alvo.hide;
      cam = caminho(ox, oy, nl); tc = te; alvo = nl; origemOculta = oc;
    }
    else alvo = lugarEm(k, t);
    if (cam) {
      const d = (t - tc) / 1000 * vel, q = ao(cam, d);
      if (!q.fim) return { x: q.x, y: q.y, dir: q.dir, anda: true, passo: Math.floor(d / 6) % 4, l: alvo, chegou: 0, oculto: false };
      desde = tc + cam.len / vel * 1000;
    }
    return { x: cx(alvo), y: cy(alvo), dir: alvo.face, anda: false, passo: 0, l: alvo, chegou: desde, oculto: alvo.hide && (t - desde > 600 || desde === -Infinity) };
  }
  const GATO_L = [[36, 21, 'cama'], [21, 6, 'sol'], [4, 11, 'tv'], [33, 3, 'sala'], [19, 5, 'mesa'], [12, 19, 'cine'], [27, 20, 'hall'], [7, 6, 'cozinha']];
  function gatoEm(t) { const b = Math.floor(t / 90000); const esc = b2 => { if (eNoite('gato', b2 * 90000)) return 0; const r = h32('gato', b2); return r < .4 ? 0 : 1 + Math.floor(h32('gato2', b2) * (GATO_L.length - 1)); }; return t >= b * 90000 + 20000 ? esc(b) : esc(b - 1); }
  function gatoPos(t) {
    const t0 = (Math.floor(t / 90000) - 1) * 90000; let a = gatoEm(t0), x = GATO_L[a][0] * T + 8, y = GATO_L[a][1] * T + 13, cam = null, tc = 0;
    if (!reduz()) for (let b = Math.floor(t0 / 90000); b <= Math.floor(t / 90000); b++) { const te = b * 90000 + 20000; if (te <= t0 || te > t) continue; const n = gatoEm(te); if (n === a) continue; const l = { x: GATO_L[n][0], y: GATO_L[n][1], dx: 0, dy: 0 }; if (cam) { const q = ao(cam, (te - tc) / 1000 * VG); x = q.x; y = q.y; } cam = caminho(x, y, l); tc = te; a = n; }
    else a = gatoEm(t);
    if (cam) { const q = ao(cam, (t - tc) / 1000 * VG); if (!q.fim) return { x: q.x, y: q.y, dir: q.dir, anda: true, f: Math.floor((t - tc) / 150) % 2, onde: GATO_L[a][2] }; }
    return { x: GATO_L[a][0] * T + 8, y: GATO_L[a][1] * T + 13, dir: 'left', anda: false, onde: GATO_L[a][2] };
  }
  const SPR = new Map();
  const CAD = '#3b4252', CAD2 = '#2c323f', CAD3 = '#56607a';
  function sprite(L, o) {
    const key = L.k + '|' + o.dir + '|' + (o.leg || '') + '|' + (o.arm || '') + '|' + (o.head || '') + '|' + (o.pose || '') + '|' + (o.bob || 0) + '|' + (o.mouth || 0) + '|' + (o.noChair ? 1 : 0);
    let c = SPR.get(key); if (c) return c;
    c = novoCanvas(20, 30); const g0 = G; G = c.getContext('2d');
    const p = (u, v, w, h, col) => R(2 + u, 5 + v, w, h, col);
    if (o.dir === 'down') frente(p, L, o); else if (o.dir === 'up') costas(p, L, o); else lado(p, L, o);
    if (o.dir === 'right') { const m = novoCanvas(20, 30), mg = m.getContext('2d'); mg.translate(20, 0); mg.scale(-1, 1); mg.drawImage(c, 0, 0); c = m; }
    G = g0; SPR.set(key, c); return c;
  }
  const SHOE = '#1f1c22', SHOE2 = '#3d3640';
  function pernas(p, L, o, dy0) {
    if (o.pose === 'sitDown') { p(4, 19, 8, 2, L.pants); p(4, 21, 3, 2, sh(L.pants, .8)); p(9, 21, 3, 2, sh(L.pants, .8)); return; }
    const lu = o.leg === 'w2' ? 1 : 0, ru = o.leg === 'w1' ? 1 : 0;
    p(4, 17, 8, 2, L.pants); p(4, 19, 3, 2 - lu, L.pants); p(9, 19, 3, 2 - ru, L.pants); p(10, 17, 2, 3, sh(L.pants, .8));
    p(4, 21 - lu, 3, 2, SHOE); p(9, 21 - ru, 3, 2, SHOE); p(4, 21 - lu, 3, 1, SHOE2); p(9, 21 - ru, 3, 1, SHOE2);
  }
  function tronco(q, L, back) {
    const bia = L.acc === 'bia', c1 = bia ? '#eef0f2' : L.shirt, c2 = bia ? '#c9ced6' : L.shirt2, c3 = bia ? '#ffffff' : L.shirt3;
    q(4, 10, 8, 7, c1); q(10, 10, 2, 7, c2); q(4, 10, 1, 6, c3); q(4, 16, 8, 1, c2);
    if (!back) { q(6, 10, 4, 1, c2); if (bia) { q(6, 10, 1, 4, c2); q(9, 10, 1, 4, c2); q(7, 10, 2, 3, L.shirt); q(5, 14, 2, 1, c2); } }
    if (L.acc === 'tinta' && !back) { q(5, 12, 1, 1, '#e85d4a'); q(8, 14, 1, 1, '#4d8fd1'); q(6, 15, 1, 1, '#f4d35e'); q(9, 12, 1, 1, '#c2417a'); }
    if (L.acc === 'capuz') { q(4, 13, 8, 1, '#e85d4a'); q(4, 14, 8, 1, '#f4d35e'); if (back) q(5, 10, 6, 3, sh(L.shirt, .65)); }
    if (L.acc === 'lucas' && !back) { q(6, 12, 4, 2, '#fff2b0'); q(7, 12, 2, 1, '#e85d4a'); }
  }
  function bracos(q, L, o, back) {
    const a = o.arm || 'down', bc = L.acc === 'bia' ? '#c9ced6' : L.shirt2, SK = L.skin;
    const esq = (v0, n) => { q(2, v0, 2, n, bc); q(2, v0 + n, 2, 1, SK); }, dir = (v0, n) => { q(12, v0, 2, n, bc); q(12, v0 + n, 2, 1, SK); };
    switch (a) {
      case 'w1': esq(11, 7); dir(11, 5); break;
      case 'w2': esq(11, 5); dir(11, 7); break;
      case 'up': esq(11, 6); q(12, 3, 2, 8, bc); q(12, 1, 2, 2, SK); break;
      case 'stretch': q(2, 3, 2, 8, bc); q(2, 1, 2, 2, SK); q(12, 3, 2, 8, bc); q(12, 1, 2, 2, SK); break;
      case 'type1': q(1, 12, 3, 3, bc); q(12, 13, 3, 3, bc); break;
      case 'type2': q(1, 13, 3, 3, bc); q(12, 12, 3, 3, bc); break;
      case 'ctrl1': q(1, 12, 3, 4, bc); q(12, 12, 3, 4, bc); break;
      case 'ctrl2': q(1, 13, 3, 3, bc); q(12, 12, 3, 4, bc); break;
      case 'chin': esq(11, 6); q(12, 10, 2, 3, bc); q(10, 8, 2, 2, SK); break;
      case 'mug': esq(11, 6); q(12, 11, 2, 3, bc); q(10, 14, 3, 1, SK); q(9, 12, 3, 3, '#f3efe6'); q(9, 12, 3, 1, '#6b4226'); q(8, 13, 1, 1, '#f3efe6'); break;
      case 'sip': esq(11, 6); q(12, 9, 2, 4, bc); q(11, 8, 2, 1, SK); q(8, 6, 3, 3, '#f3efe6'); q(8, 6, 3, 1, '#d8d2c4'); q(11, 7, 1, 1, '#f3efe6'); break;
      case 'phone': q(2, 11, 2, 4, bc); q(12, 11, 2, 4, bc); q(4, 14, 2, 1, SK); q(10, 14, 2, 1, SK); if (!back) { q(6, 13, 4, 3, '#1c1f27'); q(7, 13, 2, 2, '#7fd8ff'); } break;
      case 'gest1': esq(11, 6); q(12, 9, 2, 3, bc); q(13, 7, 2, 2, SK); break;
      case 'gest2': dir(11, 6); q(2, 9, 2, 3, bc); q(1, 7, 2, 2, SK); break;
      case 'fork1': esq(11, 6); q(12, 10, 2, 3, bc); q(10, 9, 2, 1, SK); q(9, 8, 1, 1, '#c8ced9'); break;
      case 'book': q(2, 11, 2, 4, bc); q(12, 11, 2, 4, bc); q(4, 13, 8, 4, '#4d8fd1'); q(5, 13, 6, 1, '#f3efe6'); q(8, 13, 1, 4, '#2b2f3a'); break;
      case 'clip': esq(11, 6); q(12, 11, 2, 4, bc); q(9, 13, 4, 5, '#8a5a3a'); q(10, 14, 2, 3, '#e9e2d4'); q(10, 15, 2, 1, '#8a93a3'); break;
      default: esq(11, 6); dir(11, 6);
    }
  }
  const acN = L => NATAL && ['bone', 'boina', 'capuz'].includes(L.acc) ? '' : L.acc;
  const CACH = L => ['#c8302f', '#2f8a4a', '#e9e2d4'][L.i % 3];
  function cachecol(q, L) { const c = CACH(L); q(4, 10, 8, 2, c); q(4, 10, 8, 1, lit(c, .25)); q(9, 12, 2, 3, sh(c, .85)); P0(q, 9, 15, '#fff4dc'); }
  const P0 = (q, u, v, c) => q(u, v, 2, 1, c);
  function gorro(q, L, v) {
    const g = GORRO[L.k] || 'noel';
    if (g === 'rena') { const m = '#8a5a34', m2 = '#b98557'; q(3, 1, 10, 1, '#c8302f'); q(4, -2, 1, 3, m); q(3, -4, 1, 3, m2); q(5, -3, 1, 1, m2); q(11, -2, 1, 3, m); q(12, -4, 1, 3, m2); q(10, -3, 1, 1, m2); if (v === 0) { q(7, 7, 2, 1, '#ff4a3a'); } if (v === 2) q(3, 6, 1, 2, '#ff4a3a'); return; }
    const c = g === 'duende' ? '#2f8a4a' : '#d4322e', c2 = sh(c, .74), c3 = lit(c, .28), pon = g === 'duende' ? '#ffd35e' : '#ffffff', br = g === 'duende' ? '#d4322e' : '#fff8ec';
    q(4, -1, 8, 2, c); q(5, -2, 7, 1, c); q(7, -3, 5, 1, c); q(10, -4, 3, 1, c2); q(12, -3, 1, 3, c2); q(5, -1, 2, 1, c3); q(7, -2, 2, 1, c3); q(10, 0, 2, 1, c2);
    q(3, 1, 10, 2, br); q(3, 2, 10, 1, sh(br, .86)); q(12, 0, 2, 2, pon); q(13, 1, 1, 1, sh(pon, .82));
  }
  const ARV = [];
  function arvore(cxx, base, larg, alt, tile) {
    ARV.push([cxx, base, larg, alt]); const F = ['#17462c', '#1f5f38', '#2c7a45', '#419a57', '#6cbf72'], topo = base - alt, ct = alt - 8;
    movel(cxx - larg / 2 - 4, topo - 8, larg + 8, alt + 12, tile * T + 15, () => {
      sombra(cxx - larg / 2 + 2, base - 1, larg - 2, 4); R(cxx - 3, base - 9, 6, 6, '#6e4529'); R(cxx - 3, base - 9, 2, 6, '#8a5a3a'); R(cxx - 6, base - 5, 12, 6, '#b8322e'); R(cxx - 6, base - 5, 12, 1, '#e8584e'); R(cxx - 1, base - 5, 2, 6, '#ffd35e');
      const pisos = larg > 34 ? 5 : 4;
      for (let j = 0; j < ct; j++) { const u = j / ct, p = u * pisos, f = p % 1, w = Math.max(1, Math.round((larg / 2) * ((Math.floor(p) + .35) / pisos * .55 + f / pisos * 1.5 + .06))), ww = Math.min(w, larg / 2);
        for (let i = -ww; i < ww; i++) { if (Math.abs(i) >= ww - 1 && h32('ab', cxx, i, j) < .45) continue; const r = h32('af', cxx, i, j), lum = (i < 0 ? 2.4 : 1.3) - Math.abs(i + ww * .3) / ww * .9 - (f > .82 ? 1.2 : 0) + (f < .2 ? .5 : 0) + (r - .5) * 1.5; P(cxx + i, topo + j, F[Math.max(0, Math.min(4, Math.round(lum)))]); } 
        if (f > .5 && f < .56) for (let i = -ww + 2; i < ww - 1; i++) P(cxx + i, topo + j + Math.round(Math.sin((i + ww) / (ww || 1) * Math.PI / 1.1) * 2), i % 3 ? '#f4c152' : '#fff2b0'); }
      const n = larg > 34 ? 17 : 8; for (let i = 0; i < n; i++) { const u = .2 + .74 * (i + .5) / n, mw = larg / 2 * u * .78, bx = Math.round(cxx + (h32('bx', cxx, i) * 2 - 1) * mw), by = Math.round(topo + ct * u), c = ['#e8443a', '#f4c152', '#5ab4ff', '#f3efe6', '#c2417a'][i % 5]; R(bx, by, 3, 3, c); P(bx, by, lit(c, .6)); P(bx + 2, by + 2, sh(c, .65)); }
      R(cxx - 1, topo - 7, 2, 7, '#ffd35e'); R(cxx - 4, topo - 5, 8, 2, '#ffd35e'); R(cxx - 2, topo - 3, 4, 2, '#f2a541'); P(cxx - 1, topo - 6, '#fffbe8'); P(cxx - 3, topo - 1, '#f2a541'); P(cxx + 2, topo - 1, '#f2a541');
    });
  }
  function presente(x, y, w, h, c, l, tile) { movel(x - 2, y - 5, w + 4, h + 8, tile * T + 14, () => { sombra(x + 1, y + h - 1, w, 2); R(x, y, w, h, c); R(x, y, w, 2, lit(c, .28)); R(x + w - 1, y, 1, h, sh(c, .7)); R(x, y + h - 1, w, 1, sh(c, .7)); const m = x + (w >> 1) - 1; R(m, y, 2, h, l); R(x, y + (h >> 1), w, 1, l); R(m - 3, y - 2, 3, 2, l); R(m + 2, y - 2, 3, 2, l); P(m - 2, y - 3, l); P(m + 3, y - 3, l); }); }
  const VARAIS = [[17, 111, 15, 24], [178, 242, 4, 32], [288, 338, 4, 25], [384, 462, 4, 26], [482, 622, 3, 28], [94, 126, 146, 32], [18, 48, 275, 30], [208, 238, 275, 30], [600, 622, 162, 22], [258, 350, 274, 27], [370, 478, 274, 27]];
  function pontosVaral() { const out = []; VARAIS.forEach(([a, b, y, v], g) => { const n = Math.max(1, Math.round((b - a) / v)), vv = (b - a) / n; for (let k = 0; k < n; k++) for (let i = 0; i < 4; i++) { const u = (i + .5) / 4; out.push([Math.round(a + (k + u) * vv), Math.round(y + Math.sin(u * Math.PI) * 5), out.length, g]); } }); return out; }
  let PV = null, PA = null;
  function varais() { VARAIS.forEach(([a, b, y, v]) => { const n = Math.max(1, Math.round((b - a) / v)), vv = (b - a) / n; for (let x = a; x <= b; x++) P(x, y + Math.round(Math.sin(((x - a) / vv % 1) * Math.PI) * 5), '#1f5f38'); for (let k = 0; k <= n; k++) { const X = Math.round(a + k * vv); R(X - 1, y - 1, 3, 2, '#d4322e'); P(X, y - 1, '#ff8a7a'); } }); }
  const acesa = (i, t) => reduz() || (Math.floor(t / 1100) + i) % 4 !== 0;
  function lampadas(t, escuro) {
    if (!PV) { PV = pontosVaral(); PA = []; ARV.forEach(([X, B, l, a]) => { const n = l > 34 ? 26 : 13, ct = a - 8; for (let i = 0; i < n; i++) { const u = .12 + .84 * (i + .5) / n, z = ((i * .618) % 1) * 2 - 1; PA.push([Math.round(X + z * l / 2 * u * .8), Math.round(B - a + ct * u), i, 99]); } }); }
    const uma = ([x, y, i], arv) => { const c = LUZES[i % 5], on = acesa(i, t); if (on && escuro) { ctx.globalAlpha = .16; R(x - 3, y - 2, 8, 7, c); R(x - 2, y - 3, 6, 9, c); ctx.globalAlpha = .3; R(x - 1, y - 1, 4, 5, c); ctx.globalAlpha = 1; } if (arv) { R(x, y, 2, 2, on ? c : sh(c, .45)); if (on) P(x, y, lit(c, .7)); } else { P(x, y, '#17462c'); R(x, y + 1, 2, 3, on ? c : sh(c, .45)); if (on) P(x, y + 1, lit(c, .75)); } };
    PV.forEach(p => uma(p, false));
  }
  function luzArvore(t, escuro, k) { if (!PA) return; const [X, B, l, a] = ARV[k]; let ini = 0; for (let j = 0; j < k; j++) ini += ARV[j][2] > 34 ? 26 : 13; const n = l > 34 ? 26 : 13; for (let q = ini; q < ini + n; q++) { const [x, y, i] = PA[q], c = LUZES[i % 5], on = acesa(i, t); if (on && escuro) { ctx.globalAlpha = .28; R(x - 2, y - 2, 6, 6, c); ctx.globalAlpha = 1; } R(x, y, 2, 2, on ? c : sh(c, .5)); if (on) P(x, y, lit(c, .75)); } if (escuro) { ctx.globalAlpha = .22; R(X - 7, B - a - 9, 14, 11, '#ffe9a0'); ctx.globalAlpha = 1; } }
  function guirlanda(x, y) { for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, r = 4 + (i % 3 === 0 ? 1 : 0); P(Math.round(x + Math.cos(a) * r), Math.round(y + Math.sin(a) * r), ['#1f5f38', '#2c7a45', '#419a57'][i % 3]); P(Math.round(x + Math.cos(a) * (r - 1)), Math.round(y + Math.sin(a) * (r - 1)), '#2c7a45'); } R(x - 3, y + 3, 3, 2, '#d4322e'); R(x + 1, y + 3, 3, 2, '#d4322e'); R(x - 1, y + 3, 2, 3, '#ff6a5a'); P(x - 4, y - 1, '#e8443a'); P(x + 3, y - 3, '#e8443a'); }
  function faixa(s, x, y) { const w = txtW(s) + 10; R(x, y, w, 11, '#b8322e'); R(x, y, w, 1, '#e8584e'); R(x, y + 10, w, 1, '#7a1f1e'); R(x + 1, y + 1, w - 2, 1, '#ffd35e'); R(x + 1, y + 9, w - 2, 1, '#ffd35e'); txt(s, x + 5, y + 3, '#fff8ec'); }
  function parede(t) { varais(); faixa(PUB ? 'FELICES FIESTAS' : 'BOAS FESTAS', PUB ? 388 : 396, 14); guirlanda(400, 375); guirlanda(415, 375); }
  function cabecaFrente(q, L, o) {
    const cs = L.cabelo, hc = L.hair, hh = L.hair3;
    q(4, 3, 8, 7, L.skin); q(11, 3, 1, 7, L.skin2); q(5, 9, 6, 1, L.skin2); q(5, 3, 2, 1, L.skin3);
    if (o.head === 'closed') { q(5, 6, 2, 1, INK2); q(9, 6, 2, 1, INK2); } else { q(6, 5, 1, 2, INK); q(9, 5, 1, 2, INK); }
    q(5, 7, 1, 1, L.blush); q(10, 7, 1, 1, L.blush); q(7, 8, 2, 1, o.mouth ? '#6a2a2a' : L.lip);
    const curto = () => { q(4, 1, 8, 2, hc); q(3, 2, 1, 4, hc); q(12, 2, 1, 4, hc); q(4, 3, 8, 1, hc); q(7, 3, 1, 1, L.skin); q(5, 1, 3, 1, hh); q(3, 6, 1, 2, L.skin2); q(12, 6, 1, 2, L.skin2); };
    if (cs === 'short') curto();
    else if (cs === 'long') { q(4, 1, 8, 2, hc); q(3, 2, 1, 9, hc); q(12, 2, 1, 9, hc); q(4, 3, 8, 1, hc); q(4, 4, 1, 2, hc); q(11, 4, 1, 2, hc); q(5, 1, 3, 1, hh); q(3, 9, 1, 2, L.hair2); q(12, 9, 1, 2, L.hair2); }
    else if (cs === 'bun') { curto(); q(6, -2, 4, 3, hc); q(7, -3, 2, 1, hc); q(7, -2, 1, 1, hh); }
    else if (cs === 'pony') { curto(); q(12, 4, 1, 4, L.hair2); q(4, 3, 3, 1, hc); }
    else if (cs === 'spiky') { q(4, 1, 8, 2, hc); q(4, 0, 1, 1, hc); q(6, -1, 1, 2, hc); q(8, 0, 1, 1, hc); q(10, -1, 1, 2, hc); q(3, 2, 1, 3, hc); q(12, 2, 1, 3, hc); q(4, 3, 8, 1, hc); q(6, 3, 1, 1, L.skin); q(9, 3, 1, 1, L.skin); q(6, 1, 2, 1, hh); q(3, 6, 1, 2, L.skin2); q(12, 6, 1, 2, L.skin2); }
    else if (cs === 'curly') { q(3, 0, 10, 3, hc); q(4, -1, 8, 1, hc); q(3, 3, 1, 3, hc); q(12, 3, 1, 3, hc); q(4, 3, 8, 1, hc); q(4, 0, 1, 1, hh); q(7, -1, 1, 1, hh); q(10, 0, 1, 1, hh); q(6, 1, 1, 1, hh); q(3, 6, 1, 2, L.skin2); q(12, 6, 1, 2, L.skin2); }
    else if (cs === 'bald') { q(5, 1, 6, 2, L.skin); q(6, 1, 2, 1, L.skin3); q(3, 3, 1, 4, hc); q(12, 3, 1, 4, hc); q(4, 2, 1, 2, hc); q(11, 2, 1, 2, hc); }
    const ac = acN(L);
    if (ac === 'bone') { q(4, 0, 8, 3, L.capC); q(5, 0, 3, 1, lit(L.capC, .35)); q(3, 3, 10, 1, sh(L.capC, .7)); }
    if (ac === 'boina') { q(3, 0, 10, 2, L.boC); q(4, -1, 8, 1, L.boC); q(8, -2, 1, 1, L.boC); q(4, 0, 3, 1, lit(L.boC, .3)); q(3, 2, 10, 1, sh(L.boC, .7)); }
    if (ac === 'oculos' || ac === 'carlos') { const F = ac === 'carlos' ? '#5a4a3a' : '#22202a'; q(5, 5, 3, 1, F); q(8, 5, 3, 1, F); q(5, 6, 1, 1, F); q(10, 6, 1, 1, F); q(5, 7, 3, 1, F); q(8, 7, 3, 1, F); q(6, 6, 1, 1, '#cfe6f5'); q(9, 6, 1, 1, '#cfe6f5'); q(7, 6, 2, 1, F); }
    if (ac === 'fones') { q(3, 0, 10, 1, '#22202a'); q(2, 4, 2, 4, '#d9503f'); q(12, 4, 2, 4, '#d9503f'); q(2, 4, 2, 1, '#f08a6e'); q(12, 4, 2, 1, '#f08a6e'); }
    if (ac === 'marina') { q(3, 0, 10, 1, '#22202a'); q(2, 3, 2, 4, '#3a3f4a'); q(12, 3, 2, 4, '#3a3f4a'); q(2, 4, 1, 1, '#5ef2a0'); q(13, 4, 1, 1, '#5ef2a0'); }
    if (ac === 'carlos') { q(6, 7, 4, 1, '#8a8378'); }
    if (ac === 'capuz') { q(3, 0, 10, 2, sh(L.shirt, .85)); q(2, 2, 2, 8, sh(L.shirt, .85)); q(12, 2, 2, 8, sh(L.shirt, .85)); q(4, 0, 4, 1, L.shirt3); }
    if (NATAL) { cachecol(q, L, 0); gorro(q, L, 0); }
  }
  function frente(p, L, o) {
    const sit = o.pose === 'sitDown', dy = (sit ? 3 : 0) + (o.bob || 0), q = (u, v, w, h, c) => p(u, v + dy, w, h, c);
    if (sit && !o.noChair) { p(3, 6, 10, 10, CAD); p(3, 6, 10, 1, CAD3); p(4, 7, 8, 1, CAD2); }
    if (L.cabelo === 'long') q(3, 5, 10, 7, L.hair2);
    pernas(p, L, o);
    tronco(q, L, false); q(7, 10, 2, 1, L.skin2);
    bracos(q, L, o, false);
    cabecaFrente(q, L, o);
  }
  function costas(p, L, o) {
    const sit = o.pose === 'sitUp', tilt = o.head === 'tilt' ? 1 : 0, dy = (sit ? 3 : 0) + (o.bob || 0), q = (u, v, w, h, c) => p(u, v + dy, w, h, c), qh = (u, v, w, h, c) => p(u + tilt, v + dy + tilt, w, h, c);
    if (!sit) pernas(p, L, o);
    tronco(q, L, true);
    bracos(q, L, o, true);
    const cs = L.cabelo, hc = L.hair;
    qh(3, 5, 1, 2, L.skin2); qh(12, 5, 1, 2, L.skin2); qh(6, 9, 4, 1, L.skin2);
    qh(4, 1, 8, 8, hc); qh(3, 2, 1, 4, hc); qh(12, 2, 1, 4, hc); qh(5, 1, 4, 1, L.hair3); qh(4, 8, 8, 1, L.hair2);
    if (cs === 'long') { qh(3, 2, 10, 10, hc); qh(3, 11, 10, 1, L.hair2); qh(5, 1, 4, 1, L.hair3); }
    if (cs === 'bun') { qh(6, -2, 4, 3, hc); qh(7, -3, 2, 1, hc); }
    if (cs === 'pony') { qh(7, 8, 2, 4, hc); qh(7, 12, 2, 1, L.hair2); qh(6, 7, 4, 1, '#e85d4a'); }
    if (cs === 'spiky') { qh(4, 0, 1, 1, hc); qh(6, -1, 1, 1, hc); qh(8, 0, 1, 1, hc); qh(10, -1, 1, 1, hc); }
    if (cs === 'curly') { qh(3, 0, 10, 8, hc); qh(4, -1, 8, 1, hc); qh(5, 1, 1, 1, L.hair3); qh(9, 2, 1, 1, L.hair3); qh(6, 5, 1, 1, L.hair3); }
    if (cs === 'bald') { qh(5, 1, 6, 3, L.skin); qh(6, 1, 2, 1, L.skin3); }
    const ac = acN(L);
    if (ac === 'bone') { qh(4, 0, 8, 3, L.capC); qh(6, 3, 4, 1, sh(L.capC, .7)); }
    if (ac === 'boina') { qh(3, 0, 10, 2, L.boC); qh(4, -1, 8, 1, L.boC); qh(8, -2, 1, 1, L.boC); }
    if (ac === 'fones' || ac === 'marina') { qh(3, 0, 10, 1, '#22202a'); qh(2, 4, 2, 4, ac === 'fones' ? '#d9503f' : '#3a3f4a'); qh(12, 4, 2, 4, ac === 'fones' ? '#d9503f' : '#3a3f4a'); }
    if (ac === 'capuz') { qh(3, 1, 10, 10, sh(L.shirt, .85)); qh(4, 1, 4, 1, L.shirt3); }
    if (NATAL) { if (cs !== 'long') q(4, 9, 8, 2, CACH(L)); gorro(qh, L, 1); }
    if (sit && !o.noChair) { p(3, 16, 10, 5, CAD); p(3, 16, 10, 1, CAD3); p(4, 18, 8, 1, CAD2); p(7, 21, 2, 1, '#1c1f27'); }
  }
  function lado(p, L, o) {
    const sit = o.pose === 'sitSide', cr = o.pose === 'crouch', dy = (sit ? 3 : cr ? 4 : 0) + (o.bob || 0), q = (u, v, w, h, c) => p(u, v + dy, w, h, c);
    const pc = L.pants, pc2 = sh(L.pants, .78), SK = L.skin, bc = L.acc === 'bia' ? '#c9ced6' : L.shirt2;
    if (sit) { if (!o.noChair) { p(10, 9, 2, 12, CAD); p(10, 9, 2, 1, CAD3); p(4, 21, 8, 1, CAD2); } p(3, 19, 8, 2, pc); p(3, 21, 3, 1, pc2); }
    else if (cr) { p(3, 19, 8, 2, pc); p(8, 21, 3, 2, pc2); p(2, 21, 4, 2, SHOE); }
    else if (o.leg === 'w1' || o.leg === 'w2') { const a = o.leg === 'w1'; p(8, 17, 3, 4, a ? pc2 : pc); p(8, 21, 4, 2, a ? SHOE2 : SHOE); p(3, 17, 3, 4, a ? pc : pc2); p(2, 21, 4, 2, a ? SHOE : SHOE2); p(5, 17, 4, 2, pc); }
    else { p(5, 17, 5, 4, pc); p(8, 17, 2, 4, pc2); p(4, 21, 6, 2, SHOE); p(4, 21, 6, 1, SHOE2); }
    const bia = L.acc === 'bia';
    q(5, 10, 6, 7, bia ? '#eef0f2' : L.shirt); q(9, 10, 2, 7, bia ? '#c9ced6' : L.shirt2); q(5, 10, 1, 6, bia ? '#fff' : L.shirt3);
    if (L.acc === 'capuz') { q(5, 13, 6, 1, '#e85d4a'); q(5, 14, 6, 1, '#f4d35e'); }
    const a = o.arm || 'down';
    if (a === 'w1') { q(5, 11, 3, 5, bc); q(4, 16, 2, 1, SK); }
    else if (a === 'w2') { q(8, 11, 3, 5, bc); q(10, 16, 2, 1, SK); }
    else if (a === 'paddle1') { q(4, 11, 3, 3, bc); q(2, 12, 2, 1, SK); q(-1, 10, 3, 3, '#c8302f'); q(0, 11, 1, 1, '#e8584e'); }
    else if (a === 'paddle2') { q(5, 12, 3, 4, bc); q(4, 15, 2, 1, SK); q(1, 14, 3, 3, '#c8302f'); }
    else if (a === 'gest1') { q(5, 10, 2, 3, bc); q(3, 8, 2, 2, SK); }
    else if (a === 'gest2') { q(6, 11, 3, 4, bc); q(4, 14, 2, 1, SK); }
    else if (a === 'pet') { q(4, 13, 3, 4, bc); q(2, 17, 2, 1, SK); }
    else if (a === 'type1' || a === 'type2') { q(4, 12, 4, 2, bc); q(2, a === 'type1' ? 12 : 13, 2, 1, SK); }
    else if (a === 'mug' || a === 'sip') { q(5, 11, 3, 3, bc); q(3, a === 'sip' ? 7 : 12, 2, 3, '#f3efe6'); q(3, a === 'sip' ? 7 : 12, 2, 1, '#6b4226'); }
    else { q(7, 11, 3, 6, bc); q(7, 17, 3, 1, SK); }
    const cs = L.cabelo, hc = L.hair;
    q(4, 3, 7, 7, SK); q(4, 9, 6, 1, L.skin2); q(3, 6, 1, 1, SK); q(5, 3, 2, 1, L.skin3);
    if (o.head === 'closed') q(4, 6, 2, 1, INK2); else q(5, 5, 1, 2, INK);
    q(5, 8, 1, 1, o.mouth ? '#6a2a2a' : L.lip); q(6, 7, 1, 1, L.blush);
    if (cs === 'long') { q(4, 1, 8, 2, hc); q(9, 3, 4, 9, hc); q(4, 3, 2, 1, hc); q(12, 10, 1, 2, L.hair2); }
    else if (cs === 'curly') { q(4, 0, 8, 3, hc); q(9, 3, 4, 5, hc); q(4, 3, 2, 1, hc); q(6, 0, 1, 1, L.hair3); q(10, 1, 1, 1, L.hair3); q(8, 5, 1, 2, L.skin2); }
    else if (cs === 'bald') { q(5, 1, 5, 2, SK); q(9, 3, 3, 4, hc); q(8, 5, 1, 2, L.skin2); }
    else if (cs === 'spiky') { q(4, 1, 8, 2, hc); q(5, 0, 1, 1, hc); q(7, -1, 1, 2, hc); q(9, 0, 1, 1, hc); q(11, 0, 2, 1, hc); q(9, 3, 3, 4, hc); q(4, 3, 2, 1, hc); q(8, 5, 1, 2, L.skin2); }
    else { q(4, 1, 8, 2, hc); q(9, 3, 3, 5, hc); q(4, 3, 2, 1, hc); q(8, 5, 1, 2, L.skin2); q(5, 1, 3, 1, L.hair3); }
    if (cs === 'bun') { q(10, -1, 3, 3, hc); }
    if (cs === 'pony') { q(12, 3, 2, 1, hc); q(12, 4, 1, 5, L.hair2); }
    const ac = acN(L);
    if (ac === 'bone') { q(4, 0, 8, 3, L.capC); q(1, 3, 4, 1, sh(L.capC, .7)); q(5, 0, 3, 1, lit(L.capC, .35)); }
    if (ac === 'boina') { q(4, 0, 9, 2, L.boC); q(5, -1, 7, 1, L.boC); q(4, 2, 9, 1, sh(L.boC, .7)); }
    if (ac === 'oculos' || ac === 'carlos') { q(4, 5, 3, 1, '#22202a'); q(4, 6, 1, 1, '#22202a'); q(6, 5, 3, 1, '#22202a'); }
    if (ac === 'fones' || ac === 'marina') { q(6, 0, 4, 1, '#22202a'); q(7, 4, 3, 4, ac === 'fones' ? '#d9503f' : '#3a3f4a'); if (ac === 'marina') q(8, 5, 1, 1, '#5ef2a0'); }
    if (ac === 'carlos') q(3, 7, 3, 1, '#8a8378');
    if (ac === 'capuz') { q(5, 0, 8, 2, sh(L.shirt, .85)); q(9, 2, 4, 8, sh(L.shirt, .85)); }
    if (NATAL) { q(5, 10, 6, 2, CACH(L)); q(9, 12, 2, 4, sh(CACH(L), .8)); gorro(q, L, 2); }
  }
  const MOV = [];
  function movel(x, y, w, h, sortY, est, anim) { const c = novoCanvas(w, h), g0 = G; G = c.getContext('2d'); G.translate(-x, -y); est(); G = g0; MOV.push({ x, y, w, h, sortY, img: c, anim }); }
  function sombra(x, y, w, h) { R(x, y, w, h, 'rgba(20,10,8,.28)'); }
  function planta(tx, ty, grande) {
    const x = tx * T, y = ty * T, ph = h32('pl', tx, ty) * 6;
    movel(x - 4, y - 18, 24, 34, y + 15, () => { sombra(x + 2, y + 13, 12, 3); R(x + 3, y + 7, 10, 8, '#a2532f'); R(x + 3, y + 7, 10, 2, '#c46b3c'); R(x + 4, y + 14, 8, 1, '#7a3b22'); R(x + 3, y + 9, 1, 5, '#b85e36'); },
      t => { const s = Math.round(Math.sin(t / 900 + ph)); const fo = ['#2f6b3a', '#3f8a46', '#5aa651', '#7cc46a']; const n = grande ? 34 : 22;
        for (let i = 0; i < n; i++) { const a = i * 2.39996 + ph, r = (grande ? 3 : 2) + (i % (grande ? 7 : 5)), yy = y + 4 - (grande ? 7 : 3) + Math.sin(a) * r * .8, xx = x + 8 + Math.cos(a) * r + (yy < y ? s : 0); R(xx, yy, 2, 1, fo[(i + (yy < y + 1 ? 2 : 0)) % 4]); }
        R(x + 7 + s, y - (grande ? 9 : 4), 1, 2, '#9ad97a'); });
  }
  function mesaTrabalho(k, tx, ty) {
    const x = tx * T, y = ty * T, dono = POR_K[k];
    movel(x, y - 12, 32, 28, y + 15, () => {
      sombra(x + 2, y + 14, 30, 3);
      R(x, y + 1, 32, 9, '#b98557'); R(x, y + 1, 32, 1, '#d6a274'); R(x, y + 2, 32, 1, '#c79466'); for (let i = 0; i < 32; i += 7) P(x + i + (tx % 3), y + 5, '#a97a4f');
      R(x, y + 10, 32, 4, '#7a4f33'); R(x, y + 10, 32, 1, '#5f3c27'); R(x + 1, y + 14, 2, 2, '#4a2e1c'); R(x + 29, y + 14, 2, 2, '#4a2e1c');
      R(x + 22, y + 10, 8, 4, '#8a5c3d'); R(x + 25, y + 11, 2, 1, '#d6a274');
      R(x + 9, y - 10, 15, 11, '#26232b'); R(x + 9, y - 10, 15, 1, '#3d3944'); R(x + 15, y + 1, 3, 2, '#26232b'); R(x + 12, y + 3, 9, 1, '#3d3944');
      R(x + 8, y + 5, 14, 3, '#d7d3cc'); R(x + 8, y + 7, 14, 1, '#a9a49b'); for (let i = 0; i < 6; i++) P(x + 9 + i * 2, y + 6, '#bdb8af');
      R(x + 24, y + 5, 3, 3, '#e9e2d4'); P(x + 25, y + 6, '#9a9488');
      if (dono.dep === 'pauta') { R(x + 1, y + 2, 7, 2, '#e9e2d4'); R(x + 1, y + 4, 7, 2, '#d9d0bd'); R(x + 2, y + 1, 5, 1, '#c2417a'); }
      if (dono.dep === 'arte') { R(x + 1, y + 3, 7, 5, '#2b2f3a'); R(x + 2, y + 4, 5, 3, '#3d4456'); R(x + 6, y + 2, 1, 4, '#e9e2d4'); }
      if (dono.dep === 'som') { R(x + 1, y + 3, 6, 5, '#22202a'); R(x + 2, y + 4, 4, 3, '#3a3f4a'); P(x + 3, y + 5, '#e07fb0'); }
      if (dono.dep === 'montagem') { R(x + 1, y - 6, 7, 7, '#26232b'); R(x + 3, y + 1, 3, 1, '#26232b'); }
      if (dono.dep === 'gabinete') { R(x + 2, y + 3, 4, 5, '#e85d4a'); R(x + 2, y + 3, 4, 1, '#f4c152'); }
      if (dono.dep === 'comercial') { R(x + 1, y + 3, 6, 4, '#e9e2d4'); R(x + 2, y + 4, 4, 1, '#6cc2a3'); R(x + 2, y + 6, 3, 1, '#6cc2a3'); }
      if (dono.dep === 'tiktok') { R(x + 2, y + 1, 3, 6, '#1c1f27'); R(x + 2, y + 2, 3, 3, '#ff5c8a'); }
      if (dono.dep === 'producao') { R(x + 1, y + 2, 6, 6, '#f4d35e'); R(x + 2, y + 3, 4, 1, '#c99a52'); R(x + 2, y + 5, 4, 1, '#c99a52'); }
    }, (t, M) => monitor(x + 10, y - 9, k, t, M));
  }
  function cadeiraVazia(px, py, cor) { R(px - 5, py - 1, 11, 3, 'rgba(20,10,8,.25)'); R(px - 5, py - 13, 10, 8, cor || CAD); R(px - 5, py - 13, 10, 1, CAD3); R(px - 6, py - 6, 12, 3, cor || CAD); R(px - 6, py - 6, 12, 1, CAD3); R(px - 1, py - 3, 2, 2, '#1c1f27'); R(px - 4, py - 1, 8, 1, '#1c1f27'); }
  function construir() {
    MOV.length = 0;
    movel(16, 18, 96, 30, 2 * T + 14, () => {
      R(16, 32, 96, 11, '#d9d2c4'); R(16, 32, 96, 1, '#f1ebdf'); R(16, 43, 96, 5, '#6e5a4a'); R(16, 43, 96, 1, '#8a7260'); for (let i = 0; i < 6; i++) { R(18 + i * 16, 44, 12, 3, '#7c6656'); P(23 + i * 16, 45, '#c9b8a0'); }
      R(22, 18, 14, 15, '#2b2f3a'); R(22, 18, 14, 2, '#454b5c'); R(25, 22, 8, 5, '#14171d'); R(27, 27, 4, 4, '#e9e2d4'); R(27, 27, 4, 1, '#6b4226'); R(34, 21, 1, 2, '#e85d4a');
      R(58, 34, 14, 5, '#9fb1c9'); R(59, 35, 12, 3, '#7a8ba3'); R(63, 26, 2, 8, '#c8ced9'); R(63, 26, 5, 2, '#c8ced9');
      R(88, 22, 20, 11, '#e9e2d4'); R(88, 22, 20, 1, '#fff'); R(90, 24, 12, 7, '#2b2f3a'); R(103, 24, 3, 2, '#5ec8f2'); R(103, 27, 3, 1, '#8a93a3'); R(103, 29, 3, 1, '#8a93a3');
      R(40, 26, 10, 7, '#c46b3c'); R(41, 27, 8, 1, '#e08a50'); R(44, 24, 2, 2, '#6e4529');
      R(76, 28, 6, 5, '#f4d35e'); R(77, 27, 4, 1, '#fff2b0');
    }, (t, M) => {
      if (M.em('cafe')) { R(27, 26 + ((t / 120) | 0) % 4, 1, 1, '#6b4226'); R(34, 21, 1, 2, (t / 300 | 0) % 2 ? '#7bd389' : '#e85d4a'); vapor(29, 24, t); }
      if (M.em('micro')) { R(90, 24, 12, 7, '#f4c152'); R(94 + Math.round(Math.sin(t / 300) * 2), 27, 3, 2, '#e85d4a'); txt('0:' + (30 - ((t / 1000 | 0) % 30)).toString().padStart(2, '0'), 92, 13, '#5ec8f2'); }
    });
    movel(128, 2, 32, 46, 2 * T + 15, () => { sombra(130, 44, 30, 3); R(128, 2, 32, 44, '#dfe6ea'); R(128, 2, 32, 1, '#fff'); R(158, 2, 2, 44, '#b9c3c9'); R(128, 18, 32, 1, '#9aa7af'); R(152, 6, 2, 9, '#8a93a3'); R(152, 22, 2, 12, '#8a93a3'); R(131, 25, 6, 4, '#f2a541'); R(132, 26, 2, 1, '#fff2b0'); P(140, 8, '#e85d4a'); P(143, 9, '#4d8fd1'); },
      (t, M) => { if (M.em('geladeira')) { R(129, 19, 29, 26, '#f6fbff'); R(129, 19, 29, 26, 'rgba(255,250,220,.6)'); R(131, 24, 8, 5, '#e85d4a'); R(142, 24, 6, 8, '#6cc2a3'); R(131, 33, 12, 4, '#f4d35e'); R(147, 33, 8, 6, '#e9e2d4'); R(128, 19, 2, 26, '#9aa7af'); } });
    movel(48, 72, 64, 40, 6 * T + 15, () => {
      sombra(52, 108, 60, 3); R(48, 80, 64, 24, '#a86a3c'); R(48, 80, 64, 1, '#c98a56'); R(48, 81, 64, 1, '#b97a48'); for (let i = 0; i < 4; i++) R(50, 86 + i * 5, 60, 1, '#9a5f35');
      R(48, 104, 64, 4, '#6e4529'); R(50, 108, 3, 3, '#4a2e1c'); R(107, 108, 3, 3, '#4a2e1c'); R(76, 85, 9, 9, '#e9e2d4'); R(78, 87, 5, 5, '#6cc2a3'); P(80, 86, '#e85d4a');
    }, (t, M) => { [['mesa1', 64, 84], ['mesa2', 96, 84], ['mesa3', 64, 98], ['mesa4', 96, 98]].forEach(([id, px, py]) => { if (M.em(id)) { R(px - 5, py, 10, 5, '#f3efe6'); R(px - 4, py + 1, 8, 3, '#e9e2d4'); const fo = h32('prato', id, (t / 60000) | 0); R(px - 3, py + 1, 6, 2, fo < .33 ? '#e85d4a' : fo < .66 ? '#f4d35e' : '#8fbf55'); P(px - 1, py + 1, '#fff2b0'); R(px + 6, py, 2, 4, '#5ec8f2'); vapor(px - 1, py - 2, t + px * 37); } }); });
    planta(1, 8, true); movel(144, 128, 16, 16, 8 * T + 14, () => { R(147, 131, 10, 12, '#4a5568'); R(147, 131, 10, 2, '#6b7a90'); R(148, 134, 8, 1, '#3a4150'); });
    movel(44, 144, 56, 32, 10 * T + 13, () => {
      sombra(46, 172, 54, 3); R(46, 164, 52, 9, '#5b3a22'); R(46, 164, 52, 1, '#7a5034'); R(48, 167, 14, 4, '#3a2416'); R(64, 167, 14, 4, '#3a2416'); R(80, 167, 14, 4, '#3a2416');
      R(52, 160, 14, 5, '#3d4456'); R(52, 160, 14, 1, '#56607a'); R(55, 162, 3, 2, '#e85d4a'); R(60, 162, 3, 2, '#5ec8f2'); R(72, 162, 4, 2, '#2b2f3a');
      R(56, 144, 36, 21, '#15131a'); R(56, 144, 36, 1, '#3a3644'); R(72, 165, 4, 1, '#15131a');
    }, (t, M) => tv(58, 146, 32, 16, t, M));
    movel(28, 192, 88, 20, 13 * T + 2, () => { R(32, 200, 80, 10, '#6d3d5e'); R(32, 200, 80, 1, '#8c5479'); R(34, 203, 76, 1, '#7a4569'); });
    movel(28, 192, 88, 28, 13 * T + 15, () => {
      sombra(32, 218, 82, 3);
      R(32, 208, 80, 11, '#5a2f4e'); R(32, 208, 80, 2, '#7a4569'); for (let i = 0; i < 3; i++) R(50 + i * 16, 209, 1, 8, '#4a2540');
      R(32, 196, 10, 23, '#5a2f4e'); R(32, 196, 10, 2, '#8c5479'); R(102, 196, 10, 23, '#5a2f4e'); R(102, 196, 10, 2, '#8c5479');
      R(36, 199, 6, 5, '#f4d35e'); R(37, 200, 4, 1, '#fff2b0');
    });
    movel(122, 188, 24, 28, 12 * T + 15, () => { sombra(124, 205, 22, 3); R(124, 196, 20, 8, '#2f6b6b'); R(124, 196, 20, 1, '#4a8f8f'); R(124, 203, 20, 9, '#245757'); R(124, 203, 20, 1, '#3c7c7c'); R(122, 192, 5, 19, '#245757'); R(141, 192, 5, 19, '#245757'); R(122, 192, 5, 1, '#4a8f8f'); R(141, 192, 5, 1, '#4a8f8f'); });
    movel(48, 238, 64, 24, 15 * T + 15, () => {
      sombra(52, 258, 60, 3); R(48, 241, 64, 13, '#2f7a4a'); R(48, 241, 64, 1, '#4fa36a'); R(49, 242, 62, 1, '#e9e2d4'); R(49, 252, 62, 1, '#e9e2d4'); R(49, 242, 1, 11, '#e9e2d4'); R(110, 242, 1, 11, '#e9e2d4'); R(49, 247, 62, 1, '#d7e8dc');
      R(79, 238, 2, 16, '#e9e2d4'); R(79, 238, 2, 1, '#fff'); R(48, 254, 64, 3, '#235c38'); R(51, 257, 3, 4, '#2b2f3a'); R(106, 257, 3, 4, '#2b2f3a');
    }, (t, M) => { const a = M.em('pp1'), b = M.em('pp2'); if (a && b) { const ph = (t % 1400) / 1400, dir = Math.floor(t / 1400) % 2, u = dir ? 1 - ph : ph, bx = 50 + u * 60, by = 247 - Math.round(Math.abs(Math.sin(u * Math.PI * 2)) * 5); R(bx, by + 6, 2, 1, 'rgba(0,0,0,.3)'); R(bx, by, 2, 2, '#fff8e0'); } });
    movel(144, 224, 16, 48, 16 * T + 15, () => { sombra(146, 268, 14, 3); R(144, 226, 16, 44, '#6e4529'); R(144, 226, 16, 1, '#8a5a3a'); for (let i = 0; i < 4; i++) { R(145, 230 + i * 10, 14, 1, '#4a2e1c'); for (let j = 0; j < 5; j++) R(146 + j * 3, 231 + i * 10 - (j % 2), 2, 8 + (j % 2), ['#c2417a', '#4d8fd1', '#f4d35e', '#6cc2a3', '#e85d4a', '#e9e2d4'][(i + j) % 6]); } });
    movel(124, 256, 24, 16, 16 * T + 8, () => { R(126, 262, 20, 8, '#e07fb0'); R(127, 260, 18, 4, '#f29ac6'); R(126, 268, 20, 2, '#b85a8a'); });
    movel(112, 152, 16, 24, 10 * T + 14, () => { R(118, 153, 4, 21, '#3a3f4a'); R(115, 172, 10, 2, '#2b2f3a'); R(113, 150, 14, 6, '#f2c26b'); R(113, 150, 14, 1, '#fff2b0'); });
    planta(1, 10, false);
    movel(44, 304, 152, 20, 20 * T + 2, () => { R(48, 314, 144, 8, '#7a2f3a'); R(48, 314, 144, 1, '#a3434f'); for (let i = 0; i < 4; i++) R(52 + i * 32 + 12, 316, 14, 4, '#86343f'); });
    movel(44, 304, 152, 28, 20 * T + 15, () => {
      sombra(48, 330, 146, 3); R(48, 320, 144, 11, '#5e2230'); R(48, 320, 144, 2, '#8a3a48');
      for (let i = 1; i < 4; i++) R(48 + i * 32 + 12, 322, 1, 7, '#4a1a26'); R(44, 310, 6, 21, '#6a2733'); R(44, 310, 6, 2, '#934050'); R(190, 310, 6, 21, '#6a2733'); R(190, 310, 6, 2, '#934050');
    });
    [[16, 288], [224, 288]].forEach(([x, y]) => movel(x, y - 6, 16, 22, y + 15, () => { sombra(x + 2, y + 13, 13, 3); R(x + 2, y - 6, 12, 20, '#1c1f27'); R(x + 2, y - 6, 12, 1, '#3a3f4a'); R(x + 4, y - 3, 8, 7, '#2b2f3a'); R(x + 6, y - 1, 4, 3, '#14171d'); R(x + 5, y + 6, 6, 6, '#2b2f3a'); R(x + 7, y + 8, 2, 2, '#14171d'); }));
    movel(208, 342, 16, 30, 22 * T + 15, () => { sombra(210, 365, 14, 3); R(210, 348, 12, 18, '#c8302f'); R(210, 348, 12, 1, '#e85d4a'); R(211, 342, 10, 8, 'rgba(220,240,255,.55)'); R(211, 342, 10, 1, '#fff'); R(212, 360, 8, 4, '#f4d35e'); },
      t => { for (let i = 0; i < 6; i++) { const u = (t / 90 + i * 37) % 30; P(212 + (i * 3) % 8, 349 - (u % 6), i % 2 ? '#fff2b0' : '#f4d35e'); } });
    planta(1, 22, true);
    Object.keys(POSTO).forEach(k => { if (!k.startsWith('espectador-') && !(PUB && k === 'ceo')) mesaTrabalho(k, POSTO[k][0], POSTO[k][1] - 1); });
    if (PUB) { planta(20, 8, true); planta(21, 8, false); }
    movel(176, 116, 16, 30, 8 * T + 15, () => { sombra(178, 142, 14, 3); R(178, 118, 11, 26, '#1c1f27'); R(178, 118, 11, 1, '#3a3f4a'); R(179, 121, 9, 1, '#2b2f3a'); txt('RTX', 178, 136, '#5a6a5e'); }, (t, M) => { const on = M.trab('finalizador'); for (let i = 0; i < 4; i++) P(186, 123 + i * 3, on ? (i === ((t / 160) | 0) % 4 ? '#9ff2b8' : '#3f8a46') : '#2a3a2e'); });
    movel(416, 36, 32, 28, 3 * T + 15, () => { sombra(418, 60, 30, 3); R(416, 50, 32, 7, '#22202a'); R(416, 50, 32, 1, '#3d3944'); for (let i = 0; i < 14; i++) R(418 + i * 2, 52, 1, 4, '#f3efe6'); for (let i = 0; i < 9; i++) if (i % 3 !== 2) R(419 + i * 3, 52, 1, 2, '#22202a'); R(418, 57, 2, 6, '#3a3f4a'); R(444, 57, 2, 6, '#3a3f4a');
      R(420, 38, 9, 12, '#1c1f27'); R(434, 38, 9, 12, '#1c1f27'); R(422, 40, 5, 4, '#3a3f4a'); R(436, 40, 5, 4, '#3a3f4a'); R(423, 45, 3, 3, '#2b2f3a'); R(437, 45, 3, 3, '#2b2f3a'); },
      (t, M) => { if (M.trab('compositor')) { const b = Math.floor(t / 250) % 2; R(422 - b, 40 - b, 5 + 2 * b, 4 + 2 * b, '#4a4f5a'); R(436 - b, 40 - b, 5 + 2 * b, 4 + 2 * b, '#4a4f5a'); nota(430, 30 - ((t / 80) % 12), t); } });
    /* (22-12) sin el aro de luz del equipo TikTok: ese rincón queda libre */
    movel(432, 168, 16, 24, 11 * T + 15, () => { sombra(434, 188, 14, 3); R(433, 176, 14, 12, '#c8ced9'); R(433, 176, 14, 1, '#eef0f2'); R(435, 179, 10, 2, '#2b2f3a'); R(433, 184, 14, 4, '#9aa3b0'); R(445, 178, 1, 1, '#7bd389'); },
      (t, M) => { if (M.em('impressora')) { const u = Math.min(8, (t / 250) % 12); R(436, 170 + 8 - u, 8, u, '#fff'); R(437, 171 + 8 - u, 5, 1, '#8a93a3'); P(445, 178, (t / 200 | 0) % 2 ? '#7bd389' : '#2a3a2e'); } });
    movel(320, 206, 32, 22, 13 * T + 15, () => { sombra(322, 222, 30, 3); R(320, 208, 32, 12, '#e9e2d4'); R(320, 208, 32, 1, '#fff'); R(322, 210, 28, 8, '#f6f3ea'); [[324, 216], [329, 214], [334, 215], [339, 212], [344, 211]].forEach(([a, b], i, ar) => { if (i) { R(Math.min(a, ar[i - 1][0]), b, Math.abs(a - ar[i - 1][0]) + 1, 1, '#6cc2a3'); } R(a, b, 2, 2, '#1f7a5a'); }); txt('VENDAS', 323, 199 + 12, '#1f3a33'); R(320, 220, 2, 6, '#8a93a3'); R(350, 220, 2, 6, '#8a93a3'); });
    planta(11, 2, true); planta(28, 2, true); planta(28, 16, false); planta(11, 16, true);
    movel(508, 76, 88, 40, 6 * T + 15, () => {
      sombra(512, 108, 84, 3); R(512, 80, 80, 26, '#5a3a5e'); R(512, 80, 80, 1, '#7d5582'); R(513, 81, 78, 1, '#6c4870'); R(512, 106, 80, 4, '#3e2741'); R(514, 110, 3, 3, '#2a1a2c'); R(587, 110, 3, 3, '#2a1a2c');
      [[520, 84], [552, 90], [574, 85], [530, 96], [562, 98]].forEach(([a, b], i) => { R(a, b, 9, 6, '#e9e2d4'); R(a + 1, b + 1, 7, 1, ['#e85d4a', '#4d8fd1', '#f4d35e', '#6cc2a3', '#c2417a'][i]); R(a + 1, b + 3, 5, 1, '#a7b0bf'); });
      R(544, 84, 12, 8, '#2b2f3a'); R(545, 85, 10, 5, '#3d4456'); R(541, 92, 18, 2, '#c8ced9');
    }, (t, M) => { if (M.sala > 0) { R(545, 85, 10, 5, '#14203a'); R(546 + ((t / 300) | 0) % 8, 86, 2, 3, '#f4d35e'); } });
    planta(30, 9, false); planta(38, 9, true);
    movel(608, 170, 16, 32, 12 * T + 15, () => { sombra(608, 198, 16, 3); R(608, 172, 16, 28, '#6e4529'); R(608, 172, 16, 1, '#8a5a3a'); for (let i = 0; i < 3; i++) { R(609, 178 + i * 8, 14, 1, '#4a2e1c'); for (let j = 0; j < 4; j++) R(610 + j * 3, 179 + i * 8 - (j % 2), 2, 6 + (j % 2), ['#c99a52', '#e85d4a', '#4d8fd1', '#f4d35e', '#6cc2a3'][(i * 2 + j) % 5]); } });
    planta(30, 16, true); planta(38, 16, false);
    movel(272, 280, 16, 32, 18 * T + 15, () => { sombra(274, 307, 14, 3); R(275, 292, 10, 16, '#c8ced9'); R(275, 292, 10, 1, '#eef0f2'); R(276, 280, 8, 12, 'rgba(140,200,240,.75)'); R(276, 280, 8, 1, '#e9f6ff'); R(277, 282, 2, 8, 'rgba(255,255,255,.35)'); R(281, 298, 2, 2, '#5ec8f2'); }, (t, M) => { if (M.em('agua')) for (let i = 0; i < 3; i++) P(279 + i, 289 - ((t / 140 + i * 3) % 8), '#e9f6ff'); });
    movel(384, 276, 16, 36, 18 * T + 15, () => { sombra(386, 307, 12, 3); R(391, 280, 2, 28, '#6e4529'); R(386, 306, 12, 2, '#4a2e1c'); R(386, 280, 12, 2, '#6e4529'); R(385, 283, 5, 12, '#c2417a'); R(394, 283, 4, 9, '#4d8fd1'); R(392, 276, 5, 5, '#f4d35e'); });
    movel(432, 348, 48, 14, 22 * T + 2, () => { R(432, 352, 48, 7, '#8a5a3a'); R(432, 352, 48, 1, '#b07a4e'); R(455, 349, 6, 4, '#e9e2d4'); R(456, 350, 4, 1, '#4d8fd1'); });
    movel(432, 356, 48, 14, 22 * T + 15, () => { sombra(434, 367, 46, 2); R(432, 359, 48, 6, '#6e4529'); R(432, 359, 48, 1, '#8a5a3a'); R(434, 365, 2, 3, '#4a2e1c'); R(476, 365, 2, 3, '#4a2e1c'); });
    movel(350, 266, 20, 40, 18 * T + 15, () => { sombra(352, 302, 18, 3); R(352, 270, 16, 33, '#3a2a6a'); R(352, 270, 16, 1, '#6a4ab0'); R(352, 270, 2, 33, '#4a3a8a'); R(354, 268, 12, 5, '#e85d4a'); txt('VHS', 355, 268, '#fff2b0'); R(354, 275, 12, 10, '#0c1016'); R(353, 287, 14, 5, '#2b2340'); R(356, 288, 2, 2, '#e85d4a'); R(361, 288, 2, 2, '#4d8fd1'); R(364, 289, 2, 2, '#f4d35e'); R(354, 293, 12, 9, '#2f2258'); for (let i = 0; i < 5; i++) R(355 + i * 2, 296, 1, 4, ['#e85d4a', '#f2a541', '#f4d35e', '#6cc2a3', '#4d8fd1'][i]); },
      (t, M) => { const X = 354, Y = 275; if (M.em('fliper')) { R(X, Y, 12, 10, '#101838'); for (let i = 0; i < 3; i++) R(X + 1 + ((i * 5 + (t / 90 | 0)) % 10), Y + 1 + i * 3, 2, 1, '#e85d4a'); R(X + 5 + Math.round(Math.sin(t / 300) * 3), Y + 8, 3, 1, '#7bd389'); P(X + 2 + ((t / 50 | 0) % 8), Y + 7 - ((t / 50 | 0) % 6), '#fff2b0'); } else { const on = (t / 600 | 0) % 2; R(X + 1, Y + 3, 10, 3, on ? '#f4d35e' : '#3a2a10'); txt('GO', X + 2, Y + 3, on ? '#3a2a10' : '#f4d35e'); } });
    planta(16, 22, true); planta(34, 22, false); planta(38, 22, true);
    if (NATAL) {
      arvore(528, 350, 46, 74, 21); arvore(392, 238, 28, 46, 14); arvore(544, 254, 26, 40, 15);
      presente(497, 342, 13, 10, '#4d8fd1', '#fff2b0', 21); presente(506, 349, 11, 8, '#d4322e', '#fff8ec', 22); presente(541, 345, 14, 11, '#7a4fc4', '#ffd35e', 21.6); presente(553, 351, 9, 7, '#2f8a4a', '#ff8a7a', 22);
      presente(402, 232, 9, 7, '#d4322e', '#ffd35e', 14.2); presente(552, 247, 9, 7, '#4d8fd1', '#fff8ec', 15.2);
    }
    MOV.sort((a, b) => a.sortY - b.sortY);
  }
  function vapor(x, y, t) { for (let i = 0; i < 3; i++) { const u = ((t / 70) + i * 9) % 16; if (u > 12) continue; R(x + Math.round(Math.sin((t / 260) + i * 2 + u / 3) * 1.5) + i - 1, y - u, 1, 1, `rgba(240,240,250,${(.7 - u / 20).toFixed(2)})`); } }
  function nota(x, y, t) { R(x, y, 1, 5, '#e07fb0'); R(x - 2, y + 4, 3, 2, '#e07fb0'); R(x + 1, y, 2, 1, '#e07fb0'); }
  function monitor(x, y, k, t, M) {
    const e = M.est(k), on = M.presente(k), noite = M.escuro;
    const W2 = 13, H2 = 9;
    if (e === 'work' || e === 'think') { R(x, y, W2, H2, '#0f1d2a'); const sc = (t / 260) | 0; for (let j = 0; j < 5; j++) { const r = (j + sc) % 7; R(x + 1 + (r % 3), y + 1 + j * 2 - (sc % 2 ? 0 : 0), 3 + ((r * 5 + k.length) % 8), 1, ['#5ec8f2', '#6cc2a3', '#f1cc84', '#c9b8f0', '#e07fb0'][(r + k.length) % 5]); } if ((t / 500 | 0) % 2) R(x + 2 + ((t / 260) % 8), y + 7, 2, 1, '#e9f6ff'); }
    else if (e === 'review') { R(x, y, W2, H2, '#101a2a'); for (let j = 0; j < 6; j++) R(x + 1 + (j % 3) * 4, y + 1 + (j / 3 | 0) * 4, 3, 3, j === ((t / 600) | 0) % 6 ? '#f4c152' : '#2f4a6a'); }
    else if (e === 'wait') { R(x, y, W2, H2, '#3a2f10'); R(x + 6, y + 1, 1, 4, '#f4c152'); R(x + 6, y + 6, 1, 1, '#f4c152'); }
    else if (e === 'block') { R(x, y, W2, H2, '#3a1a12'); R(x + 3, y + 4, 7, 1, '#ffd0c0'); }
    else if (e === 'meet') { R(x, y, W2, H2, '#07090d'); P(x + 1, y + H2 - 1, '#b58cf0'); }
    else if (e === 'gone' || (noite && !on)) { R(x, y, W2, H2, '#07090d'); }
    else { R(x, y, W2, H2, '#0c1016'); const u = ((t / 2000) | 0) + k.length; ['#e85d4a', '#f2a541', '#f4d35e', '#6cc2a3', '#4d8fd1'].forEach((c, j) => R(x + 1 + ((u * 3) % 4) + j * 2, y + 2 + (u % 4), 2, 2, c)); }
    R(x, y, W2, 1, 'rgba(255,255,255,.08)');
  }
  function tv(x, y, w, h, t, M) {
    const alguem = M.em('sofa1') || M.em('sofa2') || M.em('sofa3') || M.em('poltrona') || M.em('dorme1') || M.em('dorme2') || M.em('dorme3');
    if (M.escuro && !alguem) { R(x, y, w, h, '#0a0a10'); return; }
    if (M.em('poltrona')) {  R(x, y, w, h, '#1a1440'); R(x, y + h - 3, w, 3, '#5a3a22'); R(x, y + h - 4, w, 1, '#8fbf55'); const u = (t / 60) % (w + 10); R(x + 6, y + 8, 8, 2, '#8fbf55'); R(x + 22, y + 5, 8, 2, '#8fbf55'); const px = x + (u % w), py = y + h - 8 - Math.round(Math.abs(Math.sin(t / 260)) * 6); R(px, py, 3, 4, '#e85d4a'); P(px + 1, py, '#f0c9a6'); R(x + w - 6, y + 2, 4, 4, ((t / 300) | 0) % 2 ? '#f4d35e' : '#f2a541'); return; }
    R(x, y, w, h, '#2a4a8a'); R(x, y + h - 5, w, 5, '#2f6b3a'); for (let i = 0; i < 5; i++) P(x + (i * 7 + ((t / 200) | 0)) % w, y + 1 + (i * 3) % 6, '#fff2b0');
    const c = (t % 6000) / 6000, ry = y + h - 10 - Math.round(Math.max(0, Math.sin(c * Math.PI)) * 9), rx = x + w / 2 - 2;
    R(rx, ry, 4, 6, '#e9e2d4'); R(rx + 1, ry - 1, 2, 1, '#e85d4a'); R(rx - 1, ry + 4, 1, 2, '#e85d4a'); R(rx + 4, ry + 4, 1, 2, '#e85d4a'); if (c > .05 && c < .95) R(rx + 1, ry + 6, 2, 2 + ((t / 80) | 0) % 2, '#f4c152');
  }
  let FUNDO = null;
  const PAREDE = { cozinha: ['#e6ecee', '#c9d3d6', '#9aa7af'], descanso: ['#b9a6cf', '#9f8bb7', '#6f5c86'], cinema: ['#2a1820', '#3a222c', '#1a0e14'], escritorio: ['#dccbaa', '#cbb995', '#7a5236'], criativa: ['#2f2742', '#3a3052', '#1f1a2e'], producao: ['#c9a57e', '#b38f69', '#6e4a33'], hall: ['#bdb6a8', '#a79f90', '#6c665c'] };
  function chao(x, y) {
    const s = SALA[y][x], X = x * T, Y = y * T;
    if (s === 'escritorio' || (s === 'hall' && y === 17)) { if (s === 'hall') { pedra(X, Y); return; } for (let r = 0; r < 4; r++) { const yy = Y + r * 4; const base = ['#a8794d', '#a17248', '#b0825a', '#9c6e45'][Math.floor(h32('tab', Math.floor((X + r * 13) / 32), y, r) * 4)]; R(X, yy, T, 4, base); R(X, yy, T, 1, lit(base, .12)); R(X, yy + 3, T, 1, '#7d5536'); const sx = 32 - ((X + r * 13) % 32); if (sx < T) R(X + sx, yy, 1, 3, '#7d5536'); if (h32('no', x, y, r) < .06) P(X + 5 + r, yy + 2, '#8a5f3c'); } return; }
    if (s === 'cozinha') { for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { const c = (a + b + x + y) % 2 ? '#e3dccd' : '#bfb6a3'; R(X + a * 8, Y + b * 8, 8, 8, c); R(X + a * 8 + 7, Y + b * 8, 1, 8, '#a49b8a'); R(X + a * 8, Y + b * 8 + 7, 8, 1, '#a49b8a'); P(X + a * 8 + 1, Y + b * 8 + 1, lit(c, .3)); } return; }
    if (s === 'descanso') { R(X, Y, T, T, '#3d6b73'); for (let i = 0; i < T; i += 2) for (let j = (i / 2) % 2; j < T; j += 3) P(X + j, Y + i, (i + j + x) % 4 ? '#467780' : '#355f68'); return; }
    if (s === 'cinema') { R(X, Y, T, T, '#4a1d28'); for (let i = 0; i < T; i++) { const d = Math.abs((i % 8) - 4); P(X + 4 + d, Y + i, '#5d2633'); P(X + 11 - d, Y + i, '#5d2633'); } return; }
    if (s === 'criativa') { R(X, Y, T, T, '#463a63'); for (let i = 0; i < T; i += 2) for (let j = (i / 2) % 2; j < T; j += 2) if (h32('cr', X + j, Y + i) < .35) P(X + j, Y + i, '#514471'); return; }
    if (s === 'producao') { for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const c = (i + j + x) % 2 ? '#6e4a33' : '#7a553b'; R(X + j * 8, Y + i * 4, 8, 4, c); R(X + j * 8, Y + i * 4 + 3, 8, 1, '#4f3424'); R(X + j * 8 + ((i + y) % 2 ? 7 : 0), Y + i * 4, 1, 3, '#5a3b28'); } return; }
    pedra(X, Y);
  }
  function meia(x, y, sala, lado) { if (!sala) return; const X = x * T, Y = y * T, s0 = SALA[y][x]; G.save(); G.beginPath(); G.rect(X + (lado ? 11 : 0), Y, 5, T); G.clip(); SALA[y][x] = sala; chao(x, y); SALA[y][x] = s0; G.restore(); }
  function pedra(X, Y) { const c = h32('pd', X, Y) < .5 ? '#8d9097' : '#969aa1'; R(X, Y, T, T, c); R(X, Y, T, 1, '#a9adb4'); R(X, Y, 1, T, '#a3a7ae'); R(X + 15, Y, 1, T, '#6f7279'); R(X, Y + 15, T, 1, '#6f7279'); for (let i = 0; i < 4; i++) P(X + 2 + Math.floor(h32('sp', X, Y, i) * 12), Y + 2 + Math.floor(h32('sq', X, Y, i) * 12), '#7d8087'); }
  const CAP = '#3b2f2c', CAP2 = '#53433d', ESC = '#14100e';
  function fundo() {
    FUNDO = novoCanvas(W, H); const g0 = G; G = FUNDO.getContext('2d');
    R(0, 0, W, H, ESC);
    for (let y = 0; y < NL; y++) for (let x = 0; x < NC; x++) if (!SOL[y][x]) chao(x, y);
    EQUIPES.forEach(([nome, dep, x0, y0, x1, y1]) => { if (PUB && dep === 'gabinete') nome = 'REDES'; const c = DEPC[dep], X = x0 * T + 6, Y = y0 * T + 12, w = (x1 - x0 + 1) * T - 12, h = (y1 - y0 + 1) * T - 14;
      R(X, Y, w, h, sh(c, .38)); R(X + 2, Y + 2, w - 4, h - 4, sh(c, .3)); for (let i = X + 3; i < X + w - 3; i += 4) for (let j = Y + 3; j < Y + h - 3; j += 4) P(i + ((j >> 2) & 1) * 2, j, sh(c, .42)); R(X, Y, w, 1, sh(c, .55));
      R(X, Y + h + 1, txtW(nome) + 6, 8, sh(c, .25)); R(X, Y + h + 8, txtW(nome) + 6, 1, sh(c, .6)); txt(nome, X + 3, Y + h + 2, c); });
    R(26, 186, 92, 38, '#2c5560'); R(28, 188, 88, 34, '#335f6b'); for (let i = 30; i < 114; i += 6) R(i, 190, 2, 30, '#2f5864');
    R(492, 54, 120, 80, '#3d3157'); R(494, 56, 116, 76, '#43375f');
    R(300, 306, 136, 36, '#26324a'); R(302, 308, 132, 32, '#2c3a56'); ['#e85d4a', '#f2a541', '#f4d35e', '#6cc2a3', '#4d8fd1'].forEach((c, i) => R(306 + i * 25, 334, 24, 3, sh(c, .8)));
    R(392, 352, 32, 15, '#6e2a35'); R(394, 354, 28, 11, '#8a3a48'); txt('OLA', 402, 357, '#f1cc84');
    for (let y = 0; y < NL; y++) for (let x = 0; x < NC; x++) {
      if (!SOL[y][x]) continue; const X = x * T, Y = y * T;
      const abaixo = y + 1 < NL && !SOL[y + 1][x], ext = x === 0 || x === NC - 1 || y === NL - 1;
      const pisoV = (xx, yy) => xx > 0 && xx < NC - 1 && !SOL[yy][xx] && !PORTAS.some(([a, b, , o]) => a === xx && b === yy && o === 'h') ? SALA[yy][xx] : '';
      if (y <= 1) { const s = SALA[2][x]; if (s && y === 1) { face(X, 0, T, 32, s, x); } else if (!s && y === 1) { R(X, 0, T, 32, ESC); } continue; }
      if (ext) { R(X, Y, T, T, ESC); continue; }
      const esq = pisoV(x - 1, y), dir = pisoV(x + 1, y);
      if (esq || dir) { R(X, Y, T, T, CAP); meia(x, y, esq, 0); meia(x, y, dir, 1); R(X + 5, Y, 6, T, CAP); R(X + 5, Y, 1, T, CAP2); R(X + 10, Y, 1, T, '#2a201e'); if (abaixo) { const c = (PAREDE[SALA[y + 1][x]] || PAREDE.hall); R(X + 5, Y + 7, 6, 9, c[0]); R(X + 5, Y + 14, 6, 2, sh(c[2], .7)); R(X + 5, Y + 7, 6, 1, CAP2); } continue; }
      if (abaixo) { face(X, Y, T, T, SALA[y + 1][x], x); continue; }
      else { R(X, Y, T, T, CAP); R(X, Y, T, 1, CAP2); }
    }
    R(11, 0, 5, H, CAP); R(11, 0, 1, H, CAP2); R(W - 16, 0, 5, H, CAP); R(W - 12, 0, 1, H, '#2a201e'); R(0, 0, W, 3, CAP); R(12, H - 12, W - 24, 5, CAP); R(12, H - 12, W - 24, 1, CAP2);
    for (let x = 0; x < NC; x++) for (let y = 0; y < NL; y++) if (SOL[y][x] && x > 0 && x < NC - 1 && y > 1 && y < NL - 1 && !(y + 1 < NL && !SOL[y + 1][x]) && !((x > 0 && !SOL[y][x - 1]) || (x < NC - 1 && !SOL[y][x + 1]))) {  }
    PORTAS.forEach(([x, y, s, o]) => { const X = x * T, Y = y * T; if (o === 'v') { R(X + 4, Y - 2, 8, 2, CAP2); R(X + 4, Y + T, 8, 2, CAP2); R(X + 3, Y, 2, T, '#6e4529'); R(X + 11, Y, 2, T, '#6e4529'); } else { R(X + 1, Y, 14, 2, CAP); R(X + 1, Y + 2, 2, 14, '#6e4529'); R(X + 13, Y + 2, 2, 14, '#6e4529'); } });
    R(392, 364, 32, 20, '#3a4a5a'); R(394, 366, 13, 18, 'rgba(160,210,240,.55)'); R(409, 366, 13, 18, 'rgba(160,210,240,.55)'); R(394, 366, 13, 1, '#e9f6ff'); R(407, 366, 2, 18, '#22303c'); R(404, 374, 2, 3, '#c8ced9'); R(410, 374, 2, 3, '#c8ced9');
    rotulo('COZINHA', 114, 106, '#f3efe6', '#3a5a5a'); rotulo('DESCANSO', 17, 149, '#f3efe6', '#4a3a5e'); rotulo('CINEMA DOS ESPECTADORES', 38, 356, '#f1cc84', '#3a1a24'); rotulo('SALA CRIATIVA', 500, 148, '#d9c8ff', '#2a2240'); rotulo('PRODUCAO', 502, 260, '#f1cc84', '#3a2416');
    [['#2a4a8a', '#f4d35e'], ['#3a1a24', '#e85d4a'], ['#1f3a33', '#6cc2a3'], ['#2e2540', '#b58cf0'], ['#3a2e24', '#f2a541']].forEach(([a, b], i) => { const X = 484 + i * 18, Y = 275; R(X, Y, 14, 11, '#6e4529'); R(X + 1, Y + 1, 12, 9, a); R(X + 4, Y + 3, 5, 5, b); R(X + 5, Y + 4, 2, 1, '#fff'); });
    R(594, 272, 12, 16, '#8a6a4a'); R(594, 272, 12, 1, '#b08a64'); R(595, 274, 10, 6, '#7a5a3c'); R(595, 281, 10, 6, '#7a5a3c'); P(603, 281, '#f4d35e'); R(592, 270, 16, 2, '#5a3b28'); R(596, 275, 9, 7, '#e9f6ff'); txt('WC', 597, 276, '#1f3a5a');
    R(16, 4, 96, 10, '#c8d6da'); R(16, 13, 96, 1, '#9aa7af'); for (let i = 0; i < 6; i++) { R(18 + i * 16, 5, 13, 7, '#e9eff1'); R(28 + i * 16, 7, 2, 2, '#9aa7af'); }
    G = g0;
  }
  function rotulo(s, x, y, c, bg) { const w = txtW(s) + 6; if (bg) { R(x, y, w, 9, bg); R(x, y, w, 1, lit(bg, .2)); } txt(s, x + 3, y + 2, c); }
  function face(X, Y, w, h, s, x) {
    const [c1, c2, base] = PAREDE[s] || PAREDE.hall;
    R(X, Y, w, h, c1); R(X, Y, w, 3, CAP); R(X, Y + 3, w, 1, CAP2);
    if (s === 'escritorio' || s === 'producao') { for (let i = X; i < X + w; i += 4) R(i, Y + 4, 1, h - 14, c2); R(X, Y + h - 10, w, 8, base); R(X, Y + h - 10, w, 1, lit(base, .25)); }
    else if (s === 'cozinha') { for (let j = Y + 5; j < Y + h - 3; j += 4) R(X, j, w, 1, c2); for (let j = Y + 5, r = 0; j < Y + h - 3; j += 4, r++) for (let i = X + (r % 2) * 4; i < X + w; i += 8) R(i, j, 1, 4, c2); }
    else if (s === 'cinema') { for (let i = X; i < X + w; i += 3) R(i, Y + 4, 1, h - 6, (i / 3) % 2 ? c2 : c1); }
    else if (s === 'criativa') { R(X, Y + h - 4, w, 2, base); }
    else { R(X, Y + h - 5, w, 3, base); for (let i = X; i < X + w; i += 8) P(i + 3, Y + 7, c2); }
    R(X, Y + h - 2, w, 2, sh(base, .7));
  }
  function ceu(hf, sinal) {
    if (!sinal) return ['#0d1226', '#151c3a', 'noite'];
    if (hf >= 7 && hf < 8.5) return ['#9cc8ef', '#f2c38a', 'manha'];
    if (hf >= 8.5 && hf < 17.5) return ['#6fa8e0', '#a9d2f0', 'dia'];
    if (hf >= 17.5 && hf < 19.5) return ['#e88b5a', '#f2c26b', 'tarde'];
    if (hf >= 19.5 && hf < 21) return ['#3a3f7a', '#c26a5a', 'anoitecer'];
    return ['#141b38', '#223061', 'noite'];
  }
  function janela(X, Y, w, h, t, C) {
    R(X - 2, Y - 2, w + 4, h + 4, '#e9dcc4'); R(X - 2, Y - 2, w + 4, 1, '#fff6e6'); R(X - 2, Y + h + 1, w + 4, 2, '#b8a888');
    for (let j = 0; j < h; j++) R(X, Y + j, w, 1, mix(C[0], C[1], j / h));
    if (C[2] === 'noite' || C[2] === 'anoitecer') { for (let i = 0; i < 6; i++) { const sx = X + Math.floor(h32('st', X, i) * w), sy = Y + Math.floor(h32('sy', X, i) * (h - 6)); P(sx, sy, ((t / 700 + i) | 0) % 5 ? '#f4e9c1' : '#9aa7c9'); } if (X < 300) { R(X + w - 9, Y + 3, 5, 5, '#f4e9c1'); R(X + w - 8, Y + 3, 3, 1, '#fffbe8'); } }
    else { const u = ((t / 400) + X) % (w + 20) - 10; R(X + u, Y + 4, 8, 2, 'rgba(255,255,255,.75)'); R(X + u + 2, Y + 3, 4, 1, 'rgba(255,255,255,.75)'); const u2 = ((t / 650) + X * 3) % (w + 20) - 10; R(X + u2, Y + 9, 6, 1, 'rgba(255,255,255,.55)'); if (C[2] === 'dia') { R(X + 3, Y + 2, 4, 4, '#fff2b0'); } }
    for (let i = 0; i < w; i += 4) { const hh = 3 + Math.floor(h32('sk', X + i) * 6); R(X + i, Y + h - hh, 4, hh, C[2] === 'noite' ? '#1a2040' : mix(C[1], '#4a5a7a', .55)); if (C[2] === 'noite' && h32('lw', X + i) < .5) P(X + i + 1, Y + h - hh + 2, '#f4d35e'); }
    if (NATAL) { for (let i = 0; i < 14; i++) { const v = 90 + h32('nv', X, i) * 70, yy = ((t / v) + h32('ny', X, i) * h) % h, xx = (h32('nx', X, i) * w + Math.sin(t / 900 + i) * 2 + w) % w; P(X + Math.floor(xx), Y + Math.floor(yy), '#ffffff'); } for (let i = 0; i < w; i += 4) { const hh = 3 + Math.floor(h32('sk', X + i) * 6); R(X + i, Y + h - hh, 4, 1, '#eef4ff'); } }
    R(X + Math.floor(w / 2), Y, 1, h, '#e9dcc4'); R(X, Y + Math.floor(h / 2), w, 1, '#e9dcc4');
    if (NATAL) { R(X - 2, Y + h, w + 4, 1, '#ffffff'); for (let i = 0; i < w; i += 3) R(X + i, Y + h - 1 - Math.round(h32('nb', X, i) * 1.4), 3, 2, '#f4f8ff'); }
  }
  function lousa(t, M) {
    const X = 494, Y = 6, w = 116, h = 22, on = M.sala > 0;
    R(X - 2, Y - 2, w + 4, h + 4, '#8a93a3'); R(X - 2, Y - 2, w + 4, 1, '#c8ced9'); R(X, Y, w, h, on ? '#14203a' : '#0f1420'); R(X + 6, Y + h + 2, w - 12, 2, '#5b3a22');
    if (on) {
      txt('CREATIVE ROOM', X + 4, Y + 2, '#f1cc84'); const en = M.ep; if (en) txt('EP ' + en, X + 62, Y + 2, '#5ec8f2'); R(X + w - 7, Y + 2, 3, 3, ((t / 500) | 0) % 2 ? '#e85d4a' : '#5a1a26');
      const n = 5, tw = 20, cur = Math.floor(t / 1800) % n;
      for (let i = 0; i < n; i++) { const tx = X + 4 + i * 22, ty = Y + 10; if (i === cur) R(tx - 1, ty - 1, tw + 2, 11, '#f4c152'); R(tx, ty, tw, 9, ['#2e4a7a', '#4a2e5a', '#2e5a4a', '#5a4a2e', '#3a2e5a'][i]); R(tx, ty + 6, tw, 3, '#1f3a2a'); const mv = i === cur ? (t / 120 | 0) % (tw - 5) : (i * 7) % (tw - 5); R(tx + 1 + mv, ty + 2, 3, 3, '#f4d35e'); if (i < n - 1) P(tx + tw + 1, ty + 4, '#8a93a3'); }
    } else { txt('SALA LIVRE', X + 38, Y + 6, '#4a5668'); ['#e85d4a', '#f2a541', '#f4d35e', '#6cc2a3', '#4d8fd1'].forEach((c, i) => R(X + 33 + i * 10, Y + 14, 10, 1, sh(c, .5))); }
  }
  function quadroProd(t, M) {
    const X = 498, Y = 163, w = 100, h = 12;
    R(X - 2, Y - 2, w + 4, h + 4, '#8a6a4a'); R(X, Y, w, h, '#0d1218'); ['#e85d4a', '#f2a541', '#f4d35e', '#6cc2a3', '#4d8fd1'].forEach((c, i) => R(X + i * 20, Y + h - 1, 20, 1, c));
    const msg = M.quadro; const n = 24; const s = ascii(msg); const off = s.length > n ? Math.floor(t / 280) % (s.length + 6) : 0; const vis = (s + '      ' + s).slice(off, off + n);
    txt(vis, X + 2, Y + 3, '#f1cc84');
  }
  function telaCinema(t, M) {
    const X = 48, Y = 274, w = 160, h = 14, on = M.cine;
    if (!on) { R(X, Y, w, h, '#0c1016'); txt('VHS PIXEL', X + w / 2 - 18, Y + 2, M.escuro ? '#3a3020' : '#f1cc84'); ['#e85d4a', '#f2a541', '#f4d35e', '#6cc2a3', '#4d8fd1'].forEach((c, i) => R(X + w / 2 - 25 + i * 10, Y + 9, 10, 2, M.escuro ? sh(c, .3) : c)); return; }
    R(X, Y, w, h, '#1a2c4a'); R(X, Y + 9, w, 5, '#1f4a33'); R(X, Y + 9, w, 1, '#2f6b3a');
    const bx = X + 6 + (Math.floor(t / 33) * 2) % (w - 16), by = Y + 5 - Math.round(Math.abs(Math.sin(t / 220)) * 4); R(bx - 1, Y + 9, 6, 1, '#163824'); R(bx, by, 4, 4, '#f4d35e'); R(bx, by, 4, 1, '#fff2b0');
    R(X + 2, Y + h - 1, Math.round(((t / 33) % 120) / 120 * (w - 4)), 1, '#e85d4a');
  }
  function relogioParede(t) { const X = 312, Y = 10, d = hora(t), hA = (d.h % 12 + d.m / 60) / 12 * Math.PI * 2, mA = d.m / 60 * Math.PI * 2; R(X - 6, Y - 6, 13, 13, '#6e4529'); R(X - 5, Y - 5, 11, 11, '#f3efe6'); for (let i = 0; i < 12; i += 3) { const a = i / 12 * Math.PI * 2; P(X + Math.round(Math.sin(a) * 4), Y - Math.round(Math.cos(a) * 4), '#8a93a3'); } for (let i = 0; i <= 4; i++) P(X + Math.round(Math.sin(mA) * i), Y - Math.round(Math.cos(mA) * i), '#14171d'); for (let i = 0; i <= 2; i++) P(X + Math.round(Math.sin(hA) * i), Y - Math.round(Math.cos(hA) * i), '#c2417a'); }
  const ICO = { ok: ['......#', '.....##', '#...##.', '##.##..', '.###...', '..#....', '.......'], exc: ['...#...', '..###..', '..###..', '...#...', '...#...', '.......', '...#...'],
    fala: ['#######', '.......', '#####..', '.......', '######.', '.......', '####...'], stop: ['..###..', '.#####.', '#######', '#.....#', '#######', '.#####.', '..###..'],
    ideia: ['..###..', '.#...#.', '.#...#.', '..#.#..', '..###..', '..###..', '...#...'], nota: ['...###.', '...#.#.', '...#.#.', '...#.#.', '.###.#.', '####.#.', '.##....'],
    cor: ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...', '.......'], lupa: ['.###...', '#...#..', '#...#..', '#...#..', '.###...', '....##.', '.....##'],
    pts: ['.......', '.......', '.......', '#.#.#..', '.......', '.......', '.......'], cafe: ['.......', '.#.#...', '#####..', '#####.#', '#####.#', '#####..', '.###...'], play: ['.#.....', '.##....', '.###...', '.####..', '.###...', '.##....', '.#.....'] };
  function bolha(x, y, ico, cor, bg) { x = Math.round(x); y = Math.round(y); bg = bg || '#0d1218'; R(x + 1, y, 11, 11, bg); R(x, y + 1, 13, 9, bg); R(x + 1, y, 11, 1, cor); R(x + 1, y + 10, 11, 1, cor); R(x, y + 1, 1, 9, cor); R(x + 12, y + 1, 1, 9, cor); R(x + 2, y + 11, 3, 1, cor); P(x + 3, y + 12, cor);
    (ICO[ico] || []).forEach((row, j) => { for (let i = 0; i < 7; i++) if (row[i] === '#') P(x + 3 + i, y + 2 + j, cor); }); }
  function zzz(x, y, t) { for (let i = 0; i < 3; i++) { const u = ((t / 900) + i / 3) % 1, a = Math.round(u * 12); const c = `rgba(220,230,255,${(1 - u).toFixed(2)})`; const X = x + Math.round(Math.sin(u * 6 + i) * 2) + i * 2, Y = y - a; R(X, Y, 3, 1, c); P(X + 1, Y + 1, c); R(X, Y + 2, 3, 1, c); } }
  const MUNDO = { em: () => false, est: () => 'idle', presente: () => false, trab: () => false, sala: 0, ep: '', quadro: '', cine: false, escuro: false };
  let ultQuadro = null, hover = null, pontos = [];
  function poseDe(k, st, t) {
    const L = POR_K[k], l = st.l, e = estEm(k, t), ph = h32('fase', k), tt = t / 1000 + ph * 40;
    const o = { dir: st.dir, pose: 'stand', leg: 'st', arm: 'down', head: '', bob: 0, noChair: l.noChair };
    let bol = null, extra = null;
    if (st.anda) { const f = st.passo; o.leg = f === 1 ? 'w1' : f === 3 ? 'w2' : 'st'; o.arm = f === 1 ? 'w1' : f === 3 ? 'w2' : 'down'; o.bob = f % 2 ? 1 : 0; return { o, bol, extra }; }
    o.pose = l.pose === 'stand' ? 'stand' : l.pose; o.dir = l.face;
    const blink = (t + ph * 5000) % 4200 < 140; if (blink) o.head = 'closed';
    const fr = n => Math.floor(t / n);
    switch (l.act) {
      case 'mesa': case 'cinema': {
        if (l.act === 'cinema' && (e === 'work' || e === 'review' || e === 'think')) { o.arm = L.acc === 'lucas' && tt % 20 < 6 ? 'type1' : 'down'; if (L.acc === 'bia') o.arm = (tt % 14 < 2) ? 'type2' : 'down'; extra = 'olhaTela'; break; }
        if (e === 'work') { o.arm = fr(140 + ph * 60) % 2 ? 'type1' : 'type2'; if (tt % 47 < 2.2) o.arm = 'stretch'; }
        else if (e === 'review') { o.arm = fr(700) % 4 === 0 ? 'type1' : 'down'; if (tt % 23 < 1.5) o.head = 'tilt'; }
        else if (e === 'think') { o.arm = 'down'; bol = ['pts', '#c9b8f0']; }
        else if (e === 'wait') { o.arm = 'up'; bol = ['exc', '#f4c152']; }
        else if (e === 'block') { o.arm = 'down'; bol = ['stop', '#ff7a59']; }
        else { o.arm = tt % 30 < 3 ? 'stretch' : (tt % 30 < 18 ? 'down' : 'type1'); if (k === 'ceo') o.arm = 'down'; }
        if (e === 'done' && t - (PES[k].hist[PES[k].hist.length - 1].t || 0) < 600000) bol = ['ok', '#f3efe6'];
        break; }
      case 'cafe': { const dt = (t - st.chegou) / 1000; if (dt < 4) { o.dir = 'up'; } else { o.dir = 'down'; o.arm = tt % 6 < 1.4 ? 'sip' : 'mug'; } break; }
      case 'micro': case 'geladeira': case 'quadros': case 'agua': { o.dir = 'up'; if (l.act === 'agua' && (t - st.chegou) > 3000) { o.dir = 'down'; o.arm = tt % 5 < 1.2 ? 'sip' : 'mug'; } if (l.act === 'quadros' && tt % 9 < 2) o.dir = 'right'; break; }
      case 'janela': { o.dir = tt % 13 < 2 ? 'left' : tt % 17 < 2 ? 'right' : 'up'; if (tt % 11 < 1.5) o.dir = 'down', o.arm = 'mug'; break; }
      case 'comer': { if (o.pose === 'sitDown') o.arm = fr(600 + ph * 200) % 3 === 0 ? 'fork1' : 'fork2'; else o.arm = fr(600 + ph * 200) % 2 ? 'type1' : 'down'; if ((t + ph * 9000) % 9000 < 1800) { o.mouth = fr(200) % 2; } break; }
      case 'tv': o.arm = 'down'; if (tt % 19 < 1.5) o.head = 'tilt'; break;
      case 'dormir': o.head = 'tilt'; extra = 'zzz'; break;
      case 'jogo': o.arm = fr(170) % 2 ? 'ctrl1' : 'ctrl2'; break;
      case 'ler': o.arm = 'book'; if (tt % 15 < 1) o.head = 'closed'; break;
      case 'pingpong': { const par = MUNDO.em(l.par); if (par) { const ph2 = (t % 1400) / 1400, ida = Math.floor(t / 1400) % 2; const meu = l.id === 'pp1' ? (ida ? ph2 > .8 : false) || (!ida && ph2 < .15) : (ida ? ph2 < .15 : ph2 > .8); o.arm = meu ? 'paddle1' : 'paddle2'; } else { o.arm = fr(500) % 2 ? 'paddle1' : 'paddle2'; } break; }
      case 'papo': { const par = MUNDO.em(l.par); const vez = Math.floor((t + h32('papo', l.id) * 3000) / 2600) % 2 === (l.id.endsWith('1') ? 0 : 1); if (par && vez) { o.arm = fr(320) % 2 ? 'gest1' : 'gest2'; o.mouth = fr(180) % 2; if ((t % 2600) < 1400) bol = [['fala', 'ideia', 'cor', 'nota', 'exc'][Math.floor(h32('tema', l.id, Math.floor(t / 2600)) * 5)], '#f1cc84']; } else if (!par) { o.dir = 'down'; o.arm = 'phone'; } break; }
      case 'gato': { o.arm = 'pet'; if (MUNDO.gatoAqui) bol = (t % 3000) < 1500 ? ['cor', '#ff8fb0'] : null; break; }
      case 'impressora': o.arm = 'down'; break;
      case 'arcade': o.arm = fr(150) % 2 ? 'type1' : 'type2'; if (tt % 12 < 1.2) o.arm = 'stretch'; break;
      case 'banco': o.arm = tt % 20 < 12 ? 'phone' : 'down'; break;
      case 'reuniao': {
        const fala = MUNDO.orador === k; if (fala) { o.mouth = fr(170) % 2; o.arm = o.pose === 'sitDown' ? (fr(400) % 2 ? 'gest1' : 'gest2') : o.pose === 'sitSide' ? (fr(400) % 2 ? 'gest1' : 'gest2') : (fr(400) % 2 ? 'gest1' : 'down'); bol = [MUNDO.temaFala, '#b58cf0']; }
        else if (o.pose === 'sitDown' && tt % 13 < 3) o.arm = 'clip';
        break; }
    }
    if (L.acc === 'bia' && o.dir === 'down' && o.arm === 'down' && !st.anda) o.arm = 'clip';
    if (L.acc === 'lucas' && o.dir === 'down' && o.arm === 'down' && !st.anda) o.arm = 'phone';
    return { o, bol, extra };
  }
  function desenhar(tAbs) {
    const t = tAbs ?? relogio(); G = ctx;
    if (!FUNDO) { construir(); fundo(); }
    const d = hora(t), sinal = ultimaSinal, noiteGeral = noiteForcada(t) ?? (!sinal || d.hf >= 23 || d.hf < 7);
    const ST = {}; gente.forEach(p => { ST[p.k] = posicao(p.k, t); });
    const chegado = k => ST[k] && !ST[k].anda && !ST[k].oculto;
    gente.forEach(a => { const A = ST[a.k]; A.ox = 0; A.oy = 0; if (!A.anda) return;
      gente.forEach(b => { if (b.k === a.k) return; const B = ST[b.k]; if (B.oculto || (!B.anda && B.l.pose !== 'stand' && B.l.pose !== 'crouch')) return; if (B.anda && b.k > a.k) return;
        const dx = A.x - B.x, dy = A.y - B.y, d = Math.hypot(dx, dy); if (d >= 14) return; const f = (1 - d / 14) * 7;
        if (A.dir === 'left' || A.dir === 'right') A.oy += (dy < 0 || (dy === 0 && a.k < b.k) ? -f : f) * .7; else A.ox += (dx < 0 || (dx === 0 && a.k < b.k) ? -f : f); }); });
    const lugOcup = {}; gente.forEach(p => { const s = ST[p.k]; if (chegado(p.k)) lugOcup[s.l.id] = p.k; });
    const gato = gatoPos(t);
    MUNDO.em = id => !!lugOcup[id]; MUNDO.est = k => PES[k] ? estEm(k, t) : 'idle'; MUNDO.presente = k => chegado(k) && ST[k].l.id === 'posto:' + k;
    MUNDO.trab = k => PES[k] && MUNDO.presente(k) && ['work', 'review', 'think'].includes(estEm(k, t));
    const naSala = gente.filter(p => chegado(p.k) && ST[p.k].l.act === 'reuniao').map(p => p.k).sort((a, b) => PES[a].reun - PES[b].reun);
    MUNDO.sala = naSala.length; MUNDO.orador = naSala.length ? naSala[Math.floor(t / 2600) % naSala.length] : null; MUNDO.temaFala = ['fala', 'ideia', 'lupa', 'nota', 'play'][Math.floor(t / 2600) % 5];
    MUNDO.cine = gente.some(p => p.dep === 'espectadores' && MUNDO.trab(p.k));
    MUNDO.escuro = noiteGeral; MUNDO.gatoAqui = !gato.anda && gato.onde === 'cama';
    const epN = PUB ? String((JPUB && JPUB.ep) || '') : (() => { const z = EPI && EPI.Sala, m = /\d+/.exec(String((z && z.ep) || (EPI && EPI['Episódio']) || '')); return m ? m[0] : ''; })();
    MUNDO.ep = epN;
    MUNDO.quadro = PUB ? (epN ? 'EP ' + epN + ' EM PRODUCAO' : 'VHS PIXEL STUDIO') : (EPI ? ('EP ' + (EPI['Episódio'] || '') + (EPI.Etapa ? ' · ETAPA ' + EPI.Etapa : '')) : 'VHS PIXEL STUDIO');
    ctx.drawImage(FUNDO, 0, 0);
    const C = ceu(d.hf, sinal);
    janela(66, 6, 36, 20, t, C); janela(244, 6, 40, 20, t, C); janela(340, 6, 40, 20, t, C);
    lousa(t, MUNDO); quadroProd(t, MUNDO); telaCinema(t, MUNDO); relogioParede(t);
    if (NATAL) { parede(t); lampadas(t, false); }
    if (C[2] !== 'noite') { const a = C[2] === 'dia' ? .1 : C[2] === 'anoitecer' ? .05 : .13, cor = C[2] === 'tarde' || C[2] === 'manha' ? `rgba(255,190,120,${a})` : `rgba(255,248,220,${a})`; [[66, 36], [244, 40], [340, 40]].forEach(([X, w]) => { for (let j = 0; j < 40; j++) R(X + Math.round(j * .45), 32 + j, w, 1, cor); }); }
    const dyn = [];
    Object.entries(POSTO).forEach(([k, [x, y]]) => { if (k.startsWith('espectador-') || (PUB && k === 'ceo')) return; const l = LUG['posto:' + k]; if (lugOcup[l.id] !== k) dyn.push({ y: cy(l) + .1, f: () => cadeiraVazia(cx(l), cy(l)) }); });
    REUN.forEach((r, i) => { const l = LUG['reun' + i]; if (r[3] === 'stand' || lugOcup[l.id]) return; dyn.push({ y: cy(l) + .1, f: () => { if (r[3] === 'sitDown') { R(cx(l) - 5, cy(l) - 12, 10, 9, CAD); R(cx(l) - 5, cy(l) - 12, 10, 1, CAD3); } else cadeiraVazia(cx(l), cy(l), '#4a3a5e'); } }); });
    [['mesa1'], ['mesa2'], ['mesa3'], ['mesa4']].forEach(([id]) => { const l = LUG[id]; if (lugOcup[id]) return; dyn.push({ y: cy(l) + .1, f: () => { const X = cx(l), Y = cy(l); R(X - 5, Y - 9, 10, 7, '#8a5a3a'); R(X - 5, Y - 9, 10, 1, '#b07a4e'); R(X - 4, Y - 2, 2, 3, '#4a2e1c'); R(X + 2, Y - 2, 2, 3, '#4a2e1c'); } }); });
    MOV.forEach(m => dyn.push({ y: m.sortY, f: () => { ctx.drawImage(m.img, m.x, m.y); if (m.anim) m.anim(t, MUNDO); } }));
    if (NATAL) ARV.forEach((a, k) => dyn.push({ y: [21, 14, 15][k] * T + 15.05, f: () => luzArvore(t, false, k) }));
    pontos = [];
    gente.forEach(p => {
      const s = ST[p.k]; if (s.oculto) return;
      const { o, bol, extra } = poseDe(p.k, s, t), img = sprite(p, o), X = Math.round(s.x + (s.ox || 0)), Y = Math.round(s.y + (s.oy || 0));
      const sentado = !s.anda && (s.l.pose === 'sitUp' || s.l.pose === 'sitDown' || s.l.pose === 'sitSide');
      dyn.push({ y: Y, f: () => { if (!sentado) R(X - 5, Y - 1, 10, 2, 'rgba(20,10,8,.28)'); ctx.drawImage(img, X - 10, Y - 28); } });
      pontos.push({ k: p.k, x: X, y: Y, bol, extra, s, sent: sentado });
    });
    if (!PUB || true) { const gx = Math.round(gato.x), gy = Math.round(gato.y); dyn.push({ y: gy, f: () => desenhaGato(gx, gy, gato, t) }); }
    dyn.sort((a, b) => a.y - b.y).forEach(o => o.f());
    luz(t, C, noiteGeral, sinal, ST);
    if (NATAL && (noiteGeral || C[2] === 'noite' || C[2] === 'anoitecer')) { const tapa = pontos.filter(q => q.x > 380 && q.y > 236 && q.x < 580); lampadas(t, true); ARV.forEach((a, k) => { if (!tapa.some(q => Math.abs(q.x - a[0]) < a[2] / 2 + 8 && q.y > a[1] && q.y < a[1] + 30)) luzArvore(t, true, k); }); }
    pontos.forEach(pt => { if (pt.extra === 'zzz') zzz(pt.x + 4, pt.y - 24, t); if (pt.bol) bolha(pt.x + 3, pt.y - (pt.sent ? 36 : 39), pt.bol[0], pt.bol[1]); });
    nomes(t);
    ultQuadro = ST;
  }
  function desenhaGato(x, y, g, t) {
    const c = '#e8954a', c2 = '#b8642a', c3 = '#ffd0a0';
    R(x - 5, y - 1, 10, 2, 'rgba(20,10,8,.25)');
    const gt = (hx, hy) => { if (NATAL) { R(hx, hy, 4, 1, '#fff8ec'); R(hx, hy - 1, 3, 1, '#d4322e'); R(hx + 1, hy - 2, 3, 1, '#d4322e'); P(hx + 4, hy - 1, '#ffffff'); } };
    if (g.anda) { const f = g.f, fl = g.dir === 'right' ? 1 : -1; R(x - 4, y - 6, 8, 4, c); R(x - 4, y - 6, 8, 1, c3); R(x - 4 + (f ? 1 : 0), y - 2, 1, 2, c2); R(x + 2 - (f ? 1 : 0), y - 2, 1, 2, c2); const hx2 = fl > 0 ? x + 3 : x - 7; R(hx2, y - 9, 4, 4, c); P(hx2 + (fl > 0 ? 0 : 3), y - 10, c2); P(hx2 + (fl > 0 ? 3 : 0), y - 10, c2); P(hx2 + (fl > 0 ? 2 : 1), y - 8, INK); gt(hx2, y - 10); const tx = fl > 0 ? x - 6 : x + 4; R(tx, y - 8 + f, 2, 1, c2); R(tx + (fl > 0 ? 0 : 1), y - 7, 1, 2, c); return; }
    if (g.onde === 'cama' || MUNDO.escuro) { R(x - 6, y - 3, 12, 4, '#7a4fc4'); R(x - 6, y - 3, 12, 1, '#9a73e0'); R(x - 4, y - 6, 8, 4, c); R(x - 4, y - 6, 8, 1, c3); R(x + 1, y - 7, 4, 3, c); P(x + 2, y - 8, c2); P(x + 4, y - 8, c2); R(x - 5, y - 3, 6, 1, c2); zzz(x + 3, y - 10, t * .7); return; }
    R(x - 3, y - 6, 6, 6, c); R(x - 3, y - 6, 6, 1, c3); R(x - 3, y - 10, 5, 4, c); P(x - 3, y - 11, c2); P(x + 1, y - 11, c2); P(x - 2, y - 8, INK); P(x, y - 8, INK); P(x - 1, y - 7, '#ff8fb0'); gt(x - 3, y - 11); const sw = Math.round(Math.sin(t / 400) * 2); R(x + 3, y - 3 + Math.min(0, sw), 2, 1, c2); R(x + 4, y - 5 + sw, 1, 3, c2);
  }
  let VEU = null;
  function luz(t, C, noite, sinal, ST) {
    let a = 0; if (!sinal) a = .72; else if (noite || C[2] === 'noite') a = .66; else if (C[2] === 'anoitecer') a = .36; else if (C[2] === 'tarde') a = .1;
    if (a <= 0) return;
    if (!VEU) VEU = novoCanvas(W, H); const v = VEU.getContext('2d'); v.globalCompositeOperation = 'source-over'; v.clearRect(0, 0, W, H); v.fillStyle = `rgba(10,12,34,${a})`; v.fillRect(0, 0, W, H);
    v.globalCompositeOperation = 'destination-out';
    const poca = (x, y, r, f) => { for (let i = 3; i >= 1; i--) { v.fillStyle = `rgba(0,0,0,${(f * (4 - i) / 3 * .5).toFixed(3)})`; const rr = r * i / 3; v.beginPath(); for (let yy = -rr; yy <= rr; yy += 2) { const ww = Math.round(Math.sqrt(Math.max(0, rr * rr - yy * yy))); v.rect(Math.round(x - ww), Math.round(y + yy), ww * 2, 2); } v.fill(); } };
    const acord = Object.values(ST).filter(q => !q.oculto && !(q.l.act === 'dormir' && !q.anda));
    Object.entries(ROOMS).forEach(([s, [x0, y0, x1, y1]]) => { const n = acord.filter(q => Math.floor(q.x / T) >= x0 && Math.floor(q.x / T) <= x1 && Math.floor((q.y - 5) / T) >= y0 && Math.floor((q.y - 5) / T) <= y1).length; if (sinal && (n >= 2 || (n >= 1 && !noite))) { v.fillStyle = 'rgba(0,0,0,.4)'; v.fillRect(x0 * T, (y0 - (y0 === 2 ? 2 : 1)) * T, (x1 - x0 + 1) * T, (y1 - y0 + 2) * T); } });
    acord.forEach(q => poca(q.x, q.y - 10, 18, .55));
    Object.entries(POSTO).forEach(([k, [x, y]]) => { if (!PES[k] || k.startsWith('espectador-')) return; const e = estEm(k, t); if (['work', 'review', 'think', 'wait', 'block'].includes(e)) poca(x * T + 16, y * T - 12, 26, .9); });
    if (MUNDO.cine) poca(128, 300, 60, .7); poca(74, 158, 22, .5); poca(560, 20, 30, MUNDO.sala ? .8 : .2); poca(408, 374, 14, .5);
    ctx.drawImage(VEU, 0, 0);
  }
  function nomes(t) {
    if (opts.nomes === false) return;
    const placas = [];
    pontos.slice().sort((a, b) => a.x - b.x).forEach(pt => {
      const p = POR_K[pt.k], s = ascii((opts.rotulo && opts.rotulo(pt.k)) || p.curto), w = txtW(s) + 4, est = estEm(pt.k, t), cor = { work: '#5ec8f2', think: '#5ec8f2', review: '#e070c8', meet: '#b58cf0', wait: '#f4c152', block: '#ff7a59', done: '#f3efe6', idle: '#7bd389', gone: '#8a93a3' }[est] || '#7bd389';
      let x = Math.round(pt.x - w / 2), y = pt.y + 2;
      for (let tent = 0; tent < 3; tent++) { if (!placas.some(q => x < q.x + q.w + 1 && q.x < x + w + 1 && y < q.y + 8 && q.y < y + 8)) break; y += 8; }
      placas.push({ x, y, w, cor, s, k: pt.k });
    });
    placas.forEach(q => { R(q.x, q.y, q.w, 7, 'rgba(13,18,24,.82)'); R(q.x, q.y + 6, q.w, 1, q.cor); txt(q.s, q.x + 2, q.y + 1, hover === q.k ? '#fff2b0' : '#f3e9d6'); });
    if (hover) { const pt = pontos.find(z => z.k === hover); if (pt) { const y = pt.y - (pt.sent ? 27 : 30); R(pt.x - 1, y - 3, 3, 1, '#fff2b0'); P(pt.x, y - 2, '#fff2b0'); } }
  }
  let raf = 0, ult = 0, vivo = true;
  function ciclo(ts) { raf = 0; if (!vivo) return; const passo = reduz() ? 1000 : 1000 / 30; if (ts - ult >= passo - 2) { ult = ts; if (lido) desenhar(); } if (!document.hidden) raf = requestAnimationFrame(ciclo); }
  const iniciar = () => { if (!raf && !opts.manual) raf = requestAnimationFrame(ciclo); };
  const aoVer = () => { if (!document.hidden && vivo) iniciar(); };
  document.addEventListener('visibilitychange', aoVer);
  let tick = setInterval(() => { if (temDados) ingerir(); }, 5000);
  function quem(ev) { const r = canvas.getBoundingClientRect(), x = (ev.clientX - r.left) * W / r.width, y = (ev.clientY - r.top) * H / r.height; let best = null, bd = 1e9; pontos.forEach(pt => { const top = pt.y - (pt.sent ? 25 : 28); if (x >= pt.x - 8 && x <= pt.x + 8 && y >= top && y <= pt.y + 9) { const dd = Math.abs(pt.y - y); if (dd < bd || pt.y > (best ? best.y : -1)) { best = pt; bd = dd; } } }); return best ? best.k : null; }
  const aoMover = ev => { const k = quem(ev); if (k !== hover) { hover = k; canvas.style.cursor = k ? 'pointer' : ''; } };
  const aoSair = () => { hover = null; canvas.style.cursor = ''; };
  const aoClicar = ev => { const k = quem(ev); if (k && opts.onPick) opts.onPick(k); };
  canvas.addEventListener('pointermove', aoMover); canvas.addEventListener('pointerleave', aoSair); canvas.addEventListener('click', aoClicar);
  iniciar();
  return {
    W, H, elenco: gente.map(p => ({ k: p.k, curto: p.curto, dep: p.dep })),
    dados(rows, ep) { ROWS = {}; Object.entries(rows || {}).forEach(([k, r]) => { ROWS[String((r && r.Chave) || k).trim()] = r; }); EPI = ep || null; temDados = true; ingerir(); if (!ultimaSinal) this.sinal(true); },
    publico(json) { JPUB = json || null; temDados = true; ingerir(); },
    sinal(ok) { ok = !!ok; if (ok === ultimaSinal) return; ultimaSinal = ok; noiteH.push({ t: relogio(), v: ok ? null : true }); },
    noite(v) { noiteH.push({ t: relogio(), v: v === true ? true : v === false ? false : null }); },
    estados() { const t = relogio(); return gente.map(p => { const s = ultQuadro && ultQuadro[p.k]; return { k: p.k, curto: p.curto, estado: PES[p.k].nome, atividade: PES[p.k].ativ, onde: s ? (s.oculto ? 'fora' : s.anda ? 'andando' : s.l.act) : '' }; }); },
    desenhar(ms) { if (temDados && !lido) ingerir(); desenhar(ms); },
    reingerir() { if (temDados) ingerir(); },
    parar() { vivo = false; clearInterval(tick); if (raf) cancelAnimationFrame(raf); raf = 0; document.removeEventListener('visibilitychange', aoVer); canvas.removeEventListener('pointermove', aoMover); canvas.removeEventListener('pointerleave', aoSair); canvas.removeEventListener('click', aoClicar); },
    iniciar() { if (tick) iniciar(); }
  };
}
raiz.EscritorioVivo = { criar, W, H, elenco: ELENCO.map(p => ({ k: p.k, curto: p.curto, dep: p.dep })) };
})(typeof window !== 'undefined' ? window : globalThis);
