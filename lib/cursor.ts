/** Native SVG cursor: the hotspot sits at the arrow tip, without a JS tracking layer. */
export function themeCursor(fill: string, outline: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><defs><filter id="shadow" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="1" stdDeviation="1.3" flood-opacity=".3"/></filter></defs><path d="M4 3.5 17 8 11 10.5 8.5 16.5Z" fill="${fill}" stroke="${outline}" stroke-width="1.2" stroke-linejoin="round" filter="url(#shadow)"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") 4 4`;
}
