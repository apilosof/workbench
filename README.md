# Workbench planner

Open the [live planner](https://apilosof.github.io/workbench/) or open `index.html` locally. The site has three independent 3D models. Each page remembers its own settings in the browser and has printable shopping, cutting, and assembly or joinery sheets. The files work offline when kept together; there is no build step. GitHub Pages serves `index.html` from the root of `main`, with Jekyll disabled by `.nojekyll`.

| Unit | Default size (mm) | Design |
| --- | --- | --- |
| [Bench](workbench.html) | 1800 wide × 650 deep × 935 high | Width is measured end to end, including the posts. Four 88 × 88 mm Woodhouse corner posts finish at 902 under a 33 mm acacia top. Two 70 × 35 bottom rails each bear on a centre foot. The lower shelf holds three 60 L boxes. Eight 100 mm deep food pans hang in two rows, with 115 mm between the lower row and the boxes. |
| [Side cupboard](cupboard.html) | 814 wide × 650 deep × 2400 high | Four separate posts, plywood sides and back, and a 600 mm clear front opening. The mower deck is 122 mm above the floor. The tall unit needs a wall restraint to prevent tipping. |
| [Wall-mounted shelf unit](shelf-unit.html) | 1800 wide × 300 deep × 700 high | Two shelves on rear rails that bolt to the wall. The unit starts 1450 mm above the floor and puts no load on the bench. Check reach and headroom before choosing a height. |

## Before building

- The bench's top rails sit on steps cut into the tops of the posts. The steps carry downward load, but there is no wood above the rails to trap them. Check the bolt distances from the post ends, and confirm separate ties and frame bracing. Fit both centre feet to the actual floor so they carry load.
- Trial-fit an actual food pan before drilling the runners. Check the rim and the width just below it, the fit of the 12 mm runner ledges, and how the loaded hangers attach to the bearers. The model shows clearances, not a tested load rating.
- Choose the cupboard connections and any ramp for the actual mower load. For the shelf unit, locate structural studs or sound masonry and pick wall bolts for the wall and shelf loads. Do not mount it to plasterboard or cladding alone. The shopping sheets identify fixings that are not priced.
- The units are for a covered outdoor site. Seal bare timber and plywood cuts, use suitable corrosion-resistant fasteners, and verify current stock and prices before buying.
- The default acacia panel is sold for indoor use. For this covered outdoor location, check the panel is suitable for the exposure. If you use it, seal all faces and edges and use fixings that let the timber move.

## Code and checks

- `workbench.html` contains the bench model, its controls, and the cut and joinery sheets. Its browser test hook is `window.__wb`; `setSize({ W, D, TOP_Y })` changes overall width, overall depth, and benchtop height.
- `storage-units.js` builds the cupboard and wall shelf. Each derives its 3D parts and cut list from the same dimensions.
- `materials.js` holds the shared timber and plywood catalogue and stock-cut calculations. The cut lists prefer regular lengths of the selected timber and mark Special Order items when needed. A regular listing does not guarantee local stock. `three-orbit.js` is the bundled 3D library and camera controls.
- After changing a model, check the 3D and exploded views, then verify the printed parts and dimensions at the defaults and at the input limits. For the bench also check pan depth and clearance warnings, the main post length after changing top material, and the front and back centre feet.
