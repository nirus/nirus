import { Coat, Flask, Workbench } from './Experiment';
import WorkoutThought from './WorkoutThought';
import Sparkle from './Sparkle';
import ThumbsUp from './ThumbsUp';
import type { sequence } from './sequence';

const ink = '#181817';
const paper = '#fffefa';
const radians = Math.PI / 180;
const armLength = 19.5;
const legLength = 23;
const torsoHeight = 26;
const standingHip = 50;
const floor = 90;
// Measure the standing pose from the body's centerline.
const halfShoulderSpan = 16;
const halfWaist = 11;
const stanceHalfWidth = 10;
const gripOffset = 20;
const weightX = halfShoulderSpan + gripOffset;
const hangingReach = Math.sqrt((2 * armLength) ** 2 - gripOffset ** 2);
const pickupHip = floor + torsoHeight - hangingReach;
const shade = '#cbc9c1';

function mix(start: number, end: number, amount: number) {
  return start + (end - start) * amount;
}

type Pose = ReturnType<typeof sequence>['athlete'];

function Dumbbell() {
  return (
    <g fill={ink} strokeWidth="1.8">
      <path d="M-17 0H17" strokeWidth="4" />
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <rect x="6" y="-9" width="5" height="18" rx="1.4" />
          <rect x="12" y="-7" width="4" height="14" rx="1.2" />
          <path d="M11.5-6v12" stroke={paper} strokeWidth="1.3" />
        </g>
      ))}
    </g>
  );
}

function Head({ profile, glasses }: { profile: number; glasses: boolean }) {
  if (profile > 0.6) {
    return (
      <g transform="translate(2 -45) scale(.86)">
        <path d="M-8 26V15H3V26" />
        <path d="M-10 5Q-4-3 9 3L10 11L13 14L10 15L9 20Q2 24-5 19L-10 14Z" />
        <path d="M-6 10Q-4 18 2 17L10 16L9 22Q1 26-6 20L-9 12Z" fill={ink} strokeWidth="1.5" />
        <path
          d="M-10 17Q-14 11-11 3L-14-1Q-9 0-5-3L-2-7L0-4Q6-8 12-6L9-3Q16-2 12 5Q8 8 2 6L-2 13L-5 11Z"
          fill={ink}
          strokeWidth="1.8"
        />
        <path d="M-4 14q-4-5-5-1t4 5" strokeWidth="1.6" />
        <path d="M-7 4Q-4 4 2 0" fill="none" stroke={paper} strokeWidth="1.6" />
        <circle cx="7" cy="11.5" r="1.5" fill={ink} stroke="none" />
      </g>
    );
  }
  return (
    <g transform="translate(0 -45) scale(.86)">
      <path d="M-6 27v-9H6v9" />
      <path d="M-10 11Q-14 10-10 16L-8 20Q0 29 8 20L10 16Q14 10 10 11V6H-10Z" />
      <path d="M-9 13Q-7 19-2 17Q2 15 6 17Q9 19 10 14V19Q1 29-9 19Z" fill={ink} strokeWidth="1.5" />
      <path d="M-5 13h1m8 0h1" />
      <path
        d="M-10 14Q-14 8-11 3L-14-1Q-9 0-5-3L-2-7L0-4Q5-8 12-6L9-3Q16-2 12 6L10 14L7 7Q1 10-6 7Z"
        fill={ink}
        strokeWidth="1.8"
      />
      <path d="M-7 4Q-4 4 2 0" fill="none" stroke={paper} strokeWidth="1.6" />
      {glasses && (
        <g strokeWidth="2.5">
          <circle cx="-6.5" cy="12" r="5.4" />
          <circle cx="6.5" cy="12" r="5.4" />
          <path d="M-1 12h2M-6 12v1M7 12v1" />
        </g>
      )}
    </g>
  );
}

export const ideaText = 'Let’s build what’s next!';

function Idea({ amount }: { amount: number }) {
  if (!amount) return null;
  return (
    <g transform={`translate(40 -17) scale(${0.88 + 0.12 * amount})`} opacity={amount}>
      <circle cx="-19" cy="21" r="2" fill={ink} />
      <circle cx="-9" cy="15" r="4" />
      <path
        d="M14 16C-5 14-4-12 13-14
           Q20-28 41-21Q55-34 75-23Q94-35 115-23
           Q137-34 155-22Q176-32 192-19Q215-25 218-10
           C236-6 233 16 215 16Q203 30 183 20Q168 32 147 22
           Q124 32 105 22Q84 33 65 21Q48 31 34 20Q22 25 14 16Z"
        strokeWidth="2.2"
      />
      <Sparkle x={-9} y={-13} size={0.75 * amount} />
      <Sparkle x={243} y={-9} size={amount} />
      <Sparkle x={254} y={7} size={0.6 * amount ** 2} />
      <text
        x="132"
        y="5.5"
        fill={ink}
        stroke="none"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="16"
        fontWeight="bold"
      >
        {ideaText}
      </text>
      <g transform="translate(26 0) scale(.6)">
        <path
          stroke="var(--accent)"
          d="M-17 0h-6m46 0h-6M-12-11l-5-5m29 5 5-5M0-16v-7"
          strokeWidth="3.5"
        />
        <path d="M-6 12C-6 8-12 6-12-1a12 12 0 1 1 24 0C12 6 6 8 6 12Z" fill="var(--accent)" />
        <path d="M-4-1l4 4 4-4M0 3v8" fill="none" stroke={paper} strokeWidth="2" />
        <path d="M-5 16H5m-8 4h6" strokeWidth="3" />
      </g>
    </g>
  );
}

type Body = { hip: number; shoulder: number; height: number };
type LimbProps = { side: number; pose: Pose; body: Body };

// Each foot travels between two fixed ground contacts on alternate beats.
// Tilt the shoe around the toe on push-off and around the heel on landing.
function footPosition(side: number, pose: Pose) {
  const { step, steps, stride, position, profile, moving } = pose;
  const beat = Math.floor(step);
  const phase = step - beat;
  const swing = (beat % 2 === 0) === (side === 1);
  const from = Math.max(0, beat - 1);
  const to = Math.min(steps, beat + 1);
  const progress = (1 - Math.cos(Math.PI * phase)) / 2;
  const place = swing ? mix(from, to, progress) : Math.min(steps, beat);
  const lift = swing ? Math.sin(Math.PI * phase) : 0;
  const toe = swing
    ? 21 * (1 - progress) - 12 * progress + 12 * lift
    : 21 * Math.max(0, (phase - 0.65) / 0.35) - 12 * Math.max(0, 1 - phase / 0.23);
  const roll = toe * moving;
  const sole = 6 * Math.cos(roll * radians) + (roll > 0 ? 10 : -5) * Math.sin(roll * radians);
  return {
    x: stride * (place - position) + side * mix(stanceHalfWidth, 4, profile) * (1 - moving),
    y: 100 - sole - 6 * lift,
    roll,
  };
}

function Leg({ side, pose, body }: LimbProps) {
  const { profile, reach, squat } = pose;
  const ankle = footPosition(side, pose);
  const hipX = side * (halfWaist / 2) * (1 - profile) - 5 * reach;
  const dx = ankle.x - hipX;
  const dy = ankle.y - body.hip;
  const bend = Math.sqrt(Math.max(0, legLength ** 2 / (dx * dx + dy * dy) - 0.25));
  // Foreshorten the thighs when crouching toward the viewer.
  const forward = mix(side * (0.32 + 0.23 * squat), 1, profile);
  const kneeX = hipX + dx / 2 + forward * dy * bend;
  const kneeY = body.hip + dy / 2 - forward * dx * bend;
  const shin = Math.atan2(kneeX - ankle.x, ankle.y - kneeY) / radians;
  const length = Math.hypot(kneeX - ankle.x, kneeY - ankle.y);
  return (
    <g fill={side < 0 && profile > 0.6 ? shade : paper}>
      <g transform={`translate(${kneeX} ${kneeY}) rotate(${shin}) scale(1 ${length / 20})`}>
        {pose.labCoat ? (
          <path d="M-5-2H5L4 18H-4Z" fill={ink} />
        ) : (
          <path d="M-5-1Q-7 5-4 11L-3 21H3L5 2Q5-5-5-1Z" />
        )}
        <path d="M-3.5 14h7" strokeWidth="1.7" />
      </g>
      <path d={`M${hipX} ${body.hip}L${kneeX} ${kneeY - 3}`} strokeWidth="13" />
      <g
        transform={`translate(${ankle.x} ${ankle.y}) rotate(${ankle.roll}) scale(${side < 0 && profile < 0.5 ? -1 : 1} 1)`}
      >
        <path d="M-5-2L1-1L4-2Q5 1 9 2Q12 3 10 6H-5Z" fill={ink} strokeWidth="1.8" />
        <path d="M-4 4.5H9" stroke={paper} strokeWidth="1.25" />
      </g>
    </g>
  );
}

// Solve the elbow from a wrist target. The two bend directions let the
// elbow stay outside the dumbbell and tuck underneath the reaching hand.
function aim(dx: number, dy: number, bendDirection: number) {
  const axis = -Math.atan2(dx, dy) / radians;
  const bend =
    (bendDirection * Math.acos(Math.min(1, Math.hypot(dx, dy) / (2 * armLength)))) / radians;
  return { upper: axis + bend, lower: axis - bend };
}

function armPose(side: number, pose: Pose, body: Body) {
  const { curl, overhead, free, profile, step, moving, reach, press } = pose;
  const x = body.shoulder + side * mix(halfShoulderSpan, -1.5, profile);
  const y = body.hip - body.height;

  // A wide curl clears the shoulders. Press inward only as the plates
  // pass above the head, keeping the handles level through the lift.
  const rack = aim(
    side * (gripOffset + 9 * Math.sin(Math.PI * curl) - 10 * overhead ** 2),
    mix(hangingReach, -11, curl) - 26 * overhead,
    side,
  );
  const phase = Math.PI * step;
  const swing = -side * moving * Math.cos(phase);
  const follow = -side * moving * Math.cos(phase - 0.24);
  const upperWalk = 5 + 23 * swing;
  const lowerWalk = -15 + 29 * follow - 6 * Math.max(0, -swing);
  let upper = mix(rack.upper, mix(-side * 14, upperWalk, profile), free);
  let lower = mix(rack.lower, mix(-side * 7, lowerWalk, profile), free);

  if (pose.bench) {
    // One hand swirls the flask while the other adjusts the scope.
    const target =
      side < 0
        ? aim(-38 + 2 * Math.cos(4 * pose.clock) - x, 12 + 5 * Math.sin(4 * pose.clock) - y, -1)
        : aim(47 - x, 42 - y, 1);
    upper = mix(upper, target.upper, pose.bench);
    lower = mix(lower, target.lower, pose.bench);
  } else if (side > 0 && pose.thumbsUp) {
    // Lift the elbow toward the robot and bring the wrist up to face level.
    upper = mix(upper, -64, pose.thumbsUp);
    lower = mix(lower, -143, pose.thumbsUp);
  } else if (side < 0 && reach) {
    // The free arm counterbalances the lean toward the switch.
    upper = mix(upper, 56, reach);
    lower = mix(lower, 26, reach);
  } else if (reach) {
    const target = aim(36 + 4 * press - x, 73 - y, 1);
    upper = mix(upper, target.upper, reach);
    lower = mix(lower, target.lower, reach);
  }
  const wrist = mix(
    lower * 0.72 + 4 * moving * Math.sin(phase) * side,
    -84,
    reach * Math.max(0, side),
  );
  const labWrist = side < 0 ? 10 * Math.cos(pose.clock * 4) : -68 + 23 * Math.sin(pose.clock * 4);
  return { x, y, upper, lower, wrist: mix(wrist * free, labWrist, pose.bench) };
}

function Arm(props: LimbProps) {
  const { side, pose, body } = props;
  const { x, y, upper, lower, wrist } = armPose(side, pose, body);
  const far = side < 0 && pose.profile > 0.6;
  const gesture = side > 0 ? pose.thumbsUp : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${upper})`} fill={far ? shade : paper}>
      <g transform={`scale(${side} ${armLength / 18})`}>
        {pose.labCoat ? (
          <path d="M-7 1Q0-10 7 1L6 19H-6Z" />
        ) : (
          <>
            <path d="M-6 2C-6-7 5-7 6 1Q7 5 5 8Q7 12 4 19Q1 23-4 19Q-7 13-6 8Z" />
            <path d="M1 8Q4 8 5 6" strokeWidth="1.5" fill="none" />
          </>
        )}
      </g>
      <g transform={`translate(0 ${armLength}) rotate(${lower - upper})`}>
        <g transform={`scale(1 ${armLength / 18})`}>
          {pose.labCoat ? (
            <path d="M-6-1Q0-5 6-1L5 15H-5Z M-5 11H5" />
          ) : (
            <>
              <path d="M-4-1Q-7 2-4 11L-3 17H3L5 6Q6 1 4-1" />
              <path d="M-3.5 13h7" strokeWidth="3" />
            </>
          )}
        </g>
        <g transform={`translate(0 ${armLength}) rotate(${wrist * (1 - gesture) - lower})`}>
          {side < 0 && pose.bench > 0 && (
            <g opacity={pose.bench}>
              <Flask time={pose.clock} tilt={wrist} />
            </g>
          )}
          {!pose.grounded && <Dumbbell />}
          {gesture > 0.55 ? (
            <ThumbsUp amount={gesture} />
          ) : pose.free > 0.55 && pose.bench < 0.5 ? (
            <path d="M-3-3Q-5 1-3 5L0 6Q3 6 3 2Q6 1 3-3Z" strokeWidth="2" />
          ) : (
            <g>
              <rect x="-5" y="-4" width="10" height="8" rx="3" />
              <path d="M-1 0v3M2 0v3" strokeWidth="1.1" />
            </g>
          )}
        </g>
      </g>
    </g>
  );
}

function Torso({ pose, body }: { pose: Pose; body: Body }) {
  const { profile, reach } = pose;
  const waist = mix(halfWaist, 7.5, profile);
  const chest = mix(halfShoulderSpan + 3, 10, profile);
  const hipX = -5 * reach;
  const { hip, shoulder, height } = body;
  return (
    <g transform={`translate(0 ${hip})`}>
      <path
        fill={ink}
        d={`M${hipX - waist} 5L${shoulder - chest} ${-height}
        Q${shoulder} ${-height - 10} ${shoulder + chest} ${-height}
        L${hipX + waist} 5L${hipX} 8Z`}
      />
      <g transform={`translate(${shoulder} ${23 - height}) rotate(${reach * 20})`}>
        <Head profile={Math.max(profile, pose.thumbsUp)} glasses={pose.labCoat} />
        <path
          transform={`translate(${profile * 8} 0) scale(${1 - profile} 1)`}
          d="M-7-8h4a5.8 5.8 0 1 1 6 0h4"
          fill="none"
          stroke={paper}
          strokeWidth="2.2"
        />
      </g>
      <rect
        x={hipX - waist - 1}
        y="-5"
        width={2 * waist + 2}
        height="6"
        rx="2"
        fill="var(--accent)"
        strokeWidth="1.5"
      />
      <rect
        x={hipX + 8 * profile - 3}
        y="-5"
        width="6"
        height="6"
        rx="1"
        fill={ink}
        strokeWidth="1"
      />
      {pose.labCoat && <Coat />}
    </g>
  );
}

type FigureProps = { pose: Pose; body: Body };

function Figure({ pose, body }: FigureProps) {
  const behind = pose.profile > 0.6;
  return (
    <g>
      {behind && <Arm side={-1} pose={pose} body={body} />}
      <Leg side={-1} pose={pose} body={body} />
      <Leg side={1} pose={pose} body={body} />
      <Torso pose={pose} body={body} />
      <Workbench amount={pose.bench} time={pose.clock} />
      {!behind && <Arm side={-1} pose={pose} body={body} />}
      <Arm side={1} pose={pose} body={body} />
    </g>
  );
}

// Reveal the new clothing across the same joints so the figure stays
// planted and keeps its proportions throughout both changes.
function Outfit({ pose, body }: FigureProps) {
  if (pose.gym === 0 || pose.gym === 1) return <Figure pose={pose} body={body} />;
  const y = -10 + 120 * pose.gym;
  return (
    <g>
      <defs>
        <clipPath id="gym-outfit">
          <rect x="-60" y="-10" width="120" height={y + 10} />
        </clipPath>
        <clipPath id="lab-outfit">
          <rect x="-60" y={y} width="120" height={110 - y} />
        </clipPath>
      </defs>
      <g clipPath="url(#gym-outfit)">
        <Figure pose={pose} body={body} />
      </g>
      <g clipPath="url(#lab-outfit)">
        <Figure pose={{ ...pose, labCoat: true }} body={body} />
      </g>
      <g transform={`translate(0 ${y})`} opacity={Math.sin(Math.PI * pose.gym)}>
        <path d="M-39 0H39" stroke="var(--accent)" strokeWidth="4" />
        <Sparkle x={-39} y={0} size={0.85} />
        <Sparkle x={39} y={0} size={0.65} />
      </g>
    </g>
  );
}

export default function Athlete(pose: Pose) {
  const { home, x, direction, step, moving, reach, squat, idea, grounded, profile, overhead } =
    pose;
  const body = {
    hip:
      mix(standingHip, pickupHip, squat) +
      18 * reach +
      moving * (1.3 * Math.cos(2 * Math.PI * (step - 0.1)) - 0.3),
    shoulder: 3 * profile + 1.4 * moving + 12 * reach,
    height: torsoHeight + 5 * overhead - 6 * reach,
  };

  return (
    <g>
      <g transform={`translate(${x} 0) scale(${direction} 1)`}>
        <Outfit pose={pose} body={body} />
        <WorkoutThought quantum={pose.quantum} robotics={pose.robotics} clock={pose.clock} />
        <Idea amount={idea} />
      </g>
      {grounded &&
        pose.weights > 0 &&
        [-1, 1].map((side) => (
          <g
            key={side}
            transform={`translate(${home + side * weightX} ${100 - 10 * pose.weights}) scale(${pose.weights})`}
          >
            <Dumbbell />
          </g>
        ))}
    </g>
  );
}
