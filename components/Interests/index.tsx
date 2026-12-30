import { useEffect, useRef, useState } from 'react';
import Circuit from './Circuit';
import Athlete, { ideaText } from './Athlete';
import Robot from './Robot';
import { sequence } from './sequence';
import style from './style.module.scss';

export default function Interests({ paused }: { paused: boolean }) {
  const scene = useRef<SVGSVGElement>(null);
  const [width, setWidth] = useState(624);
  const [time, setTime] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const { robot, lights, athlete, press } = sequence(reducedMotion ? 7.75 : time, width);

  // Keep the illustrated figures at a fixed height as the walking path grows.
  useEffect(() => {
    const svg = scene.current;
    if (!svg) return;
    const observer = new ResizeObserver(([{ contentRect }]) => {
      if (contentRect.height) setWidth((contentRect.width / contentRect.height) * 103);
    });
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const svg = scene.current;
    if (!svg || paused) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let last = 0;
    let visible = false;
    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      const delta = now - last;
      if (delta < 1000 / 30) return;
      last = now;
      setTime((t) => t + Math.min(delta, 64) / 1000);
    }
    function sync() {
      cancelAnimationFrame(frame);
      setReducedMotion(reduced.matches);
      if (visible && !reduced.matches) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(svg);
    reduced.addEventListener('change', sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener('change', sync);
    };
  }, [paused]);

  return (
    <svg
      ref={scene}
      viewBox={`0 0 ${width} 103`}
      className={style.scene}
      fill="#fffefa"
      stroke="#181817"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={`Niranjan types at a computer while a robotic arm installs a chip on a circuit board behind him. He changes into gym gear and thinks about AI and robotics while lifting weights. He presses a switch to start the robot’s climb. At the summit, the robot says “Hey, we won!” Niranjan gives a thumbs-up, the robot nods and signals OK, and Niranjan thinks “${ideaText}”`}
    >
      <Athlete {...athlete} />
      <g transform={`translate(${width / 2} 0)`}>
        <Circuit lights={lights} press={press} />
      </g>
      <g transform={`translate(${width * 0.82} 0)`}>
        <Robot {...robot} />
      </g>
    </svg>
  );
}
