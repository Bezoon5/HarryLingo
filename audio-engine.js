(() => {
  "use strict";
  let player = null;
  const map = window.AUDIO_MAP || {};
  function voices() {
    return "speechSynthesis" in window
      ? speechSynthesis.getVoices().filter((v) => /^es([-_]|$)/i.test(v.lang))
      : [];
  }
  function natural(text, slow, settings) {
    return new Promise((resolve) => {
      try {
        const available = voices();
        if (!available.length) return resolve(false);
        const voice =
          available.find((v) => v.voiceURI === settings.voiceURI) ||
          available.find((v) => /^es[-_]ES/i.test(v.lang)) ||
          available[0];
        if (player) {
          player.pause();
          player = null;
        }
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = "es-ES";
        u.voice = voice;
        u.rate = slow ? 0.72 : 0.94;
        let started = false;
        u.onstart = () => {
          started = true;
          resolve(true);
        };
        u.onend = () => resolve(true);
        u.onerror = () => resolve(false);
        speechSynthesis.speak(u);
        setTimeout(() => {
          if (!started) resolve(false);
        }, 1500);
      } catch {
        resolve(false);
      }
    });
  }
  async function recorded(text, slow) {
    const path = map[text];
    if (!path) return false;
    try {
      if (player) player.pause();
      if ("speechSynthesis" in window) speechSynthesis.cancel();
      player = new Audio(path);
      player.playbackRate = slow ? 0.78 : 1;
      await player.play();
      return true;
    } catch (e) {
      console.warn("Bundled audio unavailable", e);
      return false;
    }
  }
  async function play(text, slow = false, settings = {}) {
    if (settings.sound === false) return;
    const mode = settings.audioMode || "natural";
    if (mode === "recorded") {
      if (await recorded(text, slow)) return;
      await natural(text, slow, settings);
    } else {
      if (await natural(text, slow, settings)) return;
      await recorded(text, slow);
    }
  }
  window.HarryAudio = { play, voices };
})();
