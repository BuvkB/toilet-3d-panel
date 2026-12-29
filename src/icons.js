// Pure MDI SVG paths - zero emoji, uniform vector weight
export function icon(path, size = 18) {
  return '<svg class="mdi" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + path + '"></path></svg>';
}
