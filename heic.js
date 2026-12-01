/* TinyWow Now - HEIC reader shared by the HEIC tools and the image compressor.
   It decodes iPhone photos in the browser, so nothing is uploaded. */
(function () {
'use strict';
const LIB = 'https://cdn.jsdelivr.net/npm/libheif-js@1.19.8/libheif-wasm/libheif-bundle.js';
let libP = null, heifLib = null;

function loadLib() {
  return libP || (libP = new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = LIB; s.onload = ok;
    s.onerror = () => { libP = null; no(new Error('Could not load a required library. Check your internet connection and try again.')); };
    document.head.appendChild(s);
  }));
}

/* Reads the first bytes, because the file name and type are often wrong: iOS can send a JPG
   that is still named .HEIC, and Windows reports no type at all for HEIC files. */
function sniffKind(u8) {
  const s = (x, y) => String.fromCharCode.apply(null, u8.subarray(x, y));
  if (u8.length > 12) {
    if (u8[0] === 0xFF && u8[1] === 0xD8) return 'web';
    if (u8[0] === 0x89 && s(1, 4) === 'PNG') return 'web';
    if (s(0, 4) === 'GIF8' || s(0, 2) === 'BM' || (s(0, 4) === 'RIFF' && s(8, 12) === 'WEBP')) return 'web';
    if (s(4, 8) === 'ftyp') return 'heif';
  }
  return 'unknown';
}

async function nativeCanvas(file) {
  let src;
  try { src = await createImageBitmap(file); }
  catch (e) {
    src = await new Promise((ok, no) => {
      const u = URL.createObjectURL(file), i = new Image();
      i.onload = () => ok(i); i.onerror = () => no(new Error('unreadable')); i.src = u;
    });
  }
  const w = src.naturalWidth || src.width, h = src.naturalHeight || src.height;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  c.getContext('2d').drawImage(src, 0, 0);
  return c;
}

async function libheifCanvas(buf) {
  await loadLib();
  if (!heifLib) heifLib = window.libheif.HeifDecoder ? window.libheif : await window.libheif({});
  const imgs = new heifLib.HeifDecoder().decode(buf);
  if (!imgs || !imgs.length) throw new Error('no image');
  const im = imgs[0], w = im.get_width(), h = im.get_height();
  if (w * h > 100e6) throw new Error('TOO_LARGE');
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d'), data = ctx.createImageData(w, h);
  await new Promise((ok, no) => im.display(data, r => r ? ok() : no(new Error('decode failed'))));
  ctx.putImageData(data, 0, 0);
  return c;
}

/* True when the name or type says HEIC. The tools still check the real bytes before they decode. */
function looksHeic(f) {
  return /\.(heic|heif|hif)$/i.test(f.name) || /^image\/(heic|heif)/i.test(f.type);
}

async function toCanvas(file) {
  const buf = new Uint8Array(await file.arrayBuffer()), kind = sniffKind(buf);
  if (kind === 'web') {
    try { return await nativeCanvas(file); } catch (e) { throw new Error(file.name + ' could not be read as a photo.'); }
  }
  let first = null;
  try { return await libheifCanvas(buf); }
  catch (e) { first = e; }
  if (first && first.message === 'TOO_LARGE') throw new Error(file.name + ' is too large to convert here (over 100 megapixels).');
  try { return await nativeCanvas(file); } catch (e) { /* this browser cannot read HEIC either */ }
  if (first && /load a required library/.test(first.message || '')) throw first;
  throw new Error(file.name + (kind === 'heif'
    ? ' uses a HEIC type this tool cannot read. Open it in your Photos app and export it as a JPG.'
    : ' is not a photo this tool can read.'));
}

window.TWNHeic = { toCanvas, looksHeic, sniffKind };
})();
