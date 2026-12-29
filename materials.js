const BUN = 'https://www.bunnings.com.au/';
const dash = L => L.toFixed(1).replace('.', '-');
const KERF = 4;
// Bunnings product codes marked Special Order, checked 29 Dec 2026.
const SPECIAL_ORDER_SKUS = new Set([
  '8032627', '8032628',                        // cypress: 1.8 m, 2.1 m
  '8422861', '8422862', '8422863',             // H4 pine: 4.8 m, 5.4 m, 6.0 m
  '0052828', '0052830', '0052831',             // Woodhouse: 4.8 m, 5.4 m, 6.0 m
  '0047228', '0047229',                        // merbau
  '0064521', '0064525', '0064526'              // spotted gum
]);
const STOCK = {
  '70x35':  { title: '70 × 35 mm MGP10 untreated pine', perM: 3.79,
    items: [[2.4, 8030010], [2.7, 8030011], [3.0, 8030012], [3.6, 8030014], [4.2, 8030016], [4.8, 8030018], [5.4, 8030020], [6.0, 8030022]],
    url: (L, id) => `${BUN}70-x-35mm-framing-mgp10-untreated-pine-${dash(L)}m_p${id}` },
  '140x35': { title: '140 × 35 mm MGP10 untreated pine', perM: 8.66,
    items: [[2.4, 8030769], [3.0, 8030771], [3.6, 8030773], [4.2, 8030775], [4.8, 8030777], [5.4, 8030779], [6.0, 8030781]],
    url: (L, id) => `${BUN}140-x-35mm-framing-mgp10-untreated-pine-${dash(L)}m_p${id}` },
  '90x45':  { title: '90 × 45 mm MGP10 untreated pine', perM: 5.12,
    items: [[2.4, 8030079], [2.7, 8030080], [3.0, 8030081], [3.6, 8030083], [4.2, 8030085], [4.8, 8030087], [5.4, 8030089], [6.0, 8030091]],
    url: (L, id) => `${BUN}90-x-45mm-framing-mgp10-untreated-pine-${dash(L)}m_p${id}` },
  'cypress': { title: '90 × 90 mm F7 cypress post, dressed (untreated, naturally durable)', perM: 23.11,
    items: [[1.8, 8032627], [2.1, 8032628], [2.4, 8032629], [2.7, 8032630], [3.0, 8032631], [3.6, 8032632]],
    url: (L, id) => `${BUN}90-x-90mm-${dash(L)}m-post-f7-cypress-dar${L === 1.8 ? '-1-8m' : ''}_p${id}` },
  'h4': { title: '90 × 90 mm F7 H4 CCA-treated pine post', perM: 27.50,
    items: [[2.4, 8422817], [2.7, 8422819], [3.0, 8422820], [3.6, 8422821], [4.8, 8422861], [5.4, 8422862], [6.0, 8422863]],
    url: (L, id) => `${BUN}90-x-90mm-${dash(L)}m-post-f7-h4-treated-pine-premium-kd${L === 2.4 ? '-2-4m' : ''}_p${id}` },
  // Pre-glued laminated (finger-jointed) radiata pine, H3 LOSP treated and primed.
  'woodhouse': { title: 'Woodhouse Weatherproof 88 × 88 mm H3 LOSP treated & primed laminated FJ pine post', perM: 26.89,
    items: [[2.4, '0051123', 64.54], [2.7, '0051125', 73.09], [3.0, '0051126', 80.70], [3.6, '0052827', 100.69], [4.8, '0052828'], [5.4, '0052830', 146.29], [6.0, '0052831', 163.39]],
    url: (L, id) => L <= 3.0
      ? `${BUN}88-x-88mm-${dash(L)}m-h3-losp-treated-primed-laminated-fj-pine-post_p${id}`
      : `${BUN}88-x-88mm-${dash(L)}m-post-h3-treated-pine-laminated-lsop-fj_p${id}` },
  // Pre-glued laminated (glulam) hardwood posts: special order, priced per length.
  'merbau': { title: '90 × 90 mm GL17 merbau laminated post, dressed', perM: 46.48,
    items: [[4.8, '0047228'], [5.4, '0047229', 251]],
    url: (L, id) => `${BUN}90-x-90mm-${dash(L)}m-post-gl17-merbau-laminated-dar_p${id}` },
  'sgum': { title: '90 × 90 mm GL18 spotted gum laminated post', perM: 100,
    items: [[2.7, '0064521', 177], [4.8, '0064525', 483], [5.4, '0064526', 541]],
    url: (L, id) => `${BUN}90-x-90mm-${dash(L)}m-gl18-spotted-gum-fj-select-grade-laminated-post_p${id}` }
};
const itemPrice = (stock, Lm) => {
  const it = stock.items.find(i => i[0] === Lm);
  return it && it[2] != null ? it[2] : Math.round(stock.perM * Lm * 100) / 100;
};
const PLYS = {
  cd:  { title: 'STRUCTAply 2400 × 1200 × 17 mm structural CD-grade plywood', price: 100.50, url: BUN + 'structaply-2400-x-1200-x-17mm-structural-cd-grade-plywood_p0340166' },
  f14: { title: 'STRUCTAply 2400 × 1200 × 17 mm F14 formwork plywood', price: 85.00, url: BUN + 'structaply-2400-x-1200-x-17mm-f14-plywood-formwork_p0390072' }
};
const money = v => '$' + v.toFixed(2);

function packBoards(pieces, stock) {
  const mixed = packFromLengths(pieces, stock, stock.items);
  if (!mixed.length || mixed.some(board => board.tooLong || board.specialOrder)) return mixed;

  // A board that looks cheaper per metre used can leave a single cut needing another board.
  const cost = boards => boards.reduce((total, board) => total + Math.round(100 * itemPrice(stock, board.Lm)), 0);
  const longest = Math.max(...pieces.map(p => p.len));
  let best = mixed, bestCost = cost(mixed);
  for (const item of stock.items) {
    const [Lm, id] = item;
    if (SPECIAL_ORDER_SKUS.has(String(id)) || Math.round(Lm * 1000) < longest) continue;
    const boards = packFromLengths(pieces, stock, [item]);
    const total = cost(boards);
    if (total < bestCost) { best = boards; bestCost = total; }
  }
  return best;
}

// Prefer regular lengths, then the lowest price per mm used when filled largest-piece-first.
function packFromLengths(pieces, stock, items) {
  let rem = pieces.slice().sort((a, b) => b.len - a.len);
  const boards = [];
  while (rem.length) {
    let best = null;
    for (const [Lm, id] of items) {
      const L = Math.round(Lm * 1000);
      if (L < rem[0].len) continue;
      const specialOrder = SPECIAL_ORDER_SKUS.has(String(id));
      if (specialOrder && best && !best.specialOrder) continue;
      // Every piece is followed by a saw cut, unless it runs exactly to the end of the board.
      // `used` therefore includes the kerf that separates the last piece from the offcut.
      let used = 0; const take = [], left = [];
      for (const p of rem) {
        if (used + p.len <= L) { used = Math.min(L, used + p.len + KERF); take.push(p); } else left.push(p);
      }
      const score = itemPrice(stock, Lm) / used;
      if (!best || (best.specialOrder && !specialOrder) || score < best.score * 0.99) {
        best = { Lm, id, L, take, left, used, score, specialOrder };
      }
    }
    if (!best) { boards.push({ tooLong: rem[0] }); rem = rem.slice(1); continue; }
    boards.push(best);
    rem = best.left;
  }
  return boards;
}
function groupBoards(boards, stock) {
  const groups = new Map();
  for (const b of boards) {
    if (b.tooLong) { groups.set('x' + groups.size, { tooLong: b.tooLong, qty: 1 }); continue; }
    const counts = {};
    b.take.forEach(p => { const k = `${p.k} ${p.len}`; counts[k] = (counts[k] || 0) + 1; });
    const cuts = Object.entries(counts).map(([k, n]) => n > 1 ? `${k} ×${n}` : k).join(' · ');
    const key = b.L + '|' + cuts;
    const g = groups.get(key) || { stock, Lm: b.Lm, id: b.id, price: itemPrice(stock, b.Lm), specialOrder: b.specialOrder, cuts, offcut: b.L - b.used, qty: 0 };
    g.qty++;
    groups.set(key, g);
  }
  return [...groups.values()];
}
// Each sheet is ripped lengthways into strips, and each strip is cross-cut into lengths.
// Parts longer than a sheet are made from full 2400 lengths plus a shorter piece.
// Whole parts are placed first; the shelves may be made from two narrower strips to use up leftovers.
function planSheetsMain(sheetParts) {
  const SL = 2400, SW = 1200, MIN = 60;
  const pieces = [];
  let joined = false;
  for (const p of sheetParts) for (let i = 0; i < p.qty; i++) {
    let len = p.len;
    if (len > SL) joined = true;
    while (len > SL) { pieces.push({ k: p.k, len: SL, w: p.w, split: !!p.splittable }); len -= SL; }
    if (len > 0) pieces.push({ k: p.k, len, w: p.w, split: !!p.splittable });
  }
  const sheets = [];
  const strips = () => sheets.flatMap(s => s.strips);
  const room = (st, len) => SL - st.used - (st.cuts.length ? KERF : 0) >= len;
  const add = (st, pc, w) => { st.used += (st.cuts.length ? KERF : 0) + pc.len; st.cuts.push(`${pc.k} ${pc.len}` + (w < st.w ? ` (rip to ${w} wide)` : '')); };
  const newStrip = (s, w) => { const st = { w, used: 0, cuts: [] }; s.strips.push(st); s.left -= w + KERF; return st; };
  const sheetFor = w => sheets.find(s => s.left >= w) || (sheets.push({ left: SW, strips: [] }), sheets[sheets.length - 1]);
  const order = (a, b) => b.w - a.w || b.len - a.len;
  for (const pc of pieces.filter(p => !p.split).sort(order)) {
    add(strips().find(st => st.w === pc.w && room(st, pc.len)) || newStrip(sheetFor(pc.w), pc.w), pc, pc.w);
  }
  for (const pc of pieces.filter(p => p.split).sort(order)) {
    // If the leftovers can't cover the full width, a new sheet is needed anyway, so cut the part whole from it.
    const spare = sheets.reduce((a, s) => a + (s.left >= MIN ? s.left : 0), 0) + strips().filter(st => room(st, pc.len)).reduce((a, st) => a + st.w, 0);
    if (spare < pc.w && !strips().some(st => st.w >= pc.w && room(st, pc.len))) { add(newStrip(sheetFor(pc.w), pc.w), pc, pc.w); continue; }
    let need = pc.w;
    while (need > 0) {
      const fit = strips().filter(st => st.w >= need && room(st, pc.len)).sort((a, b) => a.w - b.w)[0];
      if (fit) { add(fit, pc, need); break; }
      const whole = sheets.find(s => s.left >= need);
      if (whole) { add(newStrip(whole, need), pc, need); break; }
      // Not enough width anywhere: use the widest leftover and carry on with the rest.
      const part = strips().filter(st => room(st, pc.len)).sort((a, b) => b.w - a.w)[0];
      const big = sheets.filter(s => s.left >= MIN).sort((a, b) => b.left - a.left)[0];
      if (part && (!big || part.w >= big.left)) { add(part, pc, part.w); need -= part.w; continue; }
      if (big) { const w = big.left; add(newStrip(big, w), pc, w); need -= w; continue; }
      add(newStrip(sheetFor(need), need), pc, need); break;
    }
  }
  return { sheets, joined };
}
