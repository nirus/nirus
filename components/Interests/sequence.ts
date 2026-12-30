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

const repTime = 1.65;
const win = 5.1;
const setDown = 7.18;
const acknowledge = setDown + 0.76;
// Let Niranjan finish raising his hand before the robot responds.
const reply = acknowledge + 0.72;
const lowerHand = reply + 1.34;
const thought = lowerHand + 0.38;
const walk = thought + 3.06;
const stepTime = 0.42;

function pressHeight(t: number) {
  const local = t - 0.64;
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
  const home = width * 0.18;
  const distance = width / 2 - 107 - home;
  const steps = Math.max(3, Math.round(distance / 31));
  const stride = distance / steps;
  const travel = (steps + 1) * stepTime;
  const reset = walk + travel + 0.82;
  const turn = reset + 1.08;
  const returnStart = turn + 0.34;
  const arrival = returnStart + travel;
  const pickup = arrival + 1.1;
  // A full number of left/right pairs keeps stair motion seamless at the loop.
  const duration = pickup + 1;
  const climbingTime = duration - reset + win;
  const pairs = Math.round(climbingTime / 1.16);
  const beat = climbingTime / (pairs * 2);
  const t = time % duration;
  const returning = t >= turn;
  const gait = walkCycle(t - (returning ? returnStart : walk), steps);
  const profile = returning
    ? ease((t - turn) / 0.34) - ease((t - arrival) / 0.36)
    : ease((t - walk + 0.36) / 0.36) - ease((t - turn + 0.34) / 0.34);
  const { reach, press } = tap(t - reset);
  const lights = t >= reset ? 0 : t < 1.6 ? 1 : t < win ? 2 : 3;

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
      curl: ease(t / 0.56) - ease((t - 5.85) / 0.64),
      overhead: pressHeight(t),
      thumbsUp: ease((t - acknowledge) / 0.38) - ease((t - lowerHand) / 0.38),
      idea: ease((t - thought) / 0.26) - ease((t - walk + 0.64) / 0.28),
      grounded: t >= setDown && t < pickup,
      squat: crouch(t - setDown) + crouch(t - pickup),
      free: ease((t - setDown) / 0.69) - ease((t - pickup + 0.69) / 0.69),
      reach,
      press,
    },
    robot: {
      step: (Math.min(0, t - win) + Math.max(0, t - reset)) / beat,
      // Look toward Niranjan first, then nod once while the claw is closed.
      look: ease((t - reply + 0.18) / 0.36) - ease((t - lowerHand) / 0.36),
      nod: ease((t - reply - 0.43) / 0.24) - ease((t - reply - 0.72) / 0.32),
      signal: ease((t - reply) / 0.36) - ease((t - lowerHand) / 0.36),
      cheer: ease((t - win) / 0.32) - ease((t - lowerHand) / 0.36),
      celebration: Math.max(0, Math.min(1, (t - win) / (acknowledge - win))),
      speech: ease((t - win - 0.15) / 0.2) - ease((t - lowerHand) / 0.22),
    },
  };
}
