(function () {
  const canvas = document.getElementById('bg');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  const P = new Uint8Array(512);
  const base = new Float32Array(256).map(() => Math.random());
  for (let i = 0; i < 256; i++) P[i] = P[i + 256] = i;

  for (let i = 255; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [P[i], P[j]] = [P[j], P[i]];
    [P[i+256], P[j+256]] = [P[j+256], P[i+256]];
  }

  function fade(t) { return t * t * t * (t * (t * 6 - 15) + 10); }
  function lerp(a, b, t) { return a + t * (b - a); }

  function noise2(x, y) {
    const xi = Math.floor(x) & 255;
    const yi = Math.floor(y) & 255;
    const xf = x - Math.floor(x);
    const yf = y - Math.floor(y);
    const u = fade(xf), v = fade(yf);
    const n00 = base[P[P[xi]     + yi    ] & 255];
    const n10 = base[P[P[xi + 1] + yi    ] & 255];
    const n01 = base[P[P[xi]     + yi + 1] & 255];
    const n11 = base[P[P[xi + 1] + yi + 1] & 255];
    return lerp(lerp(n00, n10, u), lerp(n01, n11, u), v);
  }

  function fbm(x, y, octaves) {
    let val = 0, amp = 0.5, freq = 1, max = 0;
    for (let i = 0; i < octaves; i++) {
      val += noise2(x * freq, y * freq) * amp;
      max += amp;
      amp *= 0.5;
      freq *= 2.1;
    }
    return val / max;
  }

  let W, H, imageData, data, t = 0;
  const SCALE = 0.0018;
  const SPEED = 0.00018;
  const WARP  = 3.2;

  function resizeLow() {
    const DOWNSAMPLE = 3;
    W = Math.ceil(window.innerWidth  / DOWNSAMPLE);
    H = Math.ceil(window.innerHeight / DOWNSAMPLE);
    canvas.width  = W;
    canvas.height = H;
    canvas.style.imageRendering = 'pixelated';
    imageData = ctx.createImageData(W, H);
    data = imageData.data;
  }

  function draw() {
    const w = W, h = H;

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const nx = x * SCALE;
        const ny = y * SCALE;

        const wx = fbm(nx + 0.0,     ny + 0.0,     4) * WARP;
        const wy = fbm(nx + 5.2 + t, ny + 1.3 + t, 4) * WARP;
        const n  = fbm(nx + wx + t * 0.4, ny + wy + t * 0.3, 5);

        const bright = Math.round(13 + n * n * 28);

        const idx = (y * w + x) * 4;
        data[idx]     = bright;
        data[idx + 1] = bright;
        data[idx + 2] = bright;
        data[idx + 3] = 255;
      }
    }

    ctx.putImageData(imageData, 0, 0);
    t += SPEED;

    if (!reduce.matches) requestAnimationFrame(draw);
  }

  function onResize() {
    resizeLow();
    if (reduce.matches) draw();
  }

  function onReduceChange() {
    if (!reduce.matches) requestAnimationFrame(draw);
  }

  window.addEventListener('resize', onResize);
  if (reduce.addEventListener) {
    reduce.addEventListener('change', onReduceChange);
  } else if (reduce.addListener) {
    reduce.addListener(onReduceChange);
  }

  resizeLow();
  draw();
})();
