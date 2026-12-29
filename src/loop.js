let drawnOverlay = '';
function roundVerdict() {
  const tie = over === -1;
  const perfect = !tie && fs[over].hp === HP && !timeout;
  const title = tie ? '平 局' : timeout ? '时间到' : perfect ? '完 胜' : 'K.O.';
  let caption = tie ? '再战一局' : FIGHTERS[fs[over].id].name + ' 胜';
  if (!trial) caption += '     ' + score[0] + '  :  ' + score[1];
  else caption += '     第 ' + round + ' / 5 关';
  const t = soft() ? 1 : clamp((age - 12) / 10, 0, 1);
  g.save();
  g.translate(M, 282);
  g.scale(1 + 0.35 * (1 - t) ** 2, 1 + 0.35 * (1 - t) ** 2);
  g.translate(-M, -282);
  banner(title, caption, 78, perfect ? gold : tie ? milk : over === 1 ? ice : gold);
  g.restore();
}
function draw() {
  drawnOverlay = overlay;
  areas = [];
  g.lineJoin = 'round';
  g.lineCap = 'round';
  g.globalAlpha = 1;
  g.globalCompositeOperation = 'source-over';
  box(0, 0, W, H, ink);
  if (state === 'menu') menu();
  else if (state === 'reward') rewardScreen();
  else if (state === 'select') selectScreen();
  else if (state === 'result') resultScreen();
  else {
    arena();
    if (!showTouch()) box(0, 448, W, 152, grad(0, 448, 0, 600, '#03081700', '#040a1cb8', '#040816fa'));
    hud();
    if (state !== 'end') {
      if (showTouch()) controls();
      else keyboardBar();
    }
    if (state === 'intro') {
      if (training)
        banner(
          lesson ? lessons()[lesson][0] : playModes[dummyMode],
          lesson ? lessons()[lesson][1] : '自由练习    /    无限能量',
          53,
        );
      else if (trial && age < 54)
        banner('第 ' + round + ' 关 · ' + stageRules[run.index][0], stageRules[run.index][1], 53);
      else if (age < 45) banner('第 ' + round + ' 回合', scenes[pref.scene] + '    /    三局两胜', 56);
      else banner('开 战', '', 78);
    }
    if (state === 'end' && age > 12) roundVerdict();
    if (superCut) renderReforgeCutin();
  }
  if (overlay) overlayScreen();
}
function loop(t) {
  if (!last) last = t;
  let dt = Math.min(t - last, 100);
  last = t;
  if (!document.hidden) {
    acc += dt;
    let work = 0;
    while (acc >= 1000 / 60 && work < 6) {
      simulate();
      acc -= 1000 / 60;
      work++;
    }
    if (work && (!overlay || drawnOverlay !== overlay)) draw();
  }
  requestAnimationFrame(loop);
}
Promise.all(
  pic.map(
    (im) =>
      new Promise((ok, fail) => {
        if (im.complete && im.naturalWidth) ok();
        else {
          im.onload = ok;
          im.onerror = fail;
        }
      }),
  ),
)
  .then(() => {
    document.getElementById('load').style.display = 'none';
    ready = true;
    resize();
    requestAnimationFrame(loop);
    // Prepare the procedural stage off the combat path.
    const warm = () => {
      if (!snowLayers && state === 'menu') snowLayers = winterLandscape();
    };
    if (window.requestIdleCallback) requestIdleCallback(warm);
    else setTimeout(warm, 380);
  })
  .catch(() => {
    if (window.nightbreakWeb) window.nightbreakWeb.failure();
    else document.getElementById('load').textContent = '资源载入失败，请重新打开游戏';
  });
