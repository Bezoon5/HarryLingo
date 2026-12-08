// HarryLingo audio engine v11
// Uses the best natural Spanish voice installed on the device (Siri/Enhanced/Premium voices on
// iPhone and Mac, Google voices on Android/Chrome, Microsoft Natural voices on Windows/Edge).
// The old robotic eSpeak clips are no longer played. If you later add real or licensed
// high-quality recordings, list them in audio-map.js and they will be used first.
(() => {
  "use strict";
  const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
  const map = window.AUDIO_MAP || {};
  let warned = false,
    player = null,
    cache = [],
    loaded = null;
  // Which language's voices to look for. Set by the app with setLang().
  let cfg = {
    re: /^es([-_]|$)/i,
    prefer: /^es[-_]es/i,
    alt: /^es[-_](mx|us|419)/i,
    names: /(mónica|monica|paulina|marisol)/,
  };

  // Higher score = better sounding voice.
  function score(v) {
    const n = (v.name + " " + v.voiceURI).toLowerCase();
    let s = 0;
    if (/premium/.test(n)) s += 60;
    if (/enhanced|mejorad/.test(n)) s += 50;
    if (/natural|neural/.test(n)) s += 55;
    if (/siri/.test(n)) s += 45;
    if (/google/.test(n)) s += 40;
    if (/microsoft/.test(n)) s += 20;
    if (cfg.names.test(n)) s += 10;
    if (
      /espeak|compact|eloquence|grandma|grandpa|rocko|shelley|flo|reed|sandy|eddy|bad news|bahh|bells|boing|bubbles|cellos|wobble|zarvox|trinoids|whisper|superstar|organ|jester|junior|ralph|fred|albert|kathy/.test(
        n,
      )
    )
      s -= 80;
    if (cfg.prefer.test(v.lang))
      s += 8; // variety taught in UK schools (es-ES, fr-FR)
    else if (cfg.alt.test(v.lang)) s += 4;
    if (v.localService) s += 3; // works offline
    return s;
  }
  function quality(v) {
    const s = score(v);
    return s >= 45
      ? "natural"
      : s >= 15
        ? "good"
        : s >= 0
          ? "basic"
          : "robotic";
  }
  function voices() {
    if (!synth) return [];
    const list = synth.getVoices().filter((v) => cfg.re.test(v.lang));
    if (list.length) cache = list;
    return cache.slice().sort((a, b) => score(b) - score(a));
  }
  // Chrome and Safari load voices asynchronously – wait up to 2.5 s the first time.
  function ready() {
    if (voices().length || !synth) return Promise.resolve();
    if (!loaded)
      loaded = new Promise((res) => {
        const done = () => voices().length && res();
        synth.addEventListener?.("voiceschanged", done);
        const t = setInterval(
          () => voices().length && (clearInterval(t), res()),
          150,
        );
        setTimeout(() => (clearInterval(t), res()), 2500);
      });
    return loaded;
  }
  function setLang(c) {
    cfg = c;
    cache = [];
    loaded = null;
    warned = false;
    stop();
    ready();
  }
  ready();
  function pick(settings) {
    const all = voices();
    return all.find((v) => v.voiceURI === settings.voiceURI) || all[0] || null;
  }
  function stop() {
    if (player) {
      player.pause();
      player = null;
    }
    if (synth) synth.cancel();
  }
  function speakVoice(text, slow, settings) {
    return new Promise((resolve) => {
      const voice = pick(settings);
      if (!synth || !voice) return resolve(false);
      stop();
      const u = new SpeechSynthesisUtterance(text);
      u.voice = voice;
      u.lang = voice.lang;
      u.rate = (slow ? 0.62 : 0.92) * (settings.rate || 1);
      u.pitch = 1;
      let finished = false;
      u.onend = () => {
        finished = true;
        resolve(true);
      };
      u.onerror = (e) => {
        finished = true;
        resolve(e.error === "interrupted" || e.error === "canceled");
      };
      // Safari sometimes needs a tick after cancel()
      setTimeout(() => synth.speak(u), 30);
      setTimeout(() => !finished && resolve(true), 8000);
    });
  }
  async function speakRecording(text, slow) {
    const path = map[text];
    if (!path) return false;
    try {
      stop();
      player = new Audio(path);
      player.playbackRate = slow ? 0.8 : 1;
      await player.play();
      return true;
    } catch {
      return false;
    }
  }
  async function play(text, slow = false, settings = {}) {
    if (settings.sound === false || !text) return;
    if (await speakRecording(text, slow)) return;
    await ready();
    const ok = await speakVoice(text, slow, settings);
    if (!ok && !warned) {
      warned = true;
      window.dispatchEvent(new CustomEvent("harryaudio:novoice"));
    }
  }
  // Tells the app how good the best available voice is, so it can show setup help.
  function status() {
    const all = voices();
    const best = all[0];
    return {
      supported: !!synth,
      count: all.length,
      best: best ? best.name : null,
      quality: best ? quality(best) : "none",
    };
  }
  window.HarryAudio = { play, voices, quality, status, ready, stop, setLang };
})();
