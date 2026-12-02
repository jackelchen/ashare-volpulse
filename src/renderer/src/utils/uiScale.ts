/** 将像素字号换算为随全局界面字体缩放变量（--ui-font-scale）变化的 CSS 值 */
export function scaledFontSize(px: number): string {
  return `calc(${px}px * var(--ui-font-scale, 1))`;
}

/** 将界面字体缩放倍率写入根节点，供整个渲染进程的 CSS 与内联样式统一使用 */
export function applyUiFontScale(scale: number): void {
  const normalized = Number.isFinite(scale) && scale > 0 ? scale : 1;
  document.documentElement.style.setProperty('--ui-font-scale', String(normalized));
}
