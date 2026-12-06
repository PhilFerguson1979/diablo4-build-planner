// Correct extractor version drift. The tools in tools/ can differ a little from the version that built the shipped data.
// Given: the shipped file for the old build (O), this tool's output for the same old build (X), and this tool's output for the new build (N),
// keep N where the game changed (N differs from X), and keep the shipped value where only the tool differs (N equals X, X differs from O).
// Arrays of objects with an id are matched by id: entries only the tool adds are dropped, entries only the shipped file has come back
// unless the new build removed them... which we can't tell, so they come back (the old tool must have read them from the files).
// usage: node tools/drift-fix.js <shipped old> <tool old> <tool new> <label old> <label new>   (writes over <tool new>)
const fs = require('fs'); const path = require('path');
const [, , FO, FX, FN, LO, LN] = process.argv;
const load = (f, l) => { global.window = {}; delete require.cache[path.resolve(f)]; require(path.resolve(f)); return window.D4DATA[l]; };
const O = load(FO, LO), X = load(FX, LO), N = load(FN, LN);
const J = v => JSON.stringify(v); let kept = 0, dropped = 0, restored = 0;
const byId = a => Array.isArray(a) && a.length && a.every(e => e && typeof e === 'object' && 'id' in e);
function fix(o, x, n) {
  if (J(n) === J(x)) { if (J(x) !== J(o) && o !== undefined) kept++; return o === undefined ? n : o; }
  if (byId(n) || byId(x) || byId(o)) {
    const mo = new Map((o || []).map(e => [e.id, e])), mx = new Map((x || []).map(e => [e.id, e]));
    const out = [];
    for (const e of n || []) {
      if (!mo.has(e.id) && mx.has(e.id) && J(mx.get(e.id)) === J(e)) { dropped++; continue; }   // only this tool makes it
      out.push(mo.has(e.id) && mx.has(e.id) ? fix(mo.get(e.id), mx.get(e.id), e) : e);
    }
    const nn = new Set((n || []).map(e => e.id));
    for (const e of o || []) if (!nn.has(e.id) && !mx.has(e.id)) { out.push(e); restored++; }   // the old tool found it, this one misses it
    return out;
  }
  if (n && x && o && typeof n === 'object' && typeof x === 'object' && typeof o === 'object' && Array.isArray(n) === Array.isArray(x) && Array.isArray(x) === Array.isArray(o)) {
    if (Array.isArray(n)) { if (n.length !== x.length || x.length !== o.length) return n; return n.map((v, i) => fix(o[i], x[i], v)); }
    const out = {}; for (const k of Object.keys(n)) out[k] = k in x ? fix(o[k], x[k], n[k]) : n[k]; return out;
  }
  return n;
}
const R = fix(O, X, N);
fs.writeFileSync(FN, `window.D4DATA=window.D4DATA||{};window.D4DATA[${J(LN)}]=window.D4DATA[${J(LN)}]||{};Object.assign(window.D4DATA[${J(LN)}],${J(R)});\n`);
console.log(path.basename(FN), 'kept shipped', kept, 'dropped tool-only', dropped, 'restored', restored);
