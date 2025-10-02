import React, { useState } from 'react';
import { RxCrossCircled } from 'react-icons/rx';

export default function CountdownForm({ onStart, minDate, onCancel, isOverlay }) {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!date) {
      alert('Enter a valid date!');
      return;
    }
    onStart({ title, date, time });
    // overlay get closed by App after add
  };

  return (<>
    <div className={`form-area ${isOverlay ? 'overlay-form' : ''}`}>
    <h1 style={{textAlign:'center'}}>Set your Events</h1>
      <form id="counter-form" onSubmit={handleSubmit}>
        <div className="input">
          <label>Title</label>
          <input
            type="text"
            name="title"
            placeholder="Countdown title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="input">
          <label>Date</label>
          <input
            id="counter-date"
            type="date"
            name="date-picker"
            value={date}
            min={minDate}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="input">
          <label>Time</label>
          <input
            type="time"
            name="time-picker"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="start-button">Set Countdown</button>

          {isOverlay && (
            <button
              type="button"
              className="cancel-overlay-btn"
              onClick={() => { if (onCancel) onCancel(); }}
            >
              <RxCrossCircled />
            </button>
          )}
        </div>
      </form>
    </div>
    </>
  );
}
