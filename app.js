const imageUpload = document.getElementById("imageUpload");
const fileName = document.getElementById("fileName");
const beadSize = document.getElementById("beadSize");
const beadSizeButtons = document.querySelectorAll("[data-bead-size]");
const beadWidth = document.getElementById("beadWidth");
const beadWidthValue = document.getElementById("beadWidthValue");
const beadWidthDisplay = document.getElementById("beadWidthDisplay");
const decreaseWidthBtn = document.getElementById("decreaseWidthBtn");
const increaseWidthBtn = document.getElementById("increaseWidthBtn");
const beadStyleInputs = document.querySelectorAll('input[name="beadStyle"]');
const generateBtn = document.getElementById("generateBtn");
const downloadBtn = document.getElementById("downloadBtn");
const designCanvas = document.getElementById("designCanvas");
const canvasTooltip = document.getElementById("canvasTooltip");
const canvasStatus = document.getElementById("canvasStatus");
const designTitle = document.getElementById("designTitle");
const designMeta = document.getElementById("designMeta");
const gridSizeStat = document.getElementById("gridSizeStat");
const beadSizeStat = document.getElementById("beadSizeStat");
const beadStyleStat = document.getElementById("beadStyleStat");
const colorCountStat = document.getElementById("colorCountStat");
const paletteList = document.getElementById("paletteList");
const canvasStage = document.querySelector(".canvas-stage");
const palettePanel = document.querySelector(".palette-panel");

function syncPalettePanelHeight() {
  if (!canvasStage || !palettePanel || !paletteList) {
    return;
  }

  const canvasHeight = canvasStage.getBoundingClientRect().height;
  if (!canvasHeight) {
    return;
  }

  palettePanel.style.height = `${canvasHeight}px`;
  palettePanel.style.maxHeight = `${canvasHeight}px`;
  paletteList.style.maxHeight = "";
}

if ("ResizeObserver" in window && canvasStage) {
  const paletteResizeObserver = new ResizeObserver(syncPalettePanelHeight);
  paletteResizeObserver.observe(canvasStage);
}

window.addEventListener("resize", syncPalettePanelHeight);
if (document.fonts) {
  document.fonts.ready.then(syncPalettePanelHeight);
}
syncPalettePanelHeight();

const canvasContext = designCanvas.getContext("2d");
const EXPORT_LAYOUT_FACTORY = typeof createExportLayout === "function" ? createExportLayout : null;
const TEXT = {
  beadLabels: {
    "5mm": "&#x0035;mm &#x6807;&#x51C6;&#x8C46;",
    "2.6mm": "&#x0032;.&#x0036;mm &#x8FF7;&#x4F60;&#x8C46;",
    "10mm": "&#x0031;&#x0030;mm &#x5927;&#x8C46;",
  },
  styleLabels: {
    square: "&#x7F51;&#x683C;&#x65B9;&#x73E0;",
    round: "&#x7F51;&#x683C;&#x5706;&#x73E0;",
    ring: "&#x7F51;&#x683C;&#x5706;&#x4E2D;&#x7A7A;&#x73E0;",
  },
  beadUnit: "&#x9897;",
  colorUnit: "&#x8272;",
  approx: "&#x7EA6;",
  emptyTitle: "&#x4E0A;&#x4F20;&#x56FE;&#x7247;&#x540E;&#x751F;&#x6210;&#x62FC;&#x8C46;&#x8BBE;&#x8BA1;&#x56FE;",
  emptyHint: "&#x5F53;&#x524D;&#x56FA;&#x5B9A;&#x4F7F;&#x7528; MARD 291 &#x8272;&#x5361;&#xFF0C;&#x53EF;&#x5728;&#x753B;&#x5E03;&#x4E0A;&#x60AC;&#x505C;&#x67E5;&#x770B;&#x8272;&#x53F7;",
  paletteEmpty: "&#x751F;&#x6210;&#x540E;&#x5728;&#x8FD9;&#x91CC;&#x663E;&#x793A;&#x989C;&#x8272;&#x4E0E;&#x9897;&#x6570;&#x3002;",
  designTitle: "&#x62FC;&#x8C46;&#x8BBE;&#x8BA1;&#x56FE;",
  loaded: "&#x5DF2;&#x52A0;&#x8F7D;",
  ready: "&#x53C2;&#x6570;&#x5DF2;&#x5C31;&#x7EEA;&#xFF0C;&#x70B9;&#x51FB;&#x751F;&#x6210;",
  loadError: "&#x56FE;&#x7247;&#x52A0;&#x8F7D;&#x5931;&#x8D25;",
  retry: "&#x8BF7;&#x91CD;&#x65B0;&#x9009;&#x62E9;&#x56FE;&#x7247;",
  uploadFirst: "&#x8BF7;&#x5148;&#x4E0A;&#x4F20;&#x56FE;&#x7247;",
  generateAfterUpload: "&#x4E0A;&#x4F20;&#x540E;&#x518D;&#x751F;&#x6210;",
  paletteName: "MARD 291",
};

const MARD_PALETTE = [
  ["A1", "#FAF4C8"], ["A2", "#FFFFD5"], ["A3", "#FEFF8B"], ["A4", "#FBED56"],
  ["A5", "#F4D738"], ["A6", "#FEAC4C"], ["A7", "#FE8B4C"], ["A8", "#FFDA45"],
  ["A9", "#FF995B"], ["A10", "#F77C31"], ["A11", "#FFDD99"], ["A12", "#FE9F72"],
  ["A13", "#FFC365"], ["A14", "#FD543D"], ["A15", "#FFF365"], ["A16", "#FFFF9F"],
  ["A17", "#FFE36E"], ["A18", "#FEBE7D"], ["A19", "#FD7C72"], ["A20", "#FFD568"],
  ["A21", "#FFE395"], ["A22", "#F4F57D"], ["A23", "#E6C9B7"], ["A24", "#F7F8A2"],
  ["A25", "#FFD67D"], ["A26", "#FFC830"], ["B1", "#E6EE31"], ["B2", "#63F347"],
  ["B3", "#9EF780"], ["B4", "#5DE035"], ["B5", "#35E352"], ["B6", "#65E2A6"],
  ["B7", "#3DAF80"], ["B8", "#1C9C4F"], ["B9", "#27523A"], ["B10", "#95D3C2"],
  ["B11", "#5D722A"], ["B12", "#166F41"], ["B13", "#CAEB7B"], ["B14", "#ADE946"],
  ["B15", "#2E5132"], ["B16", "#C5ED9C"], ["B17", "#9BB13A"], ["B18", "#E6EE49"],
  ["B19", "#24B88C"], ["B20", "#C2F0CC"], ["B21", "#156A6B"], ["B22", "#0B3C43"],
  ["B23", "#303A21"], ["B24", "#EEFCA5"], ["B25", "#4E846D"], ["B26", "#8D7A35"],
  ["B27", "#CCE1AF"], ["B28", "#9EE5B9"], ["B29", "#C5E254"], ["B30", "#E2FCB1"],
  ["B31", "#B0E792"], ["B32", "#9CAB5A"], ["C1", "#E8FFE7"], ["C2", "#A9F9FC"],
  ["C3", "#A0E2FB"], ["C4", "#41CCFF"], ["C5", "#01ACEB"], ["C6", "#50AAF0"],
  ["C7", "#3677D2"], ["C8", "#0F54C0"], ["C9", "#324BCA"], ["C10", "#3EBCE2"],
  ["C11", "#28DDDE"], ["C12", "#1C334D"], ["C13", "#CDE8FF"], ["C14", "#D5FDFF"],
  ["C15", "#22C4C6"], ["C16", "#1557A8"], ["C17", "#04D1F6"], ["C18", "#1D3344"],
  ["C19", "#1887A2"], ["C20", "#176DAF"], ["C21", "#BEDDFF"], ["C22", "#67B4BE"],
  ["C23", "#C8E2FF"], ["C24", "#7CC4FF"], ["C25", "#A9E5E5"], ["C26", "#3CAED8"],
  ["C27", "#D3DFFA"], ["C28", "#BBCFED"], ["C29", "#34488E"], ["D1", "#AEB4F2"],
  ["D2", "#858EDD"], ["D3", "#2F54AF"], ["D4", "#182A84"], ["D5", "#B843C5"],
  ["D6", "#AC7BDE"], ["D7", "#8854B3"], ["D8", "#E2D3FF"], ["D9", "#D5B9F8"],
  ["D10", "#361851"], ["D11", "#B9BAE1"], ["D12", "#DE9AD4"], ["D13", "#B90095"],
  ["D14", "#8B279B"], ["D15", "#2F1F90"], ["D16", "#E3E1EE"], ["D17", "#C4D4F6"],
  ["D18", "#A45EC7"], ["D19", "#D8C3D7"], ["D20", "#9C32B2"], ["D21", "#9A009B"],
  ["D22", "#333A95"], ["D23", "#EBDAFC"], ["D24", "#7786E5"], ["D25", "#494FC7"],
  ["D26", "#DFC2F8"], ["E1", "#FDD3CC"], ["E2", "#FEC0DF"], ["E3", "#FFB7E7"],
  ["E4", "#E8649E"], ["E5", "#F551A2"], ["E6", "#F13D74"], ["E7", "#C63478"],
  ["E8", "#FFDBE9"], ["E9", "#E970CC"], ["E10", "#D33793"], ["E11", "#FCDDD2"],
  ["E12", "#F78FC3"], ["E13", "#B5006D"], ["E14", "#FFD1BA"], ["E15", "#F8C7C9"],
  ["E16", "#FFF3EB"], ["E17", "#FFE2EA"], ["E18", "#FFC7DB"], ["E19", "#FEBAD5"],
  ["E20", "#D8C7D1"], ["E21", "#BD9DA1"], ["E22", "#B785A1"], ["E23", "#937A8D"],
  ["E24", "#E1BCE8"], ["F1", "#FD957B"], ["F2", "#FC3D46"], ["F3", "#F74941"],
  ["F4", "#FC283C"], ["F5", "#E7002F"], ["F6", "#943630"], ["F7", "#971937"],
  ["F8", "#BC0028"], ["F9", "#E2677A"], ["F10", "#8A4526"], ["F11", "#5A2121"],
  ["F12", "#FD4E6A"], ["F13", "#F35744"], ["F14", "#FFA9AD"], ["F15", "#D30022"],
  ["F16", "#FEC2A6"], ["F17", "#E69C79"], ["F18", "#D37C46"], ["F19", "#C1444A"],
  ["F20", "#CD9391"], ["F21", "#F7B4C6"], ["F22", "#FDC0D0"], ["F23", "#F67E66"],
  ["F24", "#E698AA"], ["F25", "#E54B4F"], ["G1", "#FFE2CE"], ["G2", "#FFC4AA"],
  ["G3", "#F4C3A5"], ["G4", "#E1B383"], ["G5", "#EDB045"], ["G6", "#E99C17"],
  ["G7", "#9D5B3E"], ["G8", "#753832"], ["G9", "#E6B483"], ["G10", "#D98C39"],
  ["G11", "#E0C593"], ["G12", "#FFC890"], ["G13", "#B7714A"], ["G14", "#8D614C"],
  ["G15", "#FCF9E0"], ["G16", "#F2D9BA"], ["G17", "#78524B"], ["G18", "#FFE4CC"],
  ["G19", "#E07935"], ["G20", "#A94023"], ["G21", "#B88558"], ["H1", "#FDFBFF"],
  ["H2", "#FEFFFF"], ["H3", "#B6B1BA"], ["H4", "#89858C"], ["H5", "#48464E"],
  ["H6", "#2F2B2F"], ["H7", "#000000"], ["H8", "#E7D6DB"], ["H9", "#EDEDED"],
  ["H10", "#EEE9EA"], ["H11", "#CECDD5"], ["H12", "#FFF5ED"], ["H13", "#F5ECD2"],
  ["H14", "#CFD7D3"], ["H15", "#98A6A8"], ["H16", "#1D1414"], ["H17", "#F1EDED"],
  ["H18", "#FFFDF0"], ["H19", "#F6EFE2"], ["H20", "#949FA3"], ["H21", "#FFFBE1"],
  ["H22", "#CACAD4"], ["H23", "#9A9D94"], ["M1", "#BCC6B8"], ["M2", "#8AA386"],
  ["M3", "#697D80"], ["M4", "#E3D2BC"], ["M5", "#D0CCAA"], ["M6", "#B0A782"],
  ["M7", "#B4A497"], ["M8", "#B38281"], ["M9", "#A58767"], ["M10", "#C5B2BC"],
  ["M11", "#9F7594"], ["M12", "#644749"], ["M13", "#D19066"], ["M14", "#C77362"],
  ["M15", "#757D78"], ["P1", "#FCF7F8"], ["P2", "#B0A9AC"], ["P3", "#AFDCAB"],
  ["P4", "#FEA49F"], ["P5", "#EE8C3E"], ["P6", "#5FD0A7"], ["P7", "#EB9270"],
  ["P8", "#F0D958"], ["P9", "#D9D9D9"], ["P10", "#D9C7EA"], ["P11", "#F3ECC9"],
  ["P12", "#E6EEF2"], ["P13", "#AACBEF"], ["P14", "#337680"], ["P15", "#668575"],
  ["P16", "#FEBF45"], ["P17", "#FEA324"], ["P18", "#FEB89F"], ["P19", "#FFFEEC"],
  ["P20", "#FEBECF"], ["P21", "#ECBEBF"], ["P22", "#E4A89F"], ["P23", "#A56268"],
  ["Q1", "#F2A5E8"], ["Q2", "#E9EC91"], ["Q3", "#FFFF00"], ["Q4", "#FFEBFA"],
  ["Q5", "#76CEDE"], ["R1", "#D50D21"], ["R2", "#F92F83"], ["R3", "#FD8324"],
  ["R4", "#F8EC31"], ["R5", "#35C75B"], ["R6", "#238891"], ["R7", "#19779D"],
  ["R8", "#1A60C3"], ["R9", "#9A56B4"], ["R10", "#FFDB4C"], ["R11", "#FFEBFA"],
  ["R12", "#D8D5CE"], ["R13", "#55514C"], ["R14", "#9FE4DF"], ["R15", "#77CEE9"],
  ["R16", "#3ECFCA"], ["R17", "#4A867A"], ["R18", "#7FCD9D"], ["R19", "#CDE55D"],
  ["R20", "#E8C7B4"], ["R21", "#AD6F3C"], ["R22", "#6C372F"], ["R23", "#FEB872"],
  ["R24", "#F3C1C0"], ["R25", "#C9675E"], ["R26", "#D293BE"], ["R27", "#EA8CB1"],
  ["R28", "#9C87D6"], ["T1", "#FFFFFF"], ["Y1", "#FD6FB4"], ["Y2", "#FEB481"],
  ["Y3", "#D7FAA0"], ["Y4", "#8BDBFA"], ["Y5", "#E987EA"], ["ZG1", "#DAABB3"],
  ["ZG2", "#D6AA87"], ["ZG3", "#C1BD8D"], ["ZG4", "#96869F"], ["ZG5", "#8490A6"],
  ["ZG6", "#94BFE2"], ["ZG7", "#E2A9D2"], ["ZG8", "#AB91C0"],
].map(([code, hex]) => ({
  code,
  hex,
  rgb: hexToRgb(hex),
}));
const MARD_PALETTE_BY_CODE = new Map(MARD_PALETTE.map((entry) => [entry.code, entry]));

const state = {
  image: null,
  imageName: "",
  renderReady: false,
  objectUrl: "",
  lastPattern: null,
  keyboardCell: null,
};

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  return {
    r: Number.parseInt(clean.slice(0, 2), 16),
    g: Number.parseInt(clean.slice(2, 4), 16),
    b: Number.parseInt(clean.slice(4, 6), 16),
  };
}

function decodeHtmlEntities(value) {
  const textarea = document.createElement("textarea");
  textarea.innerHTML = value;
  return textarea.value;
}

function t(key) {
  return decodeHtmlEntities(TEXT[key]);
}

function beadLabel(value) {
  return decodeHtmlEntities(TEXT.beadLabels[value]);
}

function beadStyleLabel(value) {
  return decodeHtmlEntities(TEXT.styleLabels[value]);
}

function getSelectedBeadStyle() {
  const selected = document.querySelector('input[name="beadStyle"]:checked');
  return selected ? selected.value : "round";
}

function clampBeadWidth(nextValue) {
  const min = Number(beadWidth.min);
  const max = Number(beadWidth.max);
  return Math.max(min, Math.min(max, nextValue));
}

function syncWidthControls() {
  const currentValue = Number(beadWidth.value);
  beadWidthValue.textContent = `${currentValue} ${t("beadUnit")}`;
  beadWidthDisplay.textContent = String(currentValue);
  beadWidth.setAttribute("aria-valuetext", `${currentValue} ${t("beadUnit")}`);
  decreaseWidthBtn.disabled = currentValue <= Number(beadWidth.min);
  increaseWidthBtn.disabled = currentValue >= Number(beadWidth.max);
}

function syncBeadSizeButtons() {
  beadSizeButtons.forEach((button) => {
    const isActive = button.dataset.beadSize === beadSize.value;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function updateControlLabels() {
  syncWidthControls();
  syncBeadSizeButtons();
  if (state.image && state.renderReady) {
    renderBeadPattern(state.image);
  }
}

function stepBeadWidth(delta) {
  const currentValue = Number(beadWidth.value);
  const nextValue = clampBeadWidth(currentValue + delta);
  if (nextValue === currentValue) {
    syncWidthControls();
    return;
  }

  beadWidth.value = String(nextValue);
  updateControlLabels();
}

function hideCanvasTooltip() {
  canvasTooltip.hidden = true;
}

function getCanvasCellFromPoint(clientX, clientY) {
  if (!state.renderReady || !state.lastPattern) {
    return null;
  }

  const rect = designCanvas.getBoundingClientRect();
  const scaleX = designCanvas.width / rect.width;
  const scaleY = designCanvas.height / rect.height;
  const canvasX = (clientX - rect.left) * scaleX;
  const canvasY = (clientY - rect.top) * scaleY;

  if (canvasX < 0 || canvasY < 0 || canvasX >= designCanvas.width || canvasY >= designCanvas.height) {
    return null;
  }

  const col = Math.min(state.lastPattern.totalCells - 1, Math.floor(canvasX / state.lastPattern.cellSize));
  const row = Math.min(state.lastPattern.totalCells - 1, Math.floor(canvasY / state.lastPattern.cellSize));
  const bead = state.lastPattern.pixels[row * state.lastPattern.totalCells + col];

  return bead ? { row, col, bead } : null;
}

function showCanvasCell(row, col, bead) {
  const canvasRect = designCanvas.getBoundingClientRect();
  const stageRect = designCanvas.parentElement.getBoundingClientRect();
  const cssCellSize = canvasRect.width / state.lastPattern.totalCells;
  const tooltipX = col * cssCellSize + (canvasRect.left - stageRect.left);
  const tooltipY = row * cssCellSize + (canvasRect.top - stageRect.top);

  canvasTooltip.replaceChildren();
  const codeNode = document.createElement("strong");
  codeNode.textContent = bead.code;
  const hexNode = document.createElement("span");
  hexNode.textContent = bead.hex;
  canvasTooltip.append(codeNode, hexNode);
  canvasTooltip.style.left = `${tooltipX}px`;
  canvasTooltip.style.top = `${tooltipY}px`;
  canvasTooltip.hidden = false;

  state.keyboardCell = { row, col };
  canvasStatus.textContent = `Row ${row + 1}, column ${col + 1}, code ${bead.code}, color ${bead.hex}`;
}

function showCanvasTooltipFromPoint(clientX, clientY) {
  const cell = getCanvasCellFromPoint(clientX, clientY);
  if (!cell) {
    hideCanvasTooltip();
    return;
  }

  showCanvasCell(cell.row, cell.col, cell.bead);
}

function setCanvasDescription(text) {
  designCanvas.setAttribute("aria-label", text);
}

function drawEmptyCanvas() {
  canvasContext.clearRect(0, 0, designCanvas.width, designCanvas.height);
  const gradient = canvasContext.createLinearGradient(0, 0, designCanvas.width, designCanvas.height);
  gradient.addColorStop(0, "#ffffff");
  gradient.addColorStop(1, "#eff4f8");
  canvasContext.fillStyle = gradient;
  canvasContext.fillRect(0, 0, designCanvas.width, designCanvas.height);

  canvasContext.fillStyle = "#5e7082";
  canvasContext.textAlign = "center";
  canvasContext.textBaseline = "middle";
  canvasContext.font = "700 34px 'Segoe UI'";
  canvasContext.fillText(t("emptyTitle"), designCanvas.width / 2, designCanvas.height / 2 - 24);
  canvasContext.font = "400 22px 'Segoe UI'";
  canvasContext.fillText(t("emptyHint"), designCanvas.width / 2, designCanvas.height / 2 + 26);

  state.renderReady = false;
  state.lastPattern = null;
  state.keyboardCell = null;
  hideCanvasTooltip();
  downloadBtn.disabled = true;
  setCanvasDescription(t("emptyTitle"));
}

function releaseObjectUrl() {
  if (state.objectUrl) {
    URL.revokeObjectURL(state.objectUrl);
    state.objectUrl = "";
  }
}

function loadImage(file) {
  return new Promise((resolve, reject) => {
    releaseObjectUrl();
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      state.objectUrl = objectUrl;
      resolve(img);
    };
    img.onerror = (error) => {
      URL.revokeObjectURL(objectUrl);
      reject(error);
    };
    img.src = objectUrl;
  });
}

function cropSquare(image) {
  const side = Math.min(image.width, image.height);
  const offsetX = (image.width - side) / 2;
  const offsetY = (image.height - side) / 2;
  return { side, offsetX, offsetY };
}

function colorDistance(left, right) {
  const redMean = (left.r + right.r) / 2;
  const redDelta = left.r - right.r;
  const greenDelta = left.g - right.g;
  const blueDelta = left.b - right.b;
  return (
    (2 + redMean / 256) * redDelta * redDelta +
    4 * greenDelta * greenDelta +
    (2 + (255 - redMean) / 256) * blueDelta * blueDelta
  );
}

function findNearestPaletteColor(color, palette) {
  let nearest = palette[0];
  let minDistance = Number.POSITIVE_INFINITY;

  for (const candidate of palette) {
    const distance = colorDistance(color, candidate.rgb);
    if (distance < minDistance) {
      minDistance = distance;
      nearest = candidate;
    }
  }

  return nearest;
}

function buildPixelPaletteMap(data, width, totalCells, palette) {
  const pixels = [];
  const counts = new Map();
  const cache = new Map();

  for (let row = 0; row < totalCells; row += 1) {
    for (let col = 0; col < totalCells; col += 1) {
      const pixelIndex = (row * width + col) * 4;
      const color = {
        r: data[pixelIndex],
        g: data[pixelIndex + 1],
        b: data[pixelIndex + 2],
      };
      const cacheKey = `${color.r}-${color.g}-${color.b}`;
      let nearest = cache.get(cacheKey);
      if (!nearest) {
        nearest = findNearestPaletteColor(color, palette);
        cache.set(cacheKey, nearest);
      }
      pixels.push(nearest);
      counts.set(nearest.code, (counts.get(nearest.code) || 0) + 1);
    }
  }

  return { pixels, counts };
}

function renderPalette(entries) {
  if (!entries.length) {
    paletteList.className = "palette-list empty-state";
    paletteList.textContent = t("paletteEmpty");
    return;
  }

  paletteList.className = "palette-list";
  paletteList.innerHTML = entries
    .map(
      (entry) => `
        <div class="palette-item" title="${entry.code} ${entry.hex}">
          <span class="swatch" style="background:${entry.hex}"></span>
          <div>
            <strong>${entry.code}</strong>
            <span>${entry.hex}</span>
          </div>
          <strong>${entry.count} ${t("beadUnit")}</strong>
        </div>
      `,
    )
    .join("");
}

function drawSquareBead(context, x, y, size, color) {
  const inset = size * 0.08;
  const innerSize = size - inset * 2;
  context.fillStyle = color;
  context.fillRect(x + inset, y + inset, innerSize, innerSize);

  context.fillStyle = "rgba(255, 255, 255, 0.20)";
  context.fillRect(x + inset, y + inset, innerSize, Math.max(2, size * 0.16));
}

function drawRoundBead(context, x, y, size, color) {
  const centerX = x + size / 2;
  const centerY = y + size / 2;
  const radius = size * 0.42;
  context.fillStyle = color;
  context.beginPath();
  context.arc(centerX, centerY, radius, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "rgba(255,255,255,0.22)";
  context.beginPath();
  context.arc(centerX - radius * 0.22, centerY - radius * 0.22, radius * 0.3, 0, Math.PI * 2);
  context.fill();
}

function drawRingBead(context, x, y, size, color) {
  const centerX = x + size / 2;
  const centerY = y + size / 2;
  const outerRadius = size * 0.42;
  const innerRadius = size * 0.18;

  context.fillStyle = color;
  context.beginPath();
  context.arc(centerX, centerY, outerRadius, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#ffffff";
  context.beginPath();
  context.arc(centerX, centerY, innerRadius, 0, Math.PI * 2);
  context.fill();

  context.strokeStyle = "rgba(255, 255, 255, 0.22)";
  context.lineWidth = Math.max(1, size * 0.05);
  context.beginPath();
  context.arc(centerX, centerY, outerRadius * 0.86, 0, Math.PI * 2);
  context.stroke();
}

function drawBead(context, style, x, y, size, color) {
  if (style === "square") {
    drawSquareBead(context, x, y, size, color);
    return;
  }

  if (style === "ring") {
    drawRingBead(context, x, y, size, color);
    return;
  }

  drawRoundBead(context, x, y, size, color);
}

function getContrastTextColor(hex) {
  const { r, g, b } = hexToRgb(hex);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62 ? "#101820" : "#ffffff";
}

function drawCellCode(context, bead, x, y, cellSize, options = {}) {
  const {
    minCellSize = 16,
    fontFamily = "'Segoe UI'",
    fontWeight = 700,
    fontScale = 0.24,
    minFontSize = 8,
    maxFontSize = 16,
    maxWidthScale = 0.86,
    textColor,
  } = options;

  if (cellSize < minCellSize) {
    return;
  }

  const fontSize = Math.max(minFontSize, Math.min(cellSize * fontScale, maxFontSize));
  context.fillStyle = textColor || getContrastTextColor(bead.hex);
  context.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(bead.code, x + cellSize / 2, y + cellSize / 2, Math.max(1, cellSize * maxWidthScale));
}

function drawPatternGrid(context, {
  x,
  y,
  size,
  totalCells,
  pixels,
  beadStyle,
  showCodes = false,
  groupSize = 0,
  codeFontFamily,
  codeMinCellSize,
  codeFontScale,
  codeMinFontSize,
  codeMaxFontSize,
  codeMaxWidthScale,
  flatCells = false,
  cellCodeTextColor,
}) {
  const cellSize = size / totalCells;
  context.clearRect(x, y, size, size);
  context.fillStyle = "#ffffff";
  context.fillRect(x, y, size, size);

  for (let row = 0; row < totalCells; row += 1) {
    for (let col = 0; col < totalCells; col += 1) {
      const bead = pixels[row * totalCells + col];
      const cellX = x + col * cellSize;
      const cellY = y + row * cellSize;
      if (flatCells) {
        context.fillStyle = bead.hex;
        context.fillRect(cellX, cellY, cellSize, cellSize);
      } else {
        drawBead(context, beadStyle, cellX, cellY, cellSize, bead.hex);
      }
      if (showCodes) {
        drawCellCode(context, bead, cellX, cellY, cellSize, {
          minCellSize: codeMinCellSize,
          fontFamily: codeFontFamily,
          fontScale: codeFontScale,
          minFontSize: codeMinFontSize,
          maxFontSize: codeMaxFontSize,
          maxWidthScale: codeMaxWidthScale,
          textColor: cellCodeTextColor,
        });
      }
    }
  }

  context.strokeStyle = flatCells ? "#cfd3d8" : "rgba(134, 148, 163, 0.34)";
  context.lineWidth = flatCells ? Math.max(0.75, cellSize * 0.03) : Math.max(1, cellSize * 0.04);
  for (let line = 0; line <= totalCells; line += 1) {
    const pos = line * cellSize;
    context.beginPath();
    context.moveTo(x + pos, y);
    context.lineTo(x + pos, y + size);
    context.stroke();

    context.beginPath();
    context.moveTo(x, y + pos);
    context.lineTo(x + size, y + pos);
    context.stroke();
  }

  if (groupSize > 0) {
    context.strokeStyle = flatCells ? "#e24b4b" : "rgba(0, 0, 0, 0.88)";
    context.lineWidth = flatCells ? Math.max(1.2, cellSize * 0.055) : Math.max(2, cellSize * 0.12);
    for (let line = 0; line <= totalCells; line += groupSize) {
      const pos = Math.min(line, totalCells) * cellSize;
      context.beginPath();
      context.moveTo(x + pos, y);
      context.lineTo(x + pos, y + size);
      context.stroke();

      context.beginPath();
      context.moveTo(x, y + pos);
      context.lineTo(x + size, y + pos);
      context.stroke();
    }
  }

  return cellSize;
}

function buildExportCanvas() {
  if (!state.lastPattern || !EXPORT_LAYOUT_FACTORY) {
    return designCanvas;
  }

  const layout = EXPORT_LAYOUT_FACTORY({
    paletteEntriesLength: state.lastPattern.paletteEntries.length,
    totalCells: state.lastPattern.totalCells,
  });
  const exportCanvas = document.createElement("canvas");
  const scale = layout.exportScale || 1;
  exportCanvas.width = layout.canvasWidth * scale;
  exportCanvas.height = layout.canvasHeight * scale;

  const exportContext = exportCanvas.getContext("2d");
  exportContext.scale(scale, scale);
  exportContext.imageSmoothingEnabled = false;

  const patternPanelX = layout.pagePadding;
  const panelTop = layout.pagePadding;
  const legendPanelX = patternPanelX + layout.patternOuterSize + layout.panelGap;
  const legendPanelY = panelTop + layout.patternPadding;
  const legendStartY = legendPanelY + layout.legendHeaderHeight;
  const legendPanelHeight = layout.legendPanelHeight || layout.patternInnerSize;
  const totalBeads = state.lastPattern.paletteEntries.reduce((sum, entry) => sum + entry.count, 0);

  exportContext.fillStyle = "#ffffff";
  exportContext.fillRect(0, 0, layout.canvasWidth, layout.canvasHeight);

  drawPatternGrid(exportContext, {
    x: patternPanelX + layout.patternPadding,
    y: panelTop + layout.patternPadding,
    size: layout.patternInnerSize,
    totalCells: state.lastPattern.totalCells,
    pixels: state.lastPattern.pixels,
    beadStyle: state.lastPattern.beadStyle,
    showCodes: true,
    groupSize: 10,
    codeFontFamily: layout.codeFontFamily,
    codeMinCellSize: 8,
    codeFontScale: 0.4,
    codeMinFontSize: 9,
    codeMaxFontSize: 18,
    codeMaxWidthScale: 0.72,
    flatCells: true,
  });

  exportContext.strokeStyle = "#e24b4b";
  exportContext.lineWidth = 1.4;
  exportContext.strokeRect(
    patternPanelX + layout.patternPadding,
    panelTop + layout.patternPadding,
    layout.patternInnerSize,
    layout.patternInnerSize,
  );

  exportContext.strokeStyle = "#e2e5e9";
  exportContext.lineWidth = 1;
  exportContext.strokeRect(legendPanelX, legendPanelY, layout.legendAreaWidth, legendPanelHeight);

  exportContext.textBaseline = "middle";
  exportContext.textAlign = "left";
  exportContext.fillStyle = "#151922";
  exportContext.font = `700 18px ${layout.codeFontFamily}`;
  exportContext.fillText("拼豆数量统计", legendPanelX + 18, legendPanelY + 30);

  state.lastPattern.paletteEntries.forEach((entry, index) => {
    const itemX = legendPanelX + 18;
    const itemY = legendStartY + index * layout.legendItemHeight;
    const swatchSize = 18;
    const swatchX = itemX;
    const swatchY = itemY + (layout.legendItemHeight - swatchSize) / 2;
    const codeX = itemX + swatchSize + 10;
    const countRightX = itemX + layout.legendAreaWidth - 18;
    const textBaselineY = itemY + layout.legendItemHeight / 2 + 1;

    exportContext.fillStyle = entry.hex;
    exportContext.fillRect(swatchX, swatchY, swatchSize, swatchSize);
    exportContext.strokeStyle = "rgba(0, 0, 0, 0.45)";
    exportContext.lineWidth = 1;
    exportContext.strokeRect(swatchX, swatchY, swatchSize, swatchSize);

    exportContext.textBaseline = "middle";
    exportContext.textAlign = "left";
    exportContext.fillStyle = "#101820";
    exportContext.font = `700 15px ${layout.codeFontFamily}`;
    exportContext.fillText(entry.code, codeX, textBaselineY);

    exportContext.textAlign = "right";
    exportContext.font = `700 13px ${layout.codeFontFamily}`;
    exportContext.fillText(`${entry.count} ${t("beadUnit")}`, countRightX, textBaselineY);
  });

  exportContext.textBaseline = "alphabetic";
  exportContext.textAlign = "left";
  exportContext.fillStyle = "#151922";
  exportContext.font = `700 16px ${layout.codeFontFamily}`;
  exportContext.fillText(`总计: ${totalBeads}`, legendPanelX + 18, legendPanelY + legendPanelHeight - 22);

  return exportCanvas;
}

function renderBeadPattern(image) {
  const totalCells = Number(beadWidth.value);
  const beadStyle = getSelectedBeadStyle();
  const beadMillimeters = Number(beadSize.value.replace("mm", ""));
  const boardPhysicalSize = beadMillimeters * totalCells;
  const offscreen = document.createElement("canvas");
  const offscreenContext = offscreen.getContext("2d", { willReadFrequently: true });
  const { side, offsetX, offsetY } = cropSquare(image);

  offscreen.width = totalCells;
  offscreen.height = totalCells;
  offscreenContext.drawImage(image, offsetX, offsetY, side, side, 0, 0, totalCells, totalCells);

  const { data, width } = offscreenContext.getImageData(0, 0, totalCells, totalCells);
  const mappedPattern = buildPixelPaletteMap(data, width, totalCells, MARD_PALETTE);
  const cellSize = drawPatternGrid(canvasContext, {
    x: 0,
    y: 0,
    size: designCanvas.width,
    totalCells,
    pixels: mappedPattern.pixels,
    beadStyle,
  });

  const paletteEntries = [...mappedPattern.counts.entries()]
    .map(([code, count]) => {
      const match = MARD_PALETTE_BY_CODE.get(code);
      return {
        code,
        hex: match.hex,
        count,
      };
    })
    .sort((left, right) => right.count - left.count);

  state.keyboardCell = { row: Math.floor(totalCells / 2), col: Math.floor(totalCells / 2) };
  setCanvasDescription(`${totalCells} x ${totalCells} ${t("designTitle")}`);

  state.lastPattern = {
    totalCells,
    cellSize,
    pixels: mappedPattern.pixels,
    paletteEntries,
    beadStyle,
    beadStyleLabel: beadStyleLabel(beadStyle),
    beadSizeValue: beadSize.value,
    beadSizeLabel: beadLabel(beadSize.value),
    beadMillimeters,
    boardPhysicalSize,
  };

  gridSizeStat.textContent = `${totalCells} x ${totalCells}`;
  beadSizeStat.textContent = beadLabel(beadSize.value);
  beadStyleStat.textContent = beadStyleLabel(beadStyle);
  colorCountStat.textContent = `${paletteEntries.length} ${t("colorUnit")}`;
  designTitle.textContent = state.imageName || t("designTitle");
  designMeta.textContent = `${t("paletteName")} / ${beadStyleLabel(beadStyle)} / ${t("approx")} ${boardPhysicalSize.toFixed(1)}mm`;
  renderPalette(paletteEntries);
  downloadBtn.disabled = false;
  state.renderReady = true;
}

function handleCanvasPointerMove(event) {
  showCanvasTooltipFromPoint(event.clientX, event.clientY);
}

function handleCanvasKeyDown(event) {
  if (!state.renderReady || !state.lastPattern) {
    return;
  }

  const totalCells = state.lastPattern.totalCells;
  if (!state.keyboardCell) {
    state.keyboardCell = { row: Math.floor(totalCells / 2), col: Math.floor(totalCells / 2) };
  }

  const keySteps = {
    ArrowUp: [-1, 0],
    ArrowDown: [1, 0],
    ArrowLeft: [0, -1],
    ArrowRight: [0, 1],
  };

  if (event.key === "Escape") {
    hideCanvasTooltip();
    return;
  }

  if (event.key === "Home") {
    event.preventDefault();
    state.keyboardCell = { row: 0, col: 0 };
  } else if (event.key === "End") {
    event.preventDefault();
    state.keyboardCell = { row: totalCells - 1, col: totalCells - 1 };
  } else if (keySteps[event.key]) {
    event.preventDefault();
    const [rowStep, colStep] = keySteps[event.key];
    state.keyboardCell = {
      row: Math.max(0, Math.min(totalCells - 1, state.keyboardCell.row + rowStep)),
      col: Math.max(0, Math.min(totalCells - 1, state.keyboardCell.col + colStep)),
    };
  } else {
    return;
  }

  const { row, col } = state.keyboardCell;
  const bead = state.lastPattern.pixels[row * totalCells + col];
  if (bead) {
    showCanvasCell(row, col, bead);
  }
}

imageUpload.addEventListener("change", async (event) => {
  const [file] = event.target.files;
  if (!file) {
    return;
  }

  try {
    const loadedImage = await loadImage(file);
    state.image = loadedImage;
    state.imageName = file.name.replace(/\.[^.]+$/, "");
    fileName.textContent = file.name;
    drawEmptyCanvas();
    designTitle.textContent = `${state.imageName} ${t("loaded")}`;
    designMeta.textContent = t("ready");
  } catch (error) {
    console.error(error);
    fileName.textContent = t("retry");
    designTitle.textContent = t("loadError");
    designMeta.textContent = t("retry");
  }
});

beadWidth.addEventListener("input", updateControlLabels);
decreaseWidthBtn.addEventListener("click", () => stepBeadWidth(-1));
increaseWidthBtn.addEventListener("click", () => stepBeadWidth(1));
beadStyleInputs.forEach((input) => {
  input.addEventListener("change", () => {
    if (state.image && state.renderReady) {
      renderBeadPattern(state.image);
    }
  });
});

beadSize.addEventListener("change", () => {
  syncBeadSizeButtons();
  if (state.image && state.renderReady) {
    renderBeadPattern(state.image);
  }
});
beadSizeButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    beadSize.value = button.dataset.beadSize;
    beadSize.dispatchEvent(new Event("change"));
  });

  button.addEventListener("keydown", (event) => {
    const isHorizontal = event.key === "ArrowRight" || event.key === "ArrowLeft";
    const isVertical = event.key === "ArrowDown" || event.key === "ArrowUp";
    if (!isHorizontal && !isVertical) {
      return;
    }

    event.preventDefault();
    const direction = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
    const nextIndex = (index + direction + beadSizeButtons.length) % beadSizeButtons.length;
    const nextButton = beadSizeButtons[nextIndex];
    nextButton.focus();
    nextButton.click();
  });
});

designCanvas.addEventListener("pointermove", handleCanvasPointerMove);
designCanvas.addEventListener("pointerleave", hideCanvasTooltip);
designCanvas.addEventListener("pointerdown", handleCanvasPointerMove);
designCanvas.addEventListener("keydown", handleCanvasKeyDown);

generateBtn.addEventListener("click", () => {
  if (!state.image) {
    designTitle.textContent = t("uploadFirst");
    designMeta.textContent = t("generateAfterUpload");
    return;
  }

  renderBeadPattern(state.image);
});

downloadBtn.addEventListener("click", () => {
  if (!state.renderReady) {
    return;
  }

  const link = document.createElement("a");
  link.download = `${state.imageName || "bead-design"}-${beadSize.value}-${getSelectedBeadStyle()}.png`;
  link.href = buildExportCanvas().toDataURL("image/png");
  link.click();
});

syncWidthControls();
syncBeadSizeButtons();
drawEmptyCanvas();
