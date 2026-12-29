# Workbench – design model and handover notes

This folder holds an interactive 3D model of a workbench that the owner is going to build in their backyard. The model is a single web page: `workbench.html`. It also contains the shopping list and the cutting instructions.

This README is written so that a new helper (person or AI agent) can carry on the design without reading the earlier conversation.

- **Live copy:** https://apilosof.github.io/workbench/workbench.html. GitHub Pages hosts it from the `main` branch of https://github.com/apilosof/workbench.
- **Updating the live copy:** the owner pushes changes to that repo themselves. The working copy may be newer than the live copy.

---

## 1. What the owner wants

### The bench
- A workbench **outdoors, under a roof** (Australia). It's protected from direct rain but sits in damp air and gets blown-in rain.
- **Posts run from the floor almost to the ceiling**, so the whole thing can later be closed in with panels and doors, and a small roof can sit on top.
- A **full-height cupboard on the left**, open at the front, for a lawn mower and long-handled tools. The reference was a photo of a "garden bay" beside a bench. Only the idea was copied, not the photo's measurements.
- A **benchtop** at standing height, with a **plywood shelf** near the floor under it.
- **Storage under the benchtop:**
  - a bottom row of large lidded boxes standing on the shelf;
  - above them, a row of food pans hanging on runners, so they slide out like drawers.

### Building constraints
- **No mortise-and-tenon tools.** Joints are **housings**: wide, flat-bottomed notches cut across a post face. The rail sits in the notch and is held by a bolt.
  - Housings resist the frame leaning (racking) without special tools. A handsaw or circular saw plus a chisel is enough.
- The owner was worried about weakening the posts. That led to the rule below: **never two notches at the same height on one post**.

### Materials
- **Untreated pine** is the default for rails, because the bench is under cover. Seal or paint all bare wood, especially inside every notch.
- **Pre-glued engineered timber is fine** (glulam, laminated posts). Don't assume the owner will glue their own.
- Avoid CCA-treated pine where possible, because it contains arsenic. It's offered only as a priced alternative.
- **Price matters.** Point out alternatives that save a lot of money.

### How to talk to the owner
- Plain, easy-to-follow English. Explain the purpose before the details, use short sentences, and explain any trade term when you first use it.
- Lead with the answer. Use numbered steps for anything they must do.
- When asked "what do you think?", give a recommendation with the reasons. Don't change the model unless they ask.

---

## 2. Current design (defaults)

All sizes are in millimetres. Every size in the model comes from five inputs on the left of the page. The page saves them in the browser.

| Input | Default | Notes |
|---|---|---|
| Cupboard width (inside) | 600 | Clear width between posts. 0 removes the cupboard (plain 4-post bench). |
| Benchtop width (inside) | 1880 | Clear width of the bench section between posts. |
| Overall depth | 650 | Front of the front posts to back of the back posts. |
| Post height | 2400 | Matches a stock length, so posts need no cutting. |
| Benchtop height | 935 | Raised from 900 so the food pans clear the boxes (see section 2.5). |

**Overall width** is calculated: cupboard + benchtop + 3 posts = 600 + 1880 + 3 × 90 = **2750**.

### 2.1 Frame
- **6 posts**, 90 × 90 cypress by default, in three pairs: left (the cupboard's outer side), middle (between cupboard and bench), and right.
- **Rails** are 35 mm thick and sit in 35 mm deep housings, so every rail is **flush** with the post faces.
- **Front/back rails** ("long" rails) at three levels:
  - **Shelf level (low):** the bottom edge is 50 above the floor. It runs the **full width** at the front and back, so the cupboard has a shelf too.
  - **Bench level:** directly under the benchtop.
    - The back rail runs the full width.
    - The front rail covers **only the bench section**, so the cupboard front is open between the shelf and the top rail.
  - **Upper:** 70 deep, **flush with the post tops**, so a roof can rest on it. It runs the full width at the front and back.
    - This level only exists when the posts are at least 600 above the benchtop.
- **Side rails** (70 × 35, the full depth) at each level, on the left, middle and right post pairs. Each sits at least **50 mm** away from the long-rail notch at that level (the `GAP` rule), so no post has two notches at the same height.
- **Rail depth is chosen automatically**: 70 or 140, depending on how far the long rails sag.
  - The test uses timber stiffness E = 10 000 MPa (MGP10 pine) and a 5 mm sag limit.
  - Bench rail: a 50 kg point load at mid-span.
  - Shelf rail: 100 kg spread over the shelf, doubled to allow for long-term sag.
  - At the defaults, both the bench rails and the shelf rails come out at **140 × 35**.
  - The owner prefers deeper rails to a middle leg, because the floor is uneven.
- **Bearers:** 70 × 35 cross pieces, set between the front and back rails, flush with the rail tops.
  - They hold up the benchtop, the bench shelf and the cupboard shelf.
  - The benchtop bearers are placed beside the pan hangers.
- **Bolts:** M12 × 100 galvanised cup-head bolts, with a washer and nut on the inside face of the post.
  - Each head sits in a **32 mm counterbore, 10 mm deep** (a wide, shallow hole drilled first), so the outside faces are flat. This means plywood panels can be screwed straight over the frame later.
  - 70 mm rails get one bolt at each post they pass. 140 mm rails get two bolts, 40 mm in from each edge.
- **Benchtop:** two layers of 17 mm structural plywood glued together (34 mm total) by default.

### 2.2 Cupboard
- **Shelf:** its own 17 mm plywood shelf at the same height as the bench shelf (207 above the floor), on its own bearers.
- **Front:** open between the shelf and the upper front rail.
  - The mower has to be lifted onto the shelf or rolled up a small ramp.
- **Back:** braced by the back rails at all three levels.
- **No middle back rail.** It was removed at the owner's request because it held nothing up.

### 2.3 Bracing decisions (discussed, not all modelled yet)
- **Low side rails:** the owner asked whether they are needed. My advice was to keep them.
  - They are the main brace against the lower frame leaning **front to back**.
  - Plywood end panels would be an even better brace.
- **Tongue-and-groove boards** are much weaker bracing than plywood. Use them only as cladding, or put a diagonal brace or plywood behind them.
- **The owner's latest decision:** they will use **plywood panels**. That is why the bolts were changed to counterbored heads.
  - The panels themselves are **not yet in the model**. See section 6.

### 2.4 Storage under the benchtop
- **Large boxes:** All Set 80 L, 620 deep × 415 wide × 430 tall including the lid.
  - They're modelled as grey tapered tubs with lime-green lids, like the product photo.
  - They stand on the shelf, as many as fit, evenly spaced. At the defaults that's **4**.
  - A 60 L option (340 tall) is also available.
- **Food pans:** Trenton Gastroplast 1/1 pans, 530 × 325 at the rim, available 100 or 200 deep.
  - They hang by their rims on **20 × 12 aluminium angle runners**, screwed to **17 mm plywood hangers**. The hangers are screwed to the benchtop bearers.
  - Pans slide out of the front under the bench rail. At the defaults **5** fit.
  - The model uses the deepest pan that fits. 200 mm pans never fit above 80 L boxes.
- **Clash check:**
  - The pans are drawn in **red** if they would hit the boxes.
  - At a 900 benchtop, 100 mm pans hit the boxes by 31 mm. That is why the default became 935, which leaves 14 mm to spare.
- **Unknown:** the width of a pan's body just below the rim. I assumed about 300. **Measure a real pan before fixing the runners.**

### 2.5 Shopping prices (bunnings.com.au, checked 27 Dec 2026)
- Pine:
  - 70 × 35 MGP10 untreated: $3.79/m.
  - 140 × 35: $8.66/m.
- Posts:
  - Cypress 90 × 90: $23.11/m.
  - Woodhouse primed laminated 88 × 88, 2.4 m: $64.54.
  - H4 88 × 88, 2.4 m: $66.
- Plywood, 17 mm STRUCTAply sheet:
  - structural CD: $100.50;
  - F14 formwork: $85.
- Bolts and fixings:
  - M12 × 100 cup-head bolts: $19.75 per 12.
  - M12 washers: $0.33 each.
  - Titan batten screws: 100 mm $22.95; 75 mm $19.95.
  - Aquadhere Exterior glue: $16.05.
- Storage:
  - All Set boxes: 80 L $15.90; 60 L $11.90.
  - Metal Mate 20 × 12 aluminium angle: $16.95 per 3 m.
  - Food pans: no online price (Trenton International).
- **Estimated total at the defaults: $1,079.27.** This excludes the food pans. The third plywood sheet ($100.50) is mostly for the cupboard shelf and leaves a big offcut.

---

## 3. What the page does

`workbench.html` is one self-contained file. three.js and OrbitControls are pasted in, so it works offline and needs no build step. Open it in a browser.

**Left-hand panel:**
- **Size inputs:** the 5 inputs in section 2, plus **Reset to defaults**.
- **Exploded view:** a slider and buttons that pull the parts apart.
- **Show:** checkboxes that hide or show:
  - dimensions;
  - the benchtop;
  - the bearers;
  - the shelves;
  - the bolts;
  - the upper rails;
  - a 1.75 m person for scale;
  - the large boxes;
  - the pans and their runners.
- **Storage:** choose the box size and pan depth. The panel reports what fits.
- **Camera:** 3D, Front, Side, Top, and a joint close-up.
- **Buy at Bunnings:**
  - choose the posts (cypress, Woodhouse 88, H4 CCA, merbau or spotted-gum glulam), the benchtop (ply, acacia panel or hevea) and the plywood grade;
  - the live total;
  - **Open buy & cut list**.
- **Joinery:** **Open joinery cut spec**.

**Buy & cut list** (printable). One table to take to the shop:
- each board to buy, with a link and price;
- which lettered parts to cut from it, and the offcut;
- plywood rip plans;
- hardware;
- storage items;
- a parts key;
- the extra cost of each alternative.

**Joinery cut spec** (printable):
- **Post types:** posts with identical notches are grouped into types.
- **Per type:**
  - a notch table, with each edge measured from both the bottom and the top of the post;
  - a drawing of the two notched faces (face **L** for front/back rails, face **S** for side rails);
  - which way round each post goes.
- **Plan view:** a top-down cross-section through a notch.
- **Rails table:** every bolt hole, measured from the left end of each rail.
- **How to cut:** step-by-step instructions, including the counterbore drilling order.

**Settings** are saved in the browser's local storage under the key `workbench.settings.v1`.

---

## 4. How the code is organised

Everything is in the last `<script>` block of `workbench.html`, inside one function that runs immediately (`(function(){ ... })()`).

### 4.1 Coordinate system
- **Axes:** Y is up and X runs along the width (0 at the centre, left is negative). Z is the depth, with **+Z at the front**.
- **Units:** millimetres.
- `X0 = W/2` and `Z0 = D/2` are the outside faces of the frame.

### 4.2 Key constants (near the top of the script)
- `P`: post size. It's taken from the chosen post: 90, or 88 for Woodhouse and H4.
- `RT = 35`: rail thickness, which is also the notch depth.
- `TT`: benchtop thickness, taken from the chosen top.
- `PLY = 17`: plywood thickness.
- `GAP = 50`: the minimum solid post between two notches.
- `LOW_Y = 50`: the height of the shelf rails' bottom edge above the floor.
- `UPPER_DROP = 0`: the upper rails finish flush with the post tops.
- `E`, `SAG_LIMIT`, `RAIL_SIZES`, `pointSag`, `shelfSag`, `railFor()`: the sag check that picks the rail depth.
- `params`: the current input values: `{ C, B, D, H, TOP_Y }`.

### 4.3 Catalogues (prices, links and sizes)
- `STOCK`: timber sections and lengths.
- `POSTS`, `TOPS`, `PLYS`, `HW`, `BOXES`, `PANS`, `ANGLE_STOCK`.
- `KERF = 4`: the saw-cut allowance.

**To update prices, edit these objects only.**

### 4.4 Building the model
`build()` runs after every change. It:

1. Works out the overall width, the rail levels `L` (front/back) and `S` (side), the post columns `cols`, and the list of long rails `longRails`. Each long rail knows which posts it passes.
2. Builds each post as a stack of blocks. Where a block is inside a notch, it is cut back by 35, so the notches are real gaps in the 3D model.
3. Adds:
   - the rails, with `bolt()` placing the bolts;
   - the bearers;
   - the storage boxes, pans, hangers and runners;
   - the shelves and benchtop;
   - the dimension lines.
4. Builds `model`: the summary data, `cutParts` (lettered parts), `sheetParts`, and the storage counts. It then calls:
   - `renderBuyList(model)`, which uses `buyPlan()`, `packBoards()`, `groupBoards()` and `planSheets()`;
   - `renderSpec(model)`, for the joinery sheet.

**Helpers:**
- `register(obj, explodeDirection, group)` adds a part. The group name ties the part to a Show checkbox through `vis`.
- `box()` draws a timber block with a hover tooltip.

### 4.5 Board packing
- **Timber:** each board length is chosen by the **lowest price per millimetre actually used**. Every cut allows 4 mm for the saw blade, including the cut that frees the last piece.
- **Plywood:** sheets are ripped into lengthways strips. Leftover strips are reused for small parts such as the pan hangers.

### 4.6 Test hook
`window.__wb` exposes:
- `parts` and `model`;
- `setSize({C, B, D, H, TOP_Y})`;
- `setExplode(0..1)`.

---

## 5. How to work on it safely

1. **Keep a backup before big changes.** Older backups are kept next to this folder: `workbench.v4.bak.html` (before the buy list) and `workbench.v5.bak.html`.
2. **Edit the file with a code editor or an edit tool.**
   - Avoid PowerShell strings in double quotes for code edits. PowerShell treats `${...}` as its own variable syntax, which corrupts the JavaScript template strings.
3. **Preview it in a browser.**
   - Some preview panels cache the page. Add a changing query string to the address (for example `workbench.html?v=27`).
   - Then confirm that the new code is actually running, for example by checking for a new label.
4. **Check after every change:**
   - Look at a screenshot of the 3D view: default view, exploded view, and the joint close-up.
   - Open both printable sheets and check the numbers match the model. The notch heights in the spec must equal the rail positions in `model.L` / `model.S`.
   - Try extreme sizes with `__wb.setSize`. Examples:
     - `C: 0`: no cupboard;
     - a narrow `B` such as 1000;
     - a wide `B` such as 3000, where the rails should switch to 140;
     - a low `H`, so the upper rails disappear.
   - Make sure the browser console shows no errors.
5. **Keep everything in one file**, so it works offline and on GitHub Pages without a build step.
6. **Re-check Bunnings prices and links** if a lot of time has passed. Product codes are in the URLs (`_p0340166` and so on).

---

## 6. Open items and ideas (not done yet)

1. **Plywood end panels.** The owner has decided to clad with plywood.
   - Add panels to the model, the buy list and the cut list. Likely places: both ends of the bench, from the floor to the bench rail, and possibly the cupboard back and sides.
   - Decide whether panels replace the low side rails on the ends. I recommended keeping the rails unless panels go on.
   - The third plywood sheet already has a large offcut (about 1700 × 1200) that could supply the end panels.
2. **Roof** on the flush upper rails. Also consider galvanised straps over the post tops: the top bolt is only about 35 mm below the end grain, which could split.
3. **Cupboard doors** and a back panel. The counterbored bolts already allow for these.
4. **Pegboard or tool wall** above the benchtop, and **an upper shelf** for boxes, as in the reference photo.
5. **Mower access:** a small ramp, or a lower floor in the cupboard. The cupboard shelf is 207 above the ground.
6. **Measure a real food pan** (the body width just under the rim) and adjust `PAN_W` / runner spacing if needed.
7. **Push the latest `workbench.html` and this README** to `apilosof/workbench`, so the live copy is up to date.
