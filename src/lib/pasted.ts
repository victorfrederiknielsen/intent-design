export function isPicture(f: { type: string }): boolean { return /^image\//.test(f.type); }

/** The words that came with copied files say nothing more: they are only the names of the files, or the address of a copied picture. */
export function onlyNames(files: readonly File[], text: string, html: string): boolean {
  const lines = text.split(/[\r\n]+/).map((l) => l.trim()).filter(Boolean), names: string[] = [];
  let body: HTMLElement | undefined;
  if (!lines.length) return true;
  if (html) {
    // A parsed document of its own loads nothing and runs nothing.
    body = new DOMParser().parseFromString(html, 'text/html').body;
    body.querySelectorAll('style, script, noscript').forEach((e) => e.remove());
    // Cells may hold a path that ends in the name a browser gives their picture.
    if (body.textContent!.trim()) return false;
  }
  if (lines.length > files.length) return false;
  files.forEach((f) => { const n = f.name.normalize(); names.push(n, n.replace(/(.)\.[^.]+$/, '$1')); });
  if (lines.every((l) => {
    if (/^file:\/\//i.test(l)) try { l = decodeURIComponent(l); } catch { /* as it is */ }
    if (/^(file:\/\/|[~.]*[\\/]|[a-z]:[\\/])/i.test(l)) l = l.replace(/[\\/]+$/, '').split(/[\\/]/).pop()!;
    return names.includes(l.normalize());
  })) return true;
  return lines.length === 1 && /^https?:\/\/\S+$/i.test(lines[0]!) && !!body?.querySelector('img');
}
