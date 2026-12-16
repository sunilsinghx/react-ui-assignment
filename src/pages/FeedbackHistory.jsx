import React, { useEffect, useState } from 'react';
import { FEEDBACK_EVENT, getFeedback } from '../services/feedback';
import { formatDateLabel, formatTime } from '../utils/format';
import './Page.css';

export default function FeedbackHistory() {
  const [items, setItems] = useState(getFeedback);

  useEffect(() => {
    const refresh = () => setItems(getFeedback());
    window.addEventListener(FEEDBACK_EVENT, refresh);
    return () => window.removeEventListener(FEEDBACK_EVENT, refresh);
  }, []);

  if (items.length === 0) {
    return (
      <main className="page">
        <div className="page-empty">
          <h2>No feedback yet</h2>
          <p>Use the Feedback button in the sidebar. Your ratings and comments will show up here.</p>
        </div>
      </main>
    );
  }

  const average = items.reduce((sum, f) => sum + f.rating, 0) / items.length;

  return (
    <main className="page">
      <p className="page-summary">
        {items.length} {items.length === 1 ? 'response' : 'responses'} · {average.toFixed(1)} average rating
      </p>
      <ul className="feedback-list">
        {[...items].reverse().map((f) => (
          <li key={f.id} className="feedback-card animate-fade-in">
            <div className="feedback-card-top">
              <span className="feedback-rating" aria-label={`${f.rating} out of 5`}>
                {'★'.repeat(f.rating)}
                <span>{'★'.repeat(5 - f.rating)}</span>
              </span>
              <time dateTime={f.date}>{formatDateLabel(f.date)}, {formatTime(f.date)}</time>
            </div>
            <p>{f.text || <em>No comment</em>}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
