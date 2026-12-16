import React from 'react';
import './Page.css';

export default function ComingSoon({ title, onBack }) {
  return (
    <main className="page">
      <div className="page-empty">
        <h2>{title} is coming soon</h2>
        <p>This section hasn't been built yet.</p>
        <button onClick={onBack}>Back to Dashboard</button>
      </div>
    </main>
  );
}
