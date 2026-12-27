// The attack is audible on the first gesture, even if the original sample bank is still decoding.
const clips = {
  light: [0, 0.21, 1.12],
  heavy: [0.998, 0.38, 0.66],
  kick: [3.002, 0.32, 0.64],
  whoosh: [4.974, 0.39, 0.61],
  guard: [7.34, 0.44, 1.56],
  blast: [9.067, 0.76, 0.62],
};
const tones = {
  evade: [1320, 256, 0.21, 0.154],
  select: [820, 510, 0.071, 0.085],
  tap: [352, 151, 0.047, 0.054],
  deny: [169, 75, 0.113, 0.1],
  confirm: [481, 1190, 0.104, 0.111],
  parry: [1730, 799, 0.184, 0.155],
  ready: [642, 1375, 0.22, 0.089],
  light: [188, 76, 0.068, 0.21],
  heavy: [133, 39, 0.16, 0.35],
  kick: [172, 55, 0.128, 0.28],
  whoosh: [345, 126, 0.11, 0.06],
  guard: [1082, 291, 0.099, 0.108],
  blast: [114, 32, 0.31, 0.36],
};
let bus,
  master,
  voices = [],
  lastSound = {};
function updateMusic() {
  if (!master) return;
  const t = soundCtx.currentTime;
  master.gain.setTargetAtTime(!pref.sound || mutedByPage ? 0 : 0.85, t, 0.008);
  bus.gain.setTargetAtTime(pref.effects / 100, t, 0.014);
  const level =
    (pref.music / 100) * (overlay ? 0.11 : state === 'result' || state === 'reward' ? 0.23 : 0.32);
  vol.gain.setTargetAtTime(state === 'menu' ? 0 : level, t, 0.065);
  if (state !== 'menu' && songBuf && !bgm && pref.sound && pref.music) {
    bgm = soundCtx.createBufferSource();
    bgm.buffer = songBuf;
    bgm.loop = true;
    bgm.connect(vol);
    bgm.start();
  }
  if (state === 'menu' && bgm) {
    bgm.stop(t + 0.35);
    bgm = null;
  }
}
function decodeClip(i) {
  try {
    const b = Uint8Array.fromBase64
      ? Uint8Array.fromBase64(audioFiles[i])
      : Uint8Array.from(atob(audioFiles[i]), (v) => v.charCodeAt(0));
    soundCtx.decodeAudioData(
      b.buffer,
      (d) => {
        if (i) {
          songBuf = d;
          updateMusic();
        } else sfxBuf = d;
      },
      () => {},
    );
  } catch {}
}
function audioStart() {
  if (mutedByPage && !document.hidden) againVisible();
  try {
    if (!soundCtx) {
      soundCtx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
      master = soundCtx.createGain();
      vol = soundCtx.createGain();
      bus = soundCtx.createGain();
      vol.gain.value = 0;
      bus.gain.value = pref.effects / 100;
      master.gain.value = pref.sound ? 0.85 : 0;
      const limiter = soundCtx.createDynamicsCompressor();
      limiter.threshold.value = -9;
      limiter.knee.value = 8;
      limiter.ratio.value = 8;
      limiter.attack.value = 0.002;
      limiter.release.value = 0.105;
      vol.connect(master);
      bus.connect(master);
      master.connect(limiter);
      limiter.connect(soundCtx.destination);
      updateMusic();
      setTimeout(() => decodeClip(0), 0);
      setTimeout(() => decodeClip(1), 90);
    }
    if (soundCtx.state === 'suspended' || soundCtx.state === 'interrupted')
      soundCtx.resume().catch(() => {});
  } catch {}
}
function fx(id, rate = 1, amount = 1, x = 0) {
  if (!pref.sound || !pref.effects || !master || mutedByPage) return;
  const ac = soundCtx,
    t = ac.currentTime;
  if (t - (lastSound[id] ?? -1) < (id === 'whoosh' ? 0.046 : 0.011)) return;
  lastSound[id] = t;
  const tone = tones[id],
    sample = clips[id];
  const pan = clamp((x - camX) / Math.max(M, 500), -0.76, 0.76);
  function play(s, d, l, decay) {
    const gain = ac.createGain();
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(l * amount, t + 0.002);
    if (decay) gain.gain.exponentialRampToValueAtTime(0.0001, t + d);
    else {
      gain.gain.setValueAtTime(l * amount, t + d * 0.73);
      gain.gain.linearRampToValueAtTime(0, t + d);
    }
    s.connect(gain);
    if (x && ac.createStereoPanner) {
      let p = ac.createStereoPanner();
      p.pan.value = pan;
      gain.connect(p);
      p.connect(bus);
    } else gain.connect(bus);
    if (voices.length >= 24) {
      let oldest = voices.shift();
      oldest.gain.gain.setTargetAtTime(0, t, 0.003);
      oldest.s.stop(t + 0.015);
    }
    voices.push({ s, gain });
    s.onended = () => {
      let i = voices.findIndex((v) => v.s === s);
      if (i >= 0) voices.splice(i, 1);
      s.disconnect();
      gain.disconnect();
    };
  }
  if (tone && (!sample || !sfxBuf || id !== 'whoosh')) {
    let [a, b, d, l] = tone,
      o = ac.createOscillator();
    o.type = id === 'deny' || id === 'tap' ? 'triangle' : 'sine';
    o.frequency.setValueAtTime(a * rate, t);
    o.frequency.exponentialRampToValueAtTime(b * rate, t + d * 0.7);
    play(o, d, l, true);
    o.start(t);
    o.stop(t + d);
  }
  if (sample && sfxBuf) {
    let [s, d, l] = sample,
      src = ac.createBufferSource();
    src.buffer = sfxBuf;
    src.playbackRate.value = rate;
    play(src, d / rate, l, false);
    src.start(t, s, d);
  }
}
function toggleSound() {
  pref.sound = !pref.sound;
  save();
  updateMusic();
  fx('select', 1.4);
}
