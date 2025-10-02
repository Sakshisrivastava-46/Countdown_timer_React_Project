import React from 'react';
import { LuTimerReset } from 'react-icons/lu';
import { RxCrossCircled } from 'react-icons/rx';

export default function CountdownDisplay({
  timers,
  computeParts,
  onClose,
  onReset,
  onOpenNew,
}) {
  return (
    <div className="countdown-display-root">
      {timers.length === 0 ? (
        // show same wording "No event is remaining" where the display would be
        <div className="form-area counter" style={{ display: 'none' }}></div>
      ) : (
        // render each timer using the exact original markup
        <div className='display-screen'>
        {timers.map(timer => {
          const {days, hours, minutes, seconds, degree} = computeParts(timer);
          const background = timer.finished
          ? 'conic-gradient(rgba(255, 0, 0, 0.51) 360deg,#ededed 0deg)'
          : `conic-gradient(#21f685 ${degree}deg,#fcfcfc2f 0deg)`;

          return (
          <div key={timer.id} id="counter" className="counter">
            <div className="container" id="container">
              <h1 id="counter-title" className={timer.finished ? 'finished' : 'text'}>
                {timer.finished ? `${timer.title} Over` : timer.title}
              </h1>

              <div className="circular-progress" style={{ background }}>
                <ul className="progress-value" aria-live="polite">
                  <li>
                    <span>{days}</span>
                    <small>D</small>
                  </li>
                  <li>
                    <strong>:</strong>
                    <span>{hours}</span>
                    <small>H</small>
                  </li>
                  <li>
                    <strong>:</strong>
                    <span>{minutes}</span>
                    <small>M</small>
                  </li>
                  <li>
                    <strong>:</strong>
                    <span>{seconds}</span>
                    <small>S</small>
                  </li>
                </ul>
              </div>

              {/* Keep the same buttons with same IDs/classes so your CSS works unchanged */}
              <button className="btn" id="counter-close" type="button" onClick={() => onClose(timer.id)}>
                <RxCrossCircled />
              </button>
              <button className="btn" id="counter-reset" type="button" onClick={() => onReset(timer.id)}>
                <LuTimerReset />
              </button>
            </div>
          </div>
          );
        })}
        </div>
      )}

      {/* Floating + New button (exact placement as requested) */}
      {timers.length === 0 ?(
        <button
        className="open-new-btn"
        type="button"
        aria-label="Open new countdown form"
        style={{display:'none'}}
      >
        + New
      </button>
      
      ):(
        
      <button
        className="open-new-btn"
        type="button"
        aria-label="Open new countdown form"
        onClick={onOpenNew}
      >
        + New
      </button>
      )}
    </div>
  );
}
