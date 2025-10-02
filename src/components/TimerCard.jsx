import React from 'react';

export default function TimerCard({
  id,
  title,
  days,
  hours,
  minutes,
  seconds,
  degree,
  finished,
  onClose,
}) {
  const background = finished
    ? 'conic-gradient(rgba(255, 0, 0, 0.51) 360deg,#ededed 0deg)'
    : `conic-gradient(#21f685 ${degree}deg,#fcfcfc2f 0deg)`;

  return (
    <div className="timer-card">
      <h3 className={`timer-title ${finished ? 'finished' : ''}`}>
        {finished ? `${title} Over` : title}
      </h3>

      <div className="circular-progress" style={{ background }}>
        <ul className="progress-value" aria-live="polite">
          <li>
            <span>{days}</span>
            <small>Days</small>
          </li>
          <li>
            <span>{hours}</span>
            <small>Hours</small>
          </li>
          <li>
            <span>{minutes}</span>
            <small>Minutes</small>
          </li>
          <li>
            <span>{seconds}</span>
            <small>Seconds</small>
          </li>
        </ul>
      </div>

      <div className="timer-actions">
        <button
          className="timer-close-btn"
          type="button"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
}
