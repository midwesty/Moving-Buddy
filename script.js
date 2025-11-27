/* MovingBuddy v1.7
   - 1 "unit" = 6 inches.
   - CELL_PIXELS controls visual scaling for each 6" cell.
*/
const UNIT_INCHES = 6;
const CELL_PIXELS = 12; // 6" = 12px

let appState = {
  moves: {},
  currentMoveName: null,
  containerHeights: {},
  selectedItemId: null,
  selectedContainerId: null,
  templatesCollapsed: false,
  containersCollapsed: false,
  addTemplateCollapsed: false, // NEW: collapsible Add Item/Template
  history: { past: [], future: [] }
};

const LS_KEY = 'movingBuddyMoves_v1';

/* Standard templates */
const DEFAULT_TEMPLLES = [
{ "name": "Small Box", "L": 16, "W": 12, "H": 12 },
  { "name": "Medium Box", "L": 18, "W": 18, "H": 16 },
  { "name": "Large Box", "L": 24, "W": 18, "H": 18 },
  { "name": "XL Box", "L": 24, "W": 18, "H": 24 },
  { "name": "Wardrobe Box", "L": 24, "W": 20, "H": 48 },
  { "name": "Lamp Box", "L": 12, "W": 12, "H": 40 },
  { "name": "Poster/Art Box", "L": 36, "W": 4, "H": 30 },
  { "name": "Books Box (Heavy Duty)", "L": 16, "W": 12, "H": 16 },

  { "name": "Plastic Bin (Large)", "L": 30, "W": 18, "H": 14 },
  { "name": "Plastic Bin (XL)", "L": 36, "W": 20, "H": 16 },
  { "name": "Underbed Storage Bin", "L": 40, "W": 20, "H": 6 },

  { "name": "Twin Mattress", "L": 75, "W": 38, "H": 10 },
  { "name": "Twin XL Mattress", "L": 80, "W": 38, "H": 10 },
  { "name": "Full Mattress", "L": 75, "W": 54, "H": 12 },
  { "name": "Queen Mattress", "L": 80, "W": 60, "H": 12 },
  { "name": "King Mattress", "L": 80, "W": 76, "H": 12 },
  { "name": "California King Mattress", "L": 84, "W": 72, "H": 12 },

  { "name": "Box Spring (Queen)", "L": 80, "W": 60, "H": 9 },
  { "name": "Box Spring (King)", "L": 80, "W": 76, "H": 9 },

  { "name": "Bed Frame (Queen)", "L": 82, "W": 62, "H": 8 },
  { "name": "Bed Frame (King)", "L": 82, "W": 78, "H": 8 },
  { "name": "Headboard (Queen)", "L": 62, "W": 3, "H": 48 },
  { "name": "Headboard (King)", "L": 78, "W": 3, "H": 48 },

  { "name": "Dresser (6 Drawer)", "L": 60, "W": 20, "H": 32 },
  { "name": "Dresser (Tallboy)", "L": 36, "W": 18, "H": 54 },
  { "name": "Nightstand", "L": 22, "W": 16, "H": 24 },
  { "name": "Wardrobe Armoire", "L": 36, "W": 22, "H": 72 },

  { "name": "Bookshelf (Tall)", "L": 30, "W": 12, "H": 72 },
  {
    "name": "Bookshelf (storage)",
    "L": 36,
    "W": 12,
    "H": 72,
    "hasStorage": true,
    "slots": 4,
    "slotL": 36,
    "slotW": 12,
    "slotH": 16
  },

  { "name": "Cube Shelf (3x3)", "L": 36, "W": 12, "H": 36 },
  { "name": "Cube Shelf (4x4)", "L": 60, "W": 15, "H": 60 },

  { "name": "Couch (3 Seat)", "L": 84, "W": 36, "H": 34 },
  { "name": "Loveseat", "L": 60, "W": 32, "H": 34 },
  { "name": "Recliner", "L": 38, "W": 36, "H": 42 },
  { "name": "Sectional (Corner Piece)", "L": 40, "W": 40, "H": 34 },
  { "name": "Sectional (Seat Piece)", "L": 36, "W": 36, "H": 34 },

  { "name": "Coffee Table", "L": 48, "W": 24, "H": 18 },
  { "name": "End Table", "L": 20, "W": 20, "H": 22 },
  { "name": "Ottoman", "L": 28, "W": 20, "H": 18 },
  { "name": "TV Stand", "L": 55, "W": 18, "H": 24 },

  { "name": "55\" TV (boxed)", "L": 52, "W": 6, "H": 32 },
  { "name": "65\" TV (boxed)", "L": 62, "W": 7, "H": 38 },
  { "name": "Soundbar (boxed)", "L": 40, "W": 6, "H": 4 },

  { "name": "Desk (Standard)", "L": 48, "W": 24, "H": 30 },
  { "name": "Desk (Large)", "L": 60, "W": 30, "H": 30 },
  { "name": "Office Chair", "L": 28, "W": 28, "H": 40 },
  { "name": "Filing Cabinet (2 Drawer)", "L": 18, "W": 15, "H": 28 },
  { "name": "Filing Cabinet (4 Drawer)", "L": 18, "W": 15, "H": 52 },

  { "name": "Computer Tower", "L": 18, "W": 8, "H": 20 },
  { "name": "27\" Monitor (boxed)", "L": 28, "W": 6, "H": 20 },
  { "name": "Printer", "L": 18, "W": 16, "H": 10 },

  { "name": "Kitchen Table (4 Seat)", "L": 48, "W": 36, "H": 30 },
  { "name": "Dining Chair", "L": 18, "W": 18, "H": 36 },
  { "name": "Bar Stool", "L": 16, "W": 16, "H": 30 },
  { "name": "China Cabinet", "L": 40, "W": 16, "H": 72 },

  { "name": "Microwave", "L": 20, "W": 15, "H": 12 },
  { "name": "Mini Fridge", "L": 20, "W": 20, "H": 32 },
  { "name": "Air Fryer", "L": 15, "W": 15, "H": 16 },
  { "name": "Toaster Oven", "L": 18, "W": 12, "H": 12 },

  { "name": "Vacuum Cleaner", "L": 13, "W": 14, "H": 44 },
  { "name": "Shop Vac (Small)", "L": 16, "W": 16, "H": 22 },

  { "name": "Dog Kennel (Small)", "L": 24, "W": 18, "H": 20 },
  { "name": "Dog Kennel (Medium)", "L": 32, "W": 22, "H": 24 },
  { "name": "Dog Kennel (Large)", "L": 42, "W": 28, "H": 30 },
  { "name": "Cat Carrier", "L": 22, "W": 14, "H": 14 },
  { "name": "Aquarium (20 Gallon)", "L": 24, "W": 13, "H": 17 },
  { "name": "Terrarium (40 Breeder)", "L": 36, "W": 18, "H": 18 },

  { "name": "Bicycle (Adult)", "L": 68, "W": 24, "H": 44 },
  { "name": "Scooter (Kick)", "L": 28, "W": 6, "H": 34 },

  { "name": "Acoustic Guitar Case", "L": 44, "W": 17, "H": 6 },
  { "name": "Electric Guitar Case", "L": 42, "W": 14, "H": 5 },
  { "name": "Bass Guitar Case", "L": 48, "W": 17, "H": 5 },
  { "name": "Keyboard (61-key boxed)", "L": 40, "W": 16, "H": 6 },
  { "name": "Guitar Amp (1x12)", "L": 24, "W": 12, "H": 20 },

  { "name": "Luggage (Carry-on)", "L": 22, "W": 14, "H": 9 },
  { "name": "Luggage (Checked)", "L": 28, "W": 18, "H": 12 },
  { "name": "Duffel Bag", "L": 28, "W": 14, "H": 14 },

  { "name": "Folding Table (6 ft)", "L": 72, "W": 30, "H": 3 },
  { "name": "Camping Chair", "L": 35, "W": 7, "H": 7 },
  { "name": "Cooler (Large)", "L": 30, "W": 18, "H": 16 },

  { "name": "Crib (Disassembled)", "L": 56, "W": 30, "H": 6 },
  { "name": "Pack and Play", "L": 40, "W": 10, "H": 10 },
  { "name": "Toy Box", "L": 30, "W": 18, "H": 16 },

  { "name": "Books (Small Bundle)", "L": 12, "W": 10, "H": 10 },
  { "name": "Blanket Bundle", "L": 24, "W": 18, "H": 14 },
  { "name": "Pillow Bag", "L": 28, "W": 18, "H": 20 },

  { "name": "Floor Lamp", "L": 12, "W": 12, "H": 60 },
  { "name": "Table Lamp", "L": 10, "W": 10, "H": 20 },
  { "name": "Area Rug (Rolled)", "L": 60, "W": 10, "H": 10 },

  { "name": "Folding Chair", "L": 18, "W": 4, "H": 42 },
  { "name": "Weight Bench", "L": 48, "W": 18, "H": 20 },
  { "name": "Dumbbell Set (Boxed)", "L": 20, "W": 12, "H": 12 },

  { "name": "Storage Shelf (Metal Heavy Duty)", "L": 48, "W": 18, "H": 72 },
  {
    name: 'Bookshelf (storage)',
    L: 36,
    W: 12,
    H: 72,
    hasStorage: true,
    slots: 4,
    slotL: 36,
    slotW: 12,
    slotH: 16
  }
];

/* Orientation helpers (3D rotation) */
function ensureItemOrientationFields(item) {
  if (
    item.baseLengthInches == null ||
    item.baseWidthInches == null ||
    item.baseHeightInches == null
  ) {
    const l = item.lengthInches || 6;
    const w = item.widthInches || 6;
    const h = item.heightInches || 6;
    item.baseLengthInches = l;
    item.baseWidthInches = w;
    item.baseHeightInches = h;
  }
  if (typeof item.orientationIndex !== 'number') {
    item.orientationIndex = 0;
  }
}

function updateItemDimsFromOrientation(item) {
  ensureItemOrientationFields(item);
  let o = item.orientationIndex || 0;
  o = ((o % 6) + 6) % 6;
  item.orientationIndex = o;
  const L = item.baseLengthInches;
  const W = item.baseWidthInches;
  const H = item.baseHeightInches;
  let len, wid, ht;

  switch (o) {
    case 0:
      len = L;
      wid = W;
      ht = H;
      break;
    case 1:
      len = W;
      wid = L;
      ht = H;
      break;
    case 2:
      len = W;
      wid = H;
      ht = L;
      break;
    case 3:
      len = H;
      wid = W;
      ht = L;
      break;
    case 4:
      len = L;
      wid = H;
      ht = W;
      break;
    case 5:
      len = H;
      wid = L;
      ht = W;
      break;
    default:
      len = L;
      wid = W;
      ht = H;
  }

  item.lengthInches = len;
  item.widthInches = wid;
  item.heightInches = ht;
  const move = getCurrentMove();
  if (typeof item.location === 'number' && item.insideParentId == null && move) {
    const c = getContainer(move, item.location);
    const cState = appState.containerHeights[c?.id];
    if (c && cState) {
      const wUnits = inchesToUnits(item.lengthInches);
      const hUnits = inchesToUnits(item.widthInches);
      if (item.xUnits == null) item.xUnits = 0;
      if (item.yUnits == null) item.yUnits = 0;
      item.xUnits = Math.max(
        0,
        Math.min(item.xUnits, cState.widthUnits - wUnits)
      );
      item.yUnits = Math.max(
        0,
        Math.min(item.yUnits, cState.heightUnits - hUnits)
      );
    }
  }
}

function rotateItemXY(item) {
  ensureItemOrientationFields(item);
  let o = item.orientationIndex || 0;
  o = ((o % 6) + 6) % 6;
  if (o % 2 === 0) o = o + 1;
  else o = o - 1;
  item.orientationIndex = o;
  updateItemDimsFromOrientation(item);
}

function rotateItem3D(item) {
  ensureItemOrientationFields(item);
  let o = item.orientationIndex || 0;
  o = ((o % 6) + 6) % 6;
  const group = Math.floor(o / 2); // 0,1,2
  const newGroup = (group + 1) % 3;
  const newOri = newGroup * 2;
  item.orientationIndex = newOri;
  updateItemDimsFromOrientation(item);
}

/* History (undo/redo) */
function getStateSnapshot() {
  return {
    moves: JSON.parse(JSON.stringify(appState.moves)),
    currentMoveName: appState.currentMoveName
  };
}

function restoreStateSnapshot(snapshot) {
  appState.moves = snapshot.moves;
  appState.currentMoveName = snapshot.currentMoveName;
  appState.selectedItemId = null;
  appState.selectedContainerId = null;
}

function pushHistory() {
  if (!appState.history) {
    appState.history = { past: [], future: [] };
  }
  const snap = getStateSnapshot();
  appState.history.past.push(snap);
  if (appState.history.past.length > 50) {
    appState.history.past.shift();
  }
  appState.history.future = [];
}

function undo() {
  if (!appState.history || appState.history.past.length === 0) return;
  const currentSnap = getStateSnapshot();
  const prevSnap = appState.history.past.pop();
  if (!appState.history.future) appState.history.future = [];
  appState.history.future.push(currentSnap);
  restoreStateSnapshot(prevSnap);
  saveMovesToStorage();
  renderAll();
}

function redo() {
  if (!appState.history || appState.history.future.length === 0) return;
  const currentSnap = getStateSnapshot();
  const nextSnap = appState.history.future.pop();
  if (!appState.history.past) appState.history.past = [];
  appState.history.past.push(currentSnap);
  restoreStateSnapshot(nextSnap);
  saveMovesToStorage();
  renderAll();
}

/* Storage helpers */
function loadMovesFromStorage() {
  try {
    const txt = localStorage.getItem(LS_KEY);
    if (!txt) return {};
    return JSON.parse(txt);
  } catch {
    return {};
  }
}

function saveMovesToStorage() {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(appState.moves));
  } catch {}
}

function addDefaultTemplatesToMove(move) {
  if (!move.itemTemplates) move.itemTemplates = [];
  if (!move.nextIds) move.nextIds = { container: 1, template: 1, item: 1 };
  const existingNames = new Set(move.itemTemplates.map(t => t.name));
  DEFAULT_TEMPLLES.forEach(dt => {
    if (existingNames.has(dt.name)) return;
    const id = move.nextIds.template++;
    const tpl = {
      id,
      name: dt.name,
      lengthInches: dt.L,
      widthInches: dt.W,
      heightInches: dt.H,
      hasStorage: !!dt.hasStorage,
      storageSlots: dt.hasStorage ? dt.slots || 4 : 0,
      isDefault: true
    };
    if (dt.slotL && dt.slotW && dt.slotH) {
      tpl.slotLengthInches = dt.slotL;
      tpl.slotWidthInches = dt.slotW;
      tpl.slotHeightInches = dt.slotH;
    }
    move.itemTemplates.push(tpl);
  });
}

function createEmptyMove() {
  const move = {
    containers: [],
    itemTemplates: [],
    items: [],
    nextIds: { container: 1, template: 1, item: 1 },
    staging: {
      x: null,
      y: null,
      widthPx: 280,
      heightPx: 300
    }
  };
  addDefaultTemplatesToMove(move);
  return move;
}

function upgradeMovesIfNeeded() {
  Object.values(appState.moves).forEach(move => {
    if (!move.nextIds) move.nextIds = { container: 1, template: 1, item: 1 };
    if (!move.itemTemplates) move.itemTemplates = [];
    if (!move.items) move.items = [];
    if (!move.staging)
      move.staging = { x: null, y: null, widthPx: 280, heightPx: 300 };
    const tmplIds = move.itemTemplates.map(t => t.id || 0);
    const maxTmplId = tmplIds.length ? Math.max(...tmplIds) : 0;
    if (move.nextIds.template <= maxTmplId) {
      move.nextIds.template = maxTmplId + 1;
    }
    addDefaultTemplatesToMove(move);
    move.itemTemplates.forEach(t => {
      if (typeof t.isDefault !== 'boolean') {
        t.isDefault = false;
      }
    });
    move.items.forEach(item => {
      ensureItemOrientationFields(item);
      if (typeof item.orientationIndex !== 'number') item.orientationIndex = 0;
      updateItemDimsFromOrientation(item);
    });
  });
  saveMovesToStorage();
}

function ensureInitialMove() {
  appState.moves = loadMovesFromStorage();
  const names = Object.keys(appState.moves);
  if (names.length === 0) {
    appState.moves['My First Move'] = createEmptyMove();
    appState.currentMoveName = 'My First Move';
    saveMovesToStorage();
  } else {
    appState.currentMoveName = names[0];
    upgradeMovesIfNeeded();
  }
}

function getCurrentMove() {
  return appState.moves[appState.currentMoveName];
}

function getContainer(move, id) {
  return move.containers.find(c => c.id === id) || null;
}

function getItem(move, id) {
  return move.items.find(i => i.id === id) || null;
}

function getTemplate(move, id) {
  return move.itemTemplates.find(t => t.id === id) || null;
}

function inchesToUnits(inches) {
  return Math.max(1, Math.round(inches / UNIT_INCHES));
}

function ensurePositions(move) {
  let changed = false;
  if (!move.staging) {
    move.staging = { x: null, y: null, widthPx: 280, heightPx: 300 };
    changed = true;
  }
  let xCursor = 20;
  let maxBottom = 0;
  move.containers.forEach(c => {
    const wUnits = inchesToUnits(c.lengthInches || 12);
    const hUnits = inchesToUnits(c.widthInches || 12);
    const wPx = wUnits * CELL_PIXELS;
    const hPx = hUnits * CELL_PIXELS;
    if (c.posX == null || c.posY == null) {
      c.posX = xCursor;
      c.posY = 40;
      xCursor += wPx + 40;
      changed = true;
    }
    const bottom = c.posY + hPx;
    if (bottom > maxBottom) maxBottom = bottom;
  });
  const st = move.staging;
  if (st.widthPx == null) {
    st.widthPx = 280;
    changed = true;
  }
  if (st.heightPx == null) {
    st.heightPx = maxBottom > 0 ? maxBottom - 40 : 300;
    changed = true;
  }
  if (st.x == null || st.y == null) {
    let maxRight = 20;
    move.containers.forEach(c => {
      const wUnits = inchesToUnits(c.lengthInches || 12);
      const wPx = wUnits * CELL_PIXELS;
      maxRight = Math.max(maxRight, c.posX + wPx);
    });
    st.x = maxRight + 40;
    st.y = 40;
    changed = true;
  }
  if (changed) saveMovesToStorage();
}

function computeContainerLayoutPositions(move) {
  const layoutArea = document.getElementById('layoutArea');
  ensurePositions(move);
  const positions = {};
  let maxRight = 0;
  let maxBottom = 0;

  move.containers.forEach(c => {
    const wUnits = inchesToUnits(c.lengthInches || 12);
    const hUnits = inchesToUnits(c.widthInches || 12);
    const wPx = wUnits * CELL_PIXELS;
    const hPx = hUnits * CELL_PIXELS;
    const x = c.posX;
    const y = c.posY;
    positions[c.id] = {
      x,
      y,
      widthPx: wPx,
      heightPx: hPx,
      widthUnits: wUnits,
      heightUnits: hUnits
    };
    maxRight = Math.max(maxRight, x + wPx);
    maxBottom = Math.max(maxBottom, y + hPx);
  });

  const st = move.staging;
  positions['_staging'] = {
    x: st.x,
    y: st.y,
    widthPx: st.widthPx,
    heightPx: st.heightPx
  };
  maxRight = Math.max(maxRight, st.x + st.widthPx);
  maxBottom = Math.max(maxBottom, st.y + st.heightPx);

  const worldWidth = Math.max(800, maxRight + 40);
  const worldHeight = Math.max(500, maxBottom + 80);
  layoutArea.style.width = worldWidth + 'px';
  layoutArea.style.height = worldHeight + 'px';
  return positions;
}

function recomputeHeights() {
  const move = getCurrentMove();
  appState.containerHeights = {};
  move.containers.forEach(c => {
    const wUnits = inchesToUnits(c.lengthInches);
    const hUnits = inchesToUnits(c.widthInches);
    const grid = [];
    for (let x = 0; x < wUnits; x++) {
      const col = [];
      for (let y = 0; y < hUnits; y++) col.push(0);
      grid.push(col);
    }
    appState.containerHeights[c.id] = {
      widthUnits: wUnits,
      heightUnits: hUnits,
      heights: grid
    };
  });

  const items = getCurrentMove()
    .items.filter(
      i =>
        typeof i.location === 'number' &&
        i.insideParentId == null
    )
    .sort((a, b) => a.id - b.id);

  items.forEach(item => {
    const cId = item.location;
    const cState = appState.containerHeights[cId];
    const container = getContainer(getCurrentMove(), cId);
    if (!cState || !container) return;
    const wUnits = inchesToUnits(item.lengthInches);
    const hUnits = inchesToUnits(item.widthInches);
    const x0 = item.xUnits || 0;
    const y0 = item.yUnits || 0;
    let baseHeight = 0;
    for (let x = x0; x < x0 + wUnits && x < cState.widthUnits; x++) {
      for (let y = y0; y < y0 + hUnits && y < cState.heightUnits; y++) {
        baseHeight = Math.max(baseHeight, cState.heights[x][y]);
      }
    }
    item.baseHeight = baseHeight;
    item.topHeight = baseHeight + item.heightInches;
    for (let x = x0; x < x0 + wUnits && x < cState.widthUnits; x++) {
      for (let y = y0; y < y0 + hUnits && y < cState.heightUnits; y++) {
        cState.heights[x][y] = item.topHeight;
      }
    }
  });

  items.forEach(item => {
    const container = getContainer(getCurrentMove(), item.location);
    if (!container) return;
    item.fullnessRatio = item.topHeight / container.heightInches;
  });
}

/* Color logic */
function fullnessColor(ratio) {
  if (ratio == null) return '#d0f0ff';
  const eps = 0.01;
  if (ratio < 0.5) return '#c8f7d4'; // green
  if (Math.abs(ratio - 1.0) <= eps) return '#ffd28a'; // orange at full
  if (ratio < 1.0) return '#fff3b0'; // yellow
  return '#ffb3b3'; // red above full
}

function changeItemLocation(move, item, newLocation, opts = {}) {
  const tpl = getTemplate(move, item.templateId);
  const hadLocation = item.location;
  if (tpl && tpl.hasStorage) {
    const children = move.items.filter(i => i.insideParentId === item.id);
    if (children.length > 0 && hadLocation !== newLocation) {
      const msg =
        'This storage item has contents.\n\n' +
        'OK = move shelf WITH all stored items.\n' +
        'Cancel = move shelf ONLY and send stored items to Garage.';
      const moveWith = confirm(msg);
      if (moveWith) {
        children.forEach(ch => {
          ch.location = newLocation;
        });
      } else {
        children.forEach(ch => {
          ch.insideParentId = null;
          ch.insideSlotIndex = null;
          ch.location = 'garage';
          ch.stagingLeftPx = null;
          ch.stagingTopPx = null;
        });
      }
    }
  }

  item.location = newLocation;
  if (newLocation === 'staging') {
    if (opts.stagingLeftPx != null) item.stagingLeftPx = opts.stagingLeftPx;
    if (opts.stagingTopPx != null) item.stagingTopPx = opts.stagingTopPx;
    item.xUnits = 0;
    item.yUnits = 0;
  } else if (typeof newLocation === 'number') {
    if (opts.xUnits != null) item.xUnits = opts.xUnits;
    if (opts.yUnits != null) item.yUnits = opts.yUnits;
    item.stagingLeftPx = null;
    item.stagingTopPx = null;
  } else if (newLocation === 'garage') {
    item.stagingLeftPx = null;
    item.stagingTopPx = null;
    item.xUnits = 0;
    item.yUnits = 0;
  }
}

/* Rotate container facing (swap length/width, clamp items) */
function rotateContainerFacing(containerId) {
  const move = getCurrentMove();
  const c = getContainer(move, containerId);
  if (!c) return;
  pushHistory();

  // Swap length & width inches
  const tmp = c.lengthInches;
  c.lengthInches = c.widthInches;
  c.widthInches = tmp;

  const newWidthUnits = inchesToUnits(c.lengthInches);
  const newHeightUnits = inchesToUnits(c.widthInches);

  // Clamp top-level items to stay inside new bounds
  move.items.forEach(item => {
    if (item.location === containerId && item.insideParentId == null) {
      const wUnits = inchesToUnits(item.lengthInches);
      const hUnits = inchesToUnits(item.widthInches);
      if (item.xUnits == null) item.xUnits = 0;
      if (item.yUnits == null) item.yUnits = 0;
      item.xUnits = Math.max(0, Math.min(item.xUnits, newWidthUnits - wUnits));
      item.yUnits = Math.max(
        0,
        Math.min(item.yUnits, newHeightUnits - hUnits)
      );
    }
  });

  saveMovesToStorage();
  renderAll();
}

/* Empty container helper */
function emptyContainerContents(containerId) {
  const move = getCurrentMove();
  const c = getContainer(move, containerId);
  if (!c) return;
  const choice = prompt(
    `Empty contents of "${c.name}":\n\n` +
      '1 = Move items to Garage\n' +
      '2 = Move items to Staging area\n' +
      '3 = Delete items\n\n' +
      'Enter 1, 2, or 3:'
  );
  if (!choice) return;
  const opt = choice.trim();
  if (!['1', '2', '3'].includes(opt)) {
    alert('Invalid choice. Please enter 1, 2, or 3.');
    return;
  }

  pushHistory();

  const items = move.items.filter(i => i.location === containerId);

  if (opt === '1' || opt === '2') {
    const positions = computeContainerLayoutPositions(move);
    const st = positions['_staging'];
    let offsetX = st ? st.x + 20 : 20;
    let offsetY = st ? st.y + 20 : 20;

    items.forEach(i => {
      i.insideParentId = null;
      i.insideSlotIndex = null;
      i.stagingLeftPx = null;
      i.stagingTopPx = null;

      if (opt === '1') {
        i.location = 'garage';
      } else {
        i.location = 'staging';
        i.stagingLeftPx = offsetX;
        i.stagingTopPx = offsetY;
        offsetY += 20;
      }
    });
  } else if (opt === '3') {
    move.items = move.items.filter(i => i.location !== containerId);
  }

  saveMovesToStorage();
  renderAll();
}

function renderAll() {
  const move = getCurrentMove();
  recomputeHeights();

  /* Container list (left panel) */
  const containerList = document.getElementById('containerList');
  containerList.innerHTML = '';
  if (move.containers.length === 0) {
    containerList.innerHTML = '<div class="muted">No containers yet.</div>';
  } else {
    move.containers.forEach(c => {
      const div = document.createElement('div');
      div.className = 'muted clickable';
      const lenFt = (c.lengthInches / 12).toFixed(1);
      const widFt = (c.widthInches / 12).toFixed(1);
      const hFt = (c.heightInches / 12).toFixed(1);
      div.textContent = `${c.name} (${lenFt} x ${widFt} x ${hFt} ft)`;
      if (appState.selectedContainerId === c.id) {
        div.style.fontWeight = 'bold';
      }
      div.addEventListener('click', () => {
        appState.selectedContainerId = c.id;
        renderContainerEditPanel();
      });
      containerList.appendChild(div);
    });
  }

  if (!appState.selectedContainerId && move.containers.length > 0) {
    document.getElementById('containerEdit').textContent =
      'Click a container above to edit.';
  } else if (!move.containers.length) {
    document.getElementById('containerEdit').textContent = '';
  }

  /* Container section collapse */
  const containerControls = document.getElementById('containerControls');
  const containerToggleBtn = document.getElementById('btnToggleContainers');
  if (containerControls && containerToggleBtn) {
    containerControls.style.display = appState.containersCollapsed
      ? 'none'
      : 'block';
    containerToggleBtn.textContent = appState.containersCollapsed
      ? 'Show'
      : 'Hide';
  }

  /* Templates */
  const tplList = document.getElementById('templateList');
  tplList.innerHTML = '';
  const searchVal =
    (document.getElementById('templateSearch')?.value || '').toLowerCase();
  const viewFilterEl = document.getElementById('templateViewFilter');
  const viewFilter = viewFilterEl ? viewFilterEl.value : 'all';

  let list = move.itemTemplates.slice().sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  let any = false;
  list.forEach(t => {
    if (viewFilter === 'default' && !t.isDefault) return;
    if (viewFilter === 'user' && t.isDefault) return;
    if (searchVal && !t.name.toLowerCase().includes(searchVal)) return;
    any = true;

    const row = document.createElement('div');
    row.className = 'template-row';
    const dims = `${(t.lengthInches / 12).toFixed(1)}x${(
      t.widthInches / 12
    ).toFixed(1)}x${(t.heightInches / 12).toFixed(1)} ft`;
    const leftSpan = document.createElement('span');
    leftSpan.textContent = `${t.name} (${dims})${
      t.hasStorage ? ' [storage]' : ''
    }`;
    const btnSpawn = document.createElement('button');
    btnSpawn.textContent = 'Spawn';
    btnSpawn.className = 'small';
    btnSpawn.onclick = () => {
      pushHistory();
      spawnItemFromTemplate(t.id);
    };

    const btnEditTpl = document.createElement('button');
    btnEditTpl.textContent = 'Edit';
    btnEditTpl.className = 'small';
    btnEditTpl.onclick = () => {
      editTemplate(t.id);
    };

    const btnDeleteTpl = document.createElement('button');
    btnDeleteTpl.textContent = 'Delete';
    btnDeleteTpl.className = 'small';
    btnDeleteTpl.onclick = () => {
      if (
        !confirm('Delete this template? Existing items will not be removed.')
      )
        return;
      pushHistory();
      const m = getCurrentMove();
      m.itemTemplates = m.itemTemplates.filter(tt => tt.id !== t.id);
      saveMovesToStorage();
      renderAll();
    };

    const btnWrap = document.createElement('div');
    btnWrap.appendChild(btnSpawn);
    btnWrap.appendChild(btnEditTpl);
    btnWrap.appendChild(btnDeleteTpl);

    row.appendChild(leftSpan);
    row.appendChild(btnWrap);
    tplList.appendChild(row);
  });

  if (!any) {
    tplList.innerHTML = '<div class="muted">No templates match this view.</div>';
  }

  const controls = document.getElementById('templateControls');
  const toggleBtn = document.getElementById('btnToggleTemplates');
  if (controls && toggleBtn) {
    controls.style.display = appState.templatesCollapsed ? 'none' : 'block';
    toggleBtn.textContent = appState.templatesCollapsed ? 'Show' : 'Hide';
  }

  // NEW: Add Item/Template collapse
  const addTplControls = document.getElementById('addTemplateControls');
  const addTplBtn = document.getElementById('btnToggleAddTemplate');
  if (addTplControls && addTplBtn) {
    addTplControls.style.display = appState.addTemplateCollapsed
      ? 'none'
      : 'block';
    addTplBtn.textContent = appState.addTemplateCollapsed ? 'Show' : 'Hide';
  }

  /* Layout area */
  const layoutArea = document.getElementById('layoutArea');
  layoutArea.innerHTML = '';
  const positions = computeContainerLayoutPositions(move);

  /* Containers in layout */
  move.containers.forEach(c => {
    const pos = positions[c.id];
    const div = document.createElement('div');
    div.className = 'container-rect';
    div.style.left = pos.x + 'px';
    div.style.top = pos.y + 'px';
    div.style.width = pos.widthPx + 'px';
    div.style.height = pos.heightPx + 'px';
    layoutArea.appendChild(div);

    const label = document.createElement('div');
    label.className = 'container-label';
    label.textContent = c.name;
    label.style.left = pos.x + 'px';
    label.style.top = pos.y - 18 + 'px';
    label.dataset.containerId = c.id;
    label.addEventListener('mousedown', startContainerDrag);
    label.addEventListener('click', e => {
      e.stopPropagation();
      appState.selectedContainerId = c.id;
      renderContainerEditPanel();
    });
    label.addEventListener('dblclick', e => {
      e.stopPropagation();
      openContainerModal(c.id);
    });
    layoutArea.appendChild(label);
  });

  /* Staging */
  const stagingPos = positions['_staging'];
  if (stagingPos) {
    const sDiv = document.createElement('div');
    sDiv.className = 'staging-area';
    sDiv.style.left = stagingPos.x + 'px';
    sDiv.style.top = stagingPos.y + 'px';
    sDiv.style.width = stagingPos.widthPx + 'px';
    sDiv.style.height = stagingPos.heightPx + 'px';
    layoutArea.appendChild(sDiv);

    const sLabel = document.createElement('div');
    sLabel.className = 'staging-label';
    sLabel.textContent = 'Staging Area';
    sLabel.style.left = stagingPos.x + 'px';
    sLabel.style.top = stagingPos.y - 18 + 'px';
    sLabel.addEventListener('mousedown', startStagingDrag);
    layoutArea.appendChild(sLabel);
  }

  /* Items */
/* Items (STACK-ORDERED DRAWING) */
const drawItems = move.items
  .filter(i => i.location !== 'garage' && i.insideParentId == null)
  .sort((a, b) => {
    const ah = a.topHeight || 0;
    const bh = b.topHeight || 0;
    return ah - bh; // bottom → top
  });

// compute container layout ONCE per render
const itemPositions = computeContainerLayoutPositions(move);

drawItems.forEach(item => {
  const tpl = getTemplate(move, item.templateId);
  const isStorage = tpl && tpl.hasStorage;
  const div = document.createElement('div');

  div.className = 'item' + (isStorage ? ' storage-item' : '');
  if (appState.selectedItemId === item.id) {
    div.classList.add('selected');
  }

  const wUnits = inchesToUnits(item.lengthInches);
  const hUnits = inchesToUnits(item.widthInches);
  const widthPx = wUnits * CELL_PIXELS;
  const heightPx = hUnits * CELL_PIXELS;
  div.style.width = widthPx + 'px';
  div.style.height = heightPx + 'px';

  let leftPx, topPx;

  // INSIDE A CONTAINER
  if (typeof item.location === 'number') {
    const cPos = itemPositions[item.location];
    if (!cPos) return;

    const xUnits = item.xUnits || 0;
    const yUnits = item.yUnits || 0;

    leftPx = cPos.x + xUnits * CELL_PIXELS;
    topPx = cPos.y + yUnits * CELL_PIXELS;

    div.style.backgroundColor = fullnessColor(item.fullnessRatio);
    div.title = `${item.name}\nStack height: ${item.topHeight || 0}`;
  }

  // IN STAGING AREA
  else {
    const st = itemPositions['_staging'];
    if (!st) return;

    leftPx = (item.stagingLeftPx != null) ? item.stagingLeftPx : st.x + 10;
    topPx = (item.stagingTopPx != null) ? item.stagingTopPx : st.y + 10;

    div.style.backgroundColor = '#d0f0ff';
  }

  div.style.left = leftPx + 'px';
  div.style.top = topPx + 'px';
  div.textContent = item.name;
  div.dataset.itemId = item.id;

  attachItemDragHandlers(div);
  layoutArea.appendChild(div);
});


  /* Garage list */
  const garageList = document.getElementById('garageList');
  garageList.innerHTML = '';
  const garageItems = move.items.filter(i => i.location === 'garage');
  if (garageItems.length === 0) {
    garageList.innerHTML = '<div class="muted">Garage empty.</div>';
  } else {
    garageItems.forEach(i => {
      const row = document.createElement('div');
      row.className = 'garage-item-row';
      const span = document.createElement('span');
      span.textContent = i.name;
      const btn = document.createElement('button');
      btn.textContent = 'To staging';
      btn.className = 'small';
      btn.onclick = () => {
        pushHistory();
        moveItemToStaging(i.id);
      };
      row.appendChild(span);
      row.appendChild(btn);
      garageList.appendChild(row);
    });
  }

  renderContainerStats();
  renderSelectedItemPanel();
  renderInventoryTable();
}

function renderContainerEditPanel() {
  const move = getCurrentMove();
  const editDiv = document.getElementById('containerEdit');
  editDiv.innerHTML = '';
  const cId = appState.selectedContainerId;

  if (!cId) {
    editDiv.className = 'muted';
    editDiv.textContent = move.containers.length
      ? 'Click a container above to edit.'
      : '';
    return;
  }

  const c = getContainer(move, cId);
  if (!c) {
    editDiv.textContent = '';
    return;
  }

  const lenFt = Math.floor(c.lengthInches / 12);
  const lenIn = c.lengthInches % 12;
  const widFt = Math.floor(c.widthInches / 12);
  const widIn = c.widthInches % 12;
  const hFt = Math.floor(c.heightInches / 12);
  const hIn = c.heightInches % 12;

  editDiv.innerHTML = `
    <div style="border:1px solid #ccc; padding:4px; margin-top:4px;">
      <strong>Edit Container</strong><br>
      <label style="margin-top:4px;">Name
        <input type="text" id="editContainerName" value="${c.name.replace(
          /"/g,
          '&quot;'
        )}">
      </label>
      <label>Length – feet
        <input type="number" id="editContainerLengthFt" min="0" step="1" value="${lenFt}">
      </label>
      <label>Length – extra inches
        <input type="number" id="editContainerLengthIn" min="0" max="11" step="1" value="${lenIn}">
      </label>
      <label>Width – feet
        <input type="number" id="editContainerWidthFt" min="0" step="1" value="${widFt}">
      </label>
      <label>Width – extra inches
        <input type="number" id="editContainerWidthIn" min="0" max="11" step="1" value="${widIn}">
      </label>
      <label>Max height – feet
        <input type="number" id="editContainerHeightFt" min="0" step="1" value="${hFt}">
      </label>
      <label>Max height – extra inches
        <input type="number" id="editContainerHeightIn" min="0" max="11" step="1" value="${hIn}">
      </label>
      <button id="btnSaveContainerChanges">Save</button>
      <button id="btnRotateContainer">Rotate 90°</button>
      <button id="btnEmptyContainer">Empty Container</button>
      <button id="btnDeleteContainer">Delete</button>
    </div>
  `;

  document.getElementById('btnSaveContainerChanges').onclick = () => {
    const name =
      document.getElementById('editContainerName').value.trim() || c.name;
    const lenFt2 =
      Number(document.getElementById('editContainerLengthFt').value) || 0;
    const lenIn2 =
      Number(document.getElementById('editContainerLengthIn').value) || 0;
    const widFt2 =
      Number(document.getElementById('editContainerWidthFt').value) || 0;
    const widIn2 =
      Number(document.getElementById('editContainerWidthIn').value) || 0;
    const hFt2 =
      Number(document.getElementById('editContainerHeightFt').value) || 0;
    const hIn2 =
      Number(document.getElementById('editContainerHeightIn').value) || 0;

    let length = lenFt2 * 12 + lenIn2;
    let width = widFt2 * 12 + widIn2;
    let height = hFt2 * 12 + hIn2;
    if (length < 12) length = 12;
    if (width < 12) width = 12;
    if (height < 12) height = 12;

    pushHistory();
    c.name = name;
    c.lengthInches = length;
    c.widthInches = width;
    c.heightInches = height;
    saveMovesToStorage();
    renderAll();
  };

  const rotateBtn = document.getElementById('btnRotateContainer');
  if (rotateBtn) {
    rotateBtn.onclick = () => {
      rotateContainerFacing(cId);
    };
  }

  const emptyBtn = document.getElementById('btnEmptyContainer');
  if (emptyBtn) {
    emptyBtn.onclick = () => {
      emptyContainerContents(cId);
    };
  }

  document.getElementById('btnDeleteContainer').onclick = () => {
    if (
      !confirm('Delete this container? Items in it will be moved to the Garage.')
    )
      return;
    pushHistory();
    move.items.forEach(i => {
      if (i.location === cId) {
        i.location = 'garage';
        i.insideParentId = null;
        i.insideSlotIndex = null;
        i.stagingLeftPx = null;
        i.stagingTopPx = null;
      }
    });
    move.containers = move.containers.filter(cc => cc.id !== cId);
    if (appState.selectedContainerId === cId)
      appState.selectedContainerId = null;
    saveMovesToStorage();
    renderAll();
  };
}

let currentContainerBeingEditedId = null;

function openContainerModal(containerId) {
  const move = getCurrentMove();
  const c = getContainer(move, containerId);
  if (!c) return;

  currentContainerBeingEditedId = containerId;
  const lenFt = Math.floor(c.lengthInches / 12);
  const lenIn = c.lengthInches % 12;
  const widFt = Math.floor(c.widthInches / 12);
  const widIn = c.widthInches % 12;
  const hFt = Math.floor(c.heightInches / 12);
  const hIn = c.heightInches % 12;

  const modal = document.getElementById('containerEditModal');
  const formDiv = document.getElementById('containerEditForm');

  formDiv.innerHTML = `
    <label>Name
      <input type="text" id="modalContainerName"
        value="${c.name.replace(/"/g, '&quot;')}">
    </label>
    <label>Length – feet
      <input type="number" id="modalContainerLengthFt" min="0" step="1"
        value="${lenFt}">
    </label>
    <label>Length – extra inches
      <input type="number" id="modalContainerLengthIn" min="0" max="11" step="1"
        value="${lenIn}">
    </label>
    <label>Width – feet
      <input type="number" id="modalContainerWidthFt" min="0" step="1"
        value="${widFt}">
    </label>
    <label>Width – extra inches
      <input type="number" id="modalContainerWidthIn" min="0" max="11" step="1"
        value="${widIn}">
    </label>
    <label>Max height – feet
      <input type="number" id="modalContainerHeightFt" min="0" step="1"
        value="${hFt}">
    </label>
    <label>Max height – extra inches
      <input type="number" id="modalContainerHeightIn" min="0" max="11" step="1"
        value="${hIn}">
    </label>
    <button id="modalContainerRotate">Rotate 90°</button>
  `;

  modal.style.display = 'flex';

  document.getElementById('containerEditCancel').onclick = () => {
    modal.style.display = 'none';
    currentContainerBeingEditedId = null;
  };

  document.getElementById('modalContainerRotate').onclick = () => {
    rotateContainerFacing(containerId);
    modal.style.display = 'none';
    currentContainerBeingEditedId = null;
  };

  document.getElementById('containerEditSave').onclick = () => {
    const c2 = getContainer(getCurrentMove(), containerId);
    if (!c2) {
      modal.style.display = 'none';
      currentContainerBeingEditedId = null;
      return;
    }

    const name =
      document.getElementById('modalContainerName').value.trim() || c2.name;
    const lenFt2 =
      Number(document.getElementById('modalContainerLengthFt').value) || 0;
    const lenIn2 =
      Number(document.getElementById('modalContainerLengthIn').value) || 0;
    const widFt2 =
      Number(document.getElementById('modalContainerWidthFt').value) || 0;
    const widIn2 =
      Number(document.getElementById('modalContainerWidthIn').value) || 0;
    const hFt2 =
      Number(document.getElementById('modalContainerHeightFt').value) || 0;
    const hIn2 =
      Number(document.getElementById('modalContainerHeightIn').value) || 0;

    let length = lenFt2 * 12 + lenIn2;
    let width = widFt2 * 12 + widIn2;
    let height = hFt2 * 12 + hIn2;

    if (length < 12) length = 12;
    if (width < 12) width = 12;
    if (height < 12) height = 12;

    pushHistory();
    c2.name = name;
    c2.lengthInches = length;
    c2.widthInches = width;
    c2.heightInches = height;
    saveMovesToStorage();
    modal.style.display = 'none';
    currentContainerBeingEditedId = null;
    renderAll();
  };

  document.getElementById('containerEditDelete').onclick = () => {
    if (
      !confirm('Delete this container? Items in it will be moved to the Garage.')
    )
      return;
    pushHistory();
    move.items.forEach(i => {
      if (i.location === containerId) {
        i.location = 'garage';
        i.insideParentId = null;
        i.insideSlotIndex = null;
        i.stagingLeftPx = null;
        i.stagingTopPx = null;
      }
    });
    move.containers = move.containers.filter(cc => cc.id !== containerId);
    modal.style.display = 'none';
    currentContainerBeingEditedId = null;
    if (appState.selectedContainerId === containerId)
      appState.selectedContainerId = null;
    saveMovesToStorage();
    renderAll();
  };
}

/* Template editing */
function editTemplate(templateId) {
  const move = getCurrentMove();
  const tpl = getTemplate(move, templateId);
  if (!tpl) return;
  pushHistory();

  const name = prompt('Template name:', tpl.name);
  if (name != null && name.trim()) {
    tpl.name = name.trim();
  }

  const lenFt = Math.floor(tpl.lengthInches / 12);
  const lenIn = tpl.lengthInches % 12;
  const widFt = Math.floor(tpl.widthInches / 12);
  const widIn = tpl.widthInches % 12;
  const hFt = Math.floor(tpl.heightInches / 12);
  const hIn = tpl.heightInches % 12;

  const newLenFt = parseInt(prompt('Length (feet):', lenFt), 10);
  const newLenIn = parseInt(prompt('Length (inches 0–11):', lenIn), 10);
  const newWidFt = parseInt(prompt('Width (feet):', widFt), 10);
  const newWidIn = parseInt(prompt('Width (inches 0–11):', widIn), 10);
  const newHFt = parseInt(prompt('Height (feet):', hFt), 10);
  const newHIn = parseInt(prompt('Height (inches 0–11):', hIn), 10);

  let length =
    (isNaN(newLenFt) ? lenFt : newLenFt) * 12 +
    (isNaN(newLenIn) ? lenIn : newLenIn);
  let width =
    (isNaN(newWidFt) ? widFt : newWidFt) * 12 +
    (isNaN(newWidIn) ? widIn : newWidIn);
  let height =
    (isNaN(newHFt) ? hFt : newHFt) * 12 +
    (isNaN(newHIn) ? hIn : newHIn);

  if (length < 6) length = 6;
  if (width < 6) width = 6;
  if (height < 6) height = 6;

  tpl.lengthInches = length;
  tpl.widthInches = width;
  tpl.heightInches = height;

  const wantsStorage = confirm(
    'Should this template have internal storage? (OK = yes, Cancel = no)'
  );
  if (wantsStorage) {
    tpl.hasStorage = true;
    let slots = parseInt(
      prompt('Number of shelves/slots:', tpl.storageSlots || 4),
      10
    );
    if (!slots || slots < 1) slots = 1;
    tpl.storageSlots = slots;

    const sLFt = parseInt(
      prompt(
        'Slot length (feet, 0 = default):',
        tpl.slotLengthInches ? Math.floor(tpl.slotLengthInches / 12) : 0
      ),
      10
    );
    const sLIn = parseInt(
      prompt(
        'Slot length (inches 0–11):',
        tpl.slotLengthInches ? tpl.slotLengthInches % 12 : 0
      ),
      10
    );
    const sWFt = parseInt(
      prompt(
        'Slot width (feet, 0 = default):',
        tpl.slotWidthInches ? Math.floor(tpl.slotWidthInches / 12) : 0
      ),
      10
    );
    const sWIn = parseInt(
      prompt(
        'Slot width (inches 0–11):',
        tpl.slotWidthInches ? tpl.slotWidthInches % 12 : 0
      ),
      10
    );
    const sHFt = parseInt(
      prompt(
        'Slot height (feet, 0 = default):',
        tpl.slotHeightInches ? Math.floor(tpl.slotHeightInches / 12) : 0
      ),
      10
    );
    const sHIn = parseInt(
      prompt(
        'Slot height (inches 0–11):',
        tpl.slotHeightInches ? tpl.slotHeightInches % 12 : 0
      ),
      10
    );

    let slotL = (isNaN(sLFt) ? 0 : sLFt) * 12 + (isNaN(sLIn) ? 0 : sLIn);
    let slotW = (isNaN(sWFt) ? 0 : sWFt) * 12 + (isNaN(sWIn) ? 0 : sWIn);
    let slotH = (isNaN(sHFt) ? 0 : sHFt) * 12 + (isNaN(sHIn) ? 0 : sHIn);

    if (slotL <= 0) slotL = length;
    if (slotW <= 0) slotW = width;
    if (slotH <= 0) slotH = Math.max(6, Math.floor(height / slots));

    tpl.slotLengthInches = slotL;
    tpl.slotWidthInches = slotW;
    tpl.slotHeightInches = slotH;
  } else {
    tpl.hasStorage = false;
    tpl.storageSlots = 0;
    delete tpl.slotLengthInches;
    delete tpl.slotWidthInches;
    delete tpl.slotHeightInches;
  }

  saveMovesToStorage();
  renderAll();
}

function spawnItemFromTemplate(templateId) {
  const move = getCurrentMove();
  const tpl = getTemplate(move, templateId);
  if (!tpl) return;

  const id = move.nextIds.item++;
  const baseL = tpl.lengthInches;
  const baseW = tpl.widthInches;
  const baseH = tpl.heightInches;

  const item = {
    id,
    name: tpl.name,
    templateId: tpl.id,
    baseLengthInches: baseL,
    baseWidthInches: baseW,
    baseHeightInches: baseH,
    orientationIndex: 0,
    lengthInches: baseL,
    widthInches: baseW,
    heightInches: baseH,
    location: 'staging',
    xUnits: 0,
    yUnits: 0,
    stagingLeftPx: null,
    stagingTopPx: null,
    insideParentId: null,
    insideSlotIndex: null,
    slotOverrides: null,
    storageSlotsOverride: undefined
  };

  move.items.push(item);
  saveMovesToStorage();
  appState.selectedItemId = id;
  renderAll();
}

/* Drag handling */
let dragState = null;
let containerDragState = null;

function attachItemDragHandlers(div) {
  div.addEventListener('mousedown', e => {
    if (e.button !== 0) return;
    const itemId = Number(div.dataset.itemId);
    appState.selectedItemId = itemId;
    renderSelectedItemPanel();
    const rect = div.getBoundingClientRect();
    const layoutRect = document
      .getElementById('layoutArea')
      .getBoundingClientRect();
    dragState = {
      itemId,
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
      layoutLeft: layoutRect.left,
      layoutTop: layoutRect.top
    };
    e.preventDefault();
  });

  // NEW: double-click item to open edit modal with storage view
  div.addEventListener('dblclick', e => {
    e.stopPropagation();
    const itemId = Number(div.dataset.itemId);
    const move = getCurrentMove();
    const item = getItem(move, itemId);
    if (!item) return;
    const tpl = getTemplate(move, item.templateId);
    openItemEditModal(item, tpl);
  });
}

document.addEventListener('mousemove', e => {
  if (dragState) {
    const layoutArea = document.getElementById('layoutArea');
    const div = Array.from(layoutArea.querySelectorAll('.item')).find(
      d => Number(d.dataset.itemId) === dragState.itemId
    );
    if (!div) return;
    const x = e.clientX - dragState.layoutLeft - dragState.offsetX;
    const y = e.clientY - dragState.layoutTop - dragState.offsetY;
    div.style.left = x + 'px';
    div.style.top = y + 'px';
  }

  if (containerDragState) {
    const layoutRect = document
      .getElementById('layoutArea')
      .getBoundingClientRect();
    const move = getCurrentMove();
    const newX = e.clientX - layoutRect.left - containerDragState.offsetX;
    const newY = e.clientY - layoutRect.top - containerDragState.offsetY;

    if (containerDragState.type === 'container') {
      const c = getContainer(move, containerDragState.containerId);
      if (!c) return;
      c.posX = newX;
      c.posY = newY;
    } else if (containerDragState.type === 'staging') {
      const st = move.staging;
      const dx = newX - containerDragState.startX;
      const dy = newY - containerDragState.startY;
      st.x = newX;
      st.y = newY;
      containerDragState.stagingItems.forEach(info => {
        const it = getItem(move, info.id);
        if (!it) return;
        it.stagingLeftPx = info.left + dx;
        it.stagingTopPx = info.top + dy;
      });
    }

    renderAll();
  }
});

document.addEventListener('mouseup', e => {
  if (dragState) {
    const itemId = dragState.itemId;
    dragState = null;
    const layoutArea = document.getElementById('layoutArea');
    const div = Array.from(layoutArea.querySelectorAll('.item')).find(
      d => Number(d.dataset.itemId) === itemId
    );
    if (div) {
      const move = getCurrentMove();
      const item = getItem(move, itemId);
      if (item) {
        const positions = computeContainerLayoutPositions(move);
        const left = parseFloat(div.style.left);
        const top = parseFloat(div.style.top);
        const centerX = left + div.offsetWidth / 2;
        const centerY = top + div.offsetHeight / 2;
        let targetContainerId = null;

        for (const c of move.containers) {
          const pos = positions[c.id];
          if (
            centerX >= pos.x &&
            centerX <= pos.x + pos.widthPx &&
            centerY >= pos.y &&
            centerY <= pos.y + pos.heightPx
          ) {
            targetContainerId = c.id;
            break;
          }
        }

        pushHistory();

        if (targetContainerId != null) {
          const pos = positions[targetContainerId];
          const relX = centerX - pos.x;
          const relY = centerY - pos.y;
          const wUnits = inchesToUnits(item.lengthInches);
          const hUnits = inchesToUnits(item.widthInches);
          let xUnits = Math.floor(relX / CELL_PIXELS - wUnits / 2);
          let yUnits = Math.floor(relY / CELL_PIXELS - hUnits / 2);
          xUnits = Math.max(0, xUnits);
          yUnits = Math.max(0, yUnits);
          const cState = appState.containerHeights[targetContainerId];
          if (cState) {
            xUnits = Math.min(xUnits, cState.widthUnits - wUnits);
            yUnits = Math.min(yUnits, cState.heightUnits - hUnits);
          }
          changeItemLocation(move, item, targetContainerId, { xUnits, yUnits });
        } else {
          const st = positions['_staging'];
          if (st) {
            let newLeft = centerX - div.offsetWidth / 2;
            let newTop = centerY - div.offsetHeight / 2;
            newLeft = Math.max(
              st.x + 2,
              Math.min(newLeft, st.x + st.widthPx - div.offsetWidth - 2)
            );
            newTop = Math.max(
              st.y + 2,
              Math.min(newTop, st.y + st.heightPx - div.offsetHeight - 2)
            );
            changeItemLocation(move, item, 'staging', {
              stagingLeftPx: newLeft,
              stagingTopPx: newTop
            });
            item.insideParentId = null;
            item.insideSlotIndex = null;
          }
        }

        saveMovesToStorage();
        renderAll();
      }
    }
  }

  if (containerDragState) {
    containerDragState = null;
    saveMovesToStorage();
    renderAll();
  }
});

function moveItemToStaging(itemId) {
  const move = getCurrentMove();
  const item = getItem(move, itemId);
  if (!item) return;
  const positions = computeContainerLayoutPositions(move);
  const st = positions['_staging'];
  const left = st ? st.x + 20 : 20;
  const top = st ? st.y + 20 : 20;
  changeItemLocation(move, item, 'staging', {
    stagingLeftPx: left,
    stagingTopPx: top
  });
  item.insideParentId = null;
  item.insideSlotIndex = null;
  saveMovesToStorage();
  renderAll();
}

function startContainerDrag(e) {
  if (e.button !== 0) return;
  const containerId = Number(e.target.dataset.containerId);
  if (!containerId) return;
  const layoutRect = document
    .getElementById('layoutArea')
    .getBoundingClientRect();
  const move = getCurrentMove();
  const c = getContainer(move, containerId);
  if (!c) return;
  pushHistory();
  containerDragState = {
    type: 'container',
    containerId,
    offsetX: e.clientX - (layoutRect.left + c.posX),
    offsetY: e.clientY - (layoutRect.top + c.posY)
  };
  e.preventDefault();
  e.stopPropagation();
}

function startStagingDrag(e) {
  if (e.button !== 0) return;
  const layoutRect = document
    .getElementById('layoutArea')
    .getBoundingClientRect();
  const move = getCurrentMove();
  const st = move.staging;
  if (!st) return;

  pushHistory();

  const stagingItems = move.items
    .filter(i => i.location === 'staging')
    .map(i => ({
      id: i.id,
      left: i.stagingLeftPx != null ? i.stagingLeftPx : st.x + 20,
      top: i.stagingTopPx != null ? i.stagingTopPx : st.y + 20
    }));

  containerDragState = {
    type: 'staging',
    offsetX: e.clientX - (layoutRect.left + st.x),
    offsetY: e.clientY - (layoutRect.top + st.y),
    startX: st.x,
    startY: st.y,
    stagingItems
  };

  e.preventDefault();
  e.stopPropagation();
}

let currentItemBeingEditedId = null;

function renderSelectedItemPanel() {
  const move = getCurrentMove();
  const infoDiv = document.getElementById('selectedInfo');
  const actionsDiv = document.getElementById('selectedActions');
  const storageDiv = document.getElementById('storageManager');

  infoDiv.innerHTML = '';
  actionsDiv.innerHTML = '';
  storageDiv.innerHTML = '';

  const itemId = appState.selectedItemId;
  if (!itemId) {
    infoDiv.textContent = 'No item selected.';
    return;
  }

  const item = getItem(move, itemId);
  if (!item) {
    infoDiv.textContent = 'No item selected.';
    return;
  }

  const tpl = getTemplate(move, item.templateId);
  ensureItemOrientationFields(item);
  updateItemDimsFromOrientation(item);

  const lenFt = (item.lengthInches / 12).toFixed(2);
  const widFt = (item.widthInches / 12).toFixed(2);
  const hFt = (item.heightInches / 12).toFixed(2);

  const lines = [];
  lines.push(`<strong>${item.name}</strong>`);
  lines.push(`Template: ${tpl ? tpl.name : 'N/A'}`);
  lines.push(
    `Size (current orientation): ${lenFt} x ${widFt} x ${hFt} ft`
  );

  let locText = '';
  if (item.location === 'staging') locText = 'Staging area';
  else if (item.location === 'garage') locText = 'Garage';
  else if (typeof item.location === 'number') {
    const c = getContainer(move, item.location);
    locText = c ? `Container: ${c.name}` : 'Container';
  }
  lines.push(`Location: ${locText}`);

  if (item.insideParentId != null) {
    const parent = getItem(move, item.insideParentId);
    if (parent) {
      lines.push(
        `Inside: ${parent.name} (slot ${item.insideSlotIndex + 1})`
      );
    }
  }

  if (typeof item.location === 'number') {
    const c = getContainer(move, item.location);
    const ratio = item.fullnessRatio || 0;
    const pct = Math.round(Math.min(100, ratio * 100));
    lines.push(
      `Stack height: ${item.topHeight || 0} / ${
        c.heightInches
      } in (${pct}%)`
    );

    const allInContainer = move.items.filter(
      i =>
        typeof i.location === 'number' &&
        i.location === item.location &&
        i.insideParentId == null
    );

    const x0 = item.xUnits || 0;
    const y0 = item.yUnits || 0;
    const wUnits = inchesToUnits(item.lengthInches);
    const hUnits = inchesToUnits(item.widthInches);
    const x1 = x0 + wUnits;
    const y1 = y0 + hUnits;

    function overlapsFootprint(a) {
      const ax0 = a.xUnits || 0;
      const ay0 = a.yUnits || 0;
      const aw = inchesToUnits(a.lengthInches);
      const ah = inchesToUnits(a.widthInches);
      const ax1 = ax0 + aw;
      const ay1 = ay0 + ah;
      const overlapX = ax0 < x1 && ax1 > x0;
      const overlapY = ay0 < y1 && ay1 > y0;
      return overlapX && overlapY;
    }

    const stackItems = allInContainer
      .filter(overlapsFootprint)
      .sort((a, b) => (a.topHeight || 0) - (b.topHeight || 0));

    if (stackItems.length > 0) {
      const names = stackItems.map(si => si.name);
      lines.push('Stack here (bottom → top): ' + names.join(' → '));
    }
  }

  infoDiv.innerHTML = lines.join('<br>');

  /* Actions */
  if (item.location === 'garage') {
    const btn = document.createElement('button');
    btn.textContent = 'Move to staging';
    btn.onclick = () => {
      pushHistory();
      moveItemToStaging(item.id);
    };
    actionsDiv.appendChild(btn);
  } else {
    const btnGarage = document.createElement('button');
    btnGarage.textContent = 'Move to garage';
    btnGarage.onclick = () => {
      pushHistory();
      changeItemLocation(move, item, 'garage');
      item.insideParentId = null;
      item.insideSlotIndex = null;
      saveMovesToStorage();
      renderAll();
    };
    actionsDiv.appendChild(btnGarage);
  }

  if (item.location === 'staging') {
    const btnCenter = document.createElement('button');
    btnCenter.textContent = 'Center in staging';
    btnCenter.onclick = () => {
      const positions = computeContainerLayoutPositions(move);
      const st = positions['_staging'];
      if (!st) return;
      pushHistory();
      changeItemLocation(move, item, 'staging', {
        stagingLeftPx: st.x + 20,
        stagingTopPx: st.y + 20
      });
      saveMovesToStorage();
      renderAll();
    };
    actionsDiv.appendChild(btnCenter);
  }

  const btnRename = document.createElement('button');
  btnRename.textContent = 'Rename';
  btnRename.onclick = () => {
    const newName = prompt('New name for this item:', item.name);
    if (!newName) return;
    pushHistory();
    item.name = newName.trim();
    saveMovesToStorage();
    renderAll();
  };
  actionsDiv.appendChild(btnRename);

  const btnEditItem = document.createElement('button');
  btnEditItem.textContent = 'Edit Item';
  btnEditItem.onclick = () => {
    openItemEditModal(item, tpl);
  };
  actionsDiv.appendChild(btnEditItem);

  const btnRotateXY = document.createElement('button');
  btnRotateXY.textContent = 'Rotate XY (spin)';
  btnRotateXY.onclick = () => {
    pushHistory();
    rotateItemXY(item);
    saveMovesToStorage();
    renderAll();
  };
  actionsDiv.appendChild(btnRotateXY);

  const btnRotate3D = document.createElement('button');
  btnRotate3D.textContent = 'Rotate 3D (change side)';
  btnRotate3D.onclick = () => {
    pushHistory();
    rotateItem3D(item);
    saveMovesToStorage();
    renderAll();
  };
  actionsDiv.appendChild(btnRotate3D);

  const btnDuplicate = document.createElement('button');
  btnDuplicate.textContent = 'Duplicate item';
  btnDuplicate.onclick = () => {
    const move = getCurrentMove();
    pushHistory();
    const newId = move.nextIds.item++;
    const copy = JSON.parse(JSON.stringify(item));
    copy.id = newId;
    copy.name = item.name + ' (copy)';
    copy.insideParentId = null;
    copy.insideSlotIndex = null;
    copy.location = 'staging';

    const positions = computeContainerLayoutPositions(move);
    const st = positions['_staging'];
    copy.stagingLeftPx = st ? st.x + 30 : 30;
    copy.stagingTopPx = st ? st.y + 30 : 30;

    move.items.push(copy);
    saveMovesToStorage();
    appState.selectedItemId = newId;
    renderAll();
  };
  actionsDiv.appendChild(btnDuplicate);

  const btnDelete = document.createElement('button');
  btnDelete.textContent = 'Delete item';
  btnDelete.onclick = () => {
    const tpl = getTemplate(move, item.templateId);
    let children = [];
    if (tpl && tpl.hasStorage) {
      children = move.items.filter(i => i.insideParentId === item.id);
    }
    let msg = 'Delete this item?';
    if (children.length > 0) {
      msg += '\nStored contents will be moved to Garage.';
    }
    if (!confirm(msg)) return;
    pushHistory();
    children.forEach(ch => {
      ch.insideParentId = null;
      ch.insideSlotIndex = null;
      ch.location = 'garage';
      ch.stagingLeftPx = null;
      ch.stagingTopPx = null;
    });
    move.items = move.items.filter(i => i.id !== item.id);
    appState.selectedItemId = null;
    saveMovesToStorage();
    renderAll();
  };
  actionsDiv.appendChild(btnDelete);

  if (tpl && tpl.hasStorage) {
    renderStorageManager(item, tpl);
  }
}

function openItemEditModal(item, tpl) {
  const modal = document.getElementById('itemEditModal');
  const formDiv = document.getElementById('itemEditForm');
  if (!modal || !formDiv) return;

  currentItemBeingEditedId = item.id;

  const curLFt = Math.floor(item.baseLengthInches / 12);
  const curLIn = item.baseLengthInches % 12;
  const curWFt = Math.floor(item.baseWidthInches / 12);
  const curWIn = item.baseWidthInches % 12;
  const curHFt = Math.floor(item.baseHeightInches / 12);
  const curHIn = item.baseHeightInches % 12;

  let slotsSection = '';
  if (tpl && tpl.hasStorage) {
    const slotsCount =
      typeof item.storageSlotsOverride === 'number'
        ? item.storageSlotsOverride
        : tpl.storageSlots || 1;
    slotsSection = `
      <hr>
      <strong>Storage (for this specific item)</strong>
      <label>Number of shelves/slots
        <input type="number" id="editItemSlotsCount" min="1" step="1" value="${slotsCount}">
      </label>
      <div class="muted" style="margin-top:4px;">Per-shelf dimensions can be tweaked in the Internal Storage section below.</div>
    `;
  }

  formDiv.innerHTML = `
    <label>Name
      <input type="text" id="editItemName" value="${item.name.replace(
        /"/g,
        '&quot;'
      )}">
    </label>
    <label>Length – feet
      <input type="number" id="editItemLengthFt" min="0" step="1" value="${curLFt}">
    </label>
    <label>Length – extra inches
      <input type="number" id="editItemLengthIn" min="0" max="11" step="1" value="${curLIn}">
    </label>
    <label>Width – feet
      <input type="number" id="editItemWidthFt" min="0" step="1" value="${curWFt}">
    </label>
    <label>Width – extra inches
      <input type="number" id="editItemWidthIn" min="0" max="11" step="1" value="${curWIn}">
    </label>
    <label>Height – feet
      <input type="number" id="editItemHeightFt" min="0" step="1" value="${curHFt}">
    </label>
    <label>Height – extra inches
      <input type="number" id="editItemHeightIn" min="0" max="11" step="1" value="${curHIn}">
    </label>
    ${slotsSection}
    ${
      tpl && tpl.hasStorage
        ? '<hr><div id="itemEditStorage"></div>'
        : ''
    }
  `;

  // Build internal storage UI inside the modal as well
  if (tpl && tpl.hasStorage) {
    renderStorageManager(item, tpl, 'itemEditStorage');
  }

  modal.style.display = 'flex';

  document.getElementById('itemEditCancel').onclick = () => {
    modal.style.display = 'none';
    currentItemBeingEditedId = null;
  };

  document.getElementById('itemEditSave').onclick = () => {
    const move = getCurrentMove();
    const itm = getItem(move, currentItemBeingEditedId);
    if (!itm) {
      modal.style.display = 'none';
      currentItemBeingEditedId = null;
      return;
    }

    const newName = document
      .getElementById('editItemName')
      .value.trim();
    if (newName) {
      itm.name = newName;
    }

    const newLFt = parseInt(
      document.getElementById('editItemLengthFt').value,
      10
    );
    const newLIn = parseInt(
      document.getElementById('editItemLengthIn').value,
      10
    );
    const newWFt = parseInt(
      document.getElementById('editItemWidthFt').value,
      10
    );
    const newWIn = parseInt(
      document.getElementById('editItemWidthIn').value,
      10
    );
    const newHFt = parseInt(
      document.getElementById('editItemHeightFt').value,
      10
    );
    const newHIn = parseInt(
      document.getElementById('editItemHeightIn').value,
      10
    );

    let L =
      (isNaN(newLFt) ? curLFt : newLFt) * 12 +
      (isNaN(newLIn) ? curLIn : newLIn);
    let W =
      (isNaN(newWFt) ? curWFt : newWFt) * 12 +
      (isNaN(newWIn) ? curWIn : newWIn);
    let H =
      (isNaN(newHFt) ? curHFt : newHFt) * 12 +
      (isNaN(newHIn) ? curHIn : newHIn);

    if (L < 6) L = 6;
    if (W < 6) W = 6;
    if (H < 6) H = 6;

    pushHistory();
    itm.baseLengthInches = L;
    itm.baseWidthInches = W;
    itm.baseHeightInches = H;
    itm.orientationIndex = 0;
    updateItemDimsFromOrientation(itm);

    if (tpl && tpl.hasStorage) {
      const slotsInput = document.getElementById('editItemSlotsCount');
      if (slotsInput) {
        let slots = parseInt(slotsInput.value, 10);
        if (!slots || slots < 1) slots = 1;
        itm.storageSlotsOverride = slots;
        if (itm.slotOverrides) {
          Object.keys(itm.slotOverrides).forEach(k => {
            if (Number(k) >= slots) delete itm.slotOverrides[k];
          });
        }
      }
    }

    saveMovesToStorage();
    modal.style.display = 'none';
    currentItemBeingEditedId = null;
    renderAll();
  };
}

function getSlotDims(parentItem, tpl, idx) {
  if (!tpl.hasStorage) {
    return {
      L: tpl.lengthInches,
      W: tpl.widthInches,
      H: tpl.heightInches
    };
  }
  const slotsCount =
    typeof parentItem.storageSlotsOverride === 'number'
      ? parentItem.storageSlotsOverride
      : tpl.storageSlots || 1;
  if (parentItem.slotOverrides && parentItem.slotOverrides[idx]) {
    const o = parentItem.slotOverrides[idx];
    return {
      L: o.lengthInches,
      W: o.widthInches,
      H: o.heightInches
    };
  }
  let L = tpl.slotLengthInches || tpl.lengthInches;
  let W = tpl.slotWidthInches || tpl.widthInches;
  let H =
    tpl.slotHeightInches ||
    Math.max(6, Math.floor(tpl.heightInches / slotsCount));
  return { L, W, H };
}

/* Internal storage manager
   targetDivId optional: default is right-panel 'storageManager',
   or a custom div (e.g. inside item-edit modal) */
function renderStorageManager(item, tpl, targetDivId) {
  const move = getCurrentMove();
  const storageDiv = targetDivId
    ? document.getElementById(targetDivId)
    : document.getElementById('storageManager');
  if (!storageDiv) return;

  storageDiv.innerHTML = '<h4>Internal Storage</h4>';

  const slotsCount =
    typeof item.storageSlotsOverride === 'number'
      ? item.storageSlotsOverride
      : tpl.storageSlots || 1;

  const insideItems = move.items.filter(i => i.insideParentId === item.id);

  function getSlotContents(idx) {
    return insideItems.filter(i => i.insideSlotIndex === idx);
  }

  const candidates = move.items.filter(
    i =>
      i.id !== item.id &&
      i.insideParentId == null &&
      i.location !== 'garage'
  );

  const select = document.createElement('select');
  const optEmpty = document.createElement('option');
  optEmpty.value = '';
  optEmpty.textContent = '-- select item to store --';
  select.appendChild(optEmpty);

  candidates.forEach(i => {
    const opt = document.createElement('option');
    opt.value = i.id;
    const loc =
      i.location === 'staging'
        ? 'staging'
        : typeof i.location === 'number'
        ? getContainer(move, i.location)?.name || 'container'
        : 'garage';
    opt.textContent = `${i.name} (${loc})`;
    select.appendChild(opt);
  });

  storageDiv.appendChild(select);

  const slotsContainer = document.createElement('div');
  slotsContainer.style.marginTop = '4px';

  for (let idx = 0; idx < slotsCount; idx++) {
    const slotDiv = document.createElement('div');
    slotDiv.style.border = '1px solid #ddd';
    slotDiv.style.padding = '3px';
    slotDiv.style.marginTop = '3px';

    const dims = getSlotDims(item, tpl, idx);
    const contents = getSlotContents(idx);

    // NEW: check if this slot currently holds any oversize items
    const hasOversize = contents.some(ci => {
      const iL = ci.lengthInches || 0;
      const iW = ci.widthInches || 0;
      const iH = ci.heightInches || 0;
      return iL > dims.L || iW > dims.W || iH > dims.H;
    });

    const title = document.createElement('div');
    title.innerHTML = `<strong>Shelf/Slot ${
      idx + 1
    }</strong> &nbsp;<span class="muted">(${(dims.L / 12).toFixed(2)} x ${(
      dims.W / 12
    ).toFixed(2)} x ${(dims.H / 12).toFixed(2)} ft)</span>`;
    if (hasOversize) {
      title.style.color = 'red';
      title.style.fontWeight = 'bold';
    }
    slotDiv.appendChild(title);

    if (contents.length === 0) {
      const p = document.createElement('div');
      p.className = 'muted';
      p.textContent = '(empty)';
      slotDiv.appendChild(p);
    } else {
      contents.forEach(ci => {
        const row = document.createElement('div');
        row.style.display = 'flex';
        row.style.justifyContent = 'space-between';
        row.style.alignItems = 'center';
        row.style.marginTop = '2px';

        const span = document.createElement('span');
        span.textContent = ci.name;
        span.style.fontSize = '11px';

        const btn = document.createElement('button');
        btn.textContent = 'Remove to staging';
        btn.className = 'small';
        btn.onclick = () => {
          pushHistory();
          ci.insideParentId = null;
          ci.insideSlotIndex = null;
          const positions = computeContainerLayoutPositions(move);
          const st = positions['_staging'];
          ci.location = 'staging';
          ci.stagingLeftPx = st ? st.x + 20 : 20;
          ci.stagingTopPx = st ? st.y + 20 : 20;
          saveMovesToStorage();
          renderAll();
        };

        row.appendChild(span);
        row.appendChild(btn);
        slotDiv.appendChild(row);
      });
    }

    const btnEditDims = document.createElement('button');
    btnEditDims.textContent = 'Edit slot dims';
    btnEditDims.className = 'small';
    btnEditDims.style.marginTop = '2px';
    btnEditDims.onclick = () => {
      const curLFt = Math.floor(dims.L / 12);
      const curLIn = dims.L % 12;
      const curWFt = Math.floor(dims.W / 12);
      const curWIn = dims.W % 12;
      const curHFt = Math.floor(dims.H / 12);
      const curHIn = dims.H % 12;

      const newLFt = parseInt(
        prompt(`Slot ${idx + 1} length (feet):`, curLFt),
        10
      );
      const newLIn = parseInt(
        prompt(`Slot ${idx + 1} length (inches 0–11):`, curLIn),
        10
      );
      const newWFt = parseInt(
        prompt(`Slot ${idx + 1} width (feet):`, curWFt),
        10
      );
      const newWIn = parseInt(
        prompt(`Slot ${idx + 1} width (inches 0–11):`, curWIn),
        10
      );
      const newHFt = parseInt(
        prompt(`Slot ${idx + 1} height (feet):`, curHFt),
        10
      );
      const newHIn = parseInt(
        prompt(`Slot ${idx + 1} height (inches 0–11):`, curHIn),
        10
      );

      let L =
        (isNaN(newLFt) ? curLFt : newLFt) * 12 +
        (isNaN(newLIn) ? curLIn : newLIn);
      let W =
        (isNaN(newWFt) ? curWFt : newWFt) * 12 +
        (isNaN(newWIn) ? curWIn : newWIn);
      let H =
        (isNaN(newHFt) ? curHFt : newHFt) * 12 +
        (isNaN(newHIn) ? curHIn : newHIn);

      if (L < 6) L = 6;
      if (W < 6) W = 6;
      if (H < 6) H = 6;

      pushHistory();
      if (!item.slotOverrides) item.slotOverrides = {};
      item.slotOverrides[idx] = {
        lengthInches: L,
        widthInches: W,
        heightInches: H
      };
      saveMovesToStorage();
      renderAll();
    };
    slotDiv.appendChild(btnEditDims);

    const btnAdd = document.createElement('button');
    btnAdd.textContent = 'Add selected here';
    btnAdd.className = 'small';
    btnAdd.style.marginTop = '2px';
    btnAdd.onclick = () => {
      const val = select.value;
      if (!val) return;
      const target = getItem(move, Number(val));
      if (!target) return;

      const d = getSlotDims(item, tpl, idx);
      const slotL = d.L;
      const slotW = d.W;
      const slotH = d.H;
      const slotVolume = slotL * slotW * slotH;

      const iL = target.lengthInches || 0;
      const iW = target.widthInches || 0;
      const iH = target.heightInches || 0;

      // NEW: allow override if item is too large
      if (iL > slotL || iW > slotW || iH > slotH) {
        const override = confirm(
          'Item is too large for this slot. Place it here anyway?'
        );
        if (!override) {
          return;
        }
      }

      if (slotVolume > 0) {
        const existing = getSlotContents(idx);
        let usedVol = 0;
        existing.forEach(ci => {
          usedVol +=
            (ci.lengthInches || 0) *
            (ci.widthInches || 0) *
            (ci.heightInches || 0);
        });
        const newVol = iL * iW * iH;
        if (usedVol + newVol > slotVolume) {
          alert('This drawer is already full.');
          return;
        }
      }

      pushHistory();
      target.insideParentId = item.id;
      target.insideSlotIndex = idx;
      target.location = item.location;
      target.stagingLeftPx = null;
      target.stagingTopPx = null;
      saveMovesToStorage();
      renderAll();
    };
    slotDiv.appendChild(btnAdd);

    slotsContainer.appendChild(slotDiv);
  }

  storageDiv.appendChild(slotsContainer);
}

function renderContainerStats() {
  const move = getCurrentMove();
  const statsDiv = document.getElementById('statsContent');
  statsDiv.innerHTML = '';

  if (move.containers.length === 0) {
    statsDiv.textContent = 'No containers yet.';
    return;
  }

  move.containers.forEach(c => {
    const cState = appState.containerHeights[c.id];
    let usedCells = 0;
    if (cState) {
      for (let x = 0; x < cState.widthUnits; x++) {
        for (let y = 0; y < cState.heightUnits; y++) {
          if (cState.heights[x][y] > 0) usedCells++;
        }
      }
    }
    const totalCells = cState ? cState.widthUnits * cState.heightUnits : 1;
    const areaUsedRatio = totalCells ? usedCells / totalCells : 0;
    let maxHeight = 0;
    if (cState) {
      for (let x = 0; x < cState.widthUnits; x++) {
        for (let y = 0; y < cState.heightUnits; y++) {
          if (cState.heights[x][y] > maxHeight)
            maxHeight = cState.heights[x][y];
        }
      }
    }

    const p = document.createElement('div');
    p.style.marginBottom = '6px';
    const lenFt = (c.lengthInches / 12).toFixed(1);
    const widFt = (c.widthInches / 12).toFixed(1);
    const hFt = (c.heightInches / 12).toFixed(1);
    const areaUsedPercent = Math.round(areaUsedRatio * 100);
    const heightPercent = Math.round(
      Math.min(100, (maxHeight / c.heightInches) * 100)
    );

    p.innerHTML = `
      <strong>${c.name}</strong><br>
      Size: ${lenFt} x ${widFt} x ${hFt} ft<br>
      Floor area used (approx): ${areaUsedPercent}%<br>
      Tallest stack: ${maxHeight} / ${
      c.heightInches
    } in (${heightPercent}%)
    `;
    statsDiv.appendChild(p);
  });
}

function renderInventoryTable() {
  const move = getCurrentMove();
  const tbody = document.getElementById('inventoryBody');
  tbody.innerHTML = '';
  const searchVal = document
    .getElementById('inventorySearch')
    .value.toLowerCase();
  const filterVal = document.getElementById('inventoryFilter').value;

  const containersById = {};
  move.containers.forEach(c => (containersById[c.id] = c));

  const items = move.items.slice().sort((a, b) =>
    a.name.localeCompare(b.name)
  );
  items.forEach(item => {
    if (searchVal && !item.name.toLowerCase().includes(searchVal)) return;

    let isPacked = false;
    if (typeof item.location === 'number') {
      isPacked = true;
    } else if (item.insideParentId != null) {
      const parent = getItem(move, item.insideParentId);
      if (parent && typeof parent.location === 'number') {
        isPacked = true;
      }
    }

    if (filterVal === 'packed' && !isPacked) return;
    if (filterVal === 'notPacked' && isPacked) return;

    const tr = document.createElement('tr');
    tr.style.cursor = 'pointer';
    tr.onclick = () => {
      appState.selectedItemId = item.id;
      renderAll();
    };

    const tdName = document.createElement('td');
    tdName.textContent = item.name;

    const tdLoc = document.createElement('td');
    let loc = '';
    if (item.location === 'garage') loc = 'Garage';
    else if (item.location === 'staging') loc = 'Staging';
    else if (typeof item.location === 'number') {
      const c = containersById[item.location];
      loc = c ? c.name : 'Container';
    }
    tdLoc.textContent = loc;

    const tdInside = document.createElement('td');
    if (item.insideParentId != null) {
      const parent = getItem(move, item.insideParentId);
      if (parent) {
        tdInside.textContent = `${parent.name} (slot ${
          item.insideSlotIndex + 1
        })`;
      }
    } else {
      tdInside.textContent = '';
    }

    tr.appendChild(tdName);
    tr.appendChild(tdLoc);
    tr.appendChild(tdInside);

    tbody.appendChild(tr);
  });
}

function refreshMoveSelect() {
  const sel = document.getElementById('moveSelect');
  sel.innerHTML = '';
  Object.keys(appState.moves).forEach(name => {
    const opt = document.createElement('option');
    opt.value = name;
    opt.textContent = name;
    if (name === appState.currentMoveName) opt.selected = true;
    sel.appendChild(opt);
  });
}

function setupMoveControls() {
  document.getElementById('moveSelect').addEventListener('change', e => {
    appState.currentMoveName = e.target.value;
    appState.selectedItemId = null;
    appState.selectedContainerId = null;
    renderAll();
  });

  document.getElementById('btnNewMove').addEventListener('click', () => {
    const name = prompt('New move name:', 'New Move');
    if (!name) return;
    if (appState.moves[name]) {
      alert('A move with that name already exists.');
      return;
    }
    pushHistory();
    appState.moves[name] = createEmptyMove();
    appState.currentMoveName = name;
    saveMovesToStorage();
    refreshMoveSelect();
    renderAll();
  });

  document.getElementById('btnSaveMove').addEventListener('click', () => {
    saveMovesToStorage();
    alert('Move saved.');
  });

  document.getElementById('btnSaveAsMove').addEventListener('click', () => {
    const name = prompt(
      'Save as name:',
      appState.currentMoveName + ' (copy)'
    );
    if (!name) return;
    if (appState.moves[name]) {
      alert('A move with that name already exists.');
      return;
    }
    const current = JSON.parse(JSON.stringify(getCurrentMove()));
    pushHistory();
    appState.moves[name] = current;
    appState.currentMoveName = name;
    saveMovesToStorage();
    refreshMoveSelect();
    renderAll();
  });

  document.getElementById('btnDeleteMove').addEventListener('click', () => {
    const name = appState.currentMoveName;
    if (!confirm(`Delete move "${name}"? This cannot be undone.`)) return;
    pushHistory();
    delete appState.moves[name];
    saveMovesToStorage();
    const names = Object.keys(appState.moves);
    if (names.length === 0) {
      appState.moves['My First Move'] = createEmptyMove();
      appState.currentMoveName = 'My First Move';
      saveMovesToStorage();
    } else {
      appState.currentMoveName = names[0];
    }
    refreshMoveSelect();
    renderAll();
  });
}

function setupContainerControls() {
  document.getElementById('btnAddContainer').addEventListener('click', () => {
    const move = getCurrentMove();
    const name =
      document.getElementById('containerName').value.trim() ||
      `Container ${move.nextIds.container}`;
    const lenFt =
      Number(document.getElementById('containerLengthFt').value) || 0;
    const lenIn =
      Number(document.getElementById('containerLengthIn').value) || 0;
    const widFt =
      Number(document.getElementById('containerWidthFt').value) || 0;
    const widIn =
      Number(document.getElementById('containerWidthIn').value) || 0;
    const hFt =
      Number(document.getElementById('containerHeightFt').value) || 0;
    const hIn =
      Number(document.getElementById('containerHeightIn').value) || 0;

    let length = lenFt * 12 + lenIn;
    let width = widFt * 12 + widIn;
    let height = hFt * 12 + hIn;

    if (length < 12) length = 12;
    if (width < 12) width = 12;
    if (height < 12) height = 12;

    pushHistory();
    const id = move.nextIds.container++;
    move.containers.push({
      id,
      name,
      lengthInches: length,
      widthInches: width,
      heightInches: height,
      posX: null,
      posY: null
    });
    saveMovesToStorage();
    renderAll();
  });
}

function setupTemplateControls() {
  const chk = document.getElementById('tplHasStorage');
  const storageFields = document.getElementById('tplStorageFields');

  chk.addEventListener('change', () => {
    storageFields.style.display = chk.checked ? 'block' : 'none';
  });

  document.getElementById('btnAddTemplate').addEventListener('click', () => {
    const move = getCurrentMove();
    const name = document.getElementById('tplName').value.trim();
    if (!name) {
      alert('Please enter a template name.');
      return;
    }

    const lenFt =
      Number(document.getElementById('tplLengthFt').value) || 0;
    const lenIn =
      Number(document.getElementById('tplLengthIn').value) || 0;
    const widFt =
      Number(document.getElementById('tplWidthFt').value) || 0;
    const widIn =
      Number(document.getElementById('tplWidthIn').value) || 0;
    const hFt =
      Number(document.getElementById('tplHeightFt').value) || 0;
    const hIn =
      Number(document.getElementById('tplHeightIn').value) || 0;

    let length = lenFt * 12 + lenIn;
    let width = widFt * 12 + widIn;
    let height = hFt * 12 + hIn;

    if (length < 6) length = 6;
    if (width < 6) width = 6;
    if (height < 6) height = 6;

    const hasStorage = chk.checked;
    let slots = 0;
    let slotL = 0,
      slotW = 0,
      slotH = 0;

    if (hasStorage) {
      slots =
        Number(document.getElementById('tplStorageSlots').value) || 1;
      if (slots < 1) slots = 1;

      const sLFt =
        Number(document.getElementById('tplSlotLengthFt').value) || 0;
      const sLIn =
        Number(document.getElementById('tplSlotLengthIn').value) || 0;
      const sWFt =
        Number(document.getElementById('tplSlotWidthFt').value) || 0;
      const sWIn =
        Number(document.getElementById('tplSlotWidthIn').value) || 0;
      const sHFt =
        Number(document.getElementById('tplSlotHeightFt').value) || 0;
      const sHIn =
        Number(document.getElementById('tplSlotHeightIn').value) || 0;

      slotL = sLFt * 12 + sLIn;
      slotW = sWFt * 12 + sWIn;
      slotH = sHFt * 12 + sHIn;

      if (slotL <= 0) slotL = length;
      if (slotW <= 0) slotW = width;
      if (slotH <= 0) slotH = Math.max(6, Math.floor(height / slots));
    }

    pushHistory();
    const id = move.nextIds.template++;
    const tpl = {
      id,
      name,
      lengthInches: length,
      widthInches: width,
      heightInches: height,
      hasStorage,
      storageSlots: slots,
      isDefault: false
    };
    if (hasStorage) {
      tpl.slotLengthInches = slotL;
      tpl.slotWidthInches = slotW;
      tpl.slotHeightInches = slotH;
    }

    move.itemTemplates.push(tpl);
    document.getElementById('tplName').value = '';
    saveMovesToStorage();
    renderAll();
  });

  document
    .getElementById('templateSearch')
    .addEventListener('input', renderAll);
  document
    .getElementById('templateViewFilter')
    .addEventListener('change', renderAll);
}

function setupTemplatePanelControls() {
  const btn = document.getElementById('btnToggleTemplates');
  const controls = document.getElementById('templateControls');
  if (!btn || !controls) return;
  btn.addEventListener('click', () => {
    appState.templatesCollapsed = !appState.templatesCollapsed;
    controls.style.display = appState.templatesCollapsed ? 'none' : 'block';
    btn.textContent = appState.templatesCollapsed ? 'Show' : 'Hide';
  });
}

// NEW: collapsible Add Item/Template section
function setupAddTemplatePanelControls() {
  const btn = document.getElementById('btnToggleAddTemplate');
  const controls = document.getElementById('addTemplateControls');
  if (!btn || !controls) return;
  btn.addEventListener('click', () => {
    appState.addTemplateCollapsed = !appState.addTemplateCollapsed;
    controls.style.display = appState.addTemplateCollapsed ? 'none' : 'block';
    btn.textContent = appState.addTemplateCollapsed ? 'Show' : 'Hide';
  });
}

function setupContainerPanelControls() {
  const btn = document.getElementById('btnToggleContainers');
  const controls = document.getElementById('containerControls');
  if (!btn || !controls) return;

  btn.addEventListener('click', () => {
    appState.containersCollapsed = !appState.containersCollapsed;
    controls.style.display = appState.containersCollapsed ? 'none' : 'block';
    btn.textContent = appState.containersCollapsed ? 'Show' : 'Hide';
  });
}

function setupRightPanelTabs() {
  const tabs = document.querySelectorAll('.panel-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const tabId = tab.dataset.tab;
      document.querySelectorAll('.panel-tab-content').forEach(c => {
        c.style.display = 'none';
      });
      document.getElementById(tabId).style.display = 'block';
    });
  });
}

function setupInventoryControls() {
  document
    .getElementById('inventorySearch')
    .addEventListener('input', renderInventoryTable);
  document
    .getElementById('inventoryFilter')
    .addEventListener('change', renderInventoryTable);
}

function setupUndoRedoControls() {
  document.getElementById('btnUndo').addEventListener('click', undo);
  document.getElementById('btnRedo').addEventListener('click', redo);
}

document.getElementById('layoutArea').addEventListener('click', e => {
  const target = e.target;
  if (target.classList.contains('item')) {
    appState.selectedItemId = Number(target.dataset.itemId);
    renderAll();
  }
});

function init() {
  ensureInitialMove();
  refreshMoveSelect();
  setupMoveControls();
  setupContainerControls();
  setupContainerPanelControls();
  setupTemplateControls();
  setupTemplatePanelControls();
  setupAddTemplatePanelControls(); // NEW
  setupRightPanelTabs();
  setupInventoryControls();
  setupUndoRedoControls();
  renderAll();
}

init();
