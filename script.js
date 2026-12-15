// ---- change these --------------------------------------------------------
const SMALL = "I Love You";      // the tiny text the heart is made of
const BIG = "I love you";        // the large text on both sides

// ---- loudness and note times measured from the song ----------------------
const BEAT = {"fps": 15, "env": "00000000000cTNDEGE@=96434Eooe]WPI@:57;===RLJDKNGB<7678;<?>PQJGA?@A=:;988::77888888@ojd\\URJHDA@><;::;::::9;<;=Anoi\\TSSMGGFDB@>>>>==<<<<;;<<<<;::988877678:899:87876665555555556_ND?=99787754looog[SIB:69?UOMKRSJDCA>:::MMGC@CDDBBA@><<<:::65EVRTNKI@=<;877666665655?ki[RNNNJFCA?==<<;;;:9;;;99998888776666766656656655454333333344XeFE:9:745565Bo_G>>?>;88998[omb[RI@<;:>@>=UYBA?A;78777667789:997Co]TPNNLGDFEDCA@<9bobVQOPNONKJIEDCB?=;:99877665545=ljcZQLIFEC@?>===;U\\TPLJJHHGFECBA?>==<<=;;98776666666YgohaZUSOJIEB@==;L`XPIFFEDECB@@>;:977OVODoo`JOXSC<IPW^_PICA@@@<:9778BJJEaRABDCCA@A@?=<<<;:8767899:753455665554444444457543322222222223323[MKDCCA??;5554ooi_WOE>:77;ATJMKSLA?<:8767TUJHDFGHC@@=<=;;;;9667@a\\\\XQFCB?;989989:;:989QTMGGIHCBB><:8777877776666567655666666556654444444433433333AdSQJJIE<8:<=ooooh[QE>99>ZSSS][MBA>;::_VTMGINMLJIDB><=;:KUUUQLD@=<=<;:::;:9888988CEB>>>=;::778985676556555665555556545544322233345_eIMA9;:57655ioR;>A@@:87878oooibVMC=<=?BBA>CbTHDA::78888889:9:988bWNLIHEA??@?>=;9LkXQJHHGGFDED@?=;::98776665554S]^TNIGCA><;:::::Xl]TNLKJJJIIIEB@=<:878777677888888998898:f^XVSNLJHFDBA??=@UTMIEGHGGFEDB@><=;;WoTiOoooPjooS@ASWYXQGADFGC@=:8777866444[b^[[XRPNLLKIGEA><:::;;:98778876554334334334446766666665555555444444333336@;:8:;977665433Aod\\TLE?:747:<;:LDFAHF@<<:87689:;:A>?;:;<=:87779976666666WMHEA=?::99978787DONHDAAA=:99987777555545555554444@S_SDA<<==>><:9999899Rgb[SNLEA=:;IAA=<HXN[Toooi[iaoe_\\TMKHGEBA?@>=<HOMFDDC@=<:::9989888888888887788887=BB998<;78888876=ood_\\YZWVVTQNJZoooodldUVPDB=:;<::978788777=?>>=;;9888877655W[SLIHHGHFFEB@=;:87666666554VmMRTLHIFDA<:9898788bk`YUQNMMMKJHFEC@?=>=;;9887555^\\JMTRKGCBDA?<::87758GEB????????>=<;9876775554444iQA?B\\LIICG@HHDA?=;::9754444444@B><=<<<=<<<;:9876556444454222222Wof[VOLIHFCECAA?>=ZWSLKGFB?<::;989986667776776H^aSGBAAA@??>==<IlcZROKEA=9:<=<<<:988;9888U]MME;;oooibYWVOMLJGFQmi^URRQLIFDBB?>==;;;;;;;:::9:9999SY[KEJMKKIGDB?=Yoojb_[VPLIIHGEDCB@><::;DCDFHIE@?>;;FQQJJFDE@B?=<998CSMJHFFFEEEDCB@><:99987loooojoooonfaXTNHC@?>>=@ECBA@ABA@??>><;:99897988999:boUNSY\\SMJJHGC?><;9888IGDB@>>>>>>=<;;:989887767765444443333333>=>97556875442122248766555555554444321222232211121111111111114221211A?=;88876432323mod\\SJE>;669<DB@@AE@9997766689CDCC????>;:8867864544455566aRPJEE>=<:765555666554565677677766533LNHA>=>;886665556555566656655444434334464433334JCB<>==<:544Sf_UOHE>96479:GCBADHGA>=976568NFGDBCCA@=;8766886565555567[\\UPPOHFCA>:666689:9978AbYSMKJJEA?=<:99:;:889977888888777766666756655555445533333VO==986655554NoX?8;<><866668:loe^WNG@><==FXGF@=<:8766655567899898iiXTONLIDCDA?@@AA@[oh[YVTOQROLIGDCA??><<<;:::9988776RnobZSOIFDCA@?>>>>VMIECCCCCBAA@>=<;::::9:::;<=;;<;:::88877776Qooga^YSPMMIEB@?==;;:9GLIFDBBBBCCBA@><;98779`SMaoZCEMMG>DPTOLHFFC@@@?<:877667CYU\\O[QJGGFFFEDDB@=<=<;:87667776433348GUjYI<HC@;:;>=>;8667875444555443333333333333333333332222222212111111MJD>;><>@=;854Rke[SMF=8747::9FAEEEH?:<97766799988CD?=<=>=;98996555566666655445445566544KLLJGFD=;998655445555545556767877<WSMFFFC@>>=;:99988776677777765544332233345434443344444336897444332222222229KIC@B?><;:987665555555444432222212222222222;GFF?ABDDA@???>?>??>><;:9865555555544433322220000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "onsets": [0.72, 1.7, 2.72, 3.88, 4.6, 5.5, 6.66, 7.31, 8.08, 9.61, 10.12, 10.54, 11.59, 12.49, 13.33, 14.28, 15.7, 16.56, 17.23, 18.02, 18.48, 19.11, 19.76, 20.22, 20.64, 21.41, 22.29, 23.22, 24.2, 25.08, 25.7, 26.87, 27.93, 29.05, 30.21, 30.93, 31.46, 32.53, 33.67, 35.02, 35.99, 37.08, 38.24, 38.96, 39.45, 40.36, 41.66, 42.59, 43.44, 44.42, 45.91, 47.39, 48.27, 48.67, 49.18, 49.95, 50.62, 51.36, 52.2, 52.99, 53.87, 55.1, 56.73, 57.33, 58.07, 58.4, 59.14, 60.0, 60.88, 61.81, 62.9, 63.79, 64.32, 65.43, 66.13, 66.55, 67.41, 67.99, 68.57, 69.2, 69.52, 69.92, 70.52, 71.24, 72.35, 73.98, 75.09, 75.65, 76.25, 77.46, 78.55, 79.34, 80.16, 81.18, 82.25, 83.24, 84.45, 85.45, 85.98, 87.17, 88.42, 88.79, 89.35, 89.93, 90.77, 91.51, 91.9, 92.62, 93.81, 94.39, 94.97, 96.13, 96.66, 97.25, 98.24, 99.54, 100.1, 101.19, 101.84, 102.14, 103.07, 104.4, 105.42, 105.81, 106.39, 107.76, 108.69, 109.11, 109.64, 109.97, 110.36, 111.71, 112.45, 113.03, 113.43, 113.96, 115.12, 115.96, 117.01, 118.12, 119.07, 119.81, 120.28, 121.23, 122.09, 122.58, 123.44, 124.48, 125.16, 126.08, 126.87, 127.94, 129.47, 129.94, 131.03, 131.84, 132.38, 132.96, 134.4, 134.93, 135.58, 136.07, 137.09, 138.3, 139.11, 139.88, 140.25, 140.55, 141.62, 142.59, 143.48, 144.64, 145.8, 146.38, 147.52, 148.0, 148.86, 149.44, 149.82, 150.19, 150.51, 151.42, 152.0, 152.83, 153.74, 154.81, 155.67, 156.57, 157.64, 158.17, 158.89, 159.45, 159.8, 160.57, 161.33, 161.98, 162.89, 163.93, 164.77, 166.35, 167.53, 168.11, 168.51, 168.95, 169.83, 170.99, 171.71, 172.32, 172.76, 173.22, 173.89, 175.33, 176.22, 177.03, 177.98, 179.03, 180.3, 180.84, 181.63, 182.97, 183.67, 184.32, 184.95, 185.27, 186.08, 187.04, 187.99, 189.36, 190.5, 191.05, 191.89, 193.03, 193.4, 194.1, 194.86, 195.19, 195.79, 196.56, 197.07, 197.88, 198.18, 199.11, 199.41, 200.16, 200.74, 201.22, 202.01, 203.38, 203.76, 204.89, 205.45, 207.63, 207.96, 208.47, 208.96, 209.84, 210.21, 210.65, 211.05]};

// ---- timing in seconds -----------------------------------------------------
const RISE = 1.3, TRACE = [1.5, 5.0], FILL = [5.6, 8.9], WORDS = [9.3, 10.8];

const cv = document.getElementById('scene'), ctx = cv.getContext('2d');
const playButton = document.getElementById('play'), replay = document.getElementById('replay');
const audio = document.getElementById('song');
const make = () => document.createElement('canvas');
const soft = make(), sx = soft.getContext('2d');         // blurred copies for the glow
const softer = make(), rx = softer.getContext('2d');
const halo = make(), hx = halo.getContext('2d');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TAU = Math.PI * 2, TILT = .065;
const HEART_MID = -3;            // middle of the curve, used when filling inwards

let W = 0, H = 0, D = 1, unit = 0, hw = 0, depth = 0, cx = 0, cy = 0;
let stamps = [], path = [], sparks = [], floor = [], shimmer = [], sprites = new Map(), bigText = null;
let started = false, t = 0, last = 0, burstDone = false, flashDone = false;
let pulse = 0, energy = 0, heard = 0, slow = 0, frames = 0;
// how the heart is turned
let yaw = 0, pitch = 0, spin = 0, zoom = 1, idle = 9, swayClock = 0;
let cosY = 1, sinY = 0, cosP = 1, sinP = 0, scale = 1;

const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const phase = (from, to) => clamp((t - from) / (to - from), 0, 1);
const smooth = k => k * k * (3 - 2 * k);
const pick = a => a[Math.random() * a.length | 0];

// the heart curve, a from 0 (top dip) to PI (bottom tip) on the right side
const curve = a => [16 * Math.pow(Math.sin(a), 3),
  13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)];
// heart units to pixels around the centre of the heart
const local = (x, y) => [x * unit, (-6 - y) * unit];

function buildCurve() {
  const raw = [];
  let length = 0, prev = curve(0);
  for (let i = 0; i <= 600; i++) {
    const p = curve(i / 600 * Math.PI);
    length += Math.hypot(p[0] - prev[0], p[1] - prev[1]);
    raw.push([length, p]);
    prev = p;
  }
  path = [];                     // evenly spaced points, so the comets keep a steady speed
  for (let i = 0, j = 0; i <= 300; i++) {
    const want = length * i / 300;
    while (j < 600 && raw[j][0] < want) j++;
    path.push(raw[j][1]);
  }
}
const along = u => path[Math.round(clamp(u, 0, 1) * 300)];

// distance from the middle to the edge for every direction
const reach = new Array(360).fill(0);
for (let i = 0; i <= 4000; i++) {
  const [x, y] = curve(i / 4000 * TAU);
  const k = (Math.round(Math.atan2(y - HEART_MID, x) / TAU * 360) + 360) % 360;
  reach[k] = Math.max(reach[k], Math.hypot(x, y - HEART_MID));
}
for (let i = 0; i < 720; i++) if (!reach[i % 360]) reach[i % 360] = reach[(i + 359) % 360];
const depthOf = (x, y) => Math.hypot(x, y - HEART_MID) /
  reach[(Math.round(Math.atan2(y - HEART_MID, x) / TAU * 360) + 360) % 360];

function heartPath(g, size = 1) {
  const [, my] = local(0, HEART_MID);
  for (let i = 0; i <= 160; i++) {
    const [x, y] = local(...curve(i / 160 * TAU));
    const px = x * size, py = my + (y - my) * size;
    i ? g.lineTo(px, py) : g.moveTo(px, py);
  }
  g.closePath();
}

// each line of text is drawn once, then reused
function sprite(text, size, color) {
  const key = text + size + color;
  let s = sprites.get(key);
  if (s) return s;
  const c = make(), g = c.getContext('2d');
  const font = `bold ${size}px Consolas, Menlo, "Roboto Mono", monospace`;
  g.font = font;
  const w = Math.ceil(g.measureText(text).width) + 2, h = Math.ceil(size * 1.5);
  c.width = Math.ceil(w * D); c.height = Math.ceil(h * D);
  g.scale(D, D);
  g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = color;
  g.fillText(text, w / 2, h / 2);
  s = {c, w, h};
  sprites.set(key, s);
  return s;
}

function addStamp(x, y, Z, edge, when) {
  const roll = Math.random(), base = hw / 350;
  const big = roll < .035;
  const text = roll > .985 ? '♥' : roll > .9 ? 'Love You' : SMALL;
  const size = Math.round((big ? rand(8, 9.5) : edge ? rand(4.2, 6) : rand(4.5, 7)) * base * 2) / 2;
  const color = big ? '#fbefff' : edge ? pick(['#e9c4ff', '#cf95ff', '#b07aff', '#f4c8f6'])
    : pick(['#a893ff', '#bba6ff', '#8b72ee', '#d4c4ff']);
  const alpha = big ? (edge ? .95 : .75) : edge ? rand(.55, .9) : rand(.25, .65);
  const [X, Y] = local(x, y);
  stamps.push({X, Y, Z, text, size, img: sprite(text, size, color), alpha, edge, when, px: 0, py: 0, pz: 0, k: 1});
}

function buildText() {
  stamps = []; sprites = new Map();
  const band = 1.8;
  for (const side of [1, -1]) {
    for (let i = 0; i <= 300; i++) {
      const [x, y] = along(i / 300);
      const d = Math.hypot(x, y - HEART_MID), inward = rand(-.15, 1) * band;
      addStamp(side * (x - x / d * inward), y - (y - HEART_MID) / d * inward, rand(-.9, .9) * unit, true, i / 300);
    }
  }
  // the puffy front and back faces
  for (const face of [1, -1]) {
    for (let n = 0; n < 480; ) {
      const x = rand(-16, 16), y = rand(-17, 13), s = depthOf(x, y);
      if (s > .93) continue;
      const bulge = Math.pow(1 - s * s, .55) * depth;
      addStamp(x, y, face * bulge * rand(.9, 1.05), s > .8 && Math.random() < .7, s + rand(-.04, .04));
      stamps[stamps.length - 1].inner = true;
      n++;
    }
  }
}

function buildBigText() {
  const c = make(), g = c.getContext('2d');
  const serif = s => `${s}px "Times New Roman", Tinos, Georgia, serif`;
  g.font = serif(100);
  const size = 100 * hw * .57 / g.measureText(BIG).width;
  const w = hw * .57 + 60, h = size * 1.4 + 60;
  c.width = Math.ceil(w * D); c.height = Math.ceil(h * D);
  g.scale(D, D);
  g.font = serif(size); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffeefe';
  for (const [color, blur] of [['#24107a', 16], ['#24107a', 10], ['#f0b0ff', 9]]) {
    g.shadowColor = color; g.shadowBlur = blur * D; g.fillText(BIG, w / 2, h / 2);
  }
  bigText = {c, w, h};
}

function sharpness(value) {
  D = value;
  cv.width = W * D; cv.height = H * D;
  ctx.setTransform(D, 0, 0, D, 0, 0);
  soft.width = Math.max(1, cv.width >> 2); soft.height = Math.max(1, cv.height >> 2);
  softer.width = Math.max(1, soft.width / 3 | 0); softer.height = Math.max(1, soft.height / 3 | 0);
}

function resize() {
  const w = innerWidth, h = innerHeight;
  if (w === W && Math.abs(h - H) < 60) return;
  W = w; H = h; D = Math.min(2, devicePixelRatio || 1);
  hw = Math.min(W * .84, H * .52, 640);
  unit = hw / 32; depth = hw * .18;
  cx = W / 2; cy = H * .41;
  sharpness(D);

  // the outer halo is drawn once: a blurred heart with its middle cut away
  const HW = hw * 1.8, HD = D / 2;
  halo.width = halo.height = Math.round(HW * HD);
  hx.setTransform(HD, 0, 0, HD, HW / 2 * HD, HW / 2 * HD);
  hx.fillStyle = '#3d20e8'; hx.shadowColor = '#3d20e8';
  for (const blur of [.2, .09, .04]) {
    hx.shadowBlur = hw * blur * HD;
    hx.beginPath(); heartPath(hx, 1.01); hx.fill();
  }
  hx.shadowBlur = 0;
  hx.globalCompositeOperation = 'destination-out';
  hx.beginPath(); heartPath(hx, .93); hx.fill();
  hx.globalCompositeOperation = 'source-over';

  floor = [];
  for (let r = 0; r < 5; r++)
    for (let i = -1; i < 8; i++)
      floor.push({x: (i + (r % 2) * .5 + rand(.2, .5)) * W / 7, y: H * (.72 + r * .045) + rand(-5, 5),
        r: rand(.8, 1.6) * (1 + r * .12), p: rand(0, TAU)});

  buildCurve();
  buildText();
  buildBigText();
}

// ---- 3D -----------------------------------------------------------------
// turns a point of the heart and returns [x, y, depth, size] relative to the centre
function project(X, Y, Z) {
  const x1 = X * cosY + Z * sinY, z1 = Z * cosY - X * sinY;
  const y2 = Y * cosP - z1 * sinP, z2 = Y * sinP + z1 * cosP;
  const F = hw * 2.8, p = F / (F - z2) * scale;
  return [x1 * p, y2 * p, z2, p];
}

function glowBall(x, y, r, a) {
  const c = ctx.createRadialGradient(x, y, 0, x, y, r);
  c.addColorStop(0, `rgba(255,255,255,${a})`);
  c.addColorStop(.18, `rgba(196,150,255,${a * .95})`);
  c.addColorStop(.45, `rgba(70,40,235,${a * .55})`);
  c.addColorStop(1, 'rgba(50,20,200,0)');
  ctx.fillStyle = c;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

function burst(x, y, n, speed) {
  for (let i = 0; i < n; i++) {
    const a = rand(0, TAU), v = rand(speed * .25, speed);
    sparks.push({x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: rand(.5, 1.1)});
  }
  if (sparks.length > 300) sparks.splice(0, sparks.length - 300);
}

// ---- drawing ------------------------------------------------------------
function drawFloor(now) {
  ctx.fillStyle = '#b23ce8';
  for (const f of floor) {
    ctx.globalAlpha = .1 + .22 * Math.pow(Math.sin(now * .9 + f.p), 2) + pulse * .12;
    const x = f.x - Math.sin(yaw) * (f.y - H * .66) * .12;    // the ground turns a little too
    ctx.beginPath();
    ctx.arc(x, f.y, f.r, 0, TAU);
    ctx.arc(x + f.r * 4, f.y, f.r * .8, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawStamps(list, tick) {
  const squash = .55 + .45 * Math.abs(cosY);
  for (const s of list) {
    const row = Math.sin(Math.floor(s.py / 3) * 12.9898 + tick * 78.233) * 43758.5453;
    const n = row - Math.floor(row);
    const shift = still ? 0 : (n - .5) * 1.4 + (n > .985 ? 5 : n < .015 ? -5 : 0);
    const w = s.img.w * s.k * squash, h = s.img.h * s.k;
    ctx.globalAlpha = s.alpha * (s.pz < -depth * .25 ? .42 : 1);
    ctx.drawImage(s.img.c, s.px - w / 2 + shift, s.py - h / 2, w, h);
  }
  ctx.globalAlpha = 1;
}

function drawBody(poured) {
  if (poured <= 0) return;
  ctx.save();
  // seen from the side, a puffy heart is narrower
  ctx.scale(Math.hypot(cosY, .36 * sinY) * scale, Math.hypot(cosP, .36 * sinP) * scale);
  const hole = .9 * (1 - smooth(poured));
  ctx.fillStyle = `rgba(40,22,140,${.4 * Math.min(1, poured * 2)})`;
  ctx.beginPath(); heartPath(ctx, .95); ctx.fill();
  ctx.fillStyle = `rgba(84,58,206,${.45 * Math.min(1, poured * 4)})`;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    heartPath(ctx, .99 - i * .012);
    if (poured < 1) heartPath(ctx, hole + i * .045 * (1 - poured));
    ctx.fill('evenodd');
  }
  ctx.restore();
}

function drawComets(u) {
  if (t < TRACE[0] || u >= 1) return;
  for (const side of [1, -1]) {
    let prev = null;
    for (let i = 0; i <= 14; i++) {
      const [x, y] = along(u - .1 * (1 - i / 14));
      const p = project(...local(side * x * .965, y * .965 + HEART_MID * .035), 0);
      if (prev) {
        ctx.strokeStyle = `rgba(240,222,255,${i / 14})`;
        ctx.lineWidth = .4 + i / 14 * hw * .009;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(p[0], p[1]); ctx.stroke();
      }
      prev = p;
    }
    glowBall(prev[0], prev[1], hw * .085, 1);
    if (Math.random() < .5) sparks.push({x: prev[0], y: prev[1], vx: rand(-30, 30), vy: rand(-10, 45), life: rand(.2, .5)});
  }
}

function drawBigText(said) {
  if (said <= 0) return;
  const face = cosY >= 0 ? 1 : -1;                         // readable from the front and the back
  const [x, y] = project(0, local(0, 2.2)[1], face * depth * 1.15);
  const wide = Math.abs(cosY);
  ctx.save();
  ctx.translate(x, y + (1 - said) * 6);
  ctx.scale(wide * scale, Math.max(.3, cosP) * scale);
  ctx.globalAlpha = said * smooth(clamp((wide - .15) / .4, 0, 1));
  ctx.drawImage(bigText.c, -bigText.w / 2, -bigText.h / 2, bigText.w, bigText.h);
  ctx.restore();
}

function render(now, dt) {
  const traced = smooth(phase(...TRACE)), poured = phase(...FILL), said = smooth(phase(...WORDS));
  cosY = Math.cos(yaw); sinY = Math.sin(yaw); cosP = Math.cos(pitch); sinP = Math.sin(pitch);
  const beat = still ? 0 : pulse * .035 + energy * .015 + (t > WORDS[1] && audio.paused ? Math.sin(now * 2.3) * .012 : 0);
  scale = zoom * (1 + beat);

  ctx.clearRect(0, 0, W, H);
  drawFloor(now);

  ctx.save();
  ctx.translate(cx, cy + (still ? 0 : Math.sin(now * .9) * hw * .01));
  ctx.rotate(TILT);

  if (!started) {
    glowBall(0, 0, hw * (.16 + .02 * Math.sin(now * 2.2)), .9);
    ctx.restore();
    return;
  }

  // halo
  ctx.save();
  ctx.scale(Math.hypot(cosY, .36 * sinY) * scale, Math.hypot(cosP, .36 * sinP) * scale);
  ctx.globalAlpha = clamp(.18 * phase(TRACE[1], TRACE[1] + .8) + (.72 + pulse * .28) * smooth(poured), 0, 1);
  ctx.drawImage(halo, -hw * .9, -hw * .9, hw * 1.8, hw * 1.8);
  ctx.restore();

  // turn every line of text, then split into the far and near halves
  const front = 1 - smooth(poured) * 1.12, far = [], near = [];
  for (const s of stamps) {
    if (s.inner ? !(poured > 0 && s.when >= front) : !(t > TRACE[0] && s.when <= traced)) continue;
    const [x, y, z, k] = project(s.X, s.Y, s.Z);
    s.px = x; s.py = y; s.pz = z; s.k = k;
    (z < 0 ? far : near).push(s);
  }
  const tick = Math.floor(now * 14);
  drawStamps(Math.abs(cosY) > .7 && poured >= 1 ? far.filter((_, i) => i % 2 === 0) : far, tick);
  drawBody(poured);
  drawStamps(near, tick);

  // a few lines light up at random
  if (poured >= 1 && !still && near.length) {
    if (tick % 3 === 0 || !shimmer.length) shimmer = Array.from({length: 16}, () => pick(near));
    for (const s of shimmer) {
      const img = sprite(s.text, s.size, '#ffffff');
      const w = img.w * s.k, h = img.h * s.k;
      ctx.globalAlpha = .5 + pulse * .4;
      ctx.drawImage(img.c, s.px - w / 2, s.py - h / 2, w, h);
    }
    ctx.globalAlpha = 1;
  }

  // glow around everything drawn so far
  ctx.restore();
  sx.clearRect(0, 0, soft.width, soft.height);
  sx.drawImage(cv, 0, 0, soft.width, soft.height);
  rx.clearRect(0, 0, softer.width, softer.height);
  rx.drawImage(soft, 0, 0, softer.width, softer.height);
  const bloom = 1 - .72 * smooth(poured);
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = .7 * bloom;
  ctx.drawImage(softer, 0, 0, W, H);
  ctx.globalAlpha = .22 * bloom;
  ctx.drawImage(soft, 0, 0, W, H);
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1;

  ctx.save();
  ctx.translate(cx, cy + (still ? 0 : Math.sin(now * .9) * hw * .01));
  ctx.rotate(TILT);
  ctx.globalCompositeOperation = 'lighter';
  drawComets(traced);
  const dip = project(...local(0, 5), 0), tip = project(...local(0, -17), 0);
  if (t > RISE && !flashDone) { flashDone = true; burst(dip[0], dip[1], 24, hw * .35); }
  if (t > TRACE[1] && !burstDone) { burstDone = true; burst(tip[0], tip[1], 80, hw * .8); }
  if (t > RISE && t < TRACE[0] + .3) {
    const k = phase(RISE, TRACE[0] + .3);
    glowBall(dip[0], dip[1], hw * (.1 + k * .14), 1 - k);
  }
  if (t > TRACE[1] && t < TRACE[1] + .7) {
    const k = phase(TRACE[1], TRACE[1] + .7);
    glowBall(tip[0], tip[1], hw * (.14 + k * .16), 1 - k);
  }
  ctx.lineCap = 'round';
  for (const p of sparks) {
    ctx.strokeStyle = `rgba(226,200,255,${Math.min(1, p.life * 1.6)})`;
    ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * .07, p.y - p.vy * .07); ctx.stroke();
    p.x += p.vx * dt; p.y += p.vy * dt;
    p.vx *= 1 - dt * 2; p.vy = p.vy * (1 - dt * 2) + 30 * dt;
    p.life -= dt;
  }
  sparks = sparks.filter(p => p.life > 0);

  // the spark that flies up at the start
  if (t < RISE) {
    const k = 1 - Math.pow(1 - t / RISE, 2.4);
    const from = H * 1.04 - cy, y = from + (dip[1] - from) * k, tail = H * (.05 + .2 * (1 - k));
    const g = ctx.createLinearGradient(0, y, 0, y + tail);
    g.addColorStop(0, '#fff'); g.addColorStop(.25, '#c9a2ff'); g.addColorStop(1, 'rgba(70,40,235,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(dip[0] - 3, y); ctx.lineTo(dip[0] + 3, y); ctx.lineTo(dip[0], y + tail); ctx.fill();
    glowBall(dip[0], y, hw * .09, 1);
  }
  ctx.globalCompositeOperation = 'source-over';

  drawBigText(said);
  ctx.restore();
}

// ---- movement and music -------------------------------------------------
function listen(dt) {
  const at = audio.currentTime;
  let level = 0;
  if (!audio.paused) {
    level = (BEAT.env.charCodeAt(Math.floor(at * BEAT.fps)) - 48) / 63 || 0;
    if (BEAT.onsets.some(o => o > heard && o <= at)) pulse = 1;
  }
  heard = at;
  energy += (level - energy) * Math.min(1, dt * 6);
  pulse *= Math.exp(-dt * 5);
}

function turn(dt) {
  if (fingers.size) return;
  idle += dt;
  yaw += spin * dt;                      // keeps spinning after a flick
  spin *= Math.exp(-dt * .9);
  pitch += (0 - pitch) * Math.min(1, dt * 1.2);
  if (idle > 2.5 && Math.abs(spin) < .5) {
    // settle back to the nearest face, then sway gently
    swayClock += dt;
    const face = Math.round(yaw / Math.PI) * Math.PI;
    const sway = !still && t > WORDS[1] ? Math.sin(swayClock * .55) * .45 : 0;
    yaw += (face + sway - yaw) * Math.min(1, dt * 1.4);
  }
}

function frame(ms) {
  const now = ms / 1000, dt = clamp(now - last, 0, .05);
  last = now;
  if (started) t += dt;
  if (started && dt > 0) { slow += dt; if (++frames === 45) { if (slow / frames > .03 && D > 1.25) sharpness(D - .35); slow = frames = 0; } }
  listen(dt);
  turn(dt);
  render(now, dt);
  replay.hidden = !(started && t >= WORDS[1]);
  requestAnimationFrame(frame);
}

function play() {
  started = true;
  t = still ? WORDS[1] : 0;
  burstDone = flashDone = still;
  sparks = []; shimmer = [];
  yaw = pitch = spin = swayClock = 0; zoom = 1; heard = 0;
  audio.currentTime = 0;
  audio.play().catch(() => {});          // the heart still works if sound is blocked
  playButton.hidden = true;
}

// ---- touch: drag to spin, pinch to zoom, tap for sparks -----------------
const fingers = new Map();
let gesture = null;
const spread = () => { const [a, b] = [...fingers.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };

cv.addEventListener('pointerdown', e => {
  cv.setPointerCapture(e.pointerId);
  fingers.set(e.pointerId, {x: e.clientX, y: e.clientY});
  if (fingers.size === 1) gesture = {x: e.clientX, y: e.clientY, at: e.timeStamp, last: e.timeStamp, moved: false};
  if (fingers.size === 2) { gesture.moved = true; gesture.spread = spread(); gesture.zoom = zoom; }
  spin = 0; idle = 0; swayClock = 0;
});

cv.addEventListener('pointermove', e => {
  const f = fingers.get(e.pointerId);
  if (!f) return;
  const dx = e.clientX - f.x, dy = e.clientY - f.y;
  f.x = e.clientX; f.y = e.clientY;
  idle = 0;
  if (fingers.size >= 2) { zoom = clamp(gesture.zoom * spread() / gesture.spread, .55, 1.7); return; }
  if (Math.hypot(e.clientX - gesture.x, e.clientY - gesture.y) > 8) gesture.moved = true;
  if (!gesture.moved) return;
  const seconds = Math.max(.008, (e.timeStamp - gesture.last) / 1000);
  gesture.last = e.timeStamp;
  yaw += dx * .012;
  pitch = clamp(pitch - dy * .006, -.9, .9);
  spin = clamp(spin * .5 + dx * .012 / seconds * .5, -14, 14);
});

function lift(e) {
  if (!fingers.delete(e.pointerId)) return;
  if (fingers.size || !gesture) return;
  if (e.timeStamp - gesture.last > 120) spin = 0;          // held still before letting go
  if (!gesture.moved && e.type === 'pointerup') {
    if (!started) return play();
    const c = Math.cos(TILT), s = Math.sin(TILT), x = e.clientX - cx, y = e.clientY - cy;
    burst(x * c + y * s, y * c - x * s, 26, hw * .45);
    pulse = 1;
  }
}
cv.addEventListener('pointerup', lift);
cv.addEventListener('pointercancel', lift);
cv.addEventListener('wheel', e => { e.preventDefault(); zoom = clamp(zoom - e.deltaY * .001, .55, 1.7); }, {passive: false});
addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') { spin -= 3; idle = 0; }
  if (e.key === 'ArrowRight') { spin += 3; idle = 0; }
});

playButton.addEventListener('click', play);
replay.addEventListener('click', play);
addEventListener('resize', resize);
resize();
requestAnimationFrame(frame);
