// Static stand-in for the backend. Nothing here makes a network request.
// Deletions live in memory, so a page refresh restores the sample data.
import { PROFILES, DASHBOARDS, SESSIONS } from '../data/mockData';

const DELAY_MS = 500; 

const deleted = new Set();

function respond(data) {
  return new Promise((resolve) => setTimeout(() => resolve(data), DELAY_MS));
}

function visibleSessions(userId) {
  return (SESSIONS[userId] ?? []).filter((s) => !deleted.has(s._id));
}

function buildStats(sessions) {
  const total = sessions.length;
  const sum = (key) => sessions.reduce((acc, s) => acc + (s[key] ?? 0), 0);
  const latest = sessions.map((s) => s.started_at).sort().at(-1);

  return {
    totalSessions: total,
    averageDuration: total ? sum('total_duration_seconds') / total : 0,
    totalAIInteractions: sum('ai_interactions'),
    lastSession: latest ? [latest] : [],
  };
}

function snapshot(userId) {
  const callSessions = visibleSessions(userId);
  return { callSessions, stats: buildStats(callSessions) };
}

export const api = {
  getProfile: (userId) => respond(PROFILES[userId]),
  getDashboard: (userId) => respond(DASHBOARDS[userId]),
  getCallStats: (userId) => respond(buildStats(visibleSessions(userId))),
  getCallHistory: (userId, limit = 10) =>
    respond({ callSessions: visibleSessions(userId).slice(0, limit) }),

  // Instant, so delete and undo feel immediate.
  deleteCall(userId, sessionId) {
    deleted.add(sessionId);
    return snapshot(userId);
  },
  restoreCall(userId, sessionId) {
    deleted.delete(sessionId);
    return snapshot(userId);
  },
};
