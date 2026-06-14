const test = require("node:test");
const assert = require("node:assert/strict");

const { createExportLayout } = require("./export-layout.js");

test("export keeps a single legend column for a compact reference sheet", () => {
  const layout = createExportLayout({ paletteEntriesLength: 8 });

  assert.equal(layout.canvasWidth, 2732);
  assert.equal(layout.legendColumns, 1);
  assert.equal(layout.legendRows, 8);
  assert.equal(layout.patternInnerSize, 2400);
});

test("export keeps enough height for the dominant pattern area", () => {
  const small = createExportLayout({ paletteEntriesLength: 8 });
  const large = createExportLayout({ paletteEntriesLength: 32 });

  assert.equal(small.canvasHeight, 2448);
  assert.equal(large.canvasHeight, 2448);
});

test("pattern area remains dominant even with longer palette lists", () => {
  const layout = createExportLayout({ paletteEntriesLength: 24 });

  assert.equal(layout.patternOuterSize, 2400);
  assert.equal(layout.legendAreaWidth, 260);
});

test("export layout enables high resolution rendering and monospace code labels", () => {
  const layout = createExportLayout({ paletteEntriesLength: 16 });

  assert.equal(layout.exportScale, 3);
  assert.ok(layout.codeFontFamily.includes("Consolas"));
  assert.ok(layout.codeFontFamily.includes("monospace"));
});

test("export pattern area grows with large grids while keeping compact code labels", () => {
  const layout = createExportLayout({ paletteEntriesLength: 32, totalCells: 200 });

  assert.equal(layout.patternInnerSize, 8000);
  assert.equal(layout.patternOuterSize, 8000);
  assert.equal(layout.patternInnerSize / 200, 40);
  assert.equal(layout.canvasWidth, 8332);
});
