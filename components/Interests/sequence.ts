// One clock for the workout, switch, lights and robot. Times are in seconds.
function ease(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

function tap(offset: number) {
  return {
    reach: ease((offset + 0.62) / 0.48) - ease((offset - 0.32) / 0.45),
    press: ease((offset + 0.14) / 0.14) - ease((offset - 0.18) / 0.14),
  };
}

const change = 4.65;
const pickup = change + 1.16;
const workout = pickup + 1.28;
const repTime = 1.65;
const setDown = workout + 3 * repTime + 1.4;
const walk = setDown + 1.18;
const stepTime = 0.42;

function windowAt(t: number, start: number, end: number, fade = 0.3) {
  return ease((t - start) / fade) - ease((t - end + fade) / fade);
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

// Start and finish with both feet underneath the body. The first and last
// footfalls cover half a stride while the hips accelerate and decelerate.
function walkCycle(local: number, steps: number) {
  const step = Math.min(steps + 1, Math.max(0, local / stepTime));
  const remaining = steps + 1 - step;
  const position =
    step < 1 ? step ** 2 / 2 : remaining < 1 ? steps - remaining ** 2 / 2 : step - 0.5;
  return { step, steps, position, moving: ease(step) * ease(remaining) };
}

export function sequence(time: number, width: number) {
  const home = Math.max(145, width * 0.18);
  const distance = width / 2 - 107 - home;
  const steps = Math.max(3, Math.round(distance / 31));
  const stride = distance / steps;
  const travel = (steps + 1) * stepTime;
  const launch = walk + travel + 0.82;
  const turn = launch + 1.08;
  const returnStart = turn + 0.34;
  const arrival = returnStart + travel;
  const win = Math.max(launch + 4.5, arrival + 0.6);
  const acknowledge = win + 0.52;
  const reply = acknowledge + 0.72;
  const lowerHand = reply + 1.34;
  const thought = lowerHand + 0.38;
  const backToWork = thought + 3.12;
  const duration = backToWork + 0.94;
  const t = time % duration;
  const returning = t >= turn;
  const gait = walkCycle(t - (returning ? returnStart : walk), steps);
  const profile = returning
    ? ease((t - turn) / 0.34) - ease((t - arrival) / 0.36)
    : ease((t - walk + 0.36) / 0.36) - ease((t - turn + 0.34) / 0.34);
  const { reach, press } = tap(t - launch);

  // The climb starts on contact. Both ends are level landings, with an
  // even number of strides between them so the robot finishes on both feet.
  const progress = Math.max(0, Math.min(1, (t - launch) / (win - launch)));
  const lights = t < launch || t >= backToWork ? 0 : progress < 0.5 ? 1 : progress < 1 ? 2 : 3;
  const gym = windowAt(t, change - 0.32, backToWork + 0.32, 0.64);
  // Continue the workstation motion through the loop boundary without resetting its phase.
  const clock = t >= backToWork ? t - duration : t;
  const bench = 1 - windowAt(t, change - 0.8, backToWork + 0.8, 0.45);

  return {
    lights,
    press,
    athlete: {
      home,
      x: home + (returning ? distance : 0) + (returning ? -1 : 1) * stride * gait.position,
      direction: returning && t < arrival + 0.36 ? -1 : 1,
      stride,
      ...gait,
      profile,
      clock,
      gym,
      workClothes: gym === 0,
      bench,
      weights: windowAt(t, change, backToWork, 0.42),
      ai: windowAt(t, workout - 0.12, workout + 2.45),
      robotics: windowAt(t, workout + 2.45, workout + 5.17),
      curl: ease((t - pickup - 0.72) / 0.56) - ease((t - setDown + 1.36) / 0.64),
      overhead: pressHeight(t),
      thumbsUp: ease((t - acknowledge) / 0.38) - ease((t - lowerHand) / 0.38),
      idea: windowAt(t, thought, backToWork - 0.42),
      grounded: t < pickup || t >= setDown,
      squat: crouch(t - setDown) + crouch(t - pickup),
      free: 1 - ease((t - pickup + 0.69) / 0.69) + ease((t - setDown) / 0.69),
      reach,
      press,
    },
    robot: {
      step: 10 * (progress < 0.5 ? progress : progress - 1),
      blink: t < launch ? Math.max(0, Math.cos(2.2 * (t - 1.6))) ** 80 : 0,
      // Look toward Niranjan first, then nod once while the claw is closed.
      look: ease((t - reply + 0.18) / 0.36) - ease((t - lowerHand) / 0.36),
      nod: ease((t - reply - 0.43) / 0.24) - ease((t - reply - 0.72) / 0.32),
      signal: ease((t - reply) / 0.36) - ease((t - lowerHand) / 0.36),
      cheer: ease((t - win) / 0.32) - ease((t - lowerHand) / 0.36),
      celebration: Math.max(0, Math.min(1, (t - win) / (lowerHand - win))),
      speech: ease((t - win - 0.15) / 0.2) - ease((t - lowerHand) / 0.22),
    },
  };
}
