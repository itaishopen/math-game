let ctx = null

function getCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)()
  return ctx
}

function tone(freq, start, duration, volume = 0.28, type = 'sine') {
  const ac   = getCtx()
  const osc  = ac.createOscillator()
  const gain = ac.createGain()
  osc.connect(gain)
  gain.connect(ac.destination)
  osc.type = type
  osc.frequency.value = freq
  gain.gain.setValueAtTime(0, start)
  gain.gain.linearRampToValueAtTime(volume, start + 0.02)
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration)
  osc.start(start)
  osc.stop(start + duration + 0.05)
}

export function playSuccess() {
  const now = getCtx().currentTime
  tone(523, now,        0.18)          // C5
  tone(659, now + 0.13, 0.18)          // E5
  tone(784, now + 0.26, 0.32)          // G5
}

export function playFailure() {
  const now = getCtx().currentTime
  tone(380, now,        0.22, 0.22)    // low-ish
  tone(300, now + 0.20, 0.30, 0.18)   // lower
}

export function playFanfare() {
  const now = getCtx().currentTime
  tone(523,  now,        0.14)         // C5
  tone(659,  now + 0.12, 0.14)         // E5
  tone(784,  now + 0.24, 0.14)         // G5
  tone(1047, now + 0.36, 0.50, 0.35)  // C6 — held
}
