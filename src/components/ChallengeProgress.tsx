import React, { useEffect, useState } from 'react';
import Link from '@docusaurus/Link';
import { trackEvent } from '@site/src/utils/analytics';
import styles from './ChallengeProgress.module.css';

const STORAGE_KEY = 'api-testing-challenge-progress';
const OVERVIEW_URL = '/docs/API/api-testing-challenge/';

const days = [
  { title: 'First requests', slug: 'day-1-first-requests' },
  { title: 'Authentication', slug: 'day-2-authentication' },
  { title: 'Read and assert', slug: 'day-3-read-and-assert' },
  { title: 'Create and chain', slug: 'day-4-create-and-chain' },
  { title: 'Negative testing', slug: 'day-5-negative-testing' },
  { title: 'Payment flow', slug: 'day-6-payment-flow' },
  { title: 'Automate and share', slug: 'day-7-automate-and-share' },
];

// Used when the browser blocks local storage, so progress still works until the page is reloaded.
let memoryProgress: number[] = [];

function readProgress(): number[] {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(saved)
      ? days.map((_, index) => index + 1).filter((day) => saved.includes(day))
      : [];
  } catch {
    return memoryProgress;
  }
}

function saveProgress(completed: number[]): void {
  memoryProgress = completed;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
  } catch {
    // Storage is blocked or full; memoryProgress still holds the value.
  }
}

interface ChallengeProgressProps {
  /** The day this page covers. Leave out on the overview to list every day. */
  day?: number;
}

export default function ChallengeProgress({ day }: ChallengeProgressProps): React.JSX.Element {
  // Starts empty so the static HTML matches the first client render.
  const [completed, setCompleted] = useState<number[]>([]);

  useEffect(() => setCompleted(readProgress()), []);

  const toggleDay = (target: number) => {
    const current = readProgress();
    const isDone = current.includes(target);
    const next = isDone
      ? current.filter((value) => value !== target)
      : [...current, target].sort((a, b) => a - b);

    saveProgress(next);
    setCompleted(next);
    if (!isDone) {
      trackEvent('api_challenge_day_complete', { day: target, days_completed: next.length });
    }
  };

  const isCurrentDone = day !== undefined && completed.includes(day);

  return (
    <section className={styles.container} aria-label="Challenge progress">
      <p className={styles.status} role="status">
        {completed.length === days.length
          ? 'All 7 days complete. Well done!'
          : `${completed.length} of ${days.length} days complete`}
      </p>
      <progress
        className={styles.bar}
        value={completed.length}
        max={days.length}
        aria-label="Days completed"
      />

      {day === undefined ? (
        <ol className={styles.list}>
          {days.map(({ title, slug }, index) => (
            <li key={slug}>
              <Link to={`${OVERVIEW_URL}${slug}/`}>
                Day {index + 1}: {title}
              </Link>
              {completed.includes(index + 1) && <span className={styles.done}> (complete)</span>}
            </li>
          ))}
        </ol>
      ) : (
        <div className={styles.actions}>
          <button
            type="button"
            className={`button ${isCurrentDone ? 'button--secondary' : 'button--primary'}`}
            onClick={() => toggleDay(day)}
          >
            {isCurrentDone ? `Mark day ${day} as not complete` : `Mark day ${day} complete`}
          </button>
          <Link to={OVERVIEW_URL}>See all days</Link>
        </div>
      )}

      <p className={styles.note}>
        Progress is saved only in this browser. <Link to="/cookies/">How this works</Link>
      </p>
    </section>
  );
}
