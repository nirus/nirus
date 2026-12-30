// One clock keeps the assembly, workout, climb and flight in sync.
export function ease(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

function windowAt(t: number, start: number, end: number, fade = 0.3) {
  return ease((t - start) / fade) - ease((t - end + fade) / fade);
}

const change = 4.65;
const pickup = change + 1.16;
const workout = pickup + 1.28;
const repTime = 1.65;
const win = workout + 4.65;
const reply = win + 0.56;
const takeoff = win + 2.22;
const setDown = workout + 6 * repTime + 1.4;
const thought = setDown + 1.1;
const backToWork = thought + 3;
export const duration = backToWork + 0.94;

function pressHeight(t: number) {
  const local = t - workout;
  if (local < 0 || local >= 6 * repTime) return 0;
  const rep = local % repTime;
  return ease(rep / 0.62) - ease((rep - 0.8) / 0.77);
}

function crouch(offset: number) {
  return ease((offset + 0.69) / 0.69) - ease(offset / 0.76);
}

export function sequence(time: number, width: number) {
  const t = time % duration;
  const gym = windowAt(t, change - 0.32, backToWork + 0.32, 0.64);
  const clock = t >= backToWork ? t - duration : t;
  const bench = 1 - windowAt(t, change - 0.8, backToWork + 0.8, 0.45);
  const progress = Math.max(0, Math.min(1, (t - workout) / (win - workout)));
  const flight = ease((t - takeoff) / 2.5);
  // Reset the landing only after the sky has faded out.
  const reset = ease((t - setDown - 1.4) / 0.65);

  return {
    athlete: {
      home: width * 0.25,
      clock,
      gym,
      workClothes: gym === 0,
      bench,
      weights: windowAt(t, change, backToWork, 0.42),
      ai: windowAt(t, workout - 0.12, workout + 2.35),
      robotics: windowAt(t, workout + 2.35, workout + 4.72),
      curl: ease((t - pickup - 0.72) / 0.56) - ease((t - setDown + 1.36) / 0.64),
      overhead: pressHeight(t),
      thumbsUp: windowAt(t, setDown + 0.72, thought + 1.35),
      idea: windowAt(t, thought, backToWork - 0.42),
      grounded: t < pickup || t >= setDown,
      squat: crouch(t - setDown) + crouch(t - pickup),
      free: 1 - ease((t - pickup + 0.69) / 0.69) + ease((t - setDown) / 0.69),
    },
    robot: {
      x: width * (0.66 + 0.1 * (progress - reset)),
      clock,
      // Both ends are level landings separated by ten alternating steps.
      step: 10 * (progress < 0.5 ? progress : progress - 1),
      blink: Math.max(0, Math.cos(2.2 * (clock - 1.6))) ** 80,
      look: windowAt(t, reply - 0.18, takeoff, 0.36),
      nod: windowAt(t, reply + 0.43, reply + 1.04, 0.27),
      signal: windowAt(t, reply, takeoff, 0.34),
      cheer: windowAt(t, win, takeoff, 0.32),
      celebration: Math.max(0, Math.min(1, (t - win) / (takeoff - win))),
      speech: windowAt(t, win + 0.15, takeoff - 0.12, 0.22),
      stairs: 1 - windowAt(t, takeoff + 0.25, backToWork + 0.7, 0.58),
      flight: flight - reset,
      engines: windowAt(t, takeoff - 0.25, takeoff + 2.5),
      space: windowAt(t, takeoff - 0.1, setDown + 1.3, 0.65),
      visibility: 1 - windowAt(t, takeoff + 2.14, backToWork + 0.7, 0.35),
    },
  };
}
