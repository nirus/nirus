import profile from '../cv.json';
import style from './wordmark.module.scss';

export const mail = profile.header.find((item) => item.icon === 'icon-mail')!;
export const social = [...profile.footer, ...profile.header.filter((item) => item !== mail)];

export function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 17 17 3M3 3h14v14" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <div className={style.brand} role="img" aria-label="NiRUS">
      <svg viewBox="0 0 125 100" fill="currentColor" aria-hidden="true">
        <path d="M2 100V82h17C9 73 4 61 4 46 4 20 23 0 50 0s46 20 46 46c0 15-5 27-15 36h17v18H58V80c11-8 17-19 17-33 0-17-10-28-25-28S25 30 25 47c0 14 6 25 17 33v20Z" />
        <path d="M106 27h19v73h-19Z" />
        <path fill="var(--accent)" d="M106 0h19v19h-19Z" />
      </svg>
      RUS
    </div>
  );
}
