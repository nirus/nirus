import { useState } from 'react';
import Computer from '@components/Computer';
import Interests from '@components/Interests';
import { Arrow, Wordmark, mail, social } from './Brand';
import style from '@styles/desk.module.scss';

const github = social.find(({ icon }) => icon === 'icon-github-circled')!;
const linkedin = social.find(({ icon }) => icon === 'icon-linkedin-1')!;
const labs = 'https://labs.nirus.org/';
const blog = 'https://coder.rocks/';

export default function Desk() {
  const [paused, setPaused] = useState(false);
  return (
    <div className={style.paper} data-paused={paused}>
      <div className={style.page}>
        <header className={style.header}>
          <Wordmark />
          <a href={linkedin.link}>LinkedIn</a>
          <a href={mail.link}>
            Email <Arrow />
          </a>
        </header>
        <main>
          <section className={style.intro} aria-labelledby="name">
            <div>
              <h1 id="name">
                Hi, I am <br />
                Niranjan Kumar<span>.</span>
              </h1>
              <p>
                I’m a software engineer in Berlin. I got into reverse engineering to understand how
                software talks to hardware. That same curiosity draws me to robotics and embedded
                systems.
              </p>
              <p>I love lifting heavy weights at the gym and tinkering with circuits and code.</p>
              <p>
                To me, <a href="https://en.wikipedia.org/wiki/Ganesha">Ganapathi</a> is a quiet,
                living energy.
              </p>
              <p className={style.current}>
                I run <a href={labs}>Nirus Labs</a> and write at <a href={blog}>CoderRocks</a>.
              </p>
            </div>
            <Computer />
          </section>
        </main>
        <footer className={style.footer}>
          <Interests paused={paused} />
          <a href={labs}>
            Nirus Labs <Arrow />
          </a>
          <a href={github.link}>
            GitHub <Arrow />
          </a>
          <a href={blog}>
            CoderRocks <Arrow />
          </a>
          <button
            type="button"
            className={style.motion}
            aria-label={paused ? 'Play animations' : 'Pause animations'}
            title={paused ? 'Play animations' : 'Pause animations'}
            onClick={() => setPaused(!paused)}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <circle
                cx="12"
                cy="12"
                r="10.5"
                stroke="currentColor"
                fill="none"
                strokeWidth="1.25"
              />
              <path d={paused ? 'M9 7 17 12 9 17Z' : 'M8.5 7.5h2.5v9H8.5ZM13 7.5h2.5v9H13Z'} />
            </svg>
          </button>
        </footer>
      </div>
    </div>
  );
}
