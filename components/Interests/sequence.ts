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
const rest = workout + 3 * repTime + 1.4;
const salute = rest + 0.76;
const lowerHands = salute + 1.9;
const walk = lowerHands + 0.46;
const stepTime = 0.42;

function tap(offset: number) {
  return {
    reach: ease((offset + 0.62) / 0.48) - ease((offset - 0.32) / 0.45),
    press: ease((offset + 0.14) / 0.14) - ease((offset - 0.18) / 0.14),
  };
}

// Start and finish with both feet underneath the body. The first and last
// footfalls cover half a stride while the hips accelerate and decelerate.
function walkCycle(local: number, steps: number) {
  const step = Math.min(steps + 1, Math.max(0, local / stepTime));
  const remaining = steps + 1 - step;
  const position =
    step < 1 ? step ** 2 / 2 : remaining < 1 ? steps - remaining ** 2 / 2 : step - 0.5;
  return { step, steps, position, moving: ease(step) * ease(remaining) };
}

function pressHeight(t: number) {
  const local = t - workout;
  if (local < 0 || local >= 3 * repTime) return 0;
  const rep = local % repTime;
  return ease(rep / 0.62) - ease((rep - 0.8) / 0.77);
}

function crouch(offset: number) {
  return ease((offset + 0.69) / 0.69) - ease(offset / 0.76);
}

export function sequence(time: number, width: number) {
  const home = width * 0.25;
  // At full reach the fingertips are 42 units ahead of the feet.
  const buttonX = width / 2;
  const distance = buttonX - 23 - 42 - home;
  const steps = Math.max(3, Math.round(distance / 31));
  const stride = distance / steps;
  const travel = (steps + 1) * stepTime;
  const launch = walk + travel + 0.82;
  const takeoff = launch + 0.32;
  const turn = takeoff + 2.85;
  const returnStart = turn + 0.34;
  const arrival = returnStart + travel;
  const thought = arrival + 0.62;
  const backToWork = thought + 3;
  const duration = backToWork + 0.94;
  const t = time % duration;
  const returning = t >= turn;
  const gait = walkCycle(t - (returning ? returnStart : walk), steps);
  const profile = returning
    ? ease((t - turn) / 0.34) - ease((t - arrival) / 0.36)
    : ease((t - walk + 0.36) / 0.36) - ease((t - turn + 0.34) / 0.34);
  const { reach, press } = tap(t - launch);

  const gym = windowAt(t, change - 0.32, backToWork + 0.32, 0.64);
  const clock = t >= backToWork ? t - duration : t;
  const bench = 1 - windowAt(t, change - 0.8, backToWork + 0.8, 0.45);
  const progress = Math.max(0, Math.min(1, (t - workout) / (win - workout)));
  // Both characters raise, hold and lower their hands on the same beat.
  const thumbsUp = windowAt(t, salute, lowerHands, 0.38);
  const flight = ease((t - takeoff) / 2.5);
  // Reset the landing only after the sky has faded out.
  const reset = ease((t - turn - 0.65) / 0.65);

  return {
    launcher: {
      x: buttonX,
      amount: windowAt(t, lowerHands - 0.15, turn + 0.38, 0.44),
      press,
      flash: windowAt(t, launch, launch + 0.68, 0.14),
    },
    athlete: {
      home,
      x: home + (returning ? distance : 0) + (returning ? -1 : 1) * stride * gait.position,
      direction: returning && t < arrival + 0.36 ? -1 : 1,
      stride,
      ...gait,
      profile,
      reach,
      press,
      clock,
      gym,
      workClothes: gym === 0,
      bench,
      weights: windowAt(t, change, backToWork, 0.42),
      ai: windowAt(t, workout - 0.12, workout + 2.35),
      robotics: windowAt(t, workout + 2.35, workout + 4.72),
      curl: ease((t - pickup - 0.72) / 0.56) - ease((t - rest + 1.36) / 0.64),
      overhead: pressHeight(t),
      thumbsUp,
      idea: windowAt(t, thought, backToWork - 0.42),
      grounded: t < pickup || t >= rest,
      squat: crouch(t - pickup) + crouch(t - rest),
      free: 1 - windowAt(t, pickup - 0.69, rest + 0.69, 0.69),
    },
    robot: {
      x: width * (0.66 + 0.1 * (progress - reset)),
      clock,
      // Both ends are level landings separated by ten alternating steps.
      step: 10 * (progress < 0.5 ? progress : progress - 1),
      blink: Math.max(0, Math.cos(2.2 * (clock - 1.6))) ** 80,
      look: windowAt(t, salute - 0.18, lowerHands, 0.36),
      nod: windowAt(t, salute + 0.43, salute + 1.04, 0.27),
      signal: thumbsUp,
      raised: windowAt(t, win, salute - 0.21, 0.38),
      smile: windowAt(t, win, lowerHands, 0.38),
      celebration: Math.max(0, Math.min(1, (t - win) / (lowerHands - win))),
      speech: windowAt(t, win + 0.15, lowerHands - 0.12, 0.22),
      stairs: 1 - windowAt(t, takeoff + 0.25, backToWork + 0.7, 0.58),
      flight: flight - reset,
      engines: windowAt(t, launch, takeoff + 2.5),
      space: windowAt(t, launch, turn + 0.6, 0.65),
      visibility: 1 - windowAt(t, takeoff + 2.14, backToWork + 0.7, 0.35),
    },
  };
}
