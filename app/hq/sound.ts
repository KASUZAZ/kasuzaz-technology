// Generated office sound effects. No network requests, recordings or autoplay.
export function soundscape() {
  const ctx = new AudioContext(),
    noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  function ambient(hz: number, level: number, type: BiquadFilterType) {
    const source = ctx.createBufferSource(),
      filter = ctx.createBiquadFilter(),
      gain = ctx.createGain();
    source.buffer = noise;
    source.loop = true;
    filter.type = type;
    filter.frequency.value = hz;
    gain.gain.value = level;
    source.connect(filter).connect(gain).connect(ctx.destination);
    source.start();
    return gain.gain;
  }
  ambient(225, 0.064, "lowpass");
  ambient(495, 0.014, "bandpass");
  const traffic = ambient(1200, 0.006, "bandpass");
  const fan = ctx.createOscillator(),
    volume = ctx.createGain();
  fan.frequency.value = 86;
  volume.gain.value = 0.009;
  fan.connect(volume).connect(ctx.destination);
  fan.start();
  const passing = setInterval(() => {
    const now = ctx.currentTime;
    traffic.linearRampToValueAtTime(0.023, now + 1.9);
    traffic.linearRampToValueAtTime(0.005, now + 4.4);
  }, 7200);
  const rain = ambient(4300, 0, "bandpass");
  function tap(ui = false) {
    const out = ctx.createGain(),
      now = ctx.currentTime,
      src = ui ? ctx.createOscillator() : ctx.createBufferSource();
    if ("frequency" in src) src.frequency.value = 780;
    else src.buffer = noise;
    out.gain.setValueAtTime(ui ? 0.031 : 0.012, now);
    out.gain.exponentialRampToValueAtTime(0.0001, now + (ui ? 0.112 : 0.031));
    src.connect(out).connect(ctx.destination);
    src.start();
    src.stop(now + 0.14);
  }
  let n = 0;
  const timer = setInterval(() => {
    if (++n % 19 < 14) tap();
  }, 183);
  const visibility = () => {
    if (document.hidden) void ctx.suspend();
    else void ctx.resume();
  };
  document.addEventListener("visibilitychange", visibility);
  visibility();
  return {
    rain: (on: boolean) =>
      rain.setTargetAtTime(on ? 0.052 : 0, ctx.currentTime, 0.18),
    tap,
    dispose: () => {
      clearInterval(timer);
      clearInterval(passing);
      document.removeEventListener("visibilitychange", visibility);
      void ctx.close();
    },
  };
}
