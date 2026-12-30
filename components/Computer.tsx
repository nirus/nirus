import { useState } from 'react';
import style from '@styles/desk.module.scss';
import motion from './computer.module.scss';

// Key addresses are row:column. Two short phrases, a mouse click, then Enter.
const keystrokes: Record<string, number> = {
  '1:5': 260,
  '0:8': 430,
  '2:4': 550,
  '1:9': 730,
  '3:3': 920,
  '0:3': 1340,
  '1:7': 1480,
  '2:2': 1690,
  '0:9': 1840,
  '1:3': 2080,
  '2:8': 4600,
  '0:5': 4790,
  '2:6': 4950,
  '1:10': 5160,
  '0:2': 5340,
  '2:13': 5840,
};

function Keyboard() {
  return (
    <g transform="translate(82 355)">
      <path fill="url(#shade)" d="m0 0 242 22v13l-68 62-242-22V62Z" />
      <path d="m-68 62 242 22v13" fill="none" />
      <g transform="matrix(1 .09 -.85 .775 0 0)">
        <rect width="242" height="80" rx="4" fill="#f3f1ea" />
        {[0, 1, 2, 3].map((row) => (
          <g key={row} transform={`translate(9 ${7 + 17 * row})`} strokeWidth="1.8">
            {Array.from({ length: 14 }, (_, col) => {
              const space = row === 3 && col === 3;
              if (row === 3 && col > 3 && col < 11) return null;
              const width = space ? 126 : 14;
              const delay = keystrokes[`${row}:${col}`];
              return (
                <g key={col} transform={`translate(${16 * col} 0)`}>
                  <rect x="3" y="1" width={width} height="13" rx="2" fill="#242423" />
                  <rect
                    className={delay ? motion.key : undefined}
                    style={delay ? { animationDelay: `${delay}ms` } : undefined}
                    x="1"
                    y="-2"
                    width={width}
                    height="13"
                    rx="2"
                    fill={row === 2 && col === 13 ? 'var(--accent)' : '#fffefa'}
                  />
                </g>
              );
            })}
          </g>
        ))}
      </g>
    </g>
  );
}

function Mouse() {
  return (
    <g className={motion.mouse}>
      <g transform="translate(363 369) matrix(1 .09 -.68 .79 0 0)">
        <rect width="58" height="78" rx="19" fill="url(#shade)" />
        <rect x="-5" y="-7" width="58" height="78" rx="19" />
        <path className={motion.leftButton} d="M-5 25V12Q-5-7 14-7H23V25Z" />
        <path d="M23 25h30" fill="none" />
      </g>
    </g>
  );
}

function Rays() {
  return (
    <g transform="translate(101 65)" stroke="var(--accent)" strokeWidth="6">
      {[14, 43, 72].map((angle, index) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path
            className={motion.ray}
            style={{ animationDelay: `${index * 65}ms` }}
            d={index === 1 ? 'M-25 0H-66' : 'M-23 0H-51'}
          />
        </g>
      ))}
    </g>
  );
}

export default function Computer() {
  const [photo, setPhoto] = useState(false);
  return (
    <button
      className={style.computer}
      onClick={() => setPhoto(!photo)}
      aria-label={photo ? 'Show NiRUS avatar' : 'Show Niranjan’s photo'}
      title="Switch portrait"
    >
      <svg
        viewBox="0 0 510 465"
        aria-hidden="true"
        fill="#fffefa"
        stroke="#181817"
        strokeWidth="3.3"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <defs>
          <pattern id="shade" width="4" height="4" patternUnits="userSpaceOnUse">
            <rect width="4" height="4" fill="#e1dfd7" stroke="none" />
            <circle cx="2" cy="2" r="0.88" stroke="none" fill="#383735" />
          </pattern>
          <pattern id="scan" width="3" height="3" patternUnits="userSpaceOnUse">
            <path d="M0 0H3" stroke="#181817" strokeWidth="1" />
          </pattern>
          <clipPath id="screen">
            <rect x="30" y="29" width="180" height="146" rx="22" />
          </clipPath>
        </defs>
        <path stroke="none" fill="url(#shade)" d="m23 424 205-143 251 27-45 33 46 63-224 51Z" />
        <g fill="none" strokeWidth="5">
          <path d="M178 289C-27 259 2 345 113 369" />
          <path className={motion.mouse} d="M351 277C516 277 511 338 435 345Q382 350 389 374" />
        </g>
        <path fill="#181817" d="m112 317 225 17 70-35v15l-73 40-222-20Z" />
        <path fill="url(#shade)" d="m115 312 221 17 66-39v18l-67 39-220-20Z" />
        <path d="M101 76q0-12 11-18l62-34q6-3 15-2l211 19q15 1 15 16v231q0 11-9 16l-72 39Z" />
        <path fill="url(#shade)" d="m332 86 77-41q6 4 6 13v230q0 11-9 16l-72 39Z" />
        <path d="M357 75v255" strokeWidth="2" />
        <g transform="translate(369 89) skewY(-29)" strokeWidth="4">
          {[0, 1, 2, 3, 4, 5].map((x) => (
            <path key={x} d={`M${x * 7} 0v42m0 136v26`} />
          ))}
        </g>
        <g transform="translate(100 60) skewY(5.15)">
          <rect width="242" height="264" rx="14" fill="#f4f2eb" />
          <rect
            x="16"
            y="15"
            width="210"
            height="176"
            rx="15"
            fill="url(#shade)"
            strokeWidth="2.5"
          />
          <rect x="26" y="26" width="190" height="154" rx="24" fill="#181817" />
          <g clipPath="url(#screen)">
            <rect width="242" height="190" />
            <image
              href={photo ? '/images/niranjan.jpg' : '/images/nirus.svg'}
              x={photo ? 29 : 53}
              y={photo ? 19 : 38}
              width={photo ? 182 : 134}
              height={photo ? 176 : 139}
              preserveAspectRatio="xMidYMid slice"
            />
            <rect width="242" height="190" fill="url(#scan)" opacity=".21" />
            <rect
              className={motion.sweep}
              x="20"
              y="28"
              width="200"
              height="7"
              stroke="none"
              fill="#fff"
              opacity=".18"
            />
            <g className={motion.pointer}>
              <path
                d="M0 0 2 20 7 15 11 23 15 21 11 13 18 13Z"
                stroke="#fffefa"
                fill="#181817"
                strokeWidth="1.6"
              />
            </g>
          </g>
          <rect x="30" y="29" width="180" height="146" rx="22" fill="none" />
          <rect x="20" y="214" width="30" height="30" rx="4" strokeWidth="2" />
          <text
            x="35"
            y="236"
            textAnchor="middle"
            fill="#171717"
            stroke="none"
            fontFamily="Arial"
            fontSize="20"
            fontWeight="bold"
          >
            Ω
          </text>
          <rect x="116" y="214" width="103" height="9" rx="4" fill="#181817" />
          <path d="M124 213h83" stroke="var(--accent)" strokeWidth="5" />
          <circle cx="213" cy="239" r="4.8" strokeWidth="2" fill="var(--accent)" />
        </g>
        <Keyboard />
        <Mouse />
        <Rays />
      </svg>
    </button>
  );
}
