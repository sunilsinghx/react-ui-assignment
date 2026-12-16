import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import useDismiss from '../hooks/useDismiss';
import { getSampleTranscript } from '../data/mockData';
import { formatDateLabel, formatDuration, formatTime, getInitials } from '../utils/format';
import './CallDrawer.css';

export default function CallDrawer({ session, initialTab, onClose }) {
  const [tab, setTab] = useState(initialTab);
  const ref = useDismiss(true, onClose);
  const transcript = getSampleTranscript(session);

  const facts = [
    ['Date', `${formatDateLabel(session.started_at)}, ${formatTime(session.started_at)}`],
    ['Duration', formatDuration(session.total_duration_seconds)],
    ['Status', session.status === 'force_ended' ? 'Force ended' : 'Ended'],
    ['AI interactions', session.ai_interactions],
    ['Language', session.language?.join(', ').toUpperCase() || '—'],
  ];

  return createPortal(
    <div className="drawer-backdrop">
      <aside className="drawer" ref={ref} role="dialog" aria-modal="true" aria-label="Call details">
        <header className="drawer-header">
          <div>
            <h2 className="drawer-title">{session.description || 'Call'}</h2>
            <p className="drawer-sub">{session.client}</p>
          </div>
          <button className="drawer-close" onClick={onClose} aria-label="Close" autoFocus>×</button>
        </header>

        <div className="drawer-tabs">
          {['details', 'transcript'].map((t) => (
            <button
              key={t}
              className={`drawer-tab ${tab === t ? 'active' : ''}`}
              onClick={() => setTab(t)}
            >
              {t === 'details' ? 'Details' : 'Transcript'}
            </button>
          ))}
        </div>

        <div className="drawer-body">
          {tab === 'details' ? (
            <>
              <dl className="drawer-facts">
                {facts.map(([label, value]) => (
                  <div key={label} className="drawer-fact">
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <h3 className="drawer-heading">Participants</h3>
              <ul className="drawer-people">
                {session.participants?.map((p) => (
                  <li key={p.name}>
                    <span className="drawer-avatar">{getInitials(p.name)}</span>
                    {p.name}
                    {p.isUser && <span className="drawer-you">You</span>}
                  </li>
                ))}
              </ul>
            </>
          ) : transcript.length ? (
            <>
              <p className="drawer-note">Sample transcript</p>
              {transcript.map((line, i) => (
                <div key={i} className={`bubble ${line.isUser ? 'mine' : ''}`}>
                  <span className="bubble-speaker">{line.speaker}</span>
                  <p>{line.text}</p>
                </div>
              ))}
            </>
          ) : (
            <p className="drawer-empty">No transcript was saved for this call.</p>
          )}
        </div>
      </aside>
    </div>,
    document.body,
  );
}
