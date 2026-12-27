function stageBack(n, fight = false) {
  if (n === 2) {
    glacier(fight);
    return;
  }
  bg(n + 1, fight ? -camX * 0.134 : 0, fight ? -(n ? 42 : 12) : 0, fight ? 1.066 + (zoom - 1) * 0.07 : 1);
  if (fight && !lowFx()) skybits();
}
// Draw the two scenery layers once. Only the wind, lights, snow and camera move per frame.
let snowLayers;
function winterLandscape() {
  const width = 1700;
  let seed = 2219;
  const random = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  let c;
  const layer = () => {
    let el = document.createElement('canvas');
    el.width = width * 1.5;
    el.height = 975;
    c = el.getContext('2d');
    c.scale(1.5, 1.5);
    return el;
  };
  const rect = (x, y, w, h, color) => {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  };
  const path = (points, color) => {
    c.beginPath();
    for (let i = 0; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
    c.closePath();
    c.fillStyle = color;
    c.fill();
  };
  const oval = (x, y, w, h, color) => {
    c.beginPath();
    c.ellipse(x, y, w, h, 0, 0, tau);
    c.fillStyle = color;
    c.fill();
  };
  const skyGrad = (y, z, ...colors) => {
    const gr = c.createLinearGradient(0, y, 0, z);
    colors.forEach((col, i) => gr.addColorStop(i / (colors.length - 1), col));
    return gr;
  };
  const glow = (x, y, r, color) => {
    const gr = c.createRadialGradient(x, y, 1, x, y, r);
    gr.addColorStop(0, color);
    gr.addColorStop(1, color.slice(0, 7) + '00');
    rect(x - r, y - r, 2 * r, 2 * r, gr);
  };
  const sky = layer();
  rect(0, 0, width, 520, skyGrad(0, 370, '#070d2e', '#102963', '#32599d', '#8ad2de', '#f1bcce'));
  for (let i = 0; i < 880; i++) {
    let x = random() * width,
      y = random() * 264,
      r = random() ** 4 * 1.5;
    oval(x, y, r + 0.15, r + 0.15, '#defbffbb');
    if (r > 1.35) {
      glow(x, y, 9, '#97e9ff88');
      rect(x - 4, y, 8, 0.6, '#daffffcd');
      rect(x, y - 5, 0.6, 10, '#daffffcd');
    }
  }
  c.globalCompositeOperation = 'lighter';
  for (let q = 0; q < 3; q++) {
    for (let x = 0; x < width + 130; x += 1) {
      const y =
        108 +
        q * 29 +
        Math.sin(x * 0.008 + q * 0.34) * 54 +
        Math.cos(x * 0.019 + q * 0.63) * 20 +
        Math.sin(x * 0.026) * 5;
      const height = 100 + random() * 63 + 33 * Math.cos(x * 0.015);
      c.globalAlpha =
        (0.55 + 0.31 * Math.sin(0.046 * x + q) + random() * 0.2) * (0.7 + 0.25 * Math.cos(x * 0.008));
      const grad = skyGrad(
        y - height,
        y,
        ...(q === 2
          ? ['#6526ef00', '#8c32c71f', '#ef6cff55', '#6570ff00']
          : ['#1dafff00', '#28e8d329', '#26ffbd64', '#60ffc500']),
      );
      path([x, y, x + 1.4, y, x + 61, y - height, x + 59, y - height], grad);
    }
  }
  c.globalAlpha = 1;
  c.globalCompositeOperation = 'source-over';
  glow(1003, 156, 152, '#70f5ffe5');
  glow(1003, 156, 90, '#f6faffdc');
  oval(1003, 156, 51, 51, skyGrad(104, 213, '#fffef8', '#acf0ff'));
  for (let i = 0; i < 87; i++) {
    let r = random() * 42,
      t = random() * tau;
    oval(1003 + r * Math.cos(t), 156 + r * Math.sin(t), random() * 7, random() * 4, '#76a2d41c');
  }
  for (let i = 0; i < 118; i++) {
    let x = random() * width,
      y = 171 + random() * 137;
    oval(x, y, 20 + random() * 99, random() * 3, '#b9e2ff20');
  }
  const ridge = (cx, top, w, bottom, base, shade, snow) => {
    const n = 26,
      points = [];
    for (let i = -n; i <= n; i++) {
      let frac = i / n,
        height = Math.abs(frac) ** 0.84 + (random() - 0.5) * 0.09 + Math.sin(i * 0.9) * 0.024;
      points.push(cx + frac * w, top + (bottom - top) * height);
    }
    const body = [cx - w, bottom, ...points, cx + w, bottom];
    path(body, skyGrad(top, bottom, base, shade));
    c.save();
    c.clip();
    for (let i = 0; i < points.length; i += 2) {
      let x = points[i],
        y = points[i + 1],
        k = (cx - x) / w,
        off = 35 + random() * 97,
        h = bottom - y;
      path(
        [
          x,
          y - 2,
          x - off * 0.45,
          y + h * 0.64,
          x - off * 0.27,
          y + h * 0.48,
          x - off,
          y + h,
          x + random() * 66,
          y + h,
          x + 19,
          y + h * 0.56,
          x + 7,
          y + h * 0.31,
          x + 19,
          y,
        ],
        k < 0 ? '#12255358' : '#c8feff20',
      );
      if (random() < 0.83) {
        let vx = k > 0 ? 1 : -1;
        path(
          [
            x - 32,
            y - 13,
            x + 31,
            y - 6,
            x + 3,
            y + h * 0.086,
            x - 16 * vx,
            y + h * 0.053,
            x - off * 0.54 * vx,
            y + h * 0.38,
            x - 26 * vx,
            y + h * 0.106,
            x - 32 * vx,
            y + h * 0.15,
          ],
          k > 0 ? snow : '#b3dff344',
        );
      }
    }
    c.restore();
  };
  for (let i = 0; i < 11; i++)
    ridge(173 * i, 181 + random() * 76, 215, 355, '#7e9dce', '#698db5', '#e8ffffaa');
  for (let [x, y, w] of [
    [120, 153, 249],
    [407, 167, 298],
    [699, 222, 205],
    [855, 263, 222],
    [1149, 195, 241],
    [1336, 148, 229],
    [1545, 214, 266],
  ])
    ridge(x, y, w, 372, '#3a699f', '#2d4578', '#bbebffde');
  rect(0, 262, width, 123, skyGrad(262, 385, '#80dbff00', '#84b7dac2'));
  const pine = (x, y, h, body, top) => {
    const z = h * 0.22;
    rect(x - z * 0.07, y - h, z * 0.14, h, body);
    for (let j = 0; j < 5; j++) {
      let u = y - h + h * 0.15 * j,
        a = z * (0.36 + 0.18 * j);
      path([x, u, x - a, u + 0.35 * h, x, u + 0.28 * h, x + a, u + 0.35 * h], body);
      path([x, u, x - a * 0.81, u + 0.28 * h, x - a * 0.1, u + 0.18 * h, x + a * 0.73, u + 0.27 * h], top);
    }
  };
  for (let i = 0; i < 450; i++) {
    let x = random() * width,
      h = 27 + random() * 44;
    pine(x, 396 - Math.cos(x * 0.015) * 9, h, '#233969', '#5a7da6');
  }
  rect(0, 342, width, 84, skyGrad(342, 426, '#439bdd00', '#305980', '#1e355e'));
  for (let i = 0; i < 420; i++) {
    let x = random() * width,
      y = 348 + random() * 37;
    rect(x, y, random() * 5, 1.5, '#ffcb86cc');
    if (i % 5 === 0) glow(x, y, 9, '#ff9c597c');
  }
  const near = layer();
  for (let i = 0; i < 60; i++) {
    let x = random() * width;
    if (Math.abs(x - 850) > 347) pine(x, 393, 65 + random() * 120, '#081934', '#255684');
  }
  function gate(x, y, scale) {
    c.save();
    c.translate(x, y);
    c.scale(scale, scale);
    for (let d of [-1, 1]) {
      let a = d * 183;
      rect(a - 15, 0, 30, 371, '#0b132a');
      rect(a - 10, 0, 20, 371, skyGrad(0, 360, '#271132', '#a23837', '#281426'));
      rect(a - d * 7, 0, 3, 371, '#ee594879');
      for (let yy of [8, 68, 287]) {
        rect(a - 19, yy, 38, 24, '#0b162b');
        rect(a - 20, yy, 40, 3, '#bb8052');
      }
      rect(a - 22, 307, 44, 70, '#10172a');
      path([a - 28, 358, a + 28, 358, a + 36, 385, a - 36, 385], '#081129');
      rect(a - 34, 355, 68, 5, '#a4c7df');
    }
    rect(-252, 51, 504, 19, '#401c30');
    rect(-252, 50, 504, 4, '#98cdec');
    rect(-252, 54, 504, 3, '#c0593e');
    path([-282, -16, -190, -3, 190, -3, 282, -16, 260, 13, 186, 23, -186, 23, -260, 13], '#0b1630');
    path([-286, -25, -180, -11, 180, -11, 286, -25, 283, -16, 182, -1, -182, -1, -283, -16], '#c7edff');
    rect(-217, 21, 434, 5, '#9f4139');
    rect(-23, 11, 46, 56, '#10132c');
    rect(-18, 18, 36, 43, '#995434');
    path([0, 20, 14, 38, 0, 58, -14, 38], '#181736');
    c.strokeStyle = '#392135';
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(-182, 77);
    c.quadraticCurveTo(0, 150, 182, 77);
    c.stroke();
    for (let j = -3; j <= 3; j++) {
      let px = j * 43,
        py = 112 - j * j * 2;
      path(
        [
          px,
          py,
          px + 10,
          py + 1,
          px + 7,
          py + 14,
          px + 12,
          py + 17,
          px + 5,
          py + 31,
          px - 3,
          py + 30,
          px + 2,
          py + 17,
          px - 4,
          py + 14,
        ],
        '#deefffc9',
      );
    }
    for (let d of [-1, 1]) {
      const px = 226 * d;
      rect(px - 2, 65, 4, 40, '#291c35');
      rect(px - 1, 130, 3, 48, '#ed5d39');
      rect(px - 11, 94, 22, 54, '#271c36');
      oval(px, 120, 17, 23, '#f95728');
      oval(px, 119, 11, 22, '#ffdf93');
      for (let j = -2; j <= 2; j++) rect(px - 16, 120 + j * 6, 32, 1, '#af272988');
      glow(px, 120, 76, '#ff612dba');
      glow(px, 120, 36, '#ffda6bbf');
    }
    c.restore();
  }
  gate(850, 171, 0.565);
  for (let x of [280, 1420]) gate(x, 1, 1.01);
  rect(0, 378, width, 272, skyGrad(378, 585, '#a7d9ec', '#3f669b', '#132345'));
  for (let i = 0; i < 1700; i++) {
    let x = random() * width,
      y = 378 + random() * 248;
    rect(x, y, random() * 71, 0.35 + random() * 2, random() > 0.5 ? '#b2ffff24' : '#15184238');
  }
  for (let i = 0; i < 6; i++) {
    let y = 383 + i * i * 9;
    rect(0, y, width, 2, '#071b38ad');
    rect(0, y + 2, width, 1, '#a8ddffd9');
    for (let j = -14; j <= 14; j++) {
      let x = 850 + (106 + i * 43) * (j + (i % 2) * 0.5),
        dx = (j + (i % 2) * 0.5) * 43;
      path([x, y, x + dx, y + 9 * (2 * i + 1), x + dx + 3, y + 9 * (2 * i + 1), x + 1, y], '#0e2e4d99');
    }
  }
  for (let x of [280, 696, 1004, 1420]) {
    for (let j = 0; j < 78; j++) {
      let z = random(),
        w = random() * 24;
      rect(x - w * 0.5 + random() * 10, 381 + z * 116, w, random() * 3, '#ffac5862');
    }
  }
  return [sky, near];
}
function glacier(fight) {
  if (!snowLayers) snowLayers = winterLandscape();
  const dx = fight ? camX : 0;
  g.drawImage(snowLayers[0], M - 850 - dx * 0.075, -5, 1700, 650);
  if (!lowFx())
    for (let i = 0; i < 19; i++) {
      let x = (i * 277.5 + anim * 0.1) % W,
        y = 70 + Math.sin(i * 5.8) * 88;
      g.save();
      g.globalAlpha = 0.35 + 0.24 * Math.sin(anim * 0.042 + i);
      star(x, y, 4 + (i % 3), '#dfffff', 4, 0.14, 0.2);
      g.restore();
    }
  g.drawImage(snowLayers[1], M - 850 - dx * 0.21, 0, 1700, 650);
  if (!lowFx())
    for (let i = 0; i < 86; i++) {
      let t = anim * (0.51 + (i % 5) * 0.2),
        x = ((i * 339.41 + Math.cos(i + t * 0.026) * 11 + t * 0.49) % (W + 24)) - 12;
      let y = ((i * 89.6 + t) % 615) - 5;
      const r = i % 7 === 0 ? 2.3 : 1.12;
      oval(x, y, r, r, '#d7fbffb8');
    }
}
