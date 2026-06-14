function createExportLayout({ paletteEntriesLength, totalCells = 60 }) {
  const pagePadding = 24;
  const panelGap = 24;
  const patternPadding = 0;
  const minimumCodeCellSize = 40;
  const basePatternInnerSize = 2400;
  const patternInnerSize = Math.max(basePatternInnerSize, totalCells * minimumCodeCellSize);
  const patternOuterSize = patternInnerSize + patternPadding * 2;
  const legendAreaWidth = 260;
  const canvasWidth = pagePadding * 2 + patternOuterSize + panelGap + legendAreaWidth;
  const legendColumns = 1;
  const legendRows = Math.max(1, paletteEntriesLength);
  const legendItemHeight = 34;
  const legendHeaderHeight = 58;
  const legendFooterHeight = 44;
  const headerHeight = 0;
  const footerHeight = 0;
  const exportScale = 3;
  const codeFontFamily = 'Consolas, "Lucida Console", "Courier New", monospace';
  const legendPanelHeight = Math.max(
    patternOuterSize,
    legendHeaderHeight + legendRows * legendItemHeight + legendFooterHeight,
  );
  const canvasHeight = Math.max(
    pagePadding * 2 + patternOuterSize,
    pagePadding * 2 + legendPanelHeight,
  );

  return {
    canvasWidth,
    canvasHeight,
    pagePadding,
    panelGap,
    patternOuterSize,
    patternPadding,
    patternInnerSize,
    legendAreaWidth,
    legendColumns,
    legendRows,
    legendItemHeight,
    legendHeaderHeight,
    legendFooterHeight,
    legendPanelHeight,
    headerHeight,
    footerHeight,
    exportScale,
    codeFontFamily,
  };
}

if (typeof module !== "undefined") {
  module.exports = { createExportLayout };
}
