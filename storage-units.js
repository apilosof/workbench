(() => {
  const byId = id => document.getElementById(id);
  const isCupboard = document.body.dataset.unit === 'cupboard';
  const unit = isCupboard ? 'Side cupboard' : 'Wall-mounted shelf unit';
  const PLY = 17, RAIL = 70, RT = 35, POST = 90;
  const timber = '70x35';
  const numberInputs = [...document.querySelectorAll('#panel input[type=number]')];
  const ply = byId('ply');
  const visibility = byId(isCupboard ? 'showCladding' : 'showWall');
  const storeKey = `workbench.${document.body.dataset.unit}.v1`;
  const explode = byId('explode');
  const sheet = byId('sheet');
  let model, preview, activeSheet = 'cut', cameraView = 'iso';

  function cupboardParts(width, depth, height, add) {
    const frameW = width + 2 * POST, frameD = depth - PLY, postH = height - PLY;
    const x = frameW / 2, z = depth / 2, rear = -z + PLY;
    const deckY = 35 + RAIL, panelGap = 10;
    for (const side of [-1, 1]) for (const back of [true, false]) {
      add('A', 'Corner post', 'cypress', postH,
        [side < 0 ? -x : x - POST, 0, back ? rear : z - POST], [POST, postH, POST]);
    }
    for (const y of [deckY - RAIL, postH - RAIL]) {
      for (const back of [true, false]) {
        add('B', 'Front/back rail', timber, width, [-width / 2, y, back ? rear : z - RT], [width, RAIL, RT]);
      }
      for (const side of [-1, 1]) {
        const length = frameD - 2 * POST;
        add('C', 'Side rail', timber, length, [side < 0 ? -x : x - RT, y, rear + POST], [RT, RAIL, length]);
      }
      const length = frameD - 2 * RT;
      add('D', 'Centre bearer', timber, length, [-RT / 2, y, rear + RT], [RT, RAIL, length]);
    }
    add('E', 'Mower deck (notch all four corners)', 'ply', frameW, [-x, deckY, rear], [frameW, PLY, frameD], { w: frameD, notch: POST });
    add('F', 'Top cap', 'ply', frameW, [-x, postH, rear], [frameW, PLY, frameD], { w: frameD });
    add('G', 'Side panel', 'ply', height - panelGap, [-x - PLY, panelGap, rear], [PLY, height - panelGap, frameD], { w: frameD, cladding: true });
    add('G', 'Side panel', 'ply', height - panelGap, [x, panelGap, rear], [PLY, height - panelGap, frameD], { w: frameD, cladding: true });
    add('H', 'Back panel', 'ply', height - panelGap, [-x - PLY, panelGap, -z], [frameW + 2 * PLY, height - panelGap, PLY], { w: frameW + 2 * PLY, cladding: true });
    return {
      W: frameW + 2 * PLY, base: 0,
      summary: `Deck surface ${deckY + PLY} mm above the floor. Clear front opening ${width} mm wide × ${postH - RAIL - deckY - PLY} mm high.`,
      fixings: [
        '20 load-rated rail-end connections (one at each end of parts B, C and D); select the connectors and matching screws for the timber and expected loads.',
        'Corrosion-resistant screws for the deck, cap and plywood cladding; wall restraints to prevent tipping; sealer for all faces and cut edges.',
        'If needed, a separate ramp for the mower. Do not rely on loose offcuts as a ramp.'
      ],
      steps: [
        `Stand the four ${postH} mm corner posts on a level bearing surface. Fit the lower front and back rails between the posts, with their bottom edges 35 mm above the floor. Fit the upper pair flush with the post tops.`,
        'At both levels, fit the side rails between the posts and the centre bearer between the front and back rails. Use load-rated connectors at the ends; do not rely on screws driven into end grain.',
        `Cut a ${POST} × ${POST} mm square out of each corner of the mower deck. Fit it on the lower rails and bearer. Fit the unnotched cap on top.`,
        `Square the frame before fixing the side and back plywood. Keep the panel edges ${panelGap} mm off the floor. Seal the plywood edges and timber cuts before assembly.`,
        'Restrain the tall frame against tipping at the wall. Choose anchors for the actual wall. Confirm the deck and its connections can carry the mower, including the load on the front edge as the wheels roll on.'
      ]
    };
  }

  function shelfParts(width, depth, height, mount, add) {
    const inside = width - 2 * PLY, x = width / 2, z = depth / 2;
    add('A', 'Plywood side', 'ply', height, [-x, 0, -z], [PLY, height, depth], { w: depth });
    add('A', 'Plywood side', 'ply', height, [x - PLY, 0, -z], [PLY, height, depth], { w: depth });
    const underside = [RAIL, height - 100 - PLY];
    for (const y of underside) {
      add('B', 'Shelf deck', 'ply', inside, [-inside / 2, y, -z], [inside, PLY, depth], { w: depth });
      add('C', 'Rear wall-mounting rail', timber, inside, [-inside / 2, y - RAIL, -z], [inside, RAIL, RT]);
      add('D', 'Front stiffener', timber, inside, [-inside / 2, y - RAIL, z - RT], [inside, RAIL, RT]);
      for (const side of [-1, 1]) {
        const length = depth - 2 * RT;
        add('E', 'Side ledger (supports shelf edge)', timber, length, [side < 0 ? -inside / 2 : inside / 2 - RT, y - RAIL, -z + RT], [RT, RAIL, length]);
      }
    }
    const surfaces = underside.map(y => mount + y + PLY);
    return {
      W: width, base: mount,
      summary: `Shelf surfaces ${surfaces.join(' and ')} mm above the floor. Unit top ${mount + height} mm above the floor. No support from the bench.`,
      fixings: [
        'Wall bolts and washers matched to the wall material, structural fixing points and intended loads. Locations and quantities depend on the site.',
        'Eight load-rated rail-to-side connections, plus suitable corrosion-resistant screws for the side ledgers and shelf decks.',
        'Finish suitable for a covered outdoor site. At wide settings, confirm the front rails and shelf decks can carry the expected load or add support.'
      ],
      steps: [
        `Set the bottom edge at ${mount} mm above the floor. Check headroom over the bench, door clearance and any wall or roof obstructions before drilling.`,
        `Locate structural studs or sound masonry and check for concealed services. The rear rails sit against the wall; their lower edges are at ${underside.map(y => mount + y - RAIL).join(' and ')} mm above the floor.`,
        'Connect the front stiffeners and rear rails to the plywood sides with rated connections. Attach the side ledgers and fix each deck to its rails and ledgers. Do not fasten into plywood edges alone.',
        'Bolt both rear rails to the verified structural fixing points. Do not attach to plasterboard or cladding alone. The wall and its fixings must carry the full load, including the leverage of items near the front edge. Confirm the fixing schedule and support the unit during installation.'
      ]
    };
  }

  function build() {
    const [width, depth, height, mount] = numberInputs.map(input => Number(input.value));
    const parts = [];
    const add = (key, name, material, len, position, size, details = {}) =>
      parts.push({ key, name, material, len, position, size, ...details });
    const layout = isCupboard
      ? cupboardParts(width, depth, height, add)
      : shelfParts(width, depth, height, mount, add);
    model = { ...layout, D: depth, H: height, parts };
    byId('summary').textContent = `${model.W} × ${depth} × ${height} mm (width × depth × height). ${model.summary}`;
    preview?.rebuild();
    if (!sheet.hidden) renderSheet();
  }

  function table(headings, rows) {
    return `<table><thead><tr>${headings.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>` +
      rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('') + '</tbody></table>';
  }

  function cutList() {
    const groups = new Map();
    for (const part of model.parts) {
      if (!groups.has(part.key)) groups.set(part.key, { ...part, qty: 0, k: part.key });
      groups.get(part.key).qty++;
    }
    const keyRows = [...groups.values()].map(p => [
      p.key, p.name, p.material === 'ply' ? '17 mm ply' : p.material === 'cypress' ? '90 × 90' : '70 × 35',
      p.qty, p.w ? `${p.len} × ${p.w}` : p.len
    ]);
    const shopRows = [];
    let total = 0;
    for (const material of ['cypress', timber]) {
      const parts = model.parts.filter(p => p.material === material).map(p => ({ k: p.key, len: p.len }));
      const stock = STOCK[material];
      for (const g of groupBoards(packBoards(parts, stock), stock)) {
        if (g.tooLong) {
          shopRows.push([`Part ${g.tooLong.k} exceeds available stock`, '—', g.tooLong.len, 'Not priced']);
          continue;
        }
        shopRows.push([`<a href="${stock.url(g.Lm, g.id)}">${stock.title}, ${g.Lm.toFixed(1)} m</a>${g.specialOrder ? ' <strong>(Special Order)</strong>' : ''}`, g.qty, g.cuts, money(g.qty * g.price)]);
        total += g.qty * g.price;
      }
    }
    const product = PLYS[ply.value];
    const plan = planSheetsMain([...groups.values()].filter(p => p.material === 'ply'));
    for (const s of plan.sheets) {
      shopRows.push([`<a href="${product.url}">${product.title}</a>`, 1,
        s.strips.map(st => `Rip ${st.w} wide → ${st.cuts.join(' + ')}`).join(' · '), money(product.price)]);
      total += product.price;
    }
    return `<p>Measurements are in mm. The stock plan allows ${KERF} mm for the saw blade. The list prefers regular timber lengths and marks any Special Order items it uses. Check local stock and square ends before cutting.</p>` +
      table(['Part', 'Description', 'Section', 'Qty', 'Cut size'], keyRows) +
      '<h3>Shopping and stock cuts</h3>' + table(['Material', 'Qty', 'Cut each into (part, length)', 'Estimate'], shopRows) +
      `<p><strong>Timber and plywood estimate: ${money(total)}</strong>. Excludes the items below. Prices from Bunnings, 27 Dec 2026.</p>` +
      '<h3>Also buy (not priced)</h3>' + `<ul>${model.fixings.map(s => `<li>${s}</li>`).join('')}</ul>`;
  }

  function renderSheet() {
    byId('sheetTitle').textContent = `${unit} — ${activeSheet === 'cut' ? 'buy & cut list' : 'assembly and fixings'}`;
    byId('sheetBody').innerHTML = activeSheet === 'cut' ? cutList() :
      `<ol>${model.steps.map(s => `<li>${s}</li>`).join('')}</ol><h3>Fixings and extras</h3><ul>${model.fixings.map(s => `<li>${s}</li>`).join('')}</ul>`;
  }

  function createPreview() {
    const view = byId('view');
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
    view.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1e2227);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x58616d, 0.95));
    const light = new THREE.DirectionalLight(0xffffff, 0.75);
    light.position.set(1700, 4400, 2500);
    scene.add(light);
    const grid = new THREE.GridHelper(10000, 100, 0x444c56, 0x2d333b);
    scene.add(grid);
    const camera = new THREE.PerspectiveCamera(38, 1, 1, 50000);
    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    const root = new THREE.Group();
    scene.add(root);
    const materials = {
      cypress: new THREE.MeshStandardMaterial({ color: 0xb98a55 }),
      '70x35': new THREE.MeshStandardMaterial({ color: 0xe0b579 }),
      ply: new THREE.MeshStandardMaterial({ color: 0xd8c3a0 }),
      wall: new THREE.MeshStandardMaterial({ color: 0x596572, transparent: true, opacity: .42 })
    };
    const edge = new THREE.LineBasicMaterial({ color: 0x463521 });
    const tip = document.createElement('div');
    tip.className = 'part-tip';
    tip.hidden = true;
    document.body.appendChild(tip);
    let wall, meshes = [];

    function geometry(part) {
      const [w, h, d] = part.size;
      if (!part.notch) return new THREE.BoxGeometry(w, h, d).translate(w / 2, h / 2, d / 2);
      const n = part.notch, path = new THREE.Shape();
      [[n, 0], [w - n, 0], [w - n, n], [w, n], [w, d - n], [w - n, d - n], [w - n, d],
        [n, d], [n, d - n], [0, d - n], [0, n], [n, n]].forEach(([x, z], i) => i ? path.lineTo(x, z) : path.moveTo(x, z));
      path.closePath();
      return new THREE.ExtrudeGeometry(path, { depth: h, bevelEnabled: false }).rotateX(Math.PI / 2).translate(0, h, 0);
    }

    function draw() {
      const amount = Number(explode.value);
      for (const mesh of meshes) {
        const part = mesh.userData.part;
        mesh.visible = !part.cladding || visibility.checked;
        mesh.position.copy(mesh.userData.home).addScaledVector(mesh.userData.shift, amount);
      }
      if (wall) wall.visible = visibility.checked;
      renderer.render(scene, camera);
    }

    function setView() {
      const target = new THREE.Vector3(0, model.base + model.H / 2, 0);
      const size = Math.hypot(model.W, model.H, model.D) / 2;
      const vertical = THREE.MathUtils.degToRad(camera.fov) / 2;
      const halfAngle = Math.min(vertical, Math.atan(Math.tan(vertical) * camera.aspect));
      const distance = size / Math.sin(halfAngle);
      const axes = { iso: [1, .62, 1.65], front: [0, 0, 1], side: [1, 0, 0], top: [0, 1, .001] };
      camera.position.set(...axes[cameraView]).normalize().multiplyScalar(distance).add(target);
      controls.target.copy(target);
      controls.update();
      draw();
    }

    function rebuild() {
      root.traverse(obj => obj.geometry?.dispose());
      root.clear();
      root.position.y = model.base;
      meshes = model.parts.map(part => {
        const mesh = new THREE.Mesh(geometry(part), materials[part.material]);
        mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry), edge));
        const home = new THREE.Vector3(...part.position);
        const centre = home.clone().addScaledVector(new THREE.Vector3(...part.size), .5);
        const shift = centre.sub(new THREE.Vector3(0, model.H / 2, 0)).normalize().multiplyScalar(230);
        mesh.userData = { part, home, shift };
        root.add(mesh);
        return mesh;
      });
      if (!isCupboard) {
        wall = new THREE.Mesh(new THREE.BoxGeometry(model.W + 300, model.H + 300, 35), materials.wall);
        wall.position.set(0, model.H / 2, -(model.D + 35) / 2);
        root.add(wall);
      }
      setView();
    }

    const ray = new THREE.Raycaster(), mouse = new THREE.Vector2();
    view.addEventListener('pointermove', event => {
      const bounds = renderer.domElement.getBoundingClientRect();
      mouse.set(2 * (event.clientX - bounds.left) / bounds.width - 1, 1 - 2 * (event.clientY - bounds.top) / bounds.height);
      ray.setFromCamera(mouse, camera);
      const hit = ray.intersectObjects(meshes.filter(m => m.visible), false)[0];
      tip.hidden = !hit;
      if (!hit) return;
      const part = hit.object.userData.part;
      tip.textContent = `${part.key} · ${part.name} · ${part.size.join(' × ')} mm`;
      tip.style.left = `${Math.min(event.clientX + 10, window.innerWidth - tip.offsetWidth - 8)}px`;
      tip.style.top = `${event.clientY + 10}px`;
    });
    view.addEventListener('pointerleave', () => { tip.hidden = true; });
    controls.addEventListener('change', draw);
    const resize = () => {
      renderer.setSize(view.clientWidth, view.clientHeight);
      camera.aspect = view.clientWidth / view.clientHeight;
      camera.updateProjectionMatrix();
      if (model) setView();
    };
    resize();
    window.addEventListener('resize', resize);
    return { rebuild, draw, setView };
  }

  function applyInput(input, value) {
    input.value = Math.max(Number(input.min), Math.min(Number(input.max), Math.round(value)));
  }
  function save() {
    try {
      localStorage.setItem(storeKey, JSON.stringify({
        dims: Object.fromEntries(numberInputs.map(input => [input.id, Number(input.value)])),
        ply: ply.value, visible: visibility.checked
      }));
    } catch (error) {
      console.warn(`Could not save ${unit} settings.`, error);
    }
  }
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey));
    for (const input of numberInputs) {
      const value = saved?.dims?.[input.id];
      if (Number.isFinite(value)) applyInput(input, value);
    }
    if (saved?.ply && Object.hasOwn(PLYS, saved.ply)) ply.value = saved.ply;
    if (typeof saved?.visible === 'boolean') visibility.checked = saved.visible;
  } catch (error) {
    console.warn(`Could not load ${unit} settings.`, error);
  }

  for (const input of numberInputs) {
    let last = input.value;
    input.addEventListener('change', () => {
      const value = input.value === '' ? Number(last) : input.valueAsNumber;
      applyInput(input, value);
      last = input.value;
      build();
      save();
    });
  }
  ply.addEventListener('change', () => { if (!sheet.hidden) renderSheet(); save(); });
  visibility.addEventListener('change', () => { preview?.draw(); save(); });
  explode.addEventListener('input', () => preview?.draw());
  document.querySelectorAll('[data-view]').forEach(button => button.onclick = () => {
    cameraView = button.dataset.view;
    preview?.setView();
  });
  document.querySelectorAll('[data-sheet]').forEach(button => button.onclick = () => {
    activeSheet = button.dataset.sheet;
    renderSheet();
    sheet.hidden = false;
    byId('close').focus();
  });
  byId('close').onclick = () => {
    sheet.hidden = true;
    document.querySelector(`[data-sheet="${activeSheet}"]`).focus();
  };
  byId('print').onclick = () => window.print();
  byId('reset').onclick = () => {
    try {
      localStorage.removeItem(storeKey);
    } catch (error) {
      console.warn(`Could not clear ${unit} settings.`, error);
    }
    location.reload();
  };
  try {
    preview = createPreview();
  } catch (error) {
    console.error(`Could not start the ${unit} preview.`, error);
    byId('viewStatus').textContent = 'The 3D preview is unavailable. You can still adjust dimensions and use the build sheets.';
  }
  build();
})();
